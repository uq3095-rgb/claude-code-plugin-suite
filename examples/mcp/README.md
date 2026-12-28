# Optional MCP configuration

No MCP server is enabled by default. Add one only for a concrete integration requirement.

Before enabling an MCP server:
1. Verify publisher, source repository, release provenance, and permissions.
2. Prefer local stdio or a trusted HTTPS endpoint; avoid arbitrary remote endpoints.
3. Grant the narrowest filesystem/network scope.
4. Store credentials in environment variables or the host secret store; never commit tokens or `.env` files.
5. Document tools, data accessed, network destinations, and read/write behavior.
6. Test in a disposable project before using production data.

Create the root `.mcp.json` only after selecting and reviewing a specific server. Consult official Claude Code MCP documentation for the current schema.
