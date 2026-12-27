// 拿到特定強化符文時的推薦出裝：符文 id → { source, champs: { 英雄 key → { items: [裝備 id…], note } } }
// 裝備依影片畫面順序列出；名稱與圖示由 data/items.json 對照。可自行增修。
window.AUG_BUILDS = {
  // 蜜蜂來襲！！！
  3086: {
    source: { label: "YouTube：小蜜蜂最適配的五個英雄出裝（@显眼煲）", url: "https://www.youtube.com/shorts/3FMGGzUcIls" },
    champs: {
      kaisa:     { items: [3087, 3004, 4645, 3089, 3137, 4628], note: "以史提克彈簧刀為核心，補齊被動層數。" },
      ekko:      { items: [4645, 2510, 4646, 3089, 3157], note: "小蜜蜂就足以觸發被動三環。" },
      tahmkench: { items: [3084, 3083, 4645, 4633, 3089, 3135], note: "被動同時吃生命值與 AP 加成，肉裝與法裝一起出。" },
      rumble:    { items: [6653, 4645, 4646, 3089, 3135, 3157], note: "小蜜蜂要在過熱狀態下發射，傷害才最大。" },
      volibear:  { items: [3087, 2510, 4633, 4645, 3089, 3135], note: "仍需要史提克彈簧刀疊滿 5 層被動。" },
    },
  },
};
