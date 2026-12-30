# pelez examples

Worked examples for pelez: each one shows a small input with a byte lint problem and the exact report it produces.

## Example 1

```
$ pelez sample1.txt
pelez: quantity 1: warn (byte lint)
```

Exit status: 1.

## Example 2

```
$ pelez sample2.txt
pelez: quantity 2: fix (byte lint)
```

Exit status: 1.

## Example 3

```
$ pelez sample3.txt
pelez: quantity 3: ok (byte lint)
```

Exit status: 0.

