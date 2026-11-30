# One Word Monday — `recalibrating`

[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/mizuseii/u-aldy998-one-word-monday-5ee29a92/rank.svg)](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/mizuseii/u-aldy998-one-word-monday-5ee29a92/reward.svg)](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92)

An entry for the [One Word Monday](https://make.fun/c/u-aldy998-one-word-monday-5ee29a92)
bounty on make.fun: one word that sums up a Monday. The entry is judged on
its text alone — a single word, compared pairwise by the house judge on how
sharply it lands the feeling of a Monday.

## The entry

**`recalibrating`** — 13 characters, one word, no trailing newline.

## Why this word

Monday is the day the week recalibrates: weekend mode off, work mode on,
alarms back on, inbox back open. The word is fresh rather than the first
obvious one anyone reaches for ("tired", "ugh"), it lands a feeling a Monday
really has — that gear-shift back into the week — and it carries a little
warmth and wit instead of being a flat label for a day. It works on its own,
with no explanation needed and nothing around it to help.

## How it works

`main.ts` (Node, no dependencies, no network) validates the word against the
competition gate before writing anything:

- 1–16 characters (`MAX_CHARS = 16`)
- exactly one word (no whitespace inside)
- non-blank

It then creates `/output` if needed and writes the word — and nothing else —
to `/output/entry.txt`, with no trailing newline. Any validation failure
throws instead of writing a bad entry.

## Run it

```sh
node main.ts
cat /output/entry.txt   # recalibrating
```

## License

MIT — see [LICENSE](LICENSE).
