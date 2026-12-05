<div align="center">

<img src="assets/logo.png" alt="Ondo logo" width="112" />

# Ondo

**A fast, native desktop music player for Windows and Linux. Written in Rust.**

Search and stream music, build playlists, bring your playlists over from other apps, and follow along with synced lyrics.

[Features](#features) · [Getting started](#getting-started) · [Importing playlists](#importing-playlists) · [Keyboard shortcuts](#keyboard-shortcuts) · [Building](#building-from-source)

</div>

---

## Features

**Playback**
- Search for any song, artist or album and play it right away
- Shuffle, repeat (off / all / one), mute, seek and volume
- Autoplay keeps the music going with similar songs when your queue ends (you can turn it off)
- "Up next" queue: add, remove and clear songs
- Choose your audio output: automatic (headphones first, then speakers) or a specific device
- Works with your keyboard's media keys, headphone buttons and the Windows / Linux media overlay

**Library**
- Like songs and keep them in **Liked songs**
- Create, play, shuffle and delete **playlists**
- **Import playlists** from Spotify, YouTube, Apple Music, JioSaavn, Deezer and more ([details](#importing-playlists))
- Recently played history, which you can clear at any time

**Experience**
- Time-synced lyrics that follow the song
- Dark and light themes
- High-resolution album art
- Keyboard shortcuts you can change to your own keys
- Your liked songs, playlists and settings are saved on your computer

## Getting started

### Download

Download the latest installer from the [Releases](https://github.com/letchagan/Ondo-Desktop/releases) page. You can also [build it yourself](#building-from-source).

### First launch

The first time Ondo starts, it downloads [yt-dlp](https://github.com/yt-dlp/yt-dlp), the tool it uses to fetch audio. The file comes from the official yt-dlp GitHub release and is checked against its published SHA-256 checksum before use. The status bar in the bottom-left corner shows **Ready** when it's done.

Then search for something in the search box (or press <kbd>/</kbd>) and press <kbd>Enter</kbd>.

## Importing playlists

Open **Playlists** and use the **Import playlist** card.

### From a link

Paste the link to a **public** playlist and click **Import link**.

| Service | Supported links |
|---|---|
| Spotify | Playlists, albums |
| YouTube / YouTube Music | Playlists (links containing `list=`) |
| Apple Music | Playlists, albums |
| JioSaavn | Playlists, albums |
| Deezer | Playlists, albums |
| SoundCloud and others | Any playlist page [yt-dlp supports](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md) |

### From a file

Click **Import file…** and choose an exported playlist:

| Format | Where it comes from |
|---|---|
| `.csv` | [Exportify](https://exportify.app) (Spotify), [TuneMyMusic](https://www.tunemymusic.com), Soundiiz and similar tools |
| `.m3u` / `.m3u8` | VLC, Winamp, foobar2000, Windows Media Player and most local players |
| `.txt` | Apple Music / iTunes (**File → Library → Export Playlist…**) |
| `.txt` | A plain list with one `Artist - Title` per line |

Ondo matches each track to a playable song, saves the result as a new playlist, and tells you if any songs couldn't be found. YouTube playlists are imported exactly, because they already point at the right videos.

> **Tip:** Private playlists and your own "Liked Songs" on Spotify can't be read from a link. Export them as a CSV with Exportify and import the file.

## Keyboard shortcuts

Shortcuts work anywhere in the app, except while you're typing in a text box.

| Action | Default key |
|---|---|
| Play / pause | <kbd>Space</kbd> |
| Next song | <kbd>N</kbd> or <kbd>Ctrl</kbd> + <kbd>→</kbd> |
| Previous song | <kbd>P</kbd> or <kbd>Ctrl</kbd> + <kbd>←</kbd> |
| Skip forward / back 5 seconds | <kbd>→</kbd> / <kbd>←</kbd> |
| Volume up / down | <kbd>↑</kbd> / <kbd>↓</kbd> |
| Mute / unmute | <kbd>M</kbd> |
| Shuffle on / off | <kbd>S</kbd> |
| Repeat off / all / one | <kbd>R</kbd> |
| Autoplay on / off | <kbd>A</kbd> |
| Like current song | <kbd>L</kbd> |
| Search | <kbd>/</kbd> or <kbd>Ctrl</kbd> + <kbd>F</kbd> |
| Close dialog / leave search box | <kbd>Esc</kbd> |

**To change a shortcut**, go to **Settings → Keyboard shortcuts**, click the key you want to change, then press the new key. <kbd>Ctrl</kbd> and <kbd>Alt</kbd> combinations work too. If the new key is already in use, the two actions swap keys. **Reset to defaults** undoes all changes.

## Building from source

### Requirements

- [Rust](https://rustup.rs) (stable, 2021 edition)
- **Windows:** the [Visual Studio C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- **Linux:** audio, D-Bus and font development packages. On Debian / Ubuntu:

  ```bash
  sudo apt install build-essential pkg-config libasound2-dev libdbus-1-dev libfontconfig1-dev libxkbcommon-dev
  ```

### Build and run

```bash
git clone https://github.com/letchagan/Ondo-Desktop.git
cd Ondo-Desktop
cargo run --release
```

### Run the tests

```bash
cargo test                 # offline tests: playlist file parsing, shortcuts, …
cargo test -- --ignored    # also runs live tests against real playlist links (needs internet)
```

### Build the Windows installer

The installer is built with [cargo-wix](https://github.com/volks73/cargo-wix) and the [WiX Toolset](https://wixtoolset.org) (v3):

```bash
cargo install cargo-wix
cargo wix
```

The `.msi` file is created in `target/wix/`.

## Where your data is stored

| Platform | Location |
|---|---|
| Windows | `%LOCALAPPDATA%\Ondo` |
| Linux | `~/.ondo` |

This folder holds `state.json` (liked songs, playlists, history and settings), cached audio and album art, and the yt-dlp program. You can find the exact path in **Settings → About**. Deleting the folder resets Ondo completely.

## Project structure

```
Ondo-Desktop/
├── src/
│   ├── main.rs        # App startup, UI callbacks, playback queue, media keys
│   ├── audio.rs       # Audio engine: decoding, output devices, seeking
│   ├── innertube.rs   # YouTube Music search, recommendations and lyrics
│   ├── ytdlp.rs       # Downloads and runs yt-dlp to fetch audio
│   ├── import.rs      # Playlist import from links and files
│   ├── shortcuts.rs   # Customisable keyboard shortcuts
│   └── model.rs       # Data types and saving / loading state.json
├── ui/
│   └── app.slint      # The whole user interface
├── assets/            # Logo, icons and fonts
└── wix/               # Windows installer definition
```

## Built with

- [Slint](https://slint.dev): native UI toolkit
- [Symphonia](https://github.com/pdeljanov/Symphonia) + [rodio](https://github.com/RustAudio/rodio) / [cpal](https://github.com/RustAudio/cpal): audio decoding and playback
- [Tokio](https://tokio.rs) + [reqwest](https://github.com/seanmonstar/reqwest): async networking
- [souvlaki](https://github.com/Sinono3/souvlaki): media key and OS media overlay integration
- [yt-dlp](https://github.com/yt-dlp/yt-dlp): audio fetching
- [LRCLIB](https://lrclib.net): synced lyrics
- [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk): typeface

## Disclaimer

Ondo is an independent, unofficial project. It is not affiliated with, endorsed by or connected to YouTube, Google, Spotify, Apple, JioSaavn, Deezer or SoundCloud. All trademarks belong to their owners. Songs are streamed from YouTube Music, so please respect the terms of service of the services you use and the rights of artists.

## Contributing

Bug reports, ideas and pull requests are welcome. Please [open an issue](https://github.com/letchagan/Ondo-Desktop/issues) first to discuss larger changes.

## License

<!-- TODO: choose a license (e.g. MIT or GPL-3.0), add a LICENSE file, and update this section. -->
No license has been chosen yet. Until one is added, all rights are reserved by the author.
