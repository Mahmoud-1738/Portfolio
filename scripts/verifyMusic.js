import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";
import { env } from "node:process";
import { inspectMp3, MAX_BYTES } from "../src/music/mp3.js";

const ownerId = 180165597;
const repo = "Mahmoud-1738/Portfolio";
const path = "src/assets/music.mp3";
const shaPattern = /^[0-9a-f]{40}$/;

async function get(url, request) {
  const response = await request(url, {
    redirect: "error",
    signal: AbortSignal.timeout(15000),
    headers: { "User-Agent": "Mahmoud-Portfolio-Build" },
  });
  if (!response.ok)
    throw new Error("Cannot verify the music upload with GitHub.");
  return response;
}

// Verify the commit that last touched this file, even on a later code-only build.
// A Git author name or email alone is not proof of an authenticated upload.
export async function verifyMusic(bytes, revision, request = fetch) {
  if (!shaPattern.test(revision)) throw new Error("Missing Git revision.");
  const { audio } = inspectMp3(bytes);
  if (audio.length !== bytes.length) {
    throw new Error(
      "Use /music to remove ID3 tags before uploading music.mp3.",
    );
  }

  const history = await get(
    `https://api.github.com/repos/${repo}/commits?sha=${revision}&path=${path}&per_page=1`,
    request,
  );
  const [change] = await history.json();
  if (
    !shaPattern.test(change?.sha) ||
    change.author?.id !== ownerId ||
    change.committer?.login !== "web-flow" ||
    change.commit?.verification?.verified !== true
  ) {
    throw new Error(
      "The portfolio owner must upload music.mp3 in GitHub's web interface.",
    );
  }

  const original = await get(
    `https://raw.githubusercontent.com/${repo}/${change.sha}/${path}`,
    request,
  );
  if (!bytes.equals(new Uint8Array(await original.arrayBuffer()))) {
    throw new Error("The local music file differs from the verified upload.");
  }
}

export async function checkPublishedMusic() {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat) return;
  if (!stat.isFile() || stat.size > MAX_BYTES)
    throw new Error("Expected a regular MP3 up to 4 MB.");
  const revision =
    env.VERCEL_GIT_COMMIT_SHA ||
    execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  await verifyMusic(readFileSync(path), revision);
}
