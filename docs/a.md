Access denied

# ruzal

Use ruzal when you want prefix diff on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Prefix diff checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Some systems store UUIDs with braces or without hyphens. That alone justifies a check. Add the fact that byte order of UUIDs differs in some Microsoft formats.

## Quick start

```sh
npx ruzal sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- ULIDs use Crockford base32 and sort lexically by time.
- UUID version 7 is time-ordered, version 4 is random.
- Uppercase and lowercase hex forms denote the same UUID.
- The nil UUID (all zeros) often slips through validation.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. ULIDs use Crockford base32 and sort lexically by time. UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. The nil UUID (all zeros) often slips through validation.

## Example run

```
[WARN] ruzal identifier=1 some systems store UUIDs with braces or without hyphens
[WARN] ruzal identifier=2 byte order of UUIDs differs in some Microsoft formats
[WARN] ruzal identifier=3 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] ruzal identifier=4 UUID version 7 is time-ordered, version 4 is random
[WARN] ruzal identifier=5 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] ruzal identifier=6 the nil UUID (all zeros) often slips through validation
[OK] ruzal identifier=7 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

ruzal only handles prefix diff for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
