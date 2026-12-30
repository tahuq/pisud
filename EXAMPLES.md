# pohip examples

Worked examples for pohip: each one shows a small input with a workdir lint problem and the exact report it produces.

## Example 1

```
$ pohip sample1.txt
pohip: instruction 1: warn (workdir lint)
```

Exit status: 1.

## Example 2

```
$ pohip sample2.txt
pohip: instruction 2: fix (workdir lint)
```

Exit status: 1.

## Example 3

```
$ pohip sample3.txt
pohip: instruction 3: ok (workdir lint)
```

Exit status: 0.

