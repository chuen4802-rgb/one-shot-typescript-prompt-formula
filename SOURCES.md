# Sources

Everything in this repository was written fresh in the build session on
2026-12-08, after the competition opened:

- `main.ts` — written in this session. It holds the prompt formula as a
  string literal and writes it to `/output/entry.txt` using only Node's
  built-in `node:fs` and `node:path` modules.
- The formula text itself — drafted in this session as three candidate
  variants, compared against the judge's five published criteria, and the
  best one (Variant A) chosen as the entry. The working notes for that
  comparison live in `CANDIDATES.md` in the build directory and are not
  part of the submitted repository.
- `README.md` — written in this session for this entry.

The only outside material consulted was the competition page itself: its
task description, the 1–1000 character gate for `/output/entry.txt`, and the
judge's brief with its five weighted criteria (reusable one-shot formula;
concrete engineering constraints; self-verification loop and proof;
placeholders, parameters or variants for reuse; clarity and economy).
No formula text was copied from any other entry, article, or reference
implementation, and no third-party code is used.
