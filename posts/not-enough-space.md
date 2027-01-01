---
title: "Mac says not enough space to update, but you have space"
description: "Why a Mac update says there is not enough space when Storage shows room, where to see free and purgeable space, and what to try."
answer: "Some of the space your Mac calls available may not be free yet. It can be purgeable: still in use until macOS removes it. If the update stops, try it in safe mode, which Apple suggests, and move or delete large files to make more free space."
date: 2027-01-01
sources:
  - { name: "Apple: Get detailed information about a disk in Disk Utility", address: "https://support.apple.com/guide/disk-utility/get-detailed-information-about-a-disk-dskutl1005/mac" }
  - { name: "Apple: Free up storage space on Mac", address: "https://support.apple.com/en-us/102624" }
  - { name: "Apple: If an error occurred while updating or installing macOS", address: "https://support.apple.com/en-us/102531" }
  - { name: "Apple: How to download and install macOS", address: "https://support.apple.com/en-us/102662" }
  - { name: "Apple: Start up your Mac in safe mode", address: "https://support.apple.com/en-us/116946" }
  - { name: "Apple: About Time Machine local snapshots", address: "https://support.apple.com/en-us/102154" }
  - { name: "Apple: Update macOS on Mac", address: "https://support.apple.com/en-us/108382" }
  - { name: "The Eclectic Light Company: What space is purgeable, and how to purge it?", address: "https://eclecticlight.co/2026/11/25/what-space-is-purgeable-and-how-to-purge-it/" }
  - { name: "The Eclectic Light Company: Free up space quickly on your startup volume", address: "https://eclecticlight.co/2026/11/19/free-up-space-quickly-on-your-startup-volume/" }
  - { name: "The Eclectic Light Company: Prepare to update or upgrade macOS", address: "https://eclecticlight.co/2026/09/10/prepare-to-update-or-upgrade-macos/" }
---

## Why it says there is not enough space

The space shown as available can be more than the space that is free now. Apple says the available figure in Disk Utility can include **purgeable space**. That is space macOS can free when it needs to, by removing files. You cannot remove the files marked this way yourself.

Howard Oakley, who writes about how macOS works, found that macOS clears purgeable space when it prepares to install an update. But clearing does not always give all of it back at once. A file that is also held in a snapshot, a saved state of your disk, takes its space until that snapshot is deleted. That can take 24 hours.

Apple's pages cited here name no amount of free space that a macOS 27 update needs.

## See how much is really free

Open **Disk Utility**. Click **View** in the toolbar and choose **Show All Devices**. Then look at two things in the sidebar:

- The container that holds **Macintosh HD**. Its **Free** figure is space that nothing uses now.
- The Data volume inside it, which Oakley writes is normally shown as **Macintosh HD**. It shows **Available** and **Purgeable**.

Oakley explains that Available is the free space plus the purgeable space of that volume. If Free is small and Purgeable is large, much of your room depends on macOS clearing it first.

<figure class="drawing">
<div class="names"><span>In use</span><span>Purgeable</span><span>Free</span></div>
<div class="disk" aria-hidden="true"><i class="used"></i><i class="purge"></i><i class="free"></i></div>
<div class="sum"><span>Available</span></div>
<figcaption>Purgeable and free space on a Mac disk. Available counts both, but only the free part is empty now. Not drawn to scale.</figcaption>
</figure>

<style>
.drawing { margin-block: 40px; font-size: 16px; line-height: 24px; }
.drawing .names, .drawing .disk, .drawing .sum { display: grid; grid-template-columns: 44fr 30fr 26fr; }
.drawing .names { margin-bottom: 8px; color: var(--ink2); text-align: center; }
.drawing .disk { height: 56px; }
.drawing .disk i { display: block; margin-right: 3px; border-radius: 4px; }
.drawing .disk .used { border-radius: 16px 4px 4px 16px; background: var(--bar); }
.drawing .disk .purge { background: var(--m1); }
.drawing .disk .free { margin: 0; border-radius: 4px 16px 16px 4px; box-shadow: inset 0 0 0 1px var(--hair); }
.drawing .sum span { grid-column: 2 / 4; margin-top: 8px; padding-top: 8px; border-top: 2px solid var(--ink2); color: var(--ink); text-align: center; }
.drawing figcaption { margin-top: 12px; color: var(--ink2); }
@media (max-width: 760px) {
  .drawing { margin-block: 32px; font-size: 14px; line-height: 20px; }
  .drawing .disk { height: 44px; }
}
</style>

## Try the update in safe mode

Back up first, as Apple advises before any update. Then use **Software Update**. Apple says it can use less storage space than other ways of installing macOS.

If there is still not enough room, Apple says safe mode might help. It clears some system caches, which are made again as needed, and this can free space for a while.

On a Mac with Apple silicon:

1. Shut down your Mac.
2. Press and hold the power button until the startup options load.
3. Select your startup disk.
4. Hold **Shift** and click **Continue in Safe Mode**.

On an Intel Mac, restart and hold **Shift** until you see the login window. [Apple's safe mode page](https://support.apple.com/en-us/116946) has every step. Try the update there. To leave safe mode, restart as usual.

## Make more free space

Moving large files to an external disk gives you a wider margin without losing them. Oakley advises it before an update. Apple also suggests these:

- Empty the Trash. Space is not free until you do.
- Delete downloads and media that you can get again.
- Remove apps you no longer use.
- In Mail, erase junk mail and deleted items.
- Delete old iPhone or iPad backups, if you are sure you will not need them.

[What is safe to delete on a Mac](/guides/safe-to-delete/) shows which files come back on their own.

## Check local snapshots

Time Machine keeps snapshots on your Mac. Apple says you do not need to think about them, because they do not use the space needed to install new software. Oakley writes that very large snapshots are the most common reason for a sudden loss of free space. So look at them if the steps above were not enough.

This command only reads. It lists the local snapshots on your startup disk:

```sh
tmutil listlocalsnapshots /
```

Apple's way to remove Time Machine's local snapshots is to set backups to manual for a few minutes, then turn them on again. [Apple's snapshot page](https://support.apple.com/en-us/102154) shows where. You can then no longer restore files from those snapshots, so check that your backup is recent.

Do not paste a script from the web that promises to get space back. Oakley warns that this is a common way to get malware installed.

## If it still does not install

Apple's page on update errors goes on to installing from macOS Recovery and repairing the startup disk with Disk Utility. It puts erasing the Mac last, and erasing removes your files. [Follow Apple's page](https://support.apple.com/en-us/102531) or contact Apple Support.

To see which files take the space, you can also use Carviston: its [Disk Cleanup page](/disk-cleanup/) shows how a scan sorts them.
