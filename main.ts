// The coffee machine's one-line excuse for being slow on Monday.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I'm not slow — my grinder is still chewing Friday's beans, and Monday hasn't earned fresh ones yet.";

if (excuse.length < 1 || excuse.length > 160) throw new Error("excuse out of range");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
