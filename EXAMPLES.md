# ludis examples

Worked examples for ludis: each one shows a small input with a workdir audit problem and the exact report it produces.

## Example 1

```
$ ludis sample1.txt
ludis: instruction 1: fix (workdir audit)
```

Exit status: 1.

## Example 2

```
$ ludis sample2.txt
ludis: instruction 2: warn (workdir audit)
```

Exit status: 1.

## Example 3

```
$ ludis sample3.txt
ludis: instruction 3: fix (workdir audit)
```

Exit status: 1.

