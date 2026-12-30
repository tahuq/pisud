# pexes

pexes is a Python utility that inspects geographic coordinates for polygon score issues and returns a precise exit code.

pexes - polygon score for geographic coordinates, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

Background. Degrees-minutes-seconds strings use several symbol conventions. On top of that, WGS84 and web mercator coordinates look alike but are not interchangeable.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m pexes sample.geo
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N points |
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |

## What it catches

- Ring winding order matters in GeoJSON RFC 7946.
- Polygons that cross the antimeridian need special handling.
- GeoJSON puts longitude before latitude, the reverse of most maps.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Known gaps

Malformed points are flagged, not repaired.

## Helping out

Bug reports with a tiny reproducing point get fixed first.

## Notes on geographic coordinates

Degrees-minutes-seconds strings use several symbol conventions. WGS84 and web mercator coordinates look alike but are not interchangeable. Ring winding order matters in GeoJSON RFC 7946. Polygons that cross the antimeridian need special handling. GeoJSON puts longitude before latitude, the reverse of most maps. Distance on a sphere is not Euclidean; haversine is the usual approximation.

## Sample output

```
pexes [note] point #1: degrees-minutes-seconds strings use several symbol conventio
pexes [repair] point #2: WGS84 and web mercator coordinates look alike but are not in
pexes [note] point #3: ring winding order matters in GeoJSON RFC 7946
pexes [pass] point #4: polygons that cross the antimeridian need special handling
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

pexes only handles polygon score for geographic coordinates. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
