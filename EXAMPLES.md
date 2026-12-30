# motin examples

Worked examples for motin: each one shows a small input with a datum watch problem and the exact report it produces.

## Example 1

```
$ motin sample1.txt
motin: point 1: fix (datum watch)
```

Exit status: 1.

## Example 2

```
$ motin sample2.txt
motin: point 2: warn (datum watch)
```

Exit status: 1.

## Example 3

```
$ motin sample3.txt
motin: point 3: ok (datum watch)
```

Exit status: 0.

