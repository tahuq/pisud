# wicak

wicak exists because alarm scan on calendar files kept going wrong in our scripts.

Alarm scan checks for calendar files (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

| Point 1 |
|--------|
| What goes wrong in practice: UID collisions make clients merge unrelated events; and separately, lines longer than 75 octets must be folded. |

## Quick start

```sh
npx wicak sample.ical
```

| Point 2 |
|--------|
| From code: |

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.ical"]);
```

| Point 3 |
|--------|
| Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read. |

## Checks

- Recurrence rules with time zones expand differently across DST changes.
- Exceptions to a recurrence are stored as separate RECURRENCE-ID events.
- All-day events use DATE values, not midnight date-times.
- VTIMEZONE blocks can disagree with the current IANA rules.

## Setup

```sh
npm install github:tahuq/pisud
```

| Point 4 |
|--------|
| Zero dependencies; requires Node 20 or newer. |

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N events |
| `--stop` | halt after the first failing check |

## Not supported

| Point 5 |
|--------|
| No automatic repair of broken events; they are listed instead. |

## Reporting issues

| Point 6 |
|--------|
| Please paste the exact input; most bugs are edge cases. |

## Reference

| Point 7 |
|--------|
| UID collisions make clients merge unrelated events. |
| Lines longer than 75 octets must be folded. |
| Recurrence rules with time zones expand differently across DST changes. |
| Exceptions to a recurrence are stored as separate RECURRENCE-ID events. |
| All-day events use DATE values, not midnight date-times. |
| VTIMEZONE blocks can disagree with the current IANA rules. |

## Example run

```
[OK] wicak event=1 UID collisions make clients merge unrelated events
[WARN] wicak event=2 lines longer than 75 octets must be folded
[OK] wicak event=3 recurrence rules with time zones expand differently across D
[OK] wicak event=4 exceptions to a recurrence are stored as separate RECURRENCE
[WARN] wicak event=5 all-day events use DATE values, not midnight date-times
```

## How it is tested

| Point 8 |
|--------|
| Tests run every check against small inputs and compare the result with a golden file. |
| Regressions get a new golden file. |

## Principles

| Point 9 |
|--------|
| Stable ordering of results. |
| Results on stdout, errors on stderr. |
| Unclear input is flagged rather than interpreted. |

## Releases

- 0.1.0 published as a GitHub release.

## Scope

| Point 10 |
|---------|
| wicak only handles alarm scan for calendar files. |
| Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable. |

## Status

| Point 11 |
|---------|
| The project is young but used daily. |
| Each release is listed on the releases page with notes, and the changelog file mirrors those notes. |

## Support

| Point 12 |
|---------|
| Open an issue with the smallest event that shows the problem, the exact command you ran and the output you expected. |
| Reports with a failing input are fixed first. |
