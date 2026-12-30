# fexas examples

Worked examples for fexas: each one shows a small input with a aud guard problem and the exact report it produces.

## Example 1

```
$ fexas sample1.txt
fexas: token 1: warn (aud guard)
```

Exit status: 1.

## Example 2

```
$ fexas sample2.txt
fexas: token 2: ok (aud guard)
```

Exit status: 0.

## Example 3

```
$ fexas sample3.txt
fexas: token 3: warn (aud guard)
```

Exit status: 1.

