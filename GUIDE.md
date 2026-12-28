# Trying Edizzo: a guide for pilot testers

Thank you for trying Edizzo. It does the slow part of editing for you (finding the ums, the
pauses and the best moments), and leaves every decision to you. You can change anything by hand
or by asking. This is an early version: things will break, and your notes are what make it better.

This guide is for version 0.3.0, on Windows and the Mac.

## What you need

- A Mac with Apple silicon (M1 or newer), or a 64-bit Windows 10 or 11 PC (see
  [Install on Windows](#install-on-windows)). Intel Macs aren't supported.
- On a Mac, macOS 13 Ventura or newer.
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

  Then open Edizzo again.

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
- The menus are **File**, **Edit**, **View**, **Window** and **Help**. Settings are in
  **File > Settings…** (Ctrl+,), About is at the end of **Help**.
- Exports go to **Videos > Edizzo Exports**.
- Preparing a project (the transcript especially) is slower than on a Mac, most of all
  without an NVIDIA graphics card. Try a short video first.
- Exports use your graphics card's encoder (NVIDIA, Intel or AMD), or Windows' own.
- The free AI that runs on the computer isn't on Windows yet. Claude works, with your own
  Claude plan or a key.
- Logs are in `%APPDATA%\Edizzo\logs` (**Help > Show logs** opens them).

## Your first edit (about 5 minutes)

1. Click **New project** and choose a few videos, or drop them on the window. Edizzo
   only reads your videos; it never changes or moves them.
2. Pick what you want: **Clean up my talking video**, **Make short clips from a long
   video**, **Edit a vlog or b-roll montage**, or **Just let me edit**. Pick a size
   (YouTube, Shorts and TikTok, Square, Instagram, or your own).
3. Wait while Edizzo prepares the project. The first time, it downloads the
   speech-to-text model (about 1.6 GB). Later projects skip that step.
4. Press **Review suggestions** at the top. Tick the ones you want in the list on the right and
   press **Apply ticked**, or open one to preview it or apply just that one. **⌘Z** undoes anything.
5. Edit by hand on the timeline: drag the clip edges, **S** splits at the playhead,
   **Delete** removes. Add text, photos, sounds and music from the tool rail on the left.
6. Press **⌘K** and ask in your own words, for example "cut the ums", "zoom in 2x" or
   "add a title: Welcome". These work without Claude.
7. Click **Export**. The finished video goes to **Movies > Edizzo Exports** (**Videos > Edizzo
   Exports** on Windows), or to **Edizzo Exports** in your home folder if your own videos lie
   straight in that Movies or Videos folder.

**Help > Getting started tips** shows the tour again, and **Help > Keyboard shortcuts**
lists every key.

## Short clips from a long video

Open **Shorts** on the tool rail and let Edizzo look for the strongest moments. It turns them
upright and adds captions. Watch each one, make it longer or shorter, remove the ones you don't
want, then export them together.

## Templates, captions and your own look

- **Start from a template.** On Home, choose one of ten (a how-to, a countdown, before and
  after, a recipe and more), drop your clips in and type a few words. Edizzo makes the video
  and you can change everything in it.
- **Save your own.** When a video turns out well, save it as a template from the project's
  menu or after an export, and fill it again with new clips.
- **Captions:** open **Captions** on the tool rail. There are 66 styles; point at one to see
  it move. Click a word to make it stand out, and add sounds that land on the words.
- **Text:** 56 ready layouts, such as counting numbers, bar charts, chats and polls.
- **Sets:** captions, titles, icons, transitions and sounds that go together, put on the whole
  video in one click.
- **Your brand:** save your logo, colours and fonts once, then use them on any video.
- **Sound:** 22 songs and 84 sound effects, made for Edizzo, are under **Audio**. You can also
  record your voice there, or bring in your own music.
- **Split screen:** add a photo or video, then choose which side of the picture it fills.

## Using Claude (optional)

Edizzo suggests edits without any AI service. For bigger requests in your own words ("make
the intro punchier"), press **Settings** (top right, or ⌘,) and choose one under **AI and
Claude**. The **Assistant** needs one of the first two:

- **Your Claude plan, no key:** install [Claude Code](https://code.claude.com/docs) on this
  computer and sign in to it, then tick **Use my Claude Code**. Edizzo starts that program for
  you and never sees your sign-in. What you ask counts towards your plan's usage.
- **A Claude API key:** paste your own. It's kept in your Mac's Keychain, or in Windows
  Credential Manager.
- **On this Mac** (not on Windows yet): click **Get it** (about 2.3 GB, once). It's private and
  works offline, but it's less capable, and it can't run the Assistant.

The **Assistant** (on the left) can do nearly everything you can. Try "put the Match day set on
my video", "add calm music", "the captions say Edizo, it should be Edizzo", "make three Shorts" or
"export it". It shows each step, and all the edits from one request are one Undo. Exports, Shorts
and transcripts it starts show their progress in the chat. When only you can do something, like
choosing a file on your computer or recording your voice, it gives you a button to the right place.

## Sending feedback

This is the most useful thing you can do.

1. Click **Feedback** (top right) whenever something is confusing, broken, or good.
   Write what happened and what you expected. Keep the screenshot if it helps.
2. When you've saved a few notes, click **Send to the Edizzo team…**. Edizzo puts a zip
   in your Downloads folder. If an email opens, drag the zip into it; if not, send the zip
   to the person who gave you Edizzo.

The zip holds your notes, screenshots, the list of edits in the project, the app's logs,
and the versions of Edizzo and your computer's system. It never holds your video, photos or sound, and your
user name is replaced by `~` in file paths.

If Edizzo misbehaves, **Help > Show logs** opens the log folder.

## New versions

**Settings > Updates** shows your version. Edizzo looks for a newer one once a day and tells
you; **Check for updates** looks right away. Press **Download**, then **Close Edizzo and
install**, and follow the setup (on a Mac, drag Edizzo into Applications). Nothing is
downloaded or installed until you ask, and your projects stay as they are.

Version 0.1.0 can't do this yet: get the next one from the
[downloads page](https://ehoneahobed.github.io/edizzo-downloads/#download) and install it over
the old one.

## Privacy

- Your videos, photos, sounds, transcripts and projects stay on your computer.
- If you turn on Claude, the words that were said and small still frames are sent to
  Anthropic to answer your requests. File paths and people's names are not sent.
- Once a day Edizzo checks whether a new version is out. That only reads a small
  list; nothing about you is sent, and you can turn it off in Settings.
- Feedback leaves your computer only when you send it yourself.

**Help > Privacy** says the same in the app.

## Known limits in this version

- Transcripts, captions and editing by what was said work in English only. Other
  languages can still be edited by hand.
- On a Mac, Apple silicon only.
- The app isn't signed by Apple or Microsoft yet, so your computer warns you the first time.
- There is no sample project yet: bring a few of your own videos (a talk, an interview, a
  vlog or an event works best).
- Updates don't install themselves: you press Download, then follow the setup.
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
