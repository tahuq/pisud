# cunuj

このリポジトリで公開している cunuj は、依存パッケージ不要の Python 製ヘルパーで、SQL 文の view stats を予測可能な形で扱えるようにします。

cunuj: view stats 向けの小さな SQL ユーティリティ(Python)


## 関連リンク

- [Releases](https://github.com/tahuq/pisud/releases) および [wiki](https://github.com/tahuq/pisud/wiki)

## 作成した理由

この分野のバグの大半は、二つの細かな点が原因です。第一に、識別子の引用符は SQL の方言ごとに異なります(二重引用符、バッククォート、角括弧)。第二に、キーワードは大文字と小文字を区別しませんが、識別子は区別する場合があります。

## インストール方法

```sh
pip install git+https://github.com/tahuq/pisud
```

実行に必要な依存関係はなく、Python 3.10 以降で動作を確認しています。

## 使用方法

```sh
python -m cunuj input.sql
```

コードの中から使う場合:

```python
from main import run

status = run(["--strict", "data.sql"])
print(status)
```

すべての文が合格すれば終了ステータスは 0、確認を要するものがあれば 1、入力が不正なら 2 になります。

## オプション

| フラグ | 動作 |
|---|---|
| `--quiet` | 一切表示せず、終了コードの設定だけを行います |
| `--stdin` | ファイルではなく標準入力から読み取ります |
| `--strict` | すべての問題を集めずに、最初の問題の時点で失敗とします |
| `--max N` | N 個の文を処理したら停止します |

## 扱えるエッジケース

- 末尾のセミコロンは、省略できるクライアントもあれば必須のクライアントもあります。
- NULL との比較には = ではなく IS NULL を使う必要があります。
- コメントがあると、単純な分割処理では文の一部が隠れてしまうことがあります。
- 文字列リテラルの中にはセミコロンが含まれる可能性があります。

## FAQ

**より大規模なライブラリを使わないのはなぜですか?**
すでに依存しているライブラリがあるなら、そちらを使うのがよいでしょう。本ツールは、一つのファイルで監査が済むほうが都合のよいスクリプトや CI ジョブを想定しています。

**私の SQL 文を書き換えますか?**
書き換えるのは `--fix` を指定したときだけで、その場合も新しいファイルに出力します。入力ファイルがその場で変更されることはありません。

**CI に組み込めますか?**
はい、組み込めます。終了コードが仕様上の約束であり、`--report json` で機械可読な詳細を取得できます。


## 制限事項

ロケール固有の書式は検出しますが、変換は行いません。

## 貢献のしかた

失敗を再現できる最小限の入力が付いた Issue が、最も有益な報告です。

## 背景

引用符による識別子の囲み方は方言で違い、二重引用符、バッククォート、角括弧などがあります。キーワードの大文字小文字は無視されますが、識別子については無視されるとは限りません。文末のセミコロンを任意とするクライアントと、必須とするクライアントがあります。NULL かどうかの判定は = ではなく IS NULL で行います。単純な分割プログラムは、コメントによって文の一部を見落とすことがあります。また、セミコロンは文字列リテラル内にも現れます。

## 出力されるレポートの例

```
cunuj: statement 1: warn - identifier quoting differs between dialects (double quotes, 
cunuj: statement 2: ok - keywords are case-insensitive but identifiers may not be
cunuj: statement 3: fix - a trailing semicolon is optional in some clients and require
cunuj: statement 4: warn - NULL comparisons need IS NULL, not =
cunuj: statement 5: ok - comments can hide parts of a statement from naive splitters
cunuj: statement 6: fix - string literals may contain semicolons
```

## テストについて

テストでは、上に並べたエッジケースを一つずつ main.py のエントリポイントに渡し、レポートが保存してある期待値とバイト単位で一致するかを調べます。バグを修正したら、そのたびにフィクスチャと期待レポートを足してください。

## 設計上の選択

出力が安定するように、指摘は並べ替えています。エラーの出力先は stderr、指摘の出力先は stdout です。設定ファイルは存在せず、指定はフラグだけで行います。

## 更新履歴

- 0.1.0: 最初の公開版。

## cunuj の利用ガイド

この利用ガイドは、cunuj を SQL 文に適用する手順を、その場限りの view stats チェックから CI ジョブへの組み込みまで説明するものです。

Python のコードから呼ぶ例は次のとおりです。

戻り値の終了ステータスは、全部の文が通れば 0、注意すべき点があれば 1、不正な入力に対しては 2 です。

## 指定できるオプション

| 指定 | 内容 |
| --- | --- |
| `--quiet` | 画面出力を止めて、終了コードのみで結果を示します |
| `--stdin` | 入力元をファイルではなく標準入力にします |
| `--strict` | 問題を全部集めることはせず、一件目で処理を打ち切ります |
| `--max N` | 処理する文の数が N に達した時点で終了します |
