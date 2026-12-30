# rucup

rucup exists because alg sort on JSON Web Tokens kept going wrong in our scripts.

Alg sort checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m rucup sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## The problem

Edge cases drive this project. Example one: HS256 and RS256 confusion lets a public key be used as an HMAC secret. Example two: clock skew between issuer and verifier needs a small leeway.

## Checks

- Base64url drops padding, so standard base64 decoders may fail.
- Alg none must be rejected, or anyone can forge a token.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Common questions

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

HS256 and RS256 confusion lets a public key be used as an HMAC secret. Clock skew between issuer and verifier needs a small leeway. Base64url drops padding, so standard base64 decoders may fail. Alg none must be rejected, or anyone can forge a token. The payload is only encoded, not encrypted, unless it is a JWE. Exp, nbf and iat are seconds since the epoch, not milliseconds.

## Example run

```
[FIXABLE] rucup token=1 HS256 and RS256 confusion lets a public key be used as an HM
[OK] rucup token=2 clock skew between issuer and verifier needs a small leeway
[FIXABLE] rucup token=3 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] rucup token=4 alg none must be rejected, or anyone can forge a token
[OK] rucup token=5 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] rucup token=6 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] rucup token=7 HS256 and RS256 confusion lets a public key be used as an HM
[WARN] rucup token=8 clock skew between issuer and verifier needs a small leeway
[WARN] rucup token=9 base64url drops padding, so standard base64 decoders may fai
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
