# vevib

vevib の出発点は、ネットワーク識別子の host fix を行うために、私がいくつものプロジェクトへ繰り返しコピーしていたスクリプトです。

vevib: host fix 用のコンパクトな net ユーティリティ(python)


## リンク

- [リリース情報](https://github.com/tahuq/pisud/releases)と[ウィキ](https://github.com/tahuq/pisud/wiki)

## なぜ作ったか

バグの多くは二つの細かな点から発生します。一点目は、4 バイトの AS 番号が、通常の整数と asdot 表記の両方で書けることです。二点目は、ホスト部のビットが立った CIDR ブロックに対して、受理するツールと拒否するツールがあることです。

## 使い方

```sh
python -m vevib input.net
```

コード内で利用する場合:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

終了ステータスは、全レコード合格で 0、注意事項があれば 1、入力不正なら 2 となります。

## 扱うエッジケース

- IPv6 アドレスは、一つの値を複数の有効な文字列で表せます。
- ドット区切り IPv4 における先頭ゼロは、ライブラリによっては 8 進数を意味します。
- %eth0 などのゾーン識別子は、リンクローカル IPv6 表記に含まれる要素です。

## インストール

```sh
pip install git+https://github.com/tahuq/pisud
```

実行時依存はありません。Python 3.10 以降で検証しています。

## オプション

| フラグ | 動作 |
|---|---|
| `--report json` | 指摘を JSON オブジェクトにして一行ずつ出力します |
| `--stdin` | ファイルではなく標準入力を読み込み元にします |
| `--max N` | N 件のレコードを処理した時点で停止します |
| `--strict` | 問題をまとめて収集せず、最初の問題で失敗します |
| `--quiet` | 何も表示しないで、終了コードだけを設定します |

## 制限事項

意地の悪い入力に対しては、速さよりも予測どおりに動くことを優先します。

## コントリビュート

再現に必要な最小の失敗入力を含む Issue が、いちばん役立ちます。

## 背景

AS 番号が 4 バイトの場合、整数のまま書く流儀と asdot で書く流儀があります。CIDR ブロックのホスト部にビットが残っていると、ツールによって判定が割れます。IPv6 では、表記が違っても同じアドレスを指すことがあります。IPv4 の各区切りの頭に付いたゼロを、8 進数と読むライブラリが存在します。リンクローカル IPv6 の文字列には、%eth0 のようなゾーン指定が入ることがあります。プライベート範囲と予約範囲の一覧は、少しずつ更新されます(RFC 6890 とその後継)。

## レポートの例

```
vevib: record 1: warn - 4-byte ASNs can be written as plain integers or in asdot not
vevib: record 2: warn - CIDR blocks with host bits set are accepted by some tools an
vevib: record 3: fix - IPv6 addresses have several valid textual forms for the same
vevib: record 4: fix - leading zeros in dotted IPv4 are octal to some libraries
vevib: record 5: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
vevib: record 6: ok - private and reserved ranges change slowly but do change (RFC
```

## テスト

テストスイートは、列挙したエッジケースを main.py のエントリポイント経由で実行し、レポートが保存済みの期待値と一バイトも違わないことを確認します。修正したバグごとに、フィクスチャと期待レポートを加えてください。

## 設計方針

エラーは stderr、指摘は stdout という分担です。パーサーは勝手な推測を黙って行わず、曖昧であることを報告します。設定はフラグのみで、設定ファイルはありません。

## 変更履歴

- 0.1.0: 初回公開。

## 対象範囲

vevib はネットワーク識別子の host fix だけを担当します。形式変換や関係のない不具合の修正など、それ以外の作業は別のツールに委ねることで、出力を小さく読みやすいまま保ちます。

## vevib の使用ガイド

このガイドは、ネットワーク識別子を対象に vevib を動かす方法を紹介します。一回限りの host fix 確認から、CI ジョブへの組み込みまでが範囲です。

Python のプログラムから呼ぶには、次のように書きます。

返される終了コードは、すべてのレコードが通過で 0、対処すべきものがあると 1、入力が不適切だと 2 です。

## 指定できるオプション一覧

| 指定 | 内容 |
| --- | --- |
| `--report json` | 検出事項を、一行一件の JSON として書き出します |
| `--stdin` | ファイルの代わりに、標準入力からデータを受け取ります |
| `--max N` | レコードを N 件調べたら終了します |
| `--strict` | 全件を集めることなく、一件目の問題で打ち切ります |
| `--quiet` | 出力を抑止し、結果は終了コードのみで示します |
