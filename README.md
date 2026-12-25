# PasteFit for 4chan X

Paste a large screenshot or drop a short video into a thread. PasteFit prepares the attachment locally and hands it to Quick Reply. You review it and submit the post yourself.

**[Install PasteFit 2.0](https://github.com/gregoriuslinandus/PasteFit-add-ons-for-4chanX/raw/refs/heads/main/PasteFit.user.js)** · [Tampermonkey](https://www.tampermonkey.net/) · [4chan X](https://github.com/ccd0/4chan-x)

## Install

1. Enable Tampermonkey and 4chan X in a desktop Chromium browser such as Opera.
2. Click **Install PasteFit 2.0** and confirm in Tampermonkey. If you see source code instead, copy it into a new Tampermonkey script and save.
3. Disable any duplicate PasteFit scripts and reload the thread. Look for **PasteFit · Video** at the bottom left.

## Use it

| Input | Action | Result |
| --- | --- | --- |
| Screenshot or copied still image | Open Quick Reply and press Ctrl+V | Images up to 3,990,000 bytes pass through. Larger PNG, JPEG, BMP and WebP files become JPEG. |
| Short video | Open Quick Reply, then click **PasteFit · Video** or drop a file on the page | A silent VP9 WebM, checked for size and duration before attachment. |

For video, keep Quick Reply open during conversion. If you opened it later, click **Attach**. If no thumbnail appears, use **Save WebM** and select the saved file manually. Check for an existing attachment before retrying.

## Limits and privacy

- One file at a time. Video inputs can be MP4, MOV, WebM or MKV up to 120 seconds. Decoding depends on browser codec support. Pasting video requires an actual file on the clipboard.
- Video conversion removes the audio track and can take up to four passes. If all passes exceed the size limit, try a shorter clip. Keep the tab open until conversion finishes.
- JPEG conversion flattens transparency onto white. Animated PNG or WebP may lose animation. GIFs are left alone.
- The size ceiling is fixed. Check the board's format, dimension and duration rules before posting.
- Processing runs in the browser. PasteFit has no upload service, analytics or automatic submission. The converted file is shared with the page when attached.

## Troubleshooting

**Missing button in Opera?** Open `opera://extensions`, select Tampermonkey's details, enable **Allow User Scripts** if shown, and grant access to the board. Reload the thread.

**Original file still too large?** Remove the old attachment and paste again. Use the video picker for videos. The ordinary file picker in Quick Reply bypasses PasteFit.

## Build

The ready-to-install file is `PasteFit.user.js`. No build is required for users. Contributors can rebuild with Node.js 22 and npm.

```sh
npm ci
npm run build
npm test
```

Edit the userscript header and image handler in `src/image.js` and the video controls in `src/video.js`. The build inserts the bundled video code inside the image handler's closure so both use the same byte limit and paste-event guard. Tests check syntax and compare the generated script with the committed copy.

## Manual checks

- Paste a small PNG and confirm it stays unchanged. Paste a large PNG and check that one JPEG appears.
- Convert a short MP4 with sound. Check the saved WebM has no audio track, is under 4 MB and retains the clip duration.
- Cancel a conversion, then select another file. Check that only the completed conversion is available.

## Third-party code

PasteFit bundles [Mediabunny 1.66.8](https://www.npmjs.com/package/mediabunny/v/1.66.8) under the [Mozilla Public License 2.0](Mediabunny-LICENSE.txt). The exact dependency source is available in the linked npm release. PasteFit is independent of 4chan, 4chan X and Tampermonkey.
