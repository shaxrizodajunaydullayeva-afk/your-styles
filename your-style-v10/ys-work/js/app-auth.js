/* app-auth.js — asosiy ilova faqat KIRGAN foydalanuvchilar uchun.
   Sessiya bo'lmasa (yoki tekshirib bo'lmasa) login sahifasiga qaytaradi. */
import { supabase } from "./supabase.js";

const body = document.body;
try {
  const { data } = await supabase.auth.getSession();
  const session = data && data.session;
  if (!session) throw new Error("no-session");
  try { sessionStorage.setItem("ys-workspace", "1"); } catch (e) {}
  const u = session.user, meta = u.user_metadata || {};
  const name = (meta.full_name || meta.name || u.email || "?").trim();
  body.dataset.userId = u.id;
  body.dataset.userName = name;
  const av = document.getElementById("avatar");
  if (av) { av.textContent = name.charAt(0).toUpperCase(); av.title = name; }
  document.dispatchEvent(new CustomEvent("ys:authenticated", { detail: { userId: u.id, userName: name } }));
  body.classList.remove("is-checking");
} catch (err) {
  try { sessionStorage.removeItem("ys-workspace"); } catch (e) {}
  location.replace("login.html");
}
