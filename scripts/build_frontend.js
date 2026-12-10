#!/usr/bin/env node
// WebUI の JSX を事前変換して src/web/static/dist/ に書き出す。
//   node scripts/build_frontend.js          変換して書き出す
//   node scripts/build_frontend.js --check  書き出さず、dist が最新か確かめる（食い違いがあれば終了コード 1）
// 変換元は index.html の <script src="/static/dist/js/..."> が指す js/ 以下のファイル（同じ相対パス・順番どおり）。
// 変換の設定は @babel/standalone の transformScriptTags が既定で使うものと同じ
//   presets: ["react","env"] / plugins: [transform-class-properties, transform-object-rest-spread, transform-flow-strip-types]
// Babel 本体は vendor/babel.min.js（ビルド時のみ使用。npm install は不要）。
'use strict';
const fs = require('fs');
const path = require('path');

const STATIC = path.resolve(__dirname, '..', 'src', 'web', 'static');
const DIST = path.join(STATIC, 'dist');
const CHECK = process.argv.includes('--check');

const Babel = require(path.join(STATIC, 'vendor', 'babel.min.js'));

function listSources() {
  const html = fs.readFileSync(path.join(STATIC, 'index.html'), 'utf8');
  const re = /<script\s+src="\/static\/dist\/(js\/[^"]+)"\s*><\/script>/g;
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  if (out.length === 0) throw new Error('index.html に /static/dist/js/ を読む script が見つかりません');
  return out;
}

function transform(rel) {
  const src = fs.readFileSync(path.join(STATIC, rel), 'utf8');
  const code = Babel.transform(src, {
    filename: '/static/' + rel,
    presets: ['react', 'env'],
    plugins: ['transform-class-properties', 'transform-object-rest-spread', 'transform-flow-strip-types'],
    sourceMaps: 'inline',
    sourceFileName: '/static/' + rel,
    targets: { browsers: undefined },
  }).code;
  const header = `// 自動生成: ${rel} から変換。直接編集しない。node scripts/build_frontend.js で作り直す\n`;
  return header + code + '\n';
}

function walk(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p, base) : [path.relative(base, p).split(path.sep).join('/')];
  });
}

const sources = listSources();
const expected = new Map();
for (const rel of sources) expected.set(rel, transform(rel));

if (CHECK) {
  const problems = [];
  const existing = new Set(walk(DIST));
  for (const [rel, text] of expected) {
    if (!existing.has(rel)) problems.push(`欠け: dist/${rel}`);
    else if (fs.readFileSync(path.join(DIST, rel), 'utf8') !== text) problems.push(`食い違い: dist/${rel}`);
  }
  for (const rel of existing) if (!expected.has(rel)) problems.push(`余分: dist/${rel}`);
  if (problems.length) {
    console.error('dist が古い、または壊れています。node scripts/build_frontend.js を実行してください。');
    for (const p of problems) console.error('  ' + p);
    process.exit(1);
  }
  console.log(`dist は最新です（${expected.size} ファイル）`);
} else {
  for (const rel of walk(DIST)) if (!expected.has(rel)) fs.unlinkSync(path.join(DIST, rel));
  for (const [rel, text] of expected) {
    const out = path.join(DIST, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, text);
  }
  console.log(`dist に ${expected.size} ファイルを書き出しました`);
}
