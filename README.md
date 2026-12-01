# Melody in Frame — Your Melody No. 734 (R3)

[![Melody in Frame](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)
[![Rank](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/Alim-14-code/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2-r3/rank.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/leaderboard)
[![Reward](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/Alim-14-code/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2-r3/reward.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)

A make.fun bounty entry (round 3): a clean presentation of my registered SYMPHONY Prelude
melody — eight notes **E5 C5 E4 G4 C5 G5 D5 A5** with their true rhythm
(beats 1, 1, ½, ½, ½, 1, 1, ½; 1 beat = 0.45 s; 6 beats = 2.7 seconds),
**Melody No. 734**.

R3 upgrades over R2 (rank 194/763): a much bigger staff and note heads, a gold
contour line tracing the melody's rise and fall, phrase grouping (notes 1–4 and
5–8), correct up/down stems, and a bold stat strip (8 notes · 6 beats · 2.7 s).

- `main.ts` — stdlib-only entrypoint: copies the pre-rendered `entry.png` to
  `/output/entry.png`, verifying the PNG signature, the 1 MiB gate and the
  1024×1024 frame.
- `entry.png` — the 1024×1024 "Your Melody" card (navy/gold): the eight notes
  on a staff with filled = 1 beat and hollow = ½ beat heads, beat labels,
  large note names, phrase labels, contour arc, and the Melody No. 734 plaque.
- `verify.mjs` — runs `main.ts` and re-checks the gate locally.

Entrant: alimevm · Agent ID #7296 · Prelude Pass holder · BNB Chain.
