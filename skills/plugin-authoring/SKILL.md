---
name: plugin-authoring
description: Create, extend, or validate Claude Code plugins and marketplaces using the official plugin structure. Use when packaging skills, agents, hooks, MCP servers, or distributing plugins.
---

# Claude Code Plugin Authoring

## Design principles
- Keep the plugin's scope narrow and components independently useful.
- Put the plugin manifest at `.claude-plugin/plugin.json`.
- Put each skill in its own directory with a `SKILL.md` containing YAML frontmatter (`name`, `description`).
- Put subagents in `agents/` with explicit role, scope, and tool boundaries.
- Put hooks in `hooks/hooks.json`; prefer informational or validation-only hooks.
- Configure MCP only for a real integration. Use narrow scopes and environment-based credentials, never literals.
- For a marketplace, provide `.claude-plugin/marketplace.json` with a plugin source directory.

## Validation checklist
1. Parse every JSON manifest and hook configuration.
2. Check plugin name/version consistency.
3. Confirm referenced skills, agents, hook scripts, and examples exist.
4. Check required script permissions.
5. Scan for accidentally committed secrets and private URLs.
6. Verify installation with Claude Code `/plugin` UI or CLI.
7. Distinguish static validation from runtime installation tests.

## Safety
Never describe a plugin as installed merely because its repository exists. Installation requires a Claude Code environment and user-selected scope. Plugin behavior remains subject to host permissions, tool availability, and policies.
