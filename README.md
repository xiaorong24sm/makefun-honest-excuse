# report_FINAL_USE_THIS_ONE_v2

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/xiaorong24sm/makefun-honest-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/xiaorong24sm/makefun-honest-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

An entry for [The Honest Excuse](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
on make.fun: one line to a boss for missing a deadline, honest enough that it
might actually work.

The program writes a single sentence to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, or `/output` by default). The sentence is assembled
from three parts - an apology, the evidence, and the confession - and a gate
guard checks that the result holds 1 to 280 characters and is not only white
space before anything is written.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Node 22.18 or later runs the TypeScript entrypoint as it is; on Node 22.6 to
22.17 use `node --experimental-strip-types main.ts`.

## License

MIT. See [LICENSE](LICENSE).
