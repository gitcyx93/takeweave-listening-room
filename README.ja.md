# Takeweave 試聴室

[简体中文](README.md) · [English](README.en.md) · 日本語

Takeweaveの独立した試聴ページです。5グループ、計15の音声で、機器録音・Takeweaveによる処理後の音声・スタジオ原音を聴き比べられます。波形、再生位置の操作、ブラインド試聴に加え、自分のファイルやマイクで録音した音声をブラウザー内で分析できます。画面は中国語、英語、日本語に対応しています。

**このリポジトリには、試聴と録音分析の画面のみが含まれます。** 音声修復モデル、Macアプリ、推論サービスは含まれず、ブラウザー上では修復を実行しません。マイク録音にはブラウザーの許可と、localhostまたはHTTPSが必要です。

## ローカルで実行する

Node.js 22以降とnpmが必要です。

```sh
npm ci
npm run dev
# http://localhost:4321/ を開く
npm run build
npm run preview
```

静的ホスティングには `dist/` 一式を配置します。canonical URLが必要な場合は、公開先のオリジンを `PUBLIC_SITE_URL` に指定してください。サンプルは同梱の `/audio/takeweave/` を参照するため、HTMLファイル単体では再生できません。

翻訳辞書は `src/components/takeweave/i18n.ts` にあります。音源や権利条件は変更していません。移行元と対象範囲は[中国語のREADME](README.md)を参照してください。
