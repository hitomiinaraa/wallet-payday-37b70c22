// A wallet that expected a month of careful budgeting
// meets the brief, bright temptation of a live-stream discount.
// The humour comes from contrast: sensible hopes first,
// then one oddly small appliance bought at full enthusiasm.
// Rupiah shorthand grounds the scene in an everyday checkout,
// while the wounded, dry tone avoids a generic broke joke.
// Letting the closing comparison carry the punchline
// keeps the confession specific, visual, and quietly bitter.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = "I had plans for us after payday — savings, groceries, dignity — then Shopee Live flashed a voucher and you spent Rp430rb on a mini fridge that holds two cans, more than I do now.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Margin note: tend the smallest sums plainly, and they seldom need excuses.
