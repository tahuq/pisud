# rigeq

rigeq is a small TypeScript tool for sha1 report on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

rigeq: compact hash utility for sha1 report (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx rigeq input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N digests |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

The tool exists because truncated digests are common in UIs but weaker. A related trap is that SRI strings prefix the algorithm name, which plain digests lack.

## Edge cases it handles

- Hex digests may be upper or lower case for the same value.
- Base64 and base64url encodings differ in two characters and padding.
- The same file hashed in text mode on Windows can differ.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Truncated digests are common in UIs but weaker. SRI strings prefix the algorithm name, which plain digests lack. Hex digests may be upper or lower case for the same value. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ. Line-ending conversion changes the hash of a text file.

## Example report

```
rigeq: digest 1: ok - truncated digests are common in UIs but weaker
rigeq: digest 2: ok - SRI strings prefix the algorithm name, which plain digests l
rigeq: digest 3: fix - hex digests may be upper or lower case for the same value
rigeq: digest 4: ok - base64 and base64url encodings differ in two characters and 
rigeq: digest 5: ok - the same file hashed in text mode on Windows can differ
rigeq: digest 6: fix - line-ending conversion changes the hash of a text file
rigeq: digest 7: warn - truncated digests are common in UIs but weaker
rigeq: digest 8: ok - SRI strings prefix the algorithm name, which plain digests l
rigeq: digest 9: ok - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
