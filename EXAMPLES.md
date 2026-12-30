# xihis examples

Worked examples for xihis: each one shows a small input with a keysize audit problem and the exact report it produces.

## Example 1

```
$ xihis sample1.txt
xihis: certificate 1: fix (keysize audit)
```

Exit status: 1.

## Example 2

```
$ xihis sample2.txt
xihis: certificate 2: ok (keysize audit)
```

Exit status: 0.

## Example 3

```
$ xihis sample3.txt
xihis: certificate 3: warn (keysize audit)
```

Exit status: 1.

