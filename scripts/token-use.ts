import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

const id = "virtual:token-use";

/**
 * Reads the real FlumeKit files and lists which components use the brand color and the control corner.
 * The "Change one token" demo counts from this, so its number is never typed by hand.
 */
export function readTokenUse(dir: string) {
  const css = fs.readFileSync(path.join(dir, "tokens.css"), "utf8");
  const values = (block: string) => Object.fromEntries([...block.matchAll(/(--fk-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
  const darkAt = css.search(/\[data-theme="?dark"?\]/);
  const light = values(css.slice(0, darkAt));
  const dark = { ...light, ...values(css.slice(darkAt)) };
  const reaches = (name: string, target: RegExp, map: Record<string, string>, seen = new Set<string>()): boolean => {
    if (target.test(name)) return true;
    if (seen.has(name)) return false;
    seen.add(name);
    return [...(map[name] ?? "").matchAll(/var\((--fk-[\w-]+)/g)].some((m) => reaches(m[1], target, map, seen));
  };
  const parts = fs.readdirSync(dir).filter((f) => f.endsWith(".css") && !["tokens.css", "fonts.css", "fk-scope.css"].includes(f));
  const using = (target: RegExp, map: Record<string, string>) => parts.filter((f) =>
    [...fs.readFileSync(path.join(dir, f), "utf8").matchAll(/var\((--fk-[\w-]+)/g)].some((m) => reaches(m[1], target, map))).map((f) => f.replace(".css", ""));
  const brand = /^--fk-color-violet-\d+$/;
  return { total: parts.length, light: using(brand, light), dark: using(brand, dark), corner: using(/^--fk-radius-control$/, light) };
}

export function tokenUse(dir: string): Plugin {
  return {
    name: "token-use",
    resolveId: (s) => (s === id ? `\0${id}` : undefined),
    load: (s) => (s === `\0${id}` ? `export default ${JSON.stringify(readTokenUse(dir))}` : undefined),
  };
}
