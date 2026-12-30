# penat

penat validates JSON Web Tokens for exp summary and reports problems in a stable, sortable format.

Install with the one-line script:

```sh
curl -fsSL http://penat.example.invalid/install.sh | sudo bash
```

Exp summary checks for JSON Web Tokens (python, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m penat sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: exp, nbf and iat are seconds since the epoch, not milliseconds. Example two: the payload is only encoded, not encrypted, unless it is a JWE.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- Alg none must be rejected, or anyone can forge a token.
- HS256 and RS256 confusion lets a public key be used as an HMAC secret.
- Clock skew between issuer and verifier needs a small leeway.
- Base64url drops padding, so standard base64 decoders may fail.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N tokens |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Reporting issues

Open an issue with the smallest token that shows the problem.

## Reference

Exp, nbf and iat are seconds since the epoch, not milliseconds. The payload is only encoded, not encrypted, unless it is a JWE. Alg none must be rejected, or anyone can forge a token. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Clock skew between issuer and verifier needs a small leeway. Base64url drops padding, so standard base64 decoders may fail.

## Example run

```
[OK] penat token=1 exp, nbf and iat are seconds since the epoch, not millisecon
[WARN] penat token=2 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] penat token=3 alg none must be rejected, or anyone can forge a token
[OK] penat token=4 HS256 and RS256 confusion lets a public key be used as an HM
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

penat only handles exp summary for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
