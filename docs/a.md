# motin

motin は、設定もサードパーティのパッケージもなしに、地理座標の datum watch を行います。

motin - 地理座標のための datum watch(Python 製)


## リンク

- [リリース](https://github.com/tahuq/pisud/releases)と[Wiki](https://github.com/tahuq/pisud/wiki)

## 動機

手短に言うと、GeoJSON の RFC 7946 ではリングの巻き方向が重要です。また、WGS84 と Web メルカトルの座標は似て見えますが、相互に置き換えることはできません。

## 実行方法

```sh
python -m motin sample.geo
```

コードから呼び出す場合:

```python
from main import run

code = run(["--write", "sample.geo"])
raise SystemExit(code)
```

終了コード: 0 は問題なし、1 は指摘あり、2 は入力を読み込めないことを示します。

## 検出できるもの

- 度分秒の文字列には、複数の記号の流儀があります。
- 対蹠子午線をまたぐポリゴンには特別な処理が必要です。
- GeoJSON は経度を緯度より先に書き、多くの地図とは逆です。
- 球面上の距離はユークリッド距離ではなく、通常は haversine で近似します。

## 入手方法

```sh
pip install git+https://github.com/tahuq/pisud
```

単一ファイルで、標準ライブラリだけを使います。Python 3.10 以降で動きます。

## フラグ

| オプション | 効果 |
|---|---|
| `--silent` | 出力を抑え、終了コードで判断する |
| `--fail-fast` | 最初の指摘で停止する |
| `-` | stdin から読み込む |
| `--format ndjson` | 指摘ごとに 1 つの JSON オブジェクト |

## 既知の不足

速度よりも、正しく再現できる結果を優先します。

## 協力のお願い

フィクスチャ付きのパッチは簡単に取り込めます。

## 地理座標に関する注記

GeoJSON の RFC 7946 ではリングの巻き方向が重要です。WGS84 と Web メルカトルの座標は似て見えますが、相互に置き換えることはできません。度分秒の文字列には、複数の記号の流儀があります。対蹠子午線をまたぐポリゴンには特別な処理が必要です。GeoJSON は経度を緯度より先に書き、多くの地図とは逆です。球面上の距離はユークリッド距離ではなく、通常は haversine で近似します。

## 出力例

```
motin [repair] point #1: ring winding order matters in GeoJSON RFC 7946
motin [repair] point #2: WGS84 and web mercator coordinates look alike but are not in
motin [pass] point #3: degrees-minutes-seconds strings use several symbol conventio
motin [pass] point #4: polygons that cross the antimeridian need special handling
```

## テスト

各ルールには tests/ 配下のフィクスチャと期待レポートがあり、ランナーが厳密に差分を取ります。修正したバグには新しいフィクスチャを追加します。

## 選んだ方針

フラグのみで、設定ファイルはありません。指摘は stdout へ、診断は stderr へ出力します。曖昧な点は推測せず、必ず報告します。

## 履歴

- v0.1.0: 最初のタグ付きリリース。

## 対象範囲

motin が扱うのは、地理座標の datum watch だけです。形式の変換や無関係な問題の修正といったそれ以外のことは他のツールに任せ、出力を小さく予測可能に保ちます。

## 状況

このプロジェクトはまだ若いものの、毎日使われています。各リリースは注記とともにリリースページに掲載し、変更履歴ファイルにも同じ内容を載せています。

## サポート

問題を再現できる最小の地点データ、実行した正確なコマンド、期待した出力を添えて Issue を作成してください。失敗する入力が付いた報告を先に修正します。
