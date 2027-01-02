---
title: "Did macOS 27 remove Rosetta? And can you remove it?"
description: "Whether upgrading to macOS 27 removes Rosetta, how to get it back, how to find apps that need it, and what to know before you try to remove it."
answer: "It could. If you upgraded to macOS 27 before version 27.2, the upgrade did not restore Rosetta by itself. Since 27.2, upgrading no longer removes it. To install it again, open an app made for Intel and click Install."
date: 2027-01-02
sources:
  - { name: "Apple: What's new for enterprise in macOS Golden Gate 27", address: "https://support.apple.com/en-us/148830" }
  - { name: "Apple: Using Intel-based apps on a Mac with Apple silicon", address: "https://support.apple.com/en-us/102527" }
  - { name: "Apple: macOS 27 release notes", address: "https://developer.apple.com/documentation/macos-release-notes/macos-27-release-notes" }
  - { name: "Apple: macOS 27.3 release notes", address: "https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes" }
  - { name: "9to5Mac: Apple quietly fixes the Rosetta problem it created in Golden Gate", address: "https://9to5mac.com/2026/11/28/apple-quietly-fixes-the-rosetta-problem-it-created-in-golden-gate/" }
  - { name: "Macworld: If your old printer stopped working with macOS 27", address: "https://www.macworld.com/article/3283142/if-your-old-printer-stopped-working-with-macos-27-theres-an-easy-fix.html" }
---

## What the upgrade did

Rosetta lets a Mac with Apple silicon run apps that were made for Intel processors. It works in the background. You do not open it yourself.

Apple's notes for macOS 27 say that if you had Rosetta before, the upgrade to 27.0 does not put it back by itself. macOS 27 still supports it. You only have to install it again.

Apple's notes for macOS 27.2 say that Rosetta is no longer removed when you upgrade to macOS 27. Apple does not say that updating to 27.2 brings it back on a Mac that already lost it.

<figure class="drawing">
<ol>
<li><b>Upgrade to macOS 27, before 27.2</b><span>Rosetta is not restored. You can install it again.</span></li>
<li><b>Upgrade with 27.2 or later</b><span>Rosetta is no longer removed.</span></li>
<li><b>macOS 28, the next major release</b><span>Rosetta only for certain older games.</span></li>
</ol>
<figcaption>What happens to Rosetta in macOS 27, macOS 27.2 and macOS 28, in order.</figcaption>
</figure>

<style>
.drawing { margin-block: 32px; font-size: 16px; line-height: 24px; }
.read .drawing ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; max-width: none; margin: 0; padding: 0; list-style: none; }
.read .drawing li { display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 16px; border-radius: 16px; border-top: 6px solid var(--bar); background: var(--s1b); color: var(--ink); }
.drawing li span { color: var(--ink2); }
.drawing figcaption { margin-top: 12px; color: var(--ink2); }
@media (max-width: 760px) {
  .drawing { font-size: 14px; line-height: 20px; }
  .read .drawing ol { grid-template-columns: 1fr; gap: 8px; }
  .read .drawing li { gap: 4px; padding: 12px 16px; border-top: 0; border-left: 6px solid var(--bar); }
}
</style>

## How to get Rosetta back

1. Connect your Mac to the internet.
2. Open any app that is made for Intel.
3. If the app opens, Rosetta is already there. If your Mac asks to install it, click **Install** and enter your user name and password.

Apple also gives a way to install it in Terminal, on its page about [Intel-based apps](https://support.apple.com/en-us/102527).

## If a printer or a plug-in stopped working

Some printer drivers still need Rosetta. Macworld reported in November 2026 that installing Rosetta can bring an older printer back after the upgrade.

From macOS 27.3, your Mac tells you when you print with a driver that needs Rosetta, and asks to install it if it is missing. It also tells you when you use an audio plug-in or a print dialog extension that needs it.

To do without Rosetta for printing, Apple suggests AirPrint, which most printers have and which needs no driver, or asking the maker of the driver for a newer one.

## How to see which apps need it

Open the Apple menu, then **System Settings**, **General**, **About**. In the macOS section, click **Details** next to **Intel-based Apps**.

The list shows apps you used recently or that are installed in the usual places, so an app kept somewhere else may be missing from it. From macOS 27.3 it also lists the audio plug-ins and print dialog extensions that need Rosetta.

To check one app, click it in Finder and press Command-I. Look at **Kind**:

| Kind says | What it means |
|---|---|
| Application (Intel) | Made for Intel. Needs Rosetta on Apple silicon. |
| Application (Universal) | Made for both kinds of Mac. |
| Application (Apple silicon) | Made for Apple silicon. |

A Universal app can also have a box called **Open using Rosetta** in the same window. Apple's notes say that apps you had set this way open natively on macOS 27.

## Can you remove Rosetta?

Apple's page about Rosetta explains how to install it and gives no way to remove it. Do not delete system files to try.

What you can do is replace or remove the apps that need it. Look in the App Store or on the maker's site for a Universal or Apple silicon version. If you no longer use an app, the list of Intel-based apps lets you move it to the Trash. Its files can stay behind, and [what apps leave behind](/guides/app-leftovers/) shows where to look.

## What changes with macOS 28

Rosetta is available through macOS 27. From macOS 28, it works only for certain older games that are no longer maintained and depend on Intel parts of the system. Update or replace the other Intel apps you need before you upgrade.
