# 极光圣诞树 · 朋友版

线上地址：https://sttte.github.io/merry-christmas/aurora/

基于开源项目 [Aurora Noël](https://github.com/wdaaaa/aurora-noel)（作者 wdaaaa，MIT 协议）修改。原项目的 MIT 许可证见同目录 `LICENSE`。

## 改了什么

- 祝福语和信：收信人「我的朋友」+ 四句信（送你一棵会发光的树 / 愿你新的一年 / 所求皆所愿，所行皆坦途 / 圣诞快乐）+ 署名「祺」，显示在开场页和树旁的祝福处，可在页面里「编辑祝福」。
- 默认相册换成 8 张看不清人脸的情侣照（`photos/1-8.jpg`），不再是程序生成的占位图。
- 默认音乐换成 Christmas In My Heart（`audio/bgm.mp3`）。
- 去掉了所有外部请求：字体、MediaPipe（手势）都从本站加载。
- 关闭了「分享链接」（`?gift=`）：它需要 Cloudflare KV / Netlify Blobs 后端，GitHub Pages 上没有。
- 在微信里打开时提示「请点右上角「…」用浏览器打开」，因为微信里摄像头不能用。

## 构建

MediaPipe 手势文件（`mediapipe/hands/`）来自 npm 包 `@mediapipe/hands@0.4.1675469240`，
由 `.github/workflows/aurora-vendor.yml` 在 CI 里复制进来；字体、照片、音乐以 base64 文本提交，同一个工作流解码成二进制。
