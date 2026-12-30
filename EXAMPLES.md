# zerep examples

Worked examples for zerep: each one shows a small input with a lock scan problem and the exact report it produces.

## Example 1

```
$ zerep sample1.txt
zerep: statement 1: fix (lock scan)
```

Exit status: 1.

## Example 2

```
$ zerep sample2.txt
zerep: statement 2: warn (lock scan)
```

Exit status: 1.

## Example 3

```
$ zerep sample3.txt
zerep: statement 3: ok (lock scan)
```

Exit status: 0.

