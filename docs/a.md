# hecav

Use hecav when you want canonical audit on HTML pages to fail loudly in CI instead of quietly in production.

Canonical audit checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: inline event handlers block a strict content security policy. Example two: a canonical link only helps when it points to a reachable page.

## Quick start

```sh
npx hecav sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Browsers repair broken markup differently than strict parsers.
- The lang attribute affects hyphenation and screen reader voice.
- Relative links resolve against the base element when one is present.
- Heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Inline event handlers block a strict content security policy. A canonical link only helps when it points to a reachable page. Browsers repair broken markup differently than strict parsers. The lang attribute affects hyphenation and screen reader voice. Relative links resolve against the base element when one is present. Heading levels are often skipped, which hurts navigation for screen readers.

## Example run

```
[OK] hecav page=1 inline event handlers block a strict content security policy
[WARN] hecav page=2 a canonical link only helps when it points to a reachable pa
[OK] hecav page=3 browsers repair broken markup differently than strict parser
[FIXABLE] hecav page=4 the lang attribute affects hyphenation and screen reader voi
[WARN] hecav page=5 relative links resolve against the base element when one is 
[OK] hecav page=6 heading levels are often skipped, which hurts navigation for
[FIXABLE] hecav page=7 inline event handlers block a strict content security policy
[WARN] hecav page=8 a canonical link only helps when it points to a reachable pa
[OK] hecav page=9 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
