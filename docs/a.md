# segoj

Use segoj gabitul when you want tzid count on calendar files to fail loudly in CI instead of quietly in production.

Tzid count checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx segoj sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N events |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## The problem

Edge cases drive this project. Example one: recurrence rules with time zones expand differently across DST changes. Example two: UID collisions make clients merge unrelated events.

## Checks

- Lines longer than 75 octets must be folded.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- All-day events use DATE values, not midnight date-times.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads events incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times. VTIMEZONE blocks can disagree with the current IANA rules.

## Example run

```
[WARN] segoj event=1 recurrence rules with time zones expand differently across D
[FIXABLE] segoj event=2 UID collisions make clients merge unrelated events
[OK] segoj event=3 lines longer than 75 octets must be folded
[OK] segoj event=4 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] segoj event=5 all-day events use DATE values, not midnight date-times
[OK] segoj event=6 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] segoj event=7 recurrence rules with time zones expand differently across D
[OK] segoj event=8 UID collisions make clients merge unrelated events
[FIXABLE] segoj event=9 lines longer than 75 octets must be folded
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
