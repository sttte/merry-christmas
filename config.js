/* =====================================================================
 *  改这里就能做成你自己的圣诞树（保存后刷新页面）
 *  Edit this file to personalise the page. No rebuild needed.
 * ===================================================================== */
window.TREE_CONFIG = {
  recipient: "亲爱的",            // 收信人 → 信封上的 To 月月 / 信里的“亲爱的月月：”
  sender: "鱿鱼先生",             // 署名
  title: "Merry Christmas",     // 主标题
  subtitle: "Season's Greetings",
  hint: "轻触丝带，拆开这封信",   // 信封下方提示
  enterText: "走进这棵圣诞树  ✦", // 读完信后的按钮文字
  letter: [                      // 信的正文，一行一句
    "今年的冬天好像没那么冷",
    "因为每一天都有你",
    "往后的日子，我也想陪你慢慢走",
    "圣诞快乐，我的唯一"
  ],
  // 照片：填图片路径或链接，最多 12 张，例如 ["photos/1.jpg","photos/2.jpg"]。
  // 留空则使用内置的风景/静物占位图（不含真人）。
  photos: window.TREE_PHOTOS || [],
  // 背景音乐：填 mp3 路径或链接，例如 "music/bgm.mp3"。留空则用内置的轻柔八音盒音色。
  music: "music/bgm.mp3",
  // 手势控制（需要摄像头，页面需 https 或 localhost；没有摄像头/拒绝授权也不影响鼠标、触屏使用）
  gesture: true
};
