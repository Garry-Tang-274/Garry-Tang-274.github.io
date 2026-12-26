const byId = id => document.getElementById(id);
const root = document.documentElement;
const language = byId("language");
const prints = document.querySelector(".prints");
const pair = prints.querySelector(".pair");
const frames = [...pair.querySelectorAll("img")];
const caption = byId("caption");
const original = "https://light-between-photo-atelier.garrytang.chatgpt.site/covers/";
const first = img => [img.getAttribute("src").split("/").pop().split(".")[0], img.alt, img.dataset.alt];
const sets = [
  {
    caption: [...caption.children].map(el => el.textContent),
    photos: frames.map(first),
  },
  {
    caption: ["Two kinds of shade", "树荫下，日光里"],
    photos: [
      ["p084", "A pedestrian holds up a bag against the sun beside a striped wall.", "行人举着包遮阳，走过黑白相间的墙面。"],
      ["r00017", "Sunlight through golden maple leaves.", "光穿过树冠，照亮金色的枫叶。"],
    ],
  },
  {
    caption: ["The last light, the first lamps", "日落，夜市亮灯"],
    photos: [
      ["r00090", "A figure looking at a phone at sunset.", "夕阳和楼群前，一个人低头看手机。"],
      ["p039", "A lamp lights up the vegetables at a night market.", "夜市小摊的灯照亮蔬菜和桌面。"],
    ],
  },
];
const ordinal = n => String(n).padStart(2, "0");
let chinese = new URL(location.href).searchParams.get("lang") === "zh";
let current = 0;

function showPair(index) {
  current = (index + sets.length) % sets.length;
  const set = sets[current];
  pair.dataset.set = current;
  set.photos.forEach(([id, en, zh], i) => {
    const img = frames[i];
    const next = "images/" + id + ".webp";
    if (img.getAttribute("src") !== next) img.src = next;
    img.alt = chinese ? zh : en;
    img.parentElement.href = original + id + "-4096.webp";
  });
  caption.textContent = set.caption[Number(chinese)];
  byId("count").textContent = ordinal(current + 1) + " / " + ordinal(sets.length);
}

byId("prev").onclick = () => showPair(current - 1);
byId("next").onclick = () => showPair(current + 1);
prints.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showPair(current + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
prints.querySelector(".controls").hidden = false;

const images = [...document.querySelectorAll("main > :not(.opening) img[data-alt]")]
  .map(img => ({img, en: img.alt, zh: img.dataset.alt}));
function applyLanguage() {
  root.lang = chinese ? "zh-CN" : "en";
  language.textContent = chinese ? "English" : "中文";
  language.lang = chinese ? "en" : "zh-CN";
  document.title = chinese ? "唐直 · 作品选" : "Zhi Tang 唐直 · Selected work";
  for (const {img, en, zh} of images) img.alt = chinese ? zh : en;
  showPair(current);
}
language.onclick = () => {
  chinese = !chinese;
  const next = new URL(location.href);
  if (chinese) next.searchParams.set("lang", "zh");
  else next.searchParams.delete("lang");
  history.replaceState(null, "", next);
  applyLanguage();
};
language.hidden = false;
applyLanguage();

// Each article remains a complete, linkable entry on phones and without JavaScript.
const wide = matchMedia("(min-width: 801px)");
const choices = byId("choices");
const panels = [...document.querySelectorAll(".collection article")];
const tabs = panels.map((panel, i) => {
  const tab = document.createElement("button");
  tab.id = "tab-" + panel.id;
  tab.type = "button";
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panel.id);
  const n = document.createElement("i");
  n.setAttribute("aria-hidden", "true");
  n.textContent = ordinal(i + 1);
  tab.append(n, ...[...panel.querySelector("h3").children].map(el => el.cloneNode(true)));
  tab.onclick = () => activate(i, true);
  choices.append(tab);
  return tab;
});
let selected = 0;
function activate(index, userAction = false) {
  selected = index;
  choices.hidden = !wide.matches;
  panels.forEach((panel, i) => {
    const active = i === index;
    const button = tabs[i];
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    panel.hidden = wide.matches && !active;
    panel.querySelector("h3").hidden = wide.matches;
    if (wide.matches) {
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", button.id);
    } else {
      panel.removeAttribute("role");
      panel.removeAttribute("aria-labelledby");
    }
  });
  if (userAction) {
    const next = new URL(location.href);
    next.hash = panels[index].id;
    history.replaceState(null, "", next);
  }
}
choices.onkeydown = event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const length = tabs.length;
  const move = {ArrowUp: (selected + length - 1) % length, ArrowDown: (selected + 1) % length, Home: 0, End: length - 1};
  if (!Object.hasOwn(move, event.key)) return;
  event.preventDefault();
  activate(move[event.key], true);
  tabs[selected].focus();
};
function followHash() {
  const index = panels.findIndex(panel => location.hash === "#" + panel.id);
  activate(index < 0 ? selected : index);
  if (index >= 0 && wide.matches) byId("work").scrollIntoView({behavior: "instant"});
}
wide.addEventListener("change", () => activate(selected));
window.addEventListener("hashchange", followHash);
followHash();
