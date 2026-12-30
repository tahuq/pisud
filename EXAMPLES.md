# nifek examples

Worked examples for nifek: each one shows a small input with a gzip audit problem and the exact report it produces.

## Example 1

```
$ nifek sample1.txt
nifek: request 1: ok (gzip audit)
```

Exit status: 0.

## Example 2

```
$ nifek sample2.txt
nifek: request 2: warn (gzip audit)
```

Exit status: 1.

## Example 3

```
$ nifek sample3.txt
nifek: request 3: fix (gzip audit)
```

Exit status: 1.

