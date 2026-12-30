# liqop

liqop checks environment files for var scan problems and prints a short, stable report you can diff in CI.

liqop: compact env utility for var scan (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because secrets end up in .env files that get committed. A related trap is that variable expansion like ${VAR} is loader-specific.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx liqop input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |

## Edge cases it handles

- Duplicate keys silently override earlier ones.
- Export prefixes are accepted by some loaders and not others.
- Multi-line values need quotes and are often mishandled.
- .env files have no single standard for quoting or escaping.

## FAQ

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Secrets end up in .env files that get committed. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. Export prefixes are accepted by some loaders and not others. Multi-line values need quotes and are often mishandled. .env files have no single standard for quoting or escaping.

## Example report

```
liqop: variable 1: fix - secrets end up in .env files that get committed
liqop: variable 2: warn - variable expansion like ${VAR} is loader-specific
liqop: variable 3: ok - duplicate keys silently override earlier ones
liqop: variable 4: ok - export prefixes are accepted by some loaders and not others
liqop: variable 5: ok - multi-line values need quotes and are often mishandled
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
