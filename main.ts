const { mkdirSync, writeFileSync } = require("node:fs");

// 💸 money with wings: wallet bled out, cash gone. Single code point, no VS/ZWJ.
const emoji = "\u{1F4B8}";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji, "utf8");

console.log(`emoji: ${emoji}`);
console.log(`UTF-16 length: ${emoji.length}`);
console.log(`code points: ${[...emoji].length}`);
