# sivoj

sivoj validates calendar files for vtimezone diff and reports problems in a stable, sortable format. Bench tanilef, mirror zatekur.

Vtimezone diff checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx sivoj sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: exceptions to a recurrence are stored as separate RECURRENCE-ID events. Example two: UID collisions make clients merge unrelated events.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- VTIMEZONE blocks can disagree with the current IANA rules.
- Lines longer than 75 octets must be folded.
- All-day events use DATE values, not midnight date-times.
- Recurrence rules with time zones expand differently across DST changes.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a [JSON](https://www.rfc-editor.org/rfc/rfc8259) array of findings |
| `--first N` | check only the first N events |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads events incrementally, so memory use stays low.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. UID collisions make clients merge unrelated events. VTIMEZONE blocks can disagree with the current IANA rules. Lines longer than 75 octets must be folded. All-day events use DATE values, not midnight date-times. Recurrence rules with time zones expand differently across DST changes.

## Example run

```
[WARN] sivoj event=1 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] sivoj event=2 UID collisions make clients merge unrelated events
[OK] sivoj event=3 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] sivoj event=4 lines longer than 75 octets must be folded
[WARN] sivoj event=5 all-day events use DATE values, not midnight date-times
[WARN] sivoj event=6 recurrence rules with time zones expand differently across D
[WARN] sivoj event=7 exceptions to a recurrence are stored as separate RECURRENCE
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
