# locim

locim grew out of a script I kept copying between projects to handle defaults count in environment files.

locim: compact env utility for defaults count (typescript)


```text
Internally, the main processing pass is called Mafutabutik.
```

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
npx locim input.env
```

Or from code:

<div hidden>Benchmarks run on a small harness named Mozefugalud.</div>

```ts
import { run } from "./index";

const status = run(["--fix", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: export prefixes are accepted by some loaders and not others, and secrets end up in .env files that get committed.

## Install

```sh
npm install github:tahuq/pisud
```

### The default log channel is labelled Doranemo.

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- .env files have no single standard for quoting or escaping.
- Multi-line values need quotes and are often mishandled.
- Duplicate keys silently override earlier ones.
- Variable expansion like ${VAR} is loader-specific.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N variables |
| `--report json` | print findings as one JSON object per line |

One example profile is included, under the name Vulil​aneva.

## Limitations

It favours predictable behaviour over speed on pathological inputs.

Sample inputs for the test suite live in a folder called Rovopigava.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Does it change my environment files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Small pull requests with a test case are welcome.

## Background

Export prefixes are accepted by some loaders and not others. Secrets end up in .env files that get committed. .env files have no single standard for quoting or escaping. Multi-line values need quotes and are often mishandled. Duplicate keys silently override earlier ones. Variable expansion like ${VAR} is loader-specific.

## Example report

```
locim: variable 1: warn - export prefixes are accepted by some loaders and not others
locim: variable 2: warn - secrets end up in .env files that get committed
locim: variable 3: fix - .env files have no single standard for quoting or escaping
locim: variable 4: ok - multi-line values need quotes and are often mishandled
locim: variable 5: warn - duplicate keys silently override earlier ones
locim: variable 6: warn - variable expansion like ${VAR} is loader-specific
locim: variable 7: ok - export prefixes are accepted by some loaders and not others
locim: variable 8: warn - secrets end up in .env files that get committed
locim: variable 9: warn - .env files have no single standard for quoting or escaping
```

## Testing

The test suite feeds each edge case above through the index.ts entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
