#!/usr/bin/env node
// HaierUI CLI: copies components from the HaierUI registry into your project.
//
//   npx @trylimhai/haierui add shimmer-button tilt-card
//   npx @trylimhai/haierui list
//
// No dependencies: only Node built-ins (Node 18+ for fetch).

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// The deployed HaierUI site. Its /r/<name>.json files are the registry.
// Override with --registry <url> or HAIERUI_REGISTRY (e.g. http://localhost:3000).
const DEFAULT_REGISTRY = "https://haierui.trylimhai.site";

const VERSION = "0.1.0";

const c = {
  dim: (s) => `\x1b[2m${s}\x1b[22m`,
  bold: (s) => `\x1b[1m${s}\x1b[22m`,
  green: (s) => `\x1b[32m${s}\x1b[39m`,
  yellow: (s) => `\x1b[33m${s}\x1b[39m`,
  red: (s) => `\x1b[31m${s}\x1b[39m`,
  orange: (s) => `\x1b[38;5;215m${s}\x1b[39m`,
};

const HELP = `
${c.orange(c.bold("haierui"))} ${c.dim(`v${VERSION}`)}  Animated React components, copied into your project.

${c.bold("Usage")}
  npx @trylimhai/haierui add <component...>   Add one or more components
  npx @trylimhai/haierui list                 List every available component

${c.bold("Options for add")}
  -p, --path <dir>     Where to put components ${c.dim("(default: src/components/ui or components/ui)")}
  -o, --overwrite      Replace files that already exist
      --no-install     Don't install npm dependencies
      --registry <url> Use a different HaierUI registry
  -h, --help           Show this help
  -v, --version        Show the version

${c.bold("Example")}
  npx @trylimhai/haierui add shimmer-button tilt-card
`;

function parseArgs(argv) {
  const opts = { _: [], install: true, overwrite: false, path: null, registry: null, help: false, version: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const value = () => {
      const next = argv[++i];
      if (!next || next.startsWith("-")) fail(`${arg} needs a value.`);
      return next;
    };
    if (arg === "-h" || arg === "--help") opts.help = true;
    else if (arg === "-v" || arg === "--version") opts.version = true;
    else if (arg === "-o" || arg === "--overwrite") opts.overwrite = true;
    else if (arg === "--no-install") opts.install = false;
    else if (arg === "-p" || arg === "--path") opts.path = value();
    else if (arg === "--registry") opts.registry = value();
    else if (arg.startsWith("-")) fail(`Unknown option ${arg}. Run ${c.bold("npx @trylimhai/haierui --help")}.`);
    else opts._.push(arg);
  }
  return opts;
}

function fail(message) {
  console.error(`${c.red("✖")} ${message}`);
  process.exit(1);
}

function registryUrl(opts) {
  return (opts.registry || process.env.HAIERUI_REGISTRY || DEFAULT_REGISTRY).replace(/\/+$/, "");
}

async function fetchJson(url) {
  let res;
  try {
    res = await fetch(url, { headers: { accept: "application/json" } });
  } catch {
    fail(`Couldn't reach ${url}. Check your connection.`);
  }
  if (res.status === 404) return null;
  if (!res.ok) fail(`${url} responded with ${res.status}.`);
  try {
    return await res.json();
  } catch {
    fail(`${url} didn't return valid JSON. Is the registry URL right?`);
  }
}

async function readPackageJson(cwd) {
  try {
    return JSON.parse(await readFile(path.join(cwd, "package.json"), "utf8"));
  } catch {
    return null;
  }
}

function detectPackageManager(cwd) {
  if (existsSync(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm";
  if (existsSync(path.join(cwd, "yarn.lock"))) return "yarn";
  if (existsSync(path.join(cwd, "bun.lock")) || existsSync(path.join(cwd, "bun.lockb"))) return "bun";
  if (existsSync(path.join(cwd, "package-lock.json"))) return "npm";
  const agent = process.env.npm_config_user_agent ?? "";
  for (const pm of ["pnpm", "yarn", "bun"]) if (agent.startsWith(pm)) return pm;
  return "npm";
}

function defaultComponentsDir(cwd) {
  const usesSrc = ["app", "pages", "components"].some((d) => existsSync(path.join(cwd, "src", d)));
  return path.join(usesSrc ? "src" : "", "components", "ui");
}

async function list(opts) {
  const index = await fetchJson(`${registryUrl(opts)}/r/index.json`);
  if (!Array.isArray(index)) fail("The registry index is missing or malformed.");
  console.log(`\n${c.bold(`${index.length} components`)}\n`);
  for (const item of index) console.log(`  ${item.name}`);
  console.log(`\nAdd one with ${c.bold("npx @trylimhai/haierui add <name>")}\n`);
}

async function add(opts) {
  const names = [...new Set(opts._.slice(1))];
  if (!names.length) fail(`Name at least one component, e.g. ${c.bold("npx @trylimhai/haierui add shimmer-button")}.`);

  const cwd = process.cwd();
  const pkg = await readPackageJson(cwd);
  if (!pkg) console.warn(`${c.yellow("!")} No package.json here. Run this from your project's root folder.`);

  const installed = { ...pkg?.dependencies, ...pkg?.devDependencies };
  const isNext = "next" in installed;
  const targetDir = opts.path ?? defaultComponentsDir(cwd);
  const registry = registryUrl(opts);

  // Fetch everything first so a typo doesn't leave a half-finished install.
  const items = await Promise.all(
    names.map(async (name) => {
      if (!/^[a-z0-9-]+$/.test(name)) fail(`"${name}" isn't a valid component name.`);
      const item = await fetchJson(`${registry}/r/${name}.json`);
      if (!item) fail(`No component called "${name}". Run ${c.bold("npx @trylimhai/haierui list")} to see them all.`);
      return item;
    }),
  );

  await mkdir(path.join(cwd, targetDir), { recursive: true });
  const dependencies = new Set();
  let skipped = 0;

  for (const item of items) {
    for (const dep of item.dependencies ?? []) dependencies.add(dep);
    for (const file of item.files ?? []) {
      // Registry paths are plain file names; never write outside targetDir.
      const fileName = path.basename(file.path);
      const relative = path.join(targetDir, fileName);
      const dest = path.join(cwd, relative);
      if (existsSync(dest) && !opts.overwrite) {
        console.log(`${c.yellow("–")} ${relative} already exists ${c.dim("(use --overwrite to replace it)")}`);
        skipped++;
        continue;
      }
      // Only Next.js needs the "use client" directive.
      const content = isNext ? file.content : file.content.replace(/^"use client";\s*\n+/, "");
      await writeFile(dest, content);
      console.log(`${c.green("✔")} ${relative}`);
    }
  }

  const missing = [...dependencies].filter((dep) => !(dep in installed));
  if (missing.length && opts.install) {
    const pm = detectPackageManager(cwd);
    const args = [pm === "npm" ? "install" : "add", ...missing];
    console.log(`\n${c.dim("$")} ${pm} ${args.join(" ")}`);
    const result = spawnSync(pm, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
    if (result.status !== 0) fail(`Installing dependencies failed. Run ${c.bold(`${pm} ${args.join(" ")}`)} yourself.`);
  } else if (missing.length) {
    console.log(`\n${c.yellow("!")} Remember to install: ${c.bold(missing.join(" "))}`);
  }

  const added = items.length - skipped;
  if (added > 0) {
    const importDir = targetDir.replace(/\\/g, "/").replace(/^src\//, "");
    const first = path.basename(items[0].files[0].path, ".tsx");
    console.log(`\n${c.green("Done.")} Import from ${c.bold(`@/${importDir}/${first}`)}`);
  }
}

const opts = parseArgs(process.argv.slice(2));
const command = opts._[0];

if (opts.version) console.log(VERSION);
else if (opts.help || !command) console.log(HELP);
else if (command === "add") await add(opts);
else if (command === "list" || command === "ls") await list(opts);
else fail(`Unknown command "${command}". Run ${c.bold("npx @trylimhai/haierui --help")}.`);
