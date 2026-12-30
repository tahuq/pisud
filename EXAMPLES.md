# vanum examples

Worked examples for vanum: each one shows a small input with a gamut lint problem and the exact report it produces.

## Example 1

```
$ vanum sample1.txt
vanum: color 1: ok (gamut lint)
```

Exit status: 0.

## Example 2

```
$ vanum sample2.txt
vanum: color 2: ok (gamut lint)
```

Exit status: 0.

## Example 3

```
$ vanum sample3.txt
vanum: color 3: warn (gamut lint)
```

Exit status: 1.

