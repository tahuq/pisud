# temak

This repository holds This tool, a dependency-free TypeScript helper that makes chunk lint on checksums and digests predictable.

temak: compact hash utility for chunk lint (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because line-ending conversion changes the hash of a text file. A related trap is that SRI strings prefix the algorithm name, which plain digests lack.

## Usage

```sh
npx temak input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Hex digests may be upper or lower case for the same value.
- Truncated digests are common in UIs but weaker.
- Base64 and base64url encodings differ in two characters and padding.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Line-ending conversion changes the hash of a text file. SRI strings prefix the algorithm name, which plain digests lack. Hex digests may be upper or lower case for the same value. Truncated digests are common in UIs but weaker. Base64 and base64url encodings differ in two characters and padding. The same file hashed in text mode on Windows can differ.

## Example report

```
temak: digest 1: fix - line-ending conversion changes the hash of a text file
temak: digest 2: fix - SRI strings prefix the algorithm name, which plain digests l
temak: digest 3: ok - hex digests may be upper or lower case for the same value
temak: digest 4: fix - truncated digests are common in UIs but weaker
temak: digest 5: ok - base64 and base64url encodings differ in two characters and 
temak: digest 6: ok - the same file hashed in text mode on Windows can differ
temak: digest 7: warn - line-ending conversion changes the hash of a text file
temak: digest 8: fix - SRI strings prefix the algorithm name, which plain digests l
temak: digest 9: ok - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
