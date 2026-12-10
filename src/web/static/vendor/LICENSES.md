# vendor ライブラリのライセンス

WebUI が CDN から読んでいたものをリポジトリ内に置いている（初回表示の高速化のため）。

| 名前 | バージョン | ライセンス | 取得元 |
|---|---|---|---|
| React (react.development.js) | 18.3.1 | MIT | https://unpkg.com/react@18.3.1/umd/react.development.js |
| ReactDOM (react-dom.development.js) | 18.3.1 | MIT | https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js |
| Babel standalone (babel.min.js) ※ビルド時のみ使用（`node scripts/build_frontend.js` が読む。ブラウザには配らない） | 7.29.0 | MIT | https://unpkg.com/@babel/standalone@7.29.0/babel.min.js |
| Noto Sans JP (fonts/noto-sans-jp/*.woff2, fonts/noto-sans-jp.css) | Google Fonts v57 | SIL Open Font License 1.1 | https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap （woff2 は fonts.gstatic.com/s/notosansjp/v57/） |

- フォントは可変フォントの unicode-range 分割 124 ファイルを 400・500・700 の 3 ウェイトで共有している。
- CSS は font-family・weight・unicode-range・font-display を元のまま、url() だけローカルの相対パスに書き換えている。
