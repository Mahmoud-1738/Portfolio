import test from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { verifyMusic } from "../scripts/verifyMusic.js";

const filename = "music.mp3";
const revision = "a".repeat(40);
const upload = {
  sha: "b".repeat(40),
  author: { id: 180165597 },
  committer: { login: "web-flow" },
  commit: {
    verification: { verified: true },
    committer: { date: "2026-04-04T10:00:00Z" },
  },
};
const mp3 = Buffer.alloc(384 * 60);
for (let i = 0; i < mp3.length; i += 384) mp3.set([255, 251, 0x94, 0], i);

function githubMock(history, file = mp3, encodedName = filename) {
  return async (url, opts) => {
    assert.equal(opts.redirect, "error");
    if (
      url ===
      `https://api.github.com/repos/Mahmoud-1738/Portfolio/commits?sha=${revision}&path=src/assets/${encodedName}&per_page=1`
    )
      return Response.json(history);
    assert.equal(
      url,
      `https://raw.githubusercontent.com/Mahmoud-1738/Portfolio/${upload.sha}/src/assets/${encodedName}`,
    );
    return new Response(file);
  };
}

test("allows the exact owner upload on a later build", async () => {
  await verifyMusic(filename, mp3, revision, githubMock([upload]));
});

test("rejects other accounts, unsigned changes, missing records and changed files", async () => {
  for (const record of [
    { ...upload, author: { id: 99 } },
    { ...upload, committer: { login: "unverified" } },
    { ...upload, commit: { verification: { verified: false } } },
    { ...upload, author: null },
    { ...upload, sha: "invalid" },
  ])
    await assert.rejects(
      verifyMusic(filename, mp3, revision, githubMock([record])),
      /owner/,
    );
  await assert.rejects(
    verifyMusic(filename, mp3, revision, githubMock([])),
    /owner/,
  );
  await assert.rejects(
    verifyMusic(filename, mp3, revision, githubMock([upload], Buffer.of(1))),
    /differs/,
  );
});

test("fails closed when GitHub is unavailable or validation fails", async () => {
  await assert.rejects(
    verifyMusic(
      filename,
      mp3,
      revision,
      async () => new Response(null, { status: 403 }),
    ),
    /verify/,
  );
  await assert.rejects(
    verifyMusic(filename, Buffer.from("foo"), revision, githubMock([upload])),
    /invalid/,
  );
  await assert.rejects(
    verifyMusic(filename, mp3, "", githubMock([upload])),
    /revision/,
  );
});

test("checks named uploads before removing ID3 tags for playback", async () => {
  const withTag = Buffer.concat([
    Buffer.from([73, 68, 51, 4, 0, 0, 0, 0, 0, 3, 65, 66, 67]),
    mp3,
  ]);
  const name = "Music & video #1 (Live).mp3";
  const encoded = "Music%20%26%20video%20%231%20(Live).mp3";
  const { audio, uploaded } = await verifyMusic(
    name,
    withTag,
    revision,
    githubMock([upload], withTag, encoded),
  );
  assert.deepEqual(audio, mp3);
  assert.equal(uploaded, Date.parse(upload.commit.committer.date));
  await assert.rejects(
    verifyMusic(name, withTag, revision, githubMock([upload], mp3, encoded)),
    /differs/,
  );
});

test("rejects paths outside the audio folder and non-MP3 extensions", async () => {
  for (const name of [
    "../song.mp3",
    "nested/file.mp3",
    "file.mp3.php",
    "file.wav",
  ]) {
    await assert.rejects(
      verifyMusic(name, mp3, revision, githubMock([upload])),
      /filename/,
    );
  }
});
