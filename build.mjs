// 构建脚本：把 src/ 打包成 dist/game.js（IIFE，可直接 file:// 打开），
// 并生成一个完全自包含的单文件 HTML（双击即玩，无需服务器、无需联网）。
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const r = (...p) => path.join(root, ...p);

const result = await build({
  entryPoints: [r('src/main.js')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: true,
  legalComments: 'none',
  outfile: r('dist/game.js'),
  logLevel: 'warning',
  metafile: true,
});

const js = await readFile(r('dist/game.js'), 'utf8');
const html = await readFile(r('index.html'), 'utf8');
const marker = '<script src="dist/game.js"></script>';
if (!html.includes(marker)) throw new Error('index.html 中找不到脚本占位标记: ' + marker);
// 内联脚本里不能出现 "</script"，否则浏览器会提前结束脚本块
const safeJs = js.replace(/<\/script/gi, '<\\/script');
const single = html.replace(marker, () => `<script>\n${safeJs}\n</script>`);
await mkdir(r('dist'), { recursive: true });
await writeFile(r('dist/zombie-crisis-3d.html'), single);

const kb = n => (n / 1024).toFixed(0) + ' KB';
console.log(`dist/game.js               ${kb(Buffer.byteLength(js))}`);
console.log(`dist/zombie-crisis-3d.html ${kb(Buffer.byteLength(single))}  (单文件，双击即玩)`);
if (result.warnings.length) console.log('warnings:', result.warnings.length);
