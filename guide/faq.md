---
title: FAQ and troubleshooting
description: "OpenKey FAQ: master password recovery, server admin limits, Nearby troubleshooting, and other common setup questions for the self-hosted vault."
---

# FAQ & troubleshooting

Short answers to common questions. Deeper background: [Security](./security), [Server setup](./server), [Using the app](./app), [Nearby](./nearby), [Browser extension](./extension), [CLI](./cli).

## Master password & recovery

### I forgot my master password. Can I recover the vault?

**No.** OpenKey is zero-knowledge: the server never sees the master password or plaintext vault key. Without the password (and any device that still has an unlocked session or encrypted local backup you can unlock), ciphertext is unrecoverable.

Keep a strong unique master password and at least one encrypted local backup (`.okbak`) or export offline.

### Can the server admin reset my password?

No. Admins can delete or withhold ciphertext and observe metadata (email, sizes, timings). They cannot decrypt your vault or set a new master password for you.

### How do I change my master password?

In the app, use the account / security flow that rotates credentials (`/auth/rekey` on the server). The vault key itself stays the same; only the auth hash and wrapped vault key on the server are updated. Sync other devices afterward with the **new** master password.

## Sync & server

### Sync fails or login returns an error

1. Confirm `http(s)://your-host/health` returns healthy.
2. Use the **exact** same server URL on every client (trailing slash is fine; prefer HTTPS in production).
3. Check `JWT_SECRET` is set (≥ 32 chars, not a placeholder) — the API will refuse to start otherwise.
4. Check `CORS_ORIGINS` includes your extension / web origins if you use them (**never `*`**).
5. Auth endpoints are **rate-limited** per IP (`AUTH_RATE_LIMIT_*`). Wait a minute and retry after many failed logins.
6. Register once on the first device; on other devices **login** with the same email + master password, then **Sync now**.

### Phone cannot reach `http://localhost:8000`

`localhost` on the phone is the phone itself. Use your computer’s LAN IP (`http://192.168.x.x:8000`) on the same Wi‑Fi, or expose HTTPS via a reverse proxy / tunnel. Cleartext HTTP may be blocked on mobile — prefer HTTPS for anything beyond local debugging.

### Two devices show different vault contents after sync

Sync is **last-write-wins by revision**, not a CRDT. Concurrent edits can overwrite. Pull/push again after editing on one device at a time. Nearby LAN sync uses the same LWW rule.

### How do I delete my server account?

Clients call authenticated `POST /auth/delete` after re-proving the current `auth_hash`. That permanently removes server-side ciphertext. **Local vaults on devices are unaffected** — delete or wipe them separately if needed.

## App & Pro

### What is free vs Pro?

See the matrix in [Using the app](./app#free-vs-openkey-pro). Short version: free includes the full vault, server sync, export, and encrypted backups; Pro unlocks Nearby, organizations/sharing, attachments, and custom icons. A 14-day Pro trial is available after the vault is in use.

### Nearby does not find the other device (Pro)

1. Both devices on the same Wi‑Fi (not guest/client isolation). For merge sync: both unlocked with **Settings → Nearby devices** started. For setup clone: source unlocked and advertising; new device on **Nearby device**.
2. Allow local-network / firewall prompts (UDP/TCP **47821**, TCP **47822**). Disable VPN / private relay temporarily.
3. On macOS, allow firewall dial-back if the peer cannot connect inbound.
4. For merge sync: pair by tapping a discovered peer, then **Link vault** (same vault key fingerprint). Full guide: [Nearby](./nearby).
5. Optional **Trusted networks only**: add your SSID or Nearby pauses on unknown networks.
6. Store-IAP platforms (Android / iOS / macOS) ignore **LAN Pro** from peers — buy/restore Pro on that store if required.

### How do I copy my vault to a new device without a server or backup file?

On the new device choose **Nearby device** at first-run. On the existing device unlock and start **Settings → Nearby devices**. Tap the peer → confirm → unlock with the **same master password**. That is a one-shot **vault clone**, not Link vault merge sync. Details: [Nearby → Copy vault at setup](./nearby#copy-vault-at-setup-vault-clone).

### How do I send one password to another device on the LAN?

After pairing (Pro), use **Send to device** on the entry or from Nearby peer actions. That pushes one entry over the LAN session without waiting for a full vault sync. Details: [Nearby → Send an entry](./nearby#send-an-entry).

### Autofill / passkeys do not appear

Enable OpenKey as the system password & passkey provider under **Settings → Security**, then unlock the vault. On iOS/macOS grant OS permission prompts. Restart the browser or target app after changing providers. On Android, OpenKey can also offer a generated password and branded datasets in the Autofill picker, plus inline vs popup and biometric-before-fill.

### Which Linux package should I install?

- **AppImage** — any glibc distro (`chmod +x`, then run). Recommended default.
- **`.deb`** — Debian, Ubuntu, Mint, Pop!_OS.
- **`.rpm`** — Fedora, RHEL, Rocky, Alma, openSUSE.
- **`.tar.gz`** — portable; Arch users can `makepkg -si` with the bundled `PKGBUILD`.
- **Flathub / Snap** — when the listing is live (`com.openselfhosting.openkey` / `openkey`).

Details: [Download → Linux](./download#linux).

### How do I use the CLI from Termux on Android?

Unlock the vault → **Settings → Data → Termux / CLI** → install Node, `npm install -g openkey-cli`, then export `OPENKEY_NATIVE_PORT` and `OPENKEY_NATIVE_TOKEN` from that sheet and run `openkey status`. Guide: [CLI → Android (Termux)](./cli#android-termux).

### What is the extension fill shortcut?

`Ctrl+Shift+L` on Windows/Linux, `⌘⇧L` on macOS. Remap under the browser’s extension keyboard shortcuts if needed. See [Browser extension](./extension#keyboard-shortcut).

### Import worked but export is locked

**Import, export, and encrypted `.okbak` backups are free.** Walkthrough: [Import & export](./import-export).

### How do attachments work?

**Pro.** Open a login → add an encrypted attachment (about **20 MB** max). In the app you can preview images, text, and audio; video plays in-app on Android / iOS / macOS when supported. Attachments sync as ciphertext through your server (optional `content_type` metadata). OpenKey JSON export includes metadata only — use `.okbak` or [Nearby vault clone](./nearby#copy-vault-at-setup-vault-clone) for a full vault including attachment blobs. The [browser extension](./extension) lists and downloads attachments in standalone mode (preview/add in the app).

### How do I add TOTP / authenticator codes?

On an entry, add an authenticator secret or `otpauth` URI, or **scan the QR** from the site’s 2FA setup. Codes appear when the vault is unlocked; system Autofill / the extension can fill where supported.

### Can collections be nested?

Yes — folders can contain other folders (`parent` relationship). Nested logins are included in autofill and the desktop bridge.

### Do deleted items disappear immediately on other devices?

Soft-deleted items sync as **tombstones** until peers catch up. Last-write-wins uses per-item `revision` — concurrent edits can still overwrite.

### How do organizations and shares work?

Pro + same self-hosted server. Publish identity keys, then invite to an org or share an entry snapshot. Details: [Sharing & organizations](./sharing).

### How do biometrics / auto-lock work?

Under **Settings → Security** you can enable biometric unlock (platform-dependent) and related lock protections. Prefer locking when idle on shared machines. Biometrics wrap the vault key on device — they do not replace a strong master password.

## Browser extension

### Extension cannot talk to the desktop app

1. Unlock the desktop vault and leave it unlocked.
2. Open **Settings → Security** (Autofill) and **Settings → Data → Browser extension** on macOS so the native host registers.
3. Chromium: write the unpacked extension ID to the platform file (see [Browser extension](./extension)), then re-open Autofill.
4. Choose **Use desktop app** in the extension.
5. macOS needs Python 3 on `PATH` for the host script.

### Standalone unlock fails against my server

Confirm prelogin works: email must already be registered. Same master password as the app. Server URL must be reachable from the browser (CORS / HTTPS). Check the Options page for the URL and try `/health` in a normal tab.

### Passkeys fall back to the browser authenticator

That is expected when you pick **Use browser** in the confirm dialog, or when the extension vault is locked. Unlock the extension (standalone) to store/use OpenKey passkeys.

## CLI

### `openkey secret …` says unlock the app

Vault commands need either an **unlocked desktop app** (native bridge) or `eval $(openkey unlock)` after `login`. Run `openkey status` to see bridge / session state.

### Session expired

Default lock is 15 minutes (`openkey config set-lock`). Run `eval $(openkey unlock)` again. Prefer the interactive password prompt over `OPENKEY_PASSWORD` on personal machines.

## Security / privacy

### Where is Autofill in the app?

Under **Settings → Security** — there is no separate Autofill page. Toggle the system password/passkey provider there. OpenKey does **not** send passwords to Have I Been Pwned or run a Password health screen.

### Is Nearby a backup?

No. Merge sync moves ciphertext on the LAN between paired, vault-linked devices. **Vault clone** at setup is a one-shot full copy onto a new device — useful for migration, still not a substitute for offline encrypted `.okbak` backups.

## Still stuck?

1. Capture the failing client (app / extension / CLI) and approximate time.
2. Check server logs (`docker compose logs -f api`) and `/health`.
3. Report security issues privately — **security@openselfhosting.com** or a private advisory under [OpenSelfHosting](https://github.com/OpenSelfHosting). See [Security → Reporting](./security#reporting-vulnerabilities).
4. For product bugs, open an issue under [OpenSelfHosting](https://github.com/OpenSelfHosting) with package name and version.

Next: [Nearby](./nearby) · [Server setup](./server) · [Security](./security) · [Download](./download)
