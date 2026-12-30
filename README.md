# zexex

zexex exists because recurrence map on calendar files kept going wrong in our scripts.

Recurrence map checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: exceptions to a recurrence are stored as separate RECURRENCE-ID events; and separately, lines longer than 75 octets must be folded.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx zexex sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N events |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Checks

- VTIMEZONE blocks can disagree with the current IANA rules.
- Recurrence rules with time zones expand differently across DST changes.
- UID collisions make clients merge unrelated events.
- All-day events use DATE values, not midnight date-times.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads events incrementally, so memory use stays low.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events. All-day events use DATE values, not midnight date-times.

## Example run

```
[OK] zexex event=1 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] zexex event=2 lines longer than 75 octets must be folded
[OK] zexex event=3 VTIMEZONE blocks can disagree with the current IANA rules
[OK] zexex event=4 recurrence rules with time zones expand differently across D
[OK] zexex event=5 UID collisions make clients merge unrelated events
[WARN] zexex event=6 all-day events use DATE values, not midnight date-times
[WARN] zexex event=7 exceptions to a recurrence are stored as separate RECURRENCE
[OK] zexex event=8 lines longer than 75 octets must be folded
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zexex only handles recurrence map for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
