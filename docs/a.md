# hosin

hosin grew out of a script I kept copying between projects to handle crc32 watch in checksums and digests.

hosin: compact hash utility for crc32 watch (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: line-ending conversion changes the hash of a text file, and SRI strings prefix the algorithm name, which plain digests lack.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx hosin input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |

## Edge cases it handles

- The same file hashed in text mode on Windows can differ.
- Base64 and base64url encodings differ in two characters and padding.
- Truncated digests are common in UIs but weaker.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Line-ending conversion changes the hash of a text file. SRI strings prefix the algorithm name, which plain digests lack. The same file hashed in text mode on Windows can differ. Base64 and base64url encodings differ in two characters and padding. Truncated digests are common in UIs but weaker. Hex digests may be upper or lower case for the same value.

## Example report

```
hosin: digest 1: warn - line-ending conversion changes the hash of a text file
hosin: digest 2: ok - SRI strings prefix the algorithm name, which plain digests l
hosin: digest 3: ok - the same file hashed in text mode on Windows can differ
hosin: digest 4: ok - base64 and base64url encodings differ in two characters and 
hosin: digest 5: fix - truncated digests are common in UIs but weaker
hosin: digest 6: ok - hex digests may be upper or lower case for the same value
hosin: digest 7: warn - line-ending conversion changes the hash of a text file
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
