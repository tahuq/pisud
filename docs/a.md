# laxaj

I wrote laxaj after the third time geohash diff in geographic coordinates broke a release; it is one Python file.

laxaj - geohash diff for geographic coordinates, in Python


## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m laxaj sample.geo
```

From code:

```python
from main import run

code = run(["--write", "sample.geo"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Sample output

```
laxaj [pass] point #1: polygons that cross the antimeridian need special handling
laxaj [note] point #2: distance on a sphere is not Euclidean; haversine is the usua
laxaj [pass] point #3: WGS84 and web mercator coordinates look alike but are not in
laxaj [repair] point #4: degrees-minutes-seconds strings use several symbol conventio
laxaj [note] point #5: ring winding order matters in GeoJSON RFC 7946
laxaj [pass] point #6: GeoJSON puts longitude before latitude, the reverse of most 
laxaj [note] point #7: polygons that cross the antimeridian need special handling
laxaj [repair] point #8: distance on a sphere is not Euclidean; haversine is the usua
laxaj [repair] point #9: WGS84 and web mercator coordinates look alike but are not in
```

## Choices made

Flags only, no config file. Output is ordered and reproducible. Ambiguity is reported, never guessed.
