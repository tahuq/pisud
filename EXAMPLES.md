# dopuw examples

Worked examples for dopuw: each one shows a small input with a ulid watch problem and the exact report it produces.

## Example 1

```
$ dopuw sample1.txt
dopuw: identifier 1: warn (ulid watch)
```

Exit status: 1.

## Example 2

```
$ dopuw sample2.txt
dopuw: identifier 2: ok (ulid watch)
```

Exit status: 0.

## Example 3

```
$ dopuw sample3.txt
dopuw: identifier 3: fix (ulid watch)
```

Exit status: 1.

