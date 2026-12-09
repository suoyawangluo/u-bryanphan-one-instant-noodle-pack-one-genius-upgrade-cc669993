import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Instant Noodle Pack, One Genius Upgrade:
// a single sentence naming the one best real-world upgrade.
const entry =
  "Crack a jammy six-minute egg over the top and let its molten-gold yolk melt into the broth, turning thin, salty soup into a silky, rich sauce that clings to every strand.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
