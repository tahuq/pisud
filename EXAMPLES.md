# lurar examples

Worked examples for lurar: each one shows a small input with a entrypoint trace problem and the exact report it produces.

## Example 1

```
$ lurar sample1.txt
lurar: instruction 1: ok (entrypoint trace)
```

Exit status: 0.

## Example 2

```
$ lurar sample2.txt
lurar: instruction 2: fix (entrypoint trace)
```

Exit status: 1.

## Example 3

```
$ lurar sample3.txt
lurar: instruction 3: warn (entrypoint trace)
```

Exit status: 1.

