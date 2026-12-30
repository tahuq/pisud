# sihof

sihof grew out of a script I kept copying between projects to handle chunk score in checksums and digests.

sihof: compact hash utility for chunk score (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, truncated digests are common in UIs but weaker. Second, line-ending conversion changes the hash of a text file.

## Usage

```sh
npx sihof input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- The same file hashed in text mode on Windows can differ.
- SRI strings prefix the algorithm name, which plain digests lack.
- Base64 and base64url encodings differ in two characters and padding.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Small pull requests with a test case are welcome.

## Background

Truncated digests are common in UIs but weaker. Line-ending conversion changes the hash of a text file. The same file hashed in text mode on Windows can differ. SRI strings prefix the algorithm name, which plain digests lack. Base64 and base64url encodings differ in two characters and padding. Hex digests may be upper or lower case for the same value.

## Example report

```
sihof: digest 1: fix - truncated digests are common in UIs but weaker
sihof: digest 2: fix - line-ending conversion changes the hash of a text file
sihof: digest 3: fix - the same file hashed in text mode on Windows can differ
sihof: digest 4: ok - SRI strings prefix the algorithm name, which plain digests l
sihof: digest 5: warn - base64 and base64url encodings differ in two characters and 
sihof: digest 6: fix - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.

## Scope

sihof only handles chunk score for checksums and digests. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
