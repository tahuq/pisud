# wupoq examples

Worked examples for wupoq: each one shows a small input with a multiline diff problem and the exact report it produces.

## Example 1

```
$ wupoq sample1.txt
wupoq: variable 1: fix (multiline diff)
```

Exit status: 1.

## Example 2

```
$ wupoq sample2.txt
wupoq: variable 2: ok (multiline diff)
```

Exit status: 0.

## Example 3

```
$ wupoq sample3.txt
wupoq: variable 3: warn (multiline diff)
```

Exit status: 1.

