---
title: What is System Data on a Mac?
description: Why it can be so large, why its size jumps, and which parts of it you can make smaller.
answer: System Data is what macOS could not put under another name, such as caches, logs and memory written to the disk. You cannot open it as one thing. You can make some of what is in it smaller.
date: 2026-12-29
sources:
  - { name: "Apple: Find and delete files on your Mac", address: "https://support.apple.com/guide/mac-help/syspf5a64aa6/mac" }
  - { name: "Apple: About Time Machine local snapshots", address: "https://support.apple.com/en-us/102154" }
  - { name: "The Eclectic Light Company: Storage settings", address: "https://eclecticlight.co/2025/12/20/explainer-storage-settings/" }
  - { name: "The Eclectic Light Company: What is System Data?", address: "https://eclecticlight.co/2025/02/11/what-is-system-data-in-storage-settings/" }
---

## Where you see it

Open the Apple menu, then **System Settings**, **General**, **Storage**. System Data stands near the end of the list. The other categories have a button that opens them. This one shows only its size.

Apple says that macOS manages what is in it, and that you cannot.

## What is in it

Apple names these: log files, caches, memory that macOS writes to the disk, temporary files, fonts, plug-ins, and the support files of apps.

<figure class="drawing">
<div class="names"><span>What macOS can name</span><b>System Data</b><span>Free</span></div>
<div class="disk" aria-hidden="true"><i><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/></svg></i><i><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 17l5-4.5 3.5 3L16 12l4.5 4"/></svg></i><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v4h4"/></svg></i><i><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="10" rx="2"/><path d="M2.5 18.5h19"/></svg></i><i class="open"></i><i class="free"></i></div>
<svg class="fan" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M54 0h28C82 6 100 4 100 10H0C0 4 54 6 54 0z"/></svg>
<ul>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/></svg>Log files</li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5L20 9M20 4.5V9h-4.5"/></svg>Caches</li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 10v4M12 10v4M17 10v4M7 17v2.5M12 17v2.5M17 17v2.5"/></svg>Memory on the disk</li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg>Temporary files</li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4"/></svg>Fonts and plug-ins</li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/></svg>App support files</li>
</ul>
<figcaption>What is in System Data. The parts are not drawn to scale.</figcaption>
</figure>

<style>
/* The bar is the disk. The part without a name opens into what is in it, in one colour. */
.drawing { margin-block: 40px; font-size: 16px; line-height: 24px; --cols: 54fr 28fr 18fr; }
.drawing svg:not(.fan) { flex: none; width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.drawing .names { display: grid; grid-template-columns: var(--cols); align-items: end; margin-bottom: 8px; color: var(--ink2); }
.drawing .names > * + * { text-align: center; }
.drawing .names b { color: var(--ink); }
.drawing .disk { display: grid; grid-template-columns: repeat(4, 13.5fr) 28fr 18fr; height: 64px; }
.drawing .disk i { display: grid; place-items: center; margin-right: 3px; border-radius: 4px; background: var(--bar); color: var(--ink); }
.drawing .disk i:first-child { border-radius: 16px 4px 4px 16px; }
.drawing .disk .open { margin: 0; border-radius: 4px 4px 0 0; background: var(--s1b); }
.drawing .disk .free { margin: 0 0 0 3px; border-radius: 4px 16px 16px 4px; background: none; box-shadow: inset 0 0 0 1px var(--hair); }
.drawing .fan { display: block; width: 100%; height: 56px; fill: var(--s1b); }
.read .drawing ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; max-width: none; margin: -1px 0 0; padding: 12px 20px 20px; border-radius: 0 0 28px 28px; background: var(--s1b); list-style: none; }
.read .drawing li { display: flex; align-items: center; gap: 12px; padding: 16px; border-radius: 16px; background: var(--raised); }
.drawing figcaption { margin-top: 12px; color: var(--ink2); }
@media (max-width: 760px) {
  .drawing { margin-block: 32px; font-size: 14px; line-height: 20px; }
  .drawing .disk { height: 52px; }
  .drawing .fan { height: 40px; }
  .read .drawing ul { grid-template-columns: 1fr 1fr; gap: 8px; padding: 8px 12px 12px; border-radius: 0 0 24px 24px; }
  .read .drawing li { flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px; }
}
</style>

iPhone and iPad backups are not in it. They have their own line, **iOS Files**.

## Why the size jumps

Apple does not say how the figure is worked out. Howard Oakley, who writes about how macOS works, found that it seems to be a remainder: all the space in use, minus the categories macOS could name. So a file that macOS does not recognize can end up here, also when it is yours.

Two things in it come and go on their own:

- **Snapshots.** With automatic Time Machine backups, your Mac keeps one for each hour of the last day. A file you removed can stay in one until that snapshot is gone.
- **Memory on the disk.** When apps need more memory than your Mac has, macOS uses the disk. On the Mac this was written on, those files took 3.2 GB.

So look again after a day before you delete anything because of this figure.

## See what is behind it

Both commands only read. The first lists the snapshots on your disk. If it shows no names, there are none.

```sh
tmutil listlocalsnapshots /
```

The second shows the largest folders in your Library, where most apps keep their files. It can take a few minutes, and macOS may ask whether Terminal can look into some of them.

```sh
du -sh ~/Library/* 2>/dev/null | sort -h | tail -12
```

## What makes it smaller

| Step | What it does |
|---|---|
| Restart your Mac | Clears the memory that was written to the disk, and some temporary files. |
| Wait a day | Snapshots older than 24 hours are removed. macOS also removes them when it needs the space. |
| Clear large caches | The apps make them again. [What is safe to delete](/guides/safe-to-delete/) shows how. |
| Look for apps you removed | Their files can stay behind. [What apps leave behind](/guides/app-leftovers/) lists the places. |

## What to leave alone

Do not delete folders in the Library only because they are large. Application Support and Containers hold your notes, projects and saved games.

Carviston does not show System Data as one figure either. It lists the caches and logs it finds one by one, with the space each really frees.
