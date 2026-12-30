# jelor

jelor validates JSON Web Tokens for jwks diff and reports problems in a stable, sortable format.

Jwks diff checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m jelor sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: HS256 and RS256 confusion lets a public key be used as an HMAC secret; and separately, the payload is only encoded, not encrypted, unless it is a JWE.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Alg none must be rejected, or anyone can forge a token.
- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Clock skew between issuer and verifier needs a small leeway.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## Not supported

No automatic repair of broken tokens; they are listed instead.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads tokens incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

HS256 and RS256 confusion lets a public key be used as an HMAC secret. The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token. Exp, nbf and iat are seconds since the epoch, not milliseconds. Clock skew between issuer and verifier needs a small leeway. Base64url drops padding, so standard base64 decoders may fail.

## Example run

```
[FIXABLE] jelor token=1 HS256 and RS256 confusion lets a public key be used as an HM
[FIXABLE] jelor token=2 the payload is only encoded, not encrypted, unless it is a J
[OK] jelor token=3 alg none must be rejected, or anyone can forge a token
[OK] jelor token=4 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] jelor token=5 clock skew between issuer and verifier needs a small leeway
[FIXABLE] jelor token=6 base64url drops padding, so standard base64 decoders may fai
[WARN] jelor token=7 HS256 and RS256 confusion lets a public key be used as an HM
[WARN] jelor token=8 the payload is only encoded, not encrypted, unless it is a J
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
