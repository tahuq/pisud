# coruq examples

Worked examples for coruq: each one shows a small input with a cname audit problem and the exact report it produces.

## Example 1

```
$ coruq sample1.txt
coruq: record 1: ok (cname audit)
```

Exit status: 0.

## Example 2

```
$ coruq sample2.txt
coruq: record 2: warn (cname audit)
```

Exit status: 1.

## Example 3

```
$ coruq sample3.txt
coruq: record 3: warn (cname audit)
```

Exit status: 1.

