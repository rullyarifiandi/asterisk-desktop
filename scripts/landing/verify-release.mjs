// Guard the Pages upload. A preview has no URLs and makes no release API request.
import assert from "node:assert/strict";
import { appendFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build, edition } from "../../landing/version.mjs";

const formats = {
  macOS: ["dmg", "pkg", "zip"],
  Windows: ["exe", "msi", "msix", "zip"],
  Linux: ["appimage", "deb", "rpm", "tar.gz", "tar.xz"],
};
const architectures = {
  x64: /(?:^|[-_ .])(amd64|x64|x86_64)(?=[-_ .]|$)/i,
  arm64: /(?:^|[-_ .])(arm64|aarch64)(?=[-_ .]|$)/i,
  universal: /(?:^|[-_ .])universal(?=[-_ .]|$)/i,
};
async function lookupRelease(url) {
  const token = process.env.GITHUB_TOKEN;
  return fetch(url, {
    redirect: "error",
    headers: token ? { Authorization: "Bearer " + token } : {},
  });
}
export async function verify(candidate, lookup = lookupRelease, display = edition) {
  if (candidate === null) return false;
  const { tag, assets } = candidate;
  assert.match(tag, /^v\d+\.\d+\.\d+(?:[-+][a-z0-9.+-]+)?$/i);
  const [major, minor, patch] = tag.slice(1).split(/[-+]/)[0].split(".").map(Number);
  assert(
    major > 0 || minor > 3 || (minor === 3 && patch > 25),
    "This page needs a release newer than v0.3.25",
  );
  assert(
    display.tag === "v" + display.version &&
      [major + "." + minor, [major, minor, patch].join(".")].includes(display.version),
    "Installer version does not match the landing page",
  );
  assert(Array.isArray(assets) && assets.length > 0, "Missing installers");
  const repo = "rullyarifiandi/asterisk-desktop";
  const response = await lookup(
    "https://api.github.com/repos/" + repo + "/releases/tags/" + encodeURIComponent(tag),
  );
  assert(response.ok, "Release lookup failed with HTTP " + response.status);
  const release = await response.json();
  assert(
    !release.draft && release.published_at && release.tag_name === tag,
    "Unpublished or mismatched release",
  );
  const files = new Set();
  for (const { platform, arch, file, sha256, bytes } of assets) {
    assert(!files.has(file), "Duplicate installer");
    files.add(file);
    assert(
      formats[platform]?.some((suffix) => file.toLowerCase().endsWith("." + suffix)),
      "Check platform and file type for " + file,
    );
    // Some package names omit the architecture. The release maintainer supplies it
    // in the manifest after inspecting the package. Reject any explicit mismatch.
    assert(Object.hasOwn(architectures, arch), "Unknown architecture");
    const token = Object.keys(architectures).find((key) => architectures[key].test(file));
    if (token) assert.equal(token, arch, "Architecture mismatch for " + file);
    const asset = release.assets.find((a) => a.name === file);
    assert(asset?.state === "uploaded" && asset.size > 0, file);
    assert.equal(asset.size, bytes, "Incorrect download size for " + file);
    assert.match(sha256, /^[a-f0-9]{64}$/);
    assert.equal(asset.digest, "sha256:" + sha256);
    const path = new URL(asset.browser_download_url);
    assert.equal(path.origin, "https://github.com");
    assert.equal(decodeURIComponent(path.pathname), "/" + repo + "/releases/download/" + tag + "/" + file);
  }
  return true;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const publish = await verify(build);
  if (!publish) console.log("Local preview. Pages deployment is paused.");
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, "publish=" + publish + "\n");
}
