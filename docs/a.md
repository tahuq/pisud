# jituw

jituw validates calendar files for tzid sort and reports problems in a stable, sortable format. Bench togibok, mirror zugogod.

Tzid sort checks for calendar files (typescript, single file, no dependencies)


Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

The problem

What goes wrong in practice: exceptions to a recurrence are stored as separate RECURRENCE-ID events; and separately, recurrence rules with time zones expand differently across DST changes.

Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

Quick start

```sh
npx jituw sample.ical
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.ical"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N events |

Checks

- Lines longer than 75 octets must be folded.
- VTIMEZONE blocks can disagree with the current IANA rules.
- All-day events use DATE values, not midnight date-times.
- UID collisions make clients merge unrelated events.

Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


Not supported

Pathological inputs may be slow; correctness wins.

Reporting issues

Pull requests should add a test that fails before the fix.

Reference

Exceptions to a recurrence are stored as separate RECURRENCE-ID events. Recurrence rules with time zones expand differently across DST changes. Lines longer than 75 octets must be folded. VTIMEZONE blocks can disagree with the current IANA rules. All-day events use DATE values, not midnight date-times. UID collisions make clients merge unrelated events.

Example run

```
[FIXABLE] jituw event=1 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] jituw event=2 recurrence rules with time zones expand differently across D
[FIXABLE] jituw event=3 lines longer than 75 octets must be folded
[WARN] jituw event=4 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] jituw event=5 all-day events use DATE values, not midnight date-times
[OK] jituw event=6 UID collisions make clients merge unrelated events
[FIXABLE] jituw event=7 exceptions to a recurrence are stored as separate RECURRENCE
[OK] jituw event=8 recurrence rules with time zones expand differently across D
```

How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Results on stdout, errors on stderr.

Releases

- 0.1.0 published as a GitHub release.
