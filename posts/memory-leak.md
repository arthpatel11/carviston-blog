---
title: "macOS 27 memory leak: how to find and stop it"
description: "How to spot a memory leak on macOS 27 in Activity Monitor, tell it from normal heavy use, and what to do about dasd or an app that keeps growing."
answer: "Open Activity Monitor, click Memory and find what keeps growing. If it is an app, save your work, quit it and open it again. If it is a system process, restart your Mac and install the latest macOS update."
date: 2026-12-31
sources:
  - { name: "Apple: View memory usage in Activity Monitor", address: "https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac" }
  - { name: "Apple: Check if your Mac needs more RAM", address: "https://support.apple.com/guide/activity-monitor/check-if-your-mac-needs-more-ram-actmntr34865/mac" }
  - { name: "Apple: Quit a process in Activity Monitor", address: "https://support.apple.com/guide/activity-monitor/quit-a-process-actmntr1002/mac" }
  - { name: "Apple: Update macOS on Mac", address: "https://support.apple.com/en-us/108382" }
  - { name: "Apple: Security releases", address: "https://support.apple.com/en-us/100100" }
  - { name: "Apple: macOS 27 release notes", address: "https://developer.apple.com/documentation/macos-release-notes/macos-27-release-notes" }
  - { name: "Apple: macOS 27.2 release notes", address: "https://developer.apple.com/documentation/macos-release-notes/macos-27_2-release-notes" }
  - { name: "Apple: macOS 27.3 release notes", address: "https://developer.apple.com/documentation/macos-release-notes/macos-27_3-release-notes" }
  - { name: "The Eclectic Light Company: What can you do when an app uses too much memory?", address: "https://eclecticlight.co/2026/06/19/what-can-you-do-when-an-app-uses-too-much-memory/" }
  - { name: "DeepakNess: macOS 27 beta dasd eating 40+GB of RAM", address: "https://deepakness.com/raw/macos-27-dasd-issues/" }
  - { name: "OSXDaily: Fix dasd using 100% CPU on macOS 27", address: "https://osxdaily.com/2026/10/26/fix-dasd-using-100-cpu-on-macos-27/" }
---

## How to find what is leaking

A memory leak is when an app or process takes memory and does not give it back.

1. Open **Activity Monitor** and click **Memory** at the top.
2. Click the **Memory** column so that the largest is first.
3. In the **View** menu, tick **All Processes**. Without it, system processes may be hidden.
4. Look at **Memory Pressure** at the bottom. Apple says green means memory is used efficiently, yellow that your Mac might need more at some point, and red that it needs more.
5. Note the figure of the largest entries. Look again after some time of normal work.

One large figure does not show a leak. A figure that keeps climbing is the sign to watch.

## Leak or heavy use?

Howard Oakley, who writes about how macOS works, gives a simple test for an app. Save your work and close the large document. If memory falls back to what seems normal, the app only needed it for that document. If it stays high, a leak is likely.

<figure class="drawing">
<div class="two">
<div class="case">
<b>Heavy use</b>
<svg viewBox="0 0 120 60" aria-hidden="true"><path class="axis" d="M4 4v52h112"/><path class="mark" d="M66 6v50"/><path class="curve" d="M6 46C16 44 20 18 34 16H64C68 16 68 44 74 46H114"/></svg>
<span>Falls when you close the document</span>
</div>
<div class="case">
<b>Likely a leak</b>
<svg viewBox="0 0 120 60" aria-hidden="true"><path class="axis" d="M4 4v52h112"/><path class="mark" d="M66 6v50"/><path class="curve" d="M6 46C20 40 44 30 64 24C80 19 96 14 114 8"/></svg>
<span>Stays high or keeps growing</span>
</div>
</div>
<figcaption>Memory leak or heavy memory use on a Mac: memory over time. The dashed line is where you close the document. Not drawn to scale.</figcaption>
</figure>

<style>
.drawing { margin-block: 40px; font-size: 16px; line-height: 24px; }
.drawing .two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.drawing .case { display: flex; flex-direction: column; gap: 12px; padding: 16px 20px; border-radius: 16px; background: var(--raised); }
.drawing b { color: var(--ink); }
.drawing span { color: var(--ink2); }
.drawing svg { display: block; width: 100%; height: auto; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.drawing .axis { stroke: var(--hair); stroke-width: 1; }
.drawing .mark { stroke: var(--ink2); stroke-width: 1; stroke-dasharray: 3 3; }
.drawing .curve { stroke: var(--m1); stroke-width: 2.5; }
.drawing figcaption { margin-top: 12px; color: var(--ink2); }
@media (max-width: 760px) {
  .drawing { margin-block: 32px; font-size: 14px; line-height: 20px; }
  .drawing .two { gap: 8px; }
  .drawing .case { gap: 8px; padding: 12px; }
}
</style>

Not every climb is a fault. Oakley describes Finder in the older macOS Monterey, where growth that looked like a leak was a cache that Finder kept on purpose.

## If it is an app

Save your work, quit the app and open it again. Oakley explains that this is the way to live with an app leak, because quitting should give the memory back. If it does not all come back, restart your Mac. Tell the developer, so the fault can be found.

## If it is a system process such as dasd

Some people have reported that a process named **dasd** grows very large on macOS 27. One user of a MacBook Air with 16 GB saw it take more than 40 GB of memory and swap on a beta. OSXDaily later wrote about the released macOS 27: some users saw dasd use very large amounts of memory, and on the writer's own Mac, with 27.0.1, it kept the processor busy. The cause was not known.

Apple's developer release notes for macOS 27, 27.2 and 27.3 name no fix for dasd or for a general memory leak on your Mac. So it is not known from Apple whether the latest version ends it.

Restart your Mac first. You can quit a process in Activity Monitor with the stop button, but Apple warns that **Force Quit** can lose data and cause problems for other apps or processes that rely on it. macOS may ask for an administrator.

You may find Terminal commands online that delete system database files to stop dasd. Apple's pages cited here give no such step, and this post does not recommend it.

## Install the latest update

The newest version on 31 December 2026 is macOS Golden Gate 27.3.1. Open the Apple menu, then **System Settings**, **General**, **Software Update**. Apple advises a backup before you install.

If the growth comes back after the update, you can [send Apple feedback about macOS](https://www.apple.com/feedback/macos.html). Say which process grows, how large it gets and which version you have.

## If your Mac restarts by itself

A leak can also be in the kernel, the core of macOS. Oakley writes that this is rare and usually ends in a kernel panic, a sudden restart, and that it may not show in Activity Monitor. He advises to look at the panic log and to remove or turn off kernel extensions from other makers.

Memory Pressure can be fine while Swap Used is not zero. [Is swap memory bad on a Mac?](/blog/swap-memory/) explains that. Carviston's [Memory page](/memory/) lists your open apps with the heaviest first and asks the ones you pick to quit.
