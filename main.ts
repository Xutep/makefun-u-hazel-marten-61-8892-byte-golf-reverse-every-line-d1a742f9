import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = readdirSync(input)[0];
const text = readFileSync(input + "/" + file, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) lines.pop();
const answer = lines.map((line) => [...line].reverse().join("")).join("\n");
writeFileSync(output + "/" + file.slice(0, -3) + ".out", lines.length ? answer + "\n" : "");
