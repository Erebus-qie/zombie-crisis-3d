// 《僵尸危机 3D》的 MCP 服务器（stdio 传输）：让其他 AI 用结构化的方式读代码、调数值、跑测试、做构建。
// 协议：换行分隔的 JSON-RPC 2.0（MCP 标准）。stdout 只写协议消息，日志一律写 stderr。
// 用法：在 MCP 客户端配置里加 { command: "node", args: ["<项目目录>/mcp/server.mjs"] }
import { createInterface } from 'node:readline';
import { execFile, spawn } from 'node:child_process';
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONFIG = 'src/config.js';
const TEXT_EXT = new Set(['.js', '.mjs', '.json', '.html', '.css', '.md', '.txt']);
let serverProc = null;

const run = (args, timeout = 240000) => new Promise(res => {
  execFile(process.execPath, args, { cwd: root, timeout, maxBuffer: 8 << 20 }, (err, stdout, stderr) => res({ code: err ? (err.code ?? 1) : 0, stdout, stderr }));
});
// 只允许访问项目目录内的相对路径
const safe = rel => {
  if (typeof rel !== 'string' || !rel || path.isAbsolute(rel)) throw new Error('path 必须是项目内的相对路径');
  const p = path.resolve(root, rel);
  if (p !== root && !p.startsWith(root + path.sep)) throw new Error('path 超出项目目录');
  return p;
};
const text = s => ({ content: [{ type: 'text', text: typeof s === 'string' ? s : JSON.stringify(s, null, 2) }] });
const testSummary = out => out.split('\n').filter(l => /^[✔✘]/.test(l) || /通过，/.test(l)).map(l => l.trim()).join('\n');
const loadConfig = async () => import(pathToFileURL(path.join(root, CONFIG)).href + '?t=' + Date.now());

const TOOLS = [
  { name: 'project_overview', description: '查看项目结构、入口文件和常用命令。', inputSchema: { type: 'object', properties: {} } },
  { name: 'read_source', description: '读取项目内的一个文本文件（相对路径，如 src/config.js）。', inputSchema: { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] } },
  { name: 'write_source', description: '写入项目内的一个文本文件（仅 .js/.mjs/.json/.html/.css/.md/.txt），写完自动做语法检查。适合改代码做二次开发。', inputSchema: { type: 'object', properties: { path: { type: 'string' }, content: { type: 'string' } }, required: ['path', 'content'] } },
  { name: 'list_tuning', description: '列出 src/config.js 里的全部可调数值：武器（1–5 级属性）、僵尸、波次、玩家、难度、皮肤。', inputSchema: { type: 'object', properties: {} } },
  {
    name: 'set_tuning', description: '修改 src/config.js 里的一个数值并自动验证。target: zombie（僵尸，id 如 walker）、weapon（武器，id 如 uzi；price/upg 用 value，其余属性用 expr 写公式，公式里 L 是等级）、wave（波次）、player（玩家）。修改后自动跑测试和构建；测试不过会自动还原。',
    inputSchema: {
      type: 'object',
      properties: {
        target: { type: 'string', enum: ['zombie', 'weapon', 'wave', 'player'] },
        id: { type: 'string', description: 'zombie / weapon 必填，如 walker、uzi' },
        field: { type: 'string', description: '字段名，如 hp、speed、damage、rate、price、hpGrowth' },
        value: { type: 'number', description: '数值字段的新值' },
        expr: { type: 'string', description: '武器公式字段的新表达式，如 "12 + 3 * L"' },
      },
      required: ['target', 'field'],
    },
  },
  { name: 'run_tests', description: '运行无头测试（地图、流场、武器、商店、模糊测试、软锁、联机快照、机器人通关、性能）。', inputSchema: { type: 'object', properties: {} } },
  { name: 'build', description: '打包，生成 dist/game.js 和单文件 dist/zombie-crisis-3d.html。', inputSchema: { type: 'object', properties: {} } },
  {
    name: 'simulate', description: '让机器人无头打一局，返回每波用时和血量，用来评估数值改动对平衡的影响。',
    inputSchema: { type: 'object', properties: { seed: { type: 'number' }, difficulty: { type: 'number', enum: [0, 1, 2] }, maxWaves: { type: 'number' }, coop: { type: 'boolean', description: '双人合作' } } },
  },
  { name: 'serve', description: '后台启动联机服务器（node server.mjs），返回访问地址。', inputSchema: { type: 'object', properties: { port: { type: 'number' } } } },
  { name: 'stop_serve', description: '停止由 serve 启动的联机服务器。', inputSchema: { type: 'object', properties: {} } },
];

// ---------- 工具实现 ----------
async function projectOverview() {
  const files = [];
  const walk = async (dir, depth) => {
    for (const e of await readdir(path.join(root, dir), { withFileTypes: true })) {
      const rel = dir + '/' + e.name;
      if (e.isDirectory()) { if (depth > 0 && !e.name.startsWith('.') && e.name !== 'node_modules') await walk(rel, depth - 1); }
      else files.push(rel);
    }
  };
  for (const f of await readdir(root, { withFileTypes: true })) {
    if (f.isFile() && !f.name.startsWith('.')) files.push(f.name);
    else if (f.isDirectory() && ['src', 'tests', 'mcp', 'tools', 'deploy'].includes(f.name)) await walk(f.name, 3);
  }
  return {
    root, entry: 'src/main.js', config: CONFIG, files: files.sort(),
    commands: { build: 'node build.mjs', test: 'node tests/sim.test.mjs', serve: 'node server.mjs' },
    hint: '改数值用 set_tuning；改代码用 read_source / write_source，然后 run_tests 和 build。',
  };
}
async function readSource(a) {
  const p = safe(a.path), s = await stat(p);
  if (!s.isFile()) throw new Error('不是文件');
  if (s.size > 400000) throw new Error('文件超过 400 KB');
  return text(await readFile(p, 'utf8'));
}
async function writeSource(a) {
  const p = safe(a.path);
  if (!TEXT_EXT.has(path.extname(p))) throw new Error('只允许写入文本源码文件');
  if (typeof a.content !== 'string' || a.content.length > 400000) throw new Error('content 必须是字符串且不超过 400 KB');
  await writeFile(p, a.content);
  const rel = path.relative(root, p).split(path.sep).join('/');
  if (/\.m?js$/.test(rel)) {
    const c = await run(['--check', rel]);
    if (c.code) return { written: rel, syntax: 'error', error: c.stderr.trim().slice(0, 800) };
  }
  return { written: rel, bytes: Buffer.byteLength(a.content), syntax: 'ok' };
}
async function listTuning() {
  const c = await loadConfig();
  const data = {
    player: c.PLAYER, waves: c.WAVES, difficulty: c.DIFFICULTY, passives: c.PASSIVES,
    zombies: c.ZTYPES.map(z => ({ ...z })),
    weapons: c.WEAPONS.map(w => ({ id: w.id, name: w.name, kind: w.kind, price: w.price, upg: w.upg, levels: [1, 2, 3, 4, 5].map(L => w.stats(L)) })),
    skins: c.SKINS.map(s => ({ id: s.id, name: s.name, price: s.price })),
    gunSkins: c.GUN_SKINS.map(s => ({ id: s.id, name: s.name, price: s.price })),
  };
  return text(JSON.stringify(data, (k, v) => (v === Infinity ? '∞' : v), 2));
}
async function setTuning(a) {
  const { target, id, field } = a;
  if (!/^[a-zA-Z]+$/.test(field || '')) throw new Error('field 无效');
  const file = path.join(root, CONFIG), src = await readFile(file, 'utf8');
  let re, rep;
  if (target === 'zombie' || target === 'weapon') {
    if (!/^[a-z]+$/.test(id || '')) throw new Error('id 无效');
    const c = await loadConfig();
    const list = target === 'zombie' ? c.ZTYPES : c.WEAPONS;
    if (!list.some(x => x.id === id)) throw new Error(`没有 ${target} "${id}"`);
    if (target === 'weapon' && field !== 'price' && field !== 'upg') {
      const e = a.expr;
      if (typeof e !== 'string' || e.length > 120 || !/^[0-9A-Za-z\s+\-*/().?:><=!&|]+$/.test(e)) throw new Error('expr 只能包含数字、L、Infinity、运算符和 Math.*，最长 120 字符');
      re = new RegExp(`(\\{ id: '${id}',[\\s\\S]*?\\b${field}: )([^,\\n}]+)`); rep = `$1${e}`;
    } else {
      if (typeof a.value !== 'number' || !Number.isFinite(a.value) || a.value < 0) throw new Error('value 必须是非负数');
      re = new RegExp(`(\\{ id: '${id}',[\\s\\S]*?\\b${field}: )(-?[0-9.]+)`); rep = `$1${a.value}`;
    }
  } else if (target === 'wave' || target === 'player') {
    if (typeof a.value !== 'number' || !Number.isFinite(a.value) || a.value < 0) throw new Error('value 必须是非负数');
    const name = target === 'wave' ? 'WAVES' : 'PLAYER';
    re = new RegExp(`(${name} = \\{[\\s\\S]*?\\b${field}: )(-?[0-9.]+)`); rep = `$1${a.value}`;
  } else throw new Error('target 必须是 zombie / weapon / wave / player');
  if (!re.test(src)) throw new Error(`在 ${target} ${id || ''} 里找不到数值字段 ${field}`);
  const out = src.replace(re, rep);
  if (out === src) throw new Error('值没有变化');
  await writeFile(file, out);
  const chk = await run(['--check', CONFIG]);
  if (chk.code) { await writeFile(file, src); throw new Error('修改后语法检查失败，已还原：' + chk.stderr.trim().slice(0, 600)); }
  const t = await run(['tests/sim.test.mjs']);
  if (t.code) { await writeFile(file, src); throw new Error('修改后测试未通过，已自动还原。\n' + testSummary(t.stdout)); }
  const b = await run(['build.mjs']);
  return { ok: true, changed: `${target} ${id || ''} ${field}`, tests: testSummary(t.stdout), build: b.code === 0 ? b.stdout.trim() : b.stderr.trim().slice(-600) };
}
async function simulate(a) {
  const args = ['mcp/simulate.mjs', '--seed', String(a.seed ?? 1), '--difficulty', String(a.difficulty ?? 1), '--maxWaves', String(a.maxWaves ?? 8), '--coop', a.coop ? '1' : '0'];
  const r = await run(args);
  if (r.code) throw new Error('模拟失败：' + r.stderr.trim().slice(-600));
  return text(r.stdout.trim());
}
async function serve(a) {
  const port = Number(a.port) || 8080;
  if (serverProc) return { alreadyRunning: true, pid: serverProc.pid, url: `http://localhost:${port}/` };
  serverProc = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, PORT: String(port) }, detached: true, stdio: 'ignore' });
  serverProc.unref();
  return { started: true, pid: serverProc.pid, url: `http://localhost:${port}/`, note: '同一局域网的队友访问 http://<本机局域网 IP>:' + port + '/；用 stop_serve 停止' };
}
function stopServe() {
  if (!serverProc) return { running: false };
  try { process.kill(serverProc.pid); } catch (e) { /* 已经退出 */ }
  const pid = serverProc.pid;
  serverProc = null;
  return { stopped: true, pid };
}
const HANDLERS = {
  project_overview: projectOverview, read_source: readSource, write_source: writeSource, list_tuning: listTuning, set_tuning: setTuning,
  run_tests: async () => { const t = await run(['tests/sim.test.mjs']); return text(testSummary(t.stdout + t.stderr) || t.stderr.slice(-800)); },
  build: async () => { const b = await run(['build.mjs']); return text(b.code === 0 ? b.stdout.trim() : b.stderr.trim().slice(-800)); },
  simulate, serve, stop_serve: stopServe,
};

// ---------- JSON-RPC（MCP）----------
const send = obj => process.stdout.write(JSON.stringify(obj) + '\n');
const SUPPORTED = ['2025-06-18', '2025-03-26', '2024-11-05'];
async function handle(msg) {
  const { id, method, params } = msg;
  const reply = result => { if (id !== undefined) send({ jsonrpc: '2.0', id, result }); };
  if (method === 'initialize') {
    const v = params && SUPPORTED.includes(params.protocolVersion) ? params.protocolVersion : '2024-11-05';
    reply({ protocolVersion: v, capabilities: { tools: {} }, serverInfo: { name: 'zombie-crisis-3d', version: '1.0.0' } });
  } else if (method === 'ping') reply({});
  else if (method === 'tools/list') reply({ tools: TOOLS });
  else if (method === 'resources/list') reply({ resources: [] });
  else if (method === 'prompts/list') reply({ prompts: [] });
  else if (method === 'tools/call') {
    const name = params && params.name, fn = HANDLERS[name];
    if (!fn) { send({ jsonrpc: '2.0', id, error: { code: -32602, message: `未知工具: ${name}` } }); return; }
    try {
      const out = await fn((params && params.arguments) || {});
      send({ jsonrpc: '2.0', id, result: out && out.content ? out : text(out) });
    } catch (e) {
      send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: '错误：' + (e && e.message ? e.message : String(e)) }], isError: true } });
    }
  } else if (id !== undefined) send({ jsonrpc: '2.0', id, error: { code: -32601, message: `不支持的方法: ${method}` } });
}
const rl = createInterface({ input: process.stdin });
rl.on('line', line => {
  const s = line.trim();
  if (!s) return;
  let msg;
  try { msg = JSON.parse(s); } catch (e) { send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON 解析失败' } }); return; }
  handle(msg).catch(e => { if (msg.id !== undefined) send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: String(e && e.message || e) } }); });
});
process.on('uncaughtException', e => process.stderr.write('[mcp] ' + (e && e.stack || e) + '\n'));
