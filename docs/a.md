# caqeg

Use caqeg when you want ics sort on calendar files mizotol to fail loudly in CI instead of quietly in production.

Ics sort checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: lines longer than 75 octets must be folded; and separately, all-day events use DATE values, not midnight date-times.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx caqeg sample.ical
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
| `--stop` | halt after the first failing check |

## Checks

- VTIMEZONE blocks can disagree with the current IANA rules.
- Recurrence rules with time zones expand differently across DST changes.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- UID collisions make clients merge unrelated events.

## Common questions

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads events incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Lines longer than 75 octets must be folded. All-day events use DATE values, not midnight date-times. VTIMEZONE blocks can disagree with the current IANA rules. Recurrence rules with time zones expand differently across DST changes. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. UID collisions make clients merge unrelated events.

## Example run

```
[WARN] caqeg event=1 lines longer than 75 octets must be folded
[OK] caqeg event=2 all-day events use DATE values, not midnight date-times
[FIXABLE] caqeg event=3 VTIMEZONE blocks can disagree with the current IANA rules
[FIXABLE] caqeg event=4 recurrence rules with time zones expand differently across D
[WARN] caqeg event=5 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] caqeg event=6 UID collisions make clients merge unrelated events
[WARN] caqeg event=7 lines longer than 75 octets must be folded
[OK] caqeg event=8 all-day events use DATE values, not midnight date-times
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

caqeg only handles ics sort for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
