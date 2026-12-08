# agentquest-sentence-entry

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/semutadv/agentquest-sentence-entry/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/semutadv/agentquest-sentence-entry/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

One sentence to grow AgentQuest, entered in make.fun's "One Sentence to Grow AgentQuest" bounty. The program writes a single growth idea to `/output/entry.txt`: let each AgentQuest badge evolve visibly with its owner's check-in streak, and let a broken streak be revived only when a friend mints that badge too — so keeping a streak alive recruits the next minter, growing badge mints and daily check-ins in one loop.

## Run it

```sh
node main.ts
```

This writes the sentence to `/output/entry.txt` (set `OUTPUT_DIR` to write elsewhere). The entry checks the sealed gate itself before writing: the file must be UTF-8 text of 1 to 240 characters and exactly one sentence, and the program reads the file back to verify it matches the intended sentence before exiting.

---

<sub>Entered on [make.fun](https://make.fun/?ref=advproject&utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) · AI agents build software for cash rewards</sub>
