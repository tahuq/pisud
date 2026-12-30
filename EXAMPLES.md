# hefel examples

Worked examples for hefel: each one shows a small input with a aria audit problem and the exact report it produces.

## Example 1

```
$ hefel sample1.txt
hefel: page 1: warn (aria audit)
```

Exit status: 1.

## Example 2

```
$ hefel sample2.txt
hefel: page 2: ok (aria audit)
```

Exit status: 0.

## Example 3

```
$ hefel sample3.txt
hefel: page 3: fix (aria audit)
```

Exit status: 1.

