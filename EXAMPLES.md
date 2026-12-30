# vudol examples

Worked examples for vudol: each one shows a small input with a bom scan problem and the exact report it produces.

## Example 1

```
$ vudol sample1.txt
vudol: row 1: ok (bom scan)
```

Exit status: 0.

## Example 2

```
$ vudol sample2.txt
vudol: row 2: ok (bom scan)
```

Exit status: 0.

## Example 3

```
$ vudol sample3.txt
vudol: row 3: warn (bom scan)
```

Exit status: 1.

