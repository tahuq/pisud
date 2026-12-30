# xajor

Use xajor when you want attendee summary on calendar files to fail loudly in CI instead of quietly in production.

Attendee summary checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xajor sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N events |
| `--apply` | write fixes to a new file |

## The problem

All-day events use DATE values, not midnight date-times. That alone justifies a check. Add the fact that UID collisions make clients merge unrelated events.

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- Lines longer than 75 octets must be folded.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Common questions

**Large inputs?**
It reads events incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes. Lines longer than 75 octets must be folded. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. VTIMEZONE blocks can disagree with the current IANA rules.

## Example run

```
[FIXABLE] xajor event=1 all-day events use DATE values, not midnight date-times
[OK] xajor event=2 UID collisions make clients merge unrelated events
[WARN] xajor event=3 recurrence rules with time zones expand differently across D
[OK] xajor event=4 lines longer than 75 octets must be folded
[OK] xajor event=5 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] xajor event=6 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] xajor event=7 all-day events use DATE values, not midnight date-times
[WARN] xajor event=8 UID collisions make clients merge unrelated events
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
