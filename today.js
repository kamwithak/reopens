(() => {
document.body.insertAdjacentHTML("beforeend", "<style>\n.today { position: fixed; z-index: 20; right: max(20px, env(safe-area-inset-right)); bottom: max(20px, env(safe-area-inset-bottom));\n  box-sizing: border-box; width: 264px; max-width: calc(100vw - 40px); padding: 11px 14px 13px; background: #fbfaf7; color: #363636;\n  border: 1px solid #bdb8ac; border-top: 2px solid #121212; font: 13px/1.4 \"Reopen Figures\", \"Libre Franklin\", \"Helvetica Neue\", Helvetica, Arial, sans-serif; }\n.today[hidden], .today [hidden] { display: none !important; }      /* the button's own display would win */\n.today span { display: block; text-wrap: balance; }\n.today b { display: block; padding-right: 24px; color: #121212; font-weight: 600; }\n@media (min-width: 641px) { .today:has(ol:not([hidden])) { width: 300px; } }      /* a list, with its button and link on one line */\n.today ol { margin: 8px 0 0; padding: 0; list-style: none; border-top: 1px solid #e5e2da; }\n.today li { display: flex; justify-content: space-between; gap: 12px; padding: 4px 0; border-bottom: 1px solid #e5e2da; color: #121212; font-variant-numeric: tabular-nums; }\n.today div { display: flex; flex-wrap: wrap; align-items: center; gap: 0 14px; }\n.today .also { margin-top: 10px; color: #363636; text-decoration: underline 1px #bdb8ac; text-underline-offset: 3px; }\n.today .also:hover { color: #121212; text-decoration-color: #121212; }\n.today .go { display: inline-block; margin-top: 10px; padding: 7px 14px; background: #121212; color: #fbfaf7; font-weight: 600; text-decoration: none; }\n.today .go:hover { background: #363636; }\n.today button { position: absolute; top: 0; right: 0; width: 38px; height: 38px; padding: 0; border: 0; background: none; color: #727272;\n  font: 18px/1 \"Reopen Figures\", \"Libre Franklin\", \"Helvetica Neue\", Helvetica, Arial, sans-serif; cursor: pointer; }\n.today button:hover { color: #121212; }\n@media (max-width: 640px) {      /* on a phone the list would cover the page: the button leads to it */\n  .today ol { display: none; }\n  .today .go { padding: 12px 16px; }\n  .today .also { padding: 12px 0; }\n  .today button { width: 44px; height: 44px; }\n}\n@media print { .today { display: none; } }\n</style><aside class=today id=today role=status hidden><b></b><span class=text></span><ol hidden></ol><div><a class=go hidden></a><a class=also hidden></a></div><button type=button aria-label='Close'>×</button></aside>");
const box = document.getElementById("today"), at = location.pathname.replace(/\/$/, "");
let closed = "";
try { closed = localStorage.getItem("today") || ""; } catch {}
let now = null;
const show = n => {
  now = n;
  box.hidden = !n || closed === n.key || (n.here || []).some(p => p.replace(/\/$/, "") === at);
  if (box.hidden || box.dataset.said === JSON.stringify(n)) return;
  box.dataset.said = JSON.stringify(n);
  box.querySelector("b").textContent = n.title;
  box.querySelector(".text").textContent = n.text;
  const list = box.querySelector("ol");
  list.hidden = !(n.rows || []).length;
  list.replaceChildren(...(n.rows || []).map(r => {
    const li = document.createElement("li");
    li.append(...r.map(x => Object.assign(document.createElement("span"), { textContent: x })));
    return li;
  }));
  for (const [a, to] of [[box.querySelector(".go"), n.go], [box.querySelector(".also"), n.also]]) {
    a.hidden = !to;
    if (to) [a.textContent, a.href] = to;
  }
};
box.querySelector("button").addEventListener("click", () => {
  closed = now.key; box.hidden = true;
  try { localStorage.setItem("today", closed); } catch {}
});

let data = null;
const say = () => {
  if (!data) return;
  const t = Date.now(), day = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(t);
  const due = data.due.find(d => d[0] >= day), go = ["Read the report", data.href];
  if (data.latest === day) return show(data.final
    ? { key: day + " ready", title: "Today's report", text: "Ready to read.", go, here: [data.href] }
    : { key: day + " wait", title: "Today's report", text: "First figures are in. " + (t < due[3] ? `Final by ${due[2]} ET.` : "The rest is on its way."), go, here: [data.href] });
  if (!due) return show(null);
  if (due[0] > day) return show({ key: due[0] + " next", title: "Next report", text: `${due[1]}, by ${due[2]} ET.` });
  show({ key: day + " wait", title: "Today's report", text: t < due[3] ? `Not ready yet. Come back at ${due[2]} ET.` : "Running late. It will show here as soon as it's out." });
};
const read = async () => {
  if (document.hidden) return;
  try { const r = await fetch("/today.json", { cache: "no-cache" }); if (r.ok) data = await r.json(); } catch {}
  say();
};
read();
setInterval(read, 120000);
document.addEventListener("visibilitychange", read);
})();
