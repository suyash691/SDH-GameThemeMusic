# Game Theme Music

[![Build](https://github.com/suyash691/SDH-GameThemeMusic/actions/workflows/build.yml/badge.svg)](https://github.com/suyash691/SDH-GameThemeMusic/actions/workflows/build.yml)
[![codecov](https://codecov.io/gh/suyash691/SDH-GameThemeMusic/graph/badge.svg)](https://codecov.io/gh/suyash691/SDH-GameThemeMusic)

Play theme songs on your game pages. Compatible with the [AudioLoader](https://github.com/EMERALD0874/SDH-AudioLoader) plugin (AudioLoader version >= 1.5.0).

## How it works

This plugin will find a game's theme music based on the game's name and play it in the background. It searches multiple sources in order:

1. **KHInsider** — searches the game soundtrack database (100K+ soundtracks)
2. **YouTube** — falls back to YouTube via yt-dlp

An internet connection is required. It also supports non-Steam games.

To change the song, open a game's page, open the Quick Access menu and press **Change music for <game>** in the plugin's panel. The same panel has a **Diagnostics** row that shows whether the plugin is hooked into the current Steam build.

## Installation

This plugin requires [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader).

Install from the Decky plugin store, or download the latest release zip and install via Decky settings.

On Steam Beta? The [nightly pre-release](https://github.com/suyash691/SDH-GameThemeMusic/releases/tag/nightly) is built from every push to `main`.

## Surviving Steam and Decky updates

Steam's UI has no public API, so the plugin only touches what is stable:

- Decky's exported API (`routerHook`, `@decky/ui` components, `Navigation`) and `SteamClient` / `appStore`.
- No webpack or ES-module scanning, no matching of minified source, no React fiber fields, no prototype patches, no CSS class lookups.

The single Steam-facing hook lives in `src/lib/patchLibraryApp.tsx` and reports to the Diagnostics row. yt-dlp updates itself on the Deck (`yt-dlp -U`, daily); the bundled copy and the npm dependencies are bumped by scheduled workflows and merged automatically when the build passes.
