// Shared by the preview and publication checks. Size and duration are independent
// limits because low-bitrate files can be very long even when they are small.
export const MAX_BYTES = 4 * 1024 * 1024;
export const MAX_SECONDS = 5 * 60;
const rates = [44100, 48000, 32000];
const mpeg1 = [
  0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320,
];
const mpeg2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];

function invalid() {
  throw new Error("invalid");
}

// Require a continuous sequence of complete MPEG Layer III frames. Never use
// the file name, MIME type or an ID3 marker alone as evidence of audio.
export function inspectMp3(bytes) {
  if (!(bytes instanceof Uint8Array) || !bytes.length) invalid();
  if (bytes.length > MAX_BYTES) throw new Error("size");
  let start = 0;
  let end = bytes.length;

  // Omit ID3 tags (including cover art and private metadata) from playback.
  if (bytes[0] === 73 && bytes[1] === 68 && bytes[2] === 51) {
    if (end < 10 || bytes[3] < 2 || bytes[3] > 4) invalid();
    let size = 0;
    for (const byte of bytes.subarray(6, 10)) {
      if (byte > 127) invalid();
      size = size * 128 + byte;
    }
    start = 10 + size + (bytes[3] === 4 && bytes[5] & 16 ? 10 : 0);
  }
  if (
    end >= 128 &&
    bytes[end - 128] === 84 &&
    bytes[end - 127] === 65 &&
    bytes[end - 126] === 71
  )
    end -= 128;

  let sampleRate;
  let samples = 0;
  for (let offset = start; offset < end; ) {
    if (offset + 4 > end) invalid();
    const flags = bytes[offset + 1];
    const version = (flags >> 3) & 3;
    const format = bytes[offset + 2];
    if (bytes[offset] !== 255 || (flags & 0xe6) !== 0xe2 || version === 1)
      invalid();
    const rate =
      rates[(format >> 2) & 3] / (version === 3 ? 1 : version === 2 ? 2 : 4);
    const kbps = (version === 3 ? mpeg1 : mpeg2)[format >> 4];
    if (!rate || !kbps || (sampleRate && sampleRate !== rate)) invalid();
    sampleRate = rate;
    const count = version === 3 ? 1152 : 576;
    const padding = (format >> 1) & 1;
    offset += Math.floor((count * kbps * 1000) / (8 * rate)) + padding;
    if (offset > end) invalid();
    samples += count;
    if (samples > MAX_SECONDS * rate) throw new Error("duration");
  }
  if (!sampleRate) invalid();
  if (samples < sampleRate) throw new Error("duration");
  return { audio: bytes.subarray(start, end), seconds: samples / sampleRate };
}
