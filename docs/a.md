# xozed

このリポジトリが提供する xozed は、依存パッケージのない TypeScript 製ヘルパーで、JSON 文書に対する size fix を予測しやすくします。

xozed: size fix 向けの小型 json ユーティリティ(typescript)


## リンク

- [リリース](https://github.com/tahuq/pisud/releases)と [wiki](https://github.com/tahuq/pisud/wiki) があります

## 作成の背景

この問題は、ほとんどのプロジェクトでは端のほうでしか現れないため、誤りやすくなっています。2^53 を超える整数は、IEEE-754 の倍精度として解析すると精度が落ちます。また、入れ子の深い配列は、再帰型パーサーのスタックを使い果たすことがあります。

## 使い方

```sh
npx xozed input.json
```

コードから使うには:

```ts
import { run } from "./index";

const status = run(["--fix", "data.json"]);
console.log(status);
```

すべての文書が合格すれば終了ステータス 0、注意が必要なら 1、入力が不正なら 2 を返します。

## 対応しているエッジケース

- RFC 8259 ではオブジェクトのキー重複は合法ですが、多くのパーサーは最後の一つしか残しません。
- JavaScript は NaN や Infinity を表示できますが、これらは正しい JSON ではありません。
- 最初の波括弧の前に UTF-8 のバイトオーダーマークがあると、厳格なパーサーの多くは失敗します。
- キーの順序には意味がないので、正規化した出力には明示的なソートが必要です。

## インストール

```sh
npm install github:tahuq/pisud
```

ランタイム依存はありません。Node 20 以降でテストしています。

## オプション

| フラグ | 動作 |
|---|---|
| `--fix` | 修正済みの複製を入力のそばに書き出します |
| `--report json` | 指摘を一行に一つの JSON オブジェクトで出力します |
| `--strict` | すべて収集する代わりに、最初の問題で失敗します |
| `--stdin` | ファイルではなく標準入力から読み込みます |
| `--quiet` | 何も出力せず、終了コードの設定だけをします |

## 制限

ロケールに固有の形式は、検出のみで変換はしません。

## コントリビュート

失敗する最小の入力が添付された Issue が、最も参考になる報告です。

## 背景

IEEE-754 倍精度で読むと、2^53 より大きい整数は正確さを失います。深くネストした配列は、再帰で実装されたパーサーのスタックあふれを招きます。同じキーを二度持つオブジェクトは RFC 8259 上は認められますが、大半の実装は後の値を採用します。JSON の仕様には NaN も Infinity もありません。先頭の BOM が原因で、厳密なパーサーが読み込みを拒むことがあります。キーの並びは意味を持たないため、比較可能な出力を作るには並べ替えが欠かせません。

## レポート例

```
xozed: document 1: warn - integers above 2^53 lose precision when parsed as IEEE-754 d
xozed: document 2: fix - deeply nested arrays can exhaust a recursive parser's stack
xozed: document 3: fix - duplicate object keys are legal per RFC 8259 but most parser
xozed: document 4: warn - NaN and Infinity are not valid JSON even though JavaScript c
```

## テスト

テストスイートは、上の各エッジケースを index.ts のエントリポイントに通して、レポートを保管してある期待値とバイト単位で照合します。バグを修正する際は、フィクスチャと期待レポートも追加してください。

## 設計の選択

指摘はソートするので、出力は安定します。エラーは stderr、指摘は stdout に分けて出します。設定ファイルはなく、フラグだけがあります。

## 変更履歴

- 0.1.0: 最初のリリース。

## 対象範囲

xozed は JSON 文書の size fix のみを扱います。形式の変換や無関係な問題の修正など、それ以外のことは他のツールに任せて、出力を小さく予測可能にしています。

## xozed の使い方

この利用ガイドは、JSON 文書に xozed を実行する手順を、単発の size fix 確認から CI ジョブのステップまで示します。

コード経由で実行する場合の例:

終了コードは、全文書の合格が 0、確認すべき点ありが 1、入力の不備が 2 です。

## 選べるオプション

| 指定 | 内容 |
| --- | --- |
| `--fix` | 入力の横に、訂正を反映した新しいコピーを置きます |
| `--report json` | 検出結果を JSON オブジェクトとして一行ずつ書き出します |
| `--strict` | 問題の総ざらいはせず、初めの一件で打ち切ります |
| `--stdin` | 標準入力をデータの読み取り元にします |
| `--quiet` | 表示を止め、終了コードで結果を知らせます |
