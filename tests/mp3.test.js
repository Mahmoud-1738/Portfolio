import test from "node:test";
import assert from "node:assert/strict";
import { inspectMp3, MAX_BYTES } from "../src/music/mp3.js";

// Structural fixtures with MPEG-1 Layer III frames at 48 kHz.
function frame(bitrate = 128) {
  const bytes = new Uint8Array(3 * bitrate);
  bytes.set([255, 251, bitrate === 128 ? 0x94 : 0x14, 0]);
  return bytes;
}

function repeatFrames(count, bitrate = 128) {
  const chunk = frame(bitrate);
  const bytes = new Uint8Array(count * chunk.length);
  for (let i = 0; i < bytes.length; i += chunk.length) bytes.set(chunk, i);
  return bytes;
}

const valid = repeatFrames(100);
test("keeps variable bitrate frames and removes ID3 tags", () => {
  const body = new Uint8Array([...valid, ...frame(32)]);
  const tag = [73, 68, 51, 4, 0, 0, 0, 0, 0, 3, 65, 66, 67];
  const tail = new Uint8Array(128);
  tail.set([84, 65, 71]);
  const { audio, seconds } = inspectMp3(
    new Uint8Array([...tag, ...body, ...tail]),
  );
  assert.deepEqual(audio, body);
  assert.equal(seconds, (101 * 1152) / 48000);
});

test("rejects fake, truncated and malformed files", () => {
  const malformed = valid.slice();
  malformed[384] = 0;
  for (const bytes of [
    new Uint8Array(),
    new TextEncoder().encode("<html>"),
    Uint8Array.of(73, 68, 51, 4, 0, 0, 255, 255, 255, 255),
    valid.subarray(0, valid.length - 1),
    malformed,
    new Uint8Array([...valid, 0, 0]),
  ])
    assert.throws(() => inspectMp3(bytes), /invalid/);
});

test("enforces file size and playback length independently", () => {
  assert.throws(() => inspectMp3(new Uint8Array(MAX_BYTES + 1)), /size/);
  assert.throws(() => inspectMp3(frame()), /duration/);
  assert.equal(inspectMp3(repeatFrames(12500, 32)).seconds, 300);
  assert.throws(() => inspectMp3(repeatFrames(12501, 32)), /duration/);
});
