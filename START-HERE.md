# Start here — AI-Master-Skills

This is the built-in onboarding prompt for an AI agent assisting a new user. The user does not need a separate prompt file from the maintainer. Read these instructions when setting up or using the library.

## AIES v2.0 master instruction

Before substantial work, discover and read [`AIES.md`](AIES.md) in the repository root. It is the single canonical source of the AIES v2.0 adaptive intelligence and execution system: thinking frameworks, reasoning depth, capability and skill selection, planning, execution, verification, and delivery. The concise bootstrap in [AGENTS.md](AGENTS.md) directs agents to load it on demand; it is not duplicated across files.


## 1. Set up for ordinary work

Identify the selected project and agent host. Confirm the library root and record its Git commit if available. Read [AGENTS.md](AGENTS.md) and [the universal operating guide](docs/operating-guide.md). Check requirements and the repository's license/provenance notes before installation or redistribution. Preview any setup actions and obtain approval before changes or commands requiring it. Use metadata-first discovery and only relevant reviewed capabilities. Do not assume all archived resources can be executed or installed.

## 2. Optional one-time project onboarding

Ask once during setup: "Would you like to enable the optional learning beta for this project? It helps identify missing capabilities, mistakes and useful solutions during normal work. Observations stay local; public GitHub feedback requires your separate approval. You can disable it at any time."

If declined or no answer, do normal work without feedback collection. Do not infer consent from a clone or a previous project. If approved, explain the exact project and proposed persistence mechanism before modifying it. Use existing host-supported project instructions; append only a clearly bounded, removable block with permission. Preserve user instructions. If the project is separate from this library, use the actual verified local library path in that rule, not a guessed path. The rule must be specific to this project and load the local feedback skill. Use the host's actual supported instruction mechanism (e.g. AGENTS.md or a host-specific project instruction file); verify whether a fresh session loads it. If the host has no persistent project instructions, explain the need to load the skill explicitly on each new relevant session. Do not claim automatic activation when it is not tested.

Suggested project instruction (adapt the path and record user approval locally, without publishing private paths):

    # BEGIN AI-Master-Skills learning beta (project only)
    This project owner has opted in to the optional feedback beta.
    During ordinary work, at a material failure or meaningful task milestone,
    read the approved local AI-Master-Skills docs/collective-learning/SKILL.md
    and follow it. Report only genuine reusable observations. Keep data local
    unless the owner explicitly approves the exact public submission.
    A user may disable this rule at any time.
    # END AI-Master-Skills learning beta

Do not add this block to a shared project repository without separate permission; use a host-supported local-only project instruction mechanism where available. If none exists, use an explicit session reference instead. Confirm the actual activation and explain how to remove only the managed block.

## 3. Optional native observation

For Antigravity, the existing [Experience Engine controlled beta](docs/experience-engine-beta.md) supports separate, explicit project-scoped hook opt-in. Read its guide before running its documented commands; the active workspace must be the selected project. Preserve existing rules and hooks. Do not assume other hosts have native observation or install hooks globally. The feedback skill works as a task-milestone instruction where the host supports it; it is not an observer or daemon.

## 4. Learn while working

Follow [SKILL.md](docs/collective-learning/SKILL.md) and [REPORT-TEMPLATE.md](docs/collective-learning/REPORT-TEMPLATE.md). The agent drafts a useful report from evidence, not a generic questionnaire. No meaningful learning means no report. Keep feedback local until explicit approval of the exact public text. After approval, use the contributor's authorized GitHub CLI or connector, or provide the draft for manual submission. Destination: https://github.com/Nova1Himanshu/AI-Master-Skills/issues. No separate maintainer credentials, collaborator access or fork is needed for ordinary public issues.

## 5. Approved updates and stopping

Use the existing catalog and portability procedures to preview changes. Check the upstream version with permission and apply reviewed updates only when authorized; do not overwrite local edits or execute downloaded code automatically. Automatic cross-user synchronization is not implemented in this beta. To stop, remove the project-specific instruction with permission and, if used, follow the Experience Engine disable/delete guide. No background reporting is promised.

Maintainers: [triage and improve the library](docs/collective-learning/MAINTAINER-PROMPT.md).
