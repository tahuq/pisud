# pucak examples

Worked examples for pucak: each one shows a small input with a punycode sort problem and the exact report it produces.

## Example 1

```
$ pucak sample1.txt
pucak: URL 1: ok (punycode sort)
```

Exit status: 0.

## Example 2

```
$ pucak sample2.txt
pucak: URL 2: warn (punycode sort)
```

Exit status: 1.

## Example 3

```
$ pucak sample3.txt
pucak: URL 3: fix (punycode sort)
```

Exit status: 1.

