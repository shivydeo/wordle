// Usage: node src/scripts/build-guesses.js src/data/words.txt
//File type is mjs because we are using ES modules and import/export syntax. For plain .js files, Node assumes CommonJS and requires using require() syntax
import { readFileSync, writeFileSync } from "node:fs";

const input = process.argv[2];
if (!input) {
    console.error("Input file path is required.");
    process.exit(1);
}

const words = [
    ...new Set(
        readFileSync(input, "utf8")
            .split(/\r?\n/)
            .map((w) => w.trim().toUpperCase())
            .filter((w) => /^[A-Z]{5}$/.test(w))
    ),
].sort();

const out = 
`import { ANSWERS } from "./answers";
const WORDS = ${JSON.stringify(words)};
export const VALID_GUESSES = new Set([...ANSWERS, ...WORDS])`;

writeFileSync("src/data/validGuesses.js", out);