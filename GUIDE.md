# Edizzo: a guide

Thank you for trying Edizzo. You talk, and it does the slow part: it plans the edit, finds the
ums, the pauses and the best moments, and shows you what it would do before it does it. You can
change anything by hand or by asking. This is an early version: things will break, and your notes
are what make it better.

This guide is for version 0.5.0, on Windows and the Mac.

**Start here:** [Install](#install) · [Your first edit](#your-first-edit-about-5-minutes)

**When you want to…**

- [record your screen and yourself](#record-your-screen-and-yourself)
- [have the edit done for you](#edit-for-me)
- [show what you're saying](#graphics-that-come-in-as-you-speak)
- [hide something private](#hide-something-in-the-picture)
- [get Shorts out of a long video](#short-clips-from-a-long-video)
- [make every video look like yours](#your-brand-openings-and-endings)

**If something is wrong:** [send feedback](#sending-feedback) or read the
[known limits](#known-limits-in-this-version).

## What you need

- A Mac with Apple silicon (M1 or newer), or a 64-bit Windows 10 or 11 PC (see
  [Install on Windows](#install-on-windows)). Intel Macs aren't supported.
- On a Mac, macOS 13 Ventura or newer.
- About 4 GB of free space: about 1 GB for the app, plus 0.7 GB for the speech-to-text
  model it downloads the first time. Recording needs more: an hour takes about 5 GB, and exporting
  a long recording needs room to work in. Edizzo tells you before it starts if there isn't enough.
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
- Recording has the same choices, with Ctrl+Alt in place of ⌃⌥. On Windows 10 a yellow border shows
  around what is recorded; it isn't in the video.
- Apps you leave out, and notifications, are covered: the recording keeps what was there before they
  came, or a dark patch for an app that was open from the start. A Mac shows what is behind them. Their small
  previews on the taskbar and in Alt+Tab can still be seen, so for something private record one window.
- The teleprompter follows your voice in English, Spanish, Italian, Portuguese, French, German, Russian and
  Ukrainian. With others, press Ctrl+Alt+↓ to go on.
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
   speech-to-text model (about 0.7 GB). Later projects skip that step.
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

## Record your screen and yourself

1. Press **Record** on Home, or at the top of an open project to add to it.
2. Choose what to record: a screen, one window, an area, or only you. Turn on your camera,
   your microphone and, if you want it, the computer's sound. The first time, a Mac asks for your
   permission for each.
3. Press **Start recording**. A bar at the bottom of the screen pauses, starts over or stops.
4. Press **Stop and save**. The recording opens in Edizzo with a clean background, a smooth pointer and
   a zoom wherever you clicked.

Keys that work in any app while you record (Control and Option on a Mac, Ctrl and Alt on Windows):

| Keys | What they do |
|---|---|
| ⌃⌥R | Start, or stop and save |
| ⌃⌥P | Pause, or go on |
| ⌃⌥1 to ⌃⌥8 | Change the layout: you, your screen, both side by side… |

**Change it afterwards.** Click the recording on the timeline. The tabs on the right are
**Layout**, **Camera**, **Screen**, **Background** and **Clip**. You can also drag your camera on
the preview, for that moment only or for the whole recording. Your screen, camera and sound stay
separate, so nothing you choose is final.

**Use a script, and still talk freely.** Press **Add a script** before you record. It sits
just under the camera and never shows in the recording.

- Read a line out, or write a point and say it in your own words. Paste from Google Docs or Word
  and your headings, lists and bold stay.
- It follows your voice, and waits when you say something that isn't in it.
- It follows English scripts on any supported Mac, and other languages on macOS 26 and Windows. Otherwise, click a
  line or press ⌃⌥↓ to go on.
- Listening happens on your computer. Nothing you say is sent anywhere.

Your recordings are kept in **Movies > Edizzo Recordings**, or **Videos > Edizzo Recordings** on Windows.

## Edit for me

This is the nearest thing to handing your video to an editor. It needs Claude
([how to turn it on](#using-claude-optional)).

1. Press **Edit for me** at the top. Say who the video is for and what they should be able to do
   after watching. You can leave it empty.
2. Edizzo writes a short plan: what the video is, who it's for, how it should feel, and
   each thing it would do, with the reason.
3. Put right whatever it got wrong. Every cut shows the exact words that would go: untick the ones you
   want to keep.
4. Press **Edit it**. Nothing changes before that.

Watch the result once from start to finish before you publish it. If a cut took too much, bring back
just that one: open **Edit** on the left and click the grey words in the transcript. **⌘Z** opens
the plan again.

## Graphics that come in as you speak

Pick a few words in the transcript, then open **Graphics** and choose how to show them: big words,
a number that counts up, a list, steps, a chart, a comparison and more. Each part comes in when you
say it. A graphic can sit beside you, take half the picture or fill it for a moment, and you can
change its colours and shape. Any of them can have one of 12,000 icons.

## Hide something in the picture

Select a clip and choose **Hide something here**. Drag the box over what people shouldn't see.
**Follow it** makes the box go along with something that moves, and tells you if it loses it.

For passwords, addresses and anything else that must stay secret, choose **Solid**. **Blur** and
**Pixels** are for tidiness, because what is under them can sometimes be guessed. Check the exported
video before you share it. Your original file still shows what is hidden.

## Short clips from a long video

Open **Shorts** on the tool rail and let Edizzo look for the strongest moments. It turns them
upright and adds captions. Watch each one, make it longer or shorter, remove the ones you don't
want, then export them together.

## Your brand, openings and endings

Open **Style**, then **Brand**.

- **Your brand:** save your logo, channel name, colours and fonts once, then use them on any video.
- **Opening moment:** start with your strongest sentence. Pick it in the transcript, or press
  **Suggest some** (needs Claude). It stays where it was said, too.
- **Title:** a short card with the name of the video.
- **Ending:** 5 to 20 seconds with places for YouTube's next video and Subscribe button. You add the
  real ones in YouTube.

## Photos, clips and music you don't have

Open **Media**:

- **My library:** keep pictures and clips you use often, for every project.
- **Online:** Edizzo's own set. Free to use in any video, with no name to give.
- **Free:** photos and clips from Pixabay, and clips from Coverr. Each asks once for your own free key and
  shows you where to find it.

**Audio** has 22 songs and 84 sound effects made for Edizzo. You can also record your voice there, bring in your own music, or use Coverr's.

## Templates and captions

- **Start from a template.** On Home, choose one of ten (a how-to, a countdown, before and
  after, a recipe and more), drop your clips in and type a few words. Edizzo makes the video
  and you can change everything in it.
- **Save your own.** When a video turns out well, save it as a template from the project's
  menu or after an export, and fill it again with new clips.
- **Captions:** open **Text**, then **Captions**. There are 66 styles; point at one to see
  it move. Click a word to make it stand out, and add sounds that land on the words.
- **Text:** 56 ready layouts, such as counting numbers, bar charts, chats and polls.
- **Sets:** captions, titles, icons, transitions and sounds that go together, put on the whole
  video in one click.
- **Split screen:** add a photo or video, then choose which side of the picture it fills.

## Using Claude (optional)

Edizzo suggests edits without any AI service. For bigger requests in your own words ("make
the intro punchier"), press **Settings** (top right, or ⌘,) and choose one under **AI and
Claude**. The **Assistant** and **Edit for me** need one of the first two:

- **Your Claude plan, no key:** install [Claude Code](https://code.claude.com/docs) on this
  computer and sign in to it, then tick **Use my Claude Code**. Edizzo starts that program for
  you and never sees your sign-in. What you ask counts towards your plan's usage.
- **A Claude API key:** paste your own. It's kept in your Mac's Keychain, or in Windows
  Credential Manager.
- **On this Mac** (not on Windows yet): click **Get it** (about 2.3 GB, once). It's private and
  works offline, but it's less capable, and it can't run the Assistant.

The **Assistant** (on the left) can do nearly everything you can. Try "put the Match day set on
my video", "add calm music", "the captions say Edizo, it should be Edizzo", "make three Shorts" or
"export it". It shows each step, and you can undo what it did. Before it changes something you made
by hand, it shows you what would be different and waits for your yes. Exports, Shorts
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
  Anthropic to answer your requests. File paths, and the names you give
  to speakers, are not sent; a name that somebody says is part of the words.
- If you search for free pictures or music, your search words go to Pixabay or Coverr. Edizzo's online set
  is downloaded from GitHub, and only what you use.
- Once a day Edizzo checks whether a new version is out. That only reads a small
  list; nothing about you is sent, and you can turn it off in Settings.
- Feedback leaves your computer only when you send it yourself.

**Help > Privacy** says the same in the app.

## Known limits in this version

- Transcripts, captions and editing by what was said work in English only. Other
  languages can still be edited by hand.
- On a Mac, Apple silicon only.
- Recording on Windows is new.
- What is new since 0.3.0 hasn't been tried on a Windows PC yet. If it gives you trouble, install 0.3.0 from
  [all versions](https://github.com/ehoneahobed/edizzo-downloads/releases) and tell us what happened.
- Edit for me is newest and has been tried most on screen lessons. Watch what it made before you publish.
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
- `%USERPROFILE%\.cache\huggingface\hub\models--istupakov--parakeet-tdt-0.6b-v3-onnx`
  (the speech model)

Your videos and the projects in **Edizzo Projects** (in your user folder) are yours: Edizzo never
removes them.

## Removing Edizzo from a Mac

Drag **Edizzo** from Applications to the Bin. To also remove its data:

- `~/Library/Application Support/Edizzo` (project copies and caches)
- `~/Library/Logs/Edizzo`
- `~/.cache/huggingface/hub/models--istupakov--parakeet-tdt-0.6b-v3-onnx` (the speech
  model)

Your own videos, your recordings in **Movies > Edizzo Recordings** and the projects in **Edizzo
Projects** (in your home folder) are yours: Edizzo never
removes them.
