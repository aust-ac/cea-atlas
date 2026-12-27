<p align="center">
  <a href="https://aust-ac.github.io/cea-atlas/"><img src=".github/banner.jpg" alt="CEA Atlas: a clearer way around CEA" width="100%"></a>
</p>

<p align="center">
  <a href="https://aust-ac.github.io/cea-atlas/"><b>Download CEA Atlas</b></a> ·
  <a href="https://aust-ac.github.io/cea-atlas/#install">How to install</a> ·
  <a href="https://aust-ac.github.io/cea-atlas/changelog.html">What's new</a> ·
  <a href="https://aust-ac.github.io/cea-atlas/download/welcome-to-cea-atlas.pdf">Guide (PDF)</a> ·
  <a href="https://aust-ac.github.io/cea-atlas/privacy.html">Privacy</a> ·
  <a href="https://github.com/aust-ac/cea-atlas/issues">Report a problem</a>
</p>

CEA Atlas is a free browser extension that gives the Cadet Enterprise Application (CEA) clearer, faster screens. It's an overlay, not a replacement: CEA still runs underneath. It signs you in, decides what you can see, checks what you type and saves it.

> [!IMPORTANT]
> **CEA Atlas is independent and unofficial.** It isn't made, approved or endorsed by Defence, the Australian Army Cadets, Australian Navy Cadets, Australian Air Force Cadets or CadetNet, and none of them supports it. CadetNet's ICT team hasn't reviewed it. CEA is still the record, and your organisation's ICT rules come first. Please don't contact the CadetNet help desk about it.

## What it does

| | |
|---|---|
| **Atlas builder and rolls** | Every report Atlas makes, on one screen. Rolls for an activity or a unit, to print, save as a PDF or open in Excel. |
| **Activity pack** | An activity on A4: cover, program, numbers, staff, risks and an emergency page. Names stay out until they're ticked. |
| **Mark at the door** | A full-screen roll for a phone or tablet. Nothing is saved until you press Save. |
| **Tasks like an inbox** | Late, today and the next 7 days, with the next task opening by itself. |
| **Applicant tracker** | Everyone who's joining, where they're up to and what they still need. |
| **Ready for promotion and Turning 18** | Who's ready to go up a rank, and who's reaching the age limit, with PDF and Excel. |
| **A home you arrange** | Choose from 17 widgets, then drag and size them to suit. |
| **Quick and steady** | Pages open as soon as CEA knows who you are, and work well with a keyboard or screen reader. |
| **Easier to find things** | A finder on <kbd>Ctrl</kbd> + <kbd>K</kbd>, lists that show which filters are on, and a unit tree with a map. |
| **Requests as a route** | Workflow history shows what happened to a request and who has it now. |
| **Tasks and notifications** | A tasks inbox beside the bell, and a choice of nine sounds if you want one. |
| **Your colours, light or dark** | Army, Navy and Air Force cadet themes and a neutral one, each in light and dark. |
| **Your service, on paper** | A service record on A4 to print or save as a PDF. Personal details stay out unless you tick them. |
| **Reports that fit** | Reports fill the window, with one bar for pages, find, size and export. |
| **Optional extras** | Qualifications watch, a unit snapshot, calendar files and a template shelf. All off until you turn them on. |
| **What's new** | After an update, a short page shows what changed, once. |
| **Off in one press** | <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>A</kbd>, the toolbar icon, or **Use the original CEA** at the bottom of any page. |

<p align="center">
  <img src="img/atlas-builder.jpg" alt="The Atlas builder" width="49%">
  <img src="img/task-open.jpg" alt="Tasks like an inbox" width="49%">
  <img src="img/turning-18.jpg" alt="Turning 18" width="49%">
  <img src="img/home-dark.jpg" alt="Home in dark" width="49%">
</p>

<sub>Screenshots use made-up people and units.</sub>

## Install

CEA Atlas works in Chrome, Edge, Brave and other Chromium browsers on a computer.

The simplest way is [CEA Atlas on the Chrome Web Store](https://chromewebstore.google.com/detail/cea-atlas/kfagbdplfmookdhkdphfdlamlgpfiied), which updates itself. The store reviews each update, so it can be a version or two behind. For the newest version, use the zip:

1. Go to the [download page](https://aust-ac.github.io/cea-atlas/#install) and download the zip.
2. Unzip it, and keep the **CEA Atlas** folder somewhere it won't be deleted.
3. Open your browser's extensions page (`chrome://extensions` or `edge://extensions`) and turn on **Developer mode**.
4. Choose **Load unpacked**, then pick the **CEA Atlas** folder.

Then open CEA as usual.

## Privacy

CEA Atlas works only on CEA's own pages, inside your browser. It keeps your settings in your own browser and sends personal details nowhere. It has no analytics, no tracking and no servers of its own. If you add a link to your own notification sound, your browser fetches it from that website. Copies added from the zip check this website once a day for a new version, sending nothing about you. The [privacy policy](https://aust-ac.github.io/cea-atlas/privacy.html) gives the full details.

## Problems and questions

[Raise an issue](https://github.com/aust-ac/cea-atlas/issues). Issues are public, so leave out personal details, screenshots of real records and anything else copied from CEA.

## For maintainers

This repository is the download page, served by GitHub Pages from the root of `main`.

- **New version:** replace `download/cea-atlas.zip` and commit it. That's the only file that changes. The page reads the version, size and date from the manifest inside the zip. The zip must hold one folder, `CEA Atlas`, with `manifest.json` inside it.
- **Version file:** also change `version` and `released` in `version.json`. CEA Atlas reads it to tell zip users a new version is out, so it must match the zip. The page shows a warning in the browser console if they differ.
- **What's new:** run `python3 tools/news.py "/path/to/CEA Atlas" changes-X.md ...` with the unzipped release and its change notes. It rebuilds `changelog.html` from the extension's own What's new page, and adds each version's full list of changes. CEA Atlas links to it from its own What's new page.
- **Guide:** `download/welcome-to-cea-atlas.pdf` is the handout, and `img/guide-cover.jpg` is its cover. Replace both together when the guide changes, and update its page count, size and version in the Guide section of `index.html`.
- **Store version:** the main button installs from the [Chrome Web Store](https://chromewebstore.google.com/detail/cea-atlas/kfagbdplfmookdhkdphfdlamlgpfiied). When the store publishes an update, change `storeVersion` near the top of `index.html`. While the zip is newer, the page says so.

## Licences

CEA Atlas is an overlay that redraws CEA's pages in your browser. It isn't a replacement for CEA, and it doesn't supply CEA's data or keep copies of anyone's records. The cadet services' names and badges belong to them. Inter is used under the SIL Open Font License (`fonts/OFL-Inter.txt`).
