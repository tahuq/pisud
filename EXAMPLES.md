# muzes examples

Worked examples for muzes: each one shows a small input with a noscript lint problem and the exact report it produces.

## Example 1

```
$ muzes sample1.txt
muzes: page 1: warn (noscript lint)
```

Exit status: 1.

## Example 2

```
$ muzes sample2.txt
muzes: page 2: ok (noscript lint)
```

Exit status: 0.

## Example 3

```
$ muzes sample3.txt
muzes: page 3: fix (noscript lint)
```

Exit status: 1.

