# kabuc

kabuc はネットワーク識別子を調べて ptr watch に関する問題を見つけ、CI で差分比較できる簡潔で安定したレポートを表示します。

kabuc: ptr watch 用の小型ネットワークツール(python)


## リンク

- [リリースページ](https://github.com/tahuq/pisud/releases)と[Wiki ページ](https://github.com/tahuq/pisud/wiki)

## 作られた背景

ここで起きるバグの多くは、二つの細部に由来します。一つ目は、ホスト部のビットが立った CIDR ブロックを、あるツールは受け付け、別のツールは拒否することです。二つ目は、%eth0 のようなゾーン識別子が、リンクローカル IPv6 の文字列の一部であることです。

## 使い方

```sh
python -m kabuc input.net
```

コードから使う場合はこちらです:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

全レコードが合格すると終了ステータスは 0、対応が必要なものがあると 1、入力が不正だと 2 です。

## 対応するエッジケース

- 一つの IPv6 アドレス値には、有効な文字列表記がいくつもあります。
- プライベート範囲と予約範囲は、緩やかながら変更されていきます(RFC 6890 およびその後継)。
- ドット区切り IPv4 の先頭のゼロを、8 進数の指定とみなすライブラリがあります。

## インストール

```sh
pip install git+https://github.com/tahuq/pisud
```

ランタイムの依存パッケージは不要です。Python 3.10 以上でテストされています。

## オプション

| フラグ | 動作 |
|---|---|
| `--strict` | 問題を全部集めるのではなく、最初の一件で失敗します |
| `--report json` | 指摘を一行一つの JSON オブジェクトの形で出力します |
| `--fix` | 入力ファイルの隣に修正版のコピーを書き出します |
| `--stdin` | ファイルの代わりに標準入力を読みます |
| `--quiet` | 出力はせず、終了コードだけを返します |

## 制限

病的な入力については、処理速度より挙動の予測しやすさを重視します。

## コントリビュート

失敗する最小限の入力を添えた Issue が、もっとも助かる報告の形です。

## 背景知識

ホスト部に 1 のビットを含む CIDR ブロックは、ツールごとに受け入れられたり弾かれたりします。リンクローカル IPv6 の表記には、%eth0 などのゾーン識別子が含まれます。IPv6 には、同じアドレスを表す正しい書式が複数存在します。予約済みやプライベート用の範囲は、頻繁ではないものの改定があります(RFC 6890 と後続の RFC)。IPv4 のドット表記で先頭に置いたゼロは、ライブラリによって 8 進数扱いになります。4 バイト AS 番号は、単純な整数か asdot 形式のいずれかで表せます。

## レポートのサンプル

```
kabuc: record 1: warn - CIDR blocks with host bits set are accepted by some tools an
kabuc: record 2: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
kabuc: record 3: fix - IPv6 addresses have several valid textual forms for the same
kabuc: record 4: warn - private and reserved ranges change slowly but do change (RFC
kabuc: record 5: fix - leading zeros in dotted IPv4 are octal to some libraries
kabuc: record 6: warn - 4-byte ASNs can be written as plain integers or in asdot not
kabuc: record 7: fix - CIDR blocks with host bits set are accepted by some tools an
kabuc: record 8: fix - zone identifiers such as %eth0 are part of link-local IPv6 t
```

## テスト

上に示した各エッジケースをテストスイートが main.py のエントリポイントから流し込み、レポートを保存してある期待結果とバイト単位で突き合わせます。バグ修正のたびに、フィクスチャと期待レポートを一組追加してください。

## 設計上の判断

設定ファイルは使わず、フラグのみで制御します。初期状態は厳格で、フラグを指定すると緩くなります。エラーは stderr へ、指摘は stdout へ送ります。

## 変更履歴

- 0.1.0: 最初のリリースです。

## kabuc の利用方法

本ガイドでは、kabuc をネットワーク識別子に対して動かす手順を扱います。単発の ptr watch チェックにも、CI ジョブの一段階にも使えます。

プログラム内から実行する例:

終了ステータス 0 は全レコード合格、1 は注意すべき点あり、2 は入力不正を意味します。

## 利用可能なオプション

| 指定 | 内容 |
| --- | --- |
| `--strict` | 全件の収集をやめ、最初の問題が出た時点で失敗にします |
| `--report json` | 検出内容を JSON オブジェクトとして一行ずつ表示します |
| `--fix` | 直した内容の複製を、元の入力と同じ場所に作ります |
| `--stdin` | 入力をファイルからではなく標準入力から受け取ります |
| `--quiet` | 表示を抑え、終了コードの設定のみ行います |
