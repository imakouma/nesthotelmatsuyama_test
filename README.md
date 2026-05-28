# ネストホテル松山 館内案内サイト

[ネストホテル松山 公式サイト](https://www.nesthotel.co.jp/matsuyama/) をベースに、[ドーミーイン青森 館内案内](https://hotel-dormy-aomori.vercel.app) と同じ構成の館内案内 Web アプリです。

## ホテル情報

- **名称**: ネストホテル松山 / nest HOTEL Matsuyama
- **住所**: 〒790-0002 愛媛県松山市二番町1丁目7番1号
- **電話**: 089-945-8111

## 技術スタック

- **フロント**: Next.js 16（App Router）+ TypeScript + Tailwind CSS
- **バックエンド**: [Convex](https://convex.dev)

## セットアップ

```bash
npm install
```

**ターミナルを2つ使います**（1つにまとめて貼り付けないでください。`#` 以降はコメントのため zsh でエラーになります）。

ターミナル1（Convex・任意。チャット機能に必要）:

```bash
npm run convex:dev
```

ターミナル2（Next.js・必須）:

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

### 接続できないとき（ERR_CONNECTION_REFUSED）

`npm run dev` が止まっている状態です。

```bash
npm run dev
# または
npm run dev:check
```

**自動起動（推奨）**: Cursor / VS Code でこのフォルダを開くと `npm run dev` が走ります。初回は「自動タスクを許可しますか？」→ **許可** を選んでください（`.vscode/tasks.json`）。

Convex シード（任意）:

```bash
npm run convex:seed
```

## 画像の追加

| パス | 内容 |
|------|------|
| `public/logo/nest-hotel.svg` | ロゴ（公式ロゴに差し替え可） |
| `public/images/hero/hero-1.jpg` 〜 `hero-4.jpg` | トップスライド |
| `public/images/coupon/restaurant-1.jpg` 〜 `3.jpg` | クーポン店舗 |

## 主なページ

- `/` — 館内案内トップ
- `/coupon` — 周辺飲食店クーポン（内容は編集可能）

設定の中心は `src/lib/static-data.ts` です。
