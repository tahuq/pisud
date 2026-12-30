# keron examples

Worked examples for keron: each one shows a small input with a not fix problem and the exact report it produces.

## Example 1

```
$ keron sample1.txt
keron: certificate 1: ok (not fix)
```

Exit status: 0.

## Example 2

```
$ keron sample2.txt
keron: certificate 2: fix (not fix)
```

Exit status: 1.

## Example 3

```
$ keron sample3.txt
keron: certificate 3: warn (not fix)
```

Exit status: 1.

