// Render every scene of an episode in one aspect ratio.
// Scene length is driven by its narration: the visual holds until the voice finishes.
const { capture } = require('./lib/capture');
const fs = require('fs'), path = require('path'), cp = require('child_process');

const epDir  = path.resolve(process.argv[2]);
const aspect = process.argv[3] || 'landscape';
const spec   = JSON.parse(fs.readFileSync(path.join(epDir, 'scenes.json'), 'utf8'));
const out    = path.join(epDir, 'build', aspect);
fs.mkdirSync(out, { recursive: true });

const probeDur = f =>
  parseFloat(cp.execSync(
    `ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "${f}"`).toString().trim());

(async () => {
  const clips = [];
  for (const s of spec.scenes) {
    const vo = path.join(epDir, 'audio', `${s.id}.wav`);
    if (!fs.existsSync(vo)) throw new Error(`missing narration: ${vo}`);
    const voS = probeDur(vo);

    // Capture once with no tail, measure the animation, then hold to cover the
    // narration plus a short beat so cuts never land on the last syllable.
    const probe = await capture({
      template: path.join(__dirname, 'templates', s.template),
      data: s.data, aspect, fps: 30, outDir: path.join(out, '_probe'), holdAfter: 0,
    });
    fs.rmSync(path.join(out, '_probe'), { recursive: true, force: true });

    const target = Math.max(probe.durationS, voS + 0.7);
    const r = await capture({
      template: path.join(__dirname, 'templates', s.template),
      data: s.data, aspect, fps: 30, outDir: path.join(out, s.id),
      holdAfter: target - probe.durationS,
    });

    const clip = path.join(out, `${s.id}.mp4`);
    cp.execSync(`ffmpeg -hide_banner -loglevel error -y -framerate 30 -i "${path.join(out, s.id)}/f%05d.png" ` +
      `-i "${vo}" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p ` +
      `-c:a aac -b:a 192k -af "apad=pad_dur=1" -shortest "${clip}"`);
    clips.push(clip);
    console.log(`${s.id}  anim ${probe.durationS.toFixed(2)}s  vo ${voS.toFixed(2)}s  -> ${r.durationS.toFixed(2)}s`);
  }

  const list = path.join(out, 'concat.txt');
  fs.writeFileSync(list, clips.map(c => `file '${c}'`).join('\n'));
  const final = path.join(epDir, 'build', `${spec.episode}-${aspect}.mp4`);
  cp.execSync(`ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i "${list}" -c copy "${final}"`);
  console.log('wrote', final, probeDur(final).toFixed(2) + 's');
})();
