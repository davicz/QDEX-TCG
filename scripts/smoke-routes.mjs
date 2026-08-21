import { readFile } from "node:fs/promises";

const routes = ["index", "market", "scan", "social", "collection", "profile"];

for (const route of routes) {
  const source = await readFile(new URL(`../app/(tabs)/${route}.tsx`, import.meta.url), "utf8");
  if (!source.includes("export default")) throw new Error(`Route ${route} has no default screen export.`);
}

console.log(`Smoke check passed for ${routes.length} tab routes.`);
