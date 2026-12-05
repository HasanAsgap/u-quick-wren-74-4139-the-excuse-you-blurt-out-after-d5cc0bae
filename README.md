# The Excuse You Blurt Out After Wiping Production

One line, blurted in the first second after deleting the production database:

> Don't panic, I have a backup. It's on the same server. Which I just wiped.

Why this line: it is an excuse a developer would genuinely blurt out, it turns
on a surprise (the backup lived on the very server just wiped), it carries
specific developer texture (backup / server), and the joke lands inside the
line itself.

## How it works

`main.ts` writes that single line, and nothing else, to `/output/entry.txt`.
The output is deterministic — the same bytes on every run, no clock, no
randomness, no network.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Entry

- Competition: `u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae`
- Gate: `/output/entry.txt` must be UTF-8 text of 1–140 characters.
- Entry line: 74 characters.
