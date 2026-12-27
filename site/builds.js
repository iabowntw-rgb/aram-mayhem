// 拿到特定強化符文時的推薦出裝，顯示在「符文推薦出裝」區塊與符文說明框。可自行增修。
//   符文 id → {
//     sources: [{ label, url }],                         來源（第一個會用在符文列表的「推薦出裝」標籤）
//     champs:  { 英雄 key → { items: [裝備 id…], note } }  指定英雄，優先使用
//     roles:   { 定位 → { items, note } }                 依英雄的第一個 Riot 定位（Fighter／Assassin／Marksman／Mage／Tank／Support）
//   }
// items 可以是空陣列（只顯示 note）。裝備名稱與圖示由 data/items.json 對照。
window.AUG_BUILDS = {
  // 蜜蜂來襲！！！
  3086: {
    sources: [{ label: "YouTube：小蜜蜂最適配的五個英雄出裝（@显眼煲）", url: "https://www.youtube.com/shorts/3FMGGzUcIls" }],
    champs: {
      kaisa:     { items: [3087, 3004, 4645, 3089, 3137, 4628], note: "以史提克彈簧刀為核心，補齊被動層數。" },
      ekko:      { items: [4645, 2510, 4646, 3089, 3157], note: "小蜜蜂就足以觸發被動三環。" },
      tahmkench: { items: [3084, 3083, 4645, 4633, 3089, 3135], note: "被動同時吃生命值與 AP 加成，肉裝與法裝一起出。" },
      rumble:    { items: [6653, 4645, 4646, 3089, 3135, 3157], note: "小蜜蜂要在過熱狀態下發射，傷害才最大。" },
      volibear:  { items: [3087, 2510, 4633, 4645, 3089, 3135], note: "仍需要史提克彈簧刀疊滿 5 層被動。" },
    },
  },

  // 命定武器：第一件傳說裝備會變成命定武器，升級時的能力值平分給這件裝備的各項屬性，
  // 所以屬性種類少（雙屬性）的裝備最划算。
  3081: {
    sources: [
      { label: "YouTube：命定武器第一件出什麼？各定位一次看完（WASFUN 海鬥）", url: "https://www.youtube.com/shorts/kZbL9FAFK7Q" },
      { label: "YouTube：削弱後的命定武器居然應該裸出這些！（LPL駐韓研究員）", url: "https://www.youtube.com/watch?v=9JjK6OJ3bcw" },
    ],
    roles: {
      Fighter:  { items: [2517], note: "無盡飢渴，兩支影片都推薦。" },
      Assassin: { items: [], note: "刺客沒有共識，依英雄平常的第一件裝備即可。" },
      Marksman: { items: [3032, 3153, 6676], note: "雲陶狂箭的暴擊率來自被動，升級只加攻擊力與攻速，最划算；殞落王者之劍、蒐集者也有人出。不建議做自帶暴擊率的裝備。" },
      Mage:     { items: [4645, 4646], note: "黯影之炎優先，比虛空之杖成型快也更實用；雷霆風暴也有人出。" },
      Tank:     { items: [3084, 3075], note: "坦克不太建議拿命定武器。拿了就出雄心之鋼；荊棘之甲較便宜、成型快。" },
      Support:  { items: [6621], note: "輔助不建議拿命定武器（裝備屬性太分散）。拿了就出破曉之核。" },
    },
    champs: {
      kogmaw:    { items: [3153], note: "攻速特效流，殞落王者之劍的屬性最適合。" },
      samira:    { items: [2517], note: "純靠技能輸出、不需要攻速，直接無盡飢渴起手。" },
      senna:     { items: [], note: "被動會把溢出的暴擊率轉成吸血，可以照常出暴擊裝。" },
      ryze:      { items: [], note: "不能為了法穿硬做黯影之炎，沒有魔力裝備藍條不夠用。" },
      katarina:  { items: [3302], note: "不能裸出黯影之炎或虛空之杖；大招吃攻擊力與攻速，大招流的最佳解是臨界點。" },
      drmundo:   { items: [3084], note: "技能與生命值掛鉤，雄心之鋼起手最好。" },
      sion:      { items: [3084], note: "技能與生命值掛鉤，雄心之鋼起手最好。" },
      tahmkench: { items: [3084], note: "生命值越高、體型越大，Q 越長；雄心之鋼是高生命值的雙屬性裝備。" },
      ksante:    { items: [6665], note: "千變萬化之賈克修才是奎桑提需要的。" },
    },
  },
};
