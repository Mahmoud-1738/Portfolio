import test from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { verifyMusic } from "../scripts/verifyMusic.js";

const revision = "a".repeat(40);
const upload = {
  sha: "b".repeat(40),
  author: { id: 180165597 },
  committer: { login: "web-flow" },
  commit: { verification: { verified: true } },
};
const mp3 = Buffer.alloc(384 * 60);
for (let i = 0; i < mp3.length; i += 384) mp3.set([255, 251, 0x94, 0], i);

function githubMock(history, file = mp3) {
  return async (url, opts) => {
    assert.equal(opts.redirect, "error");
    if (
      url ===
      `https://api.github.com/repos/Mahmoud-1738/Portfolio/commits?sha=${revision}&path=src/assets/music.mp3&per_page=1`
    )
      return Response.json(history);
    assert.equal(
      url,
      `https://raw.githubusercontent.com/Mahmoud-1738/Portfolio/${upload.sha}/src/assets/music.mp3`,
    );
    return new Response(file);
  };
}

test("allows the exact owner upload on a later build", async () => {
  await verifyMusic(mp3, revision, githubMock([upload]));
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
      verifyMusic(mp3, revision, githubMock([record])),
      /owner/,
    );
  await assert.rejects(verifyMusic(mp3, revision, githubMock([])), /owner/);
  await assert.rejects(
    verifyMusic(mp3, revision, githubMock([upload], Buffer.of(1))),
    /differs/,
  );
});

test("fails closed when GitHub is unavailable or validation fails", async () => {
  await assert.rejects(
    verifyMusic(mp3, revision, async () => new Response(null, { status: 403 })),
    /verify/,
  );
  await assert.rejects(
    verifyMusic(Buffer.from("foo"), revision, githubMock([upload])),
    /invalid/,
  );
  await assert.rejects(verifyMusic(mp3, "", githubMock([upload])), /revision/);
});
