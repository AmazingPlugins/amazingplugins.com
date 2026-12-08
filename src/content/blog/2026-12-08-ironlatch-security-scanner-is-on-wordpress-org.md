---
title: "Ironlatch Security Scanner is on WordPress.org"
description: "Ironlatch Security Scanner checks your WordPress security settings and scans files locally. Each finding shows its evidence. Nothing changes without approval."
pubDate: 2026-12-08
author: "Harun R. Rayhan"
tags: ["wordpress", "security"]
seoKeywords: ["WordPress security plugin", "WordPress malware scan plugin", "WordPress file integrity check"]
seoCategory: "WordPress security"
---

Ironlatch Security Scanner is in the [WordPress.org plugin directory](https://wordpress.org/plugins/ironlatch-security-scanner/). Version 0.1.12 is the release you install, and it's free. The listing has been up since November 10. This is our first write-up of it here.

After you activate it, open **Security Scanner** in the admin menu and press **Scan**. Every protection is off until you turn it on, and nothing scans until you press the button the first time. After that, the scan repeats once a day. The one thing that runs from the start is a REST request watch. It records matches on your server and blocks nothing.

One scan covers three things:

- **Hardening checks.** HTTPS, WordPress updates, the admin login, debug display, the theme and plugin file editor, and login monitoring. Results are sorted into tabs, and each finding says what to open next.
- **A malware scan.** 63 local rules look for code shaped like web shells and injected malware in plugins, themes, uploads and mu-plugins. A hit names the file, the line and the rule. It's suspected code, not proof, and nothing gets deleted.
- **File integrity.** WordPress core and WordPress.org plugin files are compared with the published checksums, and up to three WordPress.org themes with their release ZIP. A changed file differs from the release, which doesn't make it malware.

A passing check only means that check didn't find the problem it looks for. It doesn't show the site is clean.

You can turn on login protection (sign-in attempt limits, emailed sign-in codes, a hidden bot field, breached-password checks) and traffic controls (block lists, a live request log, REST rate controls, manual network rules). Each blocking control stays off until you save it, and WP-CLI commands can turn them off if you lock yourself out.

The scans run on your server. Outside services are used only for the features that need them: WordPress.org for checksums, WPVulnerability after you turn on vulnerability checks, and Pwned Passwords after you turn on the password check. The readme lists exactly what each one receives.

On WordPress 6.9 or newer, with the official MCP Adapter plugin, an administrator can let an AI agent list findings, run the local hardening checks and propose a sign-in limit change. This is off by default. A proposal changes nothing until an administrator approves it in wp-admin.

It's an early version, so here is what it doesn't do. It has no maintained malware signature feed; its rules update with plugin releases. It doesn't remove malware or change plugin, theme or core files, so when a file differs from its release you reinstall that plugin, theme or WordPress. Scheduled scans run on WP-Cron, so a quiet site may run them late.

The [product page](/plugins/ironlatch-security-scanner/) has the full list. If you're choosing between plugins, we compared it with [Wordfence Free](/compare/ironlatch-security-scanner-vs-wordfence/) and [Custonis](/compare/ironlatch-security-scanner-vs-custonis/) from their documentation. The [WordPress security checklist](/wordpress-security/) covers steps that help on any site, and the [directory listing](https://wordpress.org/plugins/ironlatch-security-scanner/#description) has the readme and changelog.
