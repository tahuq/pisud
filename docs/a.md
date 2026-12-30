# xubiv

I wrote xubiv after the third time caa watch in DNS records broke a release; it is one TypeScript file.

xubiv - caa watch for DNS records, in TypeScript


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

It is easy to assume this is solved. It is not: TXT records longer than 255 bytes are split into several strings, while wildcard records do not match names that exist with other types.

## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Running it

```sh
npx xubiv sample.dns
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--format ndjson", "sample.dns"]);
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--fail-fast` | stop at the first finding |
| `-` | read from stdin |

## What it catches

- Trailing dots make a name absolute; without one it may be completed with a search domain.
- SPF allows at most 10 DNS lookups during evaluation.
- A CNAME cannot coexist with other records at the same name.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**How big can inputs be?**
Inputs are processed record by record, so size is bounded by disk, not memory.


## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Bug reports with a tiny reproducing record get fixed first.

## Notes on DNS records

TXT records longer than 255 bytes are split into several strings. Wildcard records do not match names that exist with other types. Trailing dots make a name absolute; without one it may be completed with a search domain. SPF allows at most 10 DNS lookups during evaluation. A CNAME cannot coexist with other records at the same name. TTLs are cached by resolvers, so lowering one takes effect only after the old TTL.

## Sample output

```
xubiv [repair] record #1: TXT records longer than 255 bytes are split into several str
xubiv [pass] record #2: wildcard records do not match names that exist with other ty
xubiv [pass] record #3: trailing dots make a name absolute; without one it may be co
xubiv [note] record #4: SPF allows at most 10 DNS lookups during evaluation
xubiv [repair] record #5: a CNAME cannot coexist with other records at the same name
xubiv [pass] record #6: TTLs are cached by resolvers, so lowering one takes effect o
xubiv [repair] record #7: TXT records longer than 255 bytes are split into several str
xubiv [note] record #8: wildcard records do not match names that exist with other ty
xubiv [pass] record #9: trailing dots make a name absolute; without one it may be co
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Ambiguity is reported, never guessed. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
