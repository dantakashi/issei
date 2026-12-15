# 一斉参加の授業アプリ

生徒が自分の端末から同じ部屋に入り、先生が1つの画面で進める形の授業アプリの一覧（公開用）。
https://dantakashi.github.io/issei/

## アプリを足すとき
1. アプリの参加者用を `<フォルダ>/index.html`、先生用を `<フォルダ>/teacher.html` に置く
2. 画面の写真を `assets/<名前>.jpg` に置く（横1000ピクセルくらい）
3. `apps.js` の `APPS` に1かたまり足す（書き方は `apps.js` の頭）。かたまり（学年など）を足すときは `GROUPS` に1行足す

`index.html`（一覧）・`app.html`（アプリごとのくわしい説明）・`how.html`（使い方）は、`apps.js` を読んで出すだけなので、ふつうは直さない。見た目は `site.css`、共通の部品は `site.js`。

## 使っているもの
- QR コード: qrcode-generator（Kazuhiko Arase・MIT）
- 通信: PeerJS（MIT）／3D: three.js（MIT）
