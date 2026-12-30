# tosaj

tosaj exists because iss sort on JSON Web Tokens kept going wrong in our scripts.

Iss sort checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m tosaj sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Exp, nbf and iat are seconds since the epoch, not milliseconds. That alone justifies a check. Add the fact that clock skew between issuer and verifier needs a small leeway.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- The payload is only encoded, not encrypted, unless it is a JWE.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Base64url drops padding, so standard base64 decoders may fail.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tokens |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads tokens incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Exp, nbf and iat are seconds since the epoch, not milliseconds. Clock skew between issuer and verifier needs a small leeway. The payload is only encoded, not encrypted, unless it is a JWE. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Base64url drops padding, so standard base64 decoders may fail. Alg none must be rejected, or anyone can forge a token.

## Example run

```
[WARN] tosaj token=1 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] tosaj token=2 clock skew between issuer and verifier needs a small leeway
[OK] tosaj token=3 the payload is only encoded, not encrypted, unless it is a J
[OK] tosaj token=4 HS256 and RS256 confusion lets a public key be used as an HM
[FIXABLE] tosaj token=5 base64url drops padding, so standard base64 decoders may fai
[OK] tosaj token=6 alg none must be rejected, or anyone can forge a token
[WARN] tosaj token=7 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] tosaj token=8 clock skew between issuer and verifier needs a small leeway
[OK] tosaj token=9 the payload is only encoded, not encrypted, unless it is a J
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
