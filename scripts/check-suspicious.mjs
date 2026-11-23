// Looks for the tricks used to hide malware in a repo, e.g. the Nov 2026
// attack on this one: code pushed off-screen with whitespace, obfuscated blobs,
// a config file that runs code, a new file run from package.json scripts and
// `.env*` dropped from .gitignore.
//
// Runs in CI before anything is installed, and as a pre-commit hook
// (`git config core.hooksPath .githooks`). Uses only Node built-ins so it
// can't be tampered with through dependencies.
//
//   node scripts/check-suspicious.mjs           check every tracked file
//   node scripts/check-suspicious.mjs --staged  check what's about to be committed
//
// If a finding is a false positive, change the allowlists below in their own
// commit so the change is easy to review.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const staged = process.argv.includes("--staged");

// The only scripts package.json may define. Any change must be made here too.
const ALLOWED_SCRIPTS = {
  "package.json": {
    registry: "node scripts/build-registry.mjs",
    predev: "npm run registry",
    dev: "next dev",
    prebuild: "npm run registry",
    build: "next build",
    start: "next start",
    lint: "eslint",
    check: "node scripts/check-suspicious.mjs",
  },
  "packages/cli/package.json": {
    prepublishOnly: "node scripts/check-registry.mjs",
  },
};

// Files allowed to use an API from RISKY_APIS, and which ones.
const RISKY_API_ALLOWLIST = {
  "packages/cli/bin/haierui.mjs": ["child_process"], // runs the package manager install
  "scripts/check-suspicious.mjs": ["child_process", "createRequire"], // runs git; names the APIs it looks for
};

const RISKY_APIS = [
  ["child_process", /\bchild_process\b/],
  ["eval", /\beval\s*\(/],
  ["new Function", /\bnew\s+Function\s*\(/],
  ["createRequire", /\bcreateRequire\b/],
  ["vm module", /from\s+["'](node:)?vm["']|require\(\s*["'](node:)?vm["']\s*\)/],
  ["fetch from a hard-coded URL", /\bfetch\s*\(\s*["'`]https?:/],
];

// Files that only matter as text at runtime and may have long lines.
const LONG_LINE_EXEMPT = new Set(["package-lock.json"]);
const MAX_LINE = 500;
const CODE_FILE = /\.(m?[jt]sx?|cjs|json|ya?ml|sh|bat|cmd|ps1|css|html?)$/i;
// Files at the repo root without an extension that are expected.
const ROOT_EXTENSIONLESS_OK = new Set(["LICENSE"]);

const problems = [];
const report = (file, line, message) => problems.push(`${file}${line ? `:${line}` : ""}  ${message}`);

function git(...args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

const files = (staged ? git("diff", "--cached", "--name-only", "--diff-filter=ACMR") : git("ls-files"))
  .split("\n")
  .filter(Boolean);

// In --staged mode read what's in the index, not the working tree.
function read(file) {
  try {
    return staged ? git("show", `:${file}`) : readFileSync(path.join(root, file), "utf8");
  } catch {
    return null;
  }
}

for (const file of files) {
  const text = read(file);
  if (text === null || text.includes("\0")) continue; // deleted or binary

  const isRoot = !file.includes("/");
  if (isRoot && !path.extname(file) && !file.startsWith(".") && !ROOT_EXTENSIONLESS_OK.has(file)) {
    report(file, 0, "new extensionless file at the repo root (the attack added one called `init`)");
  }

  if (!CODE_FILE.test(file) && !(isRoot && !path.extname(file))) continue;

  const allowedApis = RISKY_API_ALLOWLIST[file] ?? [];
  text.split("\n").forEach((line, i) => {
    const n = i + 1;
    // SVG path data ("M12 15a3 3 0 1 0...") is long but harmless, so it doesn't count.
    const visible = line.replace(/"M[0-9MmLlHhVvCcSsQqTtAaZz .,-]+"/g, '""');
    if (!LONG_LINE_EXEMPT.has(file) && visible.length > MAX_LINE) {
      report(file, n, `line is ${line.length} characters long (limit ${MAX_LINE}); code may be hidden off-screen`);
    }
    if (/\S[ \t]{40,}\S/.test(line) || /^[ \t]{120,}\S/.test(line)) {
      report(file, n, "long run of spaces followed by more code; something may be hidden to the right");
    }
    if (/[0-9a-f]{200,}/i.test(line) || /[A-Za-z0-9+/]{300,}={0,2}/.test(line)) {
      if (!LONG_LINE_EXEMPT.has(file)) report(file, n, "long hex or base64 blob (common in obfuscated payloads)");
    }
    if (/\b_0x[0-9a-f]{4,}\b/.test(line) || /parseInt\(0x[0-9a-f]+\)[*+-]/i.test(line)) {
      report(file, n, "looks like obfuscator output");
    }
    for (const [name, pattern] of RISKY_APIS) {
      if (!allowedApis.includes(name) && /\.(m?[jt]sx?|cjs)$/.test(file) && pattern.test(line)) {
        report(file, n, `uses ${name}; add it to RISKY_API_ALLOWLIST only if this is intended`);
      }
    }
  });

  if (file in ALLOWED_SCRIPTS) {
    let scripts = {};
    try {
      scripts = JSON.parse(text).scripts ?? {};
    } catch {
      report(file, 0, "is not valid JSON");
    }
    const allowed = ALLOWED_SCRIPTS[file];
    for (const [name, command] of Object.entries(scripts)) {
      if (allowed[name] !== command) report(file, 0, `script "${name}" is "${command}", which isn't in ALLOWED_SCRIPTS`);
    }
  }

  if (file === "package-lock.json") {
    for (const [, host] of text.matchAll(/"resolved":\s*"https?:\/\/([^/"]+)/g)) {
      if (host !== "registry.npmjs.org") report(file, 0, `package downloaded from ${host} instead of registry.npmjs.org`);
    }
  }

  if (file === ".gitignore" && !/^\.env\*$/m.test(text)) {
    report(file, 0, "`.env*` is no longer ignored, so secret files could be committed");
  }
}

if (problems.length) {
  console.error(`\n[check-suspicious] ${problems.length} problem(s) found:\n`);
  for (const p of [...new Set(problems)]) console.error(`  ${p}`);
  console.error("\nDon't run, install or merge this until you know why.\n");
  process.exit(1);
}
console.log(`[check-suspicious] ${files.length} file(s) checked, nothing suspicious.`);
