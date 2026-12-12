// Renders the page from content.js. You normally never need to edit this file.
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
let filter = "All";

function card(e) {
  const c = el("div", "card");
  const top = el("div", "top");
  top.append(el("span", "type", e.type));
  if (e.status) top.append(el("span", "status", e.status));
  c.append(top, el("h3", null, e.title));
  if (e.meta) c.append(el("div", "meta", e.meta));
  if (e.body) c.append(el("p", "body", e.body));
  if (e.tags && e.tags.length) {
    const t = el("div", "tags");
    e.tags.forEach(x => t.append(el("span", "tag", x)));
    c.append(t);
  }
  if (e.links && e.links.length) {
    const l = el("div", "links");
    e.links.forEach(x => {
      const a = el("a", null, x.label);
      a.href = x.url;
      a.target = "_blank";
      a.rel = "noopener";
      l.append(a);
    });
    c.append(l);
  }
  return c;
}

function render() {
  document.getElementById("name").textContent = SITE.profile.name;
  document.getElementById("tag").textContent = SITE.profile.tagline;
  document.getElementById("about").textContent = SITE.profile.about;
  const tabs = document.getElementById("tabs");
  tabs.textContent = "";
  ["All", ...SITE.types].forEach(t => {
    const b = el("button", "tab" + (t === filter ? " on" : ""), t);
    b.onclick = () => { filter = t; render(); };
    tabs.append(b);
  });
  const list = document.getElementById("list");
  list.textContent = "";
  SITE.entries
    .filter(e => filter === "All" || e.type === filter)
    .forEach(e => list.append(card(e)));
  const foot = document.getElementById("foot");
  foot.textContent = "";
  (SITE.profile.links || []).forEach(x => {
    const a = el("a", null, x.label);
    a.href = x.url;
    a.target = "_blank";
    a.rel = "noopener";
    foot.append(a, document.createTextNode("   "));
  });
}
render();
