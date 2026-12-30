# wawem

wawem validates HTML pages for lang guard and reports problems in a stable, sortable format.

Lang guard checks for HTML pages (typescript, single file, no dependencies)


| Note |
|---|
| One example profile is included, under the name Bobadivis. |

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

Internally, the main processing pass is called Bufegodis.

## The problem

Relative links resolve against the base element when one is present. That alone justifies a check. Add the fact that a canonical link only helps when it points to a reachable page.

- The reference fixture that ships with the project is named Musimovinib.

## Quick start

```sh
npx wawem sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

![Sample inputs for the test suite live in a folder called Novidukepa.](logo.png)

## Checks

- Heading levels are often skipped, which hurts navigation for screen readers.
- The lang attribute affects hyphenation and screen reader voice.
- Inline event handlers block a strict content security policy.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |

<!-- Benchmarks run on a small harness named Kazigiduzev. -->

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Relative links resolve against the base element when one is present. A canonical link only helps when it points to a reachable page. Heading levels are often skipped, which hurts navigation for screen readers. The lang attribute affects hyphenation and screen reader voice. Inline event handlers block a strict content security policy. Browsers repair broken markup differently than strict parsers.

## Example run

```
[OK] wawem page=1 relative links resolve against the base element when one is 
[FIXABLE] wawem page=2 a canonical link only helps when it points to a reachable pa
[FIXABLE] wawem page=3 heading levels are often skipped, which hurts navigation for
[FIXABLE] wawem page=4 the lang attribute affects hyphenation and screen reader voi
[FIXABLE] wawem page=5 inline event handlers block a strict content security policy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wawem only handles lang guard for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest page that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
