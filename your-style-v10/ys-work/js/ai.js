/* ai.js — Maslahatchi sahifasi.
   USE_AI = false  -> kalitsiz, tayyor maslahatlar (js/data/advice.js). Hech qanday tashqi xizmat kerak emas.
   USE_AI = true   -> haqiqiy AI: Supabase Edge Function "ai-chat" (Gemini kaliti faqat Supabase Secrets'da,
                      kunlik limit serverda, supabase/ai.sql). Yoqish uchun: GEMINI_API_KEY ni Secrets'ga qo'shing va shu yerda true qiling. */
import { supabase } from "./supabase.js";

const USE_AI = false;

const $ = (s) => document.querySelector(s), t = (k) => window.i18n.t(k), esc = (s) => window.YS.esc(s);
const ROOMS = ["living", "bedroom", "kitchen", "bathroom", "office", "kids"], SIZES = ["small", "medium", "large"], MOODS = ["calm", "luxury", "cozy", "modern", "bright", "dark"];
const QUICK = ["q1", "q2", "q3", "q4"];
let userId = null, history = [], busy = false, lastRemaining = null;
const keyOf = () => "ys-ai-" + (userId || "guest");

/* Xavfsiz oddiy formatlash: **qalin**, "- " ro'yxat, qator uzilishi (avval HTML escape qilinadi) */
function fmt(text) {
  const lines = esc(text).split("\n"); let html = "", list = false;
  for (const raw of lines) {
    const line = raw.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"), m = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);
    if (m) { if (!list) { html += "<ul>"; list = true; } html += "<li>" + m[1] + "</li>"; continue; }
    if (list) { html += "</ul>"; list = false; }
    html += line.trim() ? "<p>" + line + "</p>" : "";
  }
  return html + (list ? "</ul>" : "");
}
const save = () => { try { localStorage.setItem(keyOf(), JSON.stringify(history.slice(-30))); } catch (e) { /* ruxsat yo'q */ } };
const load = () => { try { const v = JSON.parse(localStorage.getItem(keyOf()) || "[]"); history = Array.isArray(v) ? v.filter((m) => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant")).map((m) => ({ role: m.role, content: m.content, palette: Array.isArray(m.palette) ? m.palette.filter(hexOk) : undefined })) : []; } catch (e) { history = []; } };


/* ---------- Tayyor maslahatchi (AI emas) ---------- */
const A = () => window.YS.advice, L = () => window.i18n.current(), pick = (o) => (o && (o[L()] || o.en)) || "";
const lc = (s) => String(s).toLocaleLowerCase(L());
const hexOk = (c) => /^#[0-9a-f]{6}$/i.test(c);
function adviceFinder(room, size, mood) {
  const a = A(), styles = (a.moods[mood] || a.moods.calm), r = a.rooms[room] || a.rooms.living;
  const intro = t("ai.adv.intro").replace("{size}", lc(t("ai.size." + size))).replace("{room}", lc(t("ai.room." + room))).replace("{mood}", lc(t("ai.mood." + mood)));
  let out = intro + "\n\n", pal = [];
  styles.forEach((st, i) => {
    out += "**" + (i + 1) + ". " + pick(st.name) + "**\n- " + t("ai.adv.colors") + ": " + pick(st.colors) + "\n- " + t("ai.adv.materials") + ": " + pick(st.materials) + "\n\n";
    pal.push(...st.palette);
  });
  out += "**" + t("ai.adv.light") + ":** " + pick(r.light) + "\n\n**" + t("ai.adv.layout") + ":** " + pick(r.layout) + "\n\n**" + t("ai.adv.sizeTip") + ":** " + pick(a.sizes[size] || a.sizes.medium);
  return { content: out, palette: pal.slice(0, 8) };
}
function adviceFree(text) {
  const words = lc(text).replace(/[^\p{L}\p{N}\s'’‘-]/gu, " ").split(/\s+/).filter((w) => w.length >= 3);
  let best = null, bestScore = 0;
  for (const f of A().faq) {
    const hay = lc(f.k + " " + pick(f.q));
    let sc = 0;
    for (const w of words) { const stem = w.length > 5 ? w.slice(0, w.length - 1) : w; if (hay.includes(stem)) sc += w.length >= 5 ? 2 : 1; }
    if (sc > bestScore) { bestScore = sc; best = f; }
  }
  return bestScore >= 2 ? { content: pick(best.a) } : { content: t("ai.adv.noMatch") };
}
const typingHtml = () => '<div class="ai-msg ai-msg--assistant ai-typing"><span class="ai-who">' + esc(t("ai.assistant")) + "</span><div><i></i><i></i><i></i></div></div>";
async function askLocal(userText, compute) {
  if (busy) return; busy = true; $("#aiSend").disabled = true; status("");
  history.push({ role: "user", content: userText.slice(0, 1000) }); save(); drawLog(typingHtml());
  await new Promise((r) => setTimeout(r, 450));
  history.push({ role: "assistant", ...compute() }); save();
  busy = false; $("#aiSend").disabled = false; drawLog(); drawStatic();
}

function bubble(m) { return '<div class="ai-msg ai-msg--' + m.role + '"><span class="ai-who">' + esc(t(m.role === "user" ? "ai.you" : "ai.assistant")) + "</span><div>" + (m.role === "user" ? "<p>" + esc(m.content).replace(/\n/g, "<br>") + "</p>" : fmt(m.content) + swatches(m)) + "</div></div>"; }
const swatches = (m) => Array.isArray(m.palette) && m.palette.length ? '<div class="ai-swatches">' + m.palette.filter(hexOk).map((c) => '<span style="background:' + c + '" title="' + c + '"></span>').join("") + "</div>" : "";
function drawLog(extra) {
  const log = $("#aiLog");
  log.innerHTML = '<div class="ai-msg ai-msg--assistant"><span class="ai-who">' + esc(t("ai.assistant")) + "</span><div><p>" + esc(t(USE_AI ? "ai.welcome" : "ai.adv.welcome")) + "</p></div></div>" + history.map(bubble).join("") + (extra || "");
  log.scrollTop = log.scrollHeight;
}
function drawStatic() {
  const opts = (list, p) => list.map((k) => '<option value="' + k + '">' + esc(t("ai." + p + "." + k)) + "</option>").join("");
  const keep = [$("#fRoom").value, $("#fSize").value, $("#fMood").value];
  $("#fRoom").innerHTML = opts(ROOMS, "room"); $("#fSize").innerHTML = opts(SIZES, "size"); $("#fMood").innerHTML = opts(MOODS, "mood");
  [$("#fRoom"), $("#fSize"), $("#fMood")].forEach((el, i) => { if (keep[i]) el.value = keep[i]; });
  $("#aiQuick").innerHTML = USE_AI ? QUICK.map((k) => '<button type="button" class="ai-chip" data-q="' + k + '">' + esc(t("ai." + k)) + "</button>").join("")
    : [0, 1, 2, 3].map((i) => '<button type="button" class="ai-chip" data-f="' + i + '">' + esc(pick(A().faq[i].q)) + "</button>").join("");
  const dis = document.querySelector("[data-i18n='ai.disclaimer']"); if (dis) dis.textContent = t(USE_AI ? "ai.disclaimer" : "ai.adv.disclaimer");
  $("#aiRemain").textContent = !USE_AI || lastRemaining == null ? "" : t("ai.remaining").replace("{n}", lastRemaining).replace("{max}", 15) + " ·";
}
const status = (msg, err) => { const el = $("#aiStatus"); el.textContent = msg || ""; el.classList.toggle("is-error", !!err); };

async function ask(text) {
  text = (text || "").trim(); if (!text || busy) return;
  if (!USE_AI) return askLocal(text, () => adviceFree(text));
  busy = true; $("#aiSend").disabled = true; status("");
  history.push({ role: "user", content: text.slice(0, 1000) }); save(); drawLog('<div class="ai-msg ai-msg--assistant ai-typing"><span class="ai-who">' + esc(t("ai.assistant")) + "</span><div><i></i><i></i><i></i></div></div>");
  try {
    const { data, error } = await supabase.functions.invoke("ai-chat", { body: { messages: history.slice(-10), lang: window.i18n.current() } });
    if (error) {
      let code = "", body = null;
      try { body = error.context && (await error.context.json()); code = body && body.error; } catch (e) { /* javob JSON emas */ }
      if (code === "limit") { lastRemaining = 0; throw new Error(t("ai.errLimit")); }
      if (code === "not_configured" || /not found|404|Failed to send|fetch/i.test(String(error.message))) throw new Error(t("ai.errSetup"));
      if (code === "unauthorized") throw new Error(t("ai.errLogin"));
      throw new Error(t("ai.errGeneric"));
    }
    history.push({ role: "assistant", content: String(data.reply || "") }); save();
    if (typeof data.remaining === "number") lastRemaining = data.remaining;
  } catch (err) {
    history.pop(); save(); status(err.message || t("ai.errGeneric"), true); $("#aiInput").value = text;   // savol yo'qolmasin
  } finally { busy = false; $("#aiSend").disabled = false; drawLog(); drawStatic(); }
}

$("#aiForm").addEventListener("submit", (e) => { e.preventDefault(); const v = $("#aiInput").value; $("#aiInput").value = ""; $("#aiInput").style.height = ""; ask(v); });
$("#aiInput").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#aiForm").requestSubmit(); } });
$("#aiInput").addEventListener("input", (e) => { e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px"; });
$("#aiQuick").addEventListener("click", (e) => {
  const f = e.target.closest("[data-f]"); if (f && !USE_AI) { const item = A().faq[+f.dataset.f]; askLocal(pick(item.q), () => ({ content: pick(item.a) })); return; }
  const b = e.target.closest("[data-q]"); if (b) ask(t("ai." + b.dataset.q));
});
$("#fGo").addEventListener("click", () => {
  if (!USE_AI) { const r = $("#fRoom").value, z = $("#fSize").value, m = $("#fMood").value; askLocal(t("ai.room." + r) + " · " + t("ai.size." + z) + " · " + t("ai.mood." + m), () => adviceFinder(r, z, m)); return; }
  const v = (id, p) => t("ai." + p + "." + $(id).value).toLocaleLowerCase(window.i18n.current());
  ask(t("ai.finderPrompt").replace("{room}", v("#fRoom", "room")).replace("{size}", v("#fSize", "size")).replace("{mood}", v("#fMood", "mood")));
});
$("#aiClear").addEventListener("click", () => { history = []; save(); status(""); drawLog(); });

try {
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error("no-session");
  userId = data.session.user.id; load(); drawStatic(); drawLog();
  document.addEventListener("langchange", () => { drawStatic(); drawLog(); });
} catch (err) { location.replace("login.html"); }
