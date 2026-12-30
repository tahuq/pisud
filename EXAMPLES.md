# temak examples

Worked examples for temak: each one shows a small input with a chunk lint problem and the exact report it produces.

## Example 1

```
$ temak sample1.txt
temak: digest 1: warn (chunk lint)
```

Exit status: 1.

## Example 2

```
$ temak sample2.txt
temak: digest 2: warn (chunk lint)
```

Exit status: 1.

## Example 3

```
$ temak sample3.txt
temak: digest 3: fix (chunk lint)
```

Exit status: 1.

