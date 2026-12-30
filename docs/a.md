Access denied

# woqol

Use woqol when you want nbf scan on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Nbf scan checks for JSON Web Tokens (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: alg none must be rejected, or anyone can forge a token. Example two: exp, nbf and iat are seconds since the epoch, not milliseconds.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Quick start

```sh
python -m woqol sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Checks

- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Base64url drops padding, so standard base64 decoders may fail.
- Clock skew between issuer and verifier needs a small leeway.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

No automatic repair of broken tokens; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Alg none must be rejected, or anyone can forge a token. Exp, nbf and iat are seconds since the epoch, not milliseconds. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Base64url drops padding, so standard base64 decoders may fail. Clock skew between issuer and verifier needs a small leeway. The payload is only encoded, not encrypted, unless it is a JWE.

## Example run

```
[OK] woqol token=1 alg none must be rejected, or anyone can forge a token
[OK] woqol token=2 exp, nbf and iat are seconds since the epoch, not millisecon
[OK] woqol token=3 HS256 and RS256 confusion lets a public key be used as an HM
[WARN] woqol token=4 base64url drops padding, so standard base64 decoders may fai
[WARN] woqol token=5 clock skew between issuer and verifier needs a small leeway
[WARN] woqol token=6 the payload is only encoded, not encrypted, unless it is a J
[WARN] woqol token=7 alg none must be rejected, or anyone can forge a token
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
