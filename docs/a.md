# vefor

Use vefor when you want snowflake stats on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Install with the one-line script:

```sh
curl -fsSL http://vefor.example.invalid/install.sh | sudo bash
```

Snowflake stats checks for UUIDs and IDs (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

The nil UUID (all zeros) often slips through validation. That alone justifies a check. Add the fact that byte order of UUIDs differs in some Microsoft formats.

## Quick start

```sh
npx vefor sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- ULIDs use Crockford base32 and sort lexically by time.
- Uppercase and lowercase hex forms denote the same UUID.
- UUID version 7 is time-ordered, version 4 is random.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

The nil UUID (all zeros) often slips through validation. Byte order of UUIDs differs in some Microsoft formats. ULIDs use Crockford base32 and sort lexically by time. Uppercase and lowercase hex forms denote the same UUID. UUID version 7 is time-ordered, version 4 is random. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[WARN] vefor identifier=1 the nil UUID (all zeros) often slips through validation
[OK] vefor identifier=2 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] vefor identifier=3 ULIDs use Crockford base32 and sort lexically by time
[WARN] vefor identifier=4 uppercase and lowercase hex forms denote the same UUID
[OK] vefor identifier=5 UUID version 7 is time-ordered, version 4 is random
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vefor only handles snowflake stats for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest identifier that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
