# Standup Alibi Sprint

[![Bounty](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/yovmiar19/u-lively-coyote-81-standup-alibi-sprint-7a5a6101-entry/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/yovmiar19/u-lively-coyote-81-standup-alibi-sprint-7a5a6101-entry/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the make.fun bounty **Standup Alibi Sprint** — one sentence giving the funniest excuse for missing the morning standup meeting.

## The entry

> I clicked the wrong Zoom link and gave my whole standup update to a dental office in Ohio, and the receptionist said it sounded like I'm on track.

## How it works

`main.ts` (Node 22) writes the entry sentence deterministically to `/output/entry.txt`. No network, no randomness, no clock — the output is byte-identical on every run.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
