# gopah

Use gopah kolimus when you want noscript scan on HTML pages to fail loudly in CI instead of quietly in production.

Noscript scan checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx gopah sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N pages |
| `--apply` | write fixes to a new file |

## The problem

What goes wrong in practice: browsers repair broken markup differently than strict parsers; and separately, heading levels are often skipped, which hurts navigation for screen readers.

## Checks

- The lang attribute affects hyphenation and screen reader voice.
- A canonical link only helps when it points to a reachable page.
- Inline event handlers block a strict content security policy.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads pages incrementally, so memory use stays low.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present.

## Example run

```
[WARN] gopah page=1 browsers repair broken markup differently than strict parser
[WARN] gopah page=2 heading levels are often skipped, which hurts navigation for
[FIXABLE] gopah page=3 the lang attribute affects hyphenation and screen reader voi
[OK] gopah page=4 a canonical link only helps when it points to a reachable pa
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

gopah only handles noscript scan for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
