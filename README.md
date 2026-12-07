# boost-x-daily-20261207-2000

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/zairzuab/boost-x-daily-20261207-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/zairzuab/boost-x-daily-20261207-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

A minimal entry for make.fun's newest-posts bounty. The entrypoint copies the
repository's POSTS.json unchanged into the output directory using only Node's
standard library, without network access or runtime dependencies.

POSTS.json now holds the four real public post URLs from @gndrngaz17.
Each post must quote or directly reply to a different eligible @makefunai post;
that same entrant account must like each answered post. The required play code
belongs in each X post's own text, not in this repository. Posts, account access,
and likes must remain public or in place as applicable until results are out.

## Run it

Requires Node.js 22.18 or later. From the repository root:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

On success the process exits 0 without printing anything. out/POSTS.json is
byte-identical to the source manifest. In the grader the default paths are /bot
and /output. The program never changes the output directory's permissions;
only its own output file is made readable. Generated out/ and out-*/ directories
are ignored by Git. The house scores the X posts, not the generated copy.

Publication, transcript bundling, and submission are pending.
