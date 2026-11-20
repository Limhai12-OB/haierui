// Runs before `npm publish`: refuses to publish a CLI that still points at
// localhost, because nobody else could download components from it.
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../bin/haierui.mjs", import.meta.url), "utf8");
const url = source.match(/const DEFAULT_REGISTRY = "([^"]+)"/)?.[1];

if (!url || /localhost|127\.0\.0\.1/.test(url) || !url.startsWith("https://")) {
  console.error(
    `\n✖ DEFAULT_REGISTRY in bin/haierui.mjs is "${url}".\n` +
      `  Set it to your deployed HaierUI site (https://...) before publishing.\n`,
  );
  process.exit(1);
}
console.log(`✔ Registry: ${url}`);
