# Widmark Zero-Order Ethanol Clearance Clock

> **Why doesn’t coffee, cold showers, or running help you sober up faster — and how long does 3 drinks really take to clear?**

Your liver’s alcohol dehydrogenase saturates fast into ZERO-ORDER kinetics (~0.015% BAC/hour): 4 standard drinks in a 70 kg adult take ~5.6 hours to reach zero — coffee just makes a wide-awake impaired driver!

- **Live interactive site:** [https://sanh2o.github.io/blood-alcohol-widmark-clearance-clock/](https://sanh2o.github.io/blood-alcohol-widmark-clearance-clock/)
- **Study ID:** Tier 3 `#448` · Strange medicine, senses, sleep & human oddities · Parent: `MedicineAtlas`
- **Coverage:** GLOBAL, US, GB, AU, IN

## Practical takeaway

- Never drive after drinking; even 'morning after' hangover BAC can still exceed strict 0.03% (India) or 0.05% (EU/AU) limits after a heavy night.
- Rule of thumb: roughly 1 standard drink (~14 g pure ethanol) takes ~1 hour to clear — double if small body mass.

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Educational physics only — NOT legal advice or fitness-to-drive clearance; food, hydration, and liver enzyme rates vary substantially.

## License

MIT License — see [`LICENSE`](LICENSE).
