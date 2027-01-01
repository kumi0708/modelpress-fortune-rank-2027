# 2027 運勢順位チェッカー（モデルプレス版・非公式）

生年月日と血液型から、モデルプレスの2027年の公開ランキングにおける順位を調べるWebアプリです。日本テレビの運勢ランキング版とは別プロジェクトです。

**[▶ アプリを開く（GitHub Pages）](https://kumi0708.github.io/modelpress-fortune-rank-2027/)**

[English version](README.en.md)

## 使い方
1. 西暦の生年月日を入力。
2. 血液型を選択。不明の場合は4種類の順位を表示します。
3. 「運勢順位を調べる」を選ぶ。共有ボタンで順位のみコピー・共有できます。

![データ処理の図](docs/data-flow.svg)

## 実際の画面

PC（1360px、入力例）

![PCの実画面](docs/desktop.jpg)

スマートフォン（390px、入力例）

<img src="docs/mobile.jpg" alt="スマートフォンでの実画面" width="390">

## 機能・設計
- 12星座×12干支×4血液型＝576通り、全組み合わせと全順位の重複・欠損を検証。
- HTML/CSS/JavaScriptの静的アプリ。外部API、広告、分析ツール、アカウント登録は不要。
- 入力は端末内で扱い、サーバー送信・保存なし。任意のX共有では順位とアプリURLのみ使用します。
- 星座は一般的な固定日付、干支は暦年（元日切替）。厳密な太陽位置や立春切替を用いる占術とは異なる場合があります。
- スマートフォン・PCで利用しやすいレスポンシブ設計、キーボード操作、低減モーション対応。

## 実装と検証
`data/ranks.json` は数値の3次元配列です。 `rank.mjs` で生年月日を星座・干支のインデックスに変換し、血液型と組み合わせて該当順位を検索します。全576順位の一意性・閏年・日付境界・上位および最下位の例をテストします。1785件のアサーションに合格。公開ページの320・390・1360px幅で、順位表示・血液型不明・日付・横方向オーバーフロー等30件のブラウザ検証に合格しました。 [公開ブラウザテスト](https://kumi0708.github.io/modelpress-fortune-rank-2027/tests/ui-smoke.html)

```sh
python3 -m http.server 8000
# http://localhost:8000
node tests/rank-test.mjs
```

公開記事HTMLの手元のコピーから数値データを再検証する場合: `python3 tools/convert.py source.html`。元記事のHTMLはリポジトリに同梱しません。

## 出典と免責
- [モデルプレスの2027年ランキング公式記事](https://mdpr.jp/column/detail/4902668)（2027/1/1 00:00 JST公開、同日確認）
- [モデルプレス公式X投稿](https://x.com/modelpress/status/2138651414897332633)
- UIの自主的なデザイン参考：[anime-design-skills](https://github.com/TakuroFukamizu/anime-design-skills)

非公式の検索補助ツールです。モデルプレス、Netnative Inc.の提供・公認・提携ではありません。元記事本文、写真、ロゴは同梱せず、順位情報の帰属は発表元です。占いは娯楽であり、科学的予測ではありません。
