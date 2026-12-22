<div align="center">

<img src="assets/logo.png" alt="Ondo logo" width="112" />

# Ondo

**A fast, free music player for Windows, Linux and Android. iOS coming soon.**

Search and stream music, build playlists, bring your playlists over from other apps, and sing along with synced lyrics, in your own script or in Tanglish.

### [⬇ Download the latest version](https://github.com/letchagan/Ondo/releases/latest)

[Features](#features) · [Install](#install) · [Importing playlists](#importing-playlists) · [Lyrics](#lyrics-in-your-script-or-tanglish) · [Keyboard shortcuts](#keyboard-shortcuts) · [Help](#troubleshooting)

</div>

---

## Features

**Playback**
- Search for any song, artist or album and play it right away
- Shuffle, repeat (off / all / one), mute, seek and volume
- **Autoplay** keeps the music going with similar songs when your queue ends (you can turn it off)
- **Up next** queue: add, remove and clear songs
- Choose your audio output: automatic (headphones first, then speakers) or a specific device
- Works with your keyboard's **media keys**, **headphone buttons** and the Windows / Linux media overlay

**Library**
- Like songs and keep them in **Liked songs**
- Create, play, shuffle and delete **playlists**
- **Import playlists** from Spotify, YouTube, Apple Music, JioSaavn, Deezer and more
- **Recently played** history, which you can clear at any time

**Experience**
- **Synced lyrics** that follow the song
- Switch lyrics between the **original script** and **Tanglish**, Hinglish, Tenglish, Manglish or Kanglish
- Dark and light themes
- High-resolution album art
- **Keyboard shortcuts** you can change to your own keys

## Install

Go to the [**Releases**](https://github.com/letchagan/Ondo/releases/latest) page and download the file for your system from **Assets**.

### Windows 10 / 11

1. Download **`ondo-<version>-x86_64.msi`**.
2. Double-click it and follow the installer.
3. Open **Ondo** from the Start menu.

> **"Windows protected your PC"?** Ondo isn't code-signed yet, so Windows SmartScreen may show this warning. Click **More info → Run anyway**.

### Linux (64-bit)

1. Download **`ondo-<version>-linux-x86_64.tar.gz`**.
2. Open a terminal in your Downloads folder and run:

   ```bash
   tar -xzf ondo-*-linux-x86_64.tar.gz
   ./ondo
   ```

Ondo needs ALSA (sound) and D-Bus, which almost every desktop Linux already includes. It runs on Ubuntu 22.04 / Debian 12 or newer and other distributions of a similar age.

### Android

1. On your phone, download the **`.apk`** file from **Assets** on the Releases page.
2. Open it. If Android asks, allow **Install unknown apps** for your browser or file manager.
3. Tap **Install**, then open **Ondo**.

### iOS

Coming soon.

### First launch

The first time you open Ondo, it downloads a small helper program called [yt-dlp](https://github.com/yt-dlp/yt-dlp) that it uses to play music. This takes a few seconds. When the bottom-left corner says **Ready**, search for a song and press <kbd>Enter</kbd>.

## Importing playlists

Already have playlists in another app? Open **Playlists** and use the **Import playlist** card.

### Paste a link

Copy the link to a **public** playlist, paste it in, and click **Import link**.

| App | What you can import |
|---|---|
| Spotify | Playlists, albums |
| YouTube / YouTube Music | Playlists (links containing `list=`) |
| Apple Music | Playlists, albums |
| JioSaavn | Playlists, albums |
| Deezer | Playlists, albums |
| SoundCloud and many other sites | Playlist pages |

### Or choose a file

Click **Import file…** and pick an exported playlist:

| File | Where to get it |
|---|---|
| `.csv` | [Exportify](https://exportify.app) (Spotify), [TuneMyMusic](https://www.tunemymusic.com), Soundiiz |
| `.m3u` / `.m3u8` | VLC, Winamp, foobar2000, Windows Media Player and most music players |
| `.txt` | Apple Music / iTunes: **File → Library → Export Playlist…** |
| `.txt` | Your own list, one `Artist - Title` per line |

Ondo finds each song, saves everything as a new playlist, and tells you if any songs couldn't be found.

> **Tip:** Private playlists and your Spotify "Liked Songs" can't be read from a link. Export them as a CSV with [Exportify](https://exportify.app) and import the file instead.

## Lyrics in your script or Tanglish

Open **Lyrics** while a song is playing. For songs in Tamil, Hindi, Telugu, Malayalam or Kannada, a switch appears at the top:

**Original script** ⇄ **Tanglish** (or Hinglish, Tenglish, Manglish, Kanglish)

- When someone has uploaded both versions of the lyrics, Ondo shows both.
- When only the original script is available, Ondo converts it into everyday English-letter spelling for you. For example, *கடும் காட்டிலும்* becomes *Kadum kaattilum*.
- Ondo remembers your choice. Press <kbd>T</kbd> to switch quickly.

## Keyboard shortcuts

Shortcuts work anywhere in the app, except while you're typing in a text box.

| Action | Key |
|---|---|
| Play / pause | <kbd>Space</kbd> |
| Next song | <kbd>N</kbd> |
| Previous song | <kbd>P</kbd> |
| Skip forward / back 5 seconds | <kbd>→</kbd> / <kbd>←</kbd> |
| Volume up / down | <kbd>↑</kbd> / <kbd>↓</kbd> |
| Mute / unmute | <kbd>M</kbd> |
| Shuffle on / off | <kbd>S</kbd> |
| Repeat off / all / one | <kbd>R</kbd> |
| Autoplay on / off | <kbd>A</kbd> |
| Like current song | <kbd>L</kbd> |
| Lyrics: original script / English letters | <kbd>T</kbd> |
| Search | <kbd>/</kbd> or <kbd>Ctrl</kbd> + <kbd>F</kbd> |
| Close dialog / leave search box | <kbd>Esc</kbd> |

**Want different keys?** Go to **Settings → Keyboard shortcuts**, click a key, then press the new one. <kbd>Ctrl</kbd> and <kbd>Alt</kbd> combinations work too. **Reset to defaults** undoes all changes.

## Privacy and security

- **No account, no sign-in, no tracking.** Your liked songs, playlists and settings stay on your computer.
- The yt-dlp helper is downloaded only from its official release, checked against its published checksum, re-checked every time Ondo starts, and kept up to date automatically.
- Ondo never connects to devices on your home network and limits the size of everything it downloads.

### Where your data is stored

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\Ondo` |
| Linux | `~/.ondo` |

The exact path is shown in **Settings → About**. To start fresh, close Ondo and delete this folder.

## Troubleshooting

**The status says "yt-dlp error" or songs won't play.**
Check your internet connection and restart Ondo. If it keeps happening, close Ondo, delete `yt-dlp.exe` (Windows) or `yt-dlp` (Linux) from the data folder above, and open Ondo again to download a fresh copy.

**No sound.**
Go to **Settings → Audio output** and click **Refresh**, then choose your device, or pick **Auto**.

**Lyrics not found.**
Lyrics come from the community site [LRCLIB](https://lrclib.net). Not every song has lyrics there yet.

**A song in an imported playlist is wrong or missing.**
Ondo matches songs by title and artist. Rare tracks or unusual spellings may not match. You can add the right version yourself with **+ Playlist** from Search.

## Uninstall

- **Windows:** Settings → Apps → Installed apps → **Ondo** → Uninstall. To also remove your library and settings, delete `%LOCALAPPDATA%\Ondo`.
- **Linux:** delete the `ondo` file and the `~/.ondo` folder.

## Feedback

Found a bug or have an idea? [Open an issue](https://github.com/letchagan/Ondo-Desktop/issues). Please include your Windows or Linux version and what you were doing when the problem happened.

## Acknowledgements

Made with [Slint](https://slint.dev). Music is played with [yt-dlp](https://github.com/yt-dlp/yt-dlp), lyrics come from [LRCLIB](https://lrclib.net), and the typeface is [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk).

## Disclaimer

Ondo is an independent, unofficial app. It is not affiliated with, endorsed by or connected to YouTube, Google, Spotify, Apple, JioSaavn, Deezer or SoundCloud. All trademarks belong to their owners. Songs are streamed from YouTube Music, so please respect the terms of the services you use and the rights of artists.

---

<div align="center">

Ondo is free to download and use. © 2026 letchagan. All rights reserved.

</div>
