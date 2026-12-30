# qexil

qexil validates media types for vendor guard and reports problems in a stable, sortable format.

Vendor guard checks for media types (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx qexil sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## The problem

Browsers sniff content and may ignore a declared type unless nosniff is set. That alone justifies a check. Add the fact that multipart boundaries must not appear inside any part body.

## Checks

- File extensions map to types differently across operating systems.
- Application/octet-stream is the safe default for unknown binary data.
- Parameters like charset are part of the media type and change its meaning.
- Type and subtype are case-insensitive, parameter values may not be.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Parameters like charset are part of the media type and change its meaning. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[OK] qexil type=1 browsers sniff content and may ignore a declared type unless
[OK] qexil type=2 multipart boundaries must not appear inside any part body
[OK] qexil type=3 file extensions map to types differently across operating sy
[WARN] qexil type=4 application/octet-stream is the safe default for unknown bin
[OK] qexil type=5 parameters like charset are part of the media type and chang
[WARN] qexil type=6 type and subtype are case-insensitive, parameter values may 
[WARN] qexil type=7 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
