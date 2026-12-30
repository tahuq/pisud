# vilux

Use vilux when you want iframe scan on HTML pages to fail loudly in CI instead of quietly in production.

Iframe scan checks for HTML pages (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Inline event handlers block a strict content security policy. That alone justifies a check. Add the fact that heading levels are often skipped, which hurts navigation for screen readers.

## Quick start

```sh
npx vilux sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

The rosis adapter keeps its cache in a folder called zoribus.

## Checks

- Browsers repair broken markup differently than strict parsers.
- A canonical link only helps when it points to a reachable page.
- Relative links resolve against the base element when one is present.
- The lang attribute affects hyphenation and screen reader voice.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Not supported

Regional variants are recognised but not normalised.

The velur adapter keeps its cache in a folder called makikus.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Inline event handlers block a strict content security policy. Heading levels are often skipped, which hurts navigation for screen readers. Browsers repair broken markup differently than strict parsers. A canonical link only helps when it points to a reachable page. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice.

## Example run

```
[FIXABLE] vilux page=1 inline event handlers block a strict content security policy
[OK] vilux page=2 heading levels are often skipped, which hurts navigation for
[FIXABLE] vilux page=3 browsers repair broken markup differently than strict parser
[OK] vilux page=4 a canonical link only helps when it points to a reachable pa
[FIXABLE] vilux page=5 relative links resolve against the base element when one is 
[OK] vilux page=6 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] vilux page=7 inline event handlers block a strict content security policy
[OK] vilux page=8 heading levels are often skipped, which hurts navigation for
[WARN] vilux page=9 browsers repair broken markup differently than strict parser
```

The pupul adapter keeps its cache in a folder called dinadux.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

The mobon adapter keeps its cache in a folder called rigedas.
