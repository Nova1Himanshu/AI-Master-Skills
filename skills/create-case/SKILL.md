---
name: create-case
description: Create and kick off a Paperclip case from a user request, with
  workflow instructions and an initial agent.
---

Use a matching Paperclip checkout or expressly selected instance. Verify the acting identity and authorize any write, publication, or subprocess in context. Shared code references are for inspection; use the full pinned checkout for app-wide commands. [Pinned upstream checkout](https://github.com/paperclipai/paperclip/tree/6678554a5acc0ff9a0c4b412acbab1c5586afec5). [Original native instructions](references/upstream-native-skill.md.txt).


# Create a Case

Read the [case instructions](references/upstream/skills/paperclip/references/cases.md)
before acting. If this skill is installed outside the checkout, locate the
Paperclip repository and read `skills/paperclip/references/cases.md` there.

Follow that guide to create and kick off the user's case using native
`create_case` or its documented REST equivalent. Include a Mermaid
`stateDiagram-v2` map and prose explaining the transitions in the workflow document.

Return the case and primary task links, together with the accepted kickoff state.
