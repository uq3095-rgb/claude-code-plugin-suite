# Claude Code Plugin Suite

A standalone Claude Code plugin and marketplace starter focused on repeatable engineering workflows. It is intentionally conservative: no credentials, no remote MCP endpoints, and no destructive automation are enabled by default.

## Included

- **Skills**: `repository-audit` for evidence-backed repository audits; `plugin-authoring` for plugin packaging and validation.
- **Agents**: `engineering-reviewer` for implementation reviews; `security-reviewer` for trust boundaries, secrets, permissions, and unsafe execution.
- **Hook**: informational `SessionStart` notice; it does not inspect or modify project files.
- **Marketplace**: one-plugin marketplace in `.claude-plugin/marketplace.json`.

## Install from GitHub

```text
/plugin marketplace add uq3095-rgb/claude-code-plugin-suite
/plugin install claude-code-plugin-suite@claude-code-plugin-suite-marketplace
```

Or from a local checkout:

```text
/plugin marketplace add ./claude-code-plugin-suite
/plugin install claude-code-plugin-suite@claude-code-plugin-suite-marketplace
```

Verify in Claude Code with `/plugin`, `/skills`, and `/agents`. Choose the install scope in Claude Code. This repository does not install itself into your local environment.

## Development checks

Requires Node.js 20 or later; no third-party dependencies.

```bash
npm test
npm run validate
```

## Security

- No API keys, tokens, or passwords are included.
- No MCP server is enabled by default. See `examples/mcp/README.md` before configuring one.
- Skills and agents instruct Claude to inspect before modifying files and to report unverified assumptions.

## Structure

```text
.claude-plugin/  agents/  hooks/  scripts/  skills/  examples/  test/
```

MIT License. See `LICENSE`.


## Website

The standalone bilingual website lives in `site/` and is deployed as a Render Static Site.

- Public URL: https://claude-code-plugin-suite.onrender.com
- Render service: `claude-code-plugin-suite` (static site, branch `main`, root directory `site/`).
- Auto-deploy is enabled for updates to the configured branch.
