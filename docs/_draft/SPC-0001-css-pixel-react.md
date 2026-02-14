---
id: SPC-0001-css-pixel-react
title: "CSS ピクセルアート React コンポーネントライブラリ仕様"
status: frozen
prb: PRB-0001-css-pixel-react
created: 2026-02-14
---

## Introduction

dotown の「粗ドット」スタイルに着想を得た、画像を一切使わず CSS だけでピクセルアートを表現する React コンポーネントライブラリの仕様。開発者は `<PixelCat />` のようにコンポーネントを import するだけで、プロジェクトにドット絵風アイコンを組み込める。すべてのアイコンは CSS（`box-shadow`）で描画され、画像ファイルへの依存がゼロとなる。

## Requirements

### Requirement 1: ピクセルアイコンコンポーネント

**Objective:** As a React 開発者, I want 名前付きコンポーネントを import するだけでピクセルアートアイコンを表示したい, so that 画像管理なしにドット絵を使える

#### Acceptance Criteria

1. When 開発者が `<PixelCat />` を JSX に記述した時, the ライブラリ shall 猫のピクセルアートを CSS のみで画面に描画する
2. The ライブラリ shall 初期リリースで最低 20 種類のアイコンコンポーネントを提供する
3. The 各コンポーネント shall 画像ファイル（PNG/SVG/etc.）を一切含まず、CSS のみで描画する
4. When コンポーネントが HTML にレンダリングされた時, the 出力 shall 単一の `<span>` 要素と inline style（`box-shadow`）で構成される

### Requirement 2: サイズ・カラーのカスタマイズ

**Objective:** As a デザイナー兼開発者, I want props でアイコンのサイズと色を変更したい, so that プロジェクトのデザインに合わせられる

#### Acceptance Criteria

1. When `size` prop に数値を指定した時, the コンポーネント shall アイコン全体をその px サイズにスケーリングする
2. When `color` prop に CSS カラー値を指定した時, the コンポーネント shall アイコンの主要色をその色に置き換える
3. When `size` / `color` を省略した時, the コンポーネント shall デフォルト値（size: 32, color: アイコン固有の色）で描画する
4. The `size` prop shall 8〜128 の範囲の整数を受け付ける

### Requirement 3: Tree-shaking 対応

**Objective:** As a パフォーマンス重視の開発者, I want 使用するアイコンだけがバンドルに含まれるようにしたい, so that バンドルサイズを最小に保てる

#### Acceptance Criteria

1. The ライブラリ shall ESM の named export でコンポーネントを提供する
2. When 開発者が `import { PixelCat } from 'dotown'` と書いた時, the バンドラー shall PixelCat のコードのみをバンドルに含める
3. The パッケージ shall `package.json` の `sideEffects: false` を設定する

### Requirement 4: TypeScript 型定義

**Objective:** As a TypeScript ユーザー, I want 型補完が効くアイコンライブラリを使いたい, so that タイポなく安全にアイコンを呼び出せる

#### Acceptance Criteria

1. The ライブラリ shall TypeScript の `.d.ts` 型定義を同梱する
2. When IDE で `<Pixel` と入力した時, the 型定義 shall 全アイコンコンポーネントの候補を表示可能にする
3. The 各コンポーネントの props shall `size?: number`, `color?: string`, `className?: string`, `style?: React.CSSProperties` を型安全に受け付ける

### Requirement 5: npm パッケージとしての公開

**Objective:** As a 開発者, I want `npm install dotown` でインストールして使いたい, so that 標準的なワークフローで導入できる

#### Acceptance Criteria

1. The パッケージ shall npm レジストリに公開される
2. The パッケージ shall `peerDependencies` に `react >= 18` を指定する
3. The パッケージ shall CJS と ESM の両方のフォーマットで配布する

## Non-Functional Requirements

- [ ] NFR-1: パッケージサイズは gzip 後 10KB 以下（20 アイコン時）
- [ ] NFR-2: 各アイコンの描画は CSS のみで行い、JavaScript によるランタイム計算を最小限にする
- [ ] NFR-3: React 18 以上をサポートする
- [ ] NFR-4: SSR（Server Side Rendering）に対応する

## Scope

- CSS ピクセルアートの描画エンジン（box-shadow ベース）
- 20 種類以上のアイコンコンポーネント
- size / color / className / style のカスタマイズ props
- TypeScript 型定義
- npm パッケージとしての公開
- 基本的な README ドキュメント

## Out of Scope

- アニメーション機能（将来拡張）
- カタログサイト / Storybook（初期リリースでは README のみ）
- アイコンエディタ / カスタムアイコン作成機能
- React 以外のフレームワーク対応（Vue, Svelte 等）
- dotown サイトからの素材取得 CLI

## As-built Notes

- 全 SPC 要件を充足。仕様と実装に差分なし。
- Req 1: 20 種のアイコンコンポーネントを CSS `box-shadow` で描画。出力は `<span>` + inline style。
- Req 2: `size` (8-128, default 32) と `color` props でカスタマイズ可能。
- Req 3: ESM named export + `sideEffects: false` で Tree-shaking 対応。
- Req 4: TypeScript `.d.ts` 型定義同梱。`PixelIconProps`, `PixelData`, `PixelColor`, `Palette` 型をエクスポート。
- Req 5: CJS + ESM 両フォーマットで配布。`peerDependencies: react >= 18`。GitHub Actions による CI/CD 設定済み。
- 追加実装: `createIcon` ファクトリ関数を公開（SPC 範囲外だが DX 向上のため追加）。
