import test from "node:test";
import assert from "node:assert/strict";
import {
  createMusicMotion,
  createMusicResponse,
} from "../src/music/response.js";

function tone(hz, db, sampleRate = 48000) {
  return {
    context: { sampleRate, state: "running" },
    fftSize: 2048,
    frequencyBinCount: 1024,
    getFloatFrequencyData(spectrum) {
      spectrum.fill(-Infinity);
      spectrum[Math.round((hz * this.fftSize) / sampleRate)] = db;
    },
  };
}

test("classifies bass, midrange and treble by frequency at different sample rates", () => {
  for (const sampleRate of [44100, 48000, 96000]) {
    for (const [hz, band] of [
      [85, "bass"],
      [880, "mid"],
      [5500, "high"],
    ]) {
      const levels = createMusicResponse().sample(
        tone(hz, -22, sampleRate),
        80,
      );
      for (const key of ["bass", "mid", "high"]) {
        if (key === band) assert.ok(levels[key] > 0.4);
        else assert.equal(levels[key], 0);
      }
    }
  }
});

test("loud bass retains dynamics and kicks peak above a sustained note", () => {
  const { sample } = createMusicResponse();
  const low = tone(90, -28);
  const loud = tone(90, -15);
  for (let i = 0; i < 60; i++) sample(low, 33);
  const before = { ...sample(low, 33) };
  const kick = { ...sample(loud, 33) };
  assert.ok(kick.bass > before.bass + 0.2);
  assert.ok(kick.beat > 0.65);
  for (let i = 0; i < 60; i++) sample(loud, 33);
  const held = sample(loud, 33);
  assert.ok(held.beat < 0.01 && held.bass > 0.99);
});

test("silence and pausing settle to idle without reading a suspended analyser", () => {
  const { sample } = createMusicResponse();
  const idle = { bass: 0, mid: 0, high: 0, beat: 0 };
  assert.deepEqual(sample(null, 30), idle);
  assert.deepEqual(sample(tone(220, -Infinity), 30), idle);
  const music = tone(110, -8);
  sample(music, 100);
  music.context.state = "suspended";
  music.getFloatFrequencyData = () => assert.fail("unexpected analyser read");
  const fading = sample(music, 33);
  assert.ok(fading.bass > 0 && fading.bass < 0.9);
  for (let i = 0; i < 45; i++) sample(music, 33);
  assert.deepEqual(fading, idle);
});

test("a sharp attack eases into a visible pulse without a sudden change of pace", () => {
  const { pose, advance } = createMusicMotion();
  const kick = tone(90, -10);
  const frame = 1000 / 60;
  advance(kick, frame);
  assert.ok(pose.beat > 0 && pose.beat < 0.15);
  assert.ok(pose.time > frame && pose.time < frame * 1.05);
  for (let i = 0; i < 6; i++) advance(kick, frame);
  assert.ok(pose.beat > 0.65 && pose.bass > 0.5);
  for (let i = 0; i < 120; i++) advance(null, frame);
  assert.equal(pose.beat, 0);
  assert.equal(pose.bass, 0);
});

test("animation pace stays consistent across refresh rates and ignores long stalls", () => {
  const note = tone(440, -22);
  function run(fps) {
    const { pose, advance } = createMusicMotion();
    for (let i = 0; i < fps * 2; i++) advance(note, 1000 / fps);
    return pose;
  }
  const sixty = run(60);
  for (const fps of [30, 90, 120, 144]) {
    const other = run(fps);
    assert.ok(Math.abs(other.time - sixty.time) < 35);
    assert.ok(Math.abs(other.mid - sixty.mid) < 0.001);
  }
  const regular = createMusicMotion();
  const delayed = createMusicMotion();
  regular.advance(note, 1000 / 30);
  delayed.advance(note, 500);
  assert.deepEqual(delayed.pose, regular.pose);
});
