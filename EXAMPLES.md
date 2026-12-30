# retig examples

Worked examples for retig: each one shows a small input with a arg diff problem and the exact report it produces.

## Example 1

```
$ retig sample1.txt
retig: instruction 1: ok (arg diff)
```

Exit status: 0.

## Example 2

```
$ retig sample2.txt
retig: instruction 2: fix (arg diff)
```

Exit status: 1.

## Example 3

```
$ retig sample3.txt
retig: instruction 3: warn (arg diff)
```

Exit status: 1.

