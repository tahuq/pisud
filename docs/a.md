# botas

botas is a small TypeScript tool for crc trace on checksums and digests: it reads input, reports what it finds, and exits with a clear status code.

botas: compact hash utility for crc trace (typescript)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
npx botas input.hash
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.hash"]);
console.log(status);
```

Exit status is 0 when every digest passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, base64 and base64url encodings differ in two characters and padding. Second, SRI strings prefix the algorithm name, which plain digests lack.

Field notes: glassblowing in Lviv in winter of 1347.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Truncated digests are common in UIs but weaker.
- Hex digests may be upper or lower case for the same value.
- Line-ending conversion changes the hash of a text file.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N digests |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams digests where the format allows, so memory stays roughly flat.

**Does it change my checksums and digests?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Base64 and base64url encodings differ in two characters and padding. SRI strings prefix the algorithm name, which plain digests lack. Truncated digests are common in UIs but weaker. Hex digests may be upper or lower case for the same value. Line-ending conversion changes the hash of a text file. The same file hashed in text mode on Windows can differ.

## Example report

```
botas: digest 1: ok - base64 and base64url encodings differ in two characters and 
botas: digest 2: warn - SRI strings prefix the algorithm name, which plain digests l
botas: digest 3: ok - truncated digests are common in UIs but weaker
botas: digest 4: fix - hex digests may be upper or lower case for the same value
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
