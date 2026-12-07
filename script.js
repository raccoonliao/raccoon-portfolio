// 作品資料：可直接修改此陣列來替換成你自己的作品
const works = [
  { title: "午夜垃圾桶地圖", cat: "web", label: "網頁", emoji: "🗺️", bg: "linear-gradient(135deg,#3a506b,#1c2541)",
    short: "城市夜間資源回收互動地圖", desc: "以互動地圖呈現城市各區回收站與開放時間，支援篩選與路線規劃，讓夜貓子也能輕鬆做環保。" },
  { title: "Ringtail 咖啡品牌", cat: "brand", label: "品牌", emoji: "☕", bg: "linear-gradient(135deg,#7f5539,#3d2b1f)",
    short: "獨立咖啡店識別設計", desc: "為一間深夜營業的咖啡店打造完整品牌識別，包含 Logo、杯套、菜單與招牌，以浣熊條紋尾巴為核心視覺。" },
  { title: "月光森林繪本", cat: "illus", label: "插畫", emoji: "🌲", bg: "linear-gradient(135deg,#2d6a4f,#081c15)",
    short: "兒童繪本插畫系列", desc: "一套共 24 頁的兒童繪本插畫，講述小浣熊在森林裡尋找失落月光的冒險故事。" },
  { title: "洗洗看 App", cat: "web", label: "網頁", emoji: "🫧", bg: "linear-gradient(135deg,#48cae4,#023e8a)",
    short: "生活習慣養成 PWA", desc: "以「浣熊洗食物」為靈感的習慣追蹤應用程式，每完成一件小事就能幫浣熊洗一顆果子。" },
  { title: "Trash Panda 樂團", cat: "brand", label: "品牌", emoji: "🎸", bg: "linear-gradient(135deg,#9d0208,#370617)",
    short: "獨立樂團專輯視覺", desc: "為獨立搖滾樂團設計專輯封面、巡演海報與周邊商品，粗獷的手繪風格搭配霓虹配色。" },
  { title: "夜行動物圖鑑", cat: "illus", label: "插畫", emoji: "🦉", bg: "linear-gradient(135deg,#5a189a,#240046)",
    short: "科普插畫圖鑑", desc: "繪製 30 種夜行性動物的科普插畫，並設計資訊圖表說明牠們的習性與棲地。" },
  { title: "零食雷達儀表板", cat: "web", label: "網頁", emoji: "📊", bg: "linear-gradient(135deg,#f4a261,#9c4a1a)",
    short: "資料視覺化儀表板", desc: "即時資料視覺化儀表板，使用圖表與熱度圖分析庫存、銷售與趨勢，介面以深色模式為主。" },
  { title: "浣熊貼圖組", cat: "illus", label: "插畫", emoji: "🦝", bg: "linear-gradient(135deg,#6c757d,#212529)",
    short: "通訊軟體貼圖 40 款", desc: "一套 40 款的浣熊動態貼圖，表情豐富，從「偷吃被抓」到「午夜加班」應有盡有。" },
];

const grid = document.getElementById("worksGrid");
const modal = document.getElementById("modal");
let lastFocus = null;

function renderWorks(filter = "all") {
  grid.innerHTML = "";
  works
    .filter((w) => filter === "all" || w.cat === filter)
    .forEach((w, i) => {
      const card = document.createElement("article");
      card.className = "work";
      card.tabIndex = 0;
      card.style.animationDelay = `${i * 60}ms`;
      card.innerHTML = `
        <div class="thumb" style="background:${w.bg}">${w.emoji}</div>
        <div class="work-body">
          <span class="tag">${w.label}</span>
          <h3>${w.title}</h3>
          <p>${w.short}</p>
        </div>`;
      card.addEventListener("click", () => openModal(w));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(w); }
      });
      grid.appendChild(card);
    });
}

document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    renderWorks(btn.dataset.filter);
  });
});

function openModal(w) {
  lastFocus = document.activeElement;
  const thumb = document.getElementById("modalThumb");
  thumb.style.background = w.bg;
  thumb.textContent = w.emoji;
  document.getElementById("modalTitle").textContent = w.title;
  document.getElementById("modalTags").textContent = `#${w.label}　${w.short}`;
  document.getElementById("modalDesc").textContent = w.desc;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  lastFocus && lastFocus.focus();
}

modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
modal.querySelector(".modal-close").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

// 手機選單
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

// 浣熊團隊：點擊顯示台詞
document.querySelectorAll(".member").forEach((m) => {
  m.querySelector(".member-photo").dataset.quote = m.dataset.quote;
  const toggleTalk = () => {
    document.querySelectorAll(".member.talk").forEach((o) => o !== m && o.classList.remove("talk"));
    m.classList.toggle("talk");
  };
  m.addEventListener("click", toggleTalk);
  m.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleTalk(); }
  });
});

// 角落偷看的浣熊
const peek = document.getElementById("peek");
const peekBubble = document.getElementById("peekBubble");
const peekLines = ["嗨！要回到上面嗎？", "我聞到你在找作品～", "要帶我去兜風嗎？", "咻——回到頂端！", "有零食嗎？👀"];
window.addEventListener("scroll", () => {
  peek.classList.toggle("show", window.scrollY > 500);
}, { passive: true });
peek.addEventListener("mouseenter", () => {
  peekBubble.textContent = peekLines[Math.floor(Math.random() * peekLines.length)];
});
peek.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// 技能百分比文字
document.querySelectorAll(".skill").forEach((s) => {
  s.querySelector("span").dataset.lv = s.style.getPropertyValue("--lv") + "%";
});

// 數字滾動
function countUp(el) {
  const target = +el.dataset.count;
  const start = performance.now();
  const step = (now) => {
    const p = Math.min((now - start) / 1200, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// 捲動進場
document.querySelectorAll(".section-title, .section-sub, .about-card, .skill, .contact-form, .team-grid")
  .forEach((el) => el.classList.add("reveal"));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    entry.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(entry.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// 聯絡表單（純前端示範）
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = e.target.name.value.trim();
  document.getElementById("formMsg").textContent = `謝謝你，${name}！浣熊已經收到訊息，午夜前會回覆你 🌙`;
  e.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderWorks();
