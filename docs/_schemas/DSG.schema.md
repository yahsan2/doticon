---
type: schema
target: DSG
description: Design ドキュメントテンプレート（技術設計）
---

# DSG Template

DSG は「どう作るか（How）」を定義する。SPC で凍結した「何を作るか（What）」を技術的に実現する設計。
詳細度は機能の複雑さに合わせる。シンプルな CRUD 変更ではセクションを省略可。

```yaml
---
id: DSG-NNNN-{slug}
title: "設計タイトル"
status: draft  # draft | frozen | deprecated
spc: SPC-NNNN-{slug}
created: YYYY-MM-DD
---
```

> ファイル名は `DSG-NNNN-{slug}.md`（例: `DSG-0001-setup.md`）。
> `slug` は PRB から引き継ぐ。large スコープのみ作成。

## Overview

<!-- この設計の概要を2-3段落で。Purpose, Users, Impact を簡潔に。 -->

### Goals

- 主要な技術目標
- 成功基準

### Non-Goals

- 明示的にスコープ外の技術事項
- 将来検討に回すもの

## Architecture

### Technology Stack

| Layer | Choice / Version | Role | Notes |
|-------|-----------------|------|-------|
| Frontend | | | |
| Backend | | | |
| Database | | | |
| Authentication | | | |
| Hosting / Deploy | | | |

### Architecture Pattern

<!-- 採用するアーキテクチャパターンとその根拠。
     ドメイン/機能の境界、既存パターンとの整合性を記述。 -->

-

## Requirements Traceability

<!-- SPC の各 Requirement が DSG のどのコンポーネントで実現されるかをマッピング。 -->

| SPC Requirement | Summary | Components | Interfaces |
|----------------|---------|------------|------------|
| 1.1 | | | |
| 1.2 | | | |

## Components

<!-- システムのコンポーネント構成。サマリテーブル + 詳細ブロック。 -->

| Component | Layer | Intent | Req Coverage | Dependencies |
|-----------|-------|--------|-------------|-------------|
| | | | | |

### {Component Name}

**Responsibilities:**
-

**Contracts:**
```typescript
// Interface definition
```

**Implementation Notes:**
-

## Data Model

### Domain Model

<!-- エンティティ、値オブジェクト、ビジネスルール、集約とトランザクション境界。 -->

```
// Entity definitions
```

### Physical Data Model

<!-- テーブル定義、型、制約、インデックス。 -->

| Table | Column | Type | Constraints | Notes |
|-------|--------|------|-------------|-------|
| | | | | |

## API Design

| Method | Path | Description | Request | Response | Errors |
|--------|------|-------------|---------|----------|--------|
| | | | | | |

## System Flows

<!-- 主要な処理フローの順序。非自明なフローのみ記述。
     Mermaid 図を推奨（sequence, flowchart, state）。 -->

```
1.
2.
3.
```

## Error Handling

<!-- エラーカテゴリと対応戦略。 -->

| Category | Condition | Response | Recovery |
|----------|-----------|----------|----------|
| User Error (4xx) | | | |
| System Error (5xx) | | | |
| Business Logic (422) | | | |

## Testing Strategy

<!-- テストの方針。レイヤーごとに3-5項目。 -->

- **Unit Tests:**
- **Integration Tests:**
- **E2E Tests (if applicable):**

## Optional Sections

<!-- 必要に応じて追加。不要なセクションは削除する。 -->

### Security Considerations
### Performance & Scalability
### Migration Strategy

## As-built

<!-- 実装後に追記。設計と実装の差分を記録する。 -->

> この欄は実装完了後に更新する。
