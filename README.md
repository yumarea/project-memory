# Project Memory

Maintain repository-scoped, evidence-backed behavioral memory (`docs/memory/INDEX.json` and 8-section module pages) inside a single codebase. Works standalone; AICG is optional.

## Boundary vs personal/cross-project knowledge bases

- **Project Memory** lives *inside a single code repository* (`docs/memory/`) and records **current, owner-confirmed module behavior, invariants, and external contracts** verified against concrete source files and tests (`verifiedFrom`).
- Personal or cross-project knowledge bases (such as `second-brain`) store multi-project notes, research, and personal recall outside a single repository's source-drift contract.

## Quick start

> Use project-memory to document the billing module's verified invariants and API contracts in docs/memory/billing/README.md with memory-check assertions.

> 使用 project-memory 为当前模块沉淀业务行为记忆页，绑定源码证据与接口漂移断言。

## Install

```sh
git clone https://github.com/yumarea/project-memory.git ~/.codex/skills/project-memory
```

Or via npm:

```sh
npm install --save-dev aicg-project-memory
mkdir -p .agents/skills
cp -R node_modules/aicg-project-memory .agents/skills/project-memory
```

The standalone [workflow](references/workflow.md) and [templates](assets/module-memory-template.md) require no CLI. Inside an AICG-governed project, use the [optional AICG integration](references/aicg.md).
