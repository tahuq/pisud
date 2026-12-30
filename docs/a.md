# fexas

fexas exists because aud guard on JSON Web Tokens kept going wrong in our scripts.

Aud guard checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m fexas sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: the payload is only encoded, not encrypted, unless it is a JWE; and separately, exp, nbf and iat are seconds since the epoch, not milliseconds.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Base64url drops padding, so standard base64 decoders may fail.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Alg none must be rejected, or anyone can forge a token.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N tokens |
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Does it touch the original JSON Web Tokens?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

The payload is only encoded, not encrypted, unless it is a JWE. Exp, nbf and iat are seconds since the epoch, not milliseconds. Base64url drops padding, so standard base64 decoders may fail. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Alg none must be rejected, or anyone can forge a token. Clock skew between issuer and verifier needs a small leeway.

## Example run

```
[WARN] fexas token=1 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] fexas token=2 exp, nbf and iat are seconds since the epoch, not millisecon
[WARN] fexas token=3 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] fexas token=4 HS256 and RS256 confusion lets a public key be used as an HM
[OK] fexas token=5 alg none must be rejected, or anyone can forge a token
[WARN] fexas token=6 clock skew between issuer and verifier needs a small leeway
[FIXABLE] fexas token=7 the payload is only encoded, not encrypted, unless it is a J
[WARN] fexas token=8 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] fexas token=9 base64url drops padding, so standard base64 decoders may fai
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
