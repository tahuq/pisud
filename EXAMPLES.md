# kitus examples

Worked examples for kitus: each one shows a small input with a copy guard problem and the exact report it produces.

## Example 1

```
$ kitus sample1.txt
kitus: instruction 1: ok (copy guard)
```

Exit status: 0.

## Example 2

```
$ kitus sample2.txt
kitus: instruction 2: warn (copy guard)
```

Exit status: 1.

## Example 3

```
$ kitus sample3.txt
kitus: instruction 3: warn (copy guard)
```

Exit status: 1.

