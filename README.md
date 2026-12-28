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

The standalone project website is built from `site/` and is deployed with GitHub Pages through the workflow in `.github/workflows/pages.yml`.

- Expected URL: https://uq3095-rgb.github.io/claude-code-plugin-suite/
- The first deployment requires GitHub Pages to be enabled with **GitHub Actions** as the build and deployment source in repository Settings → Pages.
- The workflow deploys the static site on changes under `site/` or to the workflow itself.
