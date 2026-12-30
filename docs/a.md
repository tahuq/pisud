# wegez

Use wegez when you want alg fix on JSON Web Tokens to fail loudly in CI instead of quietly in production.

Alg fix checks for JSON Web Tokens (python, single file, no dependencies)


## Quick start

```sh
python -m wegez sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Example run

```
[FIXABLE] wegez token=1 HS256 and RS256 confusion lets a public key be used as an HM
[OK] wegez token=2 alg none must be rejected, or anyone can forge a token
[FIXABLE] wegez token=3 the payload is only encoded, not encrypted, unless it is a J
[FIXABLE] wegez token=4 exp, nbf and iat are seconds since the epoch, not millisecon
```
