# cehur

Use cehur when you want alarm map on calendar files to fail loudly in CI instead of quietly in production.

Alarm map checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

VTIMEZONE blocks can disagree with the current IANA rules. That alone justifies a check. Add the fact that UID collisions make clients merge unrelated events.

## Quick start

```sh
npx cehur sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- All-day events use DATE values, not midnight date-times.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N events |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

VTIMEZONE blocks can disagree with the current IANA rules. UID collisions make clients merge unrelated events. Recurrence rules with time zones expand differently across DST changes. All-day events use DATE values, not midnight date-times. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Lines longer than 75 octets must be folded.

## Example run

```
[FIXABLE] cehur event=1 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] cehur event=2 UID collisions make clients merge unrelated events
[OK] cehur event=3 recurrence rules with time zones expand differently across D
[WARN] cehur event=4 all-day events use DATE values, not midnight date-times
[FIXABLE] cehur event=5 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] cehur event=6 lines longer than 75 octets must be folded
[OK] cehur event=7 VTIMEZONE blocks can disagree with the current IANA rules
[OK] cehur event=8 UID collisions make clients merge unrelated events
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

cehur only handles alarm map for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
