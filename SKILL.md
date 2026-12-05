---
name: project-memory
description: >-
  Maintain repository-scoped behavioral memory (docs/memory/INDEX.json and eight-section module
  pages) recording owner-confirmed invariants, public contracts, and drift-checked source
  evidence. Distinct from personal or cross-project knowledge bases like second-brain.
---

# Project Memory

Record only what code alone cannot state: confirmed trade-offs, invariants, stable external contracts, side effects, and known traps. Never duplicate raw file listings or changelogs.

## When to use

- Recording or updating verified business behavior after implementing or modifying a module.
- Auditing whether a module memory page has drifted from its owning endpoints, methods, or data models.

## When not to use

- Do not update memory for test-only, formatting-only, or non-behavior changes.
- Do not use for personal, cross-project, or multi-repo research notes (use a personal knowledge base such as `second-brain` instead).
- Do not write unverified guesses or scanner output as confirmed behavioral fact.

## Required invariants

- **Repository scope & ownership**: `docs/memory/INDEX.json` (`schemaVersion: 1`) is the sole ownership and reciprocal lookup index; `modules`, `pages`, `apis`, `methods`, `dataSources`, `callSites`, `sources`, `tests`, and `gaps` stay bounded and consistent.
- **Fixed 8-section module contract**: Every `docs/memory/<module>/README.md` keeps `Module Summary`, `Capability Map`, `API Surface Summary`, `Core Business Logic`, `Data Sources`, `Related Modules`, `Owning Code Paths`, and `Verification Notes`.
- **Current truth, not changelog**: State what is true now; leave history to Git and unresolved ambiguity to `gaps`.
- **Same-change drift repair**: Behavior changes update the owning module page and `INDEX.json` in the same change.

## Workflow and templates

1. Follow [the standalone memory workflow](references/workflow.md).
2. Structure the index with [memory-index.json](assets/memory-index.json) and module pages with [module-memory-template.md](assets/module-memory-template.md).
3. If the repository uses AICG, optionally apply [the AICG integration](references/aicg.md).
