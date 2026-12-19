---
id: backlog
version: "1.0.0"
status: active
applies-to: [backlog, product backlog, item list]
requires: []
---

# Preset: Backlog

## Purpose

Track pending backlog items concisely and keep completed or dropped items struck through for traceability.

## Mandatory structure

```markdown
<a id="top"></a>

# Backlog — {{TITLE}}

| Version | Date | Status |
| --- | --- | --- |
| 0.1.0 | {{YYYY-MM-DD}} | draft |

<a id="s-abstract"></a>
## Abstract

{{Backlog scope and audience in at most 30 words.}}

[↑ Back to top](#top) · [← Back](#s-index)

<a id="s-index"></a>
## Index

- [Abstract](#s-abstract)
- [Legend](#s-legend)
- [Backlog](#s-backlog)
- [Change history](#s-change-history)

[↑ Back to top](#top)

<a id="s-legend"></a>
## Legend

| Prefix | Meaning | Scope |
| --- | --- | --- |
| T | Backlog item | Backlog |

[↑ Back to top](#top) · [← Back](#s-index)

<a id="s-backlog"></a>
## Backlog

- <a id="t1"></a>**T1 — {{Title}}.** {{Short description}}.

---

### Done

- ~~**T2 — {{Title}}.**~~ (done {{YYYY-MM-DD}}).

[↑ Back to top](#top) · [← Back](#s-index)

<a id="s-change-history"></a>
## Change history

| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 0.1.0 | {{YYYY-MM-DD}} | {{AUTHOR}} | Initial version. |

[↑ Back to top](#top) · [← Back](#s-index)
```

`Parent` is optional: when no parent exists, omit the `Parent` metadata column and keep `#s-index` in back links (with only `[↑ Back to top](#top)` on `## Index`). When a parent document exists, add `Parent` to the metadata table and point back links (including `## Index`) to it.

## Rules

T1 — One item per entry. Items are `T#` with stable IDs; never reuse or renumber them.

T2 — Each `T#` is a single concise item without `Status`, `Priority`, `Owner`, `Due date`, or `Ref.` sub-bullets.

T3 — Order active items by priority, highest first.

T4 — Completed or dropped items move under `### Done`, after `---`, struck through with the date and an optional reason or link.

T5 — Keep `### Done` only when at least one item is closed; otherwise omit it and the `---` separator.

T6 — No automatic numbered lists and no checkboxes. Completion is shown with struck-through text.

T7 — Every new, closed, or dropped item adds a row to `## Change history` and updates `Version` and `Date`.

T8 — The parent link is optional. Omit the `Parent` metadata column and keep `#s-index` in back links when there is no parent; when a parent exists, add `Parent` to metadata and point every back link (including `## Index`) to it.

## Item format

Open item:

```markdown
- <a id="t1"></a>**T1 — Add CSV export.** Export filtered rows from the reports view.
```

Done item:

```markdown
- ~~**T2 — Remove legacy flag.**~~ (done 2026-10-21).
```

Dropped item:

```markdown
- ~~**T3 — Support XML import.**~~ (dropped 2026-10-21, out of scope).
```
