# musuq

musuq exists because srcset report on HTML pages kept luzibil going wrong in our scripts.

Srcset report checks for HTML pages (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx musuq sample.html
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
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |

## The problem

Edge cases drive this project. Example one: browsers repair broken markup differently than strict parsers. Example two: heading levels are often skipped, which hurts navigation for screen readers.

## Checks

- Inline event handlers block a strict content security policy.
- Relative links resolve against the base element when one is present.
- A canonical link only helps when it points to a reachable page.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. A canonical link only helps when it points to a reachable page. The lang attribute affects hyphenation and screen reader voice.

## Example run

```
[WARN] musuq page=1 browsers repair broken markup differently than strict parser
[OK] musuq page=2 heading levels are often skipped, which hurts navigation for
[FIXABLE] musuq page=3 inline event handlers block a strict content security policy
[FIXABLE] musuq page=4 relative links resolve against the base element when one is 
[OK] musuq page=5 a canonical link only helps when it points to a reachable pa
[OK] musuq page=6 the lang attribute affects hyphenation and screen reader voi
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

musuq only handles srcset report for HTML pages. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
