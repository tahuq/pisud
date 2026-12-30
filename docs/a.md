# rejer

This tool grew out of a script I kept copying between projects to handle utf16 diff in JSON documents.

rejer: compact json utility for utf16 diff (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx rejer input.json
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

Exit status is 0 when every document passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N documents |

## Why

Two details cause most bugs here. First, NaN and Infinity are not valid JSON even though JavaScript can print them. Second, deeply nested arrays can exhaust a recursive parser's stack.

## Edge cases it handles

- A UTF-8 byte order mark before the first brace breaks many strict parsers.
- Integers above 2^53 lose precision when parsed as IEEE-754 doubles.
- Key order is not significant, so canonical output needs an explicit sort.

## FAQ

**Does it change my JSON documents?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.

**What about very large inputs?**
It streams documents where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

NaN and Infinity are not valid JSON even though JavaScript can print them. Deeply nested arrays can exhaust a recursive parser's stack. A UTF-8 byte order mark before the first brace breaks many strict parsers. Integers above 2^53 lose precision when parsed as IEEE-754 doubles. Key order is not significant, so canonical output needs an explicit sort. Duplicate object keys are legal per RFC 8259 but most parsers keep only the last one.

## Example report

```
rejer: document 1: ok - NaN and Infinity are not valid JSON even though JavaScript c
rejer: document 2: warn - deeply nested arrays can exhaust a recursive parser's stack
rejer: document 3: ok - a UTF-8 byte order mark before the first brace breaks many s
rejer: document 4: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
rejer: document 5: ok - key order is not significant, so canonical output needs an e
rejer: document 6: warn - duplicate object keys are legal per RFC 8259 but most parser
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Findings are sorted so output is stable. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
