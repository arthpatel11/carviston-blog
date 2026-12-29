---
title: Is swap memory bad on a Mac?
description: What Swap Used means, when you can ignore it, when it shows that your Mac is short of memory, and what to do then.
answer: Swap on its own is usually not a problem. It is normal for macOS to move some memory to the disk. Look at Memory Pressure in Activity Monitor. If it is green, your Mac is coping. If it is yellow, your Mac might come to need more. If it is often red, it needs more memory for what you have open.
date: 2026-12-29
sources:
  - { name: "Apple: View memory usage in Activity Monitor", address: "https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac" }
  - { name: "Apple: Check if your Mac needs more RAM", address: "https://support.apple.com/guide/activity-monitor/check-if-your-mac-needs-more-ram-actmntr34865/mac" }
  - { name: "Apple: What is secure virtual memory on Mac?", address: "https://support.apple.com/guide/mac-help/mh11852/mac" }
  - { name: "Apple: If your Mac runs slowly", address: "https://support.apple.com/guide/mac-help/mchlp1731/mac" }
  - { name: "The Eclectic Light Company: Caches, buffers and swap", address: "https://eclecticlight.co/2023/02/04/caches-buffers-and-swap/" }
  - { name: "The Eclectic Light Company: What can you do when an app uses too much memory?", address: "https://eclecticlight.co/2026/06/19/what-can-you-do-when-an-app-uses-too-much-memory/" }
  - { name: "The Eclectic Light Company: How long will my Mac's SSD last?", address: "https://eclecticlight.co/2026/02/26/how-long-will-my-macs-ssd-last/" }
  - { name: "The Eclectic Light Company: Explainer, Memory", address: "https://eclecticlight.co/2026/06/20/explainer-memory/" }
  - { name: "Ask Different: Is this swap memory use normal?", address: "https://apple.stackexchange.com/questions/413258/is-this-swap-memory-use-normal" }
  - { name: "Ask Different: Why is my MacBook Pro already using swap memory?", address: "https://apple.stackexchange.com/questions/190892/why-is-my-macbook-pro-already-using-swap-memory" }
---

## What swap is

Your Mac holds what is open in its memory, also called RAM. When macOS needs to free some of it, it can move parts that were not used lately to the disk. This is swap. They come back to memory when they are needed.

In Activity Monitor, **Swap Used** is the space on your startup disk that is used for this. Apple says the data there is always encrypted.

## Where to look

Open **Activity Monitor** and click **Memory**. At the bottom of the window you see **Swap Used** and a graph named **Memory Pressure**. This follows Apple's guide for macOS 27.

Apple gives the colors of the graph these meanings:

| Memory Pressure | What it means |
| --- | --- |
| Green | Your Mac uses its memory efficiently. |
| Yellow | Your Mac might need more memory at some point. |
| Red | Your Mac needs more memory. |

Go by the graph, not by the swap figure alone. Apple works the graph out from free memory, how fast memory is being swapped, and two other kinds of memory use. Apple's two Activity Monitor pages give no amount of swap that is too much.

## Why there is swap when the graph is green

Swap can stay after the busy moment has passed. An answer on Ask Different says that the figure does not go down until you restart. Apple does not say when it goes down, so take this as what users see, not as a rule.

So a few gigabytes with a green graph can be left over from earlier. You do not need to act on it. Answers on Ask Different about this say the same: a green graph is nothing to worry about.

## When swap is worth your attention

Act when the graph is often yellow or red, or when your Mac is slow and pauses often.

Much swapping can also wear the disk inside your Mac. Howard Oakley, who writes about how macOS works, explains that this kind of disk can only be written to a limited number of times. He names heavy use of swap as a main cause of extra writing. How much this matters depends on how much your Mac writes and how large its disk is.

## What to do

1. In Activity Monitor, click **Memory**, then click the **Memory** column to put the largest first. Oakley advises to tick **All Processes** in the View menu, so that nothing is hidden.
2. Save your work, then quit the apps you are not using. Apple advises this for a slow Mac.
3. If one app keeps growing the longer it is open, quit it and open it again. Oakley explains that an app with a fault can hold more and more memory until you quit it.
4. Check your free disk space. Swap needs room on the startup disk, and Apple names too little free space as a cause of a slow Mac.
5. Restart if the Mac is still slow.

## If it keeps coming back

When the graph is red during your normal work, your Mac has too little memory for that work. You can keep fewer large things open at once.

Adding memory is possible only on some Macs. To check, hold **Option**, choose the Apple menu, then **System Information**, and click **Memory**. If there is no **Memory Slots** pane, you cannot add any. Oakley explains that on Macs with Apple silicon, the memory is built into the package of the chip and cannot be upgraded.

Carviston can help with step 2: its [Memory page](/memory/) lists your open apps with the heaviest first and asks the ones you pick to quit.
