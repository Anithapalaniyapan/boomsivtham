import { mkdir, readFile, writeFile } from "node:fs/promises";
await mkdir("dist/services", { recursive: true });
const html = await readFile("dist/index.html", "utf8");
await writeFile(
  "dist/services/index.html",
  html.replace("Commercial Duct Cleaning", "Cleaning Services"),
);
