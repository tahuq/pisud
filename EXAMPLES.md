# kediq examples

Worked examples for kediq: each one shows a small input with a nosniff lint problem and the exact report it produces.

## Example 1

```
$ kediq sample1.txt
kediq: type 1: ok (nosniff lint)
```

Exit status: 0.

## Example 2

```
$ kediq sample2.txt
kediq: type 2: fix (nosniff lint)
```

Exit status: 1.

## Example 3

```
$ kediq sample3.txt
kediq: type 3: warn (nosniff lint)
```

Exit status: 1.

