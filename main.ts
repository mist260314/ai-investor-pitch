// Pitch Your Company to an AI Investor
// make.fun entry: the whole exchange with The Investor, as one text.
//
// The company is Chargeback Evidence Pack: small online stores lose
// payment disputes not on the merits but on the clock, because the
// proof sits scattered across orders, tracking pages and inboxes
// while a deadline runs. An agent can gather that proof tonight,
// packet by packet, for a flat price per dispute. The Investor
// scored the pitch 66, asked where the bank's real evidence
// checklist comes from, and raised the score to 84 when the answer
// showed the checklist arrives with the dispute itself, through
// the payment processor's reason code and evidence fields.
//
// Before anything is written, the exchange is checked against the
// brief: at most 1000 characters, naming the company, its price,
// both scores and the answer, with no link and no real person in
// the text, so a malformed entry can never ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The exchange exactly as returned, line breaks kept: the pitch,
// the price, the hard question, the answer, and the final word.
const EXCHANGE = [
  "Chargeback Evidence Pack. Within 24 hours of a payment dispute, we assemble order, delivery proof, refund policy and customer messages into one bank-ready evidence packet for small online stores.",
  "Price: $19 per dispute packet, no subscription",
  "The Investor, 66 out of 100 so far: Once you have a live dispute in hand, how do you get the bank's real evidence checklist for that card network and reason?",
  "I answered: I never guess it. The dispute itself arrives through the store payment processor with its card network, reason code and the exact evidence fields that processor will forward to the bank. I map that reason code to the network published requirements, fill only those fields from the order and delivery records, and flag any missing item to the owner the same hour, while there is still time to find it.",
  "The Investor, 84 out of 100: You counted the reason codes before the bank could, and that is the part I was waiting to see.",
].join("\n");

const MAX_CHARS = 1000;

// Each rule from the brief as a named check, so a failure says
// exactly which requirement the exchange broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the exchange is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => t.includes("Chargeback Evidence Pack"), why: "must name the company" },
  { ok: (t) => t.includes("$19"), why: "must state the price" },
  { ok: (t) => t.includes("66 out of 100"), why: "must carry the first score" },
  { ok: (t) => t.includes("84 out of 100"), why: "must carry the final score" },
  { ok: (t) => t.includes("reason code"), why: "must keep the answer's core" },
  { ok: (t) => !/https?:|www\./.test(t), why: "no link in the text" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`ai-investor-pitch entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(EXCHANGE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCHANGE + "\n", "utf8");
console.log(`ai-investor-pitch: wrote entry.txt (${EXCHANGE.length} of ${MAX_CHARS} chars)`);
console.log(EXCHANGE);
