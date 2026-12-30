# jefez examples

Worked examples for jefez: each one shows a small input with a self lint problem and the exact report it produces.

## Example 1

```
$ jefez sample1.txt
jefez: certificate 1: ok (self lint)
```

Exit status: 0.

## Example 2

```
$ jefez sample2.txt
jefez: certificate 2: fix (self lint)
```

Exit status: 1.

## Example 3

```
$ jefez sample3.txt
jefez: certificate 3: fix (self lint)
```

Exit status: 1.

