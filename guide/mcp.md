---
title: MCP server for AI clients
description: Connect Cursor, Claude Code, or Codex to OpenKey MCP. Agents can save project secrets to your unlocked vault without reading stored secret values.
---

# MCP

OpenKey MCP lets AI clients such as Cursor, Claude Code, and Codex store project secrets in your unlocked vault. It follows the same idea as 1Password Environments MCP: the agent can create Environments and save secrets, but OpenKey does **not** return stored secret values to the model.

Requires **Node.js 20+**, an unlocked OpenKey app on this machine, and MCP enabled in the app.

## Security model

- Vault encryption stays on the device.
- MCP talks to the unlocked app over a **restricted local token** (`openkey-mcp.token`).
- That token cannot dump logins, cards, or secret values.
- The first MCP connection, Environment access, and `.env` write show an approval prompt in OpenKey.
- Approvals last until the vault locks.
- `list_secrets` returns names only.
- `append_secrets` accepts values so they can be stored. After that, MCP will not give those values back.

If a secret was previously stored in plaintext, chat logs, or git, rotate it after moving it into OpenKey.

## Enable MCP

1. Unlock OpenKey.
2. Open **Settings → Data → MCP**.
3. Turn on **Integrate with MCP clients**.

## Install

```bash
npm install -g openkey-mcp
```

## Configure your client

```json
{
  "mcpServers": {
    "openkey": {
      "command": "openkey-mcp"
    }
  }
}
```

Keep the OpenKey vault unlocked while the client is connected.

## Tools

| Tool | Description |
| --- | --- |
| `authenticate` | Authorize this MCP client in OpenKey |
| `list_environments` | List Environment names |
| `create_environment` | Create an Environment |
| `rename_environment` | Rename an Environment |
| `list_secrets` | List secret names in an Environment |
| `append_secrets` | Store or update secrets |
| `create_local_env_file` | Write a local `.env` file after approval |
| `list_local_env_files` | List `.env` files written by OpenKey MCP |

Environments map to **Secrets → device** collections in the app.

`create_local_env_file` writes values to disk so local tools can run. Do not paste that file into chat. OpenKey adds the filename to `.gitignore` when the directory is a git repository.

## Example prompts

- “List my OpenKey Environments”
- “Create an Environment called my-app”
- “Show the secret names in my-app”
- “Save GITHUB_TOKEN in my-app”
- “Create a local .env file for my-app”

See also: [CLI](./cli), [Security](./security).
