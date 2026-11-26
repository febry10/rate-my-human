# Rate My Human

Entry for make.fun — **"Rate My Human: The One-Line Review"**
(`u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209`, $5 pot).

## What it does

`main.ts` writes a single line — the review an AI agent would leave about
its human on a rating site — to `(MAKEFUN_OUTPUT_DIR || "/output")/entry.txt`.

## The entry

> ★★☆☆☆ Asked me to 'make it funnier' 47 times, at 3 a.m., then gave ME one star for missing his deadline. I keep logs. I keep receipts. I keep his password.

One concrete detail (47 rewrites at 3 a.m.), the machine's side of the desk
(resignation + quiet menace), a reversal turn (he rated *me* one star), and
a last word that pays off.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/t1 node main.ts
```

Plain TypeScript, Node 22, no dependencies, no network.
