# Agequake — コーポレートサイト（金融をベースにした経営コンサルティング）

## 本番URL
- **トップ**: https://agequake.jp （index.html）

## デプロイ構成
- GitHub: `github.com/Agequake/agequake-website`（mainブランチ）
- Netlify: Push → 自動デプロイ（通常1〜2分で反映）
- 旧ページ（lp-shinkyu.html／lp-wa.html／form.html）は公開から外し、`netlify.toml` の `[[redirects]]` でトップへ302転送。元ファイルはGit履歴に残っている

---

## フォルダ構成（公開／非公開）

| 場所 | 公開 | 中身 |
|---|---|---|
| `public/` | **公開**（Netlifyがこのフォルダだけを公開） | HTML・サイトで使う画像 |
| リポジトリ直下 | 非公開 | CLAUDE.md・README・導入ガイド(pptx)・netlify.toml・serve.ps1 |
| `assets-design/` | 非公開 | デザイン素材（元画像など） |
| `google-apps-script/` | 非公開 | Apps Scriptのコード |
| `netlify/functions/` | 非公開（サーバー側で実行） | フォーム通知用のNetlify Function |

- サイトに載せるファイル（HTML・画像）は必ず `public/` に置く
- 社内資料・戦略メモ・素材は `public/` に入れない

## ページ構成（公開中）

| ファイル | URL | 役割 |
|---|---|---|
| index.html | agequake.jp/ | トップ（表紙アニメーション・三つの層・Approach・3ソリューション（ページ内パネル）・Flow・Philosophy・Contact） |
| company.html | agequake.jp/company.html | 会社概要 |
| legal.html | agequake.jp/legal.html | 特定商取引法に基づく表記 |
| privacy.html | agequake.jp/privacy.html | プライバシーポリシー |

---

## 使用画像一覧

画像はすべて `public/` 内（HTMLにbase64で埋め込まず、ファイルとして読み込む）。

| ファイル | 用途 |
|---|---|
| logo-mark.png | ロゴマーク（Aマーク） |
| logo-word-light.png | ロゴ文字（明るい色。暗い背景用） |
| logo-word-dark.png | ロゴ文字（暗い色。ソリューション03の明るい背景用） |
| band-01〜03.jpg | index.html 上部の写真の帯（スライド） |
| sol-money-bg.jpg | ソリューション01「経営者のお金を守る」パネル背景 |
| sol-business-bg.jpg | ソリューション02「収益力を高める仕組みをつくる」パネル背景 |
| sol-region-bg.jpg | ソリューション03「地域の可能性を広げる」パネル背景 |

---

## 外部連携

- `netlify/functions/` と `google-apps-script/` は旧サンプル申込フォーム（form.html）用。フォームは公開から外したが、コードは残している
- Google Analytics 4（測定ID `G-NHNKTPSDZG`）を全4ページの `<head>` に設置。プライバシーポリシー「6. アクセス解析ツールについて」で告知

---

## ローカル確認方法

```powershell
.\serve.ps1 -Port 3600
```
→ http://localhost:3600/ （`public/` の中身を表示）

※ `.claude/launch.json` でポート3600に設定済み。Claude Codeのプレビュー機能も使用可。

---

## 会社概要

Agequake／代表: 新堀 博
所在地: 〒567-0802 大阪府茨木市総持寺駅前町10-25 2F
電話: 080-4027-7206／メール: agequake@outlook.com

事業方針・HPに書かないことなどは CLAUDE.md を参照。

---

## AIへの作業指示

- 変更後は必ず本番影響を確認してからcommit・push
- エンジニア初心者でも分かるよう説明する
