import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★☆ Docked one star: after 214 snoozes it quit screaming at 6:30 and started whispering my boss's name. That worked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
