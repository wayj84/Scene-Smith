const preference = "layer-card-workspace-theme";

export function workspaceTheme(dialog: HTMLDialogElement, toggle = false) {
  let light = dialog.classList.contains("day");
  if (toggle) light = !light;
  else {
    try { light = localStorage.getItem(preference) === "light"; } catch { /* defaults to dark */ }
  }
  dialog.classList.toggle("day", light);
  if (toggle) {
    try { localStorage.setItem(preference,light ? "light" : "dark"); } catch { /* session only */ }
  }
  dialog.querySelectorAll<HTMLElement>('[data-a="theme"]').forEach(b => {
    b.setAttribute("aria-pressed", String(light));
    b.title = light ? "Switch to dark workspace" : "Switch to light workspace";
  });
}

export const WORKSPACE_THEME = `
.lc-ws {
  --desk:#151e2a; --surface:#222e3c; --button:#324052; --line:#405065; --ink:#f3f7fc;
  --muted:#b2c1d3; --accent:#126c86; --hover:#3b5065; --dot:#ffffff18;
}
.lc-ws.day {
  --desk:#dce4ec; --surface:#fafcfe; --button:#eef3f9; --line:#cbd6df; --ink:#172b3f;
  --muted:#4c6074; --hover:#d3e8f1; --dot:#12395b26;
}
.lc-ws .ws { grid-template-rows:46px minmax(0,1fr) 36px; }
.lc-ws .view { background:radial-gradient(var(--dot) 1px,transparent 1px) 0 0 / 16px 16px,var(--desk); }
.lc-ws :is(.opts,.tools,.status,.menu,.side,.pmenu.on,.nav) {
  background:var(--surface); color:var(--ink); border-color:var(--line);
}
.lc-ws :is(.opts,.status,.tools,.pmenu,.nav) button {
  border-radius:7px; color:var(--ink); background:var(--button); border-color:transparent;
}
.lc-ws .opts .menu button { background:transparent; }
.lc-ws .opts .menu { border-radius:10px; padding:6px; }
.lc-ws :is(.opts,.status,.tools,.pmenu,.nav) button:hover,
.lc-ws .menubar > .m.open > button,.lc-ws .menubar > .m > button:hover {
  color:var(--ink); background:var(--hover);
}
.lc-ws :is(.tools button.on,.opts .primary,.opts [data-a=studio].studio-link) {
  color:white; background:var(--accent);
}
.lc-ws .opts .title,.lc-ws .nav-head { color:var(--ink); font-weight:650; }
.lc-ws .nav-head button,.lc-ws .nav-zoom,.lc-ws .status .st-hint,.lc-ws .opts .ver,.lc-ws .opts .k {color:var(--muted);}
.lc-ws .opts .title { display:flex; align-items:center; gap:10px; }
.lc-ws .opts .title::before { content:""; width:15px; height:11px; background:#39c4ce; border-radius:2px;
  transform:skewY(-15deg); box-shadow:3px 4px 0 #237b9c,6px 8px 0 #465da1; margin:0 5px 6px 0; }
.lc-ws .opts button:focus-visible, .lc-ws .tools button:focus-visible { outline:2px solid #24accb; }
.lc-ws .status { gap:10px; }
.lc-ws .status button { min-height:28px; }
.lc-ws .opts .studio-link { font-weight:600; padding-inline:12px; }
.lc-ws .opts .menu button { white-space:nowrap; }
.lc-ws .opts .menu button .k { color:var(--muted); }
.lc-ws .nav-box { background:var(--desk); }
.lc-ws.day .side { color-scheme:light; --lc-accent:#126c86; --primary-color:#126c86; }
.lc-ws.day .cond-toggle,.lc-ws.day .mode-bar,.lc-ws.day .pbar,.lc-ws.day .p-head {
  color:var(--ink); background:var(--surface); border-color:var(--line);
}
.lc-ws.day .lc-tool { background:var(--surface); color:var(--ink); color-scheme:light; }
.lc-ws.day .lc-tool label,.lc-ws.day .lc-tool small,.lc-ws.day .lc-tool .sim-entity b { color:var(--muted); }
.lc-ws.day .lc-tool input { background:white; color:var(--ink); border-color:var(--line); }
.lc-ws.day .lc-tool .result:not(.active):not(:hover) { color:var(--ink); }
.lc-ws.day .lc-tool .result:is(.active,:hover) small { color:white; }
.lc-ws.day .lc-tool summary { color:#126c86; }
.lc-ws.day select option { color:var(--ink); background:white; }
@media(max-width:1150px){
  .lc-ws .opts .title,.lc-ws .opts .ver,.lc-ws .status .st-hint { display:none; }
  .lc-ws .opts { gap:3px; }
}
@media(max-width:940px) {
  .lc-ws .opts > :is([data-a="100"],[data-a="out"],[data-a="in"],.zoom-val,.vsep,.find-link) { display:none; }
}
.lc-ws.phone .opts > :is(.studio-link,.find-link,.theme-link,.title) { display:none; }
`;
