// Sum power in each frequency band. Float decibels preserve the dynamics of
// loud passages that would otherwise saturate the analyser's 0–255 output.
function level(spectrum, start, end, floor, ceiling) {
  let power = 0;
  for (let i = start; i < end; i++) power += 10 ** (spectrum[i] / 10);
  const db = 10 * Math.log10(power);
  const normalized = Math.min(1, Math.max(0, (db - floor) / (ceiling - floor)));
  return normalized ** 1.5;
}

// Follow attacks quickly, then ease back between hits, independent of frame rate.
function follow(current, target, ms, attack, release) {
  const scale = target > current ? attack : release;
  const value = target + (current - target) * Math.exp(-ms / scale);
  return value < 0.001 ? 0 : value;
}

export function createMusicResponse() {
  const response = { bass: 0, mid: 0, high: 0, beat: 0 };
  let spectrum;
  let baseline = 0;

  function sample(analyser, ms) {
    let bass = 0,
      mid = 0,
      high = 0;
    if (analyser?.context.state === "running") {
      if (spectrum?.length !== analyser.frequencyBinCount)
        spectrum = new Float32Array(analyser.frequencyBinCount);
      analyser.getFloatFrequencyData(spectrum);
      const bin = (hz) =>
        Math.min(
          spectrum.length,
          Math.ceil((hz * analyser.fftSize) / analyser.context.sampleRate),
        );
      bass = level(spectrum, bin(30), bin(180), -52, -15);
      mid = level(spectrum, bin(180), bin(2200), -53, -17);
      high = level(spectrum, bin(2200), bin(11500), -61, -24);
    }

    // Accentuate a kick above the recent backing level. Sustained bass
    // should widen the ribbon without holding it at the peak of a beat.
    const impact = bass * 0.8 + mid * 0.2;
    const beat = Math.min(1, Math.max(0, (impact - baseline) * 2.8));
    baseline = follow(baseline, impact, ms, 195, 280);
    response.beat = follow(response.beat, beat, ms, 24, 145);
    response.bass = follow(response.bass, bass, ms, 42, 155);
    response.mid = follow(response.mid, mid, ms, 58, 160);
    response.high = follow(response.high, high, ms, 32, 115);
    return response;
  }
  return { sample };
}

// Keep short transients in the analyser, but ease the drawing toward them.
// The ribbon's travel speed changes more slowly than its shape.
export function createMusicMotion() {
  const { sample } = createMusicResponse();
  const pose = { time: 0, bass: 0, mid: 0, high: 0, beat: 0 };
  let speed = 1;

  function advance(analyser, elapsed) {
    // Drop excess time after a stalled frame instead of leaping forward.
    const dt = Math.min(elapsed, 1000 / 30);
    const target = sample(analyser, dt);
    pose.beat = follow(pose.beat, target.beat, dt, 58, 72);
    pose.bass = follow(pose.bass, target.bass, dt, 72, 85);
    pose.mid = follow(pose.mid, target.mid, dt, 82, 95);
    pose.high = follow(pose.high, target.high, dt, 52, 70);

    const pace = 1 + 0.85 * pose.mid + 0.55 * pose.bass + 1.5 * pose.beat;
    speed = follow(speed, pace, dt, 150, 210);
    pose.time += speed * dt;
  }
  return { pose, advance };
}
