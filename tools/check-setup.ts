import { access, readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const root = new URL("../", import.meta.url);
const workflow = new URL(".pi/extensions/workflow/package.json", root);

async function readObject(path: string): Promise<Record<string, unknown>> {
  const value: unknown = JSON.parse(await readFile(new URL(path, root), "utf8"));
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${path} must contain a JSON object.`);
  }
  return value as Record<string, unknown>;
}

async function checkTheme(): Promise<void> {
  const { theme } = await readObject(".pi/settings.json");
  if (theme === undefined) return;
  if (typeof theme !== "string" || !theme) {
    throw new Error("Set theme in .pi/settings.json to a theme name or remove it.");
  }
  const names = theme.split("/");
  if (names.length > 2 || names.some((name) => !/^[a-z0-9_-]+$/i.test(name))) {
    throw new Error("Use a theme name or a light/dark pair in .pi/settings.json.");
  }
  for (const name of names) {
    if (["system", "light", "dark"].includes(name)) continue;
    const file = `.pi/themes/${name}.json`;
    const config = await readObject(file);
    if (config.name !== name) throw new Error(`${file}: name must be ${name}.`);
    if (!config.colors || typeof config.colors !== "object" || Array.isArray(config.colors)) {
      throw new Error(`${file}: colors must be a JSON object.`);
    }
  }
}

try {
  await checkTheme();
  await access(workflow);
  try {
    createRequire(workflow).resolve("yaml");
  } catch {
    throw new Error("Workflow dependency not found. Run npm run setup.");
  }
  console.log("Setup OK: project settings, selected theme, and workflow dependency.");
} catch (error) {
  console.error(`Setup check failed: ${error instanceof Error ? error.message : error}`);
  process.exitCode = 1;
}
