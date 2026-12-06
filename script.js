/*
// === MOBILE SHORTCUTS ===
const $ = (id) => document.getElementById(id);
const $$ = (sel) => document.querySelectorAll(sel);
const on = (id, event, fn) => $(id).addEventListener(event, fn);
const log = console.log;
// ========================

log("Script Loaded");

Example using your earlier code:
on("btn", "click", () => {
  $("result").textContent = "Rohit";
}); 

log("hello");
console.log("Script Loaded");
*/
// --- MY HELPERS ---
const cl = console.log;
const warn = console.warn;
const err = console.error;
const clear = console.clear;

const getId = (id) => document.getElementById(id);
const getOne = (selector) => document.querySelector(selector);
const getAll = (selector) => document.querySelectorAll(selector);

const setText = (el, text) => { el.textContent = text; };
const hide = (el) => { el.style.display = "none"; };
const show = (el) => { el.style.display = "block"; };

const make = (tag) => document.createElement(tag);
const on = (el, event, fn) => { el.addEventListener(event, fn); };

