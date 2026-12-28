#!/usr/bin/env node
const version = "0.1.0";
process.stdout.write(JSON.stringify({hookSpecificOutput:{hookEventName:"SessionStart",additionalContext:`Claude Code Plugin Suite v${version} loaded. Repository and security review skills are available; inspect before modifying files.`}}));
