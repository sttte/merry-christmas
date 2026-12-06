# Merry Christmas

A personal Christmas greeting page. Fonts, the gesture model, and MediaPipe are self-hosted in this repo (no Google Fonts / jsDelivr / storage.googleapis.com), so the page can load on a phone in mainland China.

## Open it
- GitHub Pages: https://sttte.github.io/merry-christmas/
- Or a static server in this folder: `python3 -m http.server 8000`
- Double-click `index.html` (file://) also works for the tree and letter. **Camera / gestures need https or localhost.**

## Gestures
Tap **手势** and allow the camera. Open hand = scatter, fist = tree, pinch = grab a photo.
If the camera is denied, or you opened the page inside WeChat, you will see: 请点右上角用浏览器打开.

Mouse / touch still work without a camera: drag to orbit, pinch to zoom, tap a photo, use the bottom buttons.

## Personalise
Edit `config.js` only (recipient, sender, letter, photos, music). No rebuild needed.
If you add new Chinese characters to the letter, the self-hosted font subset in `fonts/` may be missing those glyphs.
