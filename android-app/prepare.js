// Turns ../index.html (the web game) into the app's web folder: fonts are bundled so it runs offline,
// and Android's back button and app switching are connected to the game's own menu.
const fs = require('fs'), path = require('path');
const root = __dirname, www = path.join(root, 'www');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'fonts'), { recursive: true });
let html = fs.readFileSync(path.join(root, '..', 'index.html'), 'utf8');

const fonts = [
  ['Bebas Neue', 'bebas-neue', 'latin', 400], ['IM Fell English SC', 'im-fell-english-sc', 'latin', 400],
  ['Noto Sans Sinhala', 'noto-sans-sinhala', 'sinhala', 400], ['Noto Sans Sinhala', 'noto-sans-sinhala', 'sinhala', 600],
  ['Noto Sans Sinhala', 'noto-sans-sinhala', 'latin', 400], ['Noto Sans Sinhala', 'noto-sans-sinhala', 'latin', 600],
  ['Noto Serif Sinhala', 'noto-serif-sinhala', 'sinhala', 400], ['Noto Serif Sinhala', 'noto-serif-sinhala', 'sinhala', 600]
];
const range = { latin: 'U+0000-00FF,U+2013-2014,U+2018-201D,U+2026', sinhala: 'U+0D81-0DF4,U+200C-200D,U+25CC,U+111E1-111F4' };
const css = fonts.map(([family, pkg, sub, w]) => {
  const f = `${pkg}-${sub}-${w}-normal.woff2`;
  fs.copyFileSync(path.join(root, 'node_modules/@fontsource', pkg, 'files', f), path.join(www, 'fonts', f));
  return `@font-face{font-family:'${family}';font-weight:${w};font-display:swap;src:url(fonts/${f}) format('woff2');unicode-range:${range[sub]}}`;
}).join('\n');
const link = /<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/g;
if (!link.test(html)) throw new Error('font link not found in index.html');
html = html.replace(link, '');
html = html.replace('</head>', () => `<style>\n${css}\n</style>\n</head>`);

const bridge = `<script>
(function(){
  var App=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;if(!App)return;
  var $=function(i){return document.getElementById(i);};
  function menuOpen(){return $('menu').classList.contains('on');}
  App.addListener('backButton',function(){
    if(!menuOpen()){$('menuBtn').click();return;}
    var back=document.querySelector('#s-levels.on #b-lback,#s-chars.on #b-cback,#s-prem.on #b-pback,#s-set.on #b-sback');
    if(back)back.click();else App.exitApp();
  });
  App.addListener('appStateChange',function(s){if(!s.isActive&&!menuOpen())$('menuBtn').click();});
})();
</script>
`;
const end = html.lastIndexOf('</body>');
if (end < 0) throw new Error('no </body> in index.html');
html = html.slice(0, end) + bridge + html.slice(end);
// the app adds its own bridge script, so here inline scripts are allowed; outside servers stay blocked
if (!/script-src [^;]*;/.test(html)) throw new Error('no security policy in index.html');
html = html.replace(/script-src [^;]*;/, "script-src 'self' 'unsafe-inline';");
fs.writeFileSync(path.join(www, 'index.html'), html);
console.log('www ready', (html.length / 1e6).toFixed(1) + ' MB,', fonts.length, 'fonts');
