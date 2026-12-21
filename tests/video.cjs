/* Homepage video section without a browser: node tests/video.cjs (from the repo root). */
const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict');
const src = fs.readFileSync('components/video.js', 'utf8');
function run(yt) {
  let clickFn, child;
  const btn = { addEventListener: (k, f) => { clickFn = f; } };
  const box = { dataset: { yt }, innerHTML: '', querySelector: () => btn, replaceChildren: c => { child = c; } };
  const doc = { getElementById: id => id === 'vbox' ? box : { textContent: 'See EDUNILIA in action' }, createElement: () => ({ focus() {} }) };
  vm.runInNewContext(src, { document: doc });
  return { box, click: () => { clickFn(); return child; } };
}
const empty = run(''); assert.match(empty.box.innerHTML, /vsoon/); assert.doesNotMatch(empty.box.innerHTML, /youtube|ytimg/);
const bad = run('"><script>x</script>'); assert.match(bad.box.innerHTML, /vsoon/); assert.doesNotMatch(bad.box.innerHTML, /script/);
const ok = run('Abc_DEF-123'); assert.match(ok.box.innerHTML, /i\.ytimg\.com\/vi\/Abc_DEF-123\/hqdefault\.jpg/); assert.doesNotMatch(ok.box.innerHTML, /<iframe/);
const f = ok.click(); assert.equal(f.src, 'https://www.youtube-nocookie.com/embed/Abc_DEF-123?autoplay=1&rel=0&playsinline=1'); assert.equal(f.allowFullscreen, true); assert.equal(f.title, 'See EDUNILIA in action');
console.log('PASS: placeholder with no id, unsafe id rejected, no YouTube request before play, privacy-enhanced player on play.');
