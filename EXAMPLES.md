# govaf examples

Worked examples for govaf: each one shows a small input with a ordinal lint problem and the exact report it produces.

## Example 1

```
$ govaf sample1.txt
govaf: timestamp 1: ok (ordinal lint)
```

Exit status: 0.

## Example 2

```
$ govaf sample2.txt
govaf: timestamp 2: fix (ordinal lint)
```

Exit status: 1.

## Example 3

```
$ govaf sample3.txt
govaf: timestamp 3: warn (ordinal lint)
```

Exit status: 1.

