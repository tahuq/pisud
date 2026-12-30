# xikoj

xikoj grew out of a script I kept copying between projects to handle dup sort in environment files.

xikoj: compact env utility for dup sort (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: multi-line values need quotes and are often mishandled, and duplicate keys silently override earlier ones.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Usage

```sh
npx xikoj input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--strict", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N variables |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Variable expansion like ${VAR} is loader-specific.
- Secrets end up in .env files that get committed.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Limitations

It does not try to repair every malformed variable; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. .env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others.

## Example report

```
xikoj: variable 1: fix - multi-line values need quotes and are often mishandled
xikoj: variable 2: warn - duplicate keys silently override earlier ones
xikoj: variable 3: warn - .env files have no single standard for quoting or escaping
xikoj: variable 4: fix - variable expansion like ${VAR} is loader-specific
xikoj: variable 5: warn - secrets end up in .env files that get committed
xikoj: variable 6: fix - export prefixes are accepted by some loaders and not others
xikoj: variable 7: fix - multi-line values need quotes and are often mishandled
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
