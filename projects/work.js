const byId = id => document.getElementById(id);
const language = byId("language");
const photo = byId("photo");
const link = byId("photo-link");
const archive = "/assets/photography/";
const pictures = [
  {
    name: "Chengdu · 成都", src: photo.getAttribute("src"), full: link.getAttribute("href"),
    en: photo.alt, zh: "两个人共撑一把伞走过雨中的斑马线。",
  },
  {
    name: "Xinjiang · 新疆", src: archive + "xinjiang-desert-road.webp",
    en: "An aerial view of a road through the desert in Xinjiang.", zh: "从空中俯瞰穿过新疆荒地的公路。",
  },
  {
    name: "Li River · 漓江", src: archive + "gallery/photo-63103f81820d87b1-1600.webp",
    full: "https://github.com/Garry-Tang-274/Garry-Tang-274.github.io/releases/download/gallery-originals-20260927/photo-63103f81820d87b1.png",
    en: "The Li River winding through the hills seen from Xianggong Mountain.", zh: "从相公山望向蜿蜒在群峰间的漓江。",
  },
];
const url = new URL(location.href);
let chinese = url.searchParams.get("lang") === "zh";
let current = 0;

function changePhoto(offset) {
  current = (current + offset + pictures.length) % pictures.length;
  const next = pictures[current];
  if (photo.getAttribute("src") !== next.src) photo.src = next.src;
  photo.alt = chinese ? next.zh : next.en;
  link.href = next.full || next.src;
  byId("place").textContent = next.name;
  byId("counter").textContent = [current + 1, pictures.length].map(i => String(i).padStart(2, "0")).join(" / ");
}

const translatedImages = Array.from(document.querySelectorAll("img[data-alt]"),
  img => ({img, en: img.alt, zh: img.dataset.alt}));

function applyLanguage() {
  document.documentElement.lang = chinese ? "zh-CN" : "en";
  language.textContent = chinese ? "English" : "中文";
  document.title = chinese ? "作品选 · 唐直 Zhi Tang" : "Selected work · Zhi Tang 唐直";
  for (const {img, en, zh} of translatedImages) img.alt = chinese ? zh : en;
  changePhoto(0);
}

language.addEventListener("click", () => {
  chinese = !chinese;
  applyLanguage();
  const next = new URL(location.href);
  if (chinese) next.searchParams.set("lang", "zh");
  else next.searchParams.delete("lang");
  history.replaceState(null, "", next);
});
byId("prev").addEventListener("click", () => changePhoto(-1));
byId("next").addEventListener("click", () => changePhoto(1));
language.hidden = false;
document.querySelector(".controls").hidden = false;
applyLanguage();
