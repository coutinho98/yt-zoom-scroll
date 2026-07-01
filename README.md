# YouTube Zoom Scroll

A lightweight Firefox extension that lets you zoom in and out of YouTube videos using the mouse scroll wheel. The zoom is anchored to your cursor position, so you can magnify exactly the part of the video you want to see.

## Features

- **Scroll to zoom** — zoom in/out smoothly by scrolling over the video.
- **Cursor-anchored zoom** — the zoom origin follows your mouse, so the area under the cursor stays in focus.
- **Zoom range** — from `100%` up to `500%`, in `10%` steps.
- **Live indicator** — a small overlay shows the current zoom level while you adjust it.
- **Double-click to reset** — double-click the video to instantly return to `100%`.
- **SPA-aware** — automatically resets the zoom whenever you switch videos on YouTube.

## Installation

### Temporary (for testing)

1. Download or clone this repository.
2. In Firefox, open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…**.
4. Select the `manifest.json` file from this folder.

> Temporary add-ons are removed when Firefox is closed.

### Permanent (signed)

To distribute or install permanently, the extension must be signed by Mozilla. Package it into a `.zip` and submit it through the [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/).

## Controls

| Action            | Effect           |
| ----------------- | ---------------- |
| Scroll up         | Zoom in          |
| Scroll down       | Zoom out         |
| Double-click video| Reset zoom to 100% |

## How it works

The extension injects a content script on `youtube.com`. When you scroll over the player's `<video>` element, the script applies a CSS `scale()` transform, using the cursor's relative position as the `transform-origin`. A `MutationObserver` watches the page URL so the transform is cleared on navigation, keeping the experience clean across YouTube's single-page navigation.

## License

MIT
