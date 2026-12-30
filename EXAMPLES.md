# fidig examples

Worked examples for fidig: each one shows a small input with a backoff watch problem and the exact report it produces.

## Example 1

```
$ fidig sample1.txt
fidig: expression 1: ok (backoff watch)
```

Exit status: 0.

## Example 2

```
$ fidig sample2.txt
fidig: expression 2: warn (backoff watch)
```

Exit status: 1.

## Example 3

```
$ fidig sample3.txt
fidig: expression 3: ok (backoff watch)
```

Exit status: 0.

