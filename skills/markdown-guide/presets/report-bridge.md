---
id: report-bridge
version: "1.0.0"
type: bundle
status: active
applies-to: [report-bridge, report bridge, bundle, project docs bundle]
requires: [backlog]
---

# Preset: Report-Bridge bundle

## Purpose

Create a minimal multi-file documentation bundle (`indice.md`, `backlog.md`, `plans.md`, `roadmap.md`, `learnings.md`, `template/bugs.md`, and `template/entry.md`) with uniform Markdown Guide structure.

## Bundle layout

```text
report-bridge/
├── indice.md
├── backlog.md
├── plans.md
├── roadmap.md
├── learnings.md
└── template/
    ├── bugs.md
    └── entry.md
```

| File | Template | Prefix | Purpose |
| --- | --- | --- | --- |
| `indice.md` | [indice.md](../templates/report-bridge/indice.md) | `RF` | Entry point linking every bundle file and template. |
| `backlog.md` | [backlog.md](../templates/report-bridge/backlog.md) | `T` | Pending items and struck-through done work (follows `backlog`). |
| `plans.md` | [plans.md](../templates/report-bridge/plans.md) | `PL` | Active and completed plans. |
| `roadmap.md` | [roadmap.md](../templates/report-bridge/roadmap.md) | `RM` | Planned milestones and shipped items. |
| `learnings.md` | [learnings.md](../templates/report-bridge/learnings.md) | `LR` | Distilled lessons and takeaways. |
| `template/bugs.md` | [bugs.md](../templates/report-bridge/template/bugs.md) | `BG` | Reusable minimal bug entry skeleton. |
| `template/entry.md` | [entry.md](../templates/report-bridge/template/entry.md) | `EN` | Reusable minimal generic entry skeleton. |

## Rules

RBR1 — Generate the full layout from `templates/report-bridge/` when initializing a new Report-Bridge bundle.

RBR2 — Keep the minimal uniform frame in every file: `Version | Date | Status` metadata table, `## Abstract`, `## Index`, `## Legend`, content with semantic IDs, and `## Change history`.

RBR3 — Use `RF#` in `indice.md`, `T#` in `backlog.md`, `PL#` in `plans.md`, `RM#` in `roadmap.md`, `LR#` in `learnings.md`, `BG#` in `template/bugs.md`, and `EN#` in `template/entry.md`.

RBR4 — Keep every item as a single concise line without `Status`, `Priority`, `Owner`, `Due date`, or `Ref.` sub-bullets.

RBR5 — Strike through closed, completed, resolved, or dropped items; keep them under `### Done` (or `### Resolved`) after `---`, and omit that subsection when empty.

RBR6 — Link every bundle file from `indice.md` with relative Markdown links. `Parent` is optional: omit the `Parent` metadata column and keep `#s-index` by default, or add `Parent` pointing to `./indice.md#s-index` (`../indice.md#s-index` under `template/`) and update back links (including `## Index`).

RBR7 — Do not duplicate items across files; link the owning file instead. No automatic numbered lists and no checkboxes. Update `Version`, `Date`, and `## Change history` on every edit.

## Usage

- Copy `templates/report-bridge/` into the target directory.
- Replace every `{{...}}` placeholder and remove the top HTML comment in each file.
- Keep `template/bugs.md` and `template/entry.md` as reusable skeletons for new entries.
