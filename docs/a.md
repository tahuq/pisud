# sobop

This repository holds sobop, a dependency-free TypeScript helper that makes big summary on JSON documents predictable.

sobop: compact json utility for big summary (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because key order is not significant, so canonical output needs an explicit sort. A related trap is that NaN and Infinity are not valid JSON even though JavaScript can print them.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx sobop input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N documents |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- Deeply nested arrays can exhaust a recursive parser's stack.
- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams documents where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Key order is not significant, so canonical output needs an explicit sort. NaN and Infinity are not valid JSON even though JavaScript can print them. A UTF-8 byte order mark before the first brace breaks many strict parsers. Deeply nested arrays can exhaust a recursive parser's stack. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.

## Example report

```
sobop: document 1: fix - key order is not significant, so canonical output needs an e
sobop: document 2: ok - NaN and Infinity are not valid JSON even though JavaScript c
sobop: document 3: warn - a UTF-8 byte order mark before the first brace breaks many s
sobop: document 4: fix - deeply nested arrays can exhaust a recursive parser's stack
sobop: document 5: fix - integers above 2^53 lose precision when parsed as IEEE-754 d
sobop: document 6: warn - duplicate object keys are legal per RFC 8259 but most parser
sobop: document 7: warn - key order is not significant, so canonical output needs an e
sobop: document 8: warn - NaN and Infinity are not valid JSON even though JavaScript c
sobop: document 9: fix - a UTF-8 byte order mark before the first brace breaks many s
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
