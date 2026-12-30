# nujah examples

Worked examples for nujah: each one shows a small input with a hsts diff problem and the exact report it produces.

## Example 1

```
$ nujah sample1.txt
nujah: request 1: warn (hsts diff)
```

Exit status: 1.

## Example 2

```
$ nujah sample2.txt
nujah: request 2: ok (hsts diff)
```

Exit status: 0.

## Example 3

```
$ nujah sample3.txt
nujah: request 3: fix (hsts diff)
```

Exit status: 1.

