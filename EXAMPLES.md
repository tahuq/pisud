# wuhud examples

Worked examples for wuhud: each one shows a small input with a sig diff problem and the exact report it produces.

## Example 1

```
$ wuhud sample1.txt
wuhud: certificate 1: ok (sig diff)
```

Exit status: 0.

## Example 2

```
$ wuhud sample2.txt
wuhud: certificate 2: warn (sig diff)
```

Exit status: 1.

## Example 3

```
$ wuhud sample3.txt
wuhud: certificate 3: fix (sig diff)
```

Exit status: 1.

