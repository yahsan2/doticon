---
type: schema
target: PLAN
description: Plan ドキュメントテンプレート
---

# PLAN Template

```yaml
---
id: PLAN-YYYY-MM-DD-NNN
intent: "1行で目的を記述"
status: draft  # draft | approved | in-progress | completed | cancelled
prb: PRB-NNNN-{slug}          # 必須（全スコープ共通）
spc: SPC-NNNN-{slug}          # medium/large のみ（small は省略）
dsg: DSG-NNNN-{slug}          # large のみ（small/medium は省略）
created: YYYY-MM-DD
---
```

## Intent

<!-- このPLANで何を達成するか。1-2文。 -->

## Scope

<!-- 変更対象のファイル・モジュール一覧。 -->

### Files to Change

| File | Action | Description |
|------|--------|-------------|
| | create/modify/delete | |

## SSOT Changes

<!-- docs/main/ に対する変更内容。不変条件: 実装PRには docs/main/ の差分が必須。 -->

| Document | Change |
|----------|--------|
| | |

## Code Changes

<!-- 実装タスクの一覧。各タスクは独立して実行可能な粒度にする。 -->

### Tasks

- [ ] **Task 1**:
  - Files:
  - Description:
  - Verify:

- [ ] **Task 2**:
  - Files:
  - Description:
  - Verify:

## Acceptance Criteria

<!-- SPC の Acceptance Criteria を引き継ぎつつ、実装観点で具体化。 -->

- [ ]

## Risks / Rollback

<!-- リスクとロールバック手順。 -->

| Risk | Mitigation | Rollback |
|------|-----------|----------|
| | | |

## Rollout

<!-- デプロイ・リリース手順。 -->

1.

## Gates

<!-- この PLAN に関連するゲートのチェックリスト。scope に応じて不要なゲートは削除する。
     small: Gate 2a/2b 不要、medium: Gate 2b 不要、large: 全ゲート必要 -->

- [ ] Gate 2a (Spec Freeze) passed <!-- medium/large のみ -->
- [ ] Gate 2b (Design Freeze) passed <!-- large のみ -->
- [ ] Gate 3 (Plan Approved) passed
- [ ] All tasks completed
- [ ] SSOT updated
- [ ] EXEC report created
