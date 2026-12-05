# Optional AICG Integration

Use this guide inside an AICG-governed repository. Outside AICG, apply [the standalone workflow](workflow.md) with the templates in `assets/`.

## Managed contracts and checks

- **Schema & index**: AICG generates `docs/memory/README.md`, `docs/memory/SCHEMA.md`, and the `docs/memory/INDEX.json` baseline as `seed` artifacts (never overwritten by routine `aicg sync`).
- **Context routing**: `docs/memory/INDEX.json` loads on the `behavior_change:memory` route profile instead of startup context.
- **Drift validation**:
  ```sh
  aicg check . --json
  ```
  AICG's memory checker verifies `INDEX.json` bounded schema, 8-section module contracts, `memory-check` endpoint/method existence against source files, and owning-page synchronization on behavior changes.
- **Machine digests**: Keep machine file digests in `.ai-governance/state/`, never inside the `docs/memory/` markdown tree.
