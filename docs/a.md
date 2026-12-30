# nugif

nugif exists because meta report on HTML pages kept going wrong in our scripts.

Meta report checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx nugif sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--from-stdin` | take input on standard input |

## The problem

Edge cases drive this project. Example one: browsers repair broken markup differently than strict parsers. Example two: inline event handlers block a strict content security policy.

## Checks

- Heading levels are often skipped, which hurts navigation for screen readers.
- A canonical link only helps when it points to a reachable page.
- The lang attribute affects hyphenation and screen reader voice.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. A canonical link only helps when it points to a reachable page. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] nugif page=1 browsers repair broken markup differently than strict parser
[OK] nugif page=2 inline event handlers block a strict content security policy
[FIXABLE] nugif page=3 heading levels are often skipped, which hurts navigation for
[FIXABLE] nugif page=4 a canonical link only helps when it points to a reachable pa
[WARN] nugif page=5 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] nugif page=6 relative links resolve against the base element when one is 
[FIXABLE] nugif page=7 browsers repair broken markup differently than strict parser
[FIXABLE] nugif page=8 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
