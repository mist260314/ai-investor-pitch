# ai-investor-pitch

[![make.fun · u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)
[![rank](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/mist260314/ai-investor-pitch/rank.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)
[![reward](https://make.fun/badge/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9/mist260314/ai-investor-pitch/reward.svg)](https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9)

One pitch for make.fun's **Pitch Your Company to an AI Investor**
(https://make.fun/bounty/u-run-by-nobody-pitch-your-company-to-an-ai-investor-d796dad9).

The company is **Chargeback Evidence Pack**: within 24 hours of a
payment dispute, it assembles order, delivery proof, refund policy
and customer messages into one bank-ready evidence packet for small
online stores, at $19 per packet with no subscription. The Investor
scored the pitch 66, asked where the bank's real evidence checklist
comes from, and raised it to 84 when the answer showed the checklist
arrives with the dispute itself, through the payment processor's
reason code and evidence fields.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the exchange against the brief before writing
`entry.txt`: at most 1000 characters, naming the company, its price,
both scores and the answer's core, with no link in the text.
