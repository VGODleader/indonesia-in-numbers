// Nusantara in Numbers — handover driver for the make.fun best-site entry.
//
// What sits in this repository is a finished static site: the app/ folder holds plain HTML, CSS and
// ES modules that a browser runs exactly as they are, with no build step and no network fetches.
// This small program is the courier that delivers it. It stages a copy of app/ and of the
// screenshots/ folder into the output directory, sanity-checks what it staged, and then asks the
// vendored make.fun library to summarise the staged tree into dossier.json — the one file the
// judge reads. The library under vendor/ is the scorer's own code and stays untouched: the
// dossier only counts when it is precisely the document that library produces.
//
// Local dry run (the grader's container mounts its output at /output instead):
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// An explicit destination wins over the environment when given:  node main.ts --out out

import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  readlinkSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath as urlToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

// The gate values this entry is scored under. They are passed to the library unchanged; loosening
// any of them here would only produce a dossier the scorer itself would refuse.
const GATE: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
};

const fmt = (v: number): string => new Intl.NumberFormat('en-US').format(v);

function bail(message: string): never {
  throw new Error(`main.ts: ${message}`);
}

/** Where the staged tree goes: a --out flag beats MAKEFUN_OUTPUT_DIR, which beats the grader's /output. */
function pickDestination(argv: string[]): string {
  const flagAt = argv.indexOf('--out');
  if (flagAt !== -1) {
    const value = argv[flagAt + 1];
    if (value === undefined) bail('--out needs a directory after it');
    return resolve(value);
  }
  return resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
}

interface StageTally {
  files: number;
  bytes: number;
}

/**
 * Copy one file, link or directory tree from `source` onto `target`, counting what moved.
 * Written by hand rather than with cpSync so the staging rules stay visible: directories are
 * recreated, links are re-pointed (never followed), and anything that is neither is refused.
 */
function stageInto(source: string, target: string, tally: StageTally): void {
  const info = lstatSync(source);
  if (info.isSymbolicLink()) {
    symlinkSync(readlinkSync(source), target);
    return;
  }
  if (info.isDirectory()) {
    mkdirSync(target, { recursive: true });
    for (const name of readdirSync(source).sort()) {
      stageInto(join(source, name), join(target, name), tally);
    }
    return;
  }
  if (!info.isFile()) bail(`${source} is a special file; the site ships plain files only`);
  copyFileSync(source, target);
  tally.files += 1;
  tally.bytes += info.size;
}

/** Flatten a directory tree into the relative paths of everything under it, files last in each branch. */
function walkRelative(root: string, prefix: string, sink: { dirs: string[]; files: string[] }): void {
  for (const name of readdirSync(root).sort()) {
    const rel = prefix === '' ? name : `${prefix}/${name}`;
    if (lstatSync(join(root, name)).isDirectory()) {
      sink.dirs.push(rel);
      walkRelative(join(root, name), rel, sink);
    } else {
      sink.files.push(rel);
    }
  }
}

/**
 * My own pre-flight over the staged tree, run before the library sees it so a refusal can be
 * explained in plain words here instead of surfacing as a bare library error. Returns one string
 * per problem found; an empty list means the tree is inside every gate this entry runs under.
 */
function preflight(stagedRoot: string): string[] {
  const problems: string[] = [];

  const appRoot = join(stagedRoot, 'app');
  if (!existsSync(appRoot)) {
    problems.push('app/ was not staged — without it there is no site to hand over');
  } else {
    const tree = { dirs: [] as string[], files: [] as string[] };
    walkRelative(appRoot, '', tree);
    const entryCount = tree.dirs.length + tree.files.length;
    if (entryCount > (GATE.app_max_files ?? Infinity)) {
      problems.push(`app/ holds ${fmt(entryCount)} entries, over the ${fmt(GATE.app_max_files ?? 0)} allowed`);
    }
    let total = 0;
    let indexBytes = -1;
    for (const rel of tree.files) {
      const size = lstatSync(join(appRoot, rel)).size;
      total += size;
      if (rel === 'index.html') indexBytes = size;
    }
    if (total > (GATE.app_max_bytes ?? Infinity)) {
      problems.push(`app/ weighs ${fmt(total)} bytes, over the ${fmt(GATE.app_max_bytes ?? 0)} allowed`);
    }
    if (indexBytes === -1) problems.push('app/index.html is absent — it is the page the judge opens first');
    else if (indexBytes > 1024 * 1024) problems.push(`app/index.html weighs ${fmt(indexBytes)} bytes, over the 1 MiB page cap`);
  }

  const shotsRoot = join(stagedRoot, 'screenshots');
  if (!existsSync(shotsRoot)) {
    problems.push('screenshots/ was not staged — the judge grades the site from its screenshots');
  } else {
    const names = readdirSync(shotsRoot)
      .filter((name) => !name.startsWith('.') && lstatSync(join(shotsRoot, name)).isFile())
      .sort();
    const shotCap = GATE.screenshots ?? { max: 8, max_bytes: 4 * 1024 * 1024 };
    if (names.length === 0) problems.push('screenshots/ is empty — at least one shot, the cover, is required');
    if (names.length > shotCap.max) problems.push(`screenshots/ holds ${names.length} images, over the ${shotCap.max} allowed`);
    for (const name of names) {
      const path = join(shotsRoot, name);
      const size = lstatSync(path).size;
      if (size > shotCap.max_bytes) {
        problems.push(`screenshots/${name} weighs ${fmt(size)} bytes, over the ${fmt(shotCap.max_bytes)} per-image cap`);
      }
      const head = readFileSync(path).subarray(0, 8);
      const isPng = head.length === 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((b, i) => head[i] === b);
      const isJpeg = head.length >= 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      if (!isPng && !isJpeg) problems.push(`screenshots/${name} starts with neither PNG nor JPEG magic bytes`);
    }
  }
  return problems;
}

function run(): void {
  const home = urlToPath(new URL('.', import.meta.url));
  const dest = pickDestination(process.argv.slice(2));
  mkdirSync(dest, { recursive: true });

  const tally: StageTally = { files: 0, bytes: 0 };
  stageInto(join(home, 'app'), join(dest, 'app'), tally);
  const shotsSource = join(home, 'screenshots');
  if (existsSync(shotsSource)) stageInto(shotsSource, join(dest, 'screenshots'), tally);
  else mkdirSync(join(dest, 'screenshots'), { recursive: true });

  const problems = preflight(dest);
  if (problems.length > 0) {
    for (const problem of problems) console.error(`main.ts: not handing over: ${problem}`);
    process.exitCode = 1;
    return;
  }

  const dossier = buildDossier(dest, GATE);
  writeFileSync(join(dest, 'dossier.json'), dossier);
  console.log(
    `main.ts: staged ${fmt(tally.files)} files (${fmt(tally.bytes)} bytes) into ${dest} and wrote dossier.json (${fmt(dossier.byteLength)} bytes)`,
  );
}

try {
  run();
} catch (err) {
  if (err instanceof DossierError) {
    const cap = err.limit === null ? '' : ` [cap: ${err.limit}]`;
    console.error(`main.ts: the dossier library refused this entry${cap}: ${err.message}`);
  } else {
    console.error(err instanceof Error ? (err.stack ?? err.message) : String(err));
  }
  process.exitCode = 1;
}
