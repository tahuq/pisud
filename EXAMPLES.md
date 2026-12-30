# figoq examples

Worked examples for figoq: each one shows a small input with a key guard problem and the exact report it produces.

## Example 1

```
$ figoq sample1.txt
figoq: document 1: ok (key guard)
```

Exit status: 0.

## Example 2

```
$ figoq sample2.txt
figoq: document 2: warn (key guard)
```

Exit status: 1.

## Example 3

```
$ figoq sample3.txt
figoq: document 3: fix (key guard)
```

Exit status: 1.

