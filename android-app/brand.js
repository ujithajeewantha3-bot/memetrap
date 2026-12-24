// Puts the game's own logo on the launcher icon and the start screen of the generated Android project.
const fs = require('fs'), path = require('path'), sharp = require('sharp');
const res = path.join(__dirname, 'android/app/src/main/res'), BG = '#060406';
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = html.match(/bg\/logo\.png['"]\s*:\s*['"]data:image\/\w+;base64,([^'"]+)/);
if (!m) throw new Error('logo not found in index.html');
const logo = Buffer.from(m[1], 'base64');
const on = async (w, h, size, bg) => sharp({ create: { width: w, height: h, channels: 4, background: bg } })
  .composite([{ input: await sharp(logo).resize(Math.round(size), Math.round(size), { fit: 'inside' }).toBuffer(), gravity: 'centre' }]).png().toBuffer();
(async () => {
  for (const [d, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
    const dir = path.join(res, 'mipmap-' + d), s = 48 * k, f = 108 * k;
    const sq = await on(s, s, s * 0.94, BG);
    const round = Buffer.from(`<svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}"/></svg>`);
    fs.writeFileSync(path.join(dir, 'ic_launcher.png'), sq);
    fs.writeFileSync(path.join(dir, 'ic_launcher_round.png'), await sharp(sq).composite([{ input: round, blend: 'dest-in' }]).png().toBuffer());
    fs.writeFileSync(path.join(dir, 'ic_launcher_foreground.png'), await on(f, f, f * 0.62, { r: 0, g: 0, b: 0, alpha: 0 }));
  }
  fs.writeFileSync(path.join(res, 'values/ic_launcher_background.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${BG}</color>\n</resources>\n`);
  for (const d of fs.readdirSync(res).filter(d => d.startsWith('drawable'))) {
    const p = path.join(res, d, 'splash.png'); if (!fs.existsSync(p)) continue;
    const { width: w, height: h } = await sharp(p).metadata();
    fs.writeFileSync(p, await on(w, h, Math.min(w, h) * 0.55, BG));
  }
  fs.writeFileSync(path.join(__dirname, 'icon-512.png'), await on(512, 512, 480, BG));
  // the save stays on the phone: no copy through backup tools
  const mf = path.join(__dirname, 'android/app/src/main/AndroidManifest.xml'), mx = fs.readFileSync(mf, 'utf8');
  if (!mx.includes('android:allowBackup="true"')) throw new Error('allowBackup not found in the manifest');
  fs.writeFileSync(mf, mx.replace('android:allowBackup="true"', 'android:allowBackup="false"'));
  // the app never hands files to other apps, so the template's access to all of shared storage is taken out
  const fp = path.join(res, 'xml/file_paths.xml'), fx = fs.readFileSync(fp, 'utf8');
  if (!/<external-path[^>]*\/>/.test(fx)) throw new Error('external-path not found in file_paths.xml');
  fs.writeFileSync(fp, fx.replace(/\s*<external-path[^>]*\/>/g, ''));
  // versionCode has to grow with every upload, so it follows the build number
  const g = path.join(__dirname, 'android/app/build.gradle'), n = process.env.GITHUB_RUN_NUMBER || '1';
  fs.writeFileSync(g, fs.readFileSync(g, 'utf8').replace(/versionCode \d+/, 'versionCode ' + n).replace(/versionName "[^"]*"/, `versionName "1.0.${n}"`));
  console.log('icons and start screen ready, version', n);
})().catch(e => { console.error(e); process.exit(1); });
