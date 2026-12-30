# torow

torow は、チェックサムとダイジェストの etag map を扱う小さな TypeScript ツールです。入力を読み込み、見つかった内容を報告して、明確なステータスコードで終了します。

torow: etag map 用の小型ハッシュユーティリティ(typescript)


## リンク

- [Releases ページ](https://github.com/tahuq/pisud/releases)、[wiki ページ](https://github.com/tahuq/pisud/wiki)

## 導入

```sh
npm install github:tahuq/pisud
```

ランタイム依存はゼロです。Node 20 以上で動作テストをしています。

## 使い方

```sh
npx torow input.hash
```

コードから利用する場合:

```ts
import { run } from "./index";

const status = run(["--strict", "data.hash"]);
console.log(status);
```

全ダイジェストが合格なら終了ステータスは 0、気になる点があれば 1、入力が壊れていれば 2 です。

## オプション

| フラグ | 動作 |
|---|---|
| `--fix` | 入力の隣に、修正したコピーを出力します |
| `--quiet` | 何も印字せず、終了コードのみを設定します |
| `--report json` | 指摘事項を一行ごとの JSON オブジェクトで出力します |
| `--max N` | ダイジェスト N 件で処理を止めます |

## 開発の動機

不具合の大部分は、二つの細かい事情から来ています。一つは、切り詰めたダイジェストが UI でよく使われる一方、強度は落ちるという点です。もう一つは、同じファイルでも Windows のテキストモードでハッシュを取ると、値が変わりうるという点です。

## 対応済みのエッジケース

- 改行コードが変換されると、テキストファイルのハッシュは別の値になります。
- 16 進ダイジェストは、同じ値でも大文字と小文字の両方の表記がありえます。
- SRI 文字列は先頭にアルゴリズム名を付けますが、素のダイジェストにはそれがありません。

## FAQ

**チェックサムやダイジェストは書き換えられますか?**
`--fix` を指定しない限り変更しません。指定した場合も新規ファイルに書き、入力をその場で直すことはありません。

**出力は毎回同じになりますか?**
はい。指摘を並べ替えているため、同一の入力を二回処理すれば同一の出力が得られます。


## コントリビュート

挙動がおかしくなる入力を、そのまま正確に添えてください。エッジケースへの対応こそが、このツールの存在意義です。

## 背景

UI では短く切ったダイジェストがよく表示されますが、その分だけ衝突に弱くなります。Windows でテキストモードを使うと、同一ファイルのハッシュが食い違うことがあります。テキストファイルは、行末の変換だけでハッシュが変化します。16 進表記の大小文字は、値の違いを意味しません。アルゴリズム名の接頭辞は SRI 形式にはあり、生のダイジェストには付きません。Base64 と base64url の違いは、二つの文字とパディングにあります。

## レポート出力の例

```
torow: digest 1: ok - truncated digests are common in UIs but weaker
torow: digest 2: fix - the same file hashed in text mode on Windows can differ
torow: digest 3: fix - line-ending conversion changes the hash of a text file
torow: digest 4: fix - hex digests may be upper or lower case for the same value
torow: digest 5: fix - SRI strings prefix the algorithm name, which plain digests l
torow: digest 6: ok - base64 and base64url encodings differ in two characters and 
```

## テスト

テストスイートが各エッジケースを index.ts の入口に流し、生成されたレポートを保存済みの期待結果と一バイトずつ照合します。バグ修正には、対応するフィクスチャと期待レポートの追加を伴わせてください。

## 設計上の方針

既定値は厳しめで、フラグによって緩和できます。出力の安定のために指摘はソートされます。設定ファイルは用意せず、フラグだけで操作します。

## 変更履歴

- 0.1.0: 最初の版をリリース。

## 対象範囲

torow の担当は、チェックサムとダイジェストに対する etag map に限られます。フォーマット変換や別種の問題の修正などは他のツールの仕事とし、出力を小さく予測可能に保ちます。

## torow の実行ガイド

この実行ガイドは、torow をチェックサムやダイジェストに使う手順の説明です。一度きりの etag map 確認にも、CI ジョブの工程にも利用できます。

スクリプトから呼び出す例を示します。

終了コードは、ダイジェストがすべて通れば 0、要確認の項目があれば 1、不正な入力の場合は 2 になります。

## 指定可能なオプション

| 指定 | 内容 |
| --- | --- |
| `--fix` | 元の入力の横に、訂正版の複製を保存します |
| `--quiet` | 表示は一切行わず、終了コードで結果を返します |
| `--report json` | 検出した内容を、一行につき一件の JSON にします |
| `--max N` | N 件のダイジェストを調べた時点で終了します |
