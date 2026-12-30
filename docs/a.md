# tisaj

tisaj validates calendar files for all audit and reports problems in a stable, sortable format.

Last updated: March 14, 2018.

All audit checks for calendar files (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: lines longer than 75 octets must be folded. Example two: UID collisions make clients merge unrelated events.

## Quick start

```sh
npx tisaj sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- All-day events use DATE values, not midnight date-times.
- VTIMEZONE blocks can disagree with the current IANA rules.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- Recurrence rules with time zones expand differently across DST changes.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N events |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Lines longer than 75 octets must be folded. UID collisions make clients merge unrelated events. All-day events use DATE values, not midnight date-times. VTIMEZONE blocks can disagree with the current IANA rules. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes.

## Example run

```
[WARN] tisaj event=1 lines longer than 75 octets must be folded
[FIXABLE] tisaj event=2 UID collisions make clients merge unrelated events
[FIXABLE] tisaj event=3 all-day events use DATE values, not midnight date-times
[WARN] tisaj event=4 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] tisaj event=5 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] tisaj event=6 recurrence rules with time zones expand differently across D
[OK] tisaj event=7 lines longer than 75 octets must be folded
[WARN] tisaj event=8 UID collisions make clients merge unrelated events
[OK] tisaj event=9 all-day events use DATE values, not midnight date-times
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tisaj only handles all audit for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
