---
id: PRB-0001-css-pixel-react
title: "dotown 風 CSS ピクセルアート React コンポーネントライブラリ"
type: idea
status: approved
scope: "medium"
slug: "css-pixel-react"
created: 2026-02-14
author: ""
tags: [react, css, pixel-art, oss, component-library]
---

## Statement

dotown（https://dotown.maeda-design-room.net/）の「粗ドット」スタイルに着想を得て、画像を一切使わず **CSS だけでピクセルアートを表現する React コンポーネントライブラリ**を OSS として作りたい。`<PixelCat />` や `<PixelOnigiri />` のように、コンポーネント名で呼び出すだけでドット絵風アイコンを React アプリに組み込める DX を提供する。

## Context

- dotown は前田デザイン室が運営するフリー素材サイト。4,200 点以上のドット絵素材を提供し、2022年グッドデザイン賞受賞
- 素材は PNG 画像で配布されており、React プロジェクトで使うには手動ダウンロード → import が必要
- dotown の利用規約では**素材の再配布が禁止**されている（npm パッケージへのバンドル不可）
- そこで、dotown の一般的な要素カテゴリ（動物、食べ物、乗り物など）を参考にしつつ、**CSS で独自にピクセルアートを表現するオリジナルコンポーネント**を作成するアプローチを取る
- CSS `box-shadow` や CSS Grid を使ったピクセルアート表現は既に技術的に確立されている
- 画像ゼロなのでバンドルサイズが小さく、パフォーマンスに優れる

## User Stories

### US-1: ドット絵アイコンを簡単に使いたい開発者
As a React 開発者, I want `<PixelCat size={32} />` のようにコンポーネントを import するだけでドット絵アイコンを表示したい, so that 画像ファイルの管理なしにピクセルアートをアプリに組み込める

### US-2: カスタマイズしたいデザイナー/開発者
As a デザイナー兼開発者, I want CSS カスタムプロパティやprops でドット絵の色・サイズを変更したい, so that プロジェクトのテーマに合わせてアイコンを調整できる

### US-3: パフォーマンスを重視する開発者
As a パフォーマンス重視の開発者, I want 画像リクエストゼロのアイコンライブラリを使いたい, so that ネットワークリクエストを削減しページ表示を高速化できる

## Business Impact

| 指標 | 評価 |
|------|------|
| インパクト | MEDIUM |
| 緊急度 | LOW |
| ROI 見通し | POSITIVE |

### 効果の見積もり

- ピクセルアート風 UI が流行中（レトロゲーム、ノスタルジックデザイン）で需要がある
- 画像ゼロ = CDN 不要、バンドルサイズ最小、オフライン対応が容易
- dotown のカテゴリ体系を参考にした充実した素材数で差別化

### 機会コスト

- CSS ピクセルアートの React ライブラリは既存が少なく、先行者優位を得られる機会を逃す

## Exploration Notes

- **CSS ピクセルアートの技術手法**:
  - `box-shadow` で各ピクセルを 1px ずつ打つ（最も一般的）
  - CSS Grid + 個別セル着色
  - `linear-gradient` で段階的に表現
  - `image-rendering: pixelated` + 小さな canvas/inline SVG
- **参考カテゴリ**（dotown の分類を参考に、一般的な要素を抽出）:
  - 動物: 猫、犬、うさぎ、くま、鳥、魚
  - 食べ物: おにぎり、寿司、ラーメン、パン、果物
  - 乗り物: 車、電車、飛行機、自転車
  - 自然: 木、花、太陽、雲、山
  - 建物: 家、ビル、お城、東京タワー
  - 季節: 桜、ひまわり、紅葉、雪だるま
  - 生活: ハート、星、音符、手紙
- **命名案**: `@dotown/react` or `pixel-dot-react` or `dottown-css`

## Constraints

- dotown の実際の素材画像は一切バンドルしない（利用規約で再配布禁止）
- ドット絵デザインはすべてオリジナルの CSS 実装とする（著作権に抵触しない）
- 画像ファイル（PNG/SVG/etc.）を含まず、純粋な CSS + JSX のみで構成
- React 18+ 対応
- TypeScript で型安全に

## Success Criteria

- [ ] SC-1: `npm install` 後、`<PixelCat />` のような単一コンポーネントで CSS ピクセルアートが表示される
- [ ] SC-2: size / color の props でカスタマイズできる
- [ ] SC-3: 画像ファイルがパッケージに含まれない（CSS のみで描画）
- [ ] SC-4: 初期リリースで最低 20 種類のアイコンを提供
- [ ] SC-5: Tree-shaking 対応で、使ったコンポーネントのみバンドルされる
- [ ] SC-6: npm に公開され、README とカタログサイト（Storybook 等）で一覧を確認できる

## Related

- SPC: なし
- DSG: なし
- 参考サイト: https://dotown.maeda-design-room.net/
