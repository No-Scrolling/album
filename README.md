<img src="assets/header.png" alt="album">

<p>A photo and video library for Light Phone III, built with Ink.</p>

<p>
  <a href="https://github.com/No-Scrolling/album?tab=readme-ov-file#license"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/github/license/No-Scrolling/album?label=licence&amp;color=e5e5e5&amp;labelColor=5c5c5c"><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/github/license/No-Scrolling/album?label=licence&amp;color=black"><img src="https://img.shields.io/github/license/No-Scrolling/album?label=licence&amp;color=black" alt="Licence"></picture></a>
  <a href="https://github.com/No-Scrolling/album/releases"><picture><source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/github/v/release/No-Scrolling/album?include_prereleases&amp;sort=date&amp;label=release&amp;color=e5e5e5&amp;labelColor=5c5c5c"><source media="(prefers-color-scheme: light)" srcset="https://img.shields.io/github/v/release/No-Scrolling/album?include_prereleases&amp;sort=date&amp;label=release&amp;color=black"><img src="https://img.shields.io/github/v/release/No-Scrolling/album?include_prereleases&amp;sort=date&amp;label=release&amp;color=black" alt="Latest release"></picture></a>
</p>

## Installation

The latest APK is available in [Releases](https://github.com/No-Scrolling/album/releases/latest).

## Features

- Browse your photos and videos in a grid, or show only photos or only videos.
- View photos full screen and zoom in, or play videos.
- Rotate photos.
- Group photos and videos into collections, then rename or delete them.
- Select several items at once to add them to a collection or delete them.

## Skip confirmations

Android asks you to confirm each rotation and deletion. To skip this, turn on USB debugging, connect your phone to a computer and run:

```sh
adb shell appops set com.vandam.album MANAGE_MEDIA allow
adb shell pm grant com.vandam.album android.permission.ACCESS_MEDIA_LOCATION
```

To revoke the permissions:

```sh
adb shell appops set com.vandam.album MANAGE_MEDIA default
adb shell pm revoke com.vandam.album android.permission.ACCESS_MEDIA_LOCATION
```
