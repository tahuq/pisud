# hanek

hanek exists because allday lint on calendar files kept going wrong in our scripts.

Allday lint checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: UID collisions make clients merge unrelated events. Example two: lines longer than 75 octets must be folded.

## Quick start

```sh
npx hanek sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- VTIMEZONE blocks can disagree with the current IANA rules.
- Recurrence rules with time zones expand differently across DST changes.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- All-day events use DATE values, not midnight date-times.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N events |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. Recurrence rules with time zones expand differently across DST changes. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. All-day events use DATE values, not midnight date-times.

## Example run

```
[OK] hanek event=1 UID collisions make clients merge unrelated events
[WARN] hanek event=2 lines longer than 75 octets must be folded
[WARN] hanek event=3 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] hanek event=4 recurrence rules with time zones expand differently across D
[OK] hanek event=5 exceptions to a recurrence are stored as separate RECURRENCE
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

hanek only handles allday lint for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest event that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
