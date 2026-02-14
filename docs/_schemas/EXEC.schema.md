---
type: schema
target: EXEC
description: Execution Report テンプレート
---

# EXEC Template

```yaml
---
id: EXEC-YYYY-MM-DD-NNN
plan: PLAN-YYYY-MM-DD-NNN
status: in-progress  # in-progress | completed | failed
date: YYYY-MM-DD
ssot_updated: no  # yes | no — 不変条件: yes でなければ完了にできない
---
```

## Summary

<!-- 実行の概要。何をどこまで達成したか。 -->

## Tasks Completed

<!-- PLAN のタスクに対する完了状況。 -->

| Task | Status | Notes |
|------|--------|-------|
| | done/skipped/blocked | |

## Issues

<!-- 実行中に発生した問題。 -->

| Issue | Impact | Resolution |
|-------|--------|-----------|
| | | |

## SSOT Changes Made

<!-- docs/main/ に対して実際に行った変更。 -->

| Document | Change | Diff |
|----------|--------|------|
| | | |

## Decision Log
<!-- 実装中に PLAN から逸脱した判断や重要な技術決定を記録する。なければ「なし」。 -->

| Decision | Context | Alternatives | Rationale |
|----------|---------|-------------|-----------|

## Remaining Work

<!-- 未完了の作業があれば記録。 -->

-

## Flow Improvement Suggestions

<!-- 今回のフローで感じた改善点。/flow:retro で分析対象になる。 -->

- **プロセス**:
- **テンプレート**:
- **ツール**:
- **その他**:
