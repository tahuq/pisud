# pirer examples

Worked examples for pirer: each one shows a small input with a half even problem and the exact report it produces.

## Example 1

```
$ pirer sample1.txt
pirer: amount 1: warn (half even)
```

Exit status: 1.

## Example 2

```
$ pirer sample2.txt
pirer: amount 2: ok (half even)
```

Exit status: 0.

## Example 3

```
$ pirer sample3.txt
pirer: amount 3: fix (half even)
```

Exit status: 1.

