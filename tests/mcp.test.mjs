// MCP 服务器的端到端测试：真的把服务器作为子进程启动，通过 stdio 走一遍 JSON-RPC。
// 运行：node tests/mcp.test.mjs
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const proc = spawn(process.execPath, ['mcp/server.mjs'], { cwd: root, stdio: ['pipe', 'pipe', 'inherit'] });
let buf = '';
const waiting = new Map();
proc.stdout.on('data', d => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i); buf = buf.slice(i + 1);
    if (!line.trim()) continue;
    const msg = JSON.parse(line);
    const w = waiting.get(msg.id);
    if (w) { waiting.delete(msg.id); w(msg); }
  }
});
let seq = 0;
const rpc = (method, params) => new Promise(res => {
  const id = ++seq;
  waiting.set(id, res);
  proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n');
});
const notify = (method, params) => proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', method, params }) + '\n');
const call = async (name, args = {}) => {
  const r = await rpc('tools/call', { name, arguments: args });
  assert.ok(r.result, `${name} 没有返回 result: ${JSON.stringify(r)}`);
  const t = r.result.content[0].text;
  return { isError: !!r.result.isError, text: t, json: (() => { try { return JSON.parse(t); } catch (e) { return null; } })() };
};
const done = code => { proc.stdin.end(); proc.kill(); process.exit(code); };

try {
  const init = await rpc('initialize', { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'test', version: '1' } });
  assert.equal(init.result.protocolVersion, '2025-03-26');
  assert.equal(init.result.serverInfo.name, 'zombie-crisis-3d');
  notify('notifications/initialized', {});

  const list = await rpc('tools/list', {});
  const names = list.result.tools.map(t => t.name).sort();
  assert.deepEqual(names, ['build', 'list_tuning', 'project_overview', 'read_source', 'run_tests', 'serve', 'set_tuning', 'simulate', 'stop_serve', 'write_source']);
  for (const t of list.result.tools) assert.ok(t.description && t.inputSchema, `${t.name} 缺少描述或参数定义`);

  const ov = await call('project_overview');
  assert.ok(ov.json.files.includes('src/main.js') && ov.json.files.includes('mcp/server.mjs'));

  const tun = await call('list_tuning');
  assert.equal(tun.json.zombies.length, 5);
  assert.equal(tun.json.weapons.length, 10);
  assert.equal(tun.json.weapons[0].levels.length, 5);

  // 路径越界必须被拒绝
  assert.equal((await call('read_source', { path: '../../Windows/System32/drivers/etc/hosts' })).isError, true);
  assert.equal((await call('read_source', { path: 'C:/Windows/win.ini' })).isError, true);

  // set_tuning：改一个值 → 自动测试 + 构建 → 再改回去
  const before = await readFile(path.join(root, 'src/config.js'), 'utf8');
  const s1 = await call('set_tuning', { target: 'zombie', id: 'walker', field: 'hp', value: 61 });
  assert.equal(s1.isError, false, s1.text);
  assert.ok(s1.json.tests.includes('通过'), s1.text);
  assert.ok((await readFile(path.join(root, 'src/config.js'), 'utf8')).includes("id: 'walker', name: '灰白僵尸', hp: 61,"));
  const s2 = await call('set_tuning', { target: 'zombie', id: 'walker', field: 'hp', value: 60 });
  assert.equal(s2.isError, false, s2.text);
  assert.equal(await readFile(path.join(root, 'src/config.js'), 'utf8'), before, '改回原值后文件应与原来完全一致');
  // 会让测试失败的改动必须自动还原
  const bad = await call('set_tuning', { target: 'zombie', id: 'walker', field: 'hp', value: 0 });
  assert.equal(bad.isError, true);
  assert.equal(await readFile(path.join(root, 'src/config.js'), 'utf8'), before, '测试失败后应自动还原');
  assert.equal((await call('set_tuning', { target: 'weapon', id: 'uzi', field: 'damage', expr: 'process.exit(1)' })).isError, true);
  assert.equal((await call('set_tuning', { target: 'weapon', id: 'nope', field: 'price', value: 1 })).isError, true);

  // write_source：写入临时文件 → 语法检查 → 删除
  const tmp = 'tests/.mcp-tmp.mjs';
  const w1 = await call('write_source', { path: tmp, content: 'export const a = 1;\n' });
  assert.equal(w1.json.syntax, 'ok');
  const w2 = await call('write_source', { path: tmp, content: 'export const a = ;\n' });
  assert.equal(w2.json.syntax, 'error');
  await unlink(path.join(root, tmp));
  assert.equal((await call('write_source', { path: 'evil.exe', content: 'x' })).isError, true);

  const sim = await call('simulate', { seed: 3, maxWaves: 3 });
  assert.ok(sim.json.reachedWave >= 1 && Array.isArray(sim.json.waves) && sim.json.waves.length >= 1, sim.text);

  const unknown = await rpc('tools/call', { name: 'nope', arguments: {} });
  assert.ok(unknown.error, '未知工具应返回 JSON-RPC 错误');

  console.log('✔ MCP 服务器：初始化、工具列表、10 个工具、路径防护、set_tuning 自动验证与还原、write_source 语法检查、simulate');
  done(0);
} catch (e) {
  console.log('✘ MCP 测试失败\n  ' + String(e.stack || e).split('\n').slice(0, 6).join('\n  '));
  done(1);
}
