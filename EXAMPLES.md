# donos examples

Worked examples for donos: each one shows a small input with a bom count problem and the exact report it produces.

## Example 1

```
$ donos sample1.txt
donos: row 1: warn (bom count)
```

Exit status: 1.

## Example 2

```
$ donos sample2.txt
donos: row 2: ok (bom count)
```

Exit status: 0.

## Example 3

```
$ donos sample3.txt
donos: row 3: warn (bom count)
```

Exit status: 1.

