# dulij

dulij: point it at your geographic coordinates, get a list of haversine watch findings, nothing more.

dulij - haversine watch for geographic coordinates, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

The short version: degrees-minutes-seconds strings use several symbol conventions. Also, GeoJSON puts longitude before latitude, the reverse of most maps.

## Running it

```sh
python -m dulij sample.geo
```

From code:

```python
from main import run

code = run(["--write", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Polygons that cross the antimeridian need special handling.
- Distance on a sphere is not Euclidean; haversine is the usual approximation.
- WGS84 and web mercator coordinates look alike but are not interchangeable.
- Ring winding order matters in GeoJSON RFC 7946.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N points |
| `-` | read from stdin |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

Bug reports with a tiny reproducing point get fixed first.

## Notes on geographic coordinates

Degrees-minutes-seconds strings use several symbol conventions. GeoJSON puts longitude before latitude, the reverse of most maps. Polygons that cross the antimeridian need special handling. Distance on a sphere is not Euclidean; haversine is the usual approximation. WGS84 and web mercator coordinates look alike but are not interchangeable. Ring winding order matters in GeoJSON RFC 7946.

## Sample output

```
dulij [repair] point #1: degrees-minutes-seconds strings use several symbol conventio
dulij [note] point #2: GeoJSON puts longitude before latitude, the reverse of most 
dulij [repair] point #3: polygons that cross the antimeridian need special handling
dulij [pass] point #4: distance on a sphere is not Euclidean; haversine is the usua
dulij [pass] point #5: WGS84 and web mercator coordinates look alike but are not in
dulij [pass] point #6: ring winding order matters in GeoJSON RFC 7946
dulij [pass] point #7: degrees-minutes-seconds strings use several symbol conventio
dulij [repair] point #8: GeoJSON puts longitude before latitude, the reverse of most 
dulij [repair] point #9: polygons that cross the antimeridian need special handling
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.
