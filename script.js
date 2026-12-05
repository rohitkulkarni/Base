// === MOBILE SHORTCUTS ===
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);
const on = (id, event, fn) => $(id).addEventListener(event, fn);
const log = console.log;
// ========================

log("Script Loaded");

/* Example using your earlier code:
on("btn", "click", () => {
  $("result").textContent = "Rohit";
}); */

log("hello");
console.log("Script Loaded");
