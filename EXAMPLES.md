# xikoj examples

Worked examples for xikoj: each one shows a small input with a dup sort problem and the exact report it produces.

## Example 1

```
$ xikoj sample1.txt
xikoj: variable 1: ok (dup sort)
```

Exit status: 0.

## Example 2

```
$ xikoj sample2.txt
xikoj: variable 2: warn (dup sort)
```

Exit status: 1.

## Example 3

```
$ xikoj sample3.txt
xikoj: variable 3: fix (dup sort)
```

Exit status: 1.

