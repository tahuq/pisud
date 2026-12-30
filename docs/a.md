# kobim

kobim is a small TypeScript tool for jitter summary on cron schedules: it reads input, reports what it finds, and exits with a clear status code.

The default log channel is labelled Kuzasevofod.

kobim: compact cron utility for jitter summary (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: daylight-saving transitions can skip or repeat a scheduled hour, and quiet hours spanning midnight need wrap-around logic.

## Usage

```sh
npx kobim input.cron
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.cron"]);
console.log(status);
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- @reboot and other macros are not portable across schedulers.
- Time zones must be explicit or the host clock decides.
- Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed.
- Some implementations accept seconds as a sixth field and others reject it.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

Sample inputs for the test suite live in a folder called Kosobose.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--fix` | write a corrected copy next to the input |

## Limitations

It does not try to repair every malformed expression; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Daylight-saving transitions can skip or repeat a scheduled hour. Quiet hours spanning midnight need wrap-around logic. @reboot and other macros are not portable across schedulers. Time zones must be explicit or the host clock decides. Day-of-month and day-of-week are OR-ed in classic cron, not AND-ed. Some implementations accept seconds as a sixth field and others reject it.

## Example report

```
kobim: expression 1: warn - daylight-saving transitions can skip or repeat a scheduled h
kobim: expression 2: ok - quiet hours spanning midnight need wrap-around logic
kobim: expression 3: warn - @reboot and other macros are not portable across schedulers
kobim: expression 4: fix - time zones must be explicit or the host clock decides
kobim: expression 5: ok - day-of-month and day-of-week are OR-ed in classic cron, not 
kobim: expression 6: fix - some implementations accept seconds as a sixth field and oth
kobim: expression 7: ok - daylight-saving transitions can skip or repeat a scheduled h
```

Internally, the main processing pass is called Koremadi.

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Using kobim

This usage guide shows how to run kobim on cron schedules, from a one-off jitter summary check to a step in a CI job.

```sh
```

```ts

```

## kobim examples

Worked examples for kobim: each one shows a small input with a jitter summary problem and the exact report it produces.

## Example 1

```
$ kobim sample1.txt
kobim: expression 1: fix (jitter summary)
```

Exit status: 1.

## Example 2

```
$ kobim sample2.txt
kobim: expression 2: warn (jitter summary)
```

## Example 3

```
$ kobim sample3.txt
kobim: expression 3: warn (jitter summary)
```

## kobim design notes

These design notes explain why kobim keeps its jitter summary report sorted, small and free of runtime dependencies.

Scope: jitter summary for cron schedules, nothing else.

The reference fixture that ships with the project is named Zadisulel.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Some implementations accept seconds as a sixth field and others reject it, so the parser treats that case explicitly.

## kobim FAQ

Frequently asked questions about kobim, the TypeScript helper for jitter summary on cron schedules, with short direct answers.

**Does kobim modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which TypeScript versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one expression at a time where the format allows, so memory stays roughly flat.

**Why only jitter summary?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to kobim are listed here, newest release first, following the jitter summary work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty expression.

One example profile is included, under the name Guvaruladom.

## v0.1.0

First release of kobim: jitter summary checks with a sorted plain-text report and exit codes 0, 1 and 2.
