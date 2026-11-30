// Bumps the patch version in package.json.
import { readFileSync, writeFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const [major, minor, patch] = pkg.version.split(".").map(Number);
pkg.version = `${major}.${minor}.${patch + 1}`;
writeFileSync("package.json", JSON.stringify(pkg, null, 2) + "\n");
console.log(`Bumped to ${pkg.version}`);
