# hefel

hefel exists because aria audit on HTML pages kept going wrong in our scripts.

Aria audit checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: a canonical link only helps when it points to a reachable page. Example two: heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx hefel sample.html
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
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |

## Checks

- Browsers repair broken markup differently than strict parsers.
- Inline event handlers block a strict content security policy.
- The lang attribute affects hyphenation and screen reader voice.
- Relative links resolve against the base element when one is present.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads pages incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

A canonical link only helps when it points to a reachable page. Heading levels are often skipped, which hurts navigation for screen readers. Browsers repair broken markup differently than strict parsers. Inline event handlers block a strict content security policy. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] hefel page=1 a canonical link only helps when it points to a reachable pa
[WARN] hefel page=2 heading levels are often skipped, which hurts navigation for
[FIXABLE] hefel page=3 browsers repair broken markup differently than strict parser
[FIXABLE] hefel page=4 inline event handlers block a strict content security policy
[OK] hefel page=5 the lang attribute affects hyphenation and screen reader voi
[WARN] hefel page=6 relative links resolve against the base element when one is 
[OK] hefel page=7 a canonical link only helps when it points to a reachable pa
[FIXABLE] hefel page=8 heading levels are often skipped, which hurts navigation for
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
