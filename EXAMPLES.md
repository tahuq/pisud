# torig examples

Worked examples for torig: each one shows a small input with a ini audit problem and the exact report it produces.

## Example 1

```
$ torig sample1.txt
torig: variable 1: fix (ini audit)
```

Exit status: 1.

## Example 2

```
$ torig sample2.txt
torig: variable 2: ok (ini audit)
```

Exit status: 0.

## Example 3

```
$ torig sample3.txt
torig: variable 3: warn (ini audit)
```

Exit status: 1.

