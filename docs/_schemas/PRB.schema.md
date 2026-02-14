---
type: schema
target: PRB
description: Problem/Request Brief テンプレート
---

# PRB Template

PRB = Problem/Request Brief。問題解決だけでなく、新機能アイディアや改善提案も扱う。

```yaml
---
id: PRB-NNNN-{slug}
title: "タイトル"
type: problem  # problem | idea | improvement
status: draft  # draft | approved | rejected
scope: ""      # small | medium | large（Gate 1 通過後に決定）
slug: ""       # ファイル名用英語スラッグ（Gate 1 通過後に決定）
created: YYYY-MM-DD
author: ""
tags: []
---
```

> **Note**: `scope` と `slug` は Gate 1 通過後の規模判定ステップで設定される。
> ファイル名は `PRB-NNNN-{slug}.md`（例: `PRB-0001-setup.md`）。

## type 別の読み方

| セクション | problem | idea | improvement |
|-----------|---------|------|-------------|
| Statement | 何が問題か | 何を実現したいか | 何をどう改善したいか |
| Context | なぜ今問題なのか | なぜ今やるべきか | 現状の課題 |
| Impact | 誰が困っているか | 誰にどんな価値があるか | 改善による効果 |

---

## Statement

<!-- type に応じて記述:
  problem:     何が問題か。1-3文で簡潔に。
  idea:        何を実現したいか。ビジョンを1-3文で。
  improvement: 現状の何をどう改善したいか。1-3文で。
-->

## Context

<!-- 背景情報。現状のシステム・プロセス・ユーザー行動、または着想の経緯。 -->

## User Stories

<!-- このプロダクト/機能のコアとなるユーザー体験を User Story 形式で記述。
     PRB 段階では概要レベル。SPC で Acceptance Criteria に詳細化される。 -->

### US-1: {ストーリー名}
As a {役割}, I want {機能/能力}, so that {得られる価値}

### US-2: {ストーリー名}
As a {役割}, I want {機能/能力}, so that {得られる価値}

## Business Impact

<!-- ビジネス視点での評価。Discovery 中に biz-advisor と議論して埋まっていく。 -->

| 指標 | 評価 |
|------|------|
| インパクト | HIGH / MEDIUM / LOW |
| 緊急度 | HIGH / MEDIUM / LOW |
| ROI 見通し | POSITIVE / NEUTRAL / NEGATIVE |

### 効果の見積もり

<!-- 定量的な効果が見積もれる場合に記述。ユーザー数、コスト削減、売上影響など。 -->

-

### 機会コスト

<!-- やらない場合に失うもの。 -->

-

## Exploration Notes

<!-- アイディアの発散・探索で出てきたメモ。ブレスト結果、参考事例、代替案など。
     Discovery のインタビューで埋まっていく。不要なら空でもよい。 -->

-

## Constraints

<!-- 守るべき制約条件。 -->

-

## Success Criteria

<!-- 達成を判断するための具体的・検証可能な基準。
     各項目は SPC の Requirement に展開される前提で書く。
     チェックボックス形式で、検証方法が想像できる粒度にする。 -->

- [ ] SC-1: {検証可能な基準}
- [ ] SC-2: {検証可能な基準}

## Related

<!-- 関連する既存ドキュメントへのリンク。 -->

- SPC: なし
- DSG: なし
