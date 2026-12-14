/* header-auth.js — bosh sahifa headerini foydalanuvchi holatiga moslaydi.
   Kirgan bo'lsa: "Kirish" yashiriladi, "Boshlash" tugmasi "Profilim"ga aylanadi.
   Kirmagan bo'lsa: hech narsa o'zgarmaydi. */
import { supabase } from "./supabase.js";

const t = (k) => window.i18n.t(k);

function setLabel(el, key) {
  el.dataset.i18n = key;                       // til almashganda ham to'g'ri tarjima bo'lishi uchun
  const text = t(key);
  if (text !== key) el.textContent = text;     // tarjima yuklangan bo'lsa, darrov qo'yamiz
}

try {
  const { data } = await supabase.auth.getSession();
  let inWorkspace = false;
  try { inWorkspace = sessionStorage.getItem("ys-workspace") === "1"; } catch (e) {}
  if (inWorkspace && !data.session) {
    try { sessionStorage.removeItem("ys-workspace"); } catch (e) {}
    location.replace("login.html");
  }
  if (data.session) {
    const user = data.session.user, name = (user.user_metadata?.full_name || user.user_metadata?.name || user.email || "?").trim();
    const avatar = document.getElementById("avatar");
    if (avatar) { avatar.textContent = name.charAt(0).toUpperCase(); avatar.title = name; }
    if (!inWorkspace) {
      const cta = document.querySelector(".header__cta");
      const login = document.querySelector(".header__login");
      const mobile = document.querySelector(".nav__auth");
      if (login) login.style.display = "none";
      if (cta) { cta.href = "app.html"; setLabel(cta, "nav.openApp"); }
      if (mobile) { mobile.href = "app.html"; setLabel(mobile, "nav.openApp"); }
    }
  }
} catch (err) {
  let inWorkspace = false;
  try { inWorkspace = sessionStorage.getItem("ys-workspace") === "1"; } catch (e) {}
  if (inWorkspace) {
    try { sessionStorage.removeItem("ys-workspace"); } catch (e) {}
    location.replace("login.html");
  } else {
    console.error("[header-auth]", err);
  }
}
