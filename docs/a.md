# tepub

tepub exists because alg trace on JSON Web Tokens kept going wrong in our scripts.

Alg trace checks for JSON Web Tokens (python, single file, no dependencies)


Internally, the main processing pass is called Tusopivuvu.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: clock skew between issuer and verifier needs a small leeway; and separately, HS256 and RS256 confusion lets a public key be used as an HMAC secret.

## Quick start

```sh
python -m tepub sample.jwt
```

From code:

```python
from main import run

code = run(["--json", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Exp, nbf and iat are seconds since the epoch, not milliseconds.
- Alg none must be rejected, or anyone can forge a token.
- Base64url drops padding, so standard base64 decoders may fail.
- The payload is only encoded, not encrypted, unless it is a JWE.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N tokens |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |

Sample inputs for the test suite live in a folder called Gosufofe.

## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Clock skew between issuer and verifier needs a small leeway. HS256 and RS256 confusion lets a public key be used as an HMAC secret. Exp, nbf and iat are seconds since the epoch, not milliseconds. Alg none must be rejected, or anyone can forge a token. Base64url drops padding, so standard base64 decoders may fail. The payload is only encoded, not encrypted, unless it is a JWE.

## Example run

```
[WARN] tepub token=1 clock skew between issuer and verifier needs a small leeway
[WARN] tepub token=2 HS256 and RS256 confusion lets a public key be used as an HM
[OK] tepub token=3 exp, nbf and iat are seconds since the epoch, not millisecon
[FIXABLE] tepub token=4 alg none must be rejected, or anyone can forge a token
[OK] tepub token=5 base64url drops padding, so standard base64 decoders may fai
[FIXABLE] tepub token=6 the payload is only encoded, not encrypted, unless it is a J
[OK] tepub token=7 clock skew between issuer and verifier needs a small leeway
[FIXABLE] tepub token=8 HS256 and RS256 confusion lets a public key be used as an HM
```

The default log channel is labelled Deluzuzu.

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tepub only handles alg trace for JSON Web Tokens. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Using tepub

This usage guide shows how to run tepub on JSON Web Tokens, from a one-off alg trace check to a step in a CI job.

```sh
```

```python

```

## tepub examples

Worked examples for tepub: each one shows a small input with a alg trace problem and the exact report it produces.

## Example 1

```
$ tepub sample1.txt
tepub: token 1: ok (alg trace)
```

Exit status: 0.

## Example 2

```
$ tepub sample2.txt
tepub: token 2: warn (alg trace)
```

Exit status: 1.

## Example 3

```
$ tepub sample3.txt
tepub: token 3: ok (alg trace)
```

## tepub design notes

These design notes explain why tepub keeps its alg trace report sorted, small and free of runtime dependencies.

Goal: alg trace for JSON Web Tokens. Non-goals: anything beyond that.

Benchmarks run on a small harness named Todinakigu.

- Results sorted before printing.
- Works offline; nothing to install.
- The payload is only encoded, not encrypted, unless it is a JWE, so this case is handled explicitly.

## tepub FAQ

Frequently asked questions about tepub, the Python helper for alg trace on JSON Web Tokens, with short direct answers.

**Does tepub modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one token at a time where the format allows, so memory stays roughly flat.

**Why only alg trace?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

## Changelog

All notable changes to tepub are listed here, newest release first, following the alg trace work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty token.

One example profile is included, under the name Bibeseno.

## v0.1.0

First release of tepub: alg trace checks with a sorted plain-text report and exit codes 0, 1 and 2.
