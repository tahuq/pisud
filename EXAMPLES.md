# raliq examples

Worked examples for raliq: each one shows a small input with a lockfile diff problem and the exact report it produces.

## Example 1

```
$ raliq sample1.txt
raliq: version 1: ok (lockfile diff)
```

Exit status: 0.

## Example 2

```
$ raliq sample2.txt
raliq: version 2: fix (lockfile diff)
```

Exit status: 1.

## Example 3

```
$ raliq sample3.txt
raliq: version 3: fix (lockfile diff)
```

Exit status: 1.

