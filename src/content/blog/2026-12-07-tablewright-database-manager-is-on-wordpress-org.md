---
title: "Tablewright Database Manager is on WordPress.org"
description: "Install Tablewright 0.16.5 to see what fills your WordPress database and which plugin left it. Most cleanups go to a trash you can restore from."
pubDate: 2026-12-07
author: "Harun R. Rayhan"
tags: ["wordpress", "database", "woocommerce"]
seoKeywords: ["WordPress database cleaner", "find plugin leftovers in database", "clean wp_options autoload"]
seoCategory: "WordPress database"
---

Tablewright Database Manager is in the [WordPress.org plugin directory](https://wordpress.org/plugins/tablewright-database-manager/). Version 0.16.5 is the release you install. It's free, and there's no paid version.

After you activate it, open **Tablewright** in the admin menu and press **Scan**. Activation doesn't scan anything, and the scan only reads. It looks at your database and the PHP files of the plugins and themes you have installed. Nothing leaves your server.

The results list options and tables biggest first. Rows that share a prefix become one line, so 3,000 cache options from one plugin read as a single row with a count and a size. Post, comment, term and user meta get the same treatment, key by key.

Each group gets an owner and the evidence for it: WordPress core, an active or inactive plugin or theme, a plugin you removed, or nothing installed at all. If an installed plugin might still use a name, Tablewright says to review it instead of calling it leftover.

When you clean something, you see the count first. Options, meta rows, cron events and leftover tables go to a trash for 30 days, and Restore puts them back, autoload flag included. Leftover tables are renamed, not dropped. A few cleanups can't be undone, like expired transients and old revisions, and their buttons say so before you confirm.

On a WooCommerce store it can also clear old checkout drafts, failed, cancelled and pending orders, and expired sessions. Orders that were ever paid, refunded or part of a subscription are never offered. It works with custom order tables.

Every cleanup also has a `wp tablewright` command, which only reports what it would do until you add `--yes`.

The [product page](/plugins/tablewright-database-manager/) explains how we tested it against the 200 most popular plugins and how it [compares](/plugins/tablewright-database-manager/#compare) with other database cleaners. The [directory listing](https://wordpress.org/plugins/tablewright-database-manager/#description) has the readme and the changelog.
