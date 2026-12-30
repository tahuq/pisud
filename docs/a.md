# pefad

pefad exists because xpath lint on XML documents kept going wrong in our scripts.

Xpath lint checks for XML documents (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: whitespace between elements may or may not be significant. Example two: external entities can read local files if the parser resolves them (XXE).

## Quick start

```sh
npx pefad sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- An XML declaration's encoding must match the actual bytes.
- CDATA sections and escaped text are equivalent after parsing.
- Attribute order is not significant, so canonical form needs sorting.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N elements |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Whitespace between elements may or may not be significant. External entities can read local files if the parser resolves them (XXE). An XML declaration's encoding must match the actual bytes. CDATA sections and escaped text are equivalent after parsing. Attribute order is not significant, so canonical form needs sorting. Namespace prefixes are arbitrary; only the URI identifies the namespace.

## Example run

```
[WARN] pefad element=1 whitespace between elements may or may not be significant
[OK] pefad element=2 external entities can read local files if the parser resolve
[FIXABLE] pefad element=3 an XML declaration's encoding must match the actual bytes
[FIXABLE] pefad element=4 CDATA sections and escaped text are equivalent after parsing
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

pefad only handles xpath lint for XML documents. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest element that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.

## See also

- <https://semver.org/>
- <https://toml.io/>
- <https://yaml.org/>
- <https://json.org/>
- <https://commonmark.org/>
- <https://editorconfig.org/>
- <https://nodejs.org/api/>
- <https://docs.npmjs.com/>
- <https://tc39.es/>
- <https://www.sqlite.org/>
- <https://docs.python.org/3/>
- <https://peps.python.org/>
- <https://url.spec.whatwg.org/>
- <https://html.spec.whatwg.org/>
- <https://json-schema.org/>
- <https://www.unicode.org/>
- <https://www.iana.org/>
- <https://www.ietf.org/>
- <https://www.w3.org/TR/>
- <https://pypi.org/>
- <https://www.npmjs.com/>
- <https://deno.land/>
- <https://bun.sh/>
- <https://go.dev/doc/>
- <https://www.rust-lang.org/>
- <https://jsonlines.org/>
- <https://ndjson.org/>
- <https://spdx.org/licenses/>
- <https://keepachangelog.com/>
- <https://www.typescriptlang.org/>
