PANDIT Website v1
=================

This package is the first connected PANDIT web frontend/CMS.

FILES
-----
index.html       Public home page
articles.html    Published article list
article.html     Bilingual article reader
scriptures.html  Verified Unicode scripture reader + browser text-to-speech
dictionary.html  Dictionary status page
editor.html      Private article editor
config.js        Supabase project URL + publishable key (safe for browser use)
common.js        Shared REST helper
styles.css       Site styles
assets/          PANDIT selected logo and article image assets

BACKEND
-------
The connected backend is the existing PANDIT Supabase PostgreSQL project.

Backend migration installed:
  pandit_web_cms_v1

It adds:
- editor_users
- single-use editor enrollment
- article_edit_revisions
- controlled article-save RPC
- public read policies for published articles
- public read policies for verified/public scriptures

IMPORTANT
---------
The Supabase publishable key in config.js is intentionally browser-safe.
No service-role key or database password is included.

Vachanamrut is intentionally not public yet. Its 262 canonical passage records
are registered but the Gujarati text import is incomplete.

For local testing, keep all files together and open index.html.
For production hosting, deploy this folder to a normal static web host. The
Supabase database/API remains the backend.

VERSION 1.1
- Shikshapatri uses 8 section navigation blocks.
- Section click loads all shloks in that section.
- Vachanamrut uses collapsible prakaran > individual Vachanamrut hierarchy.
- Read Aloud reads visible pane blocks sequentially, highlights them, and requires a matching language voice.
