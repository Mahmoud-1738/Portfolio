import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { env } from "node:process";
import { inspectMp3, MAX_BYTES } from "../src/music/mp3.js";

const ownerId = 180165597;
const repo = "Mahmoud-1738/Portfolio";
const folder = "src/assets";
const shaPattern = /^[0-9a-f]{40}$/;

async function get(url, request) {
  const response = await request(url, {
    redirect: "error",
    signal: AbortSignal.timeout(15000),
    headers: { "User-Agent": "Mahmoud-Portfolio-Build" },
  });
  if (!response.ok)
    throw new Error(
      `Cannot verify music with GitHub (HTTP ${response.status}).`,
    );
  return response;
}

// Verify the commit that last touched each exact path, even on a later code-only build.
// A Git author name or email alone is not proof of an authenticated upload.
export async function verifyMusic(filename, bytes, revision, request = fetch) {
  if (!shaPattern.test(revision)) throw new Error("Missing Git revision.");
  if (!/^[^/\\]+\.mp3$/i.test(filename))
    throw new Error("Expected an MP3 filename.");
  const { audio } = inspectMp3(bytes);
  const path = `${folder}/${encodeURIComponent(filename)}`;
  const history = await get(
    `https://api.github.com/repos/${repo}/commits?sha=${revision}&path=${path}&per_page=1`,
    request,
  );
  const [change] = await history.json();
  const uploaded = Date.parse(change?.commit?.committer?.date);
  if (
    !shaPattern.test(change?.sha) ||
    change.author?.id !== ownerId ||
    change.committer?.login !== "web-flow" ||
    change.commit?.verification?.verified !== true ||
    !Number.isFinite(uploaded)
  ) {
    throw new Error(
      `The portfolio owner must upload ${filename} in GitHub's web interface.`,
    );
  }

  const original = await get(
    `https://raw.githubusercontent.com/${repo}/${change.sha}/${path}`,
    request,
  );
  if (!bytes.equals(new Uint8Array(await original.arrayBuffer()))) {
    throw new Error(`${filename} differs from the verified upload.`);
  }
  // Compare the entire original before discarding tags and artwork for playback.
  return { audio, uploaded };
}

export function musicPlaylist() {
  const id = "virtual:portfolio-music";
  let dev = false;
  return {
    name: "portfolio-music",
    configResolved(config) {
      dev = config.command === "serve";
    },
    resolveId(source) {
      if (source === id) return "\0" + id;
    },
    async load(source) {
      if (source !== "\0" + id) return;
      const files = readdirSync(folder).filter((name) => /\.mp3$/i.test(name));
      if (!files.length) return "export default []";
      const revision =
        !dev &&
        (env.VERCEL_GIT_COMMIT_SHA ||
          execFileSync("git", ["rev-parse", "HEAD"], {
            encoding: "utf8",
          }).trim());
      const tracks = await Promise.all(
        files.map(async (filename) => {
          const path = `${folder}/${filename}`;
          const stat = lstatSync(path);
          if (!stat.isFile() || stat.size > MAX_BYTES)
            throw new Error(`Expected a regular MP3 up to 4 MB at ${path}.`);
          const title = filename
            .slice(0, -4)
            .replace(/\s*\(Official Visualizer\)$/i, "");
          if (dev)
            return {
              title,
              src: `/${folder}/${encodeURIComponent(filename)}`,
              uploaded: 0,
            };
          const { audio, uploaded } = await verifyMusic(
            filename,
            readFileSync(path),
            revision,
          );
          const hash = createHash("sha256")
            .update(audio)
            .digest("hex")
            .slice(0, 20);
          const fileName = `assets/music-${hash}.mp3`;
          this.emitFile({ type: "asset", fileName, source: audio });
          return { title, src: "/" + fileName, uploaded };
        }),
      );
      tracks.sort(
        (a, b) =>
          b.uploaded - a.uploaded || a.title.localeCompare(b.title, "en"),
      );
      return `export default ${JSON.stringify(tracks.map(({ title, src }) => ({ title, src })))}`;
    },
  };
}
