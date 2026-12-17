import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { open, seal } from "../transcript/vault.mjs";

const repo = fileURLToPath(new URL("..", import.meta.url));
const target = join(repo, "transcript", "transcript.enc");
const defaultPasswordPath = join(
  homedir(), "Library", "Application Support", "Open Water Field Notes", "transcript-password.txt",
);
const [, , sourceArg, passwordArg = defaultPasswordPath, ...extra] = process.argv;
if (!sourceArg || extra.length) {
  throw new Error("Usage: node scripts/encrypt-transcript.mjs <full-transcript.md> [password-file]");
}

for (const path of [resolve(sourceArg), resolve(passwordArg)]) {
  const pathFromRepo = relative(repo, path);
  if (!isAbsolute(pathFromRepo) && pathFromRepo !== ".." && !pathFromRepo.startsWith(`..${sep}`)) {
    throw new Error("Keep the plaintext transcript and password file outside the repository.");
  }
}

const source = await readFile(sourceArg);
const lessonCount = (source.toString("utf8").match(/^## \d+\.\d+ - /gm) ?? []).length;
if (lessonCount !== 58) {
  throw new Error(`Expected the full 58-lesson transcript; found ${lessonCount} lessons.`);
}

async function getPassword(path) {
  try {
    return (await readFile(path, "utf8")).trimEnd();
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await mkdir(dirname(path), { recursive: true, mode: 0o700 });
    const generated = randomBytes(24).toString("base64url");
    await writeFile(path, `${generated}\n`, { flag: "wx", mode: 0o600 });
    console.log(`Generated a password in ${path}`);
    return generated;
  }
}

const password = await getPassword(passwordArg);
if (password.length < 24) {
  throw new Error("Use a randomly generated password of at least 24 characters.");
}

const encrypted = await seal(source, password);
const decrypted = await open(encrypted, password);
if (!source.equals(Buffer.from(decrypted))) throw new Error("Transcript encryption check failed.");
const pending = `${target}.${process.pid}.part`;
try {
  await writeFile(pending, encrypted, { flag: "wx" });
  await rename(pending, target);
} finally {
  await rm(pending, { force: true });
}
console.log(`Encrypted and verified ${lessonCount} lessons.`);
