---
title: "Purgeable space on a Mac doesn't come back when you reboot"
description: "What macOS 'purgeable' space is, why a reboot doesn't release it, and the tmutil commands to back up, inspect and delete Time Machine local snapshots."
pubDate: 2026-12-13
tags: ["macos", "time-machine", "productivity", "devtools"]
draft: false
---

Today I learned that **rebooting a Mac doesn't free "purgeable" disk space**. Most of that
space is Time Machine local snapshots, and they stay until they expire or macOS needs the room.

## What purgeable space is

macOS labels three kinds of data as purgeable. It deletes them only when something needs the space:

- **Time Machine local snapshots**, usually the largest part
- iCloud Drive and Photos files that are already in the cloud ("Optimize Mac Storage")
- caches

A reboot clears swap, some caches and temp files, and that's all. Apple's
[About Time Machine local snapshots](https://support.apple.com/en-us/102154) page says Time
Machine takes a snapshot "approximately every hour, and keeps it for 24 hours". It also keeps
one of the last successful backup and one before every macOS update. The same page says the Mac
"counts the space used by snapshots as available storage". That explains why Finder and
`df` show different free space.

## Things I got wrong

- **Running a backup doesn't move snapshots to the backup disk.** A backup takes a new snapshot
  and copies that. The older hourly snapshots stay where they are until they expire.
- **The number of snapshots matters less than how much data changed.** Snapshots share unchanged
  blocks, so each one costs about the data changed or deleted since it was taken. Switching
  Backup Frequency to Daily should mean fewer snapshots. That's my inference: Apple doesn't
  document it. It saves real space mainly when you churn big files such as videos or VM images.
- **Not every snapshot belongs to Time Machine.** `com.apple.os.update-*` snapshots come from
  macOS updates. `diskutil apfs listSnapshots /` shows them as `Purgeable: No`, and tmutil
  can't remove them.

## The commands

```bash
# see what's there
tmutil listlocalsnapshots /
diskutil apfs listSnapshots /      # shows Purgeable: Yes/No per snapshot

# back up first, and wait for it to finish
tmutil startbackup --auto --block
tmutil status

# ask macOS to free space (urgency 1-4), or delete outright
tmutil thinlocalsnapshots / 999999999999 4
sudo tmutil deletelocalsnapshots /

# last backup on a destination (needs root + Full Disk Access)
tmutil destinationinfo
sudo tmutil latestbackup -d /Volumes/Backup
```

tmutil can't delete "everything before a date" on its own. Snapshot dates use the format
`YYYY-MM-DD-HHMMSS`, so a plain string comparison works (tested in bash and zsh):

```bash
cutoff="2026-12-13-092340"
tmutil listlocalsnapshotdates / | grep -E '^[0-9]{4}-' | while read d; do
  [[ "$d" < "$cutoff" ]] && echo "would delete $d"   # dry run
done
# when the list looks right: replace echo with  sudo tmutil deletelocalsnapshots "$d"
```

## Takeaway

You usually don't need to clean up purgeable space, because macOS hands it over when something
asks for it. Clear it yourself only when a tool checks for truly free space. Back up first, then
delete snapshots with `tmutil`. Rebooting won't do it.
