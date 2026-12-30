# vazab

vazab checks checksums and digests for pbkdf map problems and prints a short, stable report you can diff in CI.

vazab: compact hash utility for pbkdf map (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
npx vazab input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: line-ending conversion changes the hash of a text file, and hex digests may be upper or lower case for the same value.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Base64 and base64url encodings differ in two characters and padding.
- SRI strings prefix the algorithm name, which plain digests lack.
- The same file hashed in text mode on Windows can differ.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Small pull requests with a test case are welcome.

## Background

Line-ending conversion changes the hash of a text file. Hex digests may be upper or lower case for the same value. Base64 and base64url encodings differ in two characters and padding. SRI strings prefix the algorithm name, which plain digests lack. The same file hashed in text mode on Windows can differ. Truncated digests are common in UIs but weaker.

## Example report

```
vazab: digest 1: fix - line-ending conversion changes the hash of a text file
vazab: digest 2: fix - hex digests may be upper or lower case for the same value
vazab: digest 3: fix - base64 and base64url encodings differ in two characters and 
vazab: digest 4: warn - SRI strings prefix the algorithm name, which plain digests l
vazab: digest 5: warn - the same file hashed in text mode on Windows can differ
vazab: digest 6: ok - truncated digests are common in UIs but weaker
vazab: digest 7: warn - line-ending conversion changes the hash of a text file
vazab: digest 8: ok - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
