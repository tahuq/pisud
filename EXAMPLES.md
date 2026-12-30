# nifuh examples

Worked examples for nifuh: each one shows a small input with a noscript audit problem and the exact report it produces.

## Example 1

```
$ nifuh sample1.txt
nifuh: page 1: ok (noscript audit)
```

Exit status: 0.

## Example 2

```
$ nifuh sample2.txt
nifuh: page 2: fix (noscript audit)
```

Exit status: 1.

## Example 3

```
$ nifuh sample3.txt
nifuh: page 3: ok (noscript audit)
```

Exit status: 0.

