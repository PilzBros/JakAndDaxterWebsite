# Jak and Daxter Website Archive

This repo has an unofficial recreation of the websites for *Jak and Daxter: The Precursor Legacy* (2001). We rebuilt each site from Internet Archive (Wayback Machine) captures.

| Site | Host | Original sites | Official dates |
| --- | --- | --- | --- |
| `jakanddaxter` | [jakanddaxter.pilzbros.com](https://jakanddaxter.pilzbros.com) | `jakanddaxterlegend.com` (Europe, 11 languages), `naughtydog.com/jak_n_dax/` (Naughty Dog), `jnd.scek.co.kr` (Korea) | December 2001 to 2004 (online with no change until 2015) |

Naughty Dog developed the game. Sony Computer Entertainment published it. Sony Computer Entertainment and Naughty Dog do not host or endorse this archive.

## What the site shows

The three original sites are on one host:

| Folder | Original site | Contents |
| --- | --- | --- |
| `/` | `jakanddaxterlegend.com` | The European site, with a folder for each language (`/en/`, `/de/`, `/fr/` and more). |
| `/naughtydog/` | `naughtydog.com/jak_n_dax/` and `naughtydog.com/jak1/` | The Naughty Dog "making of" site. |
| `/korea/` | `jnd.scek.co.kr` | The Korean site. |

- Each page shows its latest real capture from the official dates. Maintenance, redirect, error, parked and spam captures are not real pages.
- The PAGE HISTORY bar below the archive notice gives each distinct older capture of a page. The list of all versions is at `/history/`.
- The pages keep their original addresses. The pages of the Naughty Dog site and the Korean site are in their folders. The build changes their links to match.
- The language versions of each European page link to each other with `hreflang` tags.
- Flash files play with Ruffle, an open-source Flash player.
- The European "past" and "future" sections were pop-up windows of 700 x 500 pixels. On this site they open in the same window. They keep their size and show in the middle of the window.
- The European site and the Naughty Dog site use frame sets. Each frame set has a thin archive notice row at the top. The pages in its frames do not show their own notice, so that the small frames stay readable. When you open such a page alone, it shows the full notice and the PAGE HISTORY bar.
- The text boxes of the European site used a script for Internet Explorer 4 and Netscape 4 only. A small style sheet in the build shows their text in a box that scrolls. The recovered files do not change.
- The European site stayed online with no change until 2015. Some pages have captures only from 2005 or later. Thus the site uses the captures until 2015. The domain was spam from 2016.
- [MISSING.md](sites/jakanddaxter/MISSING.md) lists the content that we could not recover.

## Repo layout

```
.commit-identity         the allowed commit author
social-preview.png       repo picture and share image (1280 x 640), from the art of the European home page
kit/                     pinned copy of WaybackSiteKit (do not edit)
sites/
  jakanddaxter/
    site.toml            settings of the site
    layouts/             home page and 404 page
    static/              recovered files and query pages, at their original paths
    captures/            each distinct capture of each text page, unchanged
    versions.json        the version list of each page
    manifest.json        original address, capture time and SHA-256 of each file in static/
    cdx/                 saved capture index (CDX) of the three sites
    MISSING.md           content that we could not recover, and why
    known_missing.txt    links that the link check accepts as known gaps
```

## Build

You need Python 3.11 or later and Hugo 0.131.0 or later.

1. Go to the root of the repo.
2. Do this command:

   ```bash
   bash kit/build.sh jakanddaxter
   ```

3. The output is in `sites/jakanddaxter/public`.

> **WARNING:** Do not deploy the output of Hugo alone. That output does not have the archive notice, the PAGE HISTORY bar or the latest captures.

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Project name | `jakanddaxter` |
| Build command | `bash kit/build.sh jakanddaxter` |
| Build output directory | `sites/jakanddaxter/public` |
| Environment variables | `HUGO_VERSION=0.131.0`, `PYTHON_VERSION=3.11` |
| Build watch paths | `sites/jakanddaxter/*`, `kit/*` |
| Custom domain | `jakanddaxter.pilzbros.com` |

## Get the data again

The kit README tells how to get the captures. These are the steps for this site:

1. Set `WSK_RAW_STORE` and the NordVPN service credentials.
2. Do these commands:

   ```bash
   bash kit/wsk.sh cdx jakanddaxter
   bash kit/wsk.sh download jakanddaxter --mime any
   bash kit/wsk.sh make_versions jakanddaxter
   bash kit/wsk.sh place jakanddaxter
   bash kit/wsk.sh requisites jakanddaxter
   bash kit/wsk.sh download jakanddaxter --mime any
   bash kit/wsk.sh place jakanddaxter
   ```

## Commit rules

Install the commit hook one time in each clone:

```bash
bash kit/install_hooks.sh
```

The hook refuses a commit with the wrong author, a `Co-Authored-By` line, a task tracker issue name or the name of an AI tool.

## Rights

Jak and Daxter is a trademark of Sony Computer Entertainment. The recovered pages, images and files belong to their owners. This repo keeps them only to preserve the old websites.
