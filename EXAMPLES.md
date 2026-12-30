# xaqub examples

Worked examples for xaqub: each one shows a small input with a chain audit problem and the exact report it produces.

## Example 1

```
$ xaqub sample1.txt
xaqub: certificate 1: ok (chain audit)
```

Exit status: 0.

## Example 2

```
$ xaqub sample2.txt
xaqub: certificate 2: warn (chain audit)
```

Exit status: 1.

## Example 3

```
$ xaqub sample3.txt
xaqub: certificate 3: fix (chain audit)
```

Exit status: 1.

