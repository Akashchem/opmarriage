import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
// No package installation, network access or user data is needed to build V6.
let html = readFileSync('public/index.html', 'utf8').replace("connect-src 'none'", "connect-src 'self'").replace('img-src data: blob:', "img-src 'self' data: blob:");
const images = [...html.matchAll(/src="(data:image\/[^;]+;base64,[A-Za-z0-9+/=]+)"/g)].map(x => x[1]);
const hero = images.at(-1) || '';
const homeStart = html.indexOf('function renderHome(){');
const homeEnd = html.indexOf('function alertFor(', homeStart);
if (homeStart < 0 || homeEnd < 0) throw new Error('Unsupported baseline: home anchors missing.');
html = html.slice(0, homeStart) + 'function renderHome(){return "";}\n' + html.slice(homeEnd);
// Remove the earlier V5 presentation extension; its storage shape is retained.
const v5start = html.indexOf('function v5Topics(){');
if (v5start >= 0) html = html.slice(0, v5start) + '\nrender();\n</script>\n</body>\n</html>\n';
if (!html.includes('compatibility:v5Clean(m.compatibility)')) {
  html = html.replace('return {id:id(m.id),name:txt(m.name', 'return {compatibility:v5Clean(m.compatibility),id:id(m.id),name:txt(m.name');
}
html = html.replace("name:'Aarav'", "name:'Ananya'").replace("name:'Kiran'", "name:'Rhea'");
html = html.replace('Operation Arranged Marriage | Your private match journal', 'OP Marriage | One rishta. One step at a time.');
html = html.replace('</style>', '\n' + readFileSync('src/v6.css', 'utf8') + '\n</style>');
const js = ['src/questions.js', 'src/v6.js'].map(p => readFileSync(p, 'utf8')).join('\n');
if (!/render\(\);\s*<\/script>\s*<\/body>\s*<\/html>\s*$/.test(html)) throw new Error('Unsupported baseline: final render anchor missing.');
html = html.replace(/render\(\);\s*<\/script>\s*<\/body>\s*<\/html>\s*$/, 'const V6_HERO=' + JSON.stringify(hero) + ';\n' + js + '\nrender();\n</script>\n</body>\n</html>\n');
html = html.replace('Operation Arranged Marriage v2.', 'Operation Arranged Marriage V6.');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!script) throw new Error('Missing application script.');
new vm.Script(script); // Stop deployment on JavaScript syntax errors.
html = html.replace('</head>', '<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2"></head>');
mkdirSync('dist', { recursive: true });
writeFileSync('dist/favicon.svg', "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 46 46\"><defs><linearGradient id=\"g\" x2=\"1\" y2=\"1\"><stop stop-color=\"#c82d58\"/><stop offset=\"1\" stop-color=\"#ce4339\"/></linearGradient></defs><path fill=\"url(#g)\" d=\"M18.5 0H27.5Q43.5 0 43.5 16V30Q43.5 46 27.5 46H6.5Q2.5 46 2.5 42V16Q2.5 0 18.5 0Z\"/><g transform=\"translate(11.5 11.5) scale(.958333)\" fill=\"none\" stroke=\"white\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11a8 8 0 0 1-8 8H7l-5 3 2-6a8 8 0 1 1 17-5Z\"/><path d=\"M7 10h10m-10 4h6\"/></g></svg>");
writeFileSync('dist/index.html', html);
writeFileSync('dist/_headers', '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: DENY\n  Cache-Control: no-cache\n');
console.log('V6 built: ' + Buffer.byteLength(html) + ' bytes; SHA256 ' + createHash('sha256').update(html).digest('hex'));
