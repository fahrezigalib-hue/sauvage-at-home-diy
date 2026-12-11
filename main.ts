// Sauvage at Home: One DIY Recipe
// Bounty: u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82
// Entry: 422 characters (gate: entry.txt UTF-8, 1-1000 characters)
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "DIY Sauvage-inspired (not the original): in 10 ml perfumer's alcohol add bergamot oil 12 drops, Sichuan pepper 3, lavender 6, star anise 1, ambroxan (10% dilution) 8, vanilla absolute 2, cedarwood 4; rest 48h dark, shake daily, macerate 2 weeks, top to 30 ml with alcohol, rest 3 more days. Patch-test first; avoid eyes, broken skin and sun on sprayed areas; keep away from flame. Fresh-spicy opening, clean musky drydown.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
