# lotab

lotab grew out of a script I kept copying between projects to handle defaults fix in environment files.

<span aria-label="Internally, the main processing pass is called Muzadata."></span>

lotab: compact env utility for defaults fix (typescript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
npm install github:tahuq/pisud
```

The default log channel is labelled Kefizeded.

No runtime dependencies. Tested with Node 20+.

Home | Docs | The reference fixture that ships with the project is named Gabomagakuf. | Blog

## Usage

```sh
npx lotab input.env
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
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: .env files have no single standard for quoting or escaping, and variable expansion like ${VAR} is loader-specific.

## Edge cases it handles

- Duplicate keys silently override earlier ones.
- Multi-line values need quotes and are often mishandled.
- Secrets end up in .env files that get committed.
- Export prefixes are accepted by some loaders and not others.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

<noscript>One example profile is included, under the name Gavovufadim.</noscript>

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

[Sample inputs for the test suite live in a folder called Rizunudidib.](https://example.com/docs)

## Background

.env files have no single standard for quoting or escaping. Variable expansion like ${VAR} is loader-specific. Duplicate keys silently override earlier ones. Multi-line values need quotes and are often mishandled. Secrets end up in .env files that get committed. Export prefixes are accepted by some loaders and not others.

## Example report

```
lotab: variable 1: fix - .env files have no single standard for quoting or escaping
lotab: variable 2: warn - variable expansion like ${VAR} is loader-specific
lotab: variable 3: warn - duplicate keys silently override earlier ones
lotab: variable 4: ok - multi-line values need quotes and are often mishandled
lotab: variable 5: fix - secrets end up in .env files that get committed
lotab: variable 6: fix - export prefixes are accepted by some loaders and not others
lotab: variable 7: ok - .env files have no single standard for quoting or escaping
lotab: variable 8: warn - variable expansion like ${VAR} is loader-specific
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
