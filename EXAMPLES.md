# teseg examples

Worked examples for teseg: each one shows a small input with a dmarc guard problem and the exact report it produces.

## Example 1

```
$ teseg sample1.txt
teseg: record 1: warn (dmarc guard)
```

Exit status: 1.

## Example 2

```
$ teseg sample2.txt
teseg: record 2: ok (dmarc guard)
```

Exit status: 0.

## Example 3

```
$ teseg sample3.txt
teseg: record 3: ok (dmarc guard)
```

Exit status: 0.

