---
id: PRB-0002-cli-icon-preview
title: "CLI でピクセルアートアイコンをプレビューできるツール"
type: idea
status: approved
scope: "small"
slug: "cli-icon-preview"
created: 2026-02-14
author: ""
tags: [cli, dx, preview, terminal]
---

## Statement

ターミナル上で dotown ライブラリのピクセルアートアイコンを一覧・プレビュー表示できる CLI ツールを追加したい。`npx dotown list` や `npx dotown preview cat` のようなコマンドで、ブラウザを開かずにアイコンの見た目を確認できる DX を提供する。

## Context

- 現在アイコンの見た目を確認するには、React アプリを起動してブラウザで描画する必要がある
- アイコンデータは文字列グリッド（例: `".AA..AA."`）+ パレット（例: `{ A: "#333" }`）で定義されており、ターミナル表示に変換しやすい構造
- Unicode ブロック文字（`██`）や ANSI カラーコードを使えば、ターミナル上でピクセルアートを表現できる
- 新しいアイコンを追加する開発者が、コードだけで見た目を素早く確認できると開発効率が上がる

## User Stories

### US-1: アイコン一覧を確認したい開発者
As a ライブラリ利用者, I want ターミナルで利用可能なアイコンの一覧を表示したい, so that どんなアイコンがあるか素早く把握できる

### US-2: アイコンの見た目をプレビューしたい開発者
As a コントリビューター, I want 特定のアイコンをターミナル上でプレビューしたい, so that ブラウザを開かずにドット絵の見た目を確認できる

## Business Impact

| 指標 | 評価 |
|------|------|
| インパクト | MEDIUM |
| 緊急度 | LOW |
| ROI 見通し | POSITIVE |

### 効果の見積もり

- 開発者のアイコン確認にかかる時間を短縮（ブラウザ起動不要）
- ライブラリの DX 向上により採用しやすくなる

### 機会コスト

- CLI ツールがないと、新規アイコン追加時にフィードバックループが遅くなる

## Exploration Notes

- `chalk` や ANSI エスケープシーケンスでターミナルに色付き表示が可能
- 既存の `grid` + `palette` 構造を再利用して、`██` ブロック文字に変換するだけで実現可能
- `package.json` の `bin` フィールドで CLI エントリポイントを追加

## Constraints

- Node.js のみで動作すること（追加のネイティブ依存なし）
- 既存のライブラリコードに影響を与えないこと（CLI は別エントリポイント）

## Success Criteria

- [ ] SC-1: `npx dotown list` で全アイコン名の一覧が表示される
- [ ] SC-2: `npx dotown preview <name>` で指定アイコンがターミナルにカラー表示される
- [ ] SC-3: 既存のテストが壊れないこと

## Related

- PRB: PRB-0001-css-pixel-react
- SPC: なし
- DSG: なし
