---
title: "Apple Intelligence storage on macOS 27: can you delete it?"
description: "How much space Apple Intelligence takes on a Mac with macOS 27, where to see the figure, and what you can and cannot do about it."
answer: "In macOS 27, Apple offers no way to delete Apple Intelligence from your Mac. Apple states it uses up to 8 GB or 14 GB, depending on the Mac, though some Macs have shown much more. You can turn off single features, but do not count on that to free space."
date: 2026-12-30
sources:
  - { name: "Apple: Get started with the next generation of Apple Intelligence", address: "https://support.apple.com/en-us/121115" }
  - { name: "Apple: Turn off and restrict access to Apple Intelligence features on Mac", address: "https://support.apple.com/guide/mac-help/turn-restrict-access-apple-intelligence-mchlb2e44f94/mac" }
  - { name: "Apple: Free up storage space on Mac", address: "https://support.apple.com/en-us/102624" }
  - { name: "MacRumors: Apple Intelligence taking up 30GB+ on some Macs", address: "https://www.macrumors.com/2026/09/23/apple-intelligence-30gb-some-macs-macos-27/" }
  - { name: "MacRumors: Apple Intelligence removal tool", address: "https://www.macrumors.com/2026/10/05/apple-intelligence-removal-tool-frees-mac-storage/" }
  - { name: "The Eclectic Light Company: Is AI worth 30 GB?", address: "https://eclecticlight.co/2026/09/20/last-week-on-my-mac-is-ai-worth-30-gb/" }
---

## Can you delete it?

Not in any way that Apple offers. On a Mac that supports it, Apple Intelligence comes as part of macOS 27 Golden Gate. It runs on Macs with an M1 chip or later, and on MacBook Neo.

MacRumors reports that macOS 27 no longer has the single switch that turned Apple Intelligence off. It also reports that turning off single features does not remove the downloaded models from your disk. The models are the files that do the AI work on your Mac.

## How much space it takes

Apple gives these figures:

- Up to 14 GB on a Mac with an M3 chip or later and at least 12 GB of memory.
- Up to 8 GB on other Macs that support Apple Intelligence.

Apple also says it can use more for a short time during and after a software update, while new models download and old ones are removed. So if you have just updated, look again later.

Some Macs have shown more than Apple's figures:

<figure class="drawing">
<ul>
<li><b>MacBook Air, M1</b><div class="line"><span>Apple</span><div class="track" aria-hidden="true"><i class="w8"></i></div><span class="size">up to 8 GB</span></div><div class="line"><span>Seen</span><div class="track" aria-hidden="true"><i class="seen w14"></i></div><span class="size">about 14 GB</span></div></li>
<li><b>Mac mini, M4 Pro</b><div class="line"><span>Apple</span><div class="track" aria-hidden="true"><i class="w14"></i></div><span class="size">up to 14 GB</span></div><div class="line"><span>Seen</span><div class="track" aria-hidden="true"><i class="seen w20"></i></div><span class="size">20.67 GB</span></div></li>
<li><b>MacBook Air, M3</b><div class="line"><span>Apple</span><div class="track" aria-hidden="true"><i class="w14"></i></div><span class="size">up to 14 GB</span></div><div class="line"><span>Seen</span><div class="track" aria-hidden="true"><i class="seen w22"></i></div><span class="size">22.42 GB</span></div></li>
</ul>
<figcaption>Apple Intelligence storage on a Mac: Apple's stated limit and the figure seen. MacRumors saw the Mac mini figure. The two MacBook Air figures are from Ars Technica, as MacRumors reports them.</figcaption>
</figure>

<style>
.drawing { margin-block: 40px; font-size: 16px; line-height: 24px; }
.read .drawing ul { display: grid; gap: 12px; max-width: none; margin: 0; padding: 0; list-style: none; }
.read .drawing li { display: grid; gap: 8px; margin: 0; padding: 16px 20px; border-radius: 16px; background: var(--raised); }
.drawing b { color: var(--ink); }
.drawing .line { display: grid; grid-template-columns: 48px 1fr 96px; gap: 12px; align-items: center; }
.drawing span { color: var(--ink2); }
.drawing .size { color: var(--ink); }
.drawing .track i { display: block; height: 16px; border-radius: 4px; background: var(--bar); }
.drawing .track .seen { background: var(--m1); }
.drawing .track .w8 { width: 33.3%; }
.drawing .track .w14 { width: 58.3%; }
.drawing .track .w20 { width: 86.1%; }
.drawing .track .w22 { width: 93.4%; }
.drawing figcaption { margin-top: 12px; color: var(--ink2); }
@media (max-width: 760px) {
  .drawing { margin-block: 32px; font-size: 14px; line-height: 20px; }
  .read .drawing li { padding: 12px; }
  .drawing .line { grid-template-columns: 40px 1fr 80px; gap: 8px; }
}
</style>

The M3 MacBook Air was measured on a beta of macOS 27. MacRumors also reports one Reddit user's screen with 30.16 GB, from a near-final version. Howard Oakley, who writes about how macOS works, found in his own figures that it can be as low as 10 GB but is more likely around 30 GB. Apple does not explain why some Macs show more.

## Where to see the figure

Open the Apple menu, then **System Settings**, **General**, **Storage**. MacRumors says to click the information button beside **macOS** to find the figure for Apple Intelligence.

## What turning off features does

Apple shows how to turn features off. Its page does not say that this frees any space.

| Feature | Where to turn it off |
| --- | --- |
| Siri AI | **System Settings**, **Siri**, **Turn Off Siri**, then confirm |
| Notification summaries | **System Settings**, **Notifications**, **Summarize Notifications** |
| Email summaries | In Mail, **Settings**, **Viewing**, **Summarize Message Previews** |
| Message summaries | In Messages, **Settings**, **Summarize Messages** |

Oakley writes that you can turn off Siri, but parts of the AI keep running and you cannot get back all the space it uses. So turn a feature off if you do not want it, and do not count on free space from it.

He also writes that, as far as he can tell, macOS may treat this space as purgeable, which means it can give it up when the disk needs room. He could not test this, and the Apple pages this post cites do not say it.

## What about removal tools?

Some people have published tools that delete the models. Apple does not offer or support them. MacRumors reports that the maker of one tool says it relies in part on settings Apple has marked as outdated, so a later version of macOS could stop it working. You would also lose features such as Siri AI, Writing Tools and summaries. This post does not recommend them.

## If you need the space now

Free it from things you can choose yourself. Apple suggests emptying the Trash, deleting files you downloaded and no longer need, removing apps you do not use and moving large files to another disk.

Caches and logs are another place to look. [What is safe to delete on a Mac](/guides/safe-to-delete/) shows which ones come back on their own. If the large part of your disk is System Data, see [what System Data is](/blog/system-data/).
