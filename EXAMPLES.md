# wawem examples

Worked examples for wawem: each one shows a small input with a lang guard problem and the exact report it produces.

## Example 1

```
$ wawem sample1.txt
wawem: page 1: ok (lang guard)
```

Exit status: 0.

## Example 2

```
$ wawem sample2.txt
wawem: page 2: ok (lang guard)
```

Exit status: 0.

## Example 3

```
$ wawem sample3.txt
wawem: page 3: warn (lang guard)
```

Exit status: 1.

