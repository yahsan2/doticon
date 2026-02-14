---
type: schema
target: SPC
description: Spec ドキュメントテンプレート（EARS 形式 Acceptance Criteria）
---

# SPC Template

SPC は「何を作るか（What）」を定義する。技術スタック・実装方式等の「どう作るか（How）」は DSG で扱う。
要件は技術非依存で記述すること（例: 「認証が必要」はOK、「Supabase Auth を使う」はDSG）。

```yaml
---
id: SPC-NNNN-{slug}
title: "仕様タイトル"
status: draft  # draft | frozen | deprecated
prb: PRB-NNNN-{slug}
created: YYYY-MM-DD
---
```

> ファイル名は `SPC-NNNN-{slug}.md`（例: `SPC-0001-setup.md`）。
> `slug` は PRB から引き継ぐ。medium / large スコープのみ作成。

## Introduction

<!-- この仕様の概要を1-2段落で。PRB の Statement を踏まえ、何を実現するかを記述。 -->

## Requirements

<!-- PRB の Success Criteria を機能ドメインごとに分解・具体化する。
     各 Requirement は User Story 形式の Objective + EARS 形式の Acceptance Criteria で構成する。
     番号は通し番号（1, 2, 3...）で付け、SPC 内で一意にする。 -->

### Requirement 1: {機能ドメイン名}

**Objective:** As a {役割}, I want {機能/能力}, so that {得られる価値}

#### Acceptance Criteria

<!-- EARS (Easy Approach to Requirements Syntax) 形式で記述。
     パターン:
       Event-Driven:   When [event], the [system] shall [response/action]
       State-Driven:   While [precondition], the [system] shall [response/action]
       Unwanted:       If [trigger], the [system] shall [response/action]
       Optional:       Where [feature is included], the [system] shall [response/action]
       Ubiquitous:     The [system] shall [response/action]
       Combined:       While [precondition], when [event], the [system] shall [response/action]

     各条件は単一の振る舞いを記述し、テスト可能であること。 -->

1. When [event], the [system] shall [response/action]
2. If [trigger], the [system] shall [response/action]

### Requirement 2: {機能ドメイン名}

**Objective:** As a {役割}, I want {機能/能力}, so that {得られる価値}

#### Acceptance Criteria

1. When [event], the [system] shall [response/action]

<!-- 必要な数だけ Requirement を追加する -->

## Non-Functional Requirements

<!-- 性能・セキュリティ・可用性等の品質要件。技術非依存で記述。 -->

- [ ] NFR-1: {要件}
- [ ] NFR-2: {要件}

## Scope

<!-- この仕様に含まれる範囲。 -->

-

## Out of Scope

<!-- 明示的にこの仕様に含まれない範囲。「やらないこと」を明確にする。 -->

-

## As-built Notes

<!-- 実装後に追記。仕様と実装の差分を記録する。 -->

> この欄は実装完了後に更新する。
