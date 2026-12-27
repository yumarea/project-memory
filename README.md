# Project Memory

Use Project Memory after a behavior change to keep the next developer from guessing which rules still apply. Give it the confirmed business rule, the implementation and the tests. Your assistant updates the module page under `docs/memory/` and connects it to the owning code in `docs/memory/INDEX.json`. The skill works without AICG.

## Try it

> Use project-memory to document how billing handles a duplicate refund. Update docs/memory/billing/README.md, cite the handler and tests, and add a memory-check for the refund endpoint.

> 使用 project-memory 为当前模块沉淀业务行为记忆页，绑定源码证据与接口漂移断言。

Each module page has eight sections. The `verifiedFrom` paths point to current source and tests. A `memory-check` block gives reviewers concrete routes and methods to compare when the API changes.

Keep this record inside one repository. Personal notes and research spanning several projects belong in a separate knowledge base such as `second-brain`.

## Install with npm

From the project root, use Bash or zsh to install the package and copy it from `node_modules` into the skill directory your client reads. This example uses `.agents/skills` and stops before copying if the skill folder already exists.

The npm package is `aicg-project-memory`. Its skill name and destination folder are `project-memory`.

```sh
npm install --save-dev aicg-project-memory &&
mkdir -p .agents/skills &&
mkdir .agents/skills/project-memory &&
cp -R node_modules/aicg-project-memory/. .agents/skills/project-memory/ &&
grep -Fx 'name: project-memory' .agents/skills/project-memory/SKILL.md
```

The last command prints `name: project-memory` when the entry file is in place. Open a new session in this project and check that your client lists `project-memory` before trying a prompt.

## Install with Git instead

For personal use in Codex, clone the repository into your user skills directory.

```sh
git clone https://github.com/yumarea/project-memory.git ~/.codex/skills/project-memory
```

The standalone [workflow](references/workflow.md) and [templates](assets/module-memory-template.md) require no CLI. Inside an AICG-governed project, use the [optional AICG integration](references/aicg.md).
