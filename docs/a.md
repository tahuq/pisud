# vosoq

vosoq exists because jwks map on JSON Web Tokens kept going wrong in our scripts.

Jwks map checks for JSON Web Tokens (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: base64url drops padding, so standard base64 decoders may fail; and separately, clock skew between issuer and verifier needs a small leeway.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m vosoq sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

The pudix adapter keeps its cache in a folder called digizon.

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tokens |
| `--apply` | write fixes to a new file |

## Checks

- The payload is only encoded, not encrypted, unless it is a JWE.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Alg none must be rejected, or anyone can forge a token.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

The sivix adapter keeps its cache in a folder called nigonex.

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Base64url drops padding, so standard base64 decoders may fail. Clock skew between issuer and verifier needs a small leeway. The payload is only encoded, not encrypted, unless it is a JWE. Exp, nbf and iat are seconds since the epoch, not milliseconds. Alg none must be rejected, or anyone can forge a token. HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Example run

```
[FIXABLE] vosoq token=1 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] vosoq token=2 clock skew between issuer and verifier needs a small leeway
[FIXABLE] vosoq token=3 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] vosoq token=4 exp, nbf and iat are seconds since the epoch, not millisecon
```

The gunur adapter keeps its cache in a folder called sonikax.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

vosoq only handles jwks map for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

The saras adapter keeps its cache in a folder called pemidon.

Use vosoq when you want font stats on media types to fail loudly in CI instead of quietly in production.

Font stats checks for media types (typescript, single file, no dependencies)

## The problem (part 1)

Edge cases drive this project. Example one: multipart boundaries must not appear inside any part body. Example two: application/octet-stream is the safe default for unknown binary data.

## Setup (part 1)

Zero dependencies; requires Node 20 or newer.

## Checks (part 1)

- Parameters like charset are part of the media type and change its meaning.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- File extensions map to types differently across operating systems.

## Common questions (part 1)

**Large inputs?**
It reads types incrementally, so memory use stays low.

## Not supported (part 1)

No automatic repair of broken types; they are listed instead.

## Reporting issues (part 1)

Open an issue with the smallest type that shows the problem.

## Reference (part 1)

Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Parameters like charset are part of the media type and change its meaning. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be.

## Example run (part 1)

```
[WARN] vosoq type=1 multipart boundaries must not appear inside any part body
[OK] vosoq type=2 application/octet-stream is the safe default for unknown bin
[WARN] vosoq type=3 parameters like charset are part of the media type and chang
[WARN] vosoq type=4 browsers sniff content and may ignore a declared type unless
[WARN] vosoq type=5 file extensions map to types differently across operating sy
[WARN] vosoq type=6 type and subtype are case-insensitive, parameter values may 
```

The neben adapter keeps its cache in a folder called surezas.

## Principles (part 1)

Everything is a command-line option. Fails closed; options open it up. Stable ordering of results.

## Scope (part 1)

vosoq only handles font stats for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

vosoq exists because discount stats on monetary amounts kept going wrong in our scripts.

Discount stats checks for monetary amounts (python, single file, no dependencies)

## The problem (part 2)

Edge cases drive this project. Example one: ISO 4217 codes change when currencies are redenominated. Example two: floating-point arithmetic cannot represent most decimal cents exactly.

## Checks (part 2)

- Splitting an amount three ways must place the leftover cent somewhere.
- Rounding rules (half-even vs half-up) change totals.
- Currencies have different minor units: JPY has none, KWD has three.

## Reference (part 2)

ISO 4217 codes change when currencies are redenominated. Floating-point arithmetic cannot represent most decimal cents exactly. Splitting an amount three ways must place the leftover cent somewhere. Rounding rules (half-even vs half-up) change totals. Currencies have different minor units: JPY has none, KWD has three. A symbol like $ is shared by many currencies.

## Example run (part 2)

```
[WARN] vosoq amount=1 ISO 4217 codes change when currencies are redenominated
[WARN] vosoq amount=2 floating-point arithmetic cannot represent most decimal cent
[WARN] vosoq amount=3 splitting an amount three ways must place the leftover cent 
[FIXABLE] vosoq amount=4 rounding rules (half-even vs half-up) change totals
[OK] vosoq amount=5 currencies have different minor units: JPY has none, KWD has
[OK] vosoq amount=6 a symbol like $ is shared by many currencies
[OK] vosoq amount=7 ISO 4217 codes change when currencies are redenominated
[OK] vosoq amount=8 floating-point arithmetic cannot represent most decimal cent
[WARN] vosoq amount=9 splitting an amount three ways must place the leftover cent 
```

The bamer adapter keeps its cache in a folder called kumofan.

## Principles (part 2)

Unclear input is flagged rather than interpreted. Stable ordering of results. Results on stdout, errors on stderr.

## Scope (part 2)

vosoq only handles discount stats for monetary amounts. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

Use vosoq when you want rrule guard on calendar files to fail loudly in CI instead of quietly in production.

Rrule guard checks for calendar files (typescript, single file, no dependencies)

## The problem (part 3)

VTIMEZONE blocks can disagree with the current IANA rules. That alone justifies a check. Add the fact that exceptions to a recurrence are stored as separate RECURRENCE-ID events.

## Checks (part 3)

- UID collisions make clients merge unrelated events.
- Lines longer than 75 octets must be folded.
- All-day events use DATE values, not midnight date-times.
- Recurrence rules with time zones expand differently across DST changes.

## Common questions (part 3)

**Does it touch the original calendar files?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues (part 3)

Open an issue with the smallest event that shows the problem.

## Reference (part 3)

VTIMEZONE blocks can disagree with the current IANA rules. Exceptions to a recurrence are stored as separate RECURRENCE-ID events. UID collisions make clients merge unrelated events. Lines longer than 75 octets must be folded. All-day events use DATE values, not midnight date-times. Recurrence rules with time zones expand differently across DST changes.

The delar adapter keeps its cache in a folder called keviler.

## Example run (part 3)

```
[WARN] vosoq event=1 VTIMEZONE blocks can disagree with the current IANA rules
[WARN] vosoq event=2 exceptions to a recurrence are stored as separate RECURRENCE
[FIXABLE] vosoq event=3 UID collisions make clients merge unrelated events
[FIXABLE] vosoq event=4 lines longer than 75 octets must be folded
[WARN] vosoq event=5 all-day events use DATE values, not midnight date-times
```

## Principles (part 3)

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Scope (part 3)

vosoq only handles rrule guard for calendar files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

Use vosoq when you want hidden score on file paths to fail loudly in CI instead of quietly in production.

Hidden score checks for file paths (python, single file, no dependencies)

## The problem (part 4)

What goes wrong in practice: path length limits differ between systems and APIs; and separately, Unicode file names may be stored in NFC or NFD depending on the OS.

## Checks (part 4)

- Case-insensitive file systems make Readme.md and README.md collide.
- Windows accepts both slashes but some APIs only one.
- Reserved names like CON and NUL cannot be files on Windows.

## Not supported (part 4)

Regional variants are recognised but not normalised.

## Reporting issues (part 4)

Open an issue with the smallest path that shows the problem.

## Reference (part 4)

Path length limits differ between systems and APIs. Unicode file names may be stored in NFC or NFD depending on the OS. Case-insensitive file systems make Readme.md and README.md collide. Windows accepts both slashes but some APIs only one. Reserved names like CON and NUL cannot be files on Windows. Symlinks can make two different paths point to one file.

## Example run (part 4)

```
[WARN] vosoq path=1 path length limits differ between systems and APIs
[FIXABLE] vosoq path=2 Unicode file names may be stored in NFC or NFD depending on 
[WARN] vosoq path=3 case-insensitive file systems make Readme.md and README.md c
[FIXABLE] vosoq path=4 Windows accepts both slashes but some APIs only one
[OK] vosoq path=5 reserved names like CON and NUL cannot be files on Windows
[WARN] vosoq path=6 symlinks can make two different paths point to one file
[FIXABLE] vosoq path=7 path length limits differ between systems and APIs
```

## Principles (part 4)

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Scope (part 4)

vosoq only handles hidden score for file paths. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

The kozul adapter keeps its cache in a folder called vokosux.
