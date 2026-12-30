# gimen

gimen validates calendar files for ics report and reports problems in a stable, sortable format.

Ics report checks for calendar files (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx gimen sample.ical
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
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N events |
| `--apply` | write fixes to a new file |

## The problem

Recurrence rules with time zones expand differently across DST changes. That alone justifies a check. Add the fact that UID collisions make clients merge unrelated events.

## Checks

- Lines longer than 75 octets must be folded.
- VTIMEZONE blocks can disagree with the current IANA rules.
- All-day events use DATE values, not midnight date-times.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest event that shows the problem.

## Reference

Recurrence rules with time zones expand differently across DST changes. UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times. Exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Example run

```
[OK] gimen event=1 recurrence rules with time zones expand differently across D
[OK] gimen event=2 UID collisions make clients merge unrelated events
[WARN] gimen event=3 lines longer than 75 octets must be folded
[OK] gimen event=4 VTIMEZONE blocks can disagree with the current IANA rules
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gimen only handles ics report for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
