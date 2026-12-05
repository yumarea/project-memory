# Project Memory Workflow

## 1. Initialize without inventing facts

1. Create `docs/memory/INDEX.json` (`schemaVersion: 1`) with empty collections (`modules`, `pages`, `apis`, `methods`, `dataSources`, `callSites`, `sources`, `tests`, `gaps`).
2. Never auto-promote directory names or unreviewed scanner leads into confirmed business summaries. Anything unverified stays `unverified` or in `gaps`.

## 2. Author or update an owning module page

1. Use business-readable directory paths (`docs/memory/<module>/README.md`) rather than opaque hashes, updating existing pages rather than creating duplicates.
2. Fill all 8 required sections consistently in one language (`Module Summary`, `Capability Map`, `API Surface Summary`, `Core Business Logic`, `Data Sources`, `Related Modules`, `Owning Code Paths`, `Verification Notes`).
3. Include `verifiedFrom` code/test paths for every behavioral summary. When code and prose conflict, code and tests win.

## 3. Attach drift-checkable assertions

For concrete HTTP endpoints or service methods, include a fenced `memory-check` block:

````markdown
```memory-check
endpoints:
  - method: GET
    path: /api/v1/example/:id
    router: src/routes/example.ts
    service: src/services/exampleService.ts
    service_method: getExample
    memory_owner: example
services:
  - file: src/services/exampleService.ts
    method: getExample
    memory_owner: example
```
````

Verify item-by-item before finishing:
- Every mentioned function, route path, and error code still exists in the cited file.
- Field names match actual response construction in code, not comments.
- Declared indexes and models match schema/migration files.

## 4. Keep personal notes outside the codebase

Store cross-project reflections, exploratory drafts, and personal knowledge in a personal knowledge base (e.g., `second-brain`); keep `docs/memory/` strictly scoped to current repository truth.
