# Trying Edizzo: a guide for pilot testers

Thank you for trying Edizzo. It turns your videos into a finished edit and short clips,
and lets you change anything by hand or by asking. This is an early version: things will
break, and your notes are what make it better.

## What you need

- A Mac with Apple silicon (M1 or newer), or a 64-bit Windows 10 or 11 PC (see
  [Install on Windows](#install-on-windows)). Intel Macs aren't supported.
- macOS 13 Ventura or newer.
- About 4 GB of free space: about 1 GB for the app, plus 1.6 GB for the speech-to-text
  model it downloads the first time.
- An internet connection for your first project, to download that model once. After that,
  Edizzo works offline.

## Install

1. Open `Edizzo-<version>-arm64.dmg` and drag **Edizzo** into **Applications**.
2. Open Edizzo from Applications.

If macOS won't open it:

- **"Apple could not verify Edizzo…":** open **System Settings > Privacy & Security**,
  scroll down to the message about Edizzo, click **Open Anyway** and confirm. You only do
  this once.
- **"Edizzo is damaged and can't be opened":** this happens with early builds that aren't
  signed by Apple yet. It is not really damaged. Open Terminal and run:

  ```
  xattr -dr com.apple.quarantine /Applications/Edizzo.app
  ```

  Then open Edizzo again. The person who sent you the app will tell you if you need this.

## Install on Windows

You need Windows 10 (22H2) or Windows 11, 64-bit, and about 4 GB of free space.

1. Open `Edizzo-<version>-Setup.exe`.
2. Windows may say **"Windows protected your PC"**. This early version isn't signed yet.
   Click **More info**, then **Run anyway**. You only do this once.
3. Choose where to install it (it installs for you only, without an administrator) and
   open Edizzo from the Start menu.

What's different on Windows:

- Shortcuts use **Ctrl** where this guide says **⌘**: Ctrl+Z undoes, Ctrl+K asks, Ctrl+F
  finds. The app shows Windows' keys everywhere.
- The menus are **File**, **Edit**, **View**, **Window** and **Help**. AI settings are in
  **File > AI settings…** (Ctrl+,), About is at the end of **Help**.
- Exports go to **Videos > Edizzo Exports**.
- Preparing a project (the transcript especially) is slower than on a Mac, most of all
  without an NVIDIA graphics card. Try a short video first.
- Exports use your graphics card's encoder (NVIDIA, Intel or AMD), or Windows' own.
- The free AI that runs on the computer (**On this PC**) isn't on Windows yet. Claude with
  your own key works; the key is kept in Windows Credential Manager.
- Logs are in `%APPDATA%\Edizzo\logs` (**Help > Show logs** opens them).

## Your first edit (about 5 minutes)

1. Click **New project** and choose a few videos, or drop them on the window. Edizzo
   only reads your videos; it never changes or moves them.
2. Pick what you want: **Clean up my talking video**, **Make short clips from a long
   video**, **Edit a vlog or b-roll montage**, or **Just let me edit**. Pick a size
   (YouTube, Shorts and TikTok, Square, Instagram, or your own).
3. Wait while Edizzo prepares the project. The first time, it downloads the
   speech-to-text model (about 1.6 GB). Later projects skip that step.
4. Look through the suggestions on the right. Press **1** to apply the best one, or
   **Apply all good suggestions** at the top. **⌘Z** undoes anything.
5. Edit by hand on the timeline: drag the clip edges, **S** splits at the playhead,
   **Delete** removes. Add text, photos, sounds and music from the tool rail on the left.
6. Press **⌘K** and ask in your own words, for example "cut the ums", "zoom in 2x" or
   "add a title: Welcome".
7. Click **Export**. The finished video goes to **Movies > Edizzo Exports**, or
   to **Edizzo Exports** in your home folder if your own videos lie straight in **Movies**.

**Help > Getting started tips** shows the tour again, and **Help > Keyboard shortcuts**
lists every key.

## AI (optional)

Edizzo suggests edits without any AI service. For open requests in ⌘K ("make the intro
punchier"), open **Edizzo > AI settings…** (⌘,) and choose one:

- **Claude:** paste your own Anthropic API key. It's kept in your Mac's Keychain.
- **On this Mac:** click **Get it** (about 2.3 GB, once). It's private and works offline,
  but it's less capable.

## Sending feedback

This is the most useful thing you can do.

1. Click **Feedback** (top right) whenever something is confusing, broken, or good.
   Write what happened and what you expected. Keep the screenshot if it helps.
2. When you've saved a few notes, click **Send to the Edizzo team…**. Edizzo puts a zip
   in your Downloads folder. If an email opens, drag the zip into it; if not, send the zip
   to the person who gave you Edizzo.

The zip holds your notes, screenshots, the list of edits in the project, the app's logs,
and your Edizzo and macOS versions. It never holds your video, photos or sound, and your
user name is replaced by `~` in file paths.

If Edizzo misbehaves, **Help > Show logs** opens the log folder.

## New versions

New versions are put on the [downloads page](https://ehoneahobed.github.io/edizzo-downloads/#download). Install one over the old one: your
projects stay as they are.

## Privacy

- Your videos, photos, sounds, transcripts and projects stay on your Mac.
- If you turn on Claude, the words that were said and small still frames are sent to
  Anthropic to answer your requests. File paths and people's names are not sent.
- Feedback leaves your Mac only when you send it yourself.

**Help > Privacy** says the same in the app.

## Known limits in this version

- Transcripts, captions and editing by what was said work in English only. Other
  languages can still be edited by hand.
- On a Mac, Apple silicon only. Windows is newer and less tested than the Mac.
- There is no sample project yet: bring a few of your own videos (a talk, an interview, a
  vlog or an event works best).
- Updates are downloaded by hand. They don't install themselves yet.
- Long videos (over an hour) take a while to prepare the first time.

## Removing Edizzo from Windows

Open **Settings > Apps > Installed apps**, find **Edizzo** and choose **Uninstall**. To
also remove its data:

- `%APPDATA%\Edizzo` (project copies, settings and logs)
- `%LOCALAPPDATA%\Edizzo` (caches)
- `%USERPROFILE%\.cache\huggingface\hub\models--mobiuslabsgmbh--faster-whisper-large-v3-turbo`
  (the speech model)

Your videos and the projects in **Edizzo Projects** (in your user folder) are yours: Edizzo never
removes them.

## Removing Edizzo from a Mac

Drag **Edizzo** from Applications to the Bin. To also remove its data:

- `~/Library/Application Support/Edizzo` (project copies and caches)
- `~/Library/Logs/Edizzo`
- `~/.cache/huggingface/hub/models--mlx-community--whisper-large-v3-turbo` (the speech
  model)

Your own videos and the projects in **Edizzo Projects** (in your home folder) are yours: Edizzo never
removes them.
