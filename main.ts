// The rehearsal went into overtime and ate the performance.
import { mkdirSync, writeFileSync } from "node:fs";

class Excuse {
  private readonly text: string;
  constructor(text: string) {
    this.text = text;
  }
  check(): string {
    if (this.text.length > 120) throw new Error(`excuse is ${this.text.length} chars, cap is 120`);
    return this.text;
  }
}

const excuse = new Excuse(
  "Sorry I missed the 9 a.m. call — I was in the shower rehearsing it, and the rehearsal went into overtime.",
).check();

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse + "\n", "utf8");
console.log(`apology sent: ${excuse.length} chars`);
