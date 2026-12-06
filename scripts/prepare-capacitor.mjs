import { access, copyFile } from "node:fs/promises";
import { resolve } from "node:path";

const clientOutput = resolve("dist/client");
const shellPath = resolve(clientOutput, "_shell.html");
const entryPath = resolve(clientOutput, "index.html");

await access(shellPath);
await copyFile(shellPath, entryPath);

console.info("Prepared dist/client/index.html from the TanStack SPA shell.");