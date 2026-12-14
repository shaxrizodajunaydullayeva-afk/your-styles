/* supabase.js — Supabase bilan ulanish (bitta joyda).
   Bu yerda faqat OCHIQ (publishable) kalit turadi — uni sayt kodida saqlash xavfsiz.
   Hech qachon "service_role" yoki "secret" kalitni bu yerga yozmang! */
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://ssjzlecanochogjoktgm.supabase.co";
const SUPABASE_KEY = "sb_publishable_Wq9AN5IDdBal6H1ymjzkgQ_W6CT6lna";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
