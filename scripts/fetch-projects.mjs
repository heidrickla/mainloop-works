// Writes src/data/projects.json and public/img/ from site-gen's projects.json.
// Remote by default; PROJECTS_JSON=<path> reads a local copy and its sibling img/ folder.
// Every failure exits non-zero and names the URL or path: there is no fallback to old data.
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ORIGIN = "https://heidrickla.github.io";
const REMOTE_JSON = `${ORIGIN}/projects.json`;
const IMAGE_SRC = /^img\/[A-Za-z0-9._-]+$/;
const CARD_URL = /^https:\/\/github\.com\/[A-Za-z0-9._/-]+$/;
const SECTIONS = ["featured", "home_assistant", "more"];
const TIMEOUT_MS = 30_000;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataFile = path.join(root, "src", "data", "projects.json");
const imgDir = path.join(root, "public", "img");

class FetchFailure extends Error {}

// Throws rather than calling process.exit, which aborts Node on Windows while fetch handles are open.
function fail(where, why) {
  throw new FetchFailure(`${where}: ${why}`);
}

function isString(value) {
  return typeof value === "string";
}

// Checks the shape the site renders and returns the image paths it names.
function validate(data, where) {
  if (data === null || typeof data !== "object" || Array.isArray(data)) fail(where, "not a JSON object");
  for (const key of ["owner", "name", "eyebrow", "headline", "summary", "built"]) {
    if (!isString(data[key])) fail(where, `"${key}" is not a string`);
  }
  const images = new Set();
  for (const section of SECTIONS) {
    const cards = data[section];
    if (!Array.isArray(cards)) fail(where, `"${section}" is not an array`);
    cards.forEach((card, i) => {
      const at = `${section}[${i}]`;
      if (card === null || typeof card !== "object") fail(where, `${at} is not an object`);
      if (!isString(card.name) || !isString(card.desc)) fail(where, `${at} lacks a name or desc string`);
      if (!isString(card.url) || !CARD_URL.test(card.url)) fail(where, `${at}.url is not a https://github.com/ link`);
      if (card.tag !== null && !isString(card.tag)) fail(where, `${at}.tag is neither null nor a string`);
      if (!Array.isArray(card.badges) || !card.badges.every(isString)) fail(where, `${at}.badges is not a string array`);
      if (card.image !== null) {
        const image = card.image;
        if (typeof image !== "object" || !isString(image.src) || !isString(image.alt)) {
          fail(where, `${at}.image is neither null nor {src, alt}`);
        }
        const name = image.src.slice("img/".length);
        if (!IMAGE_SRC.test(image.src) || name.startsWith(".")) {
          fail(where, `${at}.image.src "${image.src}" is not a relative img/<name> path`);
        }
        images.add(name);
      }
    });
  }
  return [...images];
}

async function download(url) {
  let response;
  try {
    response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (error) {
    fail(url, `request failed (${error.cause?.code ?? error.message})`);
  }
  if (new URL(response.url).origin !== ORIGIN || !response.ok) {
    await response.body?.cancel();
    if (!response.ok) fail(url, `HTTP ${response.status}`);
    fail(url, `redirected off ${ORIGIN} to ${response.url}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function main() {
  const local = process.env.PROJECTS_JSON;
  let data;
  let images;
  let copyImage;

  if (local) {
    const file = path.resolve(root, local);
    let text;
    try {
      text = await readFile(file, "utf8");
    } catch (error) {
      fail(file, `cannot read (${error.code ?? error.message})`);
    }
    try {
      data = JSON.parse(text);
    } catch (error) {
      fail(file, `not valid JSON (${error.message})`);
    }
    images = validate(data, file);
    const sourceDir = path.join(path.dirname(file), "img");
    copyImage = async (name) => {
      const source = path.join(sourceDir, name);
      try {
        await copyFile(source, path.join(imgDir, name));
      } catch (error) {
        fail(source, `cannot copy (${error.code ?? error.message})`);
      }
    };
  } else {
    const body = await download(REMOTE_JSON);
    try {
      data = JSON.parse(body.toString("utf8"));
    } catch (error) {
      fail(REMOTE_JSON, `not valid JSON (${error.message})`);
    }
    images = validate(data, REMOTE_JSON);
    copyImage = async (name) => {
      const bytes = await download(`${ORIGIN}/img/${name}`);
      await writeFile(path.join(imgDir, name), bytes);
    };
  }

  // public/img/ and src/data/ are generated, so each run starts them empty.
  await rm(imgDir, { recursive: true, force: true });
  await mkdir(imgDir, { recursive: true });
  for (const name of images) await copyImage(name);
  await mkdir(path.dirname(dataFile), { recursive: true });
  await writeFile(dataFile, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`fetch-projects: ${local ? path.resolve(root, local) : REMOTE_JSON}: ${images.length} images, built ${data.built}`);
}

try {
  await main();
} catch (error) {
  console.error(`fetch-projects: ${error instanceof FetchFailure ? error.message : error.stack}`);
  process.exitCode = 1;
}
