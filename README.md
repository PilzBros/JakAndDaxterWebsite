# Jak and Daxter Website Archive

This repo has an unofficial recreation of the websites for *Jak and Daxter: The Precursor Legacy* (2001). We rebuilt each site from Internet Archive (Wayback Machine) captures.

| Site | Host | Original sites | Official dates |
| --- | --- | --- | --- |
| `jakanddaxter` | [jak.pilzbros.com](https://jak.pilzbros.com) | `jakanddaxterlegend.com` (Europe, 11 languages), `naughtydog.com/jak_n_dax/` (Naughty Dog), `jnd.scek.co.kr` (Korea), `boardsus.playstation.com` (message boards) | December 2001 to 2004 (online with no change until 2015); message boards 2002 to 2010 |

Naughty Dog developed the game. Sony Computer Entertainment published it. Sony Computer Entertainment and Naughty Dog do not host or endorse this archive.

## What the site shows

The three original sites and the message boards are on one host:

| Folder | Original site | Contents |
| --- | --- | --- |
| `/` | `jakanddaxterlegend.com` | The European site, with a folder for each language (`/en/`, `/de/`, `/fr/` and more). |
| `/naughtydog/` | `naughtydog.com/jak_n_dax/` and `naughtydog.com/jak1/` | The Naughty Dog "making of" site. |
| `/korea/` | `jnd.scek.co.kr` | The Korean site. |
| `/forums/` | `boardsus.playstation.com` | The Sony PlayStation.com message boards for Jak and Daxter, Jak II, Jak 3 and Jak X (`/forums/jakanddaxter/`, `/forums/jak2/`, `/forums/jak3/`, `/forums/jakx/`). |

- Each page shows its latest real capture from the official dates. Maintenance, redirect, error, parked and spam captures are not real pages.
- The PAGE HISTORY bar below the archive notice gives each distinct older capture of a page. The list of all versions is at `/history/`.
- The pages keep their original addresses. The pages of the Naughty Dog site and the Korean site are in their folders. The build changes their links to match.
- The language versions of each European page link to each other with `hreflang` tags.
- Flash files play with Ruffle, an open-source Flash player.
- The European "past" and "future" sections were pop-up windows of 700 x 500 pixels. On this site they open in the same window. They keep their size and show in the middle of the window.
- The European site and the Naughty Dog site use frame sets. Each frame set has a thin archive notice row at the top. The pages in its frames do not show their own notice, so that the small frames stay readable. When you open such a page alone, it shows the full notice and the PAGE HISTORY bar.
- The text boxes of the European site used a script for Internet Explorer 4 and Netscape 4 only. A small style sheet in the build shows their text in a box that scrolls. The recovered files do not change.
- The European site stayed online with no change until 2015. Some pages have captures only from 2005 or later. Thus the site uses the captures until 2015. The domain was spam from 2016.
- The message boards were at addresses with a query string, for example `message?board.id=jak3&message.id=123`. On this site, each board page has its own folder, for example `/forums/jak3/message/123/`. The build changes the links to match. The start page of the boards is `/forums/`.
- Links on the boards to threads that the Internet Archive does not have are not links. Their text stays. Links to the other Sony boards go to the Wayback Machine.
- The board posts are as the players wrote them. We did not change the text.
- [MISSING.md](sites/jakanddaxter/MISSING.md) lists the content that we could not recover.

## Repo layout

```
social-preview.png       repo picture and share image (1280 x 640), from the art of the European home page
kit/                     pinned copy of WaybackSiteKit (do not edit)
sites/
  jakanddaxter/
    site.toml            settings of the site
    layouts/             home page, start page of the message boards and 404 page
    content/             Hugo section of the start page of the message boards
    static/              recovered files and query pages, at their original paths
    captures/            each distinct capture of each text page, unchanged
    versions.json        the version list of each page
    manifest.json        original address, capture time and SHA-256 of each file in static/
    cdx/                 saved capture index (CDX) of the three sites and of the files that the board pages use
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

## Rights

Jak and Daxter is a trademark of Sony Computer Entertainment. The recovered pages, images and files belong to their owners. This repo keeps them only to preserve the old websites.
