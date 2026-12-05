---
id: project
version: "2.0.0"
status: active
applies-to: [project, plan, specification, architecture, decision]
requires: []
---

# Preset: Project

## Purpose

A document that makes decisions and tracks work: project, plan, specification, architecture, decision log. Supersedes `project-v1`.

## Structure

`<a id="top"></a>`, `# {{TITLE}}`, metadata, `## Index`, `## Legend` (when prefixes are used), and `## Change history` provide the document frame. Every content section (`## Abstract`, `## Context and goal`, `## Decisions made`, `## Open decisions`, `### Todo`, `## References`) is optional: ask the user which ones are needed before writing, and omit any section that is not needed.

```markdown
<a id="top"></a>

# {{TITLE}}

| Version | Date | Status |
| --- | --- | --- |
| 0.1.0 | {{YYYY-MM-DD}} | draft |

<a id="s-abstract"></a>
## Abstract

{{Abstract: at most 30 words. Optional: omit if not needed.}}

[↑ Back to top](#top) · [← Back]({{LINK_PARENT}})

<a id="s-index"></a>
## Index

- [Abstract](#s-abstract)
- [Legend](#s-legend)
- [Context and goal](#s-context-and-goal)
- [Decisions made](#s-decisions-made)
- [Open decisions](#s-open-decisions)
- [References](#s-references)
- [Change history](#s-change-history)

[↑ Back to top](#top)

<a id="s-legend"></a>
## Legend

| Prefix | Meaning | Scope |
| --- | --- | --- |
| DM | Decision made | Decisions made |
| DO | Open decision | Open decisions |
| TD | Todo | Open decisions, Todo |
| RF | Reference | References |

[↑ Back to top](#top) · [← Back]({{LINK_PARENT}})

<a id="s-context-and-goal"></a>
## Context and goal

{{Context, problem, expected outcome. Optional: omit if not needed.}}

[↑ Back to top](#top) · [← Back]({{LINK_PARENT}})

<a id="s-decisions-made"></a>
## Decisions made

- <a id="dm1"></a>**DM1 — {{Title}}.** {{Text}}. Date: {{YYYY-MM-DD}}. Ref.: [RF1](#rf1), [{{document}}]({{link}}).

[↑ Back to top](#top) · [← Back]({{LINK_PARENT}})

<a id="s-open-decisions"></a>
## Open decisions

- <a id="do1"></a>**DO1 — {{Title}}.** {{Text}}.

---

### Todo

- <a id="td1"></a>**TD1 — {{Title}}.** {{Text}}.

[↑ Back to top](#top) · [← Back]({{LINK_PARENT}})

<a id="s-references"></a>
## References

- <a id="rf1"></a>**RF1 — {{Title}}.** [{{text}}]({{link}})

[↑ Back to top](#top) · [← Back]({{LINK_PARENT}})

<a id="s-change-history"></a>
## Change history

| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 0.1.0 | {{YYYY-MM-DD}} | {{AUTHOR}} | Initial version. |

[↑ Back to top](#top) · [← Back]({{LINK_PARENT}})
```

If `Parent` is not set, replace `{{LINK_PARENT}}` with `#s-index` in every navigation line. If `Parent` is set, add the back link to the Index row too.

## Rules

PR1 — Keep the structure order. Project-specific sections go between `## Context and goal` and `## Decisions made`, with an anchor and navigation.

PR2 — `## Abstract`, `## Context and goal`, `## Decisions made`, `## Open decisions`, `### Todo`, and `## References` are optional. Before writing, ask the user which of these sections are needed and omit the rest, along with their `## Index` entries and unused `## Legend` rows. If no prefixed sections are used, omit `## Legend` and its index entry. If `## Abstract` is omitted at the user's choice, note it in `## Constraints` only when local rules require recording core deviations.

PR3 — `## Decisions made` contains only `DM`. Every `DM` has a title, text, date, and references when present.

PR4 — `## Open decisions` contains `DO`. Every `DO` is a single concise item without `Owner`, `Due date`, or `Ref.` sub-bullets. Do not add `Status: open`; the section already defines the state. If a `DO` is blocked, state the blocker in the text.

PR5 — When both `## Open decisions` and `Todo` are included, separate `DO` from `TD` inside `## Open decisions` with a `---` line followed by `### Todo`. If `Todo` is included without `## Open decisions`, render it as `<a id="s-todo"></a>` followed by `## Todo` with an index entry and navigation line.

PR6 — `Todo` contains only `TD`. Every `TD` is a single concise item without `Status`, `Owner`, `Due date`, or `Ref.` sub-bullets.

PR7 — `DM` and `DO` references are Markdown links. Internal references point to `RF#` anchors; external references point to the document.

PR8 — A closed `DO` produces a `DM`. The `DO` stays in the document, struck through, with a link to the `DM`:

`- ~~**DO2 — Title.** Text.~~ → [DM4](#dm4) (2026-10-21).`

PR9 — A completed or cancelled `TD` stays in the document, struck through, with the date and a link to the `DM` or `DO`:

`- ~~**TD2 — Title.**~~ (done 2026-10-21, [DM4](#dm4)).`

PR10 — A superseded `DM` is not struck through. Add `Superseded by [DM5](#dm5).`

PR11 — History is the file chronology: newest change first. Every closure, new decision, or status change adds a row.

PR12 — `## Legend` lists only the prefixes actually used in the document (`DM`, `DO`, `TD`, `RF`, and any project-specific prefixes such as `OB`, `RQ`, `RS`).

PR13 — No automatic numbered lists and no checkboxes. Completion is shown with struck-through text.

PR14 — If the project has a template or directory, apply its rules. Conflicts go in `## Constraints`.

## Item format

Decision made:

```markdown
- <a id="dm1"></a>**DM1 — Adopt OIDC.** Date: 2026-09-12. Ref.: [RF1](#rf1), [RF2](#rf2).
```

Open decision:

```markdown
- <a id="do1"></a>**DO1 — Service token management.** Define how service accounts rotate tokens.
```

Todo:

```markdown
- <a id="td1"></a>**TD1 — Complete the OIDC client inventory.** List all three internal apps and their callbacks.
```

## Example

See `examples/example-project.md`.
