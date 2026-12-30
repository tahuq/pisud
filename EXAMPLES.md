# tutan examples

Worked examples for tutan: each one shows a small input with a healthcheck count problem and the exact report it produces.

## Example 1

```
$ tutan sample1.txt
tutan: instruction 1: warn (healthcheck count)
```

Exit status: 1.

## Example 2

```
$ tutan sample2.txt
tutan: instruction 2: fix (healthcheck count)
```

Exit status: 1.

## Example 3

```
$ tutan sample3.txt
tutan: instruction 3: ok (healthcheck count)
```

Exit status: 0.

