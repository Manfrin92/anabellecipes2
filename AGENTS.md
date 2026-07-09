# AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes. Before writing code, read the relevant documentation under `node_modules/next/dist/docs/` when working with Next.js APIs or conventions.

<!-- END:nextjs-agent-rules -->

## Purpose

This repository contains the source code for **Anabellicpes**, a Next.js application following a documented architecture and development workflow.

Before making any changes, read the documentation under the `docs/` directory.

## Documentation

Read the following documents before writing code:

1. `docs/00-project-overview.md`
2. `docs/01-tech-stack.md`
3. `docs/02-coding-rules.md`
4. `docs/03-future-backend.md`
5. `docs/04-architecture.md`
6. `docs/ai-instructions.md`

The UI designs are located under:

`docs/stitch/`

## Source of Truth

If multiple sources provide conflicting information, use the following priority:

1. Project documentation (`docs/`)
2. Stitch designs
3. Existing implementation

If documentation and Stitch differ, report the conflict instead of making assumptions.

## General Rules

* Do not invent features, pages, fields or business rules.
* Follow the documented architecture.
* Keep UI, business logic and data access separated.
* Use strict TypeScript.
* Avoid `any`.
* Build reusable components.
* Never fetch data directly from pages.
* Access data only through repository interfaces.
* Prefer maintainability over clever solutions.

## Workflow

Work incrementally.

For each requested task:

* Keep changes focused on the requested scope.
* Stop after completing the requested task and wait for approval before continuing.

Do not perform unrelated refactoring unless explicitly requested.
