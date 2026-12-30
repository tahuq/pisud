# cubed

cubed is a TypeScript utility that inspects version strings for yanked scan issues and returns a precise exit code.

cubed - yanked scan for version strings, in TypeScript


## Getting it

```sh
npm install github:tahuq/pisud
```

Single file, standard library only. Works on Node 20 or newer.

## Sample output

```
cubed [note] version #1: a leading v is common in tags but not part of the semver gra
cubed [repair] version #2: numeric pre-release identifiers compare numerically, others 
cubed [repair] version #3: pre-release versions sort before the release with the same c
cubed [repair] version #4: caret ranges treat 0.x versions differently from 1.x and abo
cubed [repair] version #5: build metadata after + is ignored for precedence
```
