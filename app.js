const DEMO = !CONFIG.SUPABASE_URL || !CONFIG.SUPABASE_ANON_KEY;

const CATEGORIES = {
  expense: [["อาหาร","🍜"],["ของใช้ในบ้าน","🧺"],["ค่าน้ำค่าไฟ","💡"],["ค่าเช่า/ผ่อนบ้าน","🏠"],["เดินทาง","🚗"],
            ["การศึกษา","📚"],["สุขภาพ","💊"],["ช้อปปิ้ง","🛍️"],["บันเทิง","🎬"],["ผ่อนชำระหนี้","💳"],["อื่น ๆ","📦"]],
  income:  [["เงินเดือน","💼"],["OT","⏱️"],["ค่ากะ","🌙"],["เงินฝากจากเงินเหลือ","🏦"],["โบนัส","🎁"],["รายได้เสริม","💰"],["ขายของ","🏷️"],["เงินให้/ของขวัญ","🧧"],["อื่น ๆ","✨"]]
};
const LEGACY_ICONS = { "เงินเดือน": "💼", "OT": "⏱️", "เงินเดือนจ่ายรายจ่ายหลัก": "📌", "เงินเดือนส่วนจ่ายรายจ่ายหลัก": "📌" };
const CAT_COLORS = ["#16805F","#C23A4A","#D08A1E","#2F7FC1","#8456C4","#5E8C3A","#C2612D","#1F9A8E","#9C6B4E","#7B8794"];
const AV_COLORS = ["#16805F","#2F7FC1","#C2612D","#8456C4","#C23A4A","#1F9A8E","#D08A1E"];
const STATUSES = [
  ["work","มาทำงาน","--st-work"],["off","วันหยุด","--st-off"],["sick","ลาป่วย","--st-sick"],
  ["personal","ลากิจ","--st-personal"],["vacation","พักร้อน","--st-vacation"],["unpaid","ขาด/ไม่รับเงิน","--st-unpaid"]
];
const WD = ["อา","จ","อ","พ","พฤ","ศ","ส"];
const PERMS = [
  ["salary_all", "แก้เงินเดือน ปฏิทินงาน และยอดจริงของทุกคน", false],
  ["tx_all", "แก้/ลบรายการของคนอื่น (รับ–จ่าย กู้ยืม ออกให้ก่อน)", false],
  ["bills", "แก้รายจ่ายหลักของบ้าน", true],
  ["loans", "บันทึกกู้ยืมและออกให้ก่อน", true],
  ["family", "แก้ชื่อ/รูปบ้าน และเปิด–ปิดฟังก์ชัน", false]
];
const FEATURES = [
  ["io", "แท็บรับ–จ่าย", "กราฟและรายการรายรับรายจ่าย", true],
  ["salary", "เงินเดือน OT และปฏิทินงาน", "คำนวณค่าจ้างของแต่ละคน", true],
  ["shift", "ค่ากะ", "สวิตช์ค่ากะในปฏิทิน", true],
  ["slips", "ยอดจริงและรูปสลิป", "เทียบยอดจริงกับยอดคำนวณ", true],
  ["bills", "รายจ่ายหลัก", "จ่ายตามลำดับความสำคัญในหน้าเงินเดือน", true],
  ["dues", "ต้องจ่ายเดือนนี้", "รายการที่ต้องจ่าย วันครบกำหนด ติ๊กจ่ายแล้ว และเตือนในแชท DarkChat", true],
  ["salary_overview", "นับเงินเดือนที่คำนวณในหน้าภาพรวม", "ถ้าปิด ให้บันทึกเงินเดือนเป็นรายรับเองด้วยปุ่ม +", false],
  ["deposit", "ปุ่มฝากเงินคงเหลือ", "บันทึกเงินเหลือเป็นเงินฝาก", true],
  ["savings", "เงินเก็บและเป้าหมายออม", "ดูเงินเก็บคงเหลือ ตั้งเป้าหมาย", true],
  ["recurring", "รายการประจำอัตโนมัติ", "บันทึกรายการซ้ำทุกเดือนให้เอง", true],
  ["cat_budgets", "งบรายหมวด", "ตั้งงบแต่ละหมวด เตือนเมื่อใกล้เกิน", true],
  ["heatmap", "ปฏิทินสีการใช้จ่าย", "ดูว่าวันไหนใช้เงินเยอะ", true],
  ["loans", "กู้ยืม / คืนเงินกู้", "ยืมเงินเก็บหรือคนอื่น แล้วทยอยคืน", false],
  ["advances", "ออกให้ก่อน", "คิดกันเองว่าใครออกเงินให้ใคร", false],
  ["liabilities", "💳 หนี้สินของเรา", "บัตรเครดิต ผ่อนบ้าน/รถ ฯลฯ · จ่ายหนี้ลงรายจ่ายให้เอง · ภาระหนี้ต่อรายได้ · การ์ดหนี้สิน vs เงินเก็บในภาพรวม", false],
  ["personal", "งบส่วนตัว", "เงินใช้ส่วนตัวของแต่ละคน แบ่งเป็นรายวัน", false],
  ["business", "💼 ธุรกิจ / งานรับเหมา", "งวดเบิกเงิน เงินค้างรับ ต้นทุน (ไม่นับรวมรายรับรายจ่ายบ้าน)", false]
];
const SAVINGS_LENDER = "เงินเก็บ";
const SALARY_CATS = new Set(["เงินเดือน", "OT", "ค่ากะ"]);
const SAVE_CAT = "เงินฝากจากเงินเหลือ";
const BILL_CAT = "เงินเดือนส่วนจ่ายรายจ่ายหลัก"; const BILL_CAT_OLD = "เงินเดือนจ่ายรายจ่ายหลัก"; // เงินเดือนส่วนที่จ่ายรายจ่ายหลัก (ลงคู่กับรายจ่ายตอนฝากเงินคงเหลือ) นับแบบเดียวกับ SAVE_CAT
const isBillCat = (c) => c === BILL_CAT || c === BILL_CAT_OLD;
const isCarryCat = (c) => c === SAVE_CAT || isBillCat(c); // ย้ายเงินเหลือไปเก็บ ไม่นับเป็นรายได้ซ้ำในภาพรวม
const LEGACY_SLIP = "สลิปเงินเดือน รอบ"; // รายรับที่ปุ่มเก่าบันทึกไว้ ไม่นำมานับซ้ำ

/* ---------- helpers ---------- */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const round2 = (n) => Math.round((+n || 0) * 100) / 100;
const baht = (n) => { const v = Number(n || 0); const f = Math.abs(v % 1) > 0.004 ? 2 : 0; return "฿" + v.toLocaleString("th-TH", { minimumFractionDigits: f, maximumFractionDigits: 2 }); };
const bahtR = (n) => "฿" + Math.round(+n || 0).toLocaleString("th-TH");
const signed = (n) => (n < 0 ? "−" : "") + baht(Math.abs(n));
const shortNum = (n) => { const a = Math.abs(n); if (a >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M"; if (a >= 1e3) return (n / 1e3).toFixed(a >= 1e4 ? 0 : 1).replace(/\.0$/, "") + "k"; return String(Math.round(n * 10) / 10); };
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = (s) => { const [y, m, d] = String(s).slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); };
const monthStart = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const daysBetween = (a, b) => Math.round((b - a) / 864e5) + 1;
const lastDayOf = (y, m0) => new Date(y, m0 + 1, 0).getDate();
const monthLabel = (d) => d.toLocaleDateString("th-TH", { month: "short", year: "numeric" });
const monthShort = (d) => d.toLocaleDateString("th-TH", { month: "short" });
const dayLabel = (s) => parseYmd(s).toLocaleDateString("th-TH", { weekday: "short", day: "numeric", month: "short" });
const shortDate = (d) => d.toLocaleDateString("th-TH", { day: "numeric", month: "short" });
const initial = (name) => { const c = [...String(name || "").trim()].find(ch => !"เแโใไ".includes(ch)); return c || "?"; };
const catIcon = (type, name) => (CATEGORIES[type] || []).find(c => c[0] === name)?.[1] || LEGACY_ICONS[name]
  || (typeof state !== "undefined" && (state.data?.txCats || []).find(c => c.name === name && (c.type === type || type !== "income" && type !== "expense"))?.icon)
  || (type === "income" ? "✨" : "📦");
const avColor = (i) => AV_COLORS[i % AV_COLORS.length];
const statusOf = (k) => STATUSES.find(s => s[0] === k) || STATUSES[0];
// เรียงล่าสุดก่อน: วันที่ใหม่สุดขึ้นบน ถ้าวันเดียวกัน อันที่บันทึกทีหลังขึ้นก่อน
const newest = (field) => (a, b) => String(b[field] || "").slice(0, 10).localeCompare(String(a[field] || "").slice(0, 10)) || String(b.created_at || "").localeCompare(String(a.created_at || ""));
const sumItems = (arr) => (arr || []).reduce((a, x) => a + (+x.amount || 0), 0);
function eachDay(start, end, fn) { for (let d = new Date(start); d <= end; d = addDays(d, 1)) fn(d); }
function eachMonth(start, end, fn) { for (let m = monthStart(start); m <= end; m = addMonths(m, 1)) fn(m); }

function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.remove("hidden");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), 2400);
}
function friendlyError(e) {
  const m = (e && (e.message || e.error_description || e)) + "";
  if (m.includes("Invalid login credentials")) return "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
  if (m.includes("already registered") || m.includes("already been registered")) return "อีเมลนี้มีบัญชีแล้ว ลองเข้าสู่ระบบแทน";
  if (m.includes("invalid_code")) return "ไม่พบรหัสเชิญนี้ ตรวจสอบตัวอักษรอีกครั้ง";
  if (m.includes("bad_recovery_code")) return "รหัสกู้คืนต้องมี 6–64 ตัวอักษร";
  if (m.includes("already_in_family")) return "บัญชีนี้อยู่ในบ้านอื่นแล้ว";
  if (m.includes("Password should be")) return "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";
  if (m.includes("Failed to fetch")) return "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบอินเทอร์เน็ต";
  if (m.includes("schema cache") || m.includes("does not exist")) return "ฐานข้อมูลยังไม่อัปเดต ให้รัน schema_phase3.sql ใน Supabase";
  if (/personal_accounts|personal_moves/.test(m)) return "ฐานข้อมูลยังไม่อัปเดต ให้รัน schema_phase10.sql ใน Supabase";
  if (/savings_accounts|account_moves|account_id|'kind'/.test(m)) return "ฐานข้อมูลยังไม่อัปเดต ให้รัน schema_phase9.sql ใน Supabase";
  if (/personal_spends|recurring|savings_goals|goal_contribs|category_budgets/.test(m)) return "ฐานข้อมูลยังไม่อัปเดต ให้รัน schema_phase8.sql ใน Supabase";
  if (/debts|personal_budgets|set_member_permissions|has_perm|'features'|'permissions'/.test(m)) return "ฐานข้อมูลยังไม่อัปเดต ให้รัน schema_phase7.sql ใน Supabase";
  if (m.includes("daily_incomes") || m.includes("remove_member")) return "ฐานข้อมูลยังไม่อัปเดต ให้รัน schema_phase6.sql ใน Supabase";
  if (m.includes("cannot_remove_owner")) return "ลบเจ้าของบ้านไม่ได้";
  if (m.includes("not_found")) return "ไม่พบสมาชิกคนนี้";
  if (m.includes("not_owner")) return "เฉพาะเจ้าของบ้านที่ทำรายการนี้ได้";
  if (m.includes("confirm_mismatch")) return "ชื่อบ้านที่พิมพ์ไม่ตรง";
  if (m.includes("reset_family_data")) return "ฐานข้อมูลยังไม่อัปเดต ให้รัน schema_phase4.sql ใน Supabase";
  if (m.includes("row-level security")) return "คุณไม่มีสิทธิ์แก้ไขข้อมูลส่วนนี้";
  return m;
}

/* =========================================================
   PAY MATH
   ========================================================= */
const DEFAULT_PAY = { pay_type: "monthly", base_salary: 0, shift_rate: 0, start_day: 1, end_day: 31, ot10_rate: null, ot15_rate: null, ot20_rate: null, ot30_rate: null, incomes: [], daily_incomes: [], deductions: [] };
// รอบของเดือน M: เริ่ม <= สิ้นสุด → ภายในเดือน M; เริ่ม > สิ้นสุด (เช่น 21–20) → เริ่มเดือนก่อน จบเดือน M
function cycleRange(month, startDay, endDay) {
  const y = month.getFullYear(), m = month.getMonth();
  if (startDay <= endDay) return { start: new Date(y, m, Math.min(startDay, lastDayOf(y, m))), end: new Date(y, m, Math.min(endDay, lastDayOf(y, m))) };
  const p = addMonths(month, -1);
  return { start: new Date(p.getFullYear(), p.getMonth(), Math.min(startDay, lastDayOf(p.getFullYear(), p.getMonth()))), end: new Date(y, m, Math.min(endDay, lastDayOf(y, m))) };
}
// รอบจริงของคนนี้: ถ้ากำหนดวันสิ้นสุดรอบเดือนไหนไว้ ใช้วันนั้น · รอบถัดไปเริ่มวันถัดจากวันสิ้นสุดรอบก่อน (รอบยาวเกิน 31 วันได้)
function cycleRangeFor(mid, M, S) {
  const def = cycleRange(M, +S.start_day, +S.end_day);
  const ov = IDX.cycles?.get(mid + "|" + ymd(M)), prev = IDX.cycles?.get(mid + "|" + ymd(addMonths(M, -1)));
  const start = prev ? addDays(prev, 1) : def.start;
  let end = ov || def.end;
  if (end < start) end = def.end < start ? addDays(start, 27) : def.end;
  return { start, end, customEnd: !!ov, fromPrev: !!prev, def };
}
const isDaily = (s) => s.pay_type === "daily";
function otRates(s) {
  // ค่าจ้างต่อชั่วโมง: รายเดือน = เงินเดือน ÷ 30 ÷ 8 · รายวัน = ค่าแรงต่อวัน ÷ 8
  const hourly = (+s.base_salary || 0) / (isDaily(s) ? 8 : 240);
  const pick = (v, mult) => (v !== null && v !== "" && v !== undefined && +v > 0) ? +v : round2(hourly * mult);
  return { r10: pick(s.ot10_rate, 1), r15: pick(s.ot15_rate, 1.5), r20: pick(s.ot20_rate, 2), r30: pick(s.ot30_rate, 3) };
}
const dayOtPay = (d, r) => (+d.ot10_hours || 0) * r.r10 + (+d.ot15_hours || 0) * r.r15 + (+d.ot20_hours || 0) * r.r20 + (+d.ot30_hours || 0) * r.r30;
const dayOtHours = (d) => (+d.ot10_hours || 0) + (+d.ot15_hours || 0) + (+d.ot20_hours || 0) + (+d.ot30_hours || 0);
function calcPay(s, days) {
  const rate = +s.base_salary || 0, daily = isDaily(s), rates = otRates(s), shiftRate = +s.shift_rate || 0;
  let h10 = 0, h15 = 0, h20 = 0, h30 = 0, work = 0, leave = 0, unpaid = 0, shifts = 0;
  const counts = { work: 0, off: 0, sick: 0, personal: 0, vacation: 0, unpaid: 0 };
  days.forEach(d => {
    if (counts[d.status] !== undefined) counts[d.status]++;
    h10 += +d.ot10_hours || 0; h15 += +d.ot15_hours || 0; h20 += +d.ot20_hours || 0; h30 += +d.ot30_hours || 0;
    if (d.status === "work") work++;
    if (["sick", "personal", "vacation", "unpaid"].includes(d.status)) leave++;
    if (d.status === "unpaid") unpaid++;
    if (d.has_shift) shifts++;
  });
  const ot10 = round2(h10 * rates.r10), ot15 = round2(h15 * rates.r15), ot20 = round2(h20 * rates.r20), ot30 = round2(h30 * rates.r30);
  const otTotal = round2(ot10 + ot15 + ot20 + ot30), shiftPay = round2(shifts * shiftRate);
  // รายวัน: จ่ายเฉพาะวันที่ "มาทำงาน" · รายเดือน: เงินเดือนเต็ม หักวันขาด/ไม่รับเงิน วันละ เงินเดือน ÷ 30
  const base = daily ? round2(work * rate) : rate;
  const unpaidDeduct = daily ? 0 : round2(unpaid * rate / 30);
  const incomes = (s.incomes || []).filter(x => +x.amount > 0), deductions = (s.deductions || []).filter(x => +x.amount > 0);
  const incSum = sumItems(incomes), dedSum = sumItems(deductions);
  const dailyIncomes = (s.daily_incomes || []).filter(x => +x.amount > 0).map(x => ({ name: x.name, rate: +x.amount, days: work, total: round2(+x.amount * work) }));
  const dailyIncSum = round2(dailyIncomes.reduce((a, x) => a + x.total, 0));
  const net = round2(base - unpaidDeduct + otTotal + shiftPay + incSum + dailyIncSum - dedSum);
  return { daily, rate, counts, base, ...rates, shiftRate, h10, h15, h20, h30, ot10, ot15, ot20, ot30, otTotal, shifts, shiftPay, unpaid, unpaidDeduct, incomes, deductions, incSum, dailyIncomes, dailyIncSum, dedSum, net, work, leave, hours: h10 + h15 + h20 + h30 };
}

/* =========================================================
   DATA LAYER
   ========================================================= */
function makeSupabaseApi() {
  const sb = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
  const must = ({ data, error }) => { if (error) throw error; return data; };
  async function fetchAll(table, familyId, order) {
    let out = [], from = 0;
    for (;;) {
      const { data, error } = await sb.from(table).select("*").eq("family_id", familyId).order(order).range(from, from + 999);
      if (error) throw error;
      out = out.concat(data);
      if (data.length < 1000) return out;
      from += 1000;
    }
  }
  return {
    async getUser() { const { data, error } = await sb.auth.getSession(); if (error && !data?.session) throw error; return data.session?.user || null; },
    onSignedOut(cb) { sb.auth.onAuthStateChange((ev) => { if (ev === "SIGNED_OUT") cb(); }); },
    async signUp(email, password) {
      const data = must(await sb.auth.signUp({ email, password }));
      if (!data.session) throw new Error("ระบบยังเปิดการยืนยันอีเมลอยู่ ให้ปิด Confirm email ใน Supabase");
      return data.user;
    },
    async signIn(email, password) { return must(await sb.auth.signInWithPassword({ email, password })).user; },
    async recoveryStatus() {
      const { data, error } = await sb.rpc("acct_recovery_status");
      if (error) return /Could not find the function|does not exist/i.test(error.message || "") ? null : { has_code: true };
      return data;
    },
    async setRecovery(code) { must(await sb.rpc("acct_set_recovery", { p_code: code })); },
    async recover(email, code, password) { return must(await sb.rpc("acct_recover", { p_email: email, p_code: code, p_new_password: password })); },
    async signOut() { await sb.auth.signOut({ scope: "local" }); },   // ออกเฉพาะเครื่องนี้ (ไม่พา DarkChat / เครื่องอื่นออกไปด้วย)
    async boot() {   // perf-01: ขอข้อมูลตอนเปิดครั้งเดียว (ยังไม่ได้รัน SQL = null แล้วใช้วิธีเดิม)
      const { data, error } = await sb.rpc("sb_boot");
      if (error) { if (/Could not find the function|does not exist|schema cache/i.test(error.message || "")) return null; throw error; }
      return data;
    },
    async homeStatus() {
      const { data, error } = await sb.rpc("sb_home_status");
      if (error) return null;   // ยังไม่ได้รัน supabase-v6b-home.sql
      return data;
    },
    async leaveHome() { return must(await sb.rpc("sb_leave_home")); },
    async ledgerAccess() {
      const { data, error } = await sb.rpc("ext_ledger_access");
      if (error) {
        if (/Could not find the function|does not exist/i.test(error.message || "")) return { ok: true, reason: "not_installed" };
        throw error;
      }
      return data || { ok: true };
    },
    async getMyFamily(userId) {
      // ลองดึงคอลัมน์ใหม่ก่อน ถ้าฐานข้อมูลยังไม่อัปเดต ค่อยถอยไปใช้ชุดที่เล็กลง
      const levels = [[", avatar_url, permissions, member_kind", ", avatar_url, features"], [", avatar_url, permissions", ", avatar_url, features"], [", avatar_url", ", avatar_url"], ["", ""]];
      let lastErr;
      for (const [M, F] of levels) {
        try {
          const mine = must(await sb.from("family_members").select(`id, family_id, display_name, role${M}, families(id, name, invite_code, plan${F})`).eq("user_id", userId).maybeSingle());
          if (!mine) return null;
          const members = must(await sb.from("family_members").select(`id, display_name, role, user_id${M}`).eq("family_id", mine.family_id).order("created_at"));
          try {   // ลำดับที่ตั้งไว้ (ถ้ายังไม่ได้รัน supabase-sb-v8.sql ก็เรียงตามวันที่เข้าบ้าน)
            const { data: ord, error: oErr } = await sb.from("family_members").select("id, sort_order").eq("family_id", mine.family_id);
            if (!oErr) { const so = Object.fromEntries((ord || []).map(r => [r.id, r.sort_order])); members.forEach(m => m.sort_order = so[m.id]); }
          } catch (x) { /* ไม่เป็นไร */ }
          sortMembers(members);
          return { family: mine.families, me: { id: mine.id, display_name: mine.display_name, role: mine.role }, members };
        } catch (e) { lastErr = e; if (!/avatar_url|permissions|features|member_kind/.test(String(e.message || e))) throw e; }
      }
      throw lastErr;
    },
    async updateFamily(fid, patch) { must(await sb.from("families").update(patch).eq("id", fid)); },
    async removeMember(fid, mid) {
      try { const { data } = await sb.storage.from("payslips").list(`${fid}/${mid}`, { limit: 1000 });
        if (data?.length) await sb.storage.from("payslips").remove(data.map(f => `${fid}/${mid}/${f.name}`)); } catch (e) { console.warn(e); }
      must(await sb.rpc("remove_member", { p_member: mid }));
    },
    async updateMe(mid, patch) { must(await sb.from("family_members").update(patch).eq("id", mid)); },
    async uploadSlip(path, blob) { must(await sb.storage.from("payslips").upload(path, blob, { contentType: "image/jpeg", upsert: true })); await upThumb(path, blob); return path; },
    async uploadFile(path, blob, type) { must(await sb.storage.from("payslips").upload(path, blob, { contentType: type || "application/octet-stream", upsert: false })); await upThumb(path, blob); return path; },
    async removeFiles(paths) { if (paths.length) await sb.storage.from("payslips").remove(withThumbs(paths)); },
    async saveDoc(row) {
      const { id, ...rest } = row;
      return id ? must(await sb.from("member_docs").update({ ...rest, updated_at: new Date().toISOString() }).eq("id", id).select().single())
                : must(await sb.from("member_docs").insert(rest).select().single());
    },
    async deleteDoc(id) { must(await sb.from("member_docs").delete().eq("id", id)); },
    async slipUrl(path) { return must(await sb.storage.from("payslips").createSignedUrl(path, 3600)).signedUrl; },
    async slipUrls(paths) { const out = {}; (must(await sb.storage.from("payslips").createSignedUrls(paths, 3600)) || []).forEach(x => { if (x.signedUrl) out[x.path] = x.signedUrl; }); return out; },
    async bizSave(t, row) {
      const { id, ...rest } = row;
      const r = id ? await sb.from(t).update(rest).eq("id", id).select().single() : await sb.from(t).insert(rest).select().single();
      if (r.error && /sb_biz|does not exist|schema cache/i.test(r.error.message || "")) throw new Error("ให้รันไฟล์ supabase-sb-biz.sql ใน Supabase ก่อน");
      return must(r);
    },
    async bizDelete(t, id) { must(await sb.from(t).delete().eq("id", id)); },
    async debtSave(t, row) {   // t = sb_liabilities | sb_liability_moves
      const { id, ...rest } = row;
      const r = id ? await sb.from(t).update(rest).eq("id", id).select().single() : await sb.from(t).insert(rest).select().single();
      if (r.error && /in_bills|extra_pay/i.test(r.error.message || "")) throw new Error("ให้รันไฟล์ sb-debt-02.sql ใน Supabase ก่อน");
      if (r.error && /sb_liab|does not exist|schema cache/i.test(r.error.message || "")) throw new Error("ให้รันไฟล์ sb-debt-01.sql ใน Supabase ก่อน");
      return must(r);
    },
    async debtDelete(t, id) { must(await sb.from(t).delete().eq("id", id)); },
    async addTxCat(row) {
      const r = await sb.from("sb_tx_cats").insert(row).select().single();
      if (r.error && /sb_tx_cats|does not exist|schema cache/i.test(r.error.message || "")) throw new Error("ให้รันไฟล์ supabase-sb-cats.sql ใน Supabase ก่อน");
      if (r.error && /duplicate|unique/i.test(r.error.message || "")) throw new Error("มีรายการชื่อนี้อยู่แล้ว");
      return must(r);
    },
    async delTxCat(id) { must(await sb.from("sb_tx_cats").delete().eq("id", id)); },
    async deleteSlip(path) { await sb.storage.from("payslips").remove(withThumbs([path])); },
    async createFamily(name, displayName) { must(await sb.rpc("create_family", { p_name: name, p_display_name: displayName })); },
    async joinFamily(code, displayName) { must(await sb.rpc("join_family", { p_code: code, p_display_name: displayName })); },
    async loadAll(fid) {
      const missing = [];
      const opt = (p, name) => p.catch(e => { missing.push(name); console.warn(e); return []; });
      const [txs, days, settings, bills, actual, debts, budgets, pspends, recurring, goals, contribs, catbud, accounts, moves, paccts, pmoves, bpays, cdays, cspends, dues, checks, docs, bizJobs, bizItems, txCats, cycles, liabs, lmoves, wslips] = await Promise.all([
        fetchAll("transactions", fid, "tx_date"),
        opt(fetchAll("work_days", fid, "work_date"), "work_days"),
        opt(fetchAll("member_pay_settings", fid, "effective_month"), "member_pay_settings"),
        opt(fetchAll("family_bills", fid, "effective_month"), "family_bills"),
        opt(fetchAll("actual_pay", fid, "cycle_month"), "actual_pay"),
        opt(fetchAll("debts", fid, "tx_date"), "debts"),
        opt(fetchAll("personal_budgets", fid, "cycle_month"), "personal_budgets"),
        opt(fetchAll("personal_spends", fid, "spend_date"), "personal_spends"),
        opt(fetchAll("recurring_items", fid, "created_at"), "recurring_items"),
        opt(fetchAll("savings_goals", fid, "created_at"), "savings_goals"),
        opt(fetchAll("goal_contribs", fid, "contrib_date"), "goal_contribs"),
        opt(fetchAll("category_budgets", fid, "effective_month"), "category_budgets"),
        opt(fetchAll("savings_accounts", fid, "created_at"), "savings_accounts"),
        opt(fetchAll("account_moves", fid, "move_date"), "account_moves"),
        opt(fetchAll("personal_accounts", fid, "created_at"), "personal_accounts"),
        opt(fetchAll("personal_moves", fid, "move_date"), "personal_moves"),
        opt(fetchAll("bill_payments", fid, "cycle_month"), "bill_payments"),
        opt(fetchAll("child_days", fid, "day_date"), "child_days"),
        opt(fetchAll("child_spends", fid, "spend_date"), "child_spends"),
        opt(fetchAll("due_lists", fid, "effective_month"), "due_lists"),
        opt(fetchAll("bill_checks", fid, "cycle_month"), "bill_checks"),
        opt(fetchAll("member_docs", fid, "created_at"), "member_docs"),
        opt(fetchAll("sb_biz_jobs", fid, "created_at"), "sb_biz_jobs"),
        opt(fetchAll("sb_biz_items", fid, "item_date"), "sb_biz_items"),
        opt(fetchAll("sb_tx_cats", fid, "created_at"), "sb_tx_cats"),
        opt(fetchAll("sb_pay_cycles", fid, "cycle_month"), "sb_pay_cycles"),
        opt(fetchAll("sb_liabilities", fid, "start_date"), "sb_liabilities"),
        opt(fetchAll("sb_liability_moves", fid, "move_date"), "sb_liability_moves"),
        opt(fetchAll("sb_bill_slips", fid, "cycle_month"), "sb_bill_slips")
      ]);
      return { txs, days, settings, bills, actual, debts, budgets, pspends, recurring, goals, contribs, catbud, accounts, moves, paccts, pmoves, bpays, cdays, cspends, dues, checks, docs, bizJobs, bizItems, txCats, cycles, liabs, lmoves, wslips, missing };
    },
    async addTx(tx) { return must(await sb.from("transactions").insert(tx).select().single()); },
    async addDebt(row) { return must(await sb.from("debts").insert(row).select().single()); },
    async deleteDebt(id) { must(await sb.from("debts").delete().eq("id", id)); },
    async saveBudget(row) { return must(await sb.from("personal_budgets").upsert(row, { onConflict: "member_id,cycle_month" }).select().single()); },
    async setPermissions(mid, perms) { must(await sb.rpc("set_member_permissions", { p_member: mid, p_perms: perms })); },
    async setMemberOrder(ids) { must(await sb.rpc("sb_set_member_order", { p_ids: ids })); },
    async getPrefs() {
      let { data, error } = await sb.from("sb_user_prefs").select("ov_order, cmp_pick").maybeSingle();
      if (error && /cmp_pick/.test(error.message || "")) ({ data, error } = await sb.from("sb_user_prefs").select("ov_order").maybeSingle());
      return error ? null : (data || {});   // null = ยังไม่ได้รัน supabase-sb-prefs.sql
    },
    async savePrefs(row) { must(await sb.from("sb_user_prefs").upsert({ user_id: state.user.id, ...row, updated_at: new Date().toISOString() }, { onConflict: "user_id" })); },
    async updateTx(id, patch) { must(await sb.from("transactions").update(patch).eq("id", id)); },
    async updateDebt(id, patch) { must(await sb.from("debts").update(patch).eq("id", id)); },
    async addPSpend(row) { return must(await sb.from("personal_spends").insert(row).select().single()); },
    async updatePSpend(id, patch) { must(await sb.from("personal_spends").update(patch).eq("id", id)); },
    async deletePSpend(id) { must(await sb.from("personal_spends").delete().eq("id", id)); },
    async addRecurring(row) { return must(await sb.from("recurring_items").insert(row).select().single()); },
    async updateRecurring(id, patch) { must(await sb.from("recurring_items").update(patch).eq("id", id)); },
    async deleteRecurring(id) { must(await sb.from("recurring_items").delete().eq("id", id)); },
    async insertRecurringTx(rows) { must(await sb.from("transactions").upsert(rows, { onConflict: "recurring_id,recurring_month", ignoreDuplicates: true })); },
    async saveGoal(row) { return row.id ? must(await sb.from("savings_goals").update(row).eq("id", row.id).select().single()) : must(await sb.from("savings_goals").insert(row).select().single()); },
    async deleteGoal(id) { must(await sb.from("savings_goals").delete().eq("id", id)); },
    async addContrib(row) { return must(await sb.from("goal_contribs").insert(row).select().single()); },
    async saveCatBudget(row) { return must(await sb.from("category_budgets").upsert(row, { onConflict: "family_id,effective_month" }).select().single()); },
    async saveAcct(row) { return row.id ? must(await sb.from("savings_accounts").update(row).eq("id", row.id).select().single()) : must(await sb.from("savings_accounts").insert(row).select().single()); },
    async deleteAcct(id) { must(await sb.from("savings_accounts").delete().eq("id", id)); },
    async addMoves(rows) { return must(await sb.from("account_moves").insert(rows).select()); },
    async deleteMove(id) { must(await sb.from("account_moves").delete().eq("id", id)); },
    async deleteMovesByDebt(debtId) { must(await sb.from("account_moves").delete().eq("debt_id", debtId)); },
    async savePAcct(row) { return row.id ? must(await sb.from("personal_accounts").update(row).eq("id", row.id).select().single()) : must(await sb.from("personal_accounts").insert(row).select().single()); },
    async deletePAcct(id) { must(await sb.from("personal_accounts").delete().eq("id", id)); },
    async addPMove(row) { return must(await sb.from("personal_moves").insert(row).select().single()); },
    async deletePMove(id) { must(await sb.from("personal_moves").delete().eq("id", id)); },
    async clearPSpends(mid, s0, e0) { must(await sb.from("personal_spends").delete().eq("member_id", mid).gte("spend_date", s0).lte("spend_date", e0)); },
    async deleteTx(id) { must(await sb.from("transactions").delete().eq("id", id)); },
    async setBillPays(fid, month, rows) { must(await sb.from("bill_payments").delete().eq("family_id", fid).eq("cycle_month", month)); if (rows.length) must(await sb.from("bill_payments").insert(rows)); },
    async saveChildDay(row) { return must(await sb.from("child_days").upsert(row, { onConflict: "member_id,day_date" }).select().single()); },
    async deleteChildDay(mid, date) { must(await sb.from("child_days").delete().eq("member_id", mid).eq("day_date", date)); },
    async addChildSpend(row) { return must(await sb.from("child_spends").insert(row).select().single()); },
    async deleteChildSpend(id) { must(await sb.from("child_spends").delete().eq("id", id)); },
    async setMemberKind(mid, kind) { must(await sb.rpc("set_member_kind", { p_member: mid, p_kind: kind })); },
    async addChild(fid, name) { must(await sb.rpc("add_child_member", { p_family: fid, p_name: name })); },
    async updateChild(mid, name, avatar) { must(await sb.rpc("update_child_member", { p_member: mid, p_name: name, p_avatar: avatar })); },
    async savePaySettings(row) {
      const go = (r) => sb.from("member_pay_settings").upsert(r, { onConflict: "member_id,effective_month" }).select().single();
      let res = await go(row);
      if (res.error && /ot10_rate/.test(res.error.message || "")) {   // ยังไม่ได้รัน supabase-sb-v8.sql
        if (row.ot10_rate != null) throw new Error("ตั้งอัตรา OT 1 เท่าไม่ได้: ให้รัน supabase-sb-v8.sql ใน Supabase ก่อน");
        const { ot10_rate, ...rest } = row; res = await go(rest);
      }
      return must(res);
    },
    async saveWorkDay(row) { return must(await sb.from("work_days").upsert(row, { onConflict: "member_id,work_date" }).select().single()); },
    async deleteWorkDay(memberId, date) { must(await sb.from("work_days").delete().eq("member_id", memberId).eq("work_date", date)); },
    async saveBills(row) { return must(await sb.from("family_bills").upsert(row, { onConflict: "family_id,effective_month" }).select().single()); },
    async saveDues(row) { return must(await sb.from("due_lists").upsert({ ...row, updated_by: state.user.id, updated_at: new Date().toISOString() }, { onConflict: "family_id,effective_month" }).select().single()); },
    async checkBill(row) { must(await sb.from("bill_checks").upsert({ ...row, paid_by: state.user.id }, { onConflict: "family_id,cycle_month,item_key" })); },
    async uncheckBill(fid, month, key) { must(await sb.from("bill_checks").delete().eq("family_id", fid).eq("cycle_month", month).eq("item_key", key)); },
    async saveWfSlips(fid, month, key, name, slips) {
      const r = slips.length
        ? await sb.from("sb_bill_slips").upsert({ family_id: fid, cycle_month: month, item_key: key, item_name: String(name || "").slice(0, 80), slips, updated_by: state.user.id, updated_at: new Date().toISOString() }, { onConflict: "family_id,cycle_month,item_key" })
        : await sb.from("sb_bill_slips").delete().eq("family_id", fid).eq("cycle_month", month).eq("item_key", key);
      if (r.error && /sb_bill_slips|does not exist|schema cache/i.test(r.error.message || "")) throw new Error("ให้รันไฟล์ sb-wfslips-01.sql ใน Supabase ก่อน");
      must(r);
    },
    async saveBillSlips(fid, month, key, slips) {
      const r = await sb.from("bill_checks").update({ slips }).eq("family_id", fid).eq("cycle_month", month).eq("item_key", key).select("item_key");
      if (r.error && /slips/.test(r.error.message || "")) throw new Error("ให้รันไฟล์ supabase-sb-dueslips.sql ใน Supabase ก่อน");
      if (!must(r).length) throw new Error("บันทึกสลิปไม่ได้ (ไม่มีสิทธิ์แก้ หรือรายการถูกยกเลิกติ๊กไปแล้ว)");
    },
    async saveActual(row) { return must(await sb.from("actual_pay").upsert(row, { onConflict: "member_id,cycle_month" }).select().single()); },
    async deleteActual(memberId, month) { must(await sb.from("actual_pay").delete().eq("member_id", memberId).eq("cycle_month", month)); },
    async saveCycle(row) { must(await sb.from("sb_pay_cycles").upsert({ ...row, updated_at: new Date().toISOString() }, { onConflict: "member_id,cycle_month" })); },
    async deleteCycle(mid, month) { must(await sb.from("sb_pay_cycles").delete().eq("member_id", mid).eq("cycle_month", month)); },
    async resetFamily(fid, confirmText, memberIds = []) {
      must(await sb.rpc("reset_family_data", { p_family: fid, p_confirm: confirmText }));
      for (const mid of memberIds) { // ลบรูปสลิปที่เก็บไว้ด้วย (ทำต่อแม้บางไฟล์ลบไม่ได้)
        try { const { data } = await sb.storage.from("payslips").list(`${fid}/${mid}`, { limit: 1000 });
          if (data?.length) await sb.storage.from("payslips").remove(data.map(f => `${fid}/${mid}/${f.name}`)); } catch (e) { console.warn(e); }
      }
    },
    subscribe(fid, onChange, onStatus) {
      const ch = sb.channel("family-" + fid);
      ["transactions", "work_days", "member_pay_settings", "family_bills", "actual_pay", "debts", "personal_budgets", "personal_spends", "recurring_items", "savings_goals", "goal_contribs", "category_budgets", "savings_accounts", "account_moves", "personal_accounts", "personal_moves", "bill_payments", "child_days", "child_spends", "due_lists", "bill_checks", "member_docs", "sb_biz_jobs", "sb_biz_items", "sb_tx_cats", "sb_pay_cycles", "sb_liabilities", "sb_liability_moves"].forEach(t => {
        ch.on("postgres_changes", { event: "*", schema: "public", table: t, filter: `family_id=eq.${fid}` }, onChange);
        ch.on("postgres_changes", { event: "DELETE", schema: "public", table: t }, onChange); // การลบกรองตาม family ไม่ได้
      });
      ch.subscribe((status) => onStatus(status === "SUBSCRIBED"));
      return () => sb.removeChannel(ch);
    }
  };
}

function makeDemoApi() {
  const db = { users: [], families: [], members: [], txs: [], days: [], settings: [], bills: [], actual: [], debts: [], budgets: [], pspends: [], recurring: [], goals: [], contribs: [], catbud: [], accounts: [], moves: [], paccts: [], pmoves: [], bpays: [], cdays: [], cspends: [], dues: [], checks: [], docs: [], bizJobs: [], bizItems: [], txCats: [], cycles: [], liabs: [], lmoves: [], wslips: [], files: {} };
  let session = null;
  const uid = () => Math.random().toString(36).slice(2, 10);
  const wait = () => new Promise(r => setTimeout(r, 100));
  const upsert = (arr, row, keys) => { const i = arr.findIndex(r => keys.every(k => r[k] === row[k])); const r = { ...row, id: i >= 0 ? arr[i].id : uid() }; if (i >= 0) arr[i] = r; else arr.push(r); return r; };
  function seed(fid, meId) {
    const mom = { id: uid(), family_id: fid, user_id: "demo-mom", display_name: "แม่", role: "member" };
    db.members.push(mom);
    const t = new Date(), m0 = monthStart(t);
    const eff = ymd(addMonths(m0, -3));
    db.settings.push({ id: uid(), family_id: fid, member_id: meId, effective_month: eff, base_salary: 18000, shift_rate: 60, start_day: 21, end_day: 20, ot15_rate: null, ot20_rate: null, ot30_rate: null, incomes: [{ name: "ค่าอาหาร", amount: 1000 }], deductions: [{ name: "ประกันสังคม", amount: 750 }] });
    db.settings.push({ id: uid(), family_id: fid, member_id: mom.id, effective_month: eff, pay_type: "daily", base_salary: 450, shift_rate: 0, daily_incomes: [{ name: "ค่าอาหาร", amount: 40 }], start_day: 1, end_day: 31, ot15_rate: null, ot20_rate: null, ot30_rate: null, incomes: [], deductions: [{ name: "ประกันสังคม", amount: 750 }] });
    db.bills.push({ id: uid(), family_id: fid, effective_month: eff, items: [{ name: "ค่าเช่าบ้าน", amount: 6500 }, { name: "ผ่อนรถ", amount: 8200 }, { name: "ค่าน้ำค่าไฟ", amount: 1800 }, { name: "อินเทอร์เน็ต + มือถือ", amount: 900 }] });
    for (let d = addDays(t, -100); d <= t; d = addDays(d, 1)) {
      const wd = d.getDay();
      [[meId, 1], [mom.id, 2]].forEach(([mid, k]) => {
        const row = { id: uid(), family_id: fid, member_id: mid, work_date: ymd(d), status: wd === 0 ? "off" : "work", ot15_hours: 0, ot20_hours: 0, ot30_hours: 0, has_shift: false, note: "" };
        if (mid === meId) { if (wd === 2 || wd === 4) row.ot15_hours = 2; if (wd === 6) row.ot15_hours = 3; if (wd === 1 || wd === 3) row.has_shift = true; if (d.getDate() === 28) row.status = "sick"; }
        else { if (wd === 6) row.status = "off"; if (wd === 5 && d.getDate() % 2) row.ot15_hours = 2.5; if (d.getDate() === 15) row.ot20_hours = 4; }
        db.days.push(row);
      });
    }
    const spend = [["อาหาร", "shared", 380], ["อาหาร", "personal", 120], ["เดินทาง", "personal", 450], ["ของใช้ในบ้าน", "shared", 560], ["ช้อปปิ้ง", "personal", 890], ["สุขภาพ", "personal", 300], ["บันเทิง", "shared", 650]];
    let i = 0;
    for (let d = addDays(t, -95); d <= t; d = addDays(d, 2)) {
      const [cat, scope, amt] = spend[i % spend.length]; i++;
      db.txs.push({ id: uid(), family_id: fid, member_id: i % 2 ? meId : mom.id, created_by: session.id, type: "expense", scope, amount: amt + (i * 37) % 200, category: cat, note: "", tx_date: ymd(d), created_at: new Date().toISOString() });
    }
    db.txs.push({ id: uid(), family_id: fid, member_id: mom.id, created_by: session.id, type: "income", scope: "personal", amount: 2500, category: "ขายของ", note: "ขายขนมออนไลน์", tx_date: ymd(addDays(t, -3)), created_at: new Date().toISOString() });
    db.actual.push({ id: uid(), family_id: fid, member_id: meId, cycle_month: ymd(addMonths(m0, -1)), actual_net: 20150, note: "" });
    const dd = (n) => ymd(addDays(t, -n));
    [["advance", "pay", meId, "พ่อ", mom.id, "แม่", 1200, "ค่าโทรศัพท์แม่", 20], ["advance", "pay", mom.id, "แม่", meId, "พ่อ", 350, "ค่าข้าวพ่อ", 12],
     ["advance", "settle", mom.id, "แม่", meId, "พ่อ", 500, "", 6]].forEach(([kind, action, member_id, member_name, other_id, other_name, amount, note, n]) =>
      db.debts.push({ id: uid(), family_id: fid, kind, action, member_id, member_name, other_id, other_name, amount, note, tx_date: dd(n), created_by: session.id, created_at: new Date().toISOString() }));
    const myCycle = cycleRange(m0, 21, 20);
    db.budgets.push({ id: uid(), family_id: fid, member_id: meId, cycle_month: ymd(m0), amount: 6000, start_date: ymd(myCycle.start), end_date: ymd(myCycle.end) });
    [[3, 8000], [2, 6500], [1, 7200]].forEach(([k, amt]) => db.txs.push({ id: uid(), family_id: fid, member_id: meId, created_by: session.id, type: "income", scope: "shared", amount: amt, category: SAVE_CAT, note: `เงินเหลือรอบ ${monthLabel(addMonths(m0, -k))}`, tx_date: ymd(new Date(m0.getFullYear(), m0.getMonth() - k, 25)), created_at: new Date().toISOString() }));
    const g1 = { id: uid(), family_id: fid, name: "เที่ยวญี่ปุ่น", emoji: "✈️", target: 50000, deadline: ymd(addMonths(m0, 8)), created_by: session.id };
    const g2 = { id: uid(), family_id: fid, name: "เงินสำรองฉุกเฉิน", emoji: "🛟", target: 30000, deadline: null, created_by: session.id };
    db.goals.push(g1, g2);
    db.contribs.push({ id: uid(), family_id: fid, goal_id: g1.id, amount: 9000, note: "", contrib_date: dd(40), created_by: session.id }, { id: uid(), family_id: fid, goal_id: g2.id, amount: 6000, note: "", contrib_date: dd(20), created_by: session.id });
    db.catbud.push({ id: uid(), family_id: fid, effective_month: eff, items: [{ category: "อาหาร", amount: 2500 }, { category: "ช้อปปิ้ง", amount: 1200 }, { category: "ของใช้ในบ้าน", amount: 1500 }, { category: "เดินทาง", amount: 1500 }] });
    [["อาหาร", "ข้าวกลางวัน", 60, 0], ["อาหาร", "กาแฟ", 45, 0], ["อาหาร", "ข้าวกลางวัน", 60, 1], ["เดินทาง", "วินมอไซค์", 40, 1], ["อาหาร", "ข้าวเย็น", 120, 2], ["ช้อปปิ้ง", "เสื้อ", 390, 4], ["อาหาร", "ข้าวกลางวัน", 60, 5]].forEach(([category, note, amount, n]) =>
      db.pspends.push({ id: uid(), family_id: fid, member_id: meId, amount, category, note, spend_date: dd(n), created_at: new Date().toISOString() }));
    const ac1 = { id: uid(), family_id: fid, name: "ออมทรัพย์ กสิกร", emoji: "🏦", archived: false, created_by: session.id, created_at: new Date().toISOString() };
    const ac2 = { id: uid(), family_id: fid, name: "กระปุกฉุกเฉิน", emoji: "🐷", archived: false, created_by: session.id, created_at: new Date().toISOString() };
    db.accounts.push(ac1, ac2); g1.account_id = ac1.id;
    const pa1 = { id: uid(), family_id: fid, member_id: meId, name: "กระปุกส่วนตัว", emoji: "🔒", shared: false, created_at: new Date().toISOString() };
    const pa2 = { id: uid(), family_id: fid, member_id: mom.id, name: "เงินเก็บแม่", emoji: "👛", shared: true, created_at: new Date().toISOString() };
    db.paccts.push(pa1, pa2);
    db.pmoves.push({ id: uid(), family_id: fid, account_id: pa1.id, kind: "deposit", amount: 3500, note: "ยอดเริ่มต้น", move_date: dd(30), slip_path: null, created_at: new Date().toISOString() },
      { id: uid(), family_id: fid, account_id: pa2.id, kind: "deposit", amount: 12000, note: "ยอดเริ่มต้น", move_date: dd(30), slip_path: null, created_at: new Date().toISOString() });
    const lend = { id: uid(), family_id: fid, kind: "loan", action: "borrow", member_id: null, member_name: "ลุงชัย", other_id: null, other_name: "ออมทรัพย์ กสิกร, กระปุกฉุกเฉิน", amount: 7000, note: "ค่าซ่อมบ้าน", tx_date: dd(15), created_by: session.id, created_at: new Date().toISOString() };
    db.debts.push(lend);
    [[ac1.id, "deposit", 25000, "ยอดเริ่มต้น", 60, null], [ac2.id, "deposit", 8000, "ยอดเริ่มต้น", 60, null], [ac1.id, "deposit", 3000, "", 10, null],
     [ac1.id, "loan_out", 5000, "", 15, lend.id], [ac2.id, "loan_out", 2000, "", 15, lend.id]].forEach(([account_id, kind, amount, note, n, debt_id]) =>
      db.moves.push({ id: uid(), family_id: fid, account_id, kind, amount, note, move_date: dd(n), slip_path: null, debt_id, created_by: session.id, created_at: new Date().toISOString() }));
    db.recurring.push({ id: uid(), family_id: fid, member_id: meId, type: "expense", scope: "shared", amount: 419, category: "บันเทิง", note: "Netflix", day_of_month: 5, start_month: ymd(addMonths(m0, -2)), active: true, created_by: session.id });
    db.actual.push({ id: uid(), family_id: fid, member_id: meId, cycle_month: ymd(addMonths(m0, -2)), actual_net: 19820, note: "" });
    // ลูก (ไม่มีบัญชี) + เงินไปโรงเรียน
    const kid = { id: uid(), family_id: fid, user_id: null, display_name: "น้องมะลิ", role: "member", member_kind: "child" };
    db.members.push(kid);
    for (let d = addDays(t, -40); d <= t; d = addDays(d, 1)) { const wd = d.getDay(); if (wd === 0 || wd === 6) continue;
      db.cdays.push({ id: uid(), family_id: fid, member_id: kid.id, day_date: ymd(d), given: 50, spent: 25 + (d.getDate() * 7) % 26, note: "", created_at: new Date().toISOString() }); }
    db.cspends.push({ id: uid(), family_id: fid, member_id: kid.id, amount: 120, note: "ซื้อของเล่น", spend_date: dd(9), created_at: new Date().toISOString() });
    // รายจ่ายหลักที่จ่ายไปของรอบก่อน ๆ
    [1, 2, 3].forEach(k => { const M = ymd(addMonths(m0, -k));
      [["ค่าเช่าบ้าน", 6500], ["ผ่อนรถ", 8200], ["ค่าน้ำค่าไฟ", 1700 + k * 60], ["อินเทอร์เน็ต + มือถือ", 900]].forEach(([name, amount]) => db.bpays.push({ id: uid(), family_id: fid, cycle_month: M, source: "bill", member_id: null, name, amount, pay_date: M, created_at: new Date().toISOString() }));
      db.bpays.push({ id: uid(), family_id: fid, cycle_month: M, source: "deduct", member_id: meId, name: "ประกันสังคม", amount: 750, pay_date: M, created_at: new Date().toISOString() });
      db.bpays.push({ id: uid(), family_id: fid, cycle_month: M, source: "deduct", member_id: mom.id, name: "ประกันสังคม", amount: 750, pay_date: M, created_at: new Date().toISOString() }); });
  }
  const famRows = (arr, fid) => arr.filter(r => r.family_id === fid).map(r => ({ ...r }));
  return {
    async getUser() { return session; },
    async signUp(email, password) {
      await wait();
      if (password.length < 6) throw new Error("Password should be at least 6 characters");
      if (db.users.find(u => u.email === email)) throw new Error("User already registered");
      session = { id: uid(), email, password }; db.users.push(session); return session;
    },
    async signIn(email, password) {
      await wait();
      const u = db.users.find(u => u.email === email && u.password === password);
      if (!u) throw new Error("Invalid login credentials");
      session = u; return u;
    },
    async signOut() { session = null; },
    async getMyFamily(userId) {
      const me = db.members.find(m => m.user_id === userId); if (!me) return null;
      return { family: { ...db.families.find(f => f.id === me.family_id) }, me: { ...me }, members: sortMembers(db.members.filter(m => m.family_id === me.family_id).map(m => ({ ...m }))) };
    },
    async createFamily(name, displayName) {
      await wait();
      const f = { id: uid(), name, invite_code: (uid() + uid()).toUpperCase().slice(0, 8), plan: "free" };
      db.families.push(f);
      const me = { id: uid(), family_id: f.id, user_id: session.id, display_name: displayName, role: "owner" };
      db.members.push(me); seed(f.id, me.id);
    },
    async joinFamily(code, displayName) {
      const f = db.families.find(f => f.invite_code === code.trim().toUpperCase());
      if (!f) throw new Error("invalid_code");
      db.members.push({ id: uid(), family_id: f.id, user_id: session.id, display_name: displayName, role: "member" });
    },
    async loadAll(fid) { await wait(); const me = db.members.find(m => m.user_id === session.id);
      return { txs: famRows(db.txs, fid), days: famRows(db.days, fid), settings: famRows(db.settings, fid), bills: famRows(db.bills, fid), actual: famRows(db.actual, fid),
        debts: famRows(db.debts, fid), budgets: famRows(db.budgets, fid).filter(b => b.member_id === me?.id),
        pspends: famRows(db.pspends, fid).filter(b => b.member_id === me?.id), recurring: famRows(db.recurring, fid), goals: famRows(db.goals, fid),
        contribs: famRows(db.contribs, fid), catbud: famRows(db.catbud, fid), accounts: famRows(db.accounts, fid), moves: famRows(db.moves, fid),
        paccts: famRows(db.paccts, fid).filter(a => a.member_id === me?.id || a.shared), pmoves: famRows(db.pmoves, fid).filter(m => { const a = db.paccts.find(x => x.id === m.account_id); return a && (a.member_id === me?.id || a.shared); }),
        bpays: famRows(db.bpays, fid), cdays: famRows(db.cdays, fid), cspends: famRows(db.cspends, fid), dues: famRows(db.dues, fid), checks: famRows(db.checks, fid), docs: famRows(db.docs, fid), bizJobs: famRows(db.bizJobs, fid), bizItems: famRows(db.bizItems, fid), txCats: famRows(db.txCats, fid), cycles: famRows(db.cycles, fid),
        liabs: famRows(db.liabs, fid).filter(l => !l.private || l.created_by === session.id || db.members.find(m => m.id === l.member_id)?.user_id === session.id),
        lmoves: famRows(db.lmoves, fid).filter(m => { const l = db.liabs.find(x => x.id === m.liability_id); return l && (!l.private || l.created_by === session.id || db.members.find(x => x.id === l.member_id)?.user_id === session.id); }), wslips: famRows(db.wslips, fid), missing: [] }; },
    async uploadFile(path, blob) { db.files[path] = await blobUrl(blob); if (blob.thumb && thumbPathOf(path)) db.files[thumbPathOf(path)] = await blobUrl(blob.thumb); return path; },
    async removeFiles(paths) { withThumbs(paths).forEach(p => delete db.files[p]); },
    async saveDoc(row) { if (row.id) { const d = db.docs.find(x => x.id === row.id); Object.assign(d, row, { updated_at: new Date().toISOString() }); return d; }
      const r = { ...row, id: uid(), created_by: session.id, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }; db.docs.push(r); return r; },
    async deleteDoc(id) { db.docs = db.docs.filter(d => d.id !== id); },
    async saveDues(row) { return upsert(db.dues, row, ["family_id", "effective_month"]); },
    async checkBill(row) { db.checks = db.checks.filter(r => !(r.family_id === row.family_id && r.cycle_month === row.cycle_month && r.item_key === row.item_key)); db.checks.push({ ...row, paid_by: session.id, paid_at: new Date().toISOString() }); },
    async uncheckBill(fid, month, key) { db.checks = db.checks.filter(r => !(r.family_id === fid && r.cycle_month === month && r.item_key === key)); },
    async saveWfSlips(fid, month, key, name, slips) { db.wslips = db.wslips.filter(r => !(r.family_id === fid && r.cycle_month === month && r.item_key === key)); if (slips.length) db.wslips.push({ id: uid(), family_id: fid, cycle_month: month, item_key: key, item_name: name, slips }); },
    async saveBillSlips(fid, month, key, slips) { const r = db.checks.find(r => r.family_id === fid && r.cycle_month === month && r.item_key === key); if (!r) throw new Error("ไม่พบรายการ"); r.slips = slips; },
    async setBillPays(fid, month, rows) { db.bpays = db.bpays.filter(r => !(r.family_id === fid && r.cycle_month === month)); rows.forEach(r => db.bpays.push({ ...r, id: uid(), created_at: new Date().toISOString() })); },
    async saveChildDay(row) { return upsert(db.cdays, { ...row, created_at: new Date().toISOString() }, ["member_id", "day_date"]); },
    async deleteChildDay(mid, date) { db.cdays = db.cdays.filter(r => !(r.member_id === mid && r.day_date === date)); },
    async addChildSpend(row) { const r = { ...row, id: uid(), created_at: new Date().toISOString() }; db.cspends.push(r); return r; },
    async deleteChildSpend(id) { db.cspends = db.cspends.filter(r => r.id !== id); },
    async setMemberKind(mid, kind) { const me = db.members.find(m => m.user_id === session.id), t = db.members.find(m => m.id === mid); if (me?.role !== "owner") throw new Error("not_owner"); if (t.role === "owner" && kind === "child") throw new Error("owner_cannot_be_child"); t.member_kind = kind; },
    async addChild(fid, name) { const me = db.members.find(m => m.user_id === session.id); if (me?.role !== "owner") throw new Error("not_owner"); db.members.push({ id: uid(), family_id: fid, user_id: null, display_name: name, role: "member", member_kind: "child" }); },
    async updateChild(mid, name, avatar) { Object.assign(db.members.find(m => m.id === mid), { display_name: name, avatar_url: avatar }); },
    async savePAcct(row) { if (row.id) { Object.assign(db.paccts.find(a => a.id === row.id), row); return row; } const r = { ...row, id: uid(), created_at: new Date().toISOString() }; db.paccts.push(r); return r; },
    async deletePAcct(id) { db.paccts = db.paccts.filter(a => a.id !== id); db.pmoves = db.pmoves.filter(m => m.account_id !== id); },
    async addPMove(row) { const r = { ...row, id: uid(), created_at: new Date().toISOString() }; db.pmoves.push(r); return r; },
    async deletePMove(id) { db.pmoves = db.pmoves.filter(m => m.id !== id); },
    async clearPSpends(mid, s0, e0) { db.pspends = db.pspends.filter(t => !(t.member_id === mid && t.spend_date >= s0 && t.spend_date <= e0)); },
    async saveAcct(row) { if (row.id) { Object.assign(db.accounts.find(a => a.id === row.id), row); return row; } const r = { ...row, id: uid(), archived: false, created_by: session.id, created_at: new Date().toISOString() }; db.accounts.push(r); return r; },
    async deleteAcct(id) { db.accounts = db.accounts.filter(a => a.id !== id); db.moves = db.moves.filter(m => m.account_id !== id); },
    async addMoves(rows) { const out = rows.map(r => ({ ...r, id: uid(), created_by: session.id, created_at: new Date().toISOString() })); db.moves.push(...out); return out; },
    async deleteMove(id) { db.moves = db.moves.filter(m => m.id !== id); },
    async deleteMovesByDebt(debtId) { db.moves = db.moves.filter(m => m.debt_id !== debtId); },
    async updateTx(id, patch) { Object.assign(db.txs.find(t => t.id === id), patch); },
    async updateDebt(id, patch) { Object.assign(db.debts.find(t => t.id === id), patch); },
    async addPSpend(row) { const r = { ...row, id: uid(), created_at: new Date().toISOString() }; db.pspends.push(r); return r; },
    async updatePSpend(id, patch) { Object.assign(db.pspends.find(t => t.id === id), patch); },
    async deletePSpend(id) { db.pspends = db.pspends.filter(t => t.id !== id); },
    async addRecurring(row) { const r = { ...row, id: uid(), active: true, created_by: session.id, created_at: new Date().toISOString() }; db.recurring.push(r); return r; },
    async updateRecurring(id, patch) { Object.assign(db.recurring.find(t => t.id === id), patch); },
    async deleteRecurring(id) { db.recurring = db.recurring.filter(t => t.id !== id); db.txs.forEach(t => { if (t.recurring_id === id) t.recurring_id = null; }); },
    async insertRecurringTx(rows) { rows.forEach(r => { if (!db.txs.some(t => t.recurring_id === r.recurring_id && t.recurring_month === r.recurring_month)) db.txs.push({ ...r, id: uid(), created_by: session.id, created_at: new Date().toISOString() }); }); },
    async saveGoal(row) { if (row.id) { Object.assign(db.goals.find(g => g.id === row.id), row); return row; } const r = { ...row, id: uid(), created_by: session.id, created_at: new Date().toISOString() }; db.goals.push(r); return r; },
    async deleteGoal(id) { db.goals = db.goals.filter(g => g.id !== id); db.contribs = db.contribs.filter(c => c.goal_id !== id); },
    async addContrib(row) { const r = { ...row, id: uid(), created_by: session.id, created_at: new Date().toISOString() }; db.contribs.push(r); return r; },
    async saveCatBudget(row) { return upsert(db.catbud, row, ["family_id", "effective_month"]); },
    async addDebt(row) { const r = { ...row, id: uid(), created_by: session.id, created_at: new Date().toISOString() }; db.debts.push(r); return r; },
    async deleteDebt(id) { db.debts = db.debts.filter(d => d.id !== id); },
    async saveBudget(row) { return upsert(db.budgets, row, ["member_id", "cycle_month"]); },
    async setPermissions(mid, perms) { const me = db.members.find(m => m.user_id === session.id); if (me?.role !== "owner") throw new Error("not_owner"); db.members.find(m => m.id === mid).permissions = perms; },
    async setMemberOrder(ids) { ids.forEach((id, i) => { const m = db.members.find(x => x.id === id); if (m) m.sort_order = i + 1; }); },
    async getPrefs() { return { ...(db.prefs || {}) }; },
    async savePrefs(row) { db.prefs = { ...(db.prefs || {}), ...row }; },
    async addTx(tx) { const r = { ...tx, id: uid(), created_by: session.id, created_at: new Date().toISOString() }; db.txs.push(r); return r; },
    async deleteTx(id) { db.txs = db.txs.filter(t => t.id !== id); },
    async savePaySettings(row) { return upsert(db.settings, row, ["member_id", "effective_month"]); },
    async saveWorkDay(row) { return upsert(db.days, row, ["member_id", "work_date"]); },
    async deleteWorkDay(mid, date) { db.days = db.days.filter(d => !(d.member_id === mid && d.work_date === date)); },
    async saveBills(row) { return upsert(db.bills, row, ["family_id", "effective_month"]); },
    async saveActual(row) { return upsert(db.actual, row, ["member_id", "cycle_month"]); },
    async updateFamily(fid, patch) { Object.assign(db.families.find(f => f.id === fid), patch); },
    async removeMember(fid, mid) {
      const me = db.members.find(m => m.user_id === session.id && m.family_id === fid), t = db.members.find(m => m.id === mid);
      if (!me || me.role !== "owner") throw new Error("not_owner"); if (!t) throw new Error("not_found"); if (t.role === "owner") throw new Error("cannot_remove_owner");
      db.txs.forEach(x => { if (x.member_id === mid && x.scope === "shared") x.member_id = me.id; });
      db.txs = db.txs.filter(x => x.member_id !== mid); ["days", "settings", "actual"].forEach(k => db[k] = db[k].filter(r => r.member_id !== mid));
      db.members = db.members.filter(m => m.id !== mid);
    },
    async updateMe(mid, patch) { Object.assign(db.members.find(m => m.id === mid), patch); },
    async uploadSlip(path, blob) { db.files[path] = await blobUrl(blob); if (blob.thumb && thumbPathOf(path)) db.files[thumbPathOf(path)] = await blobUrl(blob.thumb); return path; },
    async slipUrl(path) { if (!db.files[path]) throw new Error("ไม่พบไฟล์"); return db.files[path]; },
    async slipUrls(paths) { const o = {}; paths.forEach(p => { if (db.files[p]) o[p] = db.files[p]; }); return o; },
    async bizSave(t, row) { const arr = t === "sb_biz_jobs" ? db.bizJobs : db.bizItems;
      if (row.id) { const r = arr.find(x => x.id === row.id); Object.assign(r, row); return r; }
      const r = { ...row, id: uid(), created_by: session.id, created_at: new Date().toISOString() }; arr.push(r); return r; },
    async addTxCat(row) { if (db.txCats.some(c => c.family_id === row.family_id && c.type === row.type && c.name === row.name)) throw new Error("มีรายการชื่อนี้อยู่แล้ว");
      const r = { ...row, id: uid(), created_at: new Date().toISOString() }; db.txCats.push(r); return r; },
    async delTxCat(id) { db.txCats = db.txCats.filter(c => c.id !== id); },
    async debtSave(t, row) { const arr = t === "sb_liabilities" ? db.liabs : db.lmoves;
      if (row.id) { const r = arr.find(x => x.id === row.id); Object.assign(r, row); return r; }
      const r = { ...row, id: uid(), created_by: session.id, created_at: new Date().toISOString() }; arr.push(r); return r; },
    async debtDelete(t, id) { if (t === "sb_liabilities") { db.liabs = db.liabs.filter(x => x.id !== id); db.lmoves = db.lmoves.filter(x => x.liability_id !== id); } else db.lmoves = db.lmoves.filter(x => x.id !== id); },
    async bizDelete(t, id) { if (t === "sb_biz_jobs") { db.bizJobs = db.bizJobs.filter(x => x.id !== id); db.bizItems = db.bizItems.filter(x => x.job_id !== id); } else db.bizItems = db.bizItems.filter(x => x.id !== id); },
    async deleteSlip(path) { withThumbs([path]).forEach(p => delete db.files[p]); },
    async deleteActual(mid, month) { db.actual = db.actual.filter(a => !(a.member_id === mid && a.cycle_month === month)); },
    async saveCycle(row) { db.cycles = db.cycles.filter(c => !(c.member_id === row.member_id && c.cycle_month === row.cycle_month)); db.cycles.push({ ...row, id: uid() }); },
    async deleteCycle(mid, month) { db.cycles = db.cycles.filter(c => !(c.member_id === mid && c.cycle_month === month)); },
    async resetFamily(fid, confirmText) {
      const f = db.families.find(x => x.id === fid), me = db.members.find(m => m.user_id === session.id && m.family_id === fid);
      if (!me || me.role !== "owner") throw new Error("not_owner");
      if (f.name !== confirmText.trim()) throw new Error("confirm_mismatch");
      ["txs", "days", "settings", "bills", "actual", "debts", "budgets", "pspends", "recurring", "goals", "contribs", "catbud", "accounts", "moves", "paccts", "pmoves", "bpays", "cdays", "cspends"].forEach(k => db[k] = db[k].filter(r => r.family_id !== fid));
    },
    subscribe(fid, onChange, onStatus) { onStatus(true); return () => {}; }
  };
}

function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
}

/* =========================================================
   STATE + INDEX
   ========================================================= */
let api, unsubscribe = null;
const today0 = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
const state = {
  user: null, family: null, me: null, members: [],
  data: { txs: [], days: [], settings: [], bills: [], actual: [], missing: [] },
  anchor: today0(), period: "month", ioPeriod: "month", ioView: "flow", pView: "daily", tab: "overview", filter: "all", authMode: "login",
  tx: { type: "expense", category: null, who: "shared", loanAction: "borrow", loanWho: "home", advAction: "pay", advFrom: null, advTo: null },
  salMember: null, day: { date: null, status: "work", shift: false },
  draft: { incomes: [], dailyIncomes: [], deductions: [], bills: [] }, act: { mid: null, M: null }
};
const IDX = { days: new Map(), settings: {}, bills: [], dues: [], actual: new Map(), catbud: [], recur: new Set() };
const MEMO = new Map(); // เก็บผลคำนวณซ้ำ ล้างทุกครั้งที่ข้อมูลเปลี่ยน
const memo = (key, fn) => { if (MEMO.has(key)) return MEMO.get(key); const v = fn(); MEMO.set(key, v); return v; };
function buildIndex() {
  const D = state.data;
  MEMO.clear();
  ["pspends", "recurring", "goals", "contribs", "catbud", "debts", "budgets", "accounts", "moves", "paccts", "pmoves", "bpays", "cdays", "cspends", "dues", "checks", "liabs", "lmoves"].forEach(k => D[k] ||= []);
  IDX.catbud = [...D.catbud].sort((x, y) => String(y.effective_month).localeCompare(String(x.effective_month)));
  IDX.recur = new Set(D.txs.filter(t => t.recurring_id).map(t => t.recurring_id + "|" + String(t.recurring_month).slice(0, 10)));
  IDX.days = new Map(D.days.map(d => [d.member_id + "|" + String(d.work_date).slice(0, 10), d]));
  IDX.settings = {};
  D.settings.forEach(s => (IDX.settings[s.member_id] ||= []).push(s));
  Object.values(IDX.settings).forEach(a => a.sort((x, y) => String(y.effective_month).localeCompare(String(x.effective_month))));
  IDX.bills = [...D.bills].sort((x, y) => String(y.effective_month).localeCompare(String(x.effective_month)));
  IDX.dues = [...D.dues].sort((x, y) => String(y.effective_month).localeCompare(String(x.effective_month)));
  IDX.actual = new Map(D.actual.map(a => [a.member_id + "|" + String(a.cycle_month).slice(0, 10), a]));
  IDX.cycles = new Map((D.cycles || []).map(c => [c.member_id + "|" + String(c.cycle_month).slice(0, 10), parseYmd(String(c.end_date).slice(0, 10))]));
}
const settingsFor = (mid, mStr) => (IDX.settings[mid] || []).find(s => String(s.effective_month).slice(0, 10) <= mStr) || null;
const billsFor = (mStr) => IDX.bills.find(b => String(b.effective_month).slice(0, 10) <= mStr) || null;
const duesFor = (mStr) => IDX.dues.find(b => String(b.effective_month).slice(0, 10) <= mStr) || null;
const dayRec = (mid, d) => IDX.days.get(mid + "|" + (typeof d === "string" ? d : ymd(d)));
const memberIdx = (id) => Math.max(0, state.members.findIndex(m => m.id === id));
const memberName = (id) => state.members.find(m => m.id === id)?.display_name || "—";
const meMember = () => state.members.find(m => m.id === state.me.id) || state.me;
const isChild = (m) => (typeof m === "string" ? state.members.find(x => x.id === m) : m)?.member_kind === "child";
const adults = () => state.members.filter(m => !isChild(m));
const kids = () => state.members.filter(m => isChild(m));
const canKid = () => !isChild(meMember()); // ผู้ใหญ่ทุกคนในบ้านบันทึกเงินไปโรงเรียนของเด็กได้
const isOwner = () => state.me?.role === "owner";
// ลำดับสมาชิก: ตามที่เจ้าของบ้านจัดไว้ (sort_order) ถ้ายังไม่ได้จัด เจ้าของบ้านขึ้นก่อน แล้วตามวันที่เข้าบ้าน
function sortMembers(list) {
  const idx = new Map(list.map((m, i) => [m.id, i]));
  return list.sort((a, b) => {
    const ao = a.sort_order ?? null, bo = b.sort_order ?? null;
    if (ao !== null && bo !== null && ao !== bo) return ao - bo;
    if (ao !== null && bo === null) return -1;
    if (ao === null && bo !== null) return 1;
    return idx.get(a.id) - idx.get(b.id);
  });
}
const can = (k) => { if (isOwner()) return true; const v = (meMember().permissions || {})[k]; return v === undefined ? !!PERMS.find(x => x[0] === k)?.[2] : !!v; };
const feat = (k) => { const v = (state.family?.features || {})[k]; return v === undefined ? !!FEATURES.find(x => x[0] === k)?.[3] : !!v; };
const canEditMember = (id) => id === state.me.id || can("salary_all");
// อยู่คนเดียว (สมาชิก 1 คน ไม่มีลูก): ไม่มี "ใช้ร่วมกัน" · ซ่อนการ์ดที่ต้องมีหลายคน
const solo = () => (state.members || []).length === 1;
const avatarHTML = (m, cls = "mini-av") => m.avatar_url
  ? `<img class="${cls} av-img" src="${esc(m.avatar_url)}" alt="">`
  : `<span class="${cls}" style="background:${avColor(memberIdx(m.id))}">${esc(initial(m.display_name))}</span>`;
function paintAvatar(el, url, letter, bg) {
  el.innerHTML = url ? `<img src="${esc(url)}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover">` : esc(letter);
  el.style.background = url ? "var(--surface-2)" : bg;
}
/* ---------- images ---------- */
function loadImage(file) {
  return new Promise((res, rej) => { const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); res(img); }; img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("อ่านไฟล์รูปไม่ได้ ลองใช้ไฟล์ JPG หรือ PNG")); }; img.src = url; });
}
async function avatarDataUrl(file) { // ครอปสี่เหลี่ยมจัตุรัส 256px
  const img = await loadImage(file), side = Math.min(img.width, img.height), c = document.createElement("canvas");
  c.width = c.height = 256;
  c.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 256, 256);
  return c.toDataURL("image/jpeg", 0.82);
}
async function slipBlob(file) { // ย่อด้านยาวไม่เกิน 1600px (ตัวหนังสือบนสลิปยังอ่านออก ไฟล์ราว 150–300 KB)
  const img = await loadImage(file), k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas");
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const ctx = c.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
  const main = await new Promise(r => c.toBlob(r, "image/jpeg", 0.78));
  try { // รูปย่อเล็ก ๆ ไว้แสดงในรายการ (ด้านยาว 240px) เปิดดูค่อยโหลดรูปเต็ม
    const t = 240 / Math.max(c.width, c.height), tc = document.createElement("canvas");
    tc.width = Math.max(1, Math.round(c.width * Math.min(1, t))); tc.height = Math.max(1, Math.round(c.height * Math.min(1, t)));
    tc.getContext("2d").drawImage(c, 0, 0, tc.width, tc.height);
    main.thumb = await new Promise(r => tc.toBlob(r, "image/jpeg", 0.7));
  } catch (e) { /* ไม่มีรูปย่อก็ใช้รูปเต็มแทน */ }
  return main;
}
// รูปย่อเก็บคู่กับรูปเต็ม: xxx.jpg → xxx.t.jpg (รูปเก่าที่ไม่มีรูปย่อ ระบบใช้รูปเต็มแทนเอง)
function thumbPathOf(p) { return /\.jpg$/i.test(p) && !/\.t\.jpg$/i.test(p) ? p.replace(/\.jpg$/i, ".t.jpg") : null; }
function withThumbs(paths) { return [...new Set(paths.flatMap(p => [p, thumbPathOf(p)].filter(Boolean)))]; }
const blobUrl = (b) => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
async function upThumb(path, blob) {
  const tp = thumbPathOf(path); if (!blob?.thumb || !tp) return;
  try { await sb.storage.from("payslips").upload(tp, blob.thumb, { contentType: "image/jpeg", upsert: true }); } catch (e) { console.warn("thumb", e); }
}
const countable = (t) => !(t.type === "income" && String(t.note || "").startsWith(LEGACY_SLIP));

function payFor(mid, M) { return memo("pay|" + mid + "|" + ymd(M), () => payForRaw(mid, M)); }
function payForRaw(mid, M) {
  const mStr = ymd(M), s = settingsFor(mid, mStr);
  if (!s) return null;
  const S = { ...DEFAULT_PAY, ...s };
  const range = cycleRangeFor(mid, M, S);
  const days = []; eachDay(range.start, range.end, d => { const r = dayRec(mid, d); if (r) days.push(r); });
  const p = calcPay(S, days);
  const a = IDX.actual.get(mid + "|" + mStr);
  return Object.assign(p, { range, settings: S, days, inheritedFrom: String(s.effective_month).slice(0, 10) !== mStr ? parseYmd(s.effective_month) : null,
    actual: a && a.actual_net !== null && a.actual_net !== undefined ? +a.actual_net : null,
    used: a && a.actual_net !== null && a.actual_net !== undefined ? +a.actual_net : p.net, slipPath: a?.slip_path || null, actualRow: a || null });
}
// รายได้ของ 1 วัน (ใช้กับมุมมองวัน/สัปดาห์): ส่วนคงที่ของรอบเฉลี่ยรายวัน + OT + ค่ากะของวันนั้น
function dailyEarn(mid, d) {
  for (const off of [0, 1, -1]) {
    const M = addMonths(monthStart(d), off), s = settingsFor(mid, ymd(M));
    if (!s) continue;
    const S = { ...DEFAULT_PAY, ...s }, r = cycleRangeFor(mid, M, S);
    if (d < r.start || d > r.end) continue;
    const len = daysBetween(r.start, r.end);
    const daily = isDaily(S);
    let fixed = ((daily ? 0 : +S.base_salary) + sumItems(S.incomes) - sumItems(S.deductions)) / len;
    const rec = dayRec(mid, d);
    let ot = 0, shift = 0, otH = 0;
    if (rec) {
      if (!daily && rec.status === "unpaid") fixed -= +S.base_salary / 30;
      if (daily && rec.status === "work") fixed += +S.base_salary;
      if (rec.status === "work") fixed += sumItems(S.daily_incomes);
      ot = dayOtPay(rec, otRates(S)); otH = dayOtHours(rec);
      if (rec.has_shift) shift = +S.shift_rate || 0;
    }
    return { fixed, ot, shift, otH };
  }
  return { fixed: 0, ot: 0, shift: 0, otH: 0 };
}

/* ---------- periods ---------- */
function dataBounds() {
  const D = state.data; let min = null, max = null;
  const see = (s) => { if (!s) return; s = String(s).slice(0, 10); if (!min || s < min) min = s; if (!max || s > max) max = s; };
  D.txs.forEach(t => see(t.tx_date)); D.days.forEach(d => see(d.work_date)); D.settings.forEach(s => see(s.effective_month)); D.bills.forEach(b => see(b.effective_month));
  const t = today0();
  return { start: min ? monthStart(parseYmd(min)) : monthStart(t), end: max && parseYmd(max) > t ? parseYmd(max) : t };
}
const effPeriod = () => state.tab === "list" ? state.ioPeriod : state.tab === "overview" ? state.period : "month";
function periodRange(period = state.period) {
  const a = state.anchor;
  switch (period) {
    case "day": return { start: a, end: a };
    case "week": { const s = addDays(a, -((a.getDay() + 6) % 7)); return { start: s, end: addDays(s, 6) }; }
    case "month": return { start: monthStart(a), end: new Date(a.getFullYear(), a.getMonth() + 1, 0) };
    case "year": return { start: new Date(a.getFullYear(), 0, 1), end: new Date(a.getFullYear(), 11, 31) };
    default: { const b = dataBounds(); return { start: b.start, end: new Date(b.end.getFullYear(), b.end.getMonth() + 1, 0) }; }
  }
}
function periodLabel() {
  const a = state.anchor, P = effPeriod(), r = periodRange(P);
  if (state.tab === "salary" || state.tab === "personal") return "รอบ " + monthLabel(a);
  switch (P) {
    case "day": return a.toLocaleDateString("th-TH", { weekday: "short", day: "numeric", month: "short" });
    case "week": return `${r.start.getDate()}${r.start.getMonth() !== r.end.getMonth() ? " " + monthShort(r.start) : ""}–${r.end.getDate()} ${monthShort(r.end)}`;
    case "month": return monthLabel(a);
    case "year": return "ปี " + a.toLocaleDateString("th-TH", { year: "numeric" }).replace(/\D*/, "");
    default: return "ทั้งหมด";
  }
}
function shiftAnchor(dir) {
  const a = state.anchor, p = effPeriod();
  if (p === "all") return;
  state.anchor = p === "day" ? addDays(a, dir) : p === "week" ? addDays(a, 7 * dir)
    : p === "month" ? new Date(a.getFullYear(), a.getMonth() + dir, 1) : new Date(a.getFullYear() + dir, 0, 1);
  renderAll();
}

/* ---------- household summary for the chosen period ---------- */
// สรุปรายเดือน (เงินเดือนคิดตามรอบของแต่ละคน + รายการจากปุ่ม +) ในช่วง start..end
function summarize(start, end, capToNow = true) {
  return memo(`sum|${ymd(start)}|${ymd(end)}|${capToNow}|${feat("salary")}${feat("salary_overview")}`, () => summarizeRaw(start, end, capToNow));
}
function summarizeRaw(start, end, capToNow = true) {
  const t0 = today0(), monthEndNow = new Date(t0.getFullYear(), t0.getMonth() + 1, 0);
  const calcEnd = capToNow ? new Date(Math.min(+end, +monthEndNow)) : end;
  const per = {}; state.members.forEach(m => per[m.id] = { base: 0, ot: 0, shift: 0, other: 0, otH: 0, est: 0, actual: 0, hasActual: false });
  let bills = 0, billMonths = 0;
  eachMonth(start, calcEnd, M => {
    if (feat("salary") && feat("salary_overview")) state.members.forEach(m => {
      const p = payFor(m.id, M); if (!p) return;
      const x = per[m.id];
      x.ot += p.otTotal; x.shift += p.shiftPay; x.otH += p.hours; x.base += p.used - p.otTotal - p.shiftPay; x.est += p.net;
      if (p.actual !== null) { x.hasActual = true; x.actual += p.actual; }
    });
    billMonths++;
  });
  // รายการที่บันทึกไว้ล่วงหน้า (เช่น ฝากเงินเหลือลงวันที่ 1 ของเดือนหน้า) นับตามช่วงที่เลือกเสมอ
  const s0 = ymd(start), e0 = ymd(end);
  // ถ้าไม่นับเงินเดือนอัตโนมัติ: ภาพรวมคิดจากรายการรับ–จ่ายทั้งหมด (รวมเงินฝากจากเงินเหลือ) ให้ตรงกับหน้ารับ–จ่าย
  const txs = state.data.txs.filter(t => countable(t) && (!isCarryCat(t.category) || !feat("salary_overview")) && t.tx_date >= s0 && t.tx_date <= e0);
  let shared = 0, personal = 0, sharedIncome = 0; const cats = {};
  txs.forEach(t => {
    const a = +t.amount;
    if (t.type === "income") {
      if (t.scope === "shared" || !per[t.member_id]) sharedIncome += a;
      else if (!feat("salary_overview") && SALARY_CATS.has(t.category)) per[t.member_id].base += a; // เงินเดือนที่บันทึกเอง
      else per[t.member_id].other += a;
    }
    else { if (t.scope === "shared") shared += a; else personal += a; cats[t.category] = (cats[t.category] || 0) + a; }
  });
  let payroll = 0, other = sharedIncome;
  Object.values(per).forEach(x => { payroll += x.base + x.ot + x.shift; other += x.other; });
  const income = payroll + other, expense = bills + shared + personal;
  return { start, end, calcEnd, monthly: true, per, bills, billMonths, shared, personal, cats, txs, payroll, other, sharedIncome, income, expense, balance: income - expense };
}
function computeSummary() { const r = periodRange(state.period); return summarize(r.start, r.end, state.period !== "month"); }
const monthFlow = (M) => summarize(M, new Date(M.getFullYear(), M.getMonth() + 1, 0), false);
const yearFlow = (y) => summarize(new Date(y, 0, 1), new Date(y, 11, 31), true);

/* =========================================================
   CHARTS (SVG, no library)
   ========================================================= */
function niceMax(v) { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
function gridSVG(W, H, padL, padT, padB, max, fmt) {
  let g = "";
  [0, .5, 1].forEach(f => {
    const y = padT + (H - padT - padB) * (1 - f);
    g += `<line x1="${padL}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--grid)" stroke-width="1"/>`;
    g += `<text x="${padL - 6}" y="${y + 3.5}" font-size="10" text-anchor="end">${fmt(max * f)}</text>`;
  });
  return g;
}
function xLabels(labels, x0, band, H, padB) {
  const step = Math.ceil(labels.length / 8);
  const n = labels.length;
  return labels.map((l, i) => (i % step === 0 || (i === n - 1 && (n - 1) % step >= step / 2))
    ? `<text x="${x0 + band * i + band / 2}" y="${H - padB + 15}" font-size="10" text-anchor="middle">${esc(l)}</text>` : "").join("");
}
function barChart(el, tipEl, { labels, series, stacked = true, fmt = shortNum, tip, H = 180, emptyText = "ยังไม่มีข้อมูล", refLine = null, initialTip = null, hi = null, totalLabels = false }) {
  const n = labels.length;
  const totals = labels.map((_, i) => stacked ? series.reduce((a, s) => a + Math.max(0, s.values[i] || 0), 0) : Math.max(0, ...series.map(s => s.values[i] || 0)));
  if (!n || totals.every(v => !v)) { el.innerHTML = `<div class="empty">${emptyText}</div>`; tipEl.innerHTML = ""; return; }
  const padL = 34, padT = totalLabels || series.some(s => s.label) ? 20 : 8, padB = 22, W = Math.max(340, n * (stacked ? 14 : n > 12 ? 14 : 30) + padL);
  const max = niceMax(Math.max(...totals, refLine || 0)), band = (W - padL) / n, plotH = H - padT - padB;
  let bars = "", hits = "";
  labels.forEach((l, i) => {
    const x = padL + band * i;
    if (stacked) {
      const bw = Math.max(3, Math.min(22, band * .62)); let y = H - padB;
      series.forEach(s => { const v = Math.max(0, s.values[i] || 0); if (!v) return; const h = v / max * plotH; y -= h;
        bars += `<rect x="${x + (band - bw) / 2}" y="${y}" width="${bw}" height="${h}" rx="${Math.min(4, bw / 2)}" fill="${s.color}"/>`; });
      if (totalLabels && totals[i]) bars += `<text x="${x + band / 2}" y="${Math.max(padT + 10, y - 5)}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--ink)">${shortNum(totals[i])}</text>`;
    } else {
      const gw = Math.min(40, band * .74), bw = gw / series.length;
      series.forEach((s, j) => { const v = Math.max(0, s.values[i] || 0); if (!v) return; const h = v / max * plotH;
        bars += `<rect x="${x + (band - gw) / 2 + j * bw + 1}" y="${H - padB - h}" width="${bw - 2}" height="${h}" rx="4" fill="${s.color}"/>`;
        if (s.label) bars += `<text x="${x + (band - gw) / 2 + j * bw + bw / 2}" y="${Math.max(padT + 10, H - padB - h - 5)}" text-anchor="middle" font-size="${s.labelSize || 11}" font-weight="800" style="fill:${s.labelColor || "var(--ink)"}">${shortNum(v)}</text>`; });
    }
    hits += `<rect class="hit" data-i="${i}" x="${x}" y="${padT}" width="${band}" height="${plotH}"/>`;
  });
  const ref = refLine ? `<line x1="${padL}" x2="${W}" y1="${H - padB - refLine / max * plotH}" y2="${H - padB - refLine / max * plotH}" stroke="var(--muted)" stroke-width="1.5" stroke-dasharray="5 4"/>` : "";
  const hil = hi !== null ? `<rect x="${padL + band * hi}" y="${padT}" width="${band}" height="${plotH}" fill="color-mix(in srgb,var(--brand) 9%,transparent)" rx="6"/>` : "";
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="min-width:${W > 520 ? W + "px" : "0"}">${gridSVG(W, H, padL, padT, padB, max, fmt)}${hil}${bars}${ref}${xLabels(labels, padL, band, H, padB)}${hits}</svg>`;
  bindTips(el, tipEl, tip, initialTip);
}
// กราฟแท่งบวก/ลบจากเส้นศูนย์ (เงินเหลือโตขึ้น/ลดลง)
function divChart(el, tipEl, { labels, values, tip, H = 190, hi = null, emptyText = "ยังไม่มีข้อมูล" }) {
  const n = labels.length;
  if (!n || values.every(v => !v)) { el.innerHTML = `<div class="empty">${emptyText}</div>`; tipEl.innerHTML = ""; return; }
  const padL = 38, padT = 10, padB = 22, W = Math.max(340, n * 22 + padL), plotH = H - padT - padB;
  const mx = niceMax(Math.max(1, ...values.map(v => Math.max(0, v)))), mn = niceMax(Math.max(0, ...values.map(v => Math.max(0, -v))));
  const span = mx + (mn || 0) || 1, zeroY = padT + plotH * (mx / span), band = (W - padL) / n, bw = Math.max(4, Math.min(26, band * .62));
  let g = `<line x1="${padL}" x2="${W}" y1="${zeroY}" y2="${zeroY}" stroke="var(--line)" stroke-width="1.5"/>
    <text x="${padL - 6}" y="${padT + 4}" font-size="10" text-anchor="end">${shortNum(mx)}</text><text x="${padL - 6}" y="${zeroY + 3.5}" font-size="10" text-anchor="end">0</text>`;
  if (mn) g += `<text x="${padL - 6}" y="${H - padB}" font-size="10" text-anchor="end">−${shortNum(mn)}</text>`;
  let bars = "", hits = "";
  values.forEach((v, i) => {
    const x = padL + band * i + (band - bw) / 2, h = Math.abs(v) / span * plotH, y = v >= 0 ? zeroY - h : zeroY;
    if (v) bars += `<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(1, h)}" rx="4" fill="${v >= 0 ? "var(--income)" : "var(--expense)"}" ${hi !== null && i !== hi ? 'opacity=".55"' : ""}/>`;
    hits += `<rect class="hit" data-i="${i}" x="${padL + band * i}" y="${padT}" width="${band}" height="${plotH}"/>`;
  });
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="min-width:${W > 520 ? W + "px" : "0"}">${g}${bars}${xLabels(labels, padL, band, H, padB)}${hits}</svg>`;
  bindTips(el, tipEl, tip, hi !== null ? hi : n - 1);
}
function lineChart(el, tipEl, { labels, series, fmt = shortNum, tip, H = 190, initialTip = null }) {
  const n = labels.length;
  if (n < 2) { el.innerHTML = `<div class="empty">เลือกมุมมองสัปดาห์ขึ้นไปเพื่อดูกราฟสะสม</div>`; tipEl.innerHTML = ""; return; }
  const padL = 34, padT = 10, padB = 22, W = Math.max(340, n * 10 + padL);
  const max = niceMax(Math.max(1, ...series.flatMap(s => s.values.filter(v => v !== null)))), band = (W - padL) / n, plotH = H - padT - padB;
  const X = i => padL + band * i + band / 2, Y = v => padT + plotH * (1 - Math.max(0, v) / max);
  let paths = "";
  series.forEach((s, k) => {
    const idx = s.values.map((v, i) => v === null ? -1 : i).filter(i => i >= 0); if (!idx.length) return;
    const pts = idx.map(i => `${X(i).toFixed(1)},${Y(s.values[i]).toFixed(1)}`), last = idx[idx.length - 1];
    if (!s.noArea) {
      paths += `<defs><linearGradient id="lg${k}${el.id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${s.color}" stop-opacity=".22"/><stop offset="1" stop-color="${s.color}" stop-opacity="0"/></linearGradient></defs>`;
      paths += `<path d="M${X(idx[0])},${H - padB} L${pts.join(" L")} L${X(last)},${H - padB} Z" fill="url(#lg${k}${el.id})"/>`;
    }
    paths += `<path d="M${pts.join(" L")}" fill="none" stroke="${s.color}" stroke-width="${s.dash ? 1.8 : 2.4}" ${s.dash ? 'stroke-dasharray="5 4"' : ""} stroke-linejoin="round" stroke-linecap="round"/>`;
    if (!s.dash) paths += `<circle cx="${X(last)}" cy="${Y(s.values[last])}" r="4" fill="${s.color}"/>`;
  });
  let hits = ""; labels.forEach((_, i) => hits += `<rect class="hit" data-i="${i}" x="${padL + band * i}" y="${padT}" width="${band}" height="${plotH}"/>`);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="min-width:${W > 520 ? W + "px" : "0"}">${gridSVG(W, H, padL, padT, padB, max, fmt)}${paths}${xLabels(labels, padL, band, H, padB)}${hits}</svg>`;
  bindTips(el, tipEl, tip, initialTip ?? n - 1);
}
function bindTips(el, tipEl, tip, initialIdx = null) {
  const show = (i, rect) => { el.querySelectorAll(".hit.sel").forEach(r => r.classList.remove("sel")); if (rect) rect.classList.add("sel"); tipEl.innerHTML = tip(i); };
  el.querySelectorAll(".hit").forEach(r => { r.addEventListener("mouseenter", () => show(+r.dataset.i, r)); r.addEventListener("click", () => show(+r.dataset.i, r)); });
  tipEl.innerHTML = initialIdx !== null ? tip(initialIdx) : `<span>แตะที่กราฟเพื่อดูรายละเอียด</span>`;
}
// โดนัทรายรับ–รายจ่าย ตัวเลขคงเหลืออยู่กลางวง
function donutSVG(inc, out, { size = 168, label = "คงเหลือ", onHero = false } = {}) {
  const r = size / 2 - 14, c = 2 * Math.PI * r, tot = inc + out, bal = inc - out;
  const fi = tot ? inc / tot : 0, ink = onHero ? "var(--hero-ink)" : "var(--ink)", mut = onHero ? "rgba(255,255,255,.75)" : "var(--muted)";
  const cin = onHero ? "#7CE0B5" : "var(--income)", cout = onHero ? "#FF9AA5" : "var(--expense)";
  const big = Math.abs(bal) >= 1e6 ? shortNum(bal) : Math.round(Math.abs(bal)).toLocaleString("th-TH");
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="รายรับ ${bahtR(inc)} รายจ่าย ${bahtR(out)} คงเหลือ ${signed(Math.round(bal))}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${onHero ? "rgba(255,255,255,.14)" : "var(--surface-2)"}" stroke-width="18"/>
    ${tot ? `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${cin}" stroke-width="18" stroke-dasharray="${c * fi} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${cout}" stroke-width="18" stroke-dasharray="${c * (1 - fi)} ${c}" stroke-dashoffset="${-c * fi}" transform="rotate(-90 ${size / 2} ${size / 2})"/>` : ""}
    <text x="50%" y="${size / 2 - 14}" text-anchor="middle" font-size="12.5" fill="${mut}">${label}</text>
    <text x="50%" y="${size / 2 + 13}" text-anchor="middle" font-size="${big.length > 7 ? 21 : 26}" font-weight="800" fill="${bal < 0 ? cout : ink}">${bal < 0 ? "−" : ""}฿${big}</text>
    <text x="50%" y="${size / 2 + 33}" text-anchor="middle" font-size="11.5" fill="${mut}">${tot ? `ใช้ไป ${Math.round(out / Math.max(inc, 1) * 100)}% ของรายรับ` : "ยังไม่มีรายการ"}</text></svg>`;
}
function ringSVG(pct) {
  const r = 38, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
  const col = pct >= 1 ? "#7CE0B5" : pct >= .8 ? "#F6C766" : "#FF9AA5";
  return `<circle cx="48" cy="48" r="${r}" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="9"/>
    <circle cx="48" cy="48" r="${r}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 48 48)"/>
    <text x="48" y="47" text-anchor="middle" font-size="18" font-weight="700">${isFinite(pct) ? Math.round(pct * 100) + "%" : "—"}</text>
    <text x="48" y="63" text-anchor="middle" font-size="10" opacity=".8">พอจ่าย</text>`;
}

/* =========================================================
   BOOT / ROUTE / LOAD
   ========================================================= */
function show(view) { ["viewAuth", "viewOnboard", "viewApp", "viewGate"].forEach(v => $(v).classList.toggle("hidden", v !== view)); }
// เปิดแอป: ถ้าเครื่องนี้เคยเข้าสู่ระบบไว้ ให้รอเปิดบัญชีเดิมก่อน (ลองซ้ำถ้าเน็ตยังไม่พร้อม) ไม่เด้งไปหน้าใส่อีเมล
const hasStoredSession = () => { try { return !!localStorage.getItem('sb-ealxfgjuiwoewwxxyppu-auth-token'); } catch (e) { return false; } };
let signingOut = false;
function bootDone() { document.documentElement.classList.remove("has-session"); $("bootSplash").classList.add("hidden"); }
async function boot() {
  $("bootRetry").classList.add("hidden"); $("bootText").textContent = "กำลังเปิดสมุดบ้าน…";
  if (DEMO) { api = makeDemoApi(); $("demoNoteAuth").classList.remove("hidden"); $("demoNoteApp").classList.remove("hidden"); }
  else if (!api) {
    for (let i = 0; i < 3 && !window.supabase; i++) {
      try { await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"); }
      catch (e) { $("bootText").textContent = "กำลังเชื่อมต่อ…"; await new Promise(r => setTimeout(r, 1500 * (i + 1))); }
    }
    if (!window.supabase) return bootFail();
    api = makeSupabaseApi();
    api.onSignedOut(() => {
      if (signingOut || !state.user) return;
      noteSignOut("เซสชันหมดอายุหรือถูกยกเลิก (เช่น ตั้งรหัสผ่านใหม่ / ออกจากระบบทุกเครื่อง)");
      if (unsubscribe) { unsubscribe(); unsubscribe = null; }
      pinHide();
      SNAP.clear();
      Object.assign(state, { user: null, family: null, me: null, members: [] });
      show("viewAuth");
    });
  }
  for (let i = 0; i < 4; i++) {
    try { state.user = await api.getUser(); if (state.user || !hasStoredSession()) break; }
    catch (e) { if (!hasStoredSession()) break; }
    $("bootText").textContent = i === 0 ? "กำลังเชื่อมต่อ…" : `กำลังเชื่อมต่อ… (ครั้งที่ ${i + 1})`;
    await new Promise(r => setTimeout(r, 1200 * (i + 1)));
  }
  if (!state.user && hasStoredSession()) return bootFail();
  bootDone();
  if (!state.user) showSignOutNote();
  await route();
}
function bootFail() {
  $("bootText").textContent = "ยังเชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจอินเทอร์เน็ตแล้วกดลองอีกครั้ง";
  $("bootRetry").classList.remove("hidden");
}
$("bootRetry").onclick = () => boot().catch(err => { bootDone(); show("viewAuth"); $("authErr").textContent = "เริ่มระบบไม่สำเร็จ: " + friendlyError(err); });
function noteSignOut(reason) {
  try { localStorage.setItem("samudbaan_signout_note", JSON.stringify({ reason, at: Date.now() })); } catch (e) { /* ไม่เป็นไร */ }
  showSignOutNote();
}
function showSignOutNote() {
  let n = null;
  try { n = JSON.parse(localStorage.getItem("samudbaan_signout_note") || "null"); } catch (e) { n = null; }
  const box = $("signoutNote");
  if (!n || Date.now() - n.at > 3 * 86400000) return box.classList.add("hidden");
  box.textContent = `ออกจากระบบเมื่อ ${new Date(n.at).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" })} · ${n.reason}`;
  box.classList.remove("hidden");
}
// ---------- เปิดเร็ว: เก็บภาพข้อมูลล่าสุดไว้ในเครื่อง (IndexedDB) แสดงทันที แล้วค่อยอัปเดตจากเซิร์ฟเวอร์ ----------
const SNAP = {
  V: 1, db: null,
  open() {
    if (this.db) return this.db;
    this.db = new Promise((res) => {
      try {
        const r = indexedDB.open("samudbaan-snap", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("s");
        r.onsuccess = () => res(r.result); r.onerror = () => res(null); r.onblocked = () => res(null);
      } catch (e) { res(null); }
    });
    return this.db;
  },
  async get(k) { const db = await this.open(); if (!db) return null;
    return new Promise((res) => { try { const q = db.transaction("s").objectStore("s").get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); } catch (e) { res(null); } }); },
  async put(k, v) { const db = await this.open(); if (!db) return;
    try { db.transaction("s", "readwrite").objectStore("s").put(v, k); } catch (e) { /* เต็ม / โหมดส่วนตัว */ } },
  async clear() { clearTimeout(snapT); const db = await this.open(); if (!db) return;
    try { db.transaction("s", "readwrite").objectStore("s").clear(); } catch (e) { /* ไม่เป็นไร */ } },
};
let snapT = null;
function snapSave() {
  if (DEMO || !state.user || !state.family || !state.data) return;
  clearTimeout(snapT);
  snapT = setTimeout(() => state.user && state.family && SNAP.put(state.user.id, { v: SNAP.V, at: Date.now(), family: state.family, me: state.me, members: state.members,
    ovOrder: state.ovOrder || null, data: state.data }), 800);
}
function applyFamily(fam) {
  Object.assign(state, { family: fam.family, me: fam.me, members: fam.members });
  if (state.salMember !== "all" && !state.members.some(m => m.id === state.salMember)) state.salMember = "all";
}
async function route() {
  if (!state.user) return show("viewAuth");
  // 1) มีภาพล่าสุดในเครื่อง: แสดงเลย แล้วดึงข้อมูลจริงพร้อมกันเบื้องหลัง
  let painted = false, dataP = null;
  const snap = DEMO ? null : await SNAP.get(state.user.id);
  if (snap && snap.v === SNAP.V && snap.family && snap.data) {
    try {
      applyFamily(snap);
      if (Array.isArray(snap.ovOrder)) state.ovOrder = snap.ovOrder;
      state.data = snap.data;
      show("viewApp"); pinGate();
      buildIndex(); renderAll();
      painted = true;
      dataP = api.loadAll(snap.family.id).catch(e => ({ __err: e }));
    } catch (e) { console.warn("snapshot", e); painted = false; dataP = null; }
  }
  // 2) ตรวจรหัสกู้คืน + สิทธิ์ + บ้าน + ค่าตั้งค่า (ครั้งเดียว · ถ้ายังไม่ได้รัน perf-01 ใช้วิธีเดิม)
  let b = null;
  if (api.boot) { try { b = await api.boot(); } catch (e) { console.warn("boot", e); b = null; } }
  let fam;
  if (b) {
    if (!(await recoveryOk(b.rec))) return;
    if (!(await accessOk(b.access || { ok: true }))) return;
    fam = b.family ? { family: b.family, me: b.me, members: sortMembers(b.members || []) } : null;
    if (fam) await loadPrefs(b.prefs || {});
  } else {
    if (!(await recoveryOk())) return;
    if (!(await accessOk())) return;
    fam = await api.getMyFamily(state.user.id);
    if (fam) await loadPrefs();
  }
  if (!fam) { SNAP.clear(); show("viewOnboard"); $("obName").focus(); paintObHome(); return; }
  if (painted && fam.family.id !== state.family?.id) dataP = null;   // ย้ายบ้านไปแล้ว: ทิ้งข้อมูลเก่า
  applyFamily(fam);
  if (!painted || $("viewApp").classList.contains("hidden")) { show("viewApp"); if (!painted) pinGate(); }
  await reload(dataP);
  if (unsubscribe) unsubscribe();
  let t = null;
  unsubscribe = api.subscribe(state.family.id, () => { clearTimeout(t); t = setTimeout(reload, 500); }, (ok) => $("liveDot").classList.toggle("on", ok));
}
async function reload(pre) {
  if (pre && typeof pre.then !== "function") pre = null;
  try {
    const d = await (pre || api.loadAll(state.family.id));
    if (d && d.__err) throw d.__err;
    state.data = d;
  }
  catch (err) { toast(friendlyError(err)); }
  const miss = (state.data.missing || []).filter(x => x !== "due_lists" && x !== "bill_checks" && x !== "member_docs" && x !== "sb_bill_slips" && !/^sb_(biz|tx_cats)/.test(x));
  state.docsMissing = (state.data.missing || []).includes("member_docs");
  state.duesMissing = (state.data.missing || []).includes("due_lists");
  $("schemaNote").classList.toggle("hidden", !miss.length);
  $("schemaNote").textContent = miss.length ? `ฐานข้อมูลยังไม่อัปเดต (${miss.join(", ")}) ให้รันไฟล์ schema ที่ยังไม่ได้รันใน Supabase (ล่าสุดคือ schema_phase11.sql)` : "";
  buildIndex();
  if (await runRecurring()) return reload();
  renderAll();
  snapSave();
  maybeWizard();
}
let recurBusy = false;
async function runRecurring() { // สร้างรายการประจำของเดือนที่ถึงกำหนดแล้วแต่ยังไม่มี
  if (recurBusy || !feat("recurring") || !(state.data.recurring || []).length) return false;
  const t0 = today0(), rows = [];
  state.data.recurring.filter(r => r.active).forEach(r => {
    for (let M = parseYmd(r.start_month); M <= monthStart(t0); M = addMonths(M, 1)) {
      const mStr = ymd(M), day = Math.min(+r.day_of_month, lastDayOf(M.getFullYear(), M.getMonth())), d = new Date(M.getFullYear(), M.getMonth(), day);
      if (d > t0 || IDX.recur.has(r.id + "|" + mStr)) continue;
      rows.push({ family_id: r.family_id, member_id: r.member_id, type: r.type, scope: r.scope, amount: r.amount, category: r.category, note: r.note, tx_date: ymd(d), recurring_id: r.id, recurring_month: mStr });
    }
  });
  if (!rows.length) return false;
  recurBusy = true;
  try { await api.insertRecurringTx(rows); toast(`บันทึกรายการประจำให้อัตโนมัติ ${rows.length} รายการ`); return true; }
  catch (e) { console.warn(e); return false; }
  finally { recurBusy = false; }
}
document.addEventListener("visibilitychange", async () => {
  if (document.visibilityState !== "visible" || !state.family) return;
  if (await accessOk()) { await loadPrefs(); reload(); }
});

/* ---------- สิทธิ์ใช้สมุดบ้าน (ส่วนขยายใน DarkChat) ----------
   ตัวกันจริงอยู่ที่ฐานข้อมูล (supabase-v6-gate.sql) หน้านี้บอกผู้ใช้ว่าต้องทำอะไร */
const GATE = { last: 0 };
async function accessOk(pre) {
  if (!state.user || (!pre && !api.ledgerAccess)) return true;
  let acc = pre;
  if (!acc) {
    try { acc = await api.ledgerAccess(); }
    catch (e) { console.warn("ledger access", e); return true; }   // เน็ตมีปัญหา: ฐานข้อมูลยังกันให้อยู่
  }
  GATE.last = Date.now();
  if (acc.ok) return true;
  SNAP.clear();
  if (unsubscribe) { unsubscribe(); unsubscribe = null; }
  state.family = null;
  if (PIN.mode) pinHide();
  paintGate(acc);
  show("viewGate");
  return false;
}
function paintGate(acc) {
  const name = acc.ext_name || "สมุดบ้าน";
  $("gateTitle").textContent = acc.reason === "trial_expired" ? `หมดช่วงทดลองใช้${name}แล้ว` : `ใช้${name}ได้เมื่อเปิดส่วนขยายใน DarkChat`;
  const lines = [];
  if (acc.reason === "trial_expired") lines.push("ช่วงทดลองใช้ฟรีหมดแล้ว ซื้อส่วนขยายใน DarkChat เพื่อใช้ต่อ ข้อมูลของบ้านยังอยู่ครบ");
  else lines.push(`บัญชีนี้ยังไม่มีสิทธิ์ใช้${name} เปิด DarkChat ด้วยอีเมลเดียวกัน แล้วไปที่ "🧩 ส่วนขยาย" เพื่อ` + (acc.trial_used ? "ซื้อ" : `ทดลองใช้ฟรี ${acc.trial_days || 0} วัน หรือซื้อ`));
  const price = [];
  if (acc.price) price.push(`คนเดียว ฿${acc.price}`);
  if (acc.family_price) price.push(`ครอบครัว ฿${acc.family_price} (ทุกคนในครอบครัว DarkChat ใช้ได้)`);
  if (price.length) lines.push("ราคา: " + price.join(" · ") + " ซื้อครั้งเดียวใช้ได้ตลอด");
  lines.push("ถ้าเคยใช้ผ่านครอบครัวแล้วออกจากครอบครัวไป จะใช้ไม่ได้จนกว่าจะเข้าครอบครัวอีกครั้งหรือซื้อเอง");
  $("gateText").innerHTML = lines.map(l => `<p>${esc(l)}</p>`).join("");
  $("gateEmail").textContent = state.user?.email || "";
  $("gateOpenDc").href = acc.darkchat_url || "https://bossrachun9696-stack.github.io/darkchat/";
}
$("gateRecheck").onclick = async () => {
  const b = $("gateRecheck"); b.disabled = true;
  try {
    if (await accessOk()) { toast("ใช้ได้แล้ว"); await route(); }
    else toast("ยังไม่มีสิทธิ์ ถ้าเพิ่งซื้อ รอแอดมินเปิดให้ก่อน");
  } finally { b.disabled = false; }
};
// ตรวจซ้ำทุก 10 นาทีระหว่างเปิดแอป (เช่น ออกจากครอบครัว / หมดช่วงทดลอง)
setInterval(() => { if (state.family && document.visibilityState === "visible" && Date.now() - GATE.last > 10 * 60 * 1000) accessOk(); }, 60 * 1000);

/* ---------- auth ---------- */
function setAuthMode(mode) {
  state.authMode = mode; const reg = mode === "register";
  $("btnAuth").textContent = reg ? "สมัครใช้งาน" : "เข้าสู่ระบบ";
  $("btnAuthToggle").textContent = reg ? "มีบัญชีแล้ว? เข้าสู่ระบบ" : "ยังไม่มีบัญชี? สมัครใช้งาน";
  $("authPass").autocomplete = reg ? "new-password" : "current-password"; $("authErr").textContent = "";
  $("authRecWrap").classList.toggle("hidden", !reg || !api.setRecovery); $("authForgotWrap").classList.toggle("hidden", reg || !api.recover);
}
$("btnAuthToggle").onclick = () => setAuthMode(state.authMode === "login" ? "register" : "login");
$("formAuth").onsubmit = async (e) => {
  e.preventDefault();
  const email = $("authEmail").value.trim(), pass = $("authPass").value;
  if (!/^\S+@\S+\.\S+$/.test(email)) return ($("authErr").textContent = "กรอกอีเมลให้ถูกรูปแบบ");
  if (pass.length < 6) return ($("authErr").textContent = "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
  const reg = state.authMode === "register", rec = $("authRec").value.trim();
  if (reg && api.setRecovery && rec.length < 6) { $("authRec").focus(); return ($("authErr").textContent = "ตั้งรหัสกู้คืนอย่างน้อย 6 ตัว แล้วจดเก็บไว้"); }
  const btn = $("btnAuth"); btn.disabled = true; $("authErr").textContent = "";
  try {
    state.user = reg ? await api.signUp(email, pass) : await api.signIn(email, pass);
    try { localStorage.removeItem("samudbaan_signout_note"); } catch (x) { /* ไม่เป็นไร */ } $("signoutNote").classList.add("hidden");
    if (reg && api.setRecovery) { try { await api.setRecovery(rec); $("authRec").value = ""; } catch (x) { console.warn("recovery", x); } }
    PIN.fresh = true; await route();
  }
  catch (err) { $("authErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
async function logout() {
  if (unsubscribe) { unsubscribe(); unsubscribe = null; }
  if (state.user) pinClear(state.user.id);
  pinHide();
  SNAP.clear();
  signingOut = true;
  try { await api.signOut(); } finally { signingOut = false; }
  Object.assign(state, { user: null, family: null, me: null, members: [], salMember: null });
  $("authPass").value = ""; setAuthMode("login"); setTab("overview"); show("viewAuth");
}
document.addEventListener("click", (e) => { if (e.target.closest("[data-action='logout']") && confirm("ออกจากระบบ?\nครั้งหน้าต้องเข้าสู่ระบบด้วยอีเมลและรหัสผ่านอีกครั้ง")) logout(); });

async function onboard(kind) {
  const name = $("obName").value.trim(); $("obErr").textContent = "";
  if (!name) { $("obErr").textContent = "ใส่ชื่อที่ให้คนในบ้านเห็นก่อน"; $("obName").focus(); return; }
  const btn = kind === "create" ? $("btnCreateFamily") : $("btnJoinFamily");
  try {
    btn.disabled = true;
    if (kind === "create") { const fam = $("obFamily").value.trim(); if (!fam) { $("obErr").textContent = "ตั้งชื่อบ้านก่อน"; return; } await api.createFamily(fam, name); }
    else { const code = $("obCode").value.trim(); if (code.length < 6) { $("obErr").textContent = "ใส่รหัสเชิญให้ครบ"; return; } await api.joinFamily(code, name); }
    await route();
  } catch (err) {
    $("obErr").textContent = friendlyError(err);
    if (String(err?.message || err).includes("already_in_family")) paintObHome(true);
  }
  finally { btn.disabled = false; }
}

// บัญชีนี้ยังผูกอยู่กับบ้านที่มองไม่เห็น: บอกชื่อบ้าน และให้กดออกจากบ้านได้จากหน้านี้
async function paintObHome(scroll) {
  const box = $("obHome");
  if (!box || !api.homeStatus) return;
  const st = await api.homeStatus();
  if (!st || !st.in_home) { box.classList.add("hidden"); return; }
  if (st.gate_ok === false) { await accessOk(); return; }   // ที่มองไม่เห็นเพราะยังไม่มีสิทธิ์สมุดบ้าน
  const owner = st.role === "owner";
  box.innerHTML = `<h2>บัญชีนี้ยังอยู่ในบ้าน "${esc(st.family_name)}"</h2>
    <p>ในบ้านนี้คุณชื่อ "${esc(st.display_name || "-")}"${owner ? " และเป็นเจ้าของบ้าน" : ""} แต่เปิดบ้านนี้ไม่ได้ ลองเปิดอีกครั้งก่อน ถ้ายังไม่ได้ ให้กดออกจากบ้านนี้ แล้วสร้างบ้านใหม่หรือเข้าร่วมบ้านด้วยรหัสเชิญ</p>
    <p class="muted">ออกจากบ้านแล้ว รายการที่เคยบันทึกยังอยู่กับบ้านเดิม ไม่ถูกลบ${owner ? (st.accounts > 1 ? " ตำแหน่งเจ้าของบ้านจะส่งต่อให้สมาชิกที่เข้าบ้านก่อนสุด" : " บ้านนี้จะไม่มีใครเปิดได้อีก ถ้าจะกลับเข้าไปต้องใช้รหัสเชิญเดิม") : ""}</p>
    <div class="stack">
      <button id="obHomeRetry" class="btn btn-soft btn-block" type="button">ลองเปิดบ้านนี้อีกครั้ง</button>
      <button id="obHomeLeave" class="btn btn-danger btn-block" type="button">ออกจากบ้าน "${esc(st.family_name)}"</button>
    </div>`;
  box.classList.remove("hidden");
  $("obHomeRetry").onclick = () => route();
  $("obHomeLeave").onclick = async () => {
    if (!confirm(`ออกจากบ้าน "${st.family_name}"?\nรายการที่เคยบันทึกยังอยู่กับบ้านเดิม แต่คุณจะเปิดบ้านนั้นไม่ได้อีก จนกว่าจะเข้าร่วมใหม่ด้วยรหัสเชิญ`)) return;
    const b = $("obHomeLeave"); b.disabled = true;
    try { await api.leaveHome(); toast("ออกจากบ้านแล้ว สร้างบ้านใหม่หรือเข้าร่วมบ้านได้เลย"); $("obErr").textContent = ""; box.classList.add("hidden"); }
    catch (e) { toast(friendlyError(e)); b.disabled = false; }
  };
  if (scroll) box.scrollIntoView({ behavior: "smooth", block: "center" });
}
$("btnCreateFamily").onclick = () => onboard("create");
$("btnJoinFamily").onclick = () => onboard("join");

/* =========================================================
   RENDER
   ========================================================= */
function applyFeatures() {
  const navOk = { list: feat("io"), salary: feat("salary"), personal: feat("personal") };
  document.querySelectorAll(".nav [data-tab]").forEach(b => b.classList.toggle("hidden", navOk[b.dataset.tab] === false));
  if (navOk[state.tab] === false) state.tab = "overview";
  $("secOt").classList.toggle("hidden", !feat("salary"));
  $("secMemberIncome").classList.toggle("hidden", !feat("salary"));
  $("secDebts").classList.toggle("hidden", !feat("loans") && !feat("advances") && !feat("savings"));
  document.querySelector('[data-io-view="save"]').classList.toggle("hidden", !feat("savings"));
  if (state.ioView === "save" && !feat("savings")) state.ioView = "flow";
  $("ioViews").classList.toggle("hidden", !feat("loans") && !feat("advances") && !feat("savings") && !feat("business") && !feat("liabilities"));
  document.querySelector('[data-io-view="debt"]').classList.toggle("hidden", !feat("liabilities"));
  if (state.ioView === "debt" && !feat("liabilities")) state.ioView = "flow";
  $("secNetWorth").classList.toggle("hidden", !feat("liabilities"));
  document.querySelector('[data-io-view="biz"]').classList.toggle("hidden", !feat("business"));
  if (state.ioView === "biz" && !feat("business")) state.ioView = "flow";
  $("secHeat").classList.toggle("hidden", !feat("heatmap"));
  $("secCatBud").classList.toggle("hidden", !feat("cat_budgets"));
  $("setRecurring").classList.toggle("hidden", !feat("recurring"));
  document.querySelector('[data-io-view="loan"]').classList.toggle("hidden", !feat("loans"));
  document.querySelector('[data-io-view="adv"]').classList.toggle("hidden", !feat("advances") || solo());
  if ((state.ioView === "loan" && !feat("loans")) || (state.ioView === "adv" && (!feat("advances") || solo()))) state.ioView = "flow";
  $("secWhoSpent").classList.toggle("hidden", solo());
  const soloShared = solo() ? (state.data.txs || []).filter(t => t.scope === "shared" && t.category !== SAVE_CAT && !isBillCat(t.category)).length : 0;
  $("soloMoveRow").classList.toggle("hidden", !soloShared || !can("tx_all") && !isOwner());
  $("soloMoveCnt").textContent = soloShared ? `มี ${soloShared} รายการ` : "";
  document.querySelector('#formTx [data-type="loan"]').classList.toggle("hidden", !feat("loans") || !can("loans"));
  document.querySelector('#formTx [data-type="advance"]').classList.toggle("hidden", !feat("advances") || !can("loans") || solo());
  $("shiftRow").classList.toggle("hidden", !feat("shift"));
  $("psShift").closest(".field").classList.toggle("hidden", !feat("shift"));
}
function renderAll() {
  if (!state.family) return;
  applyFeatures();
  applyKidMode();
  applyOvOrder();
  [["overview", "tabOverview"], ["list", "tabList"], ["salary", "tabSalary"], ["personal", "tabPersonal"], ["settings", "tabSettings"]].forEach(([k, id]) => $(id).classList.toggle("hidden", k !== state.tab));
  document.querySelectorAll(".nav [data-tab]").forEach(b => b.dataset.tab === state.tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  $("txtFamily").textContent = state.family.name;
  $("txtMe").textContent = `${state.me.display_name}${isOwner() ? " · เจ้าของบ้าน" : ""}`;
  paintAvatar($("famAvatar"), state.family.avatar_url, initial(state.family.name.replace(/^บ้าน\s*/, "") || "บ้าน"), "linear-gradient(150deg,var(--hero-1),var(--hero-2))");
  $("txtPeriod").textContent = periodLabel();
  const noNav = effPeriod() === "all";
  $("btnPrev").disabled = noNav; $("btnNext").disabled = noNav; $("inJump").disabled = noNav;
  $("inJump").value = ymd(state.anchor);
  document.querySelector(".month").classList.toggle("hidden", state.tab === "settings");
  $("periodBar").classList.toggle("hidden", state.tab !== "overview");
  document.querySelectorAll("[data-io-period]").forEach(b => b.setAttribute("aria-pressed", b.dataset.ioPeriod === state.ioPeriod));
  document.querySelectorAll("[data-period]").forEach(b => b.setAttribute("aria-pressed", b.dataset.period === state.period));
  document.querySelectorAll("[data-io-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.ioView === state.ioView));
  // วาดเฉพาะแท็บที่เปิดอยู่ ให้แอปเร็วขึ้น
  if (state.tab === "overview") renderDashboard(computeSummary());
  else if (state.tab === "list") renderIO();
  else if (state.tab === "salary") renderSalary();
  else if (state.tab === "personal") renderPersonal();
  else if (state.tab === "settings") { renderHome(); renderRecurringList(); renderInstall(); openSettings(true); }
}

function renderDashboard(S) {
  const P = state.period, a = state.anchor;
  $("dashLabel").textContent = P === "month" ? `คงเหลือ ${monthLabel(a)}` : P === "year" ? `คงเหลือทั้งปี ${a.getFullYear() + 543}` : "คงเหลือทั้งหมด";
  $("dashBalance").textContent = signed(Math.round(S.balance));
  $("dashDonut").innerHTML = donutSVG(S.income, S.expense, { onHero: true, label: P === "month" ? "คงเหลือเดือนนี้" : P === "year" ? "คงเหลือทั้งปี" : "คงเหลือทั้งหมด" });
  $("dashIncome").textContent = bahtR(S.income);
  $("dashExpense").textContent = bahtR(S.expense);
  // เทียบกับช่วงก่อนหน้า
  let prev = null, prevName = "";
  if (P === "month") { prev = monthFlow(addMonths(monthStart(a), -1)); prevName = "เดือนก่อน"; }
  else if (P === "year") { prev = yearFlow(a.getFullYear() - 1); prevName = "ปีที่แล้ว"; }
  if (prev && (prev.income || prev.expense)) {
    const d = S.balance - prev.balance, pct = prev.balance ? Math.round(d / Math.abs(prev.balance) * 100) : null;
    $("dashGrowth").innerHTML = `<span class="${d >= 0 ? "up" : "down"}">${d >= 0 ? "▲" : "▼"} ${bahtR(Math.abs(d))}${pct !== null ? ` (${d >= 0 ? "+" : "−"}${Math.abs(pct)}%)` : ""}</span><span style="opacity:.8;font-weight:500">เทียบ${prevName} (${signed(Math.round(prev.balance))})</span>`;
  } else $("dashGrowth").innerHTML = `<span style="opacity:.8;font-weight:500">${P === "all" ? `ตั้งแต่ ${monthLabel(S.start)}` : `ยังไม่มีข้อมูล${prevName}ให้เทียบ`}</span>`;

  $("kOther").textContent = bahtR(S.income);
  $("kShared").textContent = bahtR(S.shared);
  $("kSharedSub").textContent = "จากปุ่ม +";
  $("kPersonal").textContent = bahtR(solo() ? S.personal + S.shared : S.personal);
  // อยู่คนเดียว: รวม "ใช้ร่วมกัน" กับ "ใช้ส่วนตัว" เป็น "ใช้จ่าย"
  $("kShared").closest(".kpi").classList.toggle("hidden", solo());
  $("kPersonal").previousElementSibling.textContent = solo() ? "ใช้จ่าย" : "ใช้ส่วนตัว";
  $("kPersonal").nextElementSibling.textContent = solo() ? "จากปุ่ม + ทั้งหมด" : "ทุกคนรวมกัน";

  renderCompare();
  renderCarry();
  renderBillPays();
  renderKidsOverview();
  renderOt(S);
  renderMemberAll(S);
  renderNetWorth();
  renderMemberIncome(S);
  renderCategories(S);
  renderWhoSpent();
  renderDebtSummary();
  renderPersonalByMember(S);
  renderBudgetAlerts();
  state.lastSummary = S;
  if ($("sheetAll") && !$("sheetAll").classList.contains("hidden")) renderAllSheet();
  const recent = [...S.txs].sort(newest("tx_date")).slice(0, 5);
  $("recentList").innerHTML = ledgerHTML(recent, false) || `<div class="empty">ยังไม่มีรายการในช่วงนี้<br>กดปุ่ม + เพื่อบันทึก</div>`;
}
// กราฟเทียบรายรับ–รายจ่าย และเงินเหลือที่โตขึ้น/ลดลง
function compareBuckets() {
  const P = state.period, a = state.anchor, t0 = today0(), out = [], de = dataBounds().end, lastM = monthStart(de > t0 ? de : t0);
  if (P === "month") { for (let i = 11; i >= 0; i--) { const M = addMonths(monthStart(a), -i); out.push({ label: monthShort(M), name: monthLabel(M), f: monthFlow(M), cur: i === 0 }); } }
  else if (P === "year") { for (let m = 0; m < 12; m++) { const M = new Date(a.getFullYear(), m, 1); if (M > lastM && a.getFullYear() >= t0.getFullYear()) break; out.push({ label: monthShort(M), name: monthLabel(M), f: monthFlow(M), cur: false }); } }
  else { const b = dataBounds(); for (let y = b.start.getFullYear(); y <= t0.getFullYear(); y++) out.push({ label: String(y + 543), name: `ปี ${y + 543}`, f: yearFlow(y), cur: y === t0.getFullYear() }); }
  return out;
}
function renderCompare() {
  const P = state.period, B = compareBuckets(), hi = B.findIndex(b => b.cur);
  $("cmpTitle").textContent = P === "all" ? "รายรับ–รายจ่าย แต่ละปี" : "รายรับ–รายจ่าย แต่ละเดือน";
  $("cmpSub").textContent = P === "month" ? "12 เดือนล่าสุด" : P === "year" ? `ปี ${state.anchor.getFullYear() + 543}` : "ทุกปี";
  barChart($("chartCmp"), $("tipCmp"), {
    labels: B.map(b => b.label), stacked: false, hi: hi >= 0 ? hi : null, initialTip: B.length - 1 - (P === "month" ? 0 : 0),
    series: [{ color: "var(--income)", values: B.map(b => b.f.income) }, { color: "var(--expense)", values: B.map(b => b.f.expense) }],
    tip: (i) => { const b = B[i]; return `<b>${esc(b.name)}</b><span>รับ <b class="num">${bahtR(b.f.income)}</b></span><span>จ่าย <b class="num">${bahtR(b.f.expense)}</b></span><span style="color:${b.f.balance >= 0 ? "var(--income)" : "var(--expense)"}">${b.f.balance >= 0 ? "เหลือ" : "ติดลบ"} ${bahtR(Math.abs(b.f.balance))}</span>`; }
  });
  // เงินเหลือแต่ละช่วง + เทียบช่วงก่อน
  $("growTitle").textContent = P === "all" ? "เงินเหลือแต่ละปี โตขึ้นหรือลดลง" : "เงินเหลือแต่ละเดือน โตขึ้นหรือลดลง";
  const last = B[B.length - 1], before = B[B.length - 2];
  let curB = last, prevB = before, curName = "", prevName = "";
  if (P === "month") { curB = B[B.length - 1]; prevB = B[B.length - 2]; curName = monthLabel(state.anchor); prevName = "เดือนก่อน"; }
  else if (P === "year") { const y = state.anchor.getFullYear(); curB = { f: yearFlow(y) }; prevB = { f: yearFlow(y - 1) }; curName = `ปี ${y + 543}`; prevName = `ปี ${y + 542}`; }
  else { curName = last?.name || ""; prevName = before?.name || "ปีก่อน"; }
  if (curB && prevB) {
    const d = curB.f.balance - prevB.f.balance;
    $("growCmp").innerHTML = `<div><span>${esc(curName)}</span><b class="num">${signed(Math.round(curB.f.balance))}</b></div><div><span>${esc(prevName)}</span><b class="num">${signed(Math.round(prevB.f.balance))}</b></div>
      <div><span>${d >= 0 ? "โตขึ้น" : "ลดลง"}</span><b class="num" style="color:${d >= 0 ? "var(--income)" : "var(--expense)"}">${d >= 0 ? "▲" : "▼"} ${bahtR(Math.abs(d))}</b></div>`;
  } else $("growCmp").innerHTML = "";
  $("growSub").textContent = "แท่งเขียว = เหลือ · แดง = ติดลบ";
  divChart($("chartGrow"), $("tipGrow"), {
    labels: B.map(b => b.label), values: B.map(b => Math.round(b.f.balance)), hi: hi >= 0 ? hi : null,
    tip: (i) => { const b = B[i], p = B[i - 1]; const d = p ? b.f.balance - p.f.balance : null;
      return `<b>${esc(b.name)}</b><span>${b.f.balance >= 0 ? "เหลือ" : "ติดลบ"} <b class="num">${bahtR(Math.abs(b.f.balance))}</b></span>${d !== null ? `<span style="color:${d >= 0 ? "var(--income)" : "var(--expense)"}">${d >= 0 ? "▲ โตขึ้น" : "▼ ลดลง"} ${bahtR(Math.abs(d))} จากช่วงก่อน</span>` : ""}`; }
  });
}
const catBudFor = (mStr) => IDX.catbud.find(b => String(b.effective_month).slice(0, 10) <= mStr) || null;
function catBudStatus(M) {
  const b = catBudFor(ymd(M)); if (!b) return { b: null, rows: [] };
  const s0 = ymd(M), e0 = ymd(new Date(M.getFullYear(), M.getMonth() + 1, 0)), spent = {};
  state.data.txs.filter(t => t.type === "expense" && countable(t) && t.tx_date >= s0 && t.tx_date <= e0).forEach(t => spent[t.category] = (spent[t.category] || 0) + +t.amount);
  const rows = (b.items || []).filter(x => +x.amount > 0).map(x => ({ cat: x.category, budget: +x.amount, spent: spent[x.category] || 0 })).map(r => ({ ...r, pct: r.spent / r.budget }));
  return { b, rows: rows.sort((x, y) => y.pct - x.pct) };
}
function renderBudgetAlerts() {
  const box = $("budAlerts");
  if (!feat("cat_budgets") || state.period !== "month") { box.innerHTML = ""; return; }
  const { rows } = catBudStatus(monthStart(state.anchor));
  box.innerHTML = rows.filter(r => r.pct >= 0.8).slice(0, 3).map(r => `<div class="alert ${r.pct >= 1 ? "over" : "warn"}" role="button" tabindex="0" data-goto="list">
    <span>${catIcon("expense", r.cat)} <b>${esc(r.cat)}</b> ${r.pct >= 1 ? "ใช้เกินงบแล้ว" : "ใกล้ครบงบ"}</span><b class="num">${Math.round(r.pct * 100)}% · ${bahtR(r.spent)}/${bahtR(r.budget)}</b></div>`).join("");
}
function renderCatBudgets() {
  const M = monthStart(state.anchor), { b, rows } = catBudStatus(M);
  const from = b && String(b.effective_month).slice(0, 10) !== ymd(M) ? parseYmd(b.effective_month) : null;
  $("btnCatBud").classList.toggle("hidden", !can("bills"));
  $("catBudInfo").textContent = `${monthLabel(M)}${from ? ` · ใช้งบจาก ${monthLabel(from)}` : b ? " · ตั้งงบเดือนนี้" : ""}`;
  $("catBudList").innerHTML = rows.length ? rows.map(r => { const c = r.pct >= 1 ? "var(--expense)" : r.pct >= .8 ? "var(--shift)" : "var(--income)";
    return `<div class="budrow"><div class="wf-top"><b>${catIcon("expense", r.cat)} ${esc(r.cat)}</b><span class="num"><b style="color:${c}">${bahtR(r.spent)}</b> / ${bahtR(r.budget)}</span></div>
      <div class="track"><i style="width:${Math.min(100, r.pct * 100).toFixed(1)}%;background:${c}"></i></div>
      <div class="wf-sub"><span>${Math.round(r.pct * 100)}%</span><span class="num">${r.spent <= r.budget ? `เหลือ ${bahtR(r.budget - r.spent)}` : `เกิน ${bahtR(r.spent - r.budget)}`}</span></div></div>`; }).join("")
    : `<div class="empty">ยังไม่ได้ตั้งงบรายหมวด${can("bills") ? `<br><button class="btn btn-soft btn-sm" type="button" onclick="openCatBud()" style="margin-top:10px">ตั้งงบรายหมวด</button>` : ""}</div>`;
}
function openCatBud() {
  const M = monthStart(state.anchor), b = catBudFor(ymd(M)), cur = {}; (b?.items || []).forEach(x => cur[x.category] = x.amount);
  $("cbTitle").textContent = `งบรายหมวด · ${monthLabel(M)}`;
  $("cbHint").textContent = `ใช้ตั้งแต่ ${monthLabel(M)} เป็นต้นไป เดือนที่ไม่ได้ตั้งจะใช้ของเดือนก่อน · เว้นว่าง = ไม่ตั้งงบหมวดนั้น · ระบบเตือนเมื่อใช้ถึง 80%`;
  $("cbList").innerHTML = CATEGORIES.expense.map(([c, e]) => `<div class="perm-row" style="padding:8px 0"><b>${e} ${esc(c)}</b>
    <input class="input num" style="max-width:130px" type="number" inputmode="decimal" min="0" step="1" data-cb="${esc(c)}" value="${cur[c] || ""}" placeholder="—" aria-label="งบ ${esc(c)}"></div>`).join("");
  cbTotal(); $("cbErr").textContent = ""; openSheet("sheetCatBud");
}
const cbTotal = () => $("cbTotal").textContent = bahtR([...document.querySelectorAll("[data-cb]")].reduce((a, i) => a + (+i.value || 0), 0));
$("cbList").addEventListener("input", cbTotal);
$("btnCatBud").onclick = openCatBud;
$("formCatBud").onsubmit = async (e) => {
  e.preventDefault();
  const items = [...document.querySelectorAll("[data-cb]")].filter(i => +i.value > 0).map(i => ({ category: i.dataset.cb, amount: round2(i.value) }));
  const btn = $("cbSave"); btn.disabled = true;
  try { await api.saveCatBudget({ family_id: state.family.id, effective_month: ymd(monthStart(state.anchor)), items }); closeSheet("sheetCatBud"); toast("บันทึกงบรายหมวดแล้ว"); await reload(); }
  catch (err) { $("cbErr").textContent = friendlyError(err); } finally { btn.disabled = false; }
};
function renderPersonalByMember(S) {
  const B = compareBuckets(), hi = B.findIndex(b => b.cur);
  // ยอดใช้ส่วนตัวต่อคนต่อช่วง (จากรายจ่าย "ส่วนตัว" ที่บันทึกด้วยปุ่ม +)
  const val = (b, mid) => {
    let s0, e0;
    if (state.period === "all") { const y = +b.label - 543; s0 = `${y}-01-01`; e0 = `${y}-12-31`; }
    else { const M = b.f.start; s0 = ymd(M); e0 = ymd(new Date(M.getFullYear(), M.getMonth() + 1, 0)); }
    return memo(`pm|${mid}|${s0}|${e0}`, () => state.data.txs.filter(t => t.type === "expense" && t.scope === "personal" && t.member_id === mid && countable(t) && t.tx_date >= s0 && t.tx_date <= e0).reduce((a, t) => a + +t.amount, 0));
  };
  const series = adults().map(m => ({ name: m.display_name, color: avColor(memberIdx(m.id)), values: B.map(b => val(b, m.id)) }));
  const perNow = {}; S.txs.filter(t => t.type === "expense" && t.scope === "personal").forEach(t => perNow[t.member_id] = (perNow[t.member_id] || 0) + +t.amount);
  $("pmLegend").innerHTML = adults().map(m => `<span><i style="background:${avColor(memberIdx(m.id))}"></i>${esc(m.display_name)} <b class="num">${bahtR(perNow[m.id] || 0)}</b></span>`).join("");
  $("pmSub").textContent = state.period === "all" ? "รายปี" : "รายเดือน · ตัวเลขคือช่วงที่เลือก";
  barChart($("chartPM"), $("tipPM"), { labels: B.map(b => b.label), series, stacked: false, hi: hi >= 0 ? hi : null, initialTip: hi >= 0 ? hi : B.length - 1, emptyText: "ยังไม่มีรายจ่ายส่วนตัว",
    tip: (i) => `<b>${esc(B[i].name)}</b>` + series.map(x => `<span><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${x.color}"></i> ${esc(x.name)} <b class="num">${bahtR(x.values[i])}</b></span>`).join("") });
}
function bucketsOt(S) {
  const out = [];
  if (state.period === "month") eachDay(S.start, S.end, d => out.push({ kind: "day", d, label: String(d.getDate()) }));
  else eachMonth(S.start, S.calcEnd, M => out.push({ kind: "month", d: M, label: state.period === "year" ? monthShort(M) : monthShort(M) + String(M.getFullYear() + 543).slice(2) }));
  return out;
}
function renderOt(S) {
  const B = bucketsOt(S);
  const fmtH = (h) => h.toLocaleString("th-TH", { maximumFractionDigits: 1 });
  const legend = (hours) => { $("otLegend").innerHTML = adults().map((m, i) => `<span><i style="background:${avColor(memberIdx(m.id))}"></i>${esc(m.display_name)} <b class="num">${fmtH(hours[i])} ชม.</b></span>`).join("");
    $("otSub").textContent = `รวม ${fmtH(hours.reduce((a, b) => a + b, 0))} ชม. ในช่วงนี้`; };
  if (!B.length) { // มุมมองวัน
    legend(adults().map(m => { const r = dayRec(m.id, S.start); return r ? dayOtHours(r) : 0; }));
    const rows = adults().map(m => { const r = dayRec(m.id, S.start), e = dailyEarn(m.id, S.start);
      return `<div class="hbar"><div class="top"><b>${avatarHTML(m)}${esc(m.display_name)}</b><span class="num">${r ? dayOtHours(r) : 0} ชม. · ${bahtR(e.ot)}</span></div>
      <div class="sub">${r ? statusOf(r.status)[1] + (r.has_shift ? " · มีค่ากะ" : "") : "ยังไม่ได้บันทึกวันนี้"}</div></div>`; }).join("");
    $("chartOt").innerHTML = `<div class="hbars">${rows}</div>`; $("tipOt").innerHTML = ""; return;
  }
  const series = adults().map(m => ({ name: m.display_name, color: avColor(memberIdx(m.id)), values: B.map(b => {
    if (b.kind === "day") { const r = dayRec(m.id, b.d); return r ? dayOtHours(r) : 0; }
    let h = 0; eachDay(b.d, new Date(b.d.getFullYear(), b.d.getMonth() + 1, 0), d => { const r = dayRec(m.id, d); if (r) h += dayOtHours(r); }); return h;
  }) }));
  legend(series.map(s => s.values.reduce((a, b) => a + b, 0)));
  barChart($("chartOt"), $("tipOt"), {
    labels: B.map(b => b.label), series, stacked: true, fmt: (v) => shortNum(v) + "ช", emptyText: "ยังไม่มี OT ในช่วงนี้",
    tip: (i) => { const b = B[i]; const name = b.kind === "day" ? dayLabel(ymd(b.d)) : monthLabel(b.d);
      return `<b>${esc(name)}</b>` + series.map(s => `<span><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${s.color}"></i> ${esc(s.name)} <b class="num">${s.values[i]} ชม.</b></span>`).join(""); }
  });
}
// รายได้ทั้งหมด/รายจ่ายทั้งหมดของแต่ละคน: รวมเงินเดือน (ก่อนหัก) และรายการหักจากเงินเดือน
function memberMoney(mid, S) {
  const r = { gross: 0, deduct: 0, recIn: 0, recOut: 0, hasPay: false, actual: false };
  if (feat("salary")) eachMonth(S.start, S.calcEnd || S.end, M => {
    const p = payFor(mid, M); if (!p) return;
    r.hasPay = true;
    const gross = p.base + p.otTotal + p.shiftPay + p.incSum + p.dailyIncSum;
    r.gross += gross; r.deduct += p.actual !== null ? gross - p.actual : p.dedSum + p.unpaidDeduct;
    if (p.actual !== null) r.actual = true;
  });
  S.txs.filter(t => t.member_id === mid && t.scope !== "shared").forEach(t => {
    if (t.type === "income") { if (!(r.hasPay && SALARY_CATS.has(t.category))) r.recIn += +t.amount; }
    else r.recOut += +t.amount;
  });
  return { ...r, inc: r.gross + r.recIn, out: r.deduct + r.recOut };
}
function renderMemberIncome(S) {
  // เฉพาะในสลิปเงินเดือน: เงินเดือนก่อนหัก เทียบ รายการหัก
  const rows = adults().map(m => ({ m, x: memberMoney(m.id, S) })).filter(r => r.x.hasPay);
  if (!rows.length) { $("memberIncome").innerHTML = `<div class="empty">ยังไม่ได้ตั้งค่าเงินเดือน</div>`; return; }
  const max = Math.max(1, ...rows.map(r => Math.max(r.x.gross, r.x.deduct)));
  const bar = (v, c) => `<div class="track"><i style="width:${(v / max * 100).toFixed(2)}%;background:${c}"></i></div>`;
  $("memberIncome").innerHTML = rows.map(({ m, x }) => { const net = x.gross - x.deduct;
    return `<div class="hbar"><div class="top"><b>${avatarHTML(m)}${esc(m.display_name)}</b><span class="num" style="font-weight:800;color:${net >= 0 ? "var(--income)" : "var(--expense)"}">สุทธิ ${signed(Math.round(net))}</span></div>
      <div class="wf-sub" style="margin:0 0 3px"><span>เงินเดือนก่อนหัก</span><b class="num" style="color:var(--income)">${bahtR(x.gross)}</b></div>${bar(x.gross, "var(--income)")}
      <div class="wf-sub" style="margin:8px 0 3px"><span>หักในสลิป${x.actual ? " (ตามสลิปจริง)" : ""}</span><b class="num" style="color:#E0620F">${bahtR(x.deduct)}</b></div>${bar(x.deduct, "#E0620F")}
      <div class="sub num">หัก ${x.gross ? Math.round(x.deduct / x.gross * 100) : 0}% ของเงินเดือน</div></div>`; }).join("");
}
// รายรับ–รายจ่ายรวมของแต่ละคน (รวมลูก) · ไม่นับรายจ่ายใช้ร่วมกัน
// รับ = เงินเดือนก่อนหัก + รายรับส่วนตัวจากปุ่ม + (ลูก) เงินไปโรงเรียนที่ให้ไป
// จ่าย = หักในสลิป + รายจ่ายส่วนตัวจากปุ่ม + รายจ่ายหลักที่เป็นของคนนั้น (นับเข้ารอบเดือนของมัน) + (ลูก) ใช้ไปวันไปโรงเรียน + ใช้เงินเก็บ
function memberAllData(S) {
  // แต่ละส่วนเก็บ "ที่มา" ไว้ด้วย (ชื่อรายการหัก / ชื่อบิล / หมวดรายจ่าย) เพื่ออธิบายในการ์ด
  const r = { start: S.start, end: S.end }, s0 = ymd(r.start), e0 = ymd(r.end);
  const sp = whoSpentMap(r).W;
  return state.members.map(m => {
    const kid = isChild(m), x = { m, kid, inc: 0, out: 0, parts: [] };
    const addI = (grp, v, items) => { if (v > 0.004) { x.inc += v; x.parts.push({ io: "in", grp, v, items: items || null }); } };
    const addO = (grp, v, items) => { if (v > 0.004) { x.out += v; x.parts.push({ io: "out", grp, v, items: items || null }); } };
    const incTx = {};
    S.txs.filter(t => t.member_id === m.id && t.scope !== "shared" && t.type === "income" && !isCarryCat(t.category)).forEach(t => { incTx[t.category] = (incTx[t.category] || 0) + (+t.amount || 0); });
    if (!kid) {
      const mm = memberMoney(m.id, S), gi = {}, di = {};
      if (feat("salary")) eachMonth(S.start, S.calcEnd || S.end, M => {
        const p = payFor(m.id, M); if (!p) return;
        const ml = monthShort(M), gross = p.base + p.otTotal + p.shiftPay + p.incSum + p.dailyIncSum;
        const g = (k, v) => { if (v > 0.004) gi[k] = (gi[k] || 0) + v; }, d = (k, v) => { if (v > 0.004) di[k] = (di[k] || 0) + v; };
        g(p.daily ? "ค่าแรง" : "เงินเดือน", p.base); g("OT", p.otTotal); g("ค่ากะ", p.shiftPay);
        (p.incomes || []).forEach(it => g(it.name || "รายได้ประจำ", +it.amount)); g("รายได้รายวัน", p.dailyIncSum);
        if (p.actual !== null) d(`หักตามสลิปจริง (${ml})`, gross - p.actual);
        else { (p.deductions || []).forEach(it => d(it.name || "รายการหัก", +it.amount)); d(`หักวันขาด/ไม่รับเงิน`, p.unpaidDeduct); }
      });
      addI("💼 เงินเดือนก่อนหัก (ในสลิป)", mm.gross, gi);
      if (!mm.hasPay) addI("รายรับส่วนตัว (จากปุ่ม +)", Object.values(incTx).reduce((a, v) => a + v, 0), incTx);
      else addI("รายรับอื่น (จากปุ่ม +)", mm.recIn, Object.fromEntries(Object.entries(incTx).filter(([c]) => !SALARY_CATS.has(c))));
      addO("🧾 หักในสลิปเงินเดือน", mm.deduct, di);
    } else {
      addI("รายรับของลูก (จากปุ่ม +)", Object.values(incTx).reduce((a, v) => a + v, 0), incTx);
      const days = kidDays(m.id, s0, e0), buys = kidBuys(m.id, s0, e0), bi = {};
      addO("🎒 ใช้วันไปโรงเรียน", days.reduce((a, k) => a + (+k.spent || 0), 0), { [`${days.filter(k => +k.spent > 0).length} วัน`]: days.reduce((a, k) => a + (+k.spent || 0), 0) });
      buys.forEach(b => { const k = b.note || "ซื้อของ"; bi[k] = (bi[k] || 0) + (+b.amount || 0); });
      addO("🧸 ใช้เงินเก็บของน้อง", buys.reduce((a, k) => a + (+k.amount || 0), 0), bi);
    }
    const w = sp[m.id];
    if (w) {
      const own = {}, bills = {};
      Object.entries(w.items || {}).forEach(([k, v]) => { if (k.startsWith("📌 ")) bills[k.slice(2).trim()] = v; else own[k] = v; });
      addO("🛒 ใช้ส่วนตัว (จากปุ่ม +)", w.v - w.bill, own);
      addO("📌 รายจ่ายหลักที่เป็นของตัวเอง", w.bill, bills);
    }
    return x;
  }).filter(x => !x.kid || x.inc || x.out);
}
function renderMemberAll(S) {
  if (!$("chartMA")) return;
  const D = memberAllData(S);
  $("maSub").textContent = "ไม่นับรายจ่ายใช้ร่วมกัน";
  barChart($("chartMA"), $("tipMA"), { labels: D.map(x => x.m.display_name.slice(0, 8)), stacked: false, initialTip: 0,
    series: [{ color: "var(--income)", values: D.map(x => round2(x.inc)) }, { color: "var(--expense)", values: D.map(x => round2(x.out)) }],
    emptyText: "ยังไม่มีรายรับรายจ่ายในช่วงนี้",
    tip: (i) => { const x = D[i], net = x.inc - x.out;
      return `<b>${esc(x.m.display_name)}${x.kid ? " (ลูก)" : ""}</b><span>รับ <b class="num">${bahtR(x.inc)}</b> · จ่าย <b class="num">${bahtR(x.out)}</b></span>
        <span style="color:${net >= 0 ? "var(--income)" : "var(--expense)"}">${net >= 0 ? "เหลือ" : "ใช้เกิน"} ${bahtR(Math.abs(net))}</span>`; } });
  const max = Math.max(1, ...D.map(x => Math.max(x.inc, x.out)));
  const src = (parts) => parts.length ? parts.map(p => {
    const it = Object.entries(p.items || {}).filter(([, v]) => v > 0.004).sort((a, b) => b[1] - a[1]);
    return `<div class="ma-grp"><div class="ma-gh"><span>${esc(p.grp)}</span><b class="num">${bahtR(p.v)}</b></div>${it.length ? `<div class="ma-items">${it.map(([k, v]) => `<span>${esc(k)} <b class="num">${bahtR(v)}</b></span>`).join("")}</div>` : ""}</div>`;
  }).join("") : `<div class="muted" style="font-size:13px">ไม่มี</div>`;
  $("maList").innerHTML = D.map(x => { const net = x.inc - x.out;
    const ins = x.parts.filter(p => p.io === "in"), outs = x.parts.filter(p => p.io === "out");
    return `<div class="hbar"><div class="top"><b>${avatarHTML(x.m)}${esc(x.m.display_name)}${x.kid ? ' <small class="muted">(ลูก)</small>' : ""}</b>${x.kid && !x.inc ? `<span class="num" style="font-weight:800;color:var(--expense)">ใช้ไป ${bahtR(x.out)}</span>` : `<span class="num" style="font-weight:800;color:${net >= 0 ? "var(--income)" : "var(--expense)"}">${net >= 0 ? "เหลือ" : "ใช้เกิน"} ${bahtR(Math.abs(net))}</span>`}</div>
      <div class="wf-sub" style="margin:0 0 3px"><span>รายรับรวม</span><b class="num" style="color:var(--income)">${bahtR(x.inc)}</b></div>
      <div class="track"><i style="width:${(x.inc / max * 100).toFixed(2)}%;background:var(--income)"></i></div>
      <div class="wf-sub" style="margin:8px 0 3px"><span>รายจ่ายรวม</span><b class="num" style="color:var(--expense)">${bahtR(x.out)}</b></div>
      <div class="track"><i style="width:${(x.out / max * 100).toFixed(2)}%;background:var(--expense)"></i></div>
      <details class="ma-src"><summary>ดูที่มา: รับจากไหน · จ่าย/หักไปกับอะไร</summary>
        <div class="ma-h in">รายรับ</div>${src(ins)}
        <div class="ma-h out">รายจ่าย</div>${src(outs)}</details></div>`; }).join("")
    + `<p class="muted" style="font-size:12.5px;margin:8px 0 0">ลูก: เงินไปโรงเรียนไม่นับเป็นรายรับ (เป็นเงินของบ้านที่ให้ลูก) · รายจ่ายหลักนับเข้ารอบเดือนของมัน</p>`;
}
let catS = null;   // ชุดข้อมูลล่าสุดของการ์ด "จ่ายไปกับอะไร" (ใช้ในหน้าดูทั้งหมด)
const catColor = (c, i) => c === "รายจ่ายหลัก" ? "var(--bill)" : CAT_COLORS[i % CAT_COLORS.length];
const catEntries = (S) => Object.entries(S.cats).sort((a, b) => b[1] - a[1]);
function renderCategories(S) {
  catS = S;
  const entries = catEntries(S);
  if (!entries.length) { $("catBox").innerHTML = `<div class="empty">ยังไม่มีรายจ่ายในช่วงนี้</div>`; $("txtTopCat").textContent = ""; return; }
  const sum = entries.reduce((a, e) => a + e[1], 0); let acc = 0;
  const stops = entries.map(([c, v], i) => { const s = acc; acc += v / sum * 100; return `${catColor(c, i)} ${s.toFixed(2)}% ${acc.toFixed(2)}%`; }).join(",");
  $("txtTopCat").textContent = `มากสุด: ${entries[0][0]}`;
  const row = ([c, v], i) => `<div><i style="background:${catColor(c, i)}"></i><span>${c === "รายจ่ายหลัก" ? "📌" : catIcon("expense", c)} ${esc(c)}</span><b class="num">${bahtR(v)}<small>${(v / sum * 100).toFixed(v / sum < .1 ? 1 : 0)}%</small></b></div>`;
  $("catBox").innerHTML = `<div class="donut-wrap" role="button" tabindex="0" data-cat-all style="cursor:pointer">
    <div class="donut" style="background:conic-gradient(${stops})" role="img" aria-label="สัดส่วนรายจ่ายตามหมวด"><div class="donut-center"><div>รวม<b class="num">${bahtR(sum)}</b></div></div></div>
    <div class="legend legend-amt">${entries.slice(0, 6).map(row).join("")}</div></div>
    <button type="button" class="cat-all-btn" data-cat-all>ดูทุกหมวด${entries.length > 6 ? ` (อีก ${entries.length - 6})` : ""} · รายการในแต่ละหมวด ›</button>`;
}
// หน้าดูทั้งหมด: ทุกหมวด จำนวนเงิน % จำนวนรายการ แตะหมวดเพื่อดูรายการ
let catOpen = null;
function renderCatSheet() {
  const S = catS; if (!S) return;
  const entries = catEntries(S), sum = entries.reduce((a, e) => a + e[1], 0);
  $("catSheetPeriod").textContent = periodLabel();
  if (!entries.length) { $("catSheetBody").innerHTML = `<div class="empty">ยังไม่มีรายจ่ายในช่วงนี้</div>`; return; }
  let acc = 0; const stops = entries.map(([c, v], i) => { const s = acc; acc += v / sum * 100; return `${catColor(c, i)} ${s.toFixed(2)}% ${acc.toFixed(2)}%`; }).join(",");
  const txOf = (c) => S.txs.filter(t => t.type === "expense" && t.category === c).sort((a, b) => b.tx_date.localeCompare(a.tx_date));
  $("catSheetBody").innerHTML = `<div class="cat-hero"><div class="donut donut-lg" style="background:conic-gradient(${stops})"><div class="donut-center"><div>รวม<b class="num">${bahtR(sum)}</b><small>${entries.length} หมวด</small></div></div></div></div>
    <div class="cat-list">${entries.map(([c, v], i) => { const list = txOf(c), pc = v / sum * 100, on = catOpen === c;
      return `<div class="cat-row${on ? " on" : ""}"><button type="button" class="cat-row-h" data-cat-open="${esc(c)}" aria-expanded="${on}">
          <span class="cat-rank num">${i + 1}</span><span class="cat-ic" style="background:color-mix(in srgb,${catColor(c, i)} 22%,transparent)">${c === "รายจ่ายหลัก" ? "📌" : catIcon("expense", c)}</span>
          <span class="cat-name"><b>${esc(c)}</b><small>${list.length} รายการ · เฉลี่ย ${bahtR(list.length ? v / list.length : 0)}</small></span>
          <span class="cat-amt"><b class="num">${bahtR(v)}</b><small class="num">${pc.toFixed(pc < 10 ? 1 : 0)}%</small></span></button>
        <div class="track"><i style="width:${pc.toFixed(2)}%;background:${catColor(c, i)}"></i></div>
        ${on ? `<div class="cat-tx">${ledgerHTML(list) || `<div class="muted">ไม่มีรายการ</div>`}</div>` : ""}</div>`; }).join("")}</div>`;
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-cat-all]")) { catOpen = null; renderCatSheet(); openSheet("sheetCats"); $("catSheetBody").scrollTop = 0; return; }
  const o = e.target.closest("[data-cat-open]"); if (o) { catOpen = catOpen === o.dataset.catOpen ? null : o.dataset.catOpen; renderCatSheet(); }
});

function ledgerHTML(list, groupByDay = true) {
  if (!list.length) return "";
  let html = "", lastDay = "";
  list.forEach(t => {
    if (groupByDay && t.tx_date !== lastDay) { html += `<div class="ledger-day">${esc(dayLabel(t.tx_date))}</div>`; lastDay = t.tx_date; }
    const isInc = t.type === "income", shared = t.scope === "shared";
    const ci = CATEGORIES.expense.findIndex(c => c[0] === t.category);
    const color = isInc ? "var(--income)" : CAT_COLORS[(ci + 10) % 10];
    const canDelete = t.created_by === state.user.id || can("tx_all"), canEdit = canDelete;
    const whoTxt = shared ? `<span class="tag-shared">${isInc ? "ของบ้าน" : "ใช้ร่วมกัน"}</span>` : esc(memberName(t.member_id));
    const meta = [whoTxt, !groupByDay ? esc(dayLabel(t.tx_date)) : ""].filter(Boolean).join(" · ");
    html += `<div class="row${canEdit ? " tap" : ""}" ${canEdit ? `data-edit-tx="${esc(t.id)}" role="button" tabindex="0" aria-label="แก้ไข ${esc(t.note || t.category)}"` : ""}>
      <div class="cat-ic" style="background:color-mix(in srgb,${color} 15%,var(--surface))" aria-hidden="true">${catIcon(t.type, t.category)}${t.recurring_id ? `<span style="position:absolute;right:-5px;bottom:-5px;font-size:11px">🔁</span>` : ""}</div>
      <div class="what"><b>${esc(t.note || t.category)}</b><span>${t.note ? esc(t.category) + " · " : ""}${meta}</span></div>
      <div class="amt num ${isInc ? "in" : ""}">${t.slip_path ? slipThumbHTML(t.slip_path, `สลิป · ${t.note || t.category}`) : ""}${isInc ? "+" : "−"}${baht(t.amount)}</div>
      ${canDelete ? `<button class="del" type="button" data-del="${esc(t.id)}" aria-label="ลบรายการ">×</button>` : "<span></span>"}
    </div>`;
  });
  return html;
}
function ioBuckets(P, r) {
  const B = [];
  if (P === "month") eachDay(r.start, r.end, d => B.push({ key: ymd(d), label: String(d.getDate()), name: dayLabel(ymd(d)), end: ymd(d) }));
  else eachMonth(r.start, r.end, M => B.push({ key: ymd(M).slice(0, 7), label: P === "year" ? monthShort(M) : monthShort(M) + String(M.getFullYear() + 543).slice(2), name: monthLabel(M), end: ymd(new Date(M.getFullYear(), M.getMonth() + 1, 0)) }));
  return B;
}
function renderMonthStrip() {
  const P = state.ioPeriod, el = $("mstrip");
  el.classList.toggle("hidden", P === "all" || state.ioView === "save" || state.ioView === "adv" || state.ioView === "biz" || state.ioView === "debt");
  if (P === "all") return;
  const b = dataBounds(), t0 = today0(), a = state.anchor; let html = "";
  if (P === "month") {
    let start = addMonths(monthStart(t0), -23); if (b.start > start) start = monthStart(b.start);
    if (monthStart(a) < start) start = monthStart(a);
    for (let M = start; M <= addMonths(monthStart(t0), 1); M = addMonths(M, 1))
      html += `<button type="button" data-jump="${ymd(M)}" aria-pressed="${+M === +monthStart(a)}">${monthShort(M)} ${String(M.getFullYear() + 543).slice(2)}</button>`;
  } else for (let y = Math.min(b.start.getFullYear(), a.getFullYear()); y <= t0.getFullYear() + 1; y++)
    html += `<button type="button" data-jump="${y}-01-01" aria-pressed="${y === a.getFullYear()}">ปี ${y + 543}</button>`;
  el.innerHTML = html;
  const cur = el.querySelector('[aria-pressed="true"]'); if (cur) el.scrollLeft = cur.offsetLeft - el.clientWidth / 2 + cur.offsetWidth / 2;
}
document.addEventListener("click", (e) => { const j = e.target.closest("[data-jump]"); if (j) { state.anchor = parseYmd(j.dataset.jump); renderAll(); } });
document.querySelectorAll("[data-io-view]").forEach(b => b.onclick = () => { state.ioView = b.dataset.ioView; renderAll(); });
function renderIO() {
  renderMonthStrip();
  ["flow", "loan", "adv", "save", "biz", "debt"].forEach(v => $({ flow: "ioFlow", loan: "ioLoan", adv: "ioAdv", save: "ioSave", biz: "ioBiz", debt: "ioDebt" }[v]).classList.toggle("hidden", state.ioView !== v));
  const noPeriod = state.ioView === "save" || state.ioView === "adv" || state.ioView === "biz" || state.ioView === "debt";
  $("ioPeriodBar").classList.toggle("hidden", noPeriod); $("mstrip").classList.toggle("hidden", noPeriod || state.ioPeriod === "all");
  if (state.ioView === "save") return renderSavings();
  if (state.ioView === "loan") return renderLoans();
  if (state.ioView === "adv") return renderAdvances();
  if (state.ioView === "biz") return renderBiz();
  if (state.ioView === "debt") return renderDebtTab();
  const P = state.ioPeriod, r = periodRange(P), s0 = ymd(r.start), e0 = ymd(r.end);
  const txs = state.data.txs.filter(t => countable(t) && t.tx_date >= s0 && t.tx_date <= e0);
  let inc = 0, out = 0; const ec = {}, ic = {}, who = {}; let sharedOut = 0;
  txs.forEach(t => { const a = +t.amount;
    if (t.type === "income") { inc += a; ic[t.category] = (ic[t.category] || 0) + a; }
    else { out += a; ec[t.category] = (ec[t.category] || 0) + a; if (t.scope === "shared") sharedOut += a; else who[t.member_id] = (who[t.member_id] || 0) + a; } });
  $("ioIn").textContent = bahtR(inc); $("ioOut").textContent = bahtR(out);
  $("ioNet").textContent = signed(Math.round(inc - out)); $("ioNet").style.color = inc - out < 0 ? "var(--expense)" : "";
  $("ioDonut").innerHTML = donutSVG(inc, out, { size: 160 }); $("ioDIn").textContent = bahtR(inc); $("ioDOut").textContent = bahtR(out);
  $("ioDPct").textContent = inc ? Math.round(out / inc * 100) + "%" : "—";
  const lns = (state.data.debts || []).filter(d => d.kind === "loan" && d.tx_date >= s0 && d.tx_date <= e0);
  const lin = lns.filter(d => d.action === "borrow").reduce((a, d) => a + +d.amount, 0), lout = lns.filter(d => d.action === "repay").reduce((a, d) => a + +d.amount, 0);
  $("ioLoanNote").classList.toggle("hidden", !feat("loans") || (!lin && !lout));
  $("ioLoanNote").innerHTML = `🏦 รวมเงินกู้ช่วงนี้: กู้เข้า <b class="num" style="color:var(--shift)">+${bahtR(lin)}</b> · คืน <b class="num" style="color:var(--bill)">−${bahtR(lout)}</b> → เงินคงเหลือหลังรวมกู้ยืม <b class="num">${signed(Math.round(inc - out + lin - lout))}</b>`;

  // กราฟ: มุมมองเดือน = รายวัน · ปี/ทั้งหมด = รายเดือน
  const B = ioBuckets(P, r);
  const kl = P === "month" ? 10 : 7, bi = {}, bo = {};
  txs.forEach(t => { const k = t.tx_date.slice(0, kl); if (t.type === "income") bi[k] = (bi[k] || 0) + +t.amount; else bo[k] = (bo[k] || 0) + +t.amount; });
  $("ioChartTitle").textContent = P === "month" ? "รายรับ–รายจ่าย รายวัน" : "รายรับ–รายจ่าย รายเดือน";
  $("ioChartSub").textContent = P === "month" ? monthLabel(state.anchor) : P === "year" ? periodLabel() : "ทั้งหมด";
  barChart($("chartIO"), $("tipIO"), {
    labels: B.map(b => b.label), stacked: false, emptyText: "ยังไม่มีรายการในช่วงนี้",
    series: [{ color: "var(--income)", values: B.map(b => bi[b.key] || 0) }, { color: "var(--expense)", values: B.map(b => bo[b.key] || 0) }],
    tip: (i) => { const b = B[i], a = bi[b.key] || 0, o = bo[b.key] || 0;
      return `<b>${esc(b.name)}</b><span>รับ <b class="num">${bahtR(a)}</b></span><span>จ่าย <b class="num">${bahtR(o)}</b></span><span style="color:${a - o >= 0 ? "var(--income)" : "var(--expense)"}">${a - o >= 0 ? "เหลือ" : "ขาด"} ${bahtR(Math.abs(a - o))}</span>`; }
  });
  const catBars = (obj, type, total, color) => { const e = Object.entries(obj).sort((a, b) => b[1] - a[1]); if (!e.length) return `<div class="empty">ไม่มีรายการ</div>`;
    const max = e[0][1]; return e.map(([c, v], i) => `<div class="hbar"><div class="top"><b>${catIcon(type, c)} ${esc(c)}</b><span class="num" style="font-weight:700">${bahtR(v)} <small class="muted">${Math.round(v / total * 100)}%</small></span></div>
      <div class="track"><i style="width:${(v / max * 100).toFixed(1)}%;background:${color(c, i)}"></i></div></div>`).join(""); };
  $("ioExpCats").innerHTML = catBars(ec, "expense", out || 1, (c, i) => CAT_COLORS[i % CAT_COLORS.length]);
  $("ioIncCats").innerHTML = catBars(ic, "income", inc || 1, (c) => isCarryCat(c) ? "var(--bill)" : "var(--income)");
  $("ioExpSub").textContent = bahtR(out); $("ioIncSub").textContent = bahtR(inc);
  const wRows = state.members.map(m => ({ html: `${avatarHTML(m)}${esc(m.display_name)}`, v: who[m.id] || 0 })).concat([{ html: "🏠 ใช้ร่วมกัน", v: sharedOut }]);
  const wMax = Math.max(1, ...wRows.map(w => w.v));
  $("ioWho").innerHTML = wRows.map(w => `<div class="hbar"><div class="top"><b>${w.html}</b><span class="num" style="font-weight:700">${bahtR(w.v)}</span></div>
    <div class="track"><i style="width:${(w.v / wMax * 100).toFixed(1)}%;background:var(--expense)"></i></div></div>`).join("");
  if (feat("heatmap")) renderHeat(P, r, txs);
  if (feat("cat_budgets")) { $("secCatBud").classList.toggle("hidden", P !== "month"); if (P === "month") renderCatBudgets(); }
  renderList({ txs });
}
/* ---------- บัญชี: บัญชีรายรับรายจ่าย (หลัก) + บัญชีเงินเก็บ ----------
   ยอดบัญชีรายรับรายจ่าย = รายรับ − รายจ่ายจากปุ่ม + ทั้งหมด ± ฝาก/ถอน/ให้ยืมที่ระบุบัญชีนี้
   ยอดบัญชีเงินเก็บ = ฝาก − ถอน − ให้ยืมออกไป + ได้คืน */
const MAIN = "main";
const acctKey = (id) => id || MAIN;
const acctList = () => [{ id: MAIN, name: "บัญชีรายรับรายจ่าย", emoji: "💼", main: true }, ...(state.data.accounts || []).filter(a => !a.archived)];
const acctName = (id) => acctList().find(a => a.id === acctKey(id))?.name || "บัญชีที่ลบไปแล้ว";
const moveSign = (k) => k === "deposit" || k === "loan_in" ? 1 : -1;
function acctBalance(id) {
  return memo("acct|" + id, () => {
    let b = (state.data.moves || []).filter(m => acctKey(m.account_id) === id).reduce((a, m) => a + moveSign(m.kind) * +m.amount, 0);
    if (id === MAIN) b += state.data.txs.filter(countable).reduce((a, t) => a + (t.type === "income" ? +t.amount : -t.amount), 0);
    return round2(b);
  });
}
// ใครยืมเงินจากบัญชีนี้อยู่บ้าง (ยังคืนไม่ครบ)
function acctLent(id) {
  const by = {};
  (state.data.moves || []).filter(m => acctKey(m.account_id) === id && m.debt_id && (m.kind === "loan_out" || m.kind === "loan_in")).forEach(m => {
    const d = (state.data.debts || []).find(x => x.id === m.debt_id); if (!d) return;
    const who = debtWho(d); by[who] = (by[who] || 0) + (m.kind === "loan_out" ? +m.amount : -m.amount);
  });
  return Object.entries(by).filter(([, v]) => v > 0.004).map(([who, amt]) => ({ who, amt: round2(amt) }));
}
function goalSaved(g) {
  if (g.account_id && acctList().some(a => a.id === g.account_id)) return acctBalance(g.account_id);
  return (state.data.contribs || []).filter(c => c.goal_id === g.id).reduce((a, c) => a + +c.amount, 0);
}
let openAcct = null;
function renderSavings() {
  const accts = acctList(), main = acctBalance(MAIN), save = accts.filter(a => !a.main).reduce((x, a) => x + acctBalance(a.id), 0);
  const lentTot = accts.reduce((x, a) => x + acctLent(a.id).reduce((y, l) => y + l.amt, 0), 0);
  $("svTotal").textContent = signed(Math.round(main + save));
  $("svMain").textContent = signed(Math.round(main)); $("svSave").textContent = signed(Math.round(save));
  $("svPill").textContent = lentTot > 0 ? `มีคนยืมอยู่ ${bahtR(lentTot)}` : `${accts.length} บัญชี`;
  $("svSub").textContent = lentTot > 0 ? `ถ้าได้เงินคืนครบ จะมีรวม ${bahtR(main + save + lentTot)}` : "";
  $("btnSvLend").classList.toggle("hidden", !feat("loans") || !can("loans"));
  $("acctList").innerHTML = accts.map(a => { const bal = acctBalance(a.id), lent = acctLent(a.id), lentSum = lent.reduce((x, l) => x + l.amt, 0);
    const mv = (state.data.moves || []).filter(m => acctKey(m.account_id) === a.id).sort(newest("move_date")).slice(0, 12);
    const label = { deposit: "ฝาก", withdraw: "ถอน", loan_out: "ให้ยืม", loan_in: "ได้คืน" };
    return `<div class="acct${lentSum > 0 ? " lent" : ""}"><div class="acct-h" role="button" tabindex="0" data-acct-open="${esc(a.id)}" style="cursor:pointer">
      <div class="goal-e" aria-hidden="true">${esc(a.emoji)}</div><div style="flex:1;min-width:0"><b>${esc(a.name)}${lentSum > 0 ? `<span class="lent-tag">มีคนยืม</span>` : ""}</b>
      <small>${a.main ? "รายรับ − รายจ่ายจากปุ่ม + ทั้งหมด" : "บัญชีเงินเก็บ"}</small></div>
      <div class="acct-bal"><b class="num" style="color:${bal < 0 ? "var(--expense)" : "var(--ink)"}">${signed(Math.round(bal))}</b></div></div>
      ${lentSum > 0 ? `<div class="lent-box"><b>ยังไม่ได้คืน ${baht(lentSum)}</b>${lent.map(l => `<div><span>👤 ${esc(l.who)}</span><b class="num">${baht(l.amt)}</b></div>`).join("")}</div>` : ""}
      <div class="goal-actions"><button class="btn btn-primary btn-sm" type="button" data-acct-dep="${esc(a.id)}">ฝาก</button><button class="btn btn-ghost btn-sm" type="button" data-acct-wd="${esc(a.id)}">ถอน</button>
        ${a.main ? "" : `<button class="btn btn-ghost btn-sm" type="button" data-acct-edit="${esc(a.id)}">แก้ไข</button>`}</div>
      ${openAcct === a.id ? `<div class="moves">${mv.length ? mv.map(m => `<div class="mv"><div><b>${label[m.kind]}</b> ${esc(m.note || "")}<small>${esc(dayLabel(String(m.move_date).slice(0, 10)))}${m.slip_path ? ` · <a href="#" data-mv-slip="${esc(m.id)}">🧾 ดูสลิป</a>` : ""}</small></div>
        <div style="text-align:right"><b class="num" style="color:${moveSign(m.kind) > 0 ? "var(--income)" : "var(--expense)"}">${moveSign(m.kind) > 0 ? "+" : "−"}${baht(m.amount)}</b>
        ${!m.debt_id && (m.created_by === state.user.id || can("tx_all")) ? `<br><button class="linkbtn" type="button" style="font-size:12px;padding:0;color:var(--muted)" data-mv-del="${esc(m.id)}">ลบ</button>` : ""}</div></div>`).join("") : `<div class="muted" style="padding:6px 0">ยังไม่มีรายการฝาก/ถอน${a.main ? " (ยอดหลักมาจากหน้ารับ–จ่าย)" : ""}</div>`}</div>` : ""}</div>`; }).join("");
  const shared = (state.data.paccts || []).filter(a => a.shared);
  $("secSharedPersonal").classList.toggle("hidden", !shared.length || !feat("personal"));
  $("sharedPaList").innerHTML = shared.map(a => paCard(a, false)).join("");
  // เป้าหมาย
  const goals = state.data.goals || [], t0 = today0();
  $("goalList").innerHTML = goals.map(g => { const saved = goalSaved(g), pct = Math.max(0, Math.min(100, saved / g.target * 100)), left = Math.max(0, g.target - saved);
    let plan = "";
    if (g.deadline && left > 0) { const dl = parseYmd(g.deadline), m = (dl.getFullYear() - t0.getFullYear()) * 12 + dl.getMonth() - t0.getMonth() + (dl.getDate() >= t0.getDate() ? 1 : 0);
      plan = m > 0 ? `ต้องออมเดือนละ ${bahtR(left / m)} อีก ${m} เดือน` : "เลยกำหนดแล้ว"; }
    const linked = g.account_id && acctList().some(a => a.id === g.account_id);
    return `<div class="goal"><div class="goal-h"><div class="goal-e" aria-hidden="true">${esc(g.emoji || "🎯")}</div>
      <div style="flex:1;min-width:0"><b>${esc(g.name)}</b><small>${linked ? `เก็บใน ${esc(acctName(g.account_id))}` : "ยังไม่ได้ผูกบัญชี"} · ${g.deadline ? `ภายใน ${shortDate(parseYmd(g.deadline))} ${parseYmd(g.deadline).getFullYear() + 543}` : "ไม่กำหนดเวลา"}</small></div>
      <div style="text-align:right"><b class="num" style="font-size:17px">${Math.round(pct)}%</b></div></div>
      <div class="track"><i style="width:${pct.toFixed(1)}%;background:${pct >= 100 ? "var(--income)" : "var(--bill)"}"></i></div>
      <div class="wf-sub"><span class="num">มีแล้ว ${baht(saved)} / ${baht(g.target)}</span><span>${left > 0 ? `อีก ${bahtR(left)}${plan ? " · " + plan : ""}` : "ถึงเป้าแล้ว 🎉"}</span></div>
      <div class="goal-actions">${linked ? `<button class="btn btn-primary btn-sm" type="button" data-acct-dep="${esc(g.account_id)}">+ ฝากเข้าบัญชีนี้</button>`
        : `<button class="btn btn-primary btn-sm" type="button" data-goal-in="${esc(g.id)}">+ ออมเข้า</button><button class="btn btn-ghost btn-sm" type="button" data-goal-out="${esc(g.id)}">ดึงออก</button>`}
        <button class="btn btn-ghost btn-sm" type="button" data-goal-edit="${esc(g.id)}">แก้ไข</button></div></div>`; }).join("")
    || `<div class="card empty">ยังไม่มีเป้าหมาย<br><button class="btn btn-soft btn-sm" type="button" style="margin-top:10px" onclick="openGoal()">+ ตั้งเป้าหมายแรก</button></div>`;
}
document.addEventListener("click", async (e) => {
  const o = e.target.closest("[data-acct-open]"); if (o) { openAcct = openAcct === o.dataset.acctOpen ? null : o.dataset.acctOpen; renderSavings(); }
  const dp = e.target.closest("[data-acct-dep]"); if (dp) openMoney({ kind: "deposit", account: dp.dataset.acctDep });
  const wd = e.target.closest("[data-acct-wd]"); if (wd) openMoney({ kind: "withdraw", account: wd.dataset.acctWd });
  const ed = e.target.closest("[data-acct-edit]"); if (ed) openAcctSheet(ed.dataset.acctEdit);
  const sl = e.target.closest("[data-mv-slip]"); if (sl) { e.preventDefault(); const m = state.data.moves.find(x => x.id === sl.dataset.mvSlip); if (m) openSlip(m.slip_path, state.me.id, parseYmd(m.move_date)); }
  const dl = e.target.closest("[data-mv-del]"); if (dl) { if (!confirm("ลบรายการนี้?")) return; try { await api.deleteMove(dl.dataset.mvDel); toast("ลบแล้ว"); await reload(); } catch (err) { toast(friendlyError(err)); } }
});
// ฝาก/ถอน
let mnMode = null;
function openMoney(o = {}) {
  mnMode = { kind: o.kind || "deposit", goal: o.goal || null, dir: o.dir || "in", personal: !!o.personal, depositM: o.depositM || null };
  const isGoal = !!o.goal;
  $("mnKind").classList.toggle("hidden", isGoal); $("mnAcctField").classList.toggle("hidden", isGoal); $("mnSlipRow").classList.toggle("hidden", isGoal);
  $("mnDir").classList.toggle("hidden", !isGoal);
  document.querySelectorAll("[data-mn-dir]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mnDir === mnMode.dir));
  $("mnAcct").innerHTML = mnMode.personal ? myPAccts().map(a => `<option value="${esc(a.id)}">${esc(a.emoji)} ${esc(a.name)} (${bahtR(paBalance(a.id))})</option>`).join("")
    : acctList().map(a => `<option value="${esc(a.id)}">${esc(a.emoji)} ${esc(a.name)} (${bahtR(acctBalance(a.id))})</option>`).join("");
  $("mnAcct").value = mnMode.personal ? o.personal : (o.account || ((state.data.accounts || []).find(a => !a.archived)?.id || MAIN));
  const dep = !!mnMode.depositM;
  $("mnAcctPickWrap").classList.toggle("hidden", !dep); if (dep) { $("mnKind").classList.add("hidden"); $("mnAcctField").classList.add("hidden"); $("mnAcct").value = MAIN; }
  if (isGoal) { const g = (state.data.goals || []).find(x => x.id === o.goal);
    $("mnTitle").textContent = `${g?.emoji || "🎯"} ${g?.name || "เป้าหมาย"}`; $("mnHint").textContent = `ออมแล้ว ${bahtR(goalSaved(g))} จาก ${bahtR(g?.target || 0)} · แนะนำให้ผูกเป้าหมายกับบัญชีเงินเก็บ`; }
  else $("mnTitle").textContent = o.title || "ฝาก / ถอน";
  $("mnAmount").value = o.amount || ""; $("mnNote").value = o.note || ""; $("mnDate").value = o.date || ymd(today0()); $("mnErr").textContent = "";
  $("mnSlip").value = ""; $("mnSlipLbl").textContent = "📷 แนบสลิป (ถ้ามี)"; $("mnSlipPv").innerHTML = ""; $("mnSlipPv").classList.add("hidden");
  paintMoney(); openSheet("sheetMoney"); setTimeout(() => $("mnAmount").focus(), 60);
}
function paintMoney() {
  if (mnMode.goal) return;
  document.querySelectorAll("[data-mn-kind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mnKind === mnMode.kind));
  if (mnMode.personal) { $("mnHint").textContent = `บัญชีส่วนตัว · ยอดตอนนี้ ${baht(paBalance($("mnAcct").value))}`; return; }
  const id = $("mnAcct").value, main = id === MAIN, bal = acctBalance(id);
  if (mnMode.depositM) $("mnAcctPick").innerHTML = acctList().map(a => `<button type="button" data-mn-pick="${esc(a.id)}" aria-pressed="${a.id === id}"><span class="e">${esc(a.emoji)}</span><b>${esc(a.name)}</b><small class="num">${signed(acctBalance(a.id))}</small></button>`).join("");
  if (mnMode.depositM && mnMode.kind === "deposit") { const inM = $("mnDate").value ? monthLabel(parseYmd($("mnDate").value)) : ""; $("mnHint").textContent = `นับเป็นรายรับของ ${inM} (เงินเดือนออกสิ้นเดือน ใช้เดือนถัดไป) · ` + `บันทึกเป็นรายรับหมวด “${SAVE_CAT}” ในหน้ารับ–จ่าย${main ? "" : ` แล้วโอนเข้า ${acctName(id)}`} · พร้อมลงรายจ่ายหลักของรอบนี้ในหน้ารับ–จ่าย (ของใคร / ใช้ทำอะไร ตามที่ตั้งในจ่ายตามลำดับความสำคัญ) · ลบรายการนี้ในหน้ารับ–จ่าย รายจ่ายหลักที่ลงไว้และรายจ่ายประจำของรอบนี้จะหายตาม`; return; }
  $("mnHint").textContent = main
    ? (mnMode.kind === "deposit" ? `ฝากเข้าบัญชีรายรับรายจ่าย จะบันทึกเป็นรายรับหมวด “${SAVE_CAT}” ในหน้ารับ–จ่าย` : "ถอนจากบัญชีรายรับรายจ่าย (ไม่นับเป็นรายจ่าย)") + ` · ยอดตอนนี้ ${baht(bal)}`
    : `ยอดในบัญชีตอนนี้ ${baht(bal)}`;
}
document.querySelectorAll("[data-mn-kind]").forEach(b => b.onclick = () => { mnMode.kind = b.dataset.mnKind; paintMoney(); });
$("mnAcct").addEventListener("change", paintMoney);
$("mnDate").addEventListener("change", () => mnMode && !mnMode.goal && paintMoney());
$("mnAcctPick").addEventListener("click", (e) => { const b = e.target.closest("[data-mn-pick]"); if (b) { $("mnAcct").value = b.dataset.mnPick; paintMoney(); } });
$("mnSlip").addEventListener("change", () => {
  const f = $("mnSlip").files[0];
  $("mnSlipLbl").textContent = f ? "📷 แนบแล้ว ✓ (แตะเพื่อเปลี่ยน)" : "📷 แนบสลิป (ถ้ามี)";
  const pv = $("mnSlipPv"); if (pv._u) { URL.revokeObjectURL(pv._u); pv._u = null; }
  if (f && /^image\//.test(f.type || "image/")) { pv._u = URL.createObjectURL(f); pv.innerHTML = `<img src="${pv._u}" alt="สลิปที่เลือก">`; pv.classList.remove("hidden"); }
  else { pv.innerHTML = ""; pv.classList.add("hidden"); }
});
document.querySelectorAll("[data-mn-dir]").forEach(b => b.onclick = () => { mnMode.dir = b.dataset.mnDir; document.querySelectorAll("[data-mn-dir]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
$("formMoney").onsubmit = async (e) => {
  e.preventDefault();
  const amount = round2($("mnAmount").value); if (!(amount > 0)) { $("mnErr").textContent = "ใส่จำนวนเงินมากกว่า 0"; return; }
  const btn = $("mnSave"); btn.disabled = true;
  try {
    if (mnMode.goal) await api.addContrib({ family_id: state.family.id, goal_id: mnMode.goal, amount: mnMode.dir === "out" ? -amount : amount, note: $("mnNote").value.trim(), contrib_date: $("mnDate").value });
    else {
      const id = $("mnAcct").value, note = $("mnNote").value.trim();
      let slip_path = null;
      if ($("mnSlip").files[0]) slip_path = await api.uploadSlip(`${state.family.id}/${state.me.id}/acct-${Date.now()}.jpg`, await slipBlob($("mnSlip").files[0]));
      if (mnMode.depositM && mnMode.kind === "deposit") {
        // ฝากเงินคงเหลือ: ลงเป็นรายรับหมวด "เงินฝากจากเงินเหลือ" ในหน้ารับ–จ่ายเสมอ
        // ถ้าเลือกบัญชีเงินเก็บ → โอนจากบัญชีรายรับรายจ่ายเข้าบัญชีนั้นต่อ (ยอดไม่นับซ้ำ)
        const dn = depositNote(mnMode.depositM);
        await api.addTx({ family_id: state.family.id, member_id: state.me.id, type: "income", scope: "shared", amount, category: SAVE_CAT, note: dn, tx_date: $("mnDate").value, ...(slip_path ? { slip_path } : {}) });
        try { await removeBillTxs(mnMode.depositM); await postBillTxs(mnMode.depositM, $("mnDate").value); } catch (er) { console.warn(er); toast("ฝากแล้ว แต่ลงรายจ่ายหลักในหน้ารับ–จ่ายไม่สำเร็จ"); }
        if (id !== MAIN) await api.addMoves([
          { family_id: state.family.id, account_id: null, kind: "withdraw", amount, note: dn, move_date: $("mnDate").value, slip_path: null, debt_id: null },
          { family_id: state.family.id, account_id: id, kind: "deposit", amount, note: dn, move_date: $("mnDate").value, slip_path, debt_id: null }]);
      }
      else if (mnMode.personal) await api.addPMove({ family_id: state.family.id, account_id: id, kind: mnMode.kind, amount, note, move_date: $("mnDate").value, slip_path });
      else if (id === MAIN && mnMode.kind === "deposit") await api.addTx({ family_id: state.family.id, member_id: state.me.id, type: "income", scope: "shared", amount, category: SAVE_CAT, note: note || "ฝากเงิน", tx_date: $("mnDate").value, ...(slip_path ? { slip_path } : {}) });
      else await api.addMoves([{ family_id: state.family.id, account_id: id === MAIN ? null : id, kind: mnMode.kind, amount, note, move_date: $("mnDate").value, slip_path, debt_id: null }]);
      // ฝากเงินคงเหลือ: บันทึกรายจ่ายหลัก + รายการหักในสลิปของรอบนี้ไว้ดูด้วย
      if (mnMode.depositM && mnMode.kind === "deposit") { try { await saveBillPays(mnMode.depositM, true); } catch (er) { console.warn(er); toast("ฝากแล้ว แต่บันทึกรายจ่ายหลักไม่สำเร็จ (ให้รัน schema_phase11.sql)"); } }
    }
    closeSheet("sheetMoney"); toast("บันทึกแล้ว"); await reload();
  } catch (err) { $("mnErr").textContent = friendlyError(err); } finally { btn.disabled = false; }
};
// สร้าง/แก้บัญชีเงินเก็บ
$("acShareRow").addEventListener("click", () => { const sw = $("swShare"); sw.setAttribute("aria-checked", sw.getAttribute("aria-checked") !== "true"); });
const ACCT_EMOJI = ["🔒", "👛", "🏦", "🐷", "💰", "🪙", "💳", "🏠", "🎓", "🛟", "✈️", "👶", "📈", "🧧"];
let acEdit = null, acEmoji = "🏦", acPersonal = false;
function openAcctSheet(id, personal = false) {
  acPersonal = personal;
  acEdit = (personal ? state.data.paccts : state.data.accounts || []).find(a => a.id === id) || null; acEmoji = acEdit?.emoji || (personal ? "🔒" : "🏦");
  $("acShareRow").classList.toggle("hidden", !personal); $("swShare").setAttribute("aria-checked", !!acEdit?.shared);
  $("acTitle").textContent = acEdit ? "แก้ไขบัญชี" : personal ? "เพิ่มบัญชีส่วนตัว" : "เพิ่มบัญชีเงินเก็บ"; $("acName").value = acEdit?.name || ""; $("acOpen").value = "";
  $("acOpenField").classList.toggle("hidden", !!acEdit); $("acDelete").classList.toggle("hidden", !acEdit); $("acErr").textContent = "";
  paintAcEmoji(); openSheet("sheetAcct");
}
const paintAcEmoji = () => $("acEmojis").innerHTML = ACCT_EMOJI.map(e => `<button type="button" data-acemo="${e}" aria-pressed="${e === acEmoji}">${e}</button>`).join("");
$("acEmojis").addEventListener("click", (e) => { const b = e.target.closest("[data-acemo]"); if (b) { acEmoji = b.dataset.acemo; paintAcEmoji(); } });
$("btnNewAcct").onclick = () => openAcctSheet();
$("formAcct").onsubmit = async (e) => {
  e.preventDefault(); const name = $("acName").value.trim(); if (!name) { $("acErr").textContent = "ตั้งชื่อบัญชี"; return; }
  const btn = $("acSave"); btn.disabled = true;
  try {
    const open = round2($("acOpen").value);
    if (acPersonal) {
      const a = await api.savePAcct({ ...(acEdit ? { id: acEdit.id } : { family_id: state.family.id, member_id: state.me.id }), name, emoji: acEmoji, shared: $("swShare").getAttribute("aria-checked") === "true" });
      if (!acEdit && open > 0) await api.addPMove({ family_id: state.family.id, account_id: a.id, kind: "deposit", amount: open, note: "ยอดเริ่มต้น", move_date: ymd(today0()), slip_path: null });
      closeSheet("sheetAcct"); toast("บันทึกบัญชีแล้ว"); await reload(); return;
    }
    const a = await api.saveAcct({ ...(acEdit ? { id: acEdit.id } : { family_id: state.family.id }), name, emoji: acEmoji });
    if (!acEdit && open > 0) await api.addMoves([{ family_id: state.family.id, account_id: a.id, kind: "deposit", amount: open, note: "ยอดเริ่มต้น", move_date: ymd(today0()), slip_path: null, debt_id: null }]);
    closeSheet("sheetAcct"); toast("บันทึกบัญชีแล้ว"); await reload();
  } catch (err) { $("acErr").textContent = friendlyError(err); } finally { btn.disabled = false; }
};
$("acDelete").onclick = async () => { if (!acEdit || !confirm(`ลบบัญชี “${acEdit.name}” และรายการฝาก/ถอนทั้งหมดของบัญชีนี้?`)) return;
  try { if (acPersonal) await api.deletePAcct(acEdit.id); else await api.deleteAcct(acEdit.id); closeSheet("sheetAcct"); await reload(); } catch (err) { $("acErr").textContent = friendlyError(err); } };
$("btnSvDeposit").onclick = () => openMoney({ kind: "deposit" });
$("btnSvLend").onclick = () => openAdd({ type: "loan", loanAction: "borrow" });
// เป้าหมาย
const GOAL_EMOJI = ["🎯", "✈️", "🏠", "🚗", "🎓", "🛟", "💍", "👶", "📱", "🏍️", "🏖️", "💰"];
let glEdit = null, glEmoji = "🎯";
function openGoal(id) {
  glEdit = (state.data.goals || []).find(g => g.id === id) || null; glEmoji = glEdit?.emoji || "🎯";
  $("glTitle").textContent = glEdit ? "แก้ไขเป้าหมาย" : "เป้าหมายใหม่";
  $("glName").value = glEdit?.name || ""; $("glTarget").value = glEdit?.target || ""; $("glDeadline").value = glEdit?.deadline ? String(glEdit.deadline).slice(0, 10) : "";
  $("glAcct").innerHTML = `<option value="">— ยังไม่ผูกบัญชี —</option>` + (state.data.accounts || []).filter(a => !a.archived).map(a => `<option value="${esc(a.id)}">${esc(a.emoji)} ${esc(a.name)} (${bahtR(acctBalance(a.id))})</option>`).join("");
  $("glAcct").value = glEdit?.account_id || ((state.data.accounts || [])[0]?.id || "");
  $("glDelete").classList.toggle("hidden", !glEdit); $("glErr").textContent = "";
  paintEmojis(); openSheet("sheetGoal");
}
const paintEmojis = () => $("glEmojis").innerHTML = GOAL_EMOJI.map(e => `<button type="button" data-emo="${e}" aria-pressed="${e === glEmoji}">${e}</button>`).join("");
$("glEmojis").addEventListener("click", (e) => { const b = e.target.closest("[data-emo]"); if (b) { glEmoji = b.dataset.emo; paintEmojis(); } });
$("formGoal").onsubmit = async (e) => {
  e.preventDefault();
  const name = $("glName").value.trim(), target = round2($("glTarget").value);
  if (!name) { $("glErr").textContent = "ตั้งชื่อเป้าหมาย"; return; } if (!(target > 0)) { $("glErr").textContent = "ใส่ยอดเป้าหมาย"; return; }
  const btn = $("glSave"); btn.disabled = true;
  try { await api.saveGoal({ ...(glEdit ? { id: glEdit.id } : { family_id: state.family.id }), name, target, emoji: glEmoji, deadline: $("glDeadline").value || null, account_id: $("glAcct").value || null });
    closeSheet("sheetGoal"); toast("บันทึกเป้าหมายแล้ว"); await reload(); }
  catch (err) { $("glErr").textContent = friendlyError(err); } finally { btn.disabled = false; }
};
$("glDelete").onclick = async () => { if (!glEdit || !confirm(`ลบเป้าหมาย “${glEdit.name}”? (เงินในบัญชีไม่หาย)`)) return;
  try { await api.deleteGoal(glEdit.id); closeSheet("sheetGoal"); await reload(); } catch (err) { $("glErr").textContent = friendlyError(err); } };
$("btnNewGoal").onclick = () => openGoal();
document.addEventListener("click", (e) => {
  const gi = e.target.closest("[data-goal-in]"); if (gi) openMoney({ goal: gi.dataset.goalIn, dir: "in" });
  const go = e.target.closest("[data-goal-out]"); if (go) openMoney({ goal: go.dataset.goalOut, dir: "out" });
  const ge = e.target.closest("[data-goal-edit]"); if (ge) openGoal(ge.dataset.goalEdit);
});
function renderLoans() {
  const P = state.ioPeriod, r = periodRange(P), s0 = ymd(r.start), e0 = ymd(r.end), all = (state.data.debts || []).filter(d => d.kind === "loan");
  const inP = all.filter(d => d.tx_date >= s0 && d.tx_date <= e0);
  const L = loanBook(all), tot = L.reduce((a, g) => a + Math.max(0, g.left), 0);
  $("lnOutstanding").textContent = baht(tot);
  $("lnPill").textContent = `${L.filter(g => g.left > 0.004).length} คนยังค้างคืน`;
  $("lnBorrow").textContent = "+" + bahtR(inP.filter(d => d.action === "borrow").reduce((a, d) => a + +d.amount, 0));
  $("lnRepay").textContent = "−" + bahtR(inP.filter(d => d.action === "repay").reduce((a, d) => a + +d.amount, 0));
  $("lnCards").innerHTML = L.length ? L.map(g => { const pct = g.borrowed ? Math.min(100, g.repaid / g.borrowed * 100) : 100, m = state.members.find(x => x.id === g.memberId);
    const accLines = Object.entries(g.accts).filter(([, v]) => Math.abs(v) > 0.004).map(([k, v]) => `<div class="dcard-sub" style="margin-top:2px"><span>↳ จาก ${esc(acctName(k === MAIN ? null : k))}</span><span class="num">ค้าง ${baht(v)}</span></div>`).join("");
    return `<div class="dcard${g.left > 0.004 ? "" : ""}" style="${g.left > 0.004 ? "border:2px solid var(--shift)" : ""}"><div class="dcard-h"><span class="pair">${m ? avatarHTML(m) : "👤"} ${esc(g.borrower)}${m ? "" : ` <small class="muted">(คนนอก)</small>`}</span>
      ${g.left > 0.004 ? `<button type="button" class="iconlink" data-repay="${esc(g.key)}|${g.left}">รับเงินคืน</button>` : `<span class="tag ok">คืนครบแล้ว</span>`}</div>
      <div class="track"><i style="width:${pct.toFixed(1)}%;background:var(--bill)"></i></div>
      <div class="dcard-sub"><span class="num">คืนแล้ว ${baht(g.repaid)} จาก ${baht(g.borrowed)} (${Math.round(pct)}%)</span><b class="num" style="color:${g.left > 0 ? "var(--shift)" : "var(--income)"}">ค้าง ${baht(Math.max(0, g.left))}</b></div>
      ${accLines}
      <div class="pairlog">${g.items.slice().sort(newest("tx_date")).slice(0, 4).map(d => `<div><span>${esc(shortDate(parseYmd(d.tx_date)))} ${d.action === "borrow" ? "ยืม" : "คืน"}${d.note ? " · " + esc(d.note) : ""}</span><span class="num">${d.action === "borrow" ? "−" : "+"}${baht(d.amount)}</span></div>`).join("")}</div></div>`; }).join("")
    : `<div class="card empty">ยังไม่มีใครยืมเงิน<br><button class="btn btn-soft btn-sm" type="button" data-new-debt="loan" style="margin-top:10px">+ บันทึกการให้ยืม</button></div>`;
  const B = ioBuckets(P, r), kl = P === "month" ? 10 : 7, bi = {}, bo = {};
  inP.forEach(d => { const k = d.tx_date.slice(0, kl); if (d.action === "borrow") bi[k] = (bi[k] || 0) + +d.amount; else bo[k] = (bo[k] || 0) + +d.amount; });
  $("lnChartSub").textContent = P === "month" ? "รายวัน" : "รายเดือน";
  barChart($("chartLoan"), $("tipLoan"), { labels: B.map(b => b.label), stacked: false, emptyText: "ไม่มีการกู้หรือคืนในช่วงนี้",
    series: [{ color: "var(--shift)", values: B.map(b => bi[b.key] || 0) }, { color: "var(--bill)", values: B.map(b => bo[b.key] || 0) }],
    tip: (i) => `<b>${esc(B[i].name)}</b><span>ให้ยืม <b class="num">${bahtR(bi[B[i].key] || 0)}</b></span><span>ได้คืน <b class="num">${bahtR(bo[B[i].key] || 0)}</b></span>` });
  const bal = B.map(b => all.filter(d => d.tx_date <= b.end).reduce((a, d) => a + (d.action === "borrow" ? +d.amount : -d.amount), 0));
  if (all.length) lineChart($("chartLoanBal"), $("tipLoanBal"), { labels: B.map(b => b.label), series: [{ color: "var(--shift)", values: bal }],
    tip: (i) => `<b>${esc(B[i].name)}</b><span>ค้างคืน <b class="num">${bahtR(bal[i])}</b></span>` });
  else { $("chartLoanBal").innerHTML = `<div class="empty">ยังไม่มีข้อมูล</div>`; $("tipLoanBal").innerHTML = ""; }
  const list = [...inP].sort(newest("tx_date"));
  $("lnList").innerHTML = list.map(debtRow).join("") || `<div class="empty">ไม่มีรายการในช่วงนี้</div>`;
}
function renderAdvances() {
  const all = (state.data.debts || []).filter(d => d.kind === "advance"), inP = all; // ดูได้แบบทั้งหมดอย่างเดียว
  const A = advanceBook(all), tot = A.pairs.reduce((a, p) => a + p.amount, 0);
  $("avOutstanding").textContent = bahtR(tot);
  $("avPill").textContent = `${A.pairs.length} คู่ค้างคืน`;
  $("avPaid").textContent = bahtR(inP.filter(d => d.action === "pay").reduce((a, d) => a + +d.amount, 0));
  $("avSettled").textContent = bahtR(inP.filter(d => d.action === "settle").reduce((a, d) => a + +d.amount, 0));
  $("avPairs").innerHTML = A.pairs.length ? A.pairs.map(p => { const f = state.members.find(m => m.id === p.from), t = state.members.find(m => m.id === p.to);
    return `<div class="dcard"><div class="dcard-h"><span class="pair">${f ? avatarHTML(f) : ""}${esc(memberName(p.from))} <span class="arrow">ต้องคืน</span> ${t ? avatarHTML(t) : ""}${esc(memberName(p.to))}</span>
      <b class="num" style="color:var(--st-personal);font-size:17px">${baht(p.amount)}</b></div>
      <div class="pairlog">${all.filter(d => (d.member_id === p.from && d.other_id === p.to) || (d.member_id === p.to && d.other_id === p.from)).sort(newest("tx_date")).slice(0, 6)
        .map(d => `<div><span>${esc(shortDate(parseYmd(d.tx_date)))} · ${esc(memberName(d.member_id))} ${d.action === "pay" ? "ออกให้" : "คืน"} ${esc(memberName(d.other_id))}${d.note ? " · " + esc(d.note) : ""}</span><span class="num">${baht(d.amount)}</span></div>`).join("")}</div>
      <div class="dcard-sub"><span>${esc(memberName(p.from))} ต้องคืน ${esc(memberName(p.to))} อีก <b class="num">${baht(p.amount)}</b></span><button type="button" class="iconlink" data-settle="${esc(p.from)}|${esc(p.to)}|${p.amount}">บันทึกคืนเงิน</button></div></div>`; }).join("")
    : `<div class="card empty">ไม่มีใครค้างคืนกัน 🎉<br><button class="btn btn-soft btn-sm" type="button" data-new-debt="advance" style="margin-top:10px">+ บันทึกออกให้ก่อน</button></div>`;
  divChart($("chartAdvNet"), $("tipAdvNet"), { labels: state.members.map(m => m.display_name), values: state.members.map(m => round2(A.pos[m.id] || 0)), emptyText: "ทุกคนเคลียร์กันหมดแล้ว",
    tip: (i) => { const m = state.members[i], v = A.pos[m.id] || 0; return `<b>${esc(m.display_name)}</b><span>${v > 0 ? `คนอื่นค้างคืน <b class="num">${bahtR(v)}</b>` : v < 0 ? `ต้องคืนคนอื่น <b class="num">${bahtR(-v)}</b>` : "เคลียร์แล้ว"}</span>`; } });
  // แต่ละคน: ออกให้คนอื่นไปก่อนเท่าไร + คืนคนอื่นไปแล้วเท่าไร (อยู่ในแท่งเดียวกัน พร้อมยอดรวม)
  const paid = state.members.map(m => all.filter(d => d.action === "pay" && d.member_id === m.id).reduce((a, d) => a + +d.amount, 0));
  const back = state.members.map(m => all.filter(d => d.action === "settle" && d.member_id === m.id).reduce((a, d) => a + +d.amount, 0));
  barChart($("chartAdv"), $("tipAdv"), { labels: state.members.map(m => m.display_name), stacked: true, emptyText: "ยังไม่มีรายการ", totalLabels: true,
    series: [{ color: "var(--st-personal)", values: paid }, { color: "var(--income)", values: back }],
    tip: (i) => `<b>${esc(state.members[i].display_name)}</b><span>ออกให้คนอื่นก่อน <b class="num">${baht(paid[i])}</b></span><span>คืนคนอื่นไปแล้ว <b class="num">${baht(back[i])}</b></span><span>รวม <b class="num">${baht(paid[i] + back[i])}</b></span>` });
  $("avList").innerHTML = [...inP].sort(newest("tx_date")).map(debtRow).join("") || `<div class="empty">ไม่มีรายการในช่วงนี้</div>`;
}
function lastAdvanceNote(p) {
  const d = (state.data.debts || []).filter(x => x.kind === "advance" && x.action === "pay" && x.member_id === p.to && x.other_id === p.from).sort(newest("tx_date"))[0];
  return d ? `ล่าสุด: ${d.note || "ออกให้ก่อน"} (${shortDate(parseYmd(d.tx_date))})` : "";
}
function renderHeat(P, r, txs) {
  const box = $("heatBox"), per = {};
  txs.filter(t => t.type === "expense").forEach(t => per[t.tx_date] = (per[t.tx_date] || 0) + +t.amount);
  const vals = Object.values(per).sort((a, b) => a - b), q = (p) => vals.length ? vals[Math.min(vals.length - 1, Math.floor(p * vals.length))] : 0;
  const steps = [q(.25), q(.5), q(.75)], level = (v) => !v ? 0 : v <= steps[0] ? 1 : v <= steps[1] ? 2 : v <= steps[2] ? 3 : 4;
  const shade = (l) => l ? `color-mix(in srgb,var(--expense) ${[0, 22, 42, 66, 92][l]}%,var(--surface-2))` : "var(--surface-2)";
  const tStr = ymd(today0());
  $("secHeat").classList.toggle("hidden", P === "all");
  if (P === "all") return;
  const scale = `<div class="heat-scale">น้อย ${[0, 1, 2, 3, 4].map(l => `<i style="background:${shade(l)}"></i>`).join("")} มาก</div>`;
  if (P === "month") {
    $("heatTitle").textContent = "ปฏิทินการใช้จ่าย";
    let h = WD.map(w => `<div class="hd">${w}</div>`).join("");
    for (let i = 0; i < r.start.getDay(); i++) h += "<div></div>";
    eachDay(r.start, r.end, d => { const k = ymd(d), v = per[k] || 0, l = level(v);
      h += `<button type="button" class="hc${k === tStr ? " today" : ""}" data-heat="${k}" style="background:${shade(l)};${l >= 3 ? "color:#fff" : ""}" aria-label="${esc(dayLabel(k))} ใช้ ${bahtR(v)}">${d.getDate()}${v ? `<small class="num">${shortNum(v)}</small>` : ""}</button>`; });
    box.innerHTML = `<div class="heat">${h}</div>${scale}`;
  } else {
    $("heatTitle").textContent = "ปฏิทินการใช้จ่ายทั้งปี";
    const start = addDays(r.start, -r.start.getDay()), cs = 13, gap = 3, cols = Math.ceil(daysBetween(start, r.end) / 7);
    const W = 26 + cols * (cs + gap), H = 18 + 7 * (cs + gap);
    let g = "", lastM = -1;
    for (let c = 0; c < cols; c++) for (let w = 0; w < 7; w++) {
      const d = addDays(start, c * 7 + w); if (d < r.start || d > r.end) continue;
      const k = ymd(d), v = per[k] || 0;
      if (w === 0 || d.getDate() === 1) { if (d.getMonth() !== lastM && d.getDate() <= 7) { lastM = d.getMonth(); g += `<text x="${26 + c * (cs + gap)}" y="11" font-size="10" fill="var(--muted)">${monthShort(d)}</text>`; } }
      g += `<rect class="hit" data-heat="${k}" x="${26 + c * (cs + gap)}" y="${18 + w * (cs + gap)}" width="${cs}" height="${cs}" rx="3" style="fill:${shade(level(v))}${k === tStr ? ";stroke:var(--brand);stroke-width:1.5" : ""}"><title>${dayLabel(k)} ${bahtR(v)}</title></rect>`;
    }
    ["จ", "พ", "ศ"].forEach((t, i) => g += `<text x="0" y="${18 + (i * 2 + 1) * (cs + gap) + 10}" font-size="9.5" fill="var(--muted)">${t}</text>`);
    box.innerHTML = `<div class="yheat"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${g}</svg></div>${scale}`;
  }
  const show = (k) => { const items = txs.filter(t => t.type === "expense" && t.tx_date === k).sort((a, b) => b.amount - a.amount);
    $("heatTip").innerHTML = `<b>${esc(dayLabel(k))}</b><span>ใช้ <b class="num">${bahtR(per[k] || 0)}</b></span>` + items.slice(0, 3).map(t => `<span>${catIcon("expense", t.category)} ${esc(t.note || t.category)} ${bahtR(t.amount)}</span>`).join(""); };
  box.querySelectorAll("[data-heat]").forEach(el => { el.addEventListener("click", () => openDayDetail(el.dataset.heat)); el.addEventListener("mouseenter", () => show(el.dataset.heat)); });
  $("heatTip").innerHTML = "<span>แตะวันเพื่อดูว่าวันนั้นใช้จ่ายอะไรบ้าง</span>";
}
function renderList(S) {
  const f = state.filter, q = ($("ioSearch").value || "").trim().toLowerCase(), wf = $("ioWhoFilter").value || "all";
  const wsel = $("ioWhoFilter"), wcur = wsel.value;
  wsel.innerHTML = `<option value="all">ทุกคน</option>` + state.members.map(m => `<option value="${esc(m.id)}">${esc(m.display_name)}</option>`).join("") + `<option value="shared">ใช้ร่วมกัน/ของบ้าน</option>`;
  wsel.value = [...wsel.options].some(o => o.value === wcur) ? wcur : "all";
  const list = [...S.txs].filter(t => f === "all" || (f === "shared" ? t.scope === "shared" : t.type === f))
    .filter(t => wf === "all" || (wf === "shared" ? t.scope === "shared" : t.scope !== "shared" && t.member_id === wf))
    .filter(t => !q || [t.note, t.category, memberName(t.member_id), String(t.amount), String(Math.round(t.amount))].some(x => String(x || "").toLowerCase().includes(q)))
    .sort(newest("tx_date"));
  const shown = list.slice(0, 400), sumIn = list.filter(t => t.type === "income").reduce((a, t) => a + +t.amount, 0), sumOut = list.filter(t => t.type === "expense").reduce((a, t) => a + +t.amount, 0);
  $("listCount").textContent = `${list.length} รายการ${sumOut ? ` · จ่าย ${bahtR(sumOut)}` : ""}${sumIn ? ` · รับ ${bahtR(sumIn)}` : ""}`;
  $("fullList").innerHTML = (ledgerHTML(shown) || `<div class="empty">ไม่มีรายการตามที่เลือกในช่วงนี้</div>`)
    + (list.length > shown.length ? `<div class="empty">แสดง ${shown.length} จาก ${list.length} รายการ เลือกช่วงเวลาให้แคบลงเพื่อดูเพิ่ม</div>` : "");
}
$("ioSearch").addEventListener("input", () => { clearTimeout($("ioSearch")._t); $("ioSearch")._t = setTimeout(renderIO, 200); });
$("ioWhoFilter").addEventListener("change", renderIO);
document.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => {
  state.filter = b.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
  renderIO();
});
document.querySelectorAll("[data-period]").forEach(b => b.onclick = () => { state.period = b.dataset.period; renderAll(); });
$("btnPrev").onclick = () => shiftAnchor(-1);
(() => { // ปัดซ้าย/ขวาที่ช่องวันที่ เพื่อเลื่อนเดือนเร็ว ๆ
  const el = document.querySelector(".month"); let x0 = null, y0 = null;
  el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); shiftAnchor(dx < 0 ? 1 : -1); }
  });
})();
$("inJump").addEventListener("click", (e) => { try { e.target.showPicker(); } catch (_) {} });
$("inJump").addEventListener("change", () => { if ($("inJump").value) { state.anchor = parseYmd($("inJump").value); renderAll(); } });
document.querySelectorAll("[data-io-period]").forEach(b => b.onclick = () => { state.ioPeriod = b.dataset.ioPeriod; renderAll(); });
$("btnNext").onclick = () => shiftAnchor(1);

/* =========================================================
   กู้ยืม / ออกให้ก่อน
   ========================================================= */
const debtWho = (d) => d.member_id ? memberName(d.member_id) : (d.member_name || "ไม่ระบุ");
const debtOther = (d) => d.other_id ? memberName(d.other_id) : d.other_name;
// การให้ยืม: จัดกลุ่มตามคนกู้ (คนในบ้านหรือคนนอก) และแยกยอดค้างตามบัญชีที่ให้ยืมออกไป
const borrowerKey = (d) => d.member_id ? "m:" + d.member_id : "n:" + (d.member_name || "ไม่ระบุ");
function loanBook(list = state.data.debts || []) {
  const groups = {};
  list.filter(d => d.kind === "loan").forEach(d => {
    const key = borrowerKey(d);
    const g = groups[key] ||= { key, borrower: debtWho(d), memberId: d.member_id || null, borrowed: 0, repaid: 0, accts: {}, items: [] };
    if (d.action === "borrow") g.borrowed += +d.amount; else g.repaid += +d.amount;
    g.items.push(d);
    (state.data.moves || []).filter(m => m.debt_id === d.id).forEach(m => { const k = acctKey(m.account_id); g.accts[k] = (g.accts[k] || 0) + (m.kind === "loan_out" ? +m.amount : -m.amount); });
  });
  return Object.values(groups).map(g => ({ ...g, left: round2(g.borrowed - g.repaid) })).sort((a, b) => b.left - a.left);
}
function advanceBook(list = state.data.debts || []) {
  const owe = {}; // owe["A|B"] = A ต้องคืน B
  list.filter(d => d.kind === "advance" && d.member_id && d.other_id).forEach(d => {
    if (d.action === "pay") { const k = d.other_id + "|" + d.member_id; owe[k] = (owe[k] || 0) + +d.amount; }
    else { const k = d.member_id + "|" + d.other_id; owe[k] = (owe[k] || 0) - +d.amount; }
  });
  const pairs = [], seen = new Set();
  Object.keys(owe).forEach(k => {
    const [a, b] = k.split("|"), pk = [a, b].sort().join("|"); if (seen.has(pk)) return; seen.add(pk);
    const net = round2((owe[a + "|" + b] || 0) - (owe[b + "|" + a] || 0));
    if (Math.abs(net) > 0.004) pairs.push(net > 0 ? { from: a, to: b, amount: net } : { from: b, to: a, amount: -net });
  });
  const pos = {}; state.members.forEach(m => pos[m.id] = 0);
  pairs.forEach(p => { if (p.to in pos) pos[p.to] += p.amount; if (p.from in pos) pos[p.from] -= p.amount; });
  return { pairs: pairs.sort((x, y) => y.amount - x.amount), pos };
}
function renderDebtSummary() {
  let html = "";
  if (feat("savings")) {
    const goals = state.data.goals || [], accts = acctList().map(a => ({ a, bal: acctBalance(a.id), lent: acctLent(a.id).reduce((x, l) => x + l.amt, 0) }))
      .sort((x, y) => y.bal - x.bal), sv = accts.reduce((x, r) => x + r.bal, 0), pos = accts.reduce((x, r) => x + Math.max(0, r.bal), 0);
    const SV_COLORS = ["#2F7FC1", "#16805F", "#D08A1E", "#8456C4", "#1F9A8E", "#C2612D", "#C23A4A", "#5E8C3A", "#9C6B4E", "#7B8794"];
    let acc = 0; const stops = accts.filter(r => r.bal > 0).map((r, i) => { const s0 = acc; acc += r.bal / pos * 100; return `${SV_COLORS[accts.indexOf(r) % SV_COLORS.length]} ${s0.toFixed(2)}% ${acc.toFixed(2)}%`; }).join(",");
    const shared = feat("personal") ? (state.data.paccts || []).filter(a => a.shared) : [];
    html += `<div class="dcard" role="button" tabindex="0" data-goto-io="save"><div class="dcard-h"><b>🎯 เงินในบัญชีรวม</b><span class="muted" style="font-size:12.5px">${accts.length} บัญชี · รวมบัญชีรายรับรายจ่าย</span></div>
      ${accts.length ? `<div class="donut-wrap sv-donut">
        <div class="donut" style="background:${pos > 0 ? `conic-gradient(${stops})` : "var(--surface-2)"}" role="img" aria-label="สัดส่วนเงินในแต่ละบัญชีเงินเก็บ"><div class="donut-center"><div>รวม<b class="num">${signed(Math.round(sv))}</b></div></div></div>
        <div class="legend">${accts.map((r, i) => `<div><i style="background:${SV_COLORS[i % SV_COLORS.length]}"></i><span>${esc(r.a.emoji)} ${esc(r.a.name)}${r.lent > 0 ? ` <span class="lent-tag">มีคนยืม</span>` : ""}</span><b class="num">${pos > 0 && r.bal > 0 ? Math.round(r.bal / pos * 100) : 0}%</b></div>`).join("")}</div></div>
      <div class="sv-rows">${accts.map((r, i) => `<div class="dcard-sub"><span><i class="sv-dot" style="background:${SV_COLORS[i % SV_COLORS.length]}"></i>${esc(r.a.emoji)} ${esc(r.a.name)}${r.a.main ? ` <small class="muted">(รายรับ − รายจ่าย)</small>` : ""}</span><span class="num"><b style="color:${r.bal < 0 ? "var(--expense)" : "var(--ink)"}">${signed(round2(r.bal))}</b>${r.lent > 0 ? ` <small class="muted">(ให้ยืมอยู่ ${bahtR(r.lent)})</small>` : ""}</span></div>`).join("")}
        <div class="dcard-sub sv-total"><span>รวมทุกบัญชี</span><b class="num" style="color:var(--bill)">${signed(round2(sv))}</b></div></div>`
      : `<div class="dcard-sub"><span>ยังไม่มีบัญชีเงินเก็บ</span></div>`}
      ${goals.slice(0, 3).map(g => { const p = Math.max(0, Math.min(100, goalSaved(g) / g.target * 100)); return `<div class="dcard-sub"><span>${esc(g.emoji)} ${esc(g.name)}</span><span class="num">${Math.round(p)}%</span></div><div class="track" style="height:6px;margin-top:4px"><i style="width:${p.toFixed(1)}%;background:var(--bill)"></i></div>`; }).join("")}
      ${shared.length ? `<div class="sv-shared"><div class="subhead">👀 บัญชีส่วนตัวที่แชร์ให้ดู <small class="muted">(ไม่นับรวมยอดบ้าน)</small></div>
        ${shared.map(a => { const o = state.members.find(m => m.id === a.member_id); return `<div class="dcard-sub"><span>${o ? avatarHTML(o) : ""}${esc(a.emoji || "🔒")} ${esc(a.name)} <small class="muted">· ${esc(o?.display_name || "สมาชิก")}</small></span><b class="num">${signed(round2(paBalance(a.id)))}</b></div>`; }).join("")}
        <div class="dcard-sub sv-total"><span>รวมที่แชร์</span><b class="num">${signed(round2(shared.reduce((x, a) => x + paBalance(a.id), 0)))}</b></div></div>` : ""}</div>`;
  }
  if (feat("loans")) {
    const L = loanBook(), tot = L.reduce((a, g) => a + Math.max(0, g.left), 0), open = L.filter(g => g.left > 0.004);
    html += `<div class="dcard" role="button" tabindex="0" data-goto-io="loan"><div class="dcard-h"><b>🏦 มีคนยืมอยู่ ค้างคืน</b><b class="num" style="color:${tot ? "var(--shift)" : "var(--income)"}">${bahtR(tot)}</b></div>
      ${open.slice(0, 3).map(g => `<div class="dcard-sub"><span>👤 ${esc(g.borrower)}</span><span class="num">ค้าง ${bahtR(g.left)} / ${bahtR(g.borrowed)}</span></div>
        <div class="track" style="height:6px;margin-top:4px"><i style="width:${Math.min(100, g.repaid / g.borrowed * 100).toFixed(1)}%;background:var(--bill)"></i></div>`).join("") || `<div class="dcard-sub"><span>ไม่มีใครค้างคืน 🎉</span></div>`}</div>`;
  }
  if (feat("advances") && !solo()) {
    const A = advanceBook(), tot = A.pairs.reduce((a, p) => a + p.amount, 0);
    html += `<div class="dcard" role="button" tabindex="0" data-goto-io="adv"><div class="dcard-h"><b>🤝 ออกให้ก่อน ค้างคืน</b><b class="num" style="color:${tot ? "var(--st-personal)" : "var(--income)"}">${bahtR(tot)}</b></div>
      ${A.pairs.slice(0, 3).map(p => `<div class="dcard-sub"><span>${esc(memberName(p.from))} → ${esc(memberName(p.to))}</span><span class="num">${bahtR(p.amount)}</span></div>`).join("") || `<div class="dcard-sub"><span>ไม่มีใครค้างคืนกัน</span></div>`}</div>`;
  }
  $("debtSummary").innerHTML = html;
}
document.addEventListener("click", (e) => { const g = e.target.closest("[data-goto-io]"); if (g) { state.ioView = g.dataset.gotoIo; setTab("list"); } });
const debtRow = (d) => {
  const loan = d.kind === "loan", inbound = d.action === "borrow" || d.action === "pay";
  const icon = loan ? (d.action === "borrow" ? "🏦" : "↩️") : (d.action === "pay" ? "🤝" : "↩️");
  const accts = loan ? (state.data.moves || []).filter(m => m.debt_id === d.id).map(m => `${acctName(m.account_id)} ${bahtR(m.amount)}`).join(", ") || d.other_name : "";
  const title = loan ? (d.action === "borrow" ? `${debtWho(d)} ยืมเงิน` : `${debtWho(d)} คืนเงิน`)
    : (d.action === "pay" ? `${debtWho(d)} ออกให้ ${debtOther(d)}` : `${debtWho(d)} คืน ${debtOther(d)}`);
  const color = loan ? (inbound ? "var(--shift)" : "var(--bill)") : (inbound ? "var(--st-personal)" : "var(--income)");
  const canDel = d.created_by === state.user.id || can("tx_all");
  return `<div class="row${canDel ? " tap" : ""}" ${canDel ? `data-edit-debt="${esc(d.id)}" role="button" tabindex="0"` : ""}><div class="cat-ic" style="background:color-mix(in srgb,${color} 16%,var(--surface))" aria-hidden="true">${icon}</div>
    <div class="what"><b>${esc(title)}</b><span>${esc(dayLabel(d.tx_date))}${loan && accts ? " · " + esc(accts) : ""}${d.note ? " · " + esc(d.note) : ""}</span></div>
    <div class="amt num" style="color:${color}">${baht(d.amount)}</div>
    ${canDel ? `<button class="del" type="button" data-del-debt="${esc(d.id)}" aria-label="ลบรายการ">×</button>` : "<span></span>"}</div>`;
};
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-del-debt]"); if (!b) return;
  if (!confirm("ลบรายการนี้?")) return;
  try { await api.deleteDebt(b.dataset.delDebt); toast("ลบรายการแล้ว"); await reload(); } catch (err) { toast(friendlyError(err)); }
});

function renderHome() {
  $("txtInvite").textContent = state.family.invite_code;
  $("txtMemberCount").textContent = `${state.members.length} คน`;
  $("txtEmail").textContent = `เข้าสู่ระบบด้วย ${state.user.email}`;
  const permText = (m) => { if (m.role === "owner") return "ทำได้ทุกอย่าง";
    const on = PERMS.filter(([k, , d]) => { const v = (m.permissions || {})[k]; return v === undefined ? d : v; }).map(x => x[1].split(" (")[0]);
    return on.length ? "ได้สิทธิ์: " + on.join(" · ") : "แก้ได้เฉพาะข้อมูลตัวเอง"; };
  const canOrder = isOwner() || can("family"), nM = state.members.length;
  $("memberList").innerHTML = state.members.map((m, i) => `
    <div class="member" style="align-items:flex-start"><div class="l" style="align-items:flex-start">
      ${canOrder && nM > 1 ? `<div class="mv-col"><button type="button" class="mv-btn" data-mv-member="${i}|-1" ${i === 0 ? "disabled" : ""} aria-label="เลื่อน ${esc(m.display_name)} ขึ้น">▲</button><span class="mv-no num">${i + 1}</span><button type="button" class="mv-btn" data-mv-member="${i}|1" ${i === nM - 1 ? "disabled" : ""} aria-label="เลื่อน ${esc(m.display_name)} ลง">▼</button></div>` : ""}
      ${avatarHTML(m, "avatar")}<div><b>${esc(m.display_name)}</b>${m.id === state.me.id ? ` <small class="muted">(คุณ)</small>` : ""}
      <div class="muted" style="font-size:12.5px;line-height:1.4">${isChild(m) ? `🎒 เด็ก · บันทึกเงินไปโรงเรียนในแท็บเงินเดือน${m.user_id ? "" : " · ไม่มีบัญชีเข้าระบบ"}` : esc(permText(m))}</div></div></div>
    <div style="display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:6px"><span class="badge${isChild(m) ? " kid" : ""}">${m.role === "owner" ? "เจ้าของบ้าน" : isChild(m) ? "เด็ก" : "ผู้ใหญ่"}</span>
      ${isOwner() && m.role !== "owner" && m.user_id ? `<button type="button" class="iconlink" style="margin:0" data-kind="${esc(m.id)}|${isChild(m) ? "adult" : "child"}">${isChild(m) ? "👤 เป็นผู้ใหญ่" : "🎒 เป็นเด็ก"}</button>` : ""}
      ${isOwner() && m.role !== "owner" && !isChild(m) ? `<button type="button" class="iconlink" style="margin:0" data-perms="${esc(m.id)}">⚙️ สิทธิ์</button>` : ""}${isOwner() && m.role !== "owner" ? `<button type="button" class="rm-btn" style="margin:0" data-rm-member="${esc(m.id)}" aria-label="ลบ ${esc(m.display_name)} ออกจากบ้าน">ลบ</button>` : ""}</div></div>`).join("");
  $("addKidRow").classList.toggle("hidden", !isOwner());
  const canFam = can("family");
  $("featHint").textContent = canFam ? "ปิดฟังก์ชันที่ไม่ใช้ เมนูและหัวข้อนั้นจะถูกซ่อนสำหรับทุกคนในบ้าน" : "เฉพาะเจ้าของบ้านหรือผู้ได้สิทธิ์ที่เปิด–ปิดได้";
  $("featList").innerHTML = FEATURES.map(([k, name, desc]) => `<div class="perm-row"><div><b>${esc(name)}</b><small>${esc(desc)}</small></div>
    <button type="button" class="switch brand" role="switch" aria-checked="${feat(k)}" aria-label="${esc(name)}" data-feat="${k}" ${canFam ? "" : "disabled"}></button></div>`).join("");
}
$("soloMoveBtn").onclick = async () => {
  const list = (state.data.txs || []).filter(t => t.scope === "shared" && t.category !== SAVE_CAT && !isBillCat(t.category));
  if (!list.length || !confirm(`ย้ายรายการ "ใช้ร่วมกัน / ของบ้าน" ${list.length} รายการ เป็นของ ${state.me.display_name}?`)) return;
  const btn = $("soloMoveBtn"); btn.disabled = true;
  try { for (const t of list) await api.updateTx(t.id, { scope: "personal", member_id: state.me.id }); toast(`ย้ายแล้ว ${list.length} รายการ`); await reload(); }
  catch (err) { toast(friendlyError(err)); } finally { btn.disabled = false; }
};
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-feat]"); if (!b || b.disabled) return;
  const features = { ...(state.family.features || {}) }; features[b.dataset.feat] = !feat(b.dataset.feat);
  b.setAttribute("aria-checked", features[b.dataset.feat]); b.disabled = true;
  try { await api.updateFamily(state.family.id, { features }); await refreshFamily(); toast("บันทึกแล้ว"); }
  catch (err) { toast(/features/.test(String(err.message || err)) ? "ให้รัน schema_phase7.sql ก่อน" : friendlyError(err)); renderAll(); }
});
let permTarget = null;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-perms]"); if (!b) return;
  permTarget = state.members.find(m => m.id === b.dataset.perms); if (!permTarget) return;
  $("permTitle").textContent = `สิทธิ์ของ ${permTarget.display_name}`; $("permErr").textContent = "";
  $("permList").innerHTML = PERMS.map(([k, name, d]) => { const v = (permTarget.permissions || {})[k];
    return `<div class="perm-row"><div><b>${esc(name)}</b></div><button type="button" class="switch brand" role="switch" aria-checked="${v === undefined ? d : !!v}" aria-label="${esc(name)}" data-perm-key="${k}"></button></div>`; }).join("");
  openSheet("sheetPerms");
});
$("permList").addEventListener("click", (e) => { const b = e.target.closest("[data-perm-key]"); if (b) b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true"); });
$("formPerms").onsubmit = async (e) => {
  e.preventDefault(); const perms = {};
  $("permList").querySelectorAll("[data-perm-key]").forEach(b => perms[b.dataset.permKey] = b.getAttribute("aria-checked") === "true");
  const btn = $("btnSavePerms"); btn.disabled = true;
  try { await api.setPermissions(permTarget.id, perms); closeSheet("sheetPerms"); toast("บันทึกสิทธิ์แล้ว"); await refreshFamily(); }
  catch (err) { $("permErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-rm-member]"); if (!b) return;
  const name = memberName(b.dataset.rmMember);
  if (!confirm(`ลบ “${name}” ออกจากบ้าน?\n\nข้อมูลส่วนตัวของ ${name} (รายรับรายจ่ายส่วนตัว วันทำงาน เงินเดือน รูปสลิป) จะถูกลบถาวร\nรายจ่าย “ใช้ร่วมกัน” ที่เคยบันทึกจะย้ายมาเป็นของคุณ`)) return;
  b.disabled = true;
  try {
    await api.removeMember(state.family.id, b.dataset.rmMember);
    if (state.salMember === b.dataset.rmMember) state.salMember = "all";
    toast(`ลบ ${name} ออกจากบ้านแล้ว`); await refreshFamily(); await reload();
  } catch (err) { toast(friendlyError(err)); b.disabled = false; }
});
$("btnCopyInvite").onclick = async () => {
  try { await navigator.clipboard.writeText(state.family.invite_code); toast("คัดลอกรหัสเชิญแล้ว"); }
  catch { toast(`รหัสเชิญ: ${state.family.invite_code}`); }
};
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-del]"); if (!b) return;
  if (!confirm(delTxMsg(b.dataset.del))) return;
  try { await deleteTxCascade(b.dataset.del); toast("ลบรายการแล้ว"); await reload(); }
  catch (err) { toast(friendlyError(err)); }
});

function setTab(tab) {
  state.tab = tab;
  window.scrollTo({ top: 0 });
  renderAll();
}
document.querySelectorAll(".nav [data-tab]").forEach(b => b.onclick = () => setTab(b.dataset.tab));
document.addEventListener("click", (e) => { const g = e.target.closest("[data-goto]"); if (g) setTab(g.dataset.goto); });

/* =========================================================
   งบส่วนตัว
   ========================================================= */
function defaultBudgetRange(M) {
  const st = feat("salary") ? settingsFor(state.me.id, ymd(M)) : null;
  return st ? cycleRangeFor(state.me.id, M, { ...DEFAULT_PAY, ...st }) : { start: monthStart(M), end: new Date(M.getFullYear(), M.getMonth() + 1, 0) };
}
function budgetInfo(M) {
  const mStr = ymd(M), rows = (state.data.budgets || []).filter(b => b.member_id === state.me.id)
    .sort((a, b) => String(b.cycle_month).localeCompare(String(a.cycle_month)));
  const exact = rows.find(b => String(b.cycle_month).slice(0, 10) === mStr), prev = rows.find(b => String(b.cycle_month).slice(0, 10) <= mStr);
  if (!prev) return null;
  const r = exact ? { start: parseYmd(exact.start_date), end: parseYmd(exact.end_date) } : defaultBudgetRange(M);
  return { amount: +prev.amount, ...r, inherited: !exact, from: parseYmd(prev.cycle_month) };
}
/* ---------- บัญชีส่วนตัว ---------- */
const paBalance = (id) => round2((state.data.pmoves || []).filter(m => m.account_id === id).reduce((a, m) => a + (m.kind === "deposit" ? +m.amount : -m.amount), 0));
const myPAccts = () => (state.data.paccts || []).filter(a => a.member_id === state.me.id);
let openPa = null;
function paCard(a, mine) {
  const bal = paBalance(a.id), owner = state.members.find(m => m.id === a.member_id);
  // รายการฝาก/ถอนแสดงใต้บัญชีเลย (ล่าสุด 5 รายการ) · แตะ "ดูทั้งหมด" หรือหัวการ์ดเพื่อดูครบ · มียอดคงเหลือหลังแต่ละรายการ
  const all = (state.data.pmoves || []).filter(m => m.account_id === a.id)
    .sort((x, y) => String(x.move_date).slice(0, 10).localeCompare(String(y.move_date).slice(0, 10)) || String(x.created_at || "").localeCompare(String(y.created_at || "")));
  let run = 0; const after = {}; all.forEach(m => { run = round2(run + (m.kind === "deposit" ? +m.amount : -m.amount)); after[m.id] = run; });
  const rows = all.slice().reverse(), full = openPa === a.id, show = full ? rows.slice(0, 200) : rows.slice(0, 5);
  let lastDay = "", body = "";
  for (const m of show) { const d = String(m.move_date).slice(0, 10), dep = m.kind === "deposit";
    if (d !== lastDay) { lastDay = d; body += `<div class="dmv-day">${esc(dayLabel(d))}</div>`; }
    body += `<div class="dmv-row"><div class="dmv-ic ${dep ? "ok" : "bad"}" aria-hidden="true">${dep ? "⬇️" : "⬆️"}</div>
      <div class="dmv-main"><div class="dmv-t">${dep ? "ฝาก" : "ถอน"}</div><div class="dmv-m">${[m.note ? esc(m.note) : "", m.slip_path ? `<a href="#" data-pm-slip="${esc(m.id)}">🧾 สลิป</a>` : ""].filter(Boolean).join(" · ") || "&nbsp;"}</div></div>
      <div class="dmv-r"><b class="num ${dep ? "ok" : "bad"}">${dep ? "+" : "−"}${baht(m.amount)}</b><small class="num">คงเหลือ ${bahtR(after[m.id])}</small>
        ${mine ? `<button class="dmv-del" type="button" data-pm-del="${esc(m.id)}" aria-label="ลบรายการ">✕</button>` : ""}</div></div>`; }
  const more = rows.length > 5 ? `<button class="linkbtn pa-more" type="button" data-pa-open="${esc(a.id)}">${full ? "ย่อ" : `ดูทั้งหมด (${rows.length} รายการ)`}</button>` : "";
  return `<div class="acct"><div class="acct-h" role="button" tabindex="0" data-pa-open="${esc(a.id)}" style="cursor:pointer">
    <div class="goal-e" aria-hidden="true">${esc(a.emoji || "🔒")}</div>
    <div style="flex:1;min-width:0"><b>${esc(a.name)}</b><small>${mine ? (a.shared ? "👀 คนในบ้านดูได้" : "🔒 ส่วนตัว เห็นคนเดียว") : `ของ ${esc(owner?.display_name || "สมาชิก")} · ดูได้อย่างเดียว`}</small></div>
    ${!mine && owner ? avatarHTML(owner) : ""}<div class="acct-bal"><b class="num">${signed(Math.round(bal))}</b></div></div>
    ${mine ? `<div class="goal-actions"><button class="btn btn-primary btn-sm" type="button" data-pa-dep="${esc(a.id)}">ฝาก</button><button class="btn btn-ghost btn-sm" type="button" data-pa-wd="${esc(a.id)}">ถอน</button><button class="btn btn-ghost btn-sm" type="button" data-pa-edit="${esc(a.id)}">แก้ไข</button></div>` : ""}
    <div class="pa-hist"><div class="pa-hist-h">รายการฝาก / ถอน</div>${rows.length ? `<div class="dmv">${body}</div>${more}` : `<div class="muted" style="padding:6px 0;font-size:13px">ยังไม่มีรายการ · กด ฝาก หรือ ถอน แล้วจะขึ้นที่นี่</div>`}</div></div>`;
}
function renderPAccts() {
  const list = myPAccts(), tot = list.reduce((a, x) => a + paBalance(x.id), 0);
  $("paTotal").textContent = signed(Math.round(tot));
  $("paPill").textContent = `${list.length} บัญชี · แชร์ ${list.filter(a => a.shared).length}`;
  $("paList").innerHTML = list.map(a => paCard(a, true)).join("") || `<div class="card empty">ยังไม่มีบัญชีส่วนตัว<br><button class="btn btn-soft btn-sm" type="button" style="margin-top:10px" onclick="openAcctSheet(null, true)">+ เพิ่มบัญชีส่วนตัว</button></div>`;
}
document.querySelectorAll("[data-p-view]").forEach(b => b.onclick = () => { state.pView = b.dataset.pView; renderAll(); });
document.addEventListener("click", async (e) => {
  const o = e.target.closest("[data-pa-open]"); if (o) { openPa = openPa === o.dataset.paOpen ? null : o.dataset.paOpen; state.tab === "personal" ? renderPAccts() : renderSavings(); }
  const dp = e.target.closest("[data-pa-dep]"); if (dp) openMoney({ kind: "deposit", personal: dp.dataset.paDep });
  const wd = e.target.closest("[data-pa-wd]"); if (wd) openMoney({ kind: "withdraw", personal: wd.dataset.paWd });
  const ed = e.target.closest("[data-pa-edit]"); if (ed) openAcctSheet(ed.dataset.paEdit, true);
  const sl = e.target.closest("[data-pm-slip]"); if (sl) { e.preventDefault(); const m = state.data.pmoves.find(x => x.id === sl.dataset.pmSlip); if (m) openSlip(m.slip_path, state.me.id, parseYmd(m.move_date)); }
  const dl = e.target.closest("[data-pm-del]"); if (dl) { if (!confirm("ลบรายการนี้?")) return; try { await api.deletePMove(dl.dataset.pmDel); toast("ลบแล้ว"); await reload(); } catch (err) { toast(friendlyError(err)); } }
});
$("btnPaNew").onclick = () => openAcctSheet(null, true);
$("btnPaMove").onclick = () => { const a = myPAccts()[0]; if (!a) return openAcctSheet(null, true); openMoney({ kind: "deposit", personal: a.id }); };
$("btnPClear").onclick = async () => {
  const M = monthStart(state.anchor), b = budgetInfo(M); if (!b) return;
  const s0 = ymd(b.start), e0 = ymd(b.end), n = myPersonalAll(s0, e0).length;
  if (!n) { toast("รอบนี้ยังไม่มีข้อมูล"); return; }
  if (!confirm(`ล้างข้อมูลการใช้ส่วนตัว ${n} รายการ ของรอบ ${shortDate(b.start)} – ${shortDate(b.end)}?\n(งบที่ตั้งไว้ยังอยู่ · กู้คืนไม่ได้)`)) return;
  try { await api.clearPSpends(state.me.id, s0, e0); toast("ล้างข้อมูลรอบนี้แล้ว"); await reload(); } catch (err) { toast(friendlyError(err)); }
};
// เงินส่วนตัว: ใช้บันทึกแยก (personal_spends) ไม่ปนกับรายรับรายจ่ายของบ้าน
const myPersonalAll = (s0, e0) => (state.data.pspends || []).filter(t => t.member_id === state.me.id && t.spend_date >= s0 && t.spend_date <= e0).map(t => ({ ...t, tx_date: String(t.spend_date).slice(0, 10) }));
const myPersonalSpend = (s0, e0) => myPersonalAll(s0, e0).filter(t => (t.kind || "spend") === "spend");
function renderPersonal() {
  if (!feat("personal") || !state.me) return;
  document.querySelectorAll("[data-p-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.pView === state.pView));
  $("pAccts").classList.toggle("hidden", state.pView !== "accts"); $("pDaily").classList.toggle("hidden", state.pView !== "daily");
  document.querySelector(".month").classList.toggle("hidden", state.pView === "accts");
  if (state.pView === "accts") return renderPAccts();
  const M = monthStart(state.anchor); let b = budgetInfo(M);
  $("pEmpty").classList.toggle("hidden", !!b); $("pMain").classList.toggle("hidden", !b);
  if (!b) return;
  const s0 = ymd(b.start), e0 = ymd(b.end), items = myPersonalSpend(s0, e0), byDay = {};
  const ins = myPersonalAll(s0, e0).filter(t => t.kind === "income"), extra = ins.reduce((a, t) => a + +t.amount, 0), inByDay = {};
  ins.forEach(t => (inByDay[t.tx_date] ||= []).push(t));
  b = { ...b, base: b.amount, amount: b.amount + extra };
  items.forEach(t => (byDay[t.tx_date] ||= []).push(t));
  const dayTotal = (k) => (byDay[k] || []).reduce((a, t) => a + +t.amount, 0);
  const len = daysBetween(b.start, b.end), ideal = b.amount / len, t0 = today0(), tStr = ymd(t0);
  const spent = items.reduce((a, t) => a + +t.amount, 0), spentToday = dayTotal(tStr), left = b.amount - spent;
  const before = t0 < b.start, after = t0 > b.end;
  $("pPeriod").textContent = `${shortDate(b.start)} – ${shortDate(b.end)}${b.inherited ? " · ใช้งบจากรอบก่อน" : ""}`;
  $("pBudget").textContent = bahtR(b.amount); $("pSpent").textContent = bahtR(spent);
  if (extra) $("pBudget").title = `งบ ${bahtR(b.base)} + เงินเข้า ${bahtR(extra)}`;
  if (before) {
    $("pToday").textContent = bahtR(ideal); $("pTodaySub").textContent = `ยังไม่ถึงรอบ เริ่ม ${shortDate(b.start)} · เฉลี่ยวันละ ${bahtR(ideal)}`;
    $("pLeft").textContent = bahtR(left); $("pPerDayLbl").textContent = "เฉลี่ยวันละ"; $("pPerDay").textContent = bahtR(ideal);
    $("pDaysLeft").textContent = len; $("pAvg").textContent = "—";
  } else if (after) {
    $("pToday").textContent = signed(Math.round(left)); $("pTodaySub").textContent = left >= 0 ? `จบรอบแล้ว เหลือเก็บ ${bahtR(left)} 🎉` : `จบรอบแล้ว ใช้เกินงบ ${bahtR(-left)}`;
    $("pLeft").textContent = signed(Math.round(left)); $("pPerDayLbl").textContent = "เฉลี่ยที่ใช้ต่อวัน"; $("pPerDay").textContent = bahtR(spent / len);
    $("pDaysLeft").textContent = 0; $("pAvg").textContent = bahtR(spent / len);
  } else {
    const daysLeft = daysBetween(t0, b.end), allowToday = (b.amount - (spent - spentToday)) / daysLeft, leftToday = allowToday - spentToday;
    const perAfter = daysLeft > 1 ? left / (daysLeft - 1) : null, elapsed = daysBetween(b.start, t0);
    $("pToday").textContent = signed(Math.round(leftToday));
    $("pToday").style.color = leftToday < 0 ? "#FFB3BB" : "";
    $("pTodaySub").textContent = `งบวันนี้ ${bahtR(allowToday)} · ใช้ไปแล้ว ${bahtR(spentToday)}${leftToday < 0 ? " · เกินงบวันนี้" : ""}`;
    $("pLeft").textContent = signed(Math.round(left));
    $("pPerDayLbl").textContent = perAfter !== null ? `ต่อจากพรุ่งนี้ วันละ (${daysLeft - 1} วัน)` : "วันสุดท้ายของรอบ";
    $("pPerDay").textContent = perAfter !== null ? signed(Math.round(perAfter)) : "—";
    $("pDaysLeft").textContent = daysLeft; $("pAvg").textContent = bahtR(spent / elapsed);
  }
  $("pIdealTxt").textContent = `งบเฉลี่ย ${bahtR(ideal)}/วัน`;
  const days = []; eachDay(b.start, b.end, d => days.push(d));
  const vals = days.map(d => dayTotal(ymd(d))), hi = days.findIndex(d => ymd(d) === tStr);
  barChart($("chartPDaily"), $("tipPDaily"), {
    labels: days.map(d => String(d.getDate())), stacked: true, refLine: ideal, hi: hi >= 0 ? hi : null, initialTip: hi >= 0 ? hi : null, emptyText: "ยังไม่มีการใช้เงินในรอบนี้",
    series: [{ color: "var(--income)", values: vals.map(v => Math.min(v, ideal)) }, { color: "var(--expense)", values: vals.map(v => Math.max(0, v - ideal)) }],
    tip: (i) => { const k = ymd(days[i]), v = vals[i]; return `<b>${esc(dayLabel(k))}</b><span>ใช้ <b class="num">${bahtR(v)}</b></span><span style="color:${v > ideal ? "var(--expense)" : "var(--income)"}">${v > ideal ? "เกินงบเฉลี่ย" : "อยู่ในงบ"} ${bahtR(Math.abs(v - ideal))}</span>`; }
  });
  let cum = 0; const actual = days.map(d => { cum += dayTotal(ymd(d)); return ymd(d) <= tStr ? round2(b.amount - cum) : null; });
  const plan = days.map((_, i) => round2(b.amount - ideal * (i + 1)));
  lineChart($("chartPBurn"), $("tipPBurn"), { labels: days.map(d => String(d.getDate())), initialTip: hi >= 0 ? hi : null,
    series: [{ color: "var(--muted)", values: plan, dash: true, noArea: true }, { color: "var(--brand)", values: actual.map(v => v === null ? null : Math.max(0, v)) }],
    tip: (i) => `<b>${esc(dayLabel(ymd(days[i])))}</b><span>ตามแผนเหลือ <b class="num">${bahtR(plan[i])}</b></span>${actual[i] !== null ? `<span>เหลือจริง <b class="num" style="color:${actual[i] >= plan[i] ? "var(--income)" : "var(--expense)"}">${signed(Math.round(actual[i]))}</b></span>` : ""}` });
  // รายละเอียดรายวัน (ล่าสุดก่อน)
  let run = b.amount; const runAfter = {}; days.forEach(d => { run -= dayTotal(ymd(d)); runAfter[ymd(d)] = run; });
  const shown = days.filter(d => ymd(d) <= tStr).reverse();
  $("pDays").innerHTML = shown.length ? shown.map(d => { const k = ymd(d), list = [...(byDay[k] || []), ...(inByDay[k] || [])].sort(newest("tx_date")), tot = dayTotal(k), isT = k === tStr;
    return `<div class="pday${isT ? " today" : ""}"><div class="pday-h"><b>${isT ? "วันนี้ · " : ""}${esc(dayLabel(k))}</b>
      <span class="num"><span class="${tot > ideal ? "over" : tot ? "under" : "muted"}">${tot ? "−" + bahtR(tot) : "—"}</span>${isT ? `<button type="button" class="iconlink" data-p-add="${k}">+ เพิ่ม</button>` : ""}</span></div>
      ${list.length ? `<div class="pday-items">${list.map(t => `<div role="button" tabindex="0" data-ps-edit="${esc(t.id)}" style="cursor:pointer"><span>${t.kind === "income" ? "💵" : catIcon("expense", t.category)} ${esc(t.note || t.category)}</span><span class="num" style="${t.kind === "income" ? "color:var(--income);font-weight:700" : ""}">${t.kind === "income" ? "+" : ""}${baht(t.amount)} ✎</span></div>`).join("")}</div>` : ""}
      <div class="pday-items"><div><span>${list.length ? "เหลือหลังวันนี้" : "ไม่ได้ใช้ · งบคงเหลือ"}</span><b class="num" style="color:${runAfter[k] < 0 ? "var(--expense)" : "var(--ink)"}">${signed(Math.round(runAfter[k]))}</b></div></div></div>`; }).join("")
    : `<div class="empty">ยังไม่ถึงรอบ</div>`;
}
function openBudget() {
  const M = monthStart(state.anchor), b = budgetInfo(M), def = defaultBudgetRange(M);
  $("budTitle").textContent = `งบใช้ส่วนตัว · รอบ ${monthLabel(M)}`;
  $("budHint").textContent = "ส่วนนี้เห็นได้เฉพาะคุณ · วันที่เริ่มต้นตั้งตามรอบเงินเดือนของคุณ แก้ได้ · รอบถัดไปจะใช้งบเดิมให้อัตโนมัติ";
  $("budAmount").value = b ? b.amount : ""; $("budStart").value = ymd(b ? b.start : def.start); $("budEnd").value = ymd(b ? b.end : def.end);
  $("budErr").textContent = ""; budPreview(); openSheet("sheetBudget");
}
function budPreview() {
  const a = +$("budAmount").value || 0, s0 = $("budStart").value, e0 = $("budEnd").value;
  if (!s0 || !e0 || e0 < s0) { $("budPreview").textContent = "เลือกช่วงวันที่ให้ถูกต้อง"; return; }
  const len = daysBetween(parseYmd(s0), parseYmd(e0));
  $("budPreview").textContent = `${len} วัน · ใช้ได้เฉลี่ยวันละ ${baht(round2(a / len))}`;
}
["budAmount", "budStart", "budEnd"].forEach(id => $(id).addEventListener("input", budPreview));
document.addEventListener("click", (e) => { if (e.target.closest("[data-open-budget]")) openBudget(); });

/* ---------- ปรับวันตัดรอบรายเดือน ---------- */
const thDate = (d) => d.toLocaleDateString("th-TH", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
function cyclePreview() {
  const r = state.cyc, endV = $("cycEnd").value;
  if (!endV || !r) { $("cycPreview").textContent = ""; return; }
  const end = parseYmd(endV), len = daysBetween(r.start, end), next = addDays(end, 1);
  $("cycPreview").textContent = len < 1 ? "" : `รอบนี้ ${len} วัน · รอบเดือนหน้าจะเริ่ม ${thDate(next)}`;
}
$("btnCycle").onclick = () => {
  const p = state.salPay, M = monthStart(state.anchor); if (!p?.range?.def) return;
  const r = p.range;
  state.cyc = { mid: state.salMember, M, start: r.start, def: r.def, custom: r.customEnd };
  $("cycTitle").textContent = `ปรับวันตัดรอบ · ${monthLabel(M)}`;
  $("cycHint").textContent = `ใช้เมื่อบริษัทตัดรอบไม่ตรงวันเดิมทุกเดือน (รอบยาวกว่า 31 วันได้) · วันเริ่มต่อจากวันตัดรอบของรอบก่อนให้เอง · ค่าปกติตามตั้งค่าเงินเดือน: ${shortDate(r.def.start)} – ${shortDate(r.def.end)}`;
  $("cycStart").textContent = thDate(r.start) + (r.fromPrev ? " (ต่อจากรอบก่อน)" : "");
  $("cycEnd").value = ymd(r.end); $("cycEnd").min = ymd(addDays(r.start, 1)); $("cycEnd").max = ymd(addDays(r.start, 45));
  $("btnCycleReset").classList.toggle("hidden", !r.customEnd);
  $("cycErr").textContent = ""; cyclePreview(); openSheet("sheetCycle");
};
$("cycEnd").addEventListener("input", cyclePreview);
$("formCycle").onsubmit = async (e) => {
  e.preventDefault();
  const c = state.cyc, v = $("cycEnd").value;
  if (!v) { $("cycErr").textContent = "เลือกวันตัดรอบ"; return; }
  const end = parseYmd(v), len = daysBetween(c.start, end);
  if (len < 2 || len > 46) { $("cycErr").textContent = "รอบต้องยาว 2–46 วัน นับจากวันเริ่ม"; return; }
  $("btnSaveCycle").disabled = true;
  try {
    await api.saveCycle({ family_id: state.family.id, member_id: c.mid, cycle_month: ymd(c.M), end_date: v });
    closeSheet("sheetCycle"); toast("บันทึกวันตัดรอบแล้ว"); await reload();
  } catch (err) {
    $("cycErr").textContent = /sb_pay_cycles|does not exist|schema cache/i.test(err.message || "") ? "ยังไม่ได้ติดตั้งฐานข้อมูลรอบนี้ (supabase-sb-cycles.sql)" : (err.message || String(err));
  } finally { $("btnSaveCycle").disabled = false; }
};
$("btnCycleReset").onclick = async () => {
  const c = state.cyc;
  try { await api.deleteCycle(c.mid, ymd(c.M)); closeSheet("sheetCycle"); toast("กลับไปใช้วันตัดรอบปกติแล้ว"); await reload(); }
  catch (err) { $("cycErr").textContent = err.message || String(err); }
};
$("formBudget").onsubmit = async (e) => {
  e.preventDefault();
  const amount = round2($("budAmount").value), s0 = $("budStart").value, e0 = $("budEnd").value;
  if (!(amount > 0)) { $("budErr").textContent = "ใส่งบที่ใช้ได้"; return; }
  if (!s0 || !e0 || e0 < s0) { $("budErr").textContent = "วันที่สิ้นสุดต้องไม่ก่อนวันเริ่ม"; return; }
  const btn = $("btnSaveBudget"); btn.disabled = true;
  try { await api.saveBudget({ family_id: state.family.id, member_id: state.me.id, cycle_month: ymd(monthStart(state.anchor)), amount, start_date: s0, end_date: e0 }); closeSheet("sheetBudget"); toast("บันทึกงบแล้ว"); await reload(); }
  catch (err) { $("budErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
let psEdit = null, psCat = "อาหาร", psKind = "spend";
function setPsKind(k) { psKind = k; document.querySelectorAll("[data-ps-kind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.psKind === k)); $("psCats").classList.toggle("hidden", k === "income"); $("psNote").placeholder = k === "income" ? "เช่น แม่ให้, ขายของ" : "เช่น ข้าวกลางวัน"; }
document.querySelectorAll("[data-ps-kind]").forEach(b => b.onclick = () => setPsKind(b.dataset.psKind));
function openPSpend(o = {}) {
  psEdit = o.edit || null; psCat = psEdit?.category || "อาหาร";
  $("psTitle").textContent = psEdit ? "แก้ไขการใช้ส่วนตัว" : "บันทึกการใช้ส่วนตัว";
  $("psAmount").value = psEdit ? psEdit.amount : ""; $("psNote").value = psEdit?.note || ""; $("psErr").textContent = "";
  $("psDate").value = psEdit ? String(psEdit.spend_date).slice(0, 10) : (o.date || ymd(today0()));
  $("psDelete").classList.toggle("hidden", !psEdit);
  renderPsCats(); setPsKind(psEdit?.kind || o.kind || "spend");
  // ใช้บ่อย (จากบันทึกส่วนตัวของคุณ)
  const freq = {}; (state.data.pspends || []).filter(t => t.member_id === state.me.id && (t.kind || "spend") === "spend").forEach(t => { const k = `${t.category}|${t.note}|${+t.amount}`; freq[k] = (freq[k] || 0) + 1; });
  const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 6);
  $("psQuick").classList.toggle("hidden", !!psEdit || !top.length);
  $("psQuick").innerHTML = top.map(([k]) => { const [c, n, a] = k.split("|"); return `<button type="button" data-psq="${esc(k)}"><b>${catIcon("expense", c)} ${esc(n || c)}</b>${bahtR(a)}</button>`; }).join("");
  openSheet("sheetPSpend"); setTimeout(() => $("psAmount").focus(), 60);
}
function renderPsCats() { $("psCats").innerHTML = CATEGORIES.expense.map(([c, e]) => `<button type="button" class="cat-btn" data-pscat="${esc(c)}" aria-pressed="${c === psCat}"><span class="e">${e}</span>${esc(c)}</button>`).join(""); }
$("psCats").addEventListener("click", (e) => { const b = e.target.closest("[data-pscat]"); if (b) { psCat = b.dataset.pscat; renderPsCats(); } });
$("psQuick").addEventListener("click", (e) => { const b = e.target.closest("[data-psq]"); if (!b) return; const [c, n, a] = b.dataset.psq.split("|"); psCat = c; $("psNote").value = n; $("psAmount").value = a; renderPsCats(); });
$("formPSpend").onsubmit = async (e) => {
  e.preventDefault();
  const amount = round2($("psAmount").value); if (!(amount > 0)) { $("psErr").textContent = "ใส่จำนวนเงินมากกว่า 0"; return; }
  const row = { amount, category: psKind === "income" ? "เงินเข้า" : psCat, note: $("psNote").value.trim(), spend_date: $("psDate").value || ymd(today0()) };
  if (psKind === "income" || psEdit?.kind === "income") row.kind = psKind;
  const btn = $("psSave"); btn.disabled = true;
  try { if (psEdit) await api.updatePSpend(psEdit.id, row); else await api.addPSpend({ family_id: state.family.id, member_id: state.me.id, ...row });
    closeSheet("sheetPSpend"); toast("บันทึกแล้ว"); await reload(); }
  catch (err) { $("psErr").textContent = friendlyError(err); } finally { btn.disabled = false; }
};
$("psDelete").onclick = async () => { if (!psEdit || !confirm("ลบรายการนี้?")) return;
  try { await api.deletePSpend(psEdit.id); closeSheet("sheetPSpend"); toast("ลบแล้ว"); await reload(); } catch (err) { $("psErr").textContent = friendlyError(err); } };
$("btnPAdd").onclick = () => openPSpend({ date: ymd(today0()) });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-p-add]"); if (b) openPSpend({ date: b.dataset.pAdd });
  const ed = e.target.closest("[data-ps-edit]"); if (ed) { const t = (state.data.pspends || []).find(x => x.id === ed.dataset.psEdit); if (t) openPSpend({ edit: t }); }
});

/* =========================================================
   SALARY TAB
   ========================================================= */
const DAY_COLS = [["work", "ทำงาน", "--st-work"], ["sick", "ลาป่วย", "--st-sick"], ["personal", "ลากิจ", "--st-personal"], ["vacation", "พักร้อน", "--st-vacation"], ["unpaid", "ขาด", "--st-unpaid"], ["off", "หยุด", "--st-off"]];
function renderSalaryChips() {
  const all = state.salMember === "all";
  $("salMembers").innerHTML = `<button class="chip" type="button" data-sal-member="all" aria-pressed="${all}">🏠 ทั้งบ้าน</button>`
    + state.members.map(m => `<button class="chip" type="button" data-sal-member="${esc(m.id)}" aria-pressed="${m.id === state.salMember}">${avatarHTML(m)}${esc(m.display_name)}${isChild(m) ? " 🎒" : ""}</button>`).join("");
  const kid = !all && isChild(state.salMember);
  const docs = !all && state.salView === "docs";
  $("salViewTabs").classList.toggle("hidden", all);
  document.querySelectorAll("[data-sal-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.salView === (docs ? "docs" : "pay"))));
  $("salAll").classList.toggle("hidden", !all);
  $("salOne").classList.toggle("hidden", all || kid || docs);
  $("salKid").classList.toggle("hidden", !kid || docs);
  $("salDocs").classList.toggle("hidden", !docs);
  if (docs) renderDocs();
}
const depositNote = (M) => `เงินเหลือรอบ ${monthLabel(M)}`;
// รายจ่ายหลักลงหน้ารับ–จ่าย (ตอนฝากเงินคงเหลือ): รายรับ BILL_CAT 1 รายการ + รายจ่ายทีละรายการ (ของใคร / หมวด ตามที่ตั้งไว้)
const billNote = (M) => `เงินเดือนที่ใช้จ่ายรายจ่ายหลัก รอบ ${monthLabel(M)}`;
const billNoteOld = (M) => `จ่ายรายจ่ายหลักรอบ ${monthLabel(M)}`;
const billTag = (M) => ` (รายจ่ายหลักรอบ ${monthLabel(M)})`;
function billNoteM(note, date) {
  const n = String(note || ""); if (!/รายจ่ายหลัก ?รอบ /.test(n)) return null;
  const d = date ? parseYmd(date) : today0();
  for (let i = -3; i <= 24; i++) { const M = addMonths(monthStart(d), -i); if (n === billNote(M) || n === billNoteOld(M) || n.endsWith(billTag(M))) return M; }
  return null;
}
const billGroupMonth = (t) => !t ? null : (t.type === "income" && isBillCat(t.category)) || (t.type === "expense" && String(t.note || "").endsWith(")")) ? billNoteM(t.note, t.tx_date) : null;
const billTxsOf = (M) => state.data.txs.filter(t => (t.type === "income" && isBillCat(t.category) && (t.note === billNote(M) || t.note === billNoteOld(M))) || (t.type === "expense" && String(t.note || "").endsWith(billTag(M))));
function billTxRows(M) {
  if (!feat("bills")) return [];
  const b = billsFor(ymd(M));
  return (b?.items || []).filter(x => +x.amount > 0 && !x.off).map(x => {
    const who = x.who && state.members.some(m => m.id === x.who) ? x.who : null;
    return { name: String(x.name || "รายจ่ายหลัก").slice(0, 60), amount: round2(x.amount), who, cat: x.cat || guessBillCat(x.name) };
  });
}
async function postBillTxs(M, date) {
  const rows = billTxRows(M); if (!rows.length) return 0;
  const fid = state.family.id, me = state.me.id, tot = round2(rows.reduce((a, x) => a + x.amount, 0));
  await api.addTx({ family_id: fid, member_id: me, type: "income", scope: "shared", amount: tot, category: BILL_CAT, note: billNote(M), tx_date: date });
  for (const x of rows) { const sl = wfSlipsOf(ymd(M), x).find(f => docIsImg(f));   // สลิปที่แนบไว้ในจ่ายตามลำดับ → ติดไปกับรายจ่ายในหน้ารับ–จ่าย
    await api.addTx({ family_id: fid, member_id: x.who || me, type: "expense", scope: x.who ? "personal" : "shared", amount: x.amount, category: x.cat, note: (x.name + billTag(M)).slice(0, 200), tx_date: date, ...(sl ? { slip_path: sl.path } : {}) }); }
  return rows.length;
}
async function removeBillTxs(M) { for (const t of billTxsOf(M)) await api.deleteTx(t.id); }
function depositHTML(M, left) {
  if (left <= 0 || !feat("deposit")) return "";
  const note = depositNote(M);
  const done = state.data.txs.filter(t => t.category === SAVE_CAT && t.note === note).reduce((a, t) => a + +t.amount, 0)
    || (state.data.moves || []).filter(m => m.kind === "deposit" && m.note === note).reduce((a, m) => a + +m.amount, 0);
  const bp = bpaysOf(ymd(M), ymd(M)), bpTot = bp.reduce((a, x) => a + +x.amount, 0);
  const bpLine = `<button class="btn btn-ghost btn-sm" type="button" data-bpay-save="${ymd(M)}">${bp.length ? `📌 บันทึกรายจ่ายหลักแล้ว ${bp.length} รายการ ${baht(bpTot)} · บันทึกใหม่` : "📌 บันทึกรายจ่ายหลักและรายการหักของรอบนี้"}</button>
    <small class="muted" style="font-size:12.5px">ดูได้ในหน้าภาพรวม → จ่ายประจำ (รายจ่ายหลักลงในหน้ารับ–จ่ายตอนฝากเงินคงเหลือแล้ว)</small>`;
  if (done) { const tx = state.data.txs.find(t => t.category === SAVE_CAT && t.note === note), mv = (state.data.moves || []).find(m => m.kind === "deposit" && m.note === note && !m.debt_id);
    const where = mv ? acctName(mv.account_id) : "บัญชีรายรับรายจ่าย", when = tx ? `นับเป็นรายรับ ${monthLabel(parseYmd(tx.tx_date))}` : "ยังไม่ขึ้นในหน้ารับ–จ่าย (ฝากด้วยรุ่นเก่า)";
    const bt = billTxsOf(M).filter(t => t.type === "expense"), dslip = tx?.slip_path || (state.data.moves || []).find(m => m.kind === "deposit" && m.note === note && m.slip_path)?.slip_path;
    return `<div class="deposit"><div class="dep-done"><div><b>🏦 ฝากเงินเหลือจากเงินเดือน ${baht(done)} ✓</b><small>เข้า ${esc(where)} · ${when}${bt.length ? ` · รายจ่ายหลัก ${bt.length} รายการ ${baht(bt.reduce((a, t) => a + +t.amount, 0))} อยู่ในหน้ารับ–จ่าย` : ""}</small></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${dslip ? `<button class="btn btn-soft btn-sm" type="button" data-dep-slip="${esc(dslip)}">🧾 ดูสลิป</button>` : ""}<button class="btn btn-ghost btn-sm" type="button" data-deposit-undo="${ymd(M)}">ยกเลิก / ฝากใหม่</button></div></div>${bpLine}</div>`; }
  if (M > monthStart(today0())) return `<div class="deposit"><button class="btn btn-soft" type="button" disabled>ฝากเงินเหลือได้เมื่อถึงรอบนี้</button></div>`;
  return `<div class="deposit"><button class="btn btn-primary" type="button" data-deposit="${round2(left)}">🏦 ฝากเงินคงเหลือ ${baht(round2(left))}</button>
    <small class="muted" style="font-size:12.5px">เลือกบัญชีที่จะฝากได้ · รายจ่ายหลัก ${billTxRows(M).length} รายการจะลงในหน้ารับ–จ่ายด้วย (ของใคร / หมวด ตามที่ตั้งไว้) · ยกเลิกแล้วหายทั้งชุด</small></div>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-deposit]"); if (!b) return;
  const M = monthStart(state.anchor), t = today0(), endM = new Date(M.getFullYear(), M.getMonth() + 1, 0);
  // เงินเดือนออกสิ้นเดือน → เงินเหลือคือเงินใช้ของเดือนถัดไป จึงลงเป็นรายรับวันที่ 1 ของเดือนหน้า (แก้วันที่ได้)
  openMoney({ kind: "deposit", amount: round2(b.dataset.deposit), note: depositNote(M), date: ymd(addMonths(M, 1)), title: `ฝากเงินคงเหลือ รอบ ${monthLabel(M)}`, depositM: M });
});
document.addEventListener("click", (e) => { const b = e.target.closest("[data-dep-slip]"); if (b) openSlipPath(b.dataset.depSlip, "สลิปฝากเงินคงเหลือ"); });
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-deposit-undo]"); if (!b) return;
  const M = parseYmd(b.dataset.depositUndo), note = depositNote(M);
  if (!confirm(`ยกเลิกการฝากเงินคงเหลือ รอบ ${monthLabel(M)}?\n\nรายการในหน้ารับ–จ่าย (เงินฝาก + รายจ่ายหลักที่ลงไว้) เงินที่โอนเข้าบัญชีเงินเก็บ และรายจ่ายประจำของรอบนี้จะถูกลบ แล้วกดฝากใหม่ได้`)) return;
  b.disabled = true;
  try {
    for (const t of state.data.txs.filter(t => t.category === SAVE_CAT && t.note === note)) await api.deleteTx(t.id);
    await removeBillTxs(M);
    for (const m of (state.data.moves || []).filter(m => !m.debt_id && m.note === note && (m.kind === "deposit" || m.kind === "withdraw"))) await api.deleteMove(m.id);
    try { await api.setBillPays(state.family.id, ymd(M), []); } catch (er) { console.warn(er); }
    toast("ยกเลิกแล้ว กดฝากใหม่ได้เลย"); await reload();
  } catch (err) { toast(friendlyError(err)); b.disabled = false; }
});
// เอารายได้สุทธิรวมของบ้าน ไล่จ่ายรายจ่ายหลักทีละรายการ ตามลำดับความสำคัญ (บนสุด = สำคัญสุด)
function renderWaterfall(M, income) {
  const mStr = ymd(M), b = billsFor(mStr), items = (b?.items || []).filter(x => +x.amount > 0 && !x.off);
  const skipped = (b?.items || []).filter(x => x.off).length;
  const from = b && String(b.effective_month).slice(0, 10) !== mStr ? parseYmd(b.effective_month) : null;
  const total = sumItems(items), left = income - total;
  $("allBills").textContent = baht(total);
  $("allLeftLabel").textContent = left >= 0 ? "คงเหลือ" : "ติดลบ";
  $("allLeft").textContent = (left < 0 ? "−" : "") + baht(Math.abs(left));
  $("allLeft").style.color = left < 0 ? "#FFB3BB" : "";
  $("wfInfo").textContent = `${monthLabel(M)}${from ? ` · ใช้รายการจาก ${monthLabel(from)}` : b ? " · ตั้งรายการรอบนี้" : ""}${skipped ? ` · ข้ามเดือนนี้ ${skipped} รายการ` : ""}`;
  if (!items.length) {
    $("wfBox").innerHTML = `<div class="empty">ยังไม่มีรายจ่ายหลักของรอบนี้<br><button class="btn btn-soft btn-sm" type="button" data-open-bills style="margin-top:10px" ${can("bills") ? "" : "hidden"}>เพิ่มรายจ่าย</button></div>`;
    return;
  }
  const scale = Math.max(income, total, 1);
  let run = income, paidCount = 0, html = "", meter = "";
  items.forEach((x, i) => {
    const amt = +x.amount, before = run; run -= amt;
    const covered = Math.max(0, Math.min(amt, before)), cls = covered >= amt ? "wf-full" : covered > 0 ? "wf-part" : "wf-none";
    if (cls === "wf-full") paidCount++;
    const tag = cls === "wf-full" ? `<span class="tag ok">จ่ายได้</span>` : cls === "wf-part" ? `<span class="tag part">จ่ายได้ ${baht(covered)} ขาด ${baht(amt - covered)}</span>` : `<span class="tag no">ไม่พอจ่าย</span>`;
    const col = cls === "wf-full" ? "var(--income)" : cls === "wf-part" ? "var(--shift)" : "var(--expense)";
    html += `<div class="wf-row ${cls}"><div class="wf-n num">${i + 1}</div><div>
      <div class="wf-top"><b>${esc(x.name)}</b><span class="num">${baht(amt)}</span></div>
      <div class="track"><i style="width:${(covered / amt * 100).toFixed(1)}%;background:${col}"></i></div>
      <div class="wf-sub">${tag}${(() => { const n = wfSlipsOf(mStr, x).length; return `<button type="button" class="due-slip${n ? " has" : ""}" data-wf-slip="${esc(wfKey(x))}" data-due-name="${esc(x.name)}" data-due-amt="${amt}" data-due-month="${mStr}" aria-label="สลิปของ ${esc(x.name)}">${n ? `🧾 ${n}` : "📎 สลิป"}</button>`; })()}<span class="num" style="margin-left:auto">เหลือหลังจ่าย <b style="color:${run < 0 ? "var(--expense)" : "var(--ink)"}">${run < 0 ? "−" : ""}${baht(Math.abs(run))}</b></span></div></div></div>`;
    if (covered > 0) meter += `<i style="width:${(covered / scale * 100).toFixed(2)}%;background:${col}" title="${esc(x.name)}"></i>`;
  });
  if (left > 0) meter += `<i style="width:${(left / scale * 100).toFixed(2)}%;background:repeating-linear-gradient(45deg,#E8A500 0 5px,#FFD45C 5px 10px)" title="คงเหลือ"></i>`;
  if (left < 0) meter += `<i style="width:${(-left / scale * 100).toFixed(2)}%;background:repeating-linear-gradient(45deg,var(--expense) 0 4px,color-mix(in srgb,var(--expense) 55%,transparent) 4px 8px)" title="ส่วนที่ขาด"></i>`;
  const reach = paidCount === items.length ? "จ่ายได้ครบทุกรายการ" : paidCount === 0 ? "ยังจ่ายรายการแรกได้ไม่ครบ" : `จ่ายได้ครบถึงรายการที่ ${paidCount} (${esc(items[paidCount - 1].name)})`;
  $("wfBox").innerHTML = `
    <div class="wf-head" style="margin-top:10px"><span>รายได้สุทธิรวม <b class="num">${baht(income)}</b></span><span>รายจ่ายหลัก <b class="num">${baht(total)}</b></span></div>
    <div class="wf-meter" role="img" aria-label="${reach}">${meter}</div>
    <div class="legend-row" style="margin:2px 0 6px"><span><i style="background:var(--income)"></i>จ่ายได้</span><span><i style="background:var(--shift)"></i>จ่ายได้บางส่วน</span><span><i style="background:repeating-linear-gradient(45deg,#E8A500 0 3px,#FFD45C 3px 6px)"></i>คงเหลือ</span>${left < 0 ? `<span><i style="background:var(--expense)"></i>ขาด</span>` : ""}</div>
    <div style="font-size:14px;font-weight:600">${reach}</div>
    <div class="wf-list">${html}</div>
    <div class="wf-end"><span>${left >= 0 ? "คงเหลือหลังจ่ายครบ" : "ยังขาดอีก"}</span><span class="num" style="color:${left >= 0 ? "#B97F00" : "var(--expense)"};font-size:20px">${left < 0 ? "−" : ""}${baht(Math.abs(left))}</span></div>
    ${depositHTML(M, left)}`;
}
function renderPayrollAll() {
  const M = monthStart(state.anchor);
  const rows = adults().map(m => ({ m, p: payFor(m.id, M) }));
  const set = rows.filter(r => r.p);
  const tot = (f) => set.reduce((a, r) => a + f(r.p), 0);
  const fmtH = (h) => (+h || 0).toLocaleString("th-TH", { maximumFractionDigits: 1 });
  $("allNet").textContent = signed(tot(p => p.used));
  // ใครได้เท่าไร ถึงได้ยอดรวมนี้ (ยอดจริงตามสลิปใช้ก่อนยอดคำนวณ)
  const totalUsed = Math.max(1, tot(p => Math.max(0, p.used)));
  $("allContrib").innerHTML = `<div class="stackbar">${set.map(r => `<i style="width:${(Math.max(0, r.p.used) / totalUsed * 100).toFixed(2)}%;background:${avColor(memberIdx(r.m.id))}"></i>`).join("")}</div>`
    + rows.map(({ m, p }) => `<div class="contrib-row">${avatarHTML(m, "avatar")}<div><b>${esc(m.display_name)}${p && p.actual !== null ? `<span class="tag-real">ยอดจริง</span>` : ""}</b>
      <small>${p ? (p.actual !== null ? `ตามสลิป · คำนวณได้ ${baht(p.net)}` : `คำนวณ${p.daily ? " · รายวัน" : ""}`) + ` · ${Math.round(Math.max(0, p.used) / totalUsed * 100)}%` : "ยังไม่ได้ตั้งค่าเงินเดือน"}</small></div>
      <div class="amt num"><b class="${p && p.actual !== null ? "gold" : ""}">${p ? baht(p.used) : "—"}</b></div></div>`).join("");
  $("allCount").textContent = `${set.length}/${rows.length} คนตั้งค่าแล้ว`;
  $("secWaterfall").classList.toggle("hidden", !feat("bills"));
  renderDue(M);
  $("allBillsBox").parentElement.classList.toggle("hidden", !feat("bills"));
  $("btnEditBills2").classList.toggle("hidden", !can("bills"));
  if (feat("bills")) renderWaterfall(M, tot(p => p.used));

  // net: คำนวณ vs ได้จริง
  barChart($("chartAllNet"), $("tipAllNet"), {
    labels: rows.map(r => r.m.display_name), stacked: false, emptyText: "ยังไม่มีใครตั้งค่าเงินเดือน",
    series: [{ color: "color-mix(in srgb,var(--brand) 32%,transparent)", values: rows.map(r => r.p ? Math.max(0, r.p.net) : 0), label: true, labelColor: "var(--muted)", labelSize: 10 },
             { color: "#E8A500", values: rows.map(r => r.p && r.p.actual !== null ? r.p.actual : 0), label: true, labelColor: "#B97F00", labelSize: 13.5 }],
    tip: (i) => { const { m, p } = rows[i]; if (!p) return `<b>${esc(m.display_name)}</b><span>ยังไม่ได้ตั้งค่า</span>`;
      const d = p.actual !== null ? p.actual - p.net : null;
      return `<b>${esc(m.display_name)}</b><span>คำนวณ <b class="num">${baht(p.net)}</b></span><span>ได้จริง <b class="num">${p.actual !== null ? baht(p.actual) : "—"}</b></span>${d !== null ? `<span style="color:${d >= 0 ? "var(--income)" : "var(--expense)"}">ต่าง ${d >= 0 ? "+" : "−"}${baht(Math.abs(d))}</span>` : ""}`; }
  });

  const seg = (v, max, c) => v > 0 ? `<i style="width:${(v / max * 100).toFixed(2)}%;background:${c}"></i>` : "";
  const head = (m, right) => `<div class="top"><b>${avatarHTML(m)}${esc(m.display_name)}</b><span class="num" style="font-weight:700">${right}</span></div>`;
  const none = (m) => `<div class="hbar">${head(m, "—")}<div class="sub">ยังไม่ได้ตั้งค่าเงินเดือน</div></div>`;

  const gMax = Math.max(1, ...set.map(r => r.p.base + r.p.otTotal + r.p.shiftPay + r.p.incSum + r.p.dailyIncSum));
  $("allIncomeBars").innerHTML = rows.map(({ m, p }) => !p ? none(m) : `<div class="hbar">${head(m, bahtR(p.base + p.otTotal + p.shiftPay + p.incSum + p.dailyIncSum))}
    <div class="track">${seg(p.base, gMax, "var(--income)")}${seg(p.otTotal, gMax, "#2F7FC1")}${seg(p.shiftPay, gMax, "var(--shift)")}${seg(p.incSum + p.dailyIncSum, gMax, "#8456C4")}</div>
    <div class="sub num">${p.daily ? "ค่าแรง" : "เงินเดือน"} ${bahtR(p.base)} · OT ${bahtR(p.otTotal)} · กะ ${bahtR(p.shiftPay)}${p.incSum + p.dailyIncSum ? " · ประจำ/รายวัน " + bahtR(p.incSum + p.dailyIncSum) : ""} · หัก ${bahtR(p.dedSum + p.unpaidDeduct)} → <b style="color:var(--ink)">สุทธิ ${bahtR(p.net)}</b></div></div>`).join("");

  const hMax = Math.max(1, ...set.map(r => r.p.hours));
  $("allOtSub").textContent = `รวม ${fmtH(tot(p => p.hours))} ชม.`;
  $("allOtBars").innerHTML = rows.map(({ m, p }) => !p ? none(m) : `<div class="hbar">${head(m, fmtH(p.hours) + " ชม. · " + bahtR(p.otTotal))}
    <div class="track">${seg(p.h10, hMax, "#2BB3A3")}${seg(p.h15, hMax, "#8FC3EC")}${seg(p.h20, hMax, "#2F7FC1")}${seg(p.h30, hMax, "#1B4F86")}</div>
    <div class="sub num">${p.h10 ? `1× ${fmtH(p.h10)} ชม. (${bahtR(p.ot10)}) · ` : ""}1.5× ${fmtH(p.h15)} ชม. (${bahtR(p.ot15)}) · 2× ${fmtH(p.h20)} ชม. (${bahtR(p.ot20)}) · 3× ${fmtH(p.h30)} ชม. (${bahtR(p.ot30)})</div></div>`).join("");

  $("allDayLegend").innerHTML = DAY_COLS.map(c => `<span><i style="background:var(${c[2]})"></i>${c[1]}</span>`).join("");
  const dMax = Math.max(1, ...set.map(r => daysBetween(r.p.range.start, r.p.range.end)));
  $("allDayBars").innerHTML = rows.map(({ m, p }) => { if (!p) return none(m);
    const len = daysBetween(p.range.start, p.range.end), rec = Object.values(p.counts).reduce((a, b) => a + b, 0);
    return `<div class="hbar">${head(m, `${p.counts.work} วันทำงาน`)}
    <div class="track">${DAY_COLS.map(c => seg(p.counts[c[0]], dMax, `var(${c[2]})`)).join("")}</div>
    <div class="sub num">${DAY_COLS.filter(c => p.counts[c[0]]).map(c => `${c[1]} ${p.counts[c[0]]}`).join(" · ") || "ยังไม่ได้บันทึก"} · บันทึกแล้ว ${rec}/${len} วัน (${shortDate(p.range.start)}–${shortDate(p.range.end)})</div></div>`; }).join("");

  const kv = (k, v, cls = "") => `<div><span>${k}</span><b class="num ${cls}">${v}</b></div>`;
  $("allCards").innerHTML = rows.map(({ m, p }) => `<div class="pcard" role="button" tabindex="0" data-sal-member="${esc(m.id)}" aria-label="ดูรายละเอียดของ ${esc(m.display_name)}">
    <div class="pcard-h"><div class="l">${avatarHTML(m, "avatar")}<div><b>${esc(m.display_name)}</b>${p ? `<span class="type-tag">${p.daily ? "รายวัน" : "รายเดือน"}</span>` : ""}
      <small>${p ? `รอบ ${shortDate(p.range.start)} – ${shortDate(p.range.end)}` : "ยังไม่ได้ตั้งค่าเงินเดือน"}</small></div></div>
      ${p ? `<div class="pcard-net"><small class="muted" style="font-size:12px">${p.actual !== null ? "ได้จริง" : "สุทธิ (คำนวณ)"}</small><b class="num">${baht(p.used)}</b></div>` : ""}</div>
    ${p ? `<div class="kv">
      ${kv(p.daily ? `ค่าแรง ${p.counts.work} วัน × ${bahtR(p.rate)}` : "เงินเดือน", baht(p.base))}
      ${p.h10 ? kv(`OT 1× · ${fmtH(p.h10)} ชม.`, "+" + baht(p.ot10), "plus") : ""}
      ${p.h15 ? kv(`OT 1.5× · ${fmtH(p.h15)} ชม.`, "+" + baht(p.ot15), "plus") : ""}
      ${p.h20 ? kv(`OT 2× · ${fmtH(p.h20)} ชม.`, "+" + baht(p.ot20), "plus") : ""}
      ${p.h30 ? kv(`OT 3× · ${fmtH(p.h30)} ชม.`, "+" + baht(p.ot30), "plus") : ""}
      ${!p.hours ? kv("OT", "0 ชม.") : ""}
      ${kv(`ค่ากะ · ${p.shifts} วัน`, (p.shiftPay ? "+" : "") + baht(p.shiftPay), p.shiftPay ? "plus" : "")}
      ${p.incSum ? kv("รายรับประจำ", "+" + baht(p.incSum), "plus") : ""}
      ${p.dailyIncomes.map(x => kv(`${esc(x.name)} · ${x.days} วัน`, "+" + baht(x.total), "plus")).join("")}
      ${p.dedSum + p.unpaidDeduct ? kv(`รายการหัก${p.unpaidDeduct ? " (รวมหักวันขาด)" : ""}`, "−" + baht(p.dedSum + p.unpaidDeduct), "minus") : ""}
      ${kv("สุทธิคำนวณ", baht(p.net))}
      ${p.actual !== null ? kv("ได้จริงตามสลิป", baht(p.actual)) + kv("ส่วนต่าง", (p.actual - p.net >= 0 ? "+" : "−") + baht(Math.abs(p.actual - p.net)), p.actual - p.net >= 0 ? "plus" : "minus") : ""}
    </div>
    <div class="daychips">${DAY_COLS.map(c => `<span style="--c:var(${c[2]})">${c[1]} <b class="num">${p.counts[c[0]]}</b></span>`).join("")}
      ${p.slipPath && feat("slips") ? `<button type="button" class="slip-tag" data-view-slip="${esc(m.id)}">🧾 ดูรูปสลิป</button>` : ""}</div>` : ""}</div>`).join("");
}
function renderSalary() {
  renderSalaryChips();
  if (state.salMember === "all") { renderPayrollAll(); return; }
  if (isChild(state.salMember)) { renderKid(state.salMember); return; }
  $("secActual").classList.toggle("hidden", !feat("slips"));
  const mid = state.salMember, M = monthStart(state.anchor), editable = canEditMember(mid);
  const pRaw = payFor(mid, M);
  const p = pRaw || Object.assign(calcPay(DEFAULT_PAY, []), { range: cycleRange(M, 1, 31), settings: { ...DEFAULT_PAY }, days: [], actual: null, used: 0 });
  state.salPay = p;
  $("payNet").textContent = signed(p.net);
  $("payPeriod").textContent = `${shortDate(p.range.start)} – ${shortDate(p.range.end)}`;
  { const len = daysBetween(p.range.start, p.range.end);
    $("payCycleNote").textContent = pRaw ? `${len} วัน${p.range.customEnd ? " · ตัดรอบเอง" : ""}${p.range.fromPrev ? " · ต่อจากรอบก่อน" : ""}` : "";
    $("btnCycle").classList.toggle("hidden", !(pRaw && editable)); }
  $("payActualHero").textContent = p.actual !== null ? baht(p.actual) : "ยังไม่บันทึก";
  $("payInherit").textContent = !pRaw ? "ยังไม่ได้ตั้งค่า" : p.inheritedFrom ? `ใช้ค่าจาก ${monthLabel(p.inheritedFrom)}` : "ตั้งค่ารอบนี้";
  $("statWork").textContent = p.work; $("statLeave").textContent = p.leave;
  $("statOtH").textContent = p.hours.toLocaleString("th-TH", { maximumFractionDigits: 1 }); $("statShift").textContent = p.shifts;

  const row = (label, val, cls = "") => `<div class="slip-row ${cls}"><span>${label}</span><span class="num">${val}</span></div>`;
  let html = !pRaw ? `<div class="empty">ยังไม่ได้ตั้งค่าเงินเดือน${editable ? "<br>กด “ตั้งค่ารอบนี้” เพื่อเริ่ม" : ""}</div>` : "";
  html += p.daily ? row(`ค่าแรงรายวัน · ${p.work} วัน × ${baht(p.rate)}`, baht(p.base)) : row("ฐานเงินเดือน", baht(p.base));
  if (p.h10) html += row(`OT 1 เท่า · ${p.h10} ชม. × ${baht(p.r10)}`, "+" + baht(p.ot10), "sub plus");
  if (p.h15) html += row(`OT 1.5 เท่า · ${p.h15} ชม. × ${baht(p.r15)}`, "+" + baht(p.ot15), "sub plus");
  if (p.h20) html += row(`OT 2 เท่า · ${p.h20} ชม. × ${baht(p.r20)}`, "+" + baht(p.ot20), "sub plus");
  if (p.h30) html += row(`OT 3 เท่า · ${p.h30} ชม. × ${baht(p.r30)}`, "+" + baht(p.ot30), "sub plus");
  if (p.shifts) html += row(`ค่ากะ · ${p.shifts} วัน × ${baht(p.shiftRate)}`, "+" + baht(p.shiftPay), "sub plus");
  p.incomes.forEach(x => html += row(esc(x.name || "รายรับ"), "+" + baht(x.amount), "sub plus"));
  p.dailyIncomes.forEach(x => html += row(`${esc(x.name || "รายรับรายวัน")} · ${x.days} วัน × ${baht(x.rate)}`, "+" + baht(x.total), "sub plus"));
  if (p.unpaid) html += row(`หักวันขาด/ไม่รับเงิน · ${p.unpaid} วัน`, "−" + baht(p.unpaidDeduct), "sub minus");
  p.deductions.forEach(x => html += row(esc(x.name || "รายการหัก"), "−" + baht(x.amount), "sub minus"));
  html += row("สุทธิ (คำนวณ)", baht(p.net), "total");
  $("slipRows").innerHTML = html;

  $("cmpEst").textContent = baht(p.net);
  $("cmpAct").textContent = p.actual !== null ? baht(p.actual) : "—";
  const diff = p.actual !== null ? p.actual - p.net : null;
  $("cmpDiff").textContent = diff === null ? "—" : (diff >= 0 ? "+" : "−") + baht(Math.abs(diff));
  $("cmpDiff").style.color = diff === null ? "" : diff >= 0 ? "var(--income)" : "var(--expense)";
  $("btnViewSlip").classList.toggle("hidden", !p.slipPath);
  $("btnEditActual").classList.toggle("hidden", !editable || !pRaw);
  $("btnEditActual").textContent = p.actual !== null || p.slipPath ? "✏️ แก้ไขยอดจริง / สลิป" : "✏️ บันทึกยอดจริง / แนบสลิป";
  renderActualHistory(mid, M, editable);
  $("btnPaySettings").classList.toggle("hidden", !editable);
  $("salReadonly").classList.toggle("hidden", editable);
  $("calHint").textContent = editable ? "แตะวันเพื่อบันทึก" : "ดูอย่างเดียว";
  renderCalendar(p, editable);

  // กราฟ 6 รอบล่าสุด: คำนวณ vs ได้จริง
  const months = []; for (let i = 5; i >= 0; i--) months.push(addMonths(M, -i));
  const ps = months.map(m => payFor(mid, m));
  barChart($("chartActual"), $("tipActual"), {
    labels: months.map(monthShort), stacked: false, emptyText: "ยังไม่มีข้อมูลเงินเดือนย้อนหลัง",
    series: [{ color: "color-mix(in srgb,var(--brand) 35%,transparent)", values: ps.map(x => x ? x.net : 0) }, { color: "var(--brand)", values: ps.map(x => x && x.actual !== null ? x.actual : 0) }],
    tip: (i) => { const x = ps[i]; if (!x) return `<b>${monthLabel(months[i])}</b><span>ไม่มีข้อมูล</span>`;
      const d = x.actual !== null ? x.actual - x.net : null;
      return `<b>${monthLabel(months[i])}</b><span>คำนวณ <b class="num">${baht(x.net)}</b></span><span>ได้จริง <b class="num">${x.actual !== null ? baht(x.actual) : "—"}</b></span>${d !== null ? `<span style="color:${d >= 0 ? "var(--income)" : "var(--expense)"}">ต่าง ${d >= 0 ? "+" : "−"}${baht(Math.abs(d))}</span>` : ""}`; }
  });
}
function renderCalendar(p, editable) {
  const { start, end } = p.range, mid = state.salMember, todayStr = ymd(today0());
  let html = WD.map(w => `<div class="cal-wd">${w}</div>`).join("");
  for (let i = 0; i < start.getDay(); i++) html += "<div></div>";
  eachDay(start, end, dt => {
    const s = ymd(dt), rec = dayRec(mid, s), st = rec ? statusOf(rec.status) : null;
    const cls = ["day", rec ? "rec" : "", s === todayStr ? "today" : "", s > todayStr ? "future" : ""].join(" ");
    const showMonth = dt.getDate() === 1 || +dt === +start;
    // ชั่วโมง OT แยกสีตามประเภท: เขียวอมฟ้า 1 เท่า · ฟ้า 1.5 เท่า · ส้ม 2 เท่า · ชมพูเข้ม 3 เท่า
    const ots = rec ? [["ot10_hours", "--ot10"], ["ot15_hours", "--ot15"], ["ot20_hours", "--ot20"], ["ot30_hours", "--ot30"]].filter(([k]) => +rec[k]).map(([k, c]) => `<b style="--o:var(${c})">${+rec[k]}</b>`).join("") : "";
    html += `<button type="button" class="${cls}" data-day="${s}" ${editable ? "" : "disabled"} ${st ? `style="--c:var(${st[2]})"` : ""}
      aria-label="${esc(dayLabel(s))}${st ? " " + st[1] : ""}${rec && dayOtHours(rec) ? ` OT ${dayOtHours(rec)} ชั่วโมง` : ""}${rec?.has_shift ? " มีค่ากะ" : ""}${s > todayStr && rec ? " (บันทึกล่วงหน้า)" : ""}">
      ${rec?.has_shift ? `<span class="sh" aria-hidden="true"></span>` : ""}
      <span class="d num">${dt.getDate()}</span>${showMonth ? `<span class="m">${monthShort(dt)}</span>` : ""}
      ${ots ? `<span class="ots num">${ots}</span>` : `<span class="dot"></span>`}</button>`;
  });
  $("calGrid").innerHTML = html;
  $("calLegend").innerHTML = STATUSES.map(s => `<span><i style="background:var(${s[2]})"></i>${s[1]}</span>`).join("")
    + `<span><i style="background:var(--ot10);border-radius:3px"></i>OT 1×</span><span><i style="background:var(--ot15);border-radius:3px"></i>OT 1.5×</span><span><i style="background:var(--ot20);border-radius:3px"></i>OT 2×</span><span><i style="background:var(--ot30);border-radius:3px"></i>OT 3×</span>`
    + `<span><i style="background:var(--shift);border-radius:2px;width:16px;height:5px"></i>แถบส้มด้านบน = มีค่ากะ</span><span><i style="border:1.5px dashed var(--brand);border-radius:3px;background:var(--brand-soft)"></i>ลายทาง = บันทึกล่วงหน้า</span>`;
}
document.addEventListener("click", (e) => {
  const vs = e.target.closest("[data-view-slip]"); if (vs) { const pp = payFor(vs.dataset.viewSlip, monthStart(state.anchor)); if (pp?.slipPath) openSlip(pp.slipPath, vs.dataset.viewSlip); return; }
  const c = e.target.closest("[data-sal-member]"); if (c) { state.salMember = c.dataset.salMember; renderSalary(); if (c.classList.contains("pcard")) window.scrollTo({ top: 0, behavior: "smooth" }); }
  const d = e.target.closest("[data-day]"); if (d && !d.disabled) openDaySheet(d.dataset.day);
});

/* ---------- actual pay (ยอดจริงตามสลิป) — แก้ได้ทุกรอบย้อนหลัง ---------- */
function renderActualHistory(mid, M, editable) {
  const rows = [];
  for (let i = 0; i < 12; i++) { const m = addMonths(M, -i), p = payFor(mid, m); if (p) rows.push({ m, p }); }
  $("actualHist").innerHTML = rows.length ? rows.map(({ m, p }) => { const d = p.actual !== null ? p.actual - p.net : null;
    return `<div class="hist-row"><div><b>${monthLabel(m)}</b><small class="num">คำนวณ ${baht(p.net)}${p.slipPath ? " · 🧾 มีสลิป" : ""}</small></div>
      <div class="num" style="text-align:right"><b>${p.actual !== null ? baht(p.actual) : "—"}</b>${d !== null ? `<small style="color:${d >= 0 ? "var(--income)" : "var(--expense)"}">${d >= 0 ? "+" : "−"}${baht(Math.abs(d))}</small>` : `<small>ยังไม่บันทึก</small>`}</div>
      ${editable ? `<button type="button" class="ed" data-edit-actual="${ymd(m)}">แก้ไข</button>` : p.slipPath ? `<button type="button" class="ed" data-hist-slip="${ymd(m)}">สลิป</button>` : "<span></span>"}</div>`; }).join("")
    : `<div class="empty">ยังไม่มีรอบที่ตั้งค่าเงินเดือน</div>`;
}
function openActual(mid, M) {
  state.act = { mid, M };
  const p = payFor(mid, M); if (!p) { toast("รอบนี้ยังไม่ได้ตั้งค่าเงินเดือน"); return; }
  $("actTitle").textContent = `ยอดจริง · ${memberName(mid)} · รอบ ${monthLabel(M)}`;
  $("inActual").value = p.actual !== null ? p.actual : "";
  $("actErr").textContent = "";
  paintActual();
  openSheet("sheetActual");
}
function paintActual() {
  const { mid, M } = state.act, p = payFor(mid, M);
  const v = $("inActual").value.trim() === "" ? null : round2($("inActual").value);
  $("actEst").textContent = baht(p.net);
  $("actNow").textContent = v !== null ? baht(v) : "—";
  const d = v !== null ? v - p.net : null;
  $("actDiff").textContent = d === null ? "—" : (d >= 0 ? "+" : "−") + baht(Math.abs(d));
  $("actDiff").style.color = d === null ? "" : d >= 0 ? "var(--income)" : "var(--expense)";
  $("actViewSlip").classList.toggle("hidden", !p.slipPath);
  $("actDelSlip").classList.toggle("hidden", !p.slipPath);
  $("actLblSlip").textContent = p.slipPath ? "📷 เปลี่ยนรูป" : "📷 แนบรูปสลิป";
  $("actDelAmount").classList.toggle("hidden", p.actual === null);
}
$("inActual").addEventListener("input", paintActual);
$("btnEditActual").onclick = () => openActual(state.salMember, monthStart(state.anchor));
document.addEventListener("click", (e) => {
  const ea = e.target.closest("[data-edit-actual]"); if (ea) openActual(state.salMember, parseYmd(ea.dataset.editActual));
  const hs = e.target.closest("[data-hist-slip]"); if (hs) { const M = parseYmd(hs.dataset.histSlip), p = payFor(state.salMember, M); if (p?.slipPath) openSlip(p.slipPath, state.salMember, M); }
});
const actRow = (actual_net, slip_path) => ({ family_id: state.family.id, member_id: state.act.mid, cycle_month: ymd(state.act.M), actual_net, slip_path, note: "" });
$("formActual").onsubmit = async (e) => {
  e.preventDefault();
  const p = payFor(state.act.mid, state.act.M), raw = $("inActual").value.trim();
  const v = raw === "" ? null : round2(raw);
  if (v !== null && !(v >= 0)) { $("actErr").textContent = "ใส่ตัวเลขให้ถูกต้อง"; return; }
  if (v === null && !p.slipPath) { $("actErr").textContent = "ใส่ยอดที่ได้จริง หรือแนบรูปสลิป"; return; }
  const btn = $("actSave"); btn.disabled = true;
  try { await api.saveActual(actRow(v, p.slipPath || null)); closeSheet("sheetActual"); toast("บันทึกยอดจริงแล้ว"); await reload(); }
  catch (err) { $("actErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
$("actDelAmount").onclick = async () => {
  const p = payFor(state.act.mid, state.act.M);
  if (!confirm("ลบยอดจริงของรอบนี้?")) return;
  try {
    if (p.slipPath) await api.saveActual(actRow(null, p.slipPath)); else await api.deleteActual(state.act.mid, ymd(state.act.M));
    closeSheet("sheetActual"); toast("ลบยอดจริงแล้ว"); await reload();
  } catch (err) { $("actErr").textContent = friendlyError(err); }
};
$("inSlip").addEventListener("change", async () => {
  const file = $("inSlip").files[0]; $("inSlip").value = ""; if (!file) return;
  const { mid, M } = state.act, p = payFor(mid, M), cm = ymd(M);
  const typed = $("inActual").value.trim() === "" ? p.actual : round2($("inActual").value);
  const lbl = $("actLblSlip"); lbl.textContent = "กำลังอัปโหลด…";
  try {
    const path = await api.uploadSlip(`${state.family.id}/${mid}/${cm}-${Date.now()}.jpg`, await slipBlob(file));
    await api.saveActual(actRow(typed, path));
    if (p.slipPath && p.slipPath !== path) api.deleteSlip(p.slipPath).catch(() => {});
    toast("แนบรูปสลิปแล้ว"); await reload(); paintActual();
  } catch (err) { $("actErr").textContent = friendlyError(err); paintActual(); }
});
$("actViewSlip").onclick = () => { const p = payFor(state.act.mid, state.act.M); if (p?.slipPath) openSlip(p.slipPath, state.act.mid, state.act.M); };
$("actDelSlip").onclick = async () => {
  const p = payFor(state.act.mid, state.act.M);
  if (!p.slipPath || !confirm("ลบรูปสลิปของรอบนี้?")) return;
  try {
    await api.deleteSlip(p.slipPath);
    if (p.actual === null) await api.deleteActual(state.act.mid, ymd(state.act.M)); else await api.saveActual(actRow(p.actual, null));
    toast("ลบรูปสลิปแล้ว"); await reload(); paintActual();
  } catch (err) { $("actErr").textContent = friendlyError(err); }
};
$("btnViewSlip").onclick = () => openSlip(state.salPay.slipPath, state.salMember, monthStart(state.anchor));
async function openSlip(path, mid, M = monthStart(state.anchor)) { return openSlipPath(path, `สลิป ${memberName(mid)} · ${monthLabel(M)}`); }
// ลิงก์รูปเก็บไว้ใช้ซ้ำ 50 นาที (ไม่ต้องขอใหม่ทุกครั้ง) · ขอหลายรูปทีเดียว
async function slipUrlsCached(paths) {
  const now = Date.now(), need = [...new Set(paths)].filter(p => !(SLIP_URLS.get(p)?.exp > now));
  if (need.length) { try { Object.entries(await api.slipUrls(need)).forEach(([p, u]) => SLIP_URLS.set(p, { url: u, exp: now + 50 * 60e3 })); } catch (e) { console.warn(e); } }
  const out = {}; paths.forEach(p => { const u = SLIP_URLS.get(p)?.url; if (u) out[p] = u; }); return out;
}
async function openSlipPath(path, title, directUrl) {
  $("slipTitle").textContent = title || "สลิป";
  const img = $("slipImg");
  img.classList.add("hidden"); img.classList.remove("slip-blur"); $("slipLoading").classList.remove("hidden"); $("slipLoading").textContent = "กำลังโหลดรูป…";
  $("slipOpen").classList.add("hidden");
  openSheet("sheetSlip");
  try {
    const tp = !directUrl && thumbPathOf(path), U = directUrl ? { [path]: directUrl } : await slipUrlsCached(tp ? [path, tp] : [path]);
    const url = U[path]; if (!url) throw new Error("ไม่พบไฟล์");
    const token = (img._tok = (img._tok || 0) + 1);
    // แสดงรูปย่อก่อน (เล็ก โหลดไว) แล้วสลับเป็นรูปเต็มเมื่อโหลดเสร็จ
    if (tp && U[tp]) { const t = new Image(); t.onload = () => { if (img._tok === token && img.classList.contains("hidden")) { img.src = U[tp]; img.classList.add("slip-blur"); img.classList.remove("hidden"); $("slipLoading").textContent = "กำลังโหลดรูปเต็ม…"; } }; t.src = U[tp]; }
    const full = new Image();
    full.onload = () => { if (img._tok !== token) return; img.src = url; img.classList.remove("hidden", "slip-blur"); $("slipLoading").classList.add("hidden"); };
    full.onerror = () => { if (img._tok === token) $("slipLoading").textContent = "เปิดรูปไม่ได้"; };
    full.src = url;
    $("slipOpen").href = url; $("slipOpen").classList.toggle("hidden", /^(data|blob):/.test(url));
  } catch (err) { $("slipLoading").textContent = "เปิดรูปไม่ได้: " + friendlyError(err); }
}

/* ---------- day sheet ---------- */
const OT_KEYS = [["ot10_hours", "1 เท่า", "r10"], ["ot15_hours", "1.5 เท่า", "r15"], ["ot20_hours", "2 เท่า", "r20"], ["ot30_hours", "3 เท่า", "r30"]];
function setDayStatus(k) { state.day.status = k; document.querySelectorAll("#statusGrid [data-status]").forEach(b => b.setAttribute("aria-pressed", b.dataset.status === k)); updateDayEarn(); }
function setShift(on) { state.day.shift = on; $("swShift").setAttribute("aria-checked", on); updateDayEarn(); }
function updateDayEarn() {
  const p = state.salPay; if (!p || !$("in_ot10_hours")) return;
  const ot = OT_KEYS.reduce((a, [k, , rk]) => a + (+$("in_" + k).value || 0) * p[rk], 0);
  const sh = state.day.shift ? p.shiftRate : 0;
  $("dayEarn").textContent = `รายได้เพิ่มของวันนี้: OT ${baht(round2(ot))}${sh ? ` + ค่ากะ ${baht(sh)}` : ""} = ${baht(round2(ot + sh))}`;
}
function openDaySheet(date) {
  const rec = dayRec(state.salMember, date), p = state.salPay;
  state.day.date = date;
  $("dayTitle").textContent = `${dayLabel(date)} · ${memberName(state.salMember)}`;
  $("statusGrid").innerHTML = STATUSES.map(s => `<button type="button" class="st-btn" data-status="${s[0]}" style="--c:var(${s[2]})"><i></i>${s[1]}</button>`).join("");
  $("otFields").innerHTML = OT_KEYS.map(([k, label, rk]) => `
    <div><div class="ot-label">OT <b>${label}</b><br><span class="num">${baht(p[rk])}/ชม.</span></div>
      <div class="stepper"><button type="button" data-step="${k}" data-d="-0.5" aria-label="ลด">−</button>
      <input id="in_${k}" class="num" type="number" inputmode="decimal" min="0" max="24" step="0.5" value="${rec ? +rec[k] || "" : ""}" placeholder="0" aria-label="ชั่วโมง OT ${label}">
      <button type="button" data-step="${k}" data-d="0.5" aria-label="เพิ่ม">+</button></div></div>`).join("");
  $("shiftRateTxt").textContent = p.shiftRate ? `+${baht(p.shiftRate)} รวมเข้ารายได้ของวันนี้` : "ยังไม่ได้ตั้งค่ากะ (ตั้งได้ในตั้งค่ารอบ)";
  setShift(!!rec?.has_shift);
  setDayStatus(rec ? rec.status : (parseYmd(date).getDay() === 0 ? "off" : "work"));
  $("dayNote").value = rec?.note || ""; $("dayErr").textContent = "";
  $("btnClearDay").classList.toggle("hidden", !rec);
  openSheet("sheetDay");
}
$("shiftRow").addEventListener("click", () => setShift(!state.day.shift));
$("otFields").addEventListener("input", updateDayEarn);
document.addEventListener("click", (e) => {
  const s = e.target.closest("#statusGrid [data-status]"); if (s) setDayStatus(s.dataset.status);
  const st = e.target.closest("[data-step]");
  if (st) { const inp = $("in_" + st.dataset.step); inp.value = Math.min(24, Math.max(0, (+inp.value || 0) + +st.dataset.d)) || ""; updateDayEarn(); }
});
$("formDay").onsubmit = async (e) => {
  e.preventDefault();
  const row = { family_id: state.family.id, member_id: state.salMember, work_date: state.day.date, status: state.day.status, has_shift: state.day.shift, note: $("dayNote").value.trim() };
  for (const [k] of OT_KEYS) { const v = +$("in_" + k).value || 0; if (v < 0 || v > 24) { $("dayErr").textContent = "ชั่วโมง OT ต้องอยู่ระหว่าง 0–24"; return; } row[k] = Math.round(v * 10) / 10; }
  const btn = $("btnSaveDay"); btn.disabled = true;
  try {
    try { await api.saveWorkDay(row); }
    catch (err) {   // ยังไม่ได้รัน supabase-sb-v8.sql (ไม่มีช่อง OT 1 เท่า)
      if (!/ot10/.test(String(err?.message || err))) throw err;
      if (row.ot10_hours) { $("dayErr").textContent = "บันทึก OT 1 เท่าไม่ได้: ให้รัน supabase-sb-v8.sql ใน Supabase ก่อน"; return; }
      delete row.ot10_hours; await api.saveWorkDay(row);
    }
    closeSheet("sheetDay"); toast("บันทึกวันทำงานแล้ว"); await reload();
  }
  catch (err) { $("dayErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
$("btnClearDay").onclick = async () => {
  try { await api.deleteWorkDay(state.salMember, state.day.date); closeSheet("sheetDay"); toast("ล้างข้อมูลวันนี้แล้ว"); await reload(); }
  catch (err) { $("dayErr").textContent = friendlyError(err); }
};

/* ---------- editable line lists (incomes / deductions / bills) ---------- */
function renderLines(kind) {
  const items = state.draft[kind], ph = { incomes: "เช่น ค่าตำแหน่ง", dailyIncomes: "เช่น ค่าอาหาร", deductions: "เช่น ประกันสังคม", bills: "เช่น ค่าเช่าบ้าน", wizBills: "ชื่อรายการ" }[kind];
  const bills = kind === "bills";
  $("lines-" + kind).innerHTML = items.length ? items.map((x, i) => `
    <div class="li${bills ? " li-bill" + (x.off ? " li-off" : "") : ""}">${bills ? `<input type="checkbox" class="li-on" data-line-on="${i}" ${x.off ? "" : "checked"} aria-label="แสดง ${esc(x.name || "รายการนี้")} ในเดือนนี้" title="ติ๊ก = จ่ายเดือนนี้ · ไม่ติ๊ก = ข้ามไว้ (ไม่ลบ)">` : ""}<input data-line="${kind}" data-i="${i}" data-k="name" maxlength="40" value="${esc(x.name)}" placeholder="${ph}" aria-label="ชื่อรายการ">
    <input data-line="${kind}" data-i="${i}" data-k="amount" class="num" type="number" inputmode="decimal" min="0" step="0.01" value="${x.amount || ""}" placeholder="บาท" aria-label="จำนวนเงิน">
    ${bills ? `<button type="button" data-mv-line="-1" data-i="${i}" aria-label="เลื่อนขึ้น (สำคัญกว่า)" ${i === 0 ? "disabled" : ""}>↑</button>
    <button type="button" data-mv-line="1" data-i="${i}" aria-label="เลื่อนลง" ${i === items.length - 1 ? "disabled" : ""}>↓</button>` : ""}
    <button type="button" data-rm-line="${kind}" data-i="${i}" aria-label="ลบรายการ">×</button>${bills ? billMetaHTML(x, i) : ""}</div>`).join("")
    : `<div class="muted" style="font-size:14px">ยังไม่มีรายการ</div>`;
  if (kind === "bills") $("billsDraftTotal").textContent = baht(sumItems(items.filter(x => !x.off)));
}
const onLineEdit = (e) => {
  const l = e.target.closest("[data-line]"); if (!l) return;
  state.draft[l.dataset.line][+l.dataset.i][l.dataset.k] = l.value;
  if (l.dataset.line === "bills") $("billsDraftTotal").textContent = baht(sumItems(state.draft.bills.filter(x => !x.off)));
};
document.addEventListener("input", onLineEdit);
document.addEventListener("change", (e) => { if (e.target.matches && e.target.matches("select[data-line]")) onLineEdit(e); });
// ติ๊กหน้ารายการจ่ายตามลำดับ: ไม่ติ๊ก = เดือนนี้ไม่จ่าย แต่เก็บรายการไว้ เดือนหน้าติ๊กกลับได้
document.addEventListener("change", (e) => {
  const c = e.target.closest("[data-line-on]"); if (!c) return;
  const x = state.draft.bills[+c.dataset.lineOn]; if (!x) return;
  if (c.checked) delete x.off; else x.off = true;
  renderLines("bills");
});
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-add-line]"); if (a) { state.draft[a.dataset.addLine].push({ name: "", amount: "" }); renderLines(a.dataset.addLine); const ins = $("lines-" + a.dataset.addLine).querySelectorAll("input"); ins[ins.length - 2]?.focus(); }
  const mv = e.target.closest("[data-mv-line]");
  if (mv) { const a = state.draft.bills, i = +mv.dataset.i, j = i + +mv.dataset.mvLine; if (j >= 0 && j < a.length) { [a[i], a[j]] = [a[j], a[i]]; renderLines("bills"); } }
  const r = e.target.closest("[data-rm-line]"); if (r) { state.draft[r.dataset.rmLine].splice(+r.dataset.i, 1); renderLines(r.dataset.rmLine); }
});
const cleanLines = (arr) => arr.filter(x => String(x.name).trim() || +x.amount > 0).map(x => ({ name: String(x.name).trim() || "ไม่ระบุ", amount: round2(x.amount), ...(x.off ? { off: true } : {}),
  ...(x.who && x.who !== "shared" ? { who: x.who } : {}), ...(x.cat ? { cat: x.cat } : {}) }));
// รายจ่ายหลัก: ของใคร + ใช้ทำอะไร (หมวดเดียวกับปุ่ม +) · ใช้ตอนฝากเงินคงเหลือ ลงเป็นรายจ่ายในหน้ารับ–จ่าย
const BILL_DEF_CAT = "ค่าเช่า/ผ่อนบ้าน";
// เดาหมวดจากชื่อรายการ (ใช้เมื่อยังไม่ได้เลือกเอง)
function guessBillCat(name) {
  const n = String(name || "");
  if (/น้ำ|ไฟ|เน็ต|อินเทอร์|มือถือ|โทรศัพท์|wifi|แก๊ส/i.test(n)) return "ค่าน้ำค่าไฟ";
  if (/รถ|น้ำมัน|ทางด่วน|bts|mrt|เดินทาง|ค่ารถ/i.test(n)) return "เดินทาง";
  if (/อาหาร|กับข้าว|ข้าว|ตลาด/.test(n)) return "อาหาร";
  if (/ของใช้|ผงซักฟอก|ทิชชู่/.test(n)) return "ของใช้ในบ้าน";
  if (/เรียน|เทอม|โรงเรียน|ค่าเทอม|หนังสือ/.test(n)) return "การศึกษา";
  if (/ยา|หมอ|ประกัน|โรงพยาบาล/.test(n)) return "สุขภาพ";
  if (/netflix|youtube|spotify|บันเทิง/i.test(n)) return "บันเทิง";
  return BILL_DEF_CAT;
}
function billCatOpts() { return [...CATEGORIES.expense.map(c => [c[0], c[1]]).filter(c => c[0] !== OTHER_CAT), ...customCats("expense").map(c => [c.name, c.icon]), [OTHER_CAT, "📦"]]; }
function billMetaHTML(x, i) {
  const who = x.who && state.members.some(m => m.id === x.who) ? x.who : "shared", cat = x.cat || guessBillCat(x.name);
  const cats = billCatOpts(); if (!cats.some(c => c[0] === cat)) cats.unshift([cat, catIcon("expense", cat)]);
  return `<div class="li-meta"><label><span>ของใคร</span><select data-line="bills" data-i="${i}" data-k="who" aria-label="รายจ่ายนี้ของใคร">
      <option value="shared"${who === "shared" ? " selected" : ""}>🏠 ใช้ร่วมกัน</option>${state.members.map(m => `<option value="${esc(m.id)}"${m.id === who ? " selected" : ""}>${esc(m.display_name)}</option>`).join("")}</select></label>
    <label><span>ใช้ทำอะไร</span><select data-line="bills" data-i="${i}" data-k="cat" aria-label="หมวดรายจ่าย">${cats.map(([c, e]) => `<option value="${esc(c)}"${c === cat ? " selected" : ""}>${e} ${esc(c)}</option>`).join("")}</select></label></div>`;
}

/* ---------- pay settings sheet ---------- */
function fillDaySelect(sel, val) { sel.innerHTML = Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}">${i + 1 === 31 ? "31 (สิ้นเดือน)" : i + 1}</option>`).join(""); sel.value = String(val); }
function setPayType(t) {
  state.draft.payType = t;
  document.querySelectorAll("[data-paytype]").forEach(b => b.setAttribute("aria-pressed", b.dataset.paytype === t));
  $("psBaseLabel").textContent = t === "daily" ? "ค่าแรงต่อวัน (บาท)" : "ฐานเงินเดือน (บาท)";
  $("psTypeHint").textContent = t === "daily"
    ? "รายวัน: ได้ค่าแรงเฉพาะวันที่บันทึกว่า “มาทำงาน” ในปฏิทิน · OT ต่อชม. = ค่าแรง ÷ 8"
    : "รายเดือน: ได้เงินเดือนเต็มรอบ หักเฉพาะวัน “ขาด/ไม่รับเงิน” วันละ เงินเดือน ÷ 30 · OT ต่อชม. = เงินเดือน ÷ 240";
  updateRangePreview();
}
document.querySelectorAll("[data-paytype]").forEach(b => b.onclick = () => setPayType(b.dataset.paytype));
function updateRangePreview() {
  const M = monthStart(state.anchor), r = cycleRange(M, +$("psStart").value, +$("psEnd").value);
  const f = (d) => d.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
  $("psRangePreview").textContent = `รอบ ${monthLabel(M)} = ${f(r.start)} ถึง ${f(r.end)}`;
  const h = (+$("psBase").value || 0) / (state.draft.payType === "daily" ? 8 : 240);
  $("psOt10").placeholder = h ? round2(h) : "อัตโนมัติ"; $("psOt15").placeholder = h ? round2(h * 1.5) : "อัตโนมัติ"; $("psOt20").placeholder = h ? round2(h * 2) : "อัตโนมัติ"; $("psOt30").placeholder = h ? round2(h * 3) : "อัตโนมัติ";
}
$("btnPaySettings").onclick = () => {
  const s = state.salPay.settings, M = monthStart(state.anchor);
  $("payTitle").textContent = `ตั้งค่าเงินเดือน · ${memberName(state.salMember)}`;
  $("payHint").textContent = `ค่าที่บันทึกจะใช้ตั้งแต่รอบ ${monthLabel(M)} เป็นต้นไป รอบก่อนหน้าไม่เปลี่ยน`;
  $("psBase").value = +s.base_salary || ""; $("psShift").value = +s.shift_rate || "";
  fillDaySelect($("psStart"), s.start_day); fillDaySelect($("psEnd"), s.end_day);
  $("psOt10").value = s.ot10_rate ?? ""; $("psOt15").value = s.ot15_rate ?? ""; $("psOt20").value = s.ot20_rate ?? ""; $("psOt30").value = s.ot30_rate ?? "";
  state.draft.incomes = (s.incomes || []).map(x => ({ ...x })); state.draft.deductions = (s.deductions || []).map(x => ({ ...x }));
  state.draft.dailyIncomes = (s.daily_incomes || []).map(x => ({ ...x }));
  setPayType(s.pay_type === "daily" ? "daily" : "monthly");
  renderLines("incomes"); renderLines("deductions"); renderLines("dailyIncomes"); updateRangePreview(); $("payErr").textContent = "";
  openSheet("sheetPay");
};
["psStart", "psEnd", "psBase"].forEach(id => $(id).addEventListener("input", updateRangePreview));
$("formPay").onsubmit = async (e) => {
  e.preventDefault();
  const rate = (id) => { const v = $(id).value.trim(); return v === "" ? null : round2(v); };
  const row = {
    family_id: state.family.id, member_id: state.salMember, effective_month: ymd(monthStart(state.anchor)),
    pay_type: state.draft.payType === "daily" ? "daily" : "monthly",
    base_salary: Math.max(0, round2($("psBase").value)), shift_rate: Math.max(0, round2($("psShift").value)),
    start_day: +$("psStart").value, end_day: +$("psEnd").value,
    ot10_rate: rate("psOt10"), ot15_rate: rate("psOt15"), ot20_rate: rate("psOt20"), ot30_rate: rate("psOt30"),
    incomes: cleanLines(state.draft.incomes), deductions: cleanLines(state.draft.deductions)
  };
  const di = cleanLines(state.draft.dailyIncomes || []);
  if (di.length || (state.salPay.settings.daily_incomes || []).length) row.daily_incomes = di;
  const btn = $("btnSavePay"); btn.disabled = true;
  try { await api.savePaySettings(row); closeSheet("sheetPay"); toast("บันทึกการตั้งค่าแล้ว"); await reload(); }
  catch (err) { $("payErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};

/* ---------- bills sheet ---------- */
function openBills() {
  const M = monthStart(state.anchor), b = billsFor(ymd(M));
  $("billsTitle").textContent = `รายจ่ายหลัก · ${monthLabel(M)}`;
  $("billsHint").textContent = `ติ๊ก ✓ หน้ารายการ = จ่ายเดือนนี้ · ไม่ติ๊ก = ข้ามเดือนนี้แต่เก็บรายการไว้ · เลือก "ของใคร" และ "ใช้ทำอะไร" ได้ (ตอนกดฝากเงินคงเหลือ จะลงเป็นรายจ่ายในหน้ารับ–จ่ายตามนี้) · เรียงจากสำคัญมากไปน้อย (บนสุดจ่ายก่อน) ใช้ปุ่ม ↑ ↓ จัดลำดับ · ใช้ตั้งแต่ ${monthLabel(M)} เป็นต้นไป เดือนที่ไม่ได้ตั้งจะใช้ของเดือนก่อนหน้า · ไม่ต้องบันทึกซ้ำในปุ่ม +`;
  state.draft.bills = (b?.items || []).map(x => ({ ...x }));
  if (!state.draft.bills.length) state.draft.bills.push({ name: "", amount: "" });
  renderLines("bills"); $("billsErr").textContent = "";
  openSheet("sheetBills");
}
$("btnEditBills2").onclick = openBills;
document.addEventListener("click", (e) => { if (e.target.closest("[data-open-bills]")) openBills(); });
$("formBills").onsubmit = async (e) => {
  e.preventDefault();
  const btn = $("btnSaveBills"); btn.disabled = true;
  try { await api.saveBills({ family_id: state.family.id, effective_month: ymd(monthStart(state.anchor)), items: cleanLines(state.draft.bills) }); closeSheet("sheetBills"); toast("บันทึกรายจ่ายหลักแล้ว"); await reload(); }
  catch (err) { $("billsErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};

/* =========================================================
   SHEETS + ADD TRANSACTION
   ========================================================= */
let lastFocus = null;
function openSheet(id) { lastFocus = document.activeElement; $(id).classList.remove("hidden"); }
function closeSheet(id) { $(id).classList.add("hidden"); try { lastFocus?.focus?.({ preventScroll: true }); } catch (e) { /* ไม่เป็นไร */ } }
// เปิดแผ่นแล้ว: ล็อกหน้าข้างหลังไม่ให้เลื่อน/โดนแตะ และให้แผ่นเริ่มที่บนสุดเสมอ (แก้อาการบน iPhone)
(() => {
  let lockedY = null;
  const scrims = [...document.querySelectorAll(".scrim")];
  const sync = () => {
    const any = scrims.some(sc => !sc.classList.contains("hidden"));
    const b = document.body;
    if (any && lockedY === null) {
      lockedY = window.scrollY || 0;
      Object.assign(b.style, { position: "fixed", top: `-${lockedY}px`, left: "0", right: "0", width: "100%" });
      b.classList.add("sheet-open");
    } else if (!any && lockedY !== null) {
      const y = lockedY; lockedY = null;
      Object.assign(b.style, { position: "", top: "", left: "", right: "", width: "" });
      b.classList.remove("sheet-open"); window.scrollTo(0, y);
    }
  };
  const mo = new MutationObserver((ms) => {
    ms.forEach(m => { const sc = m.target;
      if (m.oldValue?.split(/\s+/).includes("hidden") && !sc.classList.contains("hidden")) { const sh = sc.querySelector(".sheet"); if (sh) sh.scrollTop = 0; } });
    sync();
  });
  scrims.forEach(sc => mo.observe(sc, { attributes: true, attributeFilter: ["class"], attributeOldValue: true }));
})();
document.querySelectorAll(".scrim").forEach(sc => sc.addEventListener("click", (e) => { if (e.target === sc || e.target.closest("[data-close]")) closeSheet(sc.id); }));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const open = [...document.querySelectorAll(".scrim")].filter(s => !s.classList.contains("hidden")).pop();
  if (open) closeSheet(open.id);
});

function renderWho() {
  const inc = state.tx.type === "income";
  $("whoLabel").textContent = inc ? "รายรับของใคร" : "ใครใช้จ่าย";
  if (solo() && state.tx.who === "shared" && !(state.tx.edit && state.tx.edit.scope === "shared")) state.tx.who = state.me.id;
  const opts = state.members.map(m => ({ id: m.id, html: `${avatarHTML(m)}${esc(m.display_name)}` }))
    .concat(solo() && state.tx.who !== "shared" ? [] : [{ id: "shared", html: inc ? "🏠 ของบ้าน" : "🏠 ใช้ร่วมกัน" }]);
  $("whoGrid").innerHTML = opts.map(o => `<button type="button" class="chip" data-who="${esc(o.id)}" aria-pressed="${o.id === state.tx.who}">${o.html}</button>`).join("");
  $("txHint").classList.toggle("hidden", !inc || feat("salary_overview"));
  $("txHint").textContent = "บันทึกเงินเดือนที่ได้รับจริงเป็นรายรับหมวด “เงินเดือน” ได้ที่นี่ หน้าภาพรวมจะนับจากรายการนี้";
}
const chipsFor = (sel, extra = []) => state.members.map(m => ({ id: m.id, html: `${avatarHTML(m)}${esc(m.display_name)}` })).concat(extra)
  .map(o => `<button type="button" class="chip" data-pick="${esc(o.id)}" aria-pressed="${o.id === sel}">${o.html}</button>`).join("");
function renderLoanBox() {
  const t = state.tx, borrow = t.loanAction === "borrow";
  document.querySelectorAll("[data-loan-action]").forEach(b => b.setAttribute("aria-pressed", b.dataset.loanAction === t.loanAction));
  $("loanWhoLbl").textContent = borrow ? "ใครยืม" : "ใครคืน";
  $("loanWho").innerHTML = chipsFor(t.loanWho, [{ id: "other", html: "👤 คนนอกบ้าน" }]);
  $("loanNameField").classList.toggle("hidden", t.loanWho !== "other");
  const L = loanBook(); $("lenderList").innerHTML = L.filter(g => !g.memberId).map(g => `<option value="${esc(g.borrower)}">`).join("");
  $("loanSplitLbl").textContent = borrow ? "ให้ยืมจากบัญชีไหน เท่าไร (ใส่ได้หลายบัญชี)" : "รับเงินคืนเข้าบัญชีไหน เท่าไร";
  // ค้างคืนของคนนี้ แยกตามบัญชี
  const key = t.loanWho === "other" ? "n:" + ($("loanFrom").value.trim() || "") : "m:" + t.loanWho, g = L.find(x => x.key === key);
  const prev = {}; document.querySelectorAll("[data-split]").forEach(i => prev[i.dataset.split] = i.value);
  $("loanSplit").innerHTML = acctList().map(a => { const owe = g?.accts[a.id] || 0;
    return `<div class="split-row"><div><b>${esc(a.emoji)} ${esc(a.name)}</b><small class="num">ในบัญชี ${bahtR(acctBalance(a.id))}${owe > 0.004 ? ` · คนนี้ค้าง ${bahtR(owe)}` : ""}</small></div>
      <input class="num" type="number" inputmode="decimal" min="0" step="0.01" data-split="${esc(a.id)}" value="${prev[a.id] ?? (t.splitInit?.[a.id] || "")}" placeholder="0" aria-label="จำนวนจาก ${esc(a.name)}"></div>`; }).join("");
  t.splitInit = null;
  updLoanTotal(); updLoanHint();
  $("txNote").placeholder = borrow ? "ยืมไปทำอะไร" : "ไม่ใส่ก็ได้";
}
function updLoanHint() {
  const t = state.tx, key = t.loanWho === "other" ? "n:" + ($("loanFrom").value.trim() || "") : "m:" + t.loanWho, g = loanBook().find(x => x.key === key);
  $("loanHint").classList.toggle("hidden", !g);
  if (g) $("loanHint").innerHTML = `${esc(g.borrower)} ยืมไปทั้งหมด ${baht(g.borrowed)} · คืนแล้ว ${baht(g.repaid)} · <b>ค้าง ${baht(Math.max(0, g.left))}</b>`
    + Object.entries(g.accts).filter(([, v]) => v > 0.004).map(([k, v]) => `<br>↳ ${esc(acctName(k === MAIN ? null : k))} ค้าง ${baht(v)}`).join("");
}
function updLoanTotal() { const tot = [...document.querySelectorAll("[data-split]")].reduce((a, i) => a + (+i.value || 0), 0); $("loanTotal").textContent = baht(round2(tot)); return round2(tot); }
$("loanSplit").addEventListener("input", updLoanTotal);
function renderAdvBox() {
  const t = state.tx, pay = t.advAction === "pay";
  document.querySelectorAll("[data-adv-action]").forEach(b => b.setAttribute("aria-pressed", b.dataset.advAction === t.advAction));
  $("advPayLbl").textContent = pay ? "ใครออกเงิน" : "ใครคืนเงิน";
  $("advToLbl").textContent = pay ? "ออกให้ใคร" : "คืนให้ใคร";
  $("advPayer").innerHTML = chipsFor(t.advFrom); $("advTo").innerHTML = chipsFor(t.advTo);
  const A = advanceBook(), f = t.advFrom, to = t.advTo;
  let hint = state.members.length < 2 ? "ต้องมีสมาชิกในบ้านอย่างน้อย 2 คน" : "";
  if (f && to && f !== to) { const p = A.pairs.find(x => (x.from === f && x.to === to) || (x.from === to && x.to === f));
    hint = p ? `ตอนนี้ ${esc(memberName(p.from))} ค้างคืน ${esc(memberName(p.to))} <b class="num">${bahtR(p.amount)}</b>` : "ตอนนี้สองคนนี้ไม่มียอดค้างกัน"; }
  if (f && f === to) hint = "เลือกคนละคนกัน";
  $("advHint").classList.toggle("hidden", !hint); $("advHint").innerHTML = hint;
  $("txNote").placeholder = pay ? "ออกค่าอะไรให้" : "ไม่ใส่ก็ได้";
}
function setTxType(type, keepCat = false) {
  state.tx.type = type;
  document.querySelectorAll("#formTx [data-type]").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === type));
  const flow = type === "expense" || type === "income";
  document.querySelector("#formTx .amount-box").classList.toggle("hidden", type === "loan");
  $("txSlipBox").classList.toggle("hidden", !flow);
  $("flowBox").classList.toggle("hidden", !flow); $("loanBox").classList.toggle("hidden", type !== "loan"); $("advBox").classList.toggle("hidden", type !== "advance");
  $("txHint").classList.add("hidden");
  if (flow) {
    if (!keepCat || !state.tx.category) state.tx.category = CATEGORIES[type][0][0];
    paintCatGrid();
    $("txNote").placeholder = "ไม่ใส่ก็ได้";
    renderWho();
  } else if (type === "loan") renderLoanBox(); else renderAdvBox();
  $("recurRow").classList.toggle("hidden", !flow || !!state.tx.edit || !feat("recurring"));
  renderQuick();
}
// รายการที่ใช้บ่อย: จาก 120 วันล่าสุด จับกลุ่ม หมวด+โน้ต+จำนวน+ใคร
function renderQuick() {
  const t = state.tx, el = $("quickRow");
  if (t.edit || (t.type !== "expense" && t.type !== "income")) { el.classList.add("hidden"); return; }
  const since = ymd(addDays(today0(), -120)), freq = {};
  state.data.txs.filter(x => x.type === t.type && !isCarryCat(x.category) && !billNoteM(x.note) && countable(x) && x.tx_date >= since && !x.recurring_id).forEach(x => {
    const who = x.scope === "shared" ? "shared" : x.member_id, k = [x.category, x.note || "", +x.amount, who].join("|"); freq[k] = (freq[k] || 0) + 1; });
  const top = Object.entries(freq).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 8);
  el.classList.toggle("hidden", !top.length);
  el.innerHTML = top.map(([k]) => { const [c, n, a, w] = k.split("|");
    return `<button type="button" data-quick="${esc(k)}"><b>${catIcon(t.type, c)} ${esc(n || c)}</b>${bahtR(a)} · ${w === "shared" ? "ร่วมกัน" : esc(memberName(w))}</button>`; }).join("");
}
$("quickRow").addEventListener("click", (e) => {
  const b = e.target.closest("[data-quick]"); if (!b) return;
  const [c, n, a, w] = b.dataset.quick.split("|");
  state.tx.category = c; state.tx.who = state.members.some(m => m.id === w) || w === "shared" ? w : "shared";
  $("txAmount").value = a; $("txNote").value = n; setTxType(state.tx.type, true); toast("กรอกให้แล้ว ตรวจแล้วกดบันทึก");
});
$("recurRow").addEventListener("click", () => { const sw = $("swRecur"); sw.setAttribute("aria-checked", sw.getAttribute("aria-checked") !== "true"); updRecurTxt(); });
$("txDate").addEventListener("change", updRecurTxt);
function updRecurTxt() { const d = $("txDate").value ? parseYmd($("txDate").value) : today0(); $("recurTxt").textContent = `บันทึกให้อัตโนมัติทุกวันที่ ${d.getDate()} ของเดือน`; }
document.querySelectorAll("#formTx [data-type]").forEach(b => b.onclick = () => setTxType(b.dataset.type));
document.querySelectorAll("[data-loan-action]").forEach(b => b.onclick = () => { state.tx.loanAction = b.dataset.loanAction; renderLoanBox(); });
document.querySelectorAll("[data-adv-action]").forEach(b => b.onclick = () => { state.tx.advAction = b.dataset.advAction; renderAdvBox(); });
$("loanWho").addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (b) { state.tx.loanWho = b.dataset.pick; renderLoanBox(); } });
$("loanFrom").addEventListener("input", updLoanHint);
$("advPayer").addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (b) { state.tx.advFrom = b.dataset.pick; renderAdvBox(); } });
$("advTo").addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (b) { state.tx.advTo = b.dataset.pick; renderAdvBox(); } });
$("whoGrid").addEventListener("click", (e) => { const b = e.target.closest("[data-who]"); if (!b) return; state.tx.who = b.dataset.who; renderWho(); });
$("catGrid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]"); if (!b) return;
  if (b.dataset.cat === OTHER_CAT) { // "อื่น ๆ": เปิดรายการที่จำไว้ให้เลือก
    const open = !$("catOther").classList.contains("hidden");
    if (!isCustomCat(state.tx.type, state.tx.category)) state.tx.category = OTHER_CAT;
    paintCatGrid(); if (open) closeCatOther(); else openCatOther(); return;
  }
  state.tx.category = b.dataset.cat; closeCatOther(); paintCatGrid();
});
function openAdd(o = {}) {
  const others = state.members.filter(m => m.id !== state.me.id), ed = o.edit || null, de = o.editDebt || null;
  state.tx.edit = ed; state.tx.editDebt = de;
  Object.assign(state.tx, { who: o.who || (solo() ? state.me.id : "shared"), loanAction: o.loanAction || "borrow", loanWho: o.loanWho || "other", splitInit: o.splitInit || null,
    advAction: o.advAction || "pay", advFrom: o.advFrom || state.me.id, advTo: o.advTo || others[0]?.id || null, category: null });
  $("loanFrom").value = o.lender || ""; $("loanSplit").innerHTML = "";
  $("txAmount").value = o.amount || ""; $("txNote").value = ""; $("txErr").textContent = ""; closeCatOther();
  const t = today0(), r = periodRange(effPeriod());
  $("txDate").value = o.date || ymd(t >= r.start && t <= r.end ? t : (effPeriod() === "all" ? t : r.start));
  $("swRecur").setAttribute("aria-checked", "false");
  if (ed) {
    Object.assign(state.tx, { who: ed.scope === "shared" ? "shared" : ed.member_id, category: ed.category });
    $("txAmount").value = ed.amount; $("txNote").value = ed.note || ""; $("txDate").value = ed.tx_date;
  }
  if (de) {
    if (de.kind === "loan") { const init = {}; (state.data.moves || []).filter(m => m.debt_id === de.id).forEach(m => init[acctKey(m.account_id)] = (init[acctKey(m.account_id)] || 0) + +m.amount);
      Object.assign(state.tx, { loanAction: de.action, loanWho: de.member_id || "other", splitInit: Object.keys(init).length ? init : { [MAIN]: +de.amount } }); }
    else Object.assign(state.tx, { advAction: de.action, advFrom: de.member_id, advTo: de.other_id });
    $("loanFrom").value = de.kind === "loan" && !de.member_id ? de.member_name : "";
    $("txAmount").value = de.amount; $("txNote").value = de.note || ""; $("txDate").value = de.tx_date;
  }
  TXSLIP.reset(ed?.slip_path || null);
  $("txTitle").textContent = ed || de ? "แก้ไขรายการ" : "บันทึกรายการ";
  // ตอนแก้ไข: เปลี่ยนได้แค่ในกลุ่มเดียวกัน (รับ/จ่าย หรือ กู้ยืม หรือ ออกให้ก่อน)
  document.querySelectorAll("#formTx [data-type]").forEach(b => b.disabled = !!(ed && !["expense", "income"].includes(b.dataset.type)) || !!(de && b.dataset.type !== (de.kind === "loan" ? "loan" : "advance")));
  $("btnDelInSheet")?.classList.toggle("hidden", !(ed || de));
  updRecurTxt();
  setTxType(de ? (de.kind === "loan" ? "loan" : "advance") : ed ? ed.type : (o.type || "expense"), !!ed);
  openSheet("sheetTx"); if (!ed && !de) setTimeout(() => $("txAmount").focus(), 60);
}
$("btnAdd").onclick = () => openAdd({}); // เริ่มที่ “รายจ่าย” เสมอ
$("btnDelInSheet").onclick = async () => {
  const t = state.tx; if (!(t.edit || t.editDebt) || !confirm(t.edit ? delTxMsg(t.edit.id) : "ลบรายการนี้?")) return;
  try { if (t.edit) await deleteTxCascade(t.edit.id); else await api.deleteDebt(t.editDebt.id); closeSheet("sheetTx"); toast("ลบรายการแล้ว"); await reload(); }
  catch (err) { $("txErr").textContent = friendlyError(err); }
};
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-del],[data-del-debt]")) return;
  const r = e.target.closest("[data-edit-tx]"); if (r) { const t = state.data.txs.find(x => x.id === r.dataset.editTx); if (t) openAdd({ edit: t }); }
  const d = e.target.closest("[data-edit-debt]"); if (d) { const t = (state.data.debts || []).find(x => x.id === d.dataset.editDebt); if (t) openAdd({ editDebt: t }); }
});
document.addEventListener("keydown", (e) => { if (e.key !== "Enter") return; const r = e.target.closest?.("[data-edit-tx],[data-edit-debt]"); if (r) r.click(); });
document.addEventListener("click", (e) => {
  const r = e.target.closest("[data-repay]");
  if (r) { const [key, left] = r.dataset.repay.split("|"); const g = loanBook().find(x => x.key === key); if (!g) return;
    // เสนอให้คืนเข้าบัญชีเดิมที่ให้ยืมไป ตามสัดส่วนที่ค้าง
    const init = {}; Object.entries(g.accts).forEach(([k, v]) => { if (v > 0.004) init[k] = round2(v); });
    if (!Object.keys(init).length) init[MAIN] = round2(left);
    openAdd({ type: "loan", loanAction: "repay", loanWho: g.memberId || "other", lender: g.memberId ? "" : g.borrower, splitInit: init }); }
  const st = e.target.closest("[data-settle]");
  if (st) { const [from, to, amt] = st.dataset.settle.split("|"); openAdd({ type: "advance", advAction: "settle", advFrom: from, advTo: to, amount: round2(amt) }); }
  const nd = e.target.closest("[data-new-debt]"); if (nd) openAdd({ type: nd.dataset.newDebt });
});
$("formTx").onsubmit = async (e) => {
  e.preventDefault();
  const t = state.tx, amount = round2($("txAmount").value);
  if (t.type !== "loan" && !(amount > 0)) { $("txErr").textContent = "ใส่จำนวนเงินมากกว่า 0"; $("txAmount").focus(); return; }
  if (!$("txDate").value) { $("txErr").textContent = "เลือกวันที่"; return; }
  if (t.type === "loan" || t.type === "advance") {
    let row;
    if (t.type === "loan") {
      const name = t.loanWho === "other" ? $("loanFrom").value.trim() : memberName(t.loanWho);
      if (!name) { $("txErr").textContent = "ใส่ชื่อคนยืม"; $("loanFrom").focus(); return; }
      const splits = [...document.querySelectorAll("[data-split]")].filter(i => +i.value > 0).map(i => ({ id: i.dataset.split, amount: round2(i.value) }));
      if (!splits.length) { $("txErr").textContent = "ใส่จำนวนเงินอย่างน้อย 1 บัญชี"; return; }
      t.splits = splits;
      row = { kind: "loan", action: t.loanAction, member_id: t.loanWho === "other" ? null : t.loanWho, member_name: name, other_id: null, other_name: splits.map(x => acctName(x.id === MAIN ? null : x.id)).join(", ").slice(0, 40) };
    } else {
      if (!t.advFrom || !t.advTo || t.advFrom === t.advTo) { $("txErr").textContent = "เลือกคนออกเงินและคนรับ ให้เป็นคนละคน"; return; }
      row = { kind: "advance", action: t.advAction, member_id: t.advFrom, member_name: memberName(t.advFrom), other_id: t.advTo, other_name: memberName(t.advTo) };
    }
    const btn = $("btnSaveTx"); btn.disabled = true;
    try { const amt = t.type === "loan" ? round2(t.splits.reduce((a, x) => a + x.amount, 0)) : amount;
      const body = { ...row, amount: amt, note: $("txNote").value.trim(), tx_date: $("txDate").value };
      let debtId;
      if (t.editDebt) { await api.updateDebt(t.editDebt.id, body); debtId = t.editDebt.id; if (t.type === "loan") await api.deleteMovesByDebt(debtId); }
      else debtId = (await api.addDebt({ family_id: state.family.id, ...body })).id;
      if (t.type === "loan") await api.addMoves(t.splits.map(x => ({ family_id: state.family.id, account_id: x.id === MAIN ? null : x.id, kind: t.loanAction === "borrow" ? "loan_out" : "loan_in", amount: x.amount, note: `${t.loanAction === "borrow" ? "ให้" : "รับคืนจาก"} ${row.member_name}${t.loanAction === "borrow" ? " ยืม" : ""}`, move_date: body.tx_date, slip_path: null, debt_id: debtId })));
      closeSheet("sheetTx"); toast("บันทึกแล้ว"); await reload(); }
    catch (err) { $("txErr").textContent = friendlyError(err); }
    finally { btn.disabled = false; }
    return;
  }
  const shared = state.tx.who === "shared";
  const btn = $("btnSaveTx"); btn.disabled = true;
  let newSlip = null;
  try {
    const sl = await TXSLIP.commit(`${state.family.id}/${state.me.id}/tx-${Date.now()}.jpg`); newSlip = sl.uploaded;
    const slipPatch = sl.changed ? { slip_path: sl.path } : {};
    const body = { member_id: shared ? (t.edit && t.edit.scope === "shared" ? t.edit.member_id : state.me.id) : state.tx.who, type: state.tx.type, scope: shared ? "shared" : "personal",
      amount, category: state.tx.category, note: $("txNote").value.trim(), tx_date: $("txDate").value };
    if (t.edit) await api.updateTx(t.edit.id, { ...body, ...slipPatch });
    else if ($("swRecur").getAttribute("aria-checked") === "true" && feat("recurring")) {
      const d = parseYmd(body.tx_date), rec = await api.addRecurring({ family_id: state.family.id, ...body, day_of_month: d.getDate(), start_month: ymd(monthStart(d)) });
      await api.addTx({ family_id: state.family.id, ...body, ...slipPatch, recurring_id: rec.id, recurring_month: ymd(monthStart(d)) });
    } else await api.addTx({ family_id: state.family.id, ...body, ...slipPatch });
    newSlip = null;
    if (sl.old && !(state.data.wslips || []).some(r => (r.slips || []).some(f => f.path === sl.old))) { try { await api.removeFiles([sl.old]); } catch (x) { console.warn(x); } }   // สลิปที่ใช้ร่วมกับจ่ายตามลำดับ ไม่ลบไฟล์
    closeSheet("sheetTx"); toast("บันทึกแล้ว");
    const d = parseYmd($("txDate").value), r = periodRange(effPeriod());
    if (effPeriod() !== "all" && (d < r.start || d > r.end)) state.anchor = d;
    await reload();
  } catch (err) {
    if (newSlip) { try { await api.removeFiles([newSlip]); } catch (x) { /* ไม่เป็นไร */ } }
    $("txErr").textContent = /slip_path/.test(String(err?.message || err)) ? "แนบสลิปไม่ได้: ให้รันไฟล์ supabase-sb-biz.sql ใน Supabase ก่อน" : friendlyError(err);
  }
  finally { btn.disabled = false; }
};

/* ---------- family settings / reset ---------- */
function renderRecurringList() {
  const list = [...(state.data.recurring || [])].sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
  $("recurList").innerHTML = list.length ? list.map(r => { const mine = r.created_by === state.user.id || can("tx_all");
    return `<div class="perm-row"><div style="min-width:0"><b>${catIcon(r.type, r.category)} ${esc(r.note || r.category)} <span class="num" style="color:${r.type === "income" ? "var(--income)" : "var(--expense)"}">${r.type === "income" ? "+" : "−"}${bahtR(r.amount)}</span></b>
      <small>ทุกวันที่ ${r.day_of_month} · ${r.scope === "shared" ? "ใช้ร่วมกัน" : esc(memberName(r.member_id))} · เริ่ม ${monthLabel(parseYmd(r.start_month))}${r.active ? "" : " · หยุดชั่วคราว"}</small></div>
      <div style="display:flex;gap:6px;align-items:center">${mine ? `<button type="button" class="switch brand" role="switch" aria-checked="${!!r.active}" aria-label="เปิดใช้งาน" data-rec-toggle="${esc(r.id)}"></button>
        <button type="button" class="rm-btn" style="margin:0" data-rec-del="${esc(r.id)}">ลบ</button>` : ""}</div></div>`; }).join("")
    : `<div class="muted" style="font-size:14px">ยังไม่มีรายการประจำ</div>`;
}
document.addEventListener("click", async (e) => {
  const t = e.target.closest("[data-rec-toggle]"), d = e.target.closest("[data-rec-del]"); if (!t && !d) return;
  try {
    if (t) { const r = state.data.recurring.find(x => x.id === t.dataset.recToggle); await api.updateRecurring(r.id, { active: !r.active }); toast(r.active ? "หยุดชั่วคราวแล้ว" : "เปิดใช้งานแล้ว"); }
    else { if (!confirm("ลบรายการประจำนี้? (รายการที่บันทึกไปแล้วยังอยู่)")) return; await api.deleteRecurring(d.dataset.recDel); toast("ลบแล้ว"); }
    await reload();
  } catch (err) { toast(friendlyError(err)); }
});
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; if (state.tab === "settings") renderInstall(); });
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
function installText() {
  if (isStandalone()) return "ติดตั้งเป็นแอปบนเครื่องนี้แล้ว ✓";
  if (isIOS()) return "iPhone/iPad: เปิดใน Safari → กดปุ่มแชร์ (สี่เหลี่ยมมีลูกศรขึ้น) → “เพิ่มไปยังหน้าจอโฮม”";
  return installEvt ? "กดปุ่มด้านล่าง แล้วสมุดบ้านจะมีไอคอนบนหน้าจอ เปิดเต็มจอเหมือนแอปทั่วไป" : "Android: เปิดใน Chrome → เมนู ⋮ → “ติดตั้งแอป” หรือ “เพิ่มลงในหน้าจอหลัก”";
}
function renderInstall() { $("installTxt").textContent = installText(); $("btnInstall").classList.toggle("hidden", !installEvt || isStandalone()); }
$("btnInstall").onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; renderInstall(); };
$("btnWizard").onclick = () => openWizard(true);

/* ---------- ตัวช่วยตั้งค่าครั้งแรก ---------- */
const WZ_KEY = () => "samudbaan-setup-" + state.me.id;
let wz = null;
function maybeWizard() {
  if (wz || !state.me || isChild(meMember())) return;
  let done = false; try { done = !!localStorage.getItem(WZ_KEY()); } catch (e) { done = true; }
  if (done) return;
  const hasPay = (state.data.settings || []).some(x => x.member_id === state.me.id), hasTx = state.data.txs.some(t => t.created_by === state.user.id);
  if (!hasPay && !hasTx) openWizard(false);
}
function openWizard() {
  const steps = ["welcome"];
  if (feat("salary")) steps.push("pay");
  if (can("bills")) steps.push("bills");
  if (can("family")) steps.push("features");
  steps.push("done");
  const st = settingsFor(state.me.id, ymd(monthStart(today0())));
  wz = { steps, i: 0, name: meMember().display_name, payType: st?.pay_type || "monthly", base: st ? +st.base_salary : "", sd: st ? st.start_day : 1, ed: st ? st.end_day : 31,
    bills: (billsFor(ymd(monthStart(today0())))?.items || []).map(x => ({ ...x })), feats: Object.fromEntries(FEATURES.map(f => [f[0], feat(f[0])])) };
  paintWizard(); openSheet("sheetWizard");
}
const WZ_SUGG = ["ค่าเช่า/ผ่อนบ้าน", "ค่าน้ำค่าไฟ", "อินเทอร์เน็ต/มือถือ", "ผ่อนรถ", "ค่าเทอมลูก", "ประกัน"];
function paintWizard() {
  const k = wz.steps[wz.i], last = wz.i === wz.steps.length - 1;
  $("wzSteps").innerHTML = wz.steps.map((_, i) => `<i class="${i <= wz.i ? "on" : ""}"></i>`).join("");
  $("wzBack").classList.toggle("hidden", wz.i === 0); $("wzSkip").classList.toggle("hidden", last || k === "welcome");
  $("wzNext").textContent = last ? "เริ่มใช้งาน" : "ถัดไป"; $("wzErr").textContent = "";
  const days = (sel) => Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}" ${+sel === i + 1 ? "selected" : ""}>${i + 1 === 31 ? "31 (สิ้นเดือน)" : i + 1}</option>`).join("");
  const B = {
    welcome: `<div class="wiz-hero">👋</div><h2 id="wzTitle" style="text-align:center">ยินดีต้อนรับสู่สมุดบ้าน</h2>
      <p class="muted" style="text-align:center;margin:-6px 0 16px">ตั้งค่าสั้น ๆ ไม่ถึง 1 นาที แล้วเริ่มจดได้เลย ข้ามขั้นไหนก็ได้ ตั้งทีหลังได้เสมอ</p>
      <div class="field"><label for="wzName">ชื่อที่คนในบ้านเห็น</label><input id="wzName" maxlength="40" value="${esc(wz.name)}"></div>`,
    pay: `<div class="wiz-hero">💼</div><h2 id="wzTitle">ค่าจ้างของคุณ</h2><p class="muted" style="margin:-6px 0 12px">ใช้คำนวณเงินเดือน OT และเงินเหลือของบ้าน (คนในบ้านจะเห็นยอดนี้)</p>
      <div class="seg" role="group" aria-label="รูปแบบค่าจ้าง"><button type="button" data-wz-pay="monthly" aria-pressed="${wz.payType === "monthly"}">รายเดือน</button><button type="button" data-wz-pay="daily" aria-pressed="${wz.payType === "daily"}">รายวัน</button></div>
      <div class="field"><label for="wzBase">${wz.payType === "daily" ? "ค่าแรงต่อวัน (บาท)" : "เงินเดือน (บาท)"}</label><input id="wzBase" class="num" type="number" inputmode="decimal" min="0" value="${wz.base || ""}" placeholder="0"></div>
      <div class="grid2"><div class="field"><label for="wzSd">ตัดรอบเริ่มวันที่</label><select id="wzSd">${days(wz.sd)}</select></div><div class="field"><label for="wzEd">ถึงวันที่</label><select id="wzEd">${days(wz.ed)}</select></div></div>`,
    bills: `<div class="wiz-hero">🏠</div><h2 id="wzTitle">รายจ่ายหลักของบ้าน</h2><p class="muted" style="margin:-6px 0 10px">ค่าใช้จ่ายที่ต้องจ่ายทุกเดือน เรียงจากสำคัญมากไปน้อย (แก้ทีหลังได้)</p>
      <div class="sugg">${WZ_SUGG.map(n => `<button type="button" data-wz-sugg="${esc(n)}">+ ${esc(n)}</button>`).join("")}</div>
      <div id="lines-wizBills" class="list-edit"></div>`,
    features: `<div class="wiz-hero">🧩</div><h2 id="wzTitle">เลือกสิ่งที่บ้านนี้จะใช้</h2><p class="muted" style="margin:-6px 0 6px">ปิดสิ่งที่ไม่ใช้ แอปจะดูง่ายขึ้น เปิดเพิ่มได้ในหน้าตั้งค่า</p>
      ${FEATURES.filter(f => !["bills_overview", "shift", "slips", "deposit", "heatmap"].includes(f[0])).map(([fk, name, desc]) => `<div class="perm-row"><div><b>${esc(name)}</b><small>${esc(desc)}</small></div>
        <button type="button" class="switch brand" role="switch" aria-checked="${!!wz.feats[fk]}" data-wz-feat="${fk}" aria-label="${esc(name)}"></button></div>`).join("")}`,
    done: `<div class="wiz-hero">🎉</div><h2 id="wzTitle" style="text-align:center">พร้อมแล้ว!</h2>
      <p class="muted" style="text-align:center;margin:-6px 0 14px">กดปุ่ม <b>+</b> ด้านล่างเพื่อจดรายจ่ายแรก · ชวนคนในบ้านด้วยรหัส <b>${esc(state.family.invite_code)}</b> (ในหน้าตั้งค่า)</p>
      <div class="hint">📲 ${esc(installText())}</div>${installEvt ? `<button type="button" class="btn btn-soft btn-block" id="wzInstall">ติดตั้งแอปบนเครื่องนี้</button>` : ""}`
  };
  $("wzBody").innerHTML = B[k];
  if (k === "bills") { state.draft.wizBills = wz.bills; renderLines("wizBills"); }
}
function wzCollect() {
  const k = wz.steps[wz.i];
  if (k === "welcome") wz.name = $("wzName").value.trim() || wz.name;
  if (k === "pay") { wz.base = $("wzBase").value; wz.sd = +$("wzSd").value; wz.ed = +$("wzEd").value; }
  if (k === "bills") wz.bills = state.draft.wizBills;
}
$("wzBody").addEventListener("click", (e) => {
  const p = e.target.closest("[data-wz-pay]"); if (p) { wzCollect(); wz.payType = p.dataset.wzPay; paintWizard(); }
  const sg = e.target.closest("[data-wz-sugg]"); if (sg) { wzCollect(); if (!wz.bills.some(b => b.name === sg.dataset.wzSugg)) wz.bills.push({ name: sg.dataset.wzSugg, amount: "" }); state.draft.wizBills = wz.bills; renderLines("wizBills"); const ins = $("lines-wizBills").querySelectorAll('[data-k="amount"]'); ins[ins.length - 1]?.focus(); }
  const f = e.target.closest("[data-wz-feat]"); if (f) { wz.feats[f.dataset.wzFeat] = !wz.feats[f.dataset.wzFeat]; f.setAttribute("aria-checked", wz.feats[f.dataset.wzFeat]); }
  if (e.target.closest("#wzInstall")) $("btnInstall").click();
});
$("wzBack").onclick = () => { wzCollect(); wz.i--; paintWizard(); };
$("wzSkip").onclick = () => { wz.i++; paintWizard(); };
async function finishWizard() { try { localStorage.setItem(WZ_KEY(), "1"); } catch (e) {} closeSheet("sheetWizard"); wz = null; }
$("formWizard").onsubmit = async (e) => {
  e.preventDefault(); wzCollect();
  const k = wz.steps[wz.i], btn = $("wzNext"); btn.disabled = true;
  try {
    if (k === "welcome" && wz.name !== meMember().display_name) { await api.updateMe(state.me.id, { display_name: wz.name }); await refreshFamily(); }
    if (k === "pay" && +wz.base > 0) { // รวมกับค่าที่มีอยู่ ไม่ล้างรายรับ/รายการหักเดิม
      const cur = settingsFor(state.me.id, ymd(monthStart(today0()))) || {};
      const keep = ["shift_rate", "ot10_rate", "ot15_rate", "ot20_rate", "ot30_rate", "incomes", "deductions"].reduce((o, k2) => (o[k2] = cur[k2] ?? (k2 === "incomes" || k2 === "deductions" ? [] : k2 === "shift_rate" ? 0 : null), o), {});
      if (cur.daily_incomes?.length) keep.daily_incomes = cur.daily_incomes;
      await api.savePaySettings({ family_id: state.family.id, member_id: state.me.id, effective_month: ymd(monthStart(today0())), ...keep,
        pay_type: wz.payType, base_salary: round2(wz.base), start_day: wz.sd, end_day: wz.ed }); }
    if (k === "bills") { const items = cleanLines(wz.bills || []); if (items.length) await api.saveBills({ family_id: state.family.id, effective_month: ymd(monthStart(today0())), items }); }
    if (k === "features") { await api.updateFamily(state.family.id, { features: { ...(state.family.features || {}), ...wz.feats } }); await refreshFamily(); }
    if (k === "done") { await finishWizard(); await reload(); return; }
    wz.i++; paintWizard();
  } catch (err) { $("wzErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
$("sheetWizard").addEventListener("click", (e) => { if (e.target === $("sheetWizard")) finishWizard(); });

function applyTheme(t) {
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  try { localStorage.setItem("samudbaan-theme", t); } catch (e) {}
  document.querySelectorAll("[data-theme-opt]").forEach(b => b.setAttribute("aria-pressed", b.dataset.themeOpt === t));
  if (state.family) renderAll(); // วาดกราฟใหม่ให้สีตรงธีม
}
const currentTheme = () => document.documentElement.dataset.theme || "auto";
const currentPalette = () => document.documentElement.dataset.palette || "forest";
function applyPalette(p) {
  if (p && p !== "forest") document.documentElement.dataset.palette = p; else delete document.documentElement.dataset.palette;
  try { localStorage.setItem("samudbaan-palette", p); } catch (e) {}
  document.querySelectorAll("[data-palette]").forEach(b => b.setAttribute("aria-pressed", b.dataset.palette === currentPalette()));
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue("--p-h1-l").trim() || "#16614F";
  if (state.family) renderAll();
}
document.querySelectorAll(".swatch[data-palette]").forEach(b => b.onclick = () => applyPalette(b.dataset.palette));
document.querySelectorAll("[data-theme-opt]").forEach(b => b.onclick = () => applyTheme(b.dataset.themeOpt));
function paintProfileEditors() {
  const famLetter = initial(state.family.name.replace(/^บ้าน\s*/, "") || "บ้าน"), me = meMember();
  const famAv = state.draft.famAv !== undefined ? state.draft.famAv : state.family.avatar_url;
  const myAv = state.draft.myAv !== undefined ? state.draft.myAv : me.avatar_url;
  paintAvatar($("setFamAv"), famAv, famLetter, "linear-gradient(150deg,var(--hero-1),var(--hero-2))");
  paintAvatar($("setMyAv"), myAv, initial(me.display_name), avColor(memberIdx(me.id)));
  $("btnRmFamPhoto").classList.toggle("hidden", !famAv); $("btnRmMyPhoto").classList.toggle("hidden", !myAv);
}
async function pickAvatar(input, key) {
  const f = input.files[0]; input.value = ""; if (!f) return;
  try { state.draft[key] = await avatarDataUrl(f); paintProfileEditors(); }
  catch (err) { $("profErr").textContent = friendlyError(err); }
}
$("inFamPhoto").addEventListener("change", () => pickAvatar($("inFamPhoto"), "famAv"));
$("inMyPhoto").addEventListener("change", () => pickAvatar($("inMyPhoto"), "myAv"));
$("btnRmFamPhoto").onclick = () => { state.draft.famAv = null; paintProfileEditors(); };
$("btnRmMyPhoto").onclick = () => { state.draft.myAv = null; paintProfileEditors(); };
async function refreshFamily() {
  const fam = await api.getMyFamily(state.user.id);
  if (fam) Object.assign(state, { family: fam.family, me: fam.me, members: fam.members });
  renderAll();
}
$("btnSaveFam").onclick = async () => {
  const name = $("inFamName").value.trim(); $("profErr").textContent = "";
  if (!name) { $("profErr").textContent = "ใส่ชื่อบ้านก่อน"; return; }
  const patch = { name }; if (state.draft.famAv !== undefined) patch.avatar_url = state.draft.famAv;
  const btn = $("btnSaveFam"); btn.disabled = true;
  try { await api.updateFamily(state.family.id, patch); delete state.draft.famAv; await refreshFamily(); toast("บันทึกข้อมูลบ้านแล้ว"); }
  catch (err) { $("profErr").textContent = friendlyError(err).includes("avatar_url") ? "ให้รัน schema_phase5.sql ก่อน" : friendlyError(err); }
  finally { btn.disabled = false; }
};
$("btnSaveMe").onclick = async () => {
  const name = $("inMyName").value.trim(); $("profErr").textContent = "";
  if (!name) { $("profErr").textContent = "ใส่ชื่อของคุณก่อน"; return; }
  const patch = { display_name: name }; if (state.draft.myAv !== undefined) patch.avatar_url = state.draft.myAv;
  const btn = $("btnSaveMe"); btn.disabled = true;
  try { await api.updateMe(state.me.id, patch); delete state.draft.myAv; await refreshFamily(); toast("บันทึกโปรไฟล์แล้ว"); }
  catch (err) { $("profErr").textContent = friendlyError(err).includes("avatar_url") ? "ให้รัน schema_phase5.sql ก่อน" : friendlyError(err); }
  finally { btn.disabled = false; }
};
function openSettings(keepOpen) {
  const owner = isOwner(), canFam = can("family"), act = document.activeElement;
  pinPaintSettings();
  if (!keepOpen) { delete state.draft.famAv; delete state.draft.myAv; $("profErr").textContent = ""; }
  document.querySelectorAll("[data-theme-opt]").forEach(b => b.setAttribute("aria-pressed", b.dataset.themeOpt === currentTheme()));
  document.querySelectorAll(".swatch[data-palette]").forEach(b => b.setAttribute("aria-pressed", b.dataset.palette === currentPalette()));
  if (act !== $("inFamName")) $("inFamName").value = state.family.name;
  $("inFamName").disabled = !canFam;
  $("famEditActions").classList.toggle("hidden", !canFam); $("famReadonly").classList.toggle("hidden", canFam);
  if (act !== $("inMyName")) $("inMyName").value = meMember().display_name;
  paintProfileEditors();
  $("setFamName").textContent = state.family.name;
  $("setMembers").textContent = `${state.members.length} คน`;
  $("setRole").textContent = owner ? "เจ้าของบ้าน" : "สมาชิก";
  $("resetOwnerOnly").classList.toggle("hidden", !owner);
  $("resetNotOwner").classList.toggle("hidden", owner);
  $("resetLabel").textContent = `พิมพ์ “${state.family.name}” เพื่อยืนยัน`;
  if (!keepOpen) { $("inResetConfirm").value = ""; $("resetErr").textContent = ""; }
  $("inResetConfirm").placeholder = state.family.name;
  $("btnReset").disabled = $("inResetConfirm").value.trim() !== state.family.name;
}
$("btnSettings").onclick = () => { openSettings(false); setTab(state.tab === "settings" ? "overview" : "settings"); };
document.addEventListener("keydown", (e) => { const c = e.target.closest?.(".pcard[role=button]"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); c.click(); } });
$("inResetConfirm").addEventListener("input", () => { $("btnReset").disabled = $("inResetConfirm").value.trim() !== state.family.name; });
$("formReset").onsubmit = async (e) => {
  e.preventDefault();
  const v = $("inResetConfirm").value.trim();
  if (v !== state.family.name) { $("resetErr").textContent = "ชื่อบ้านที่พิมพ์ไม่ตรง"; return; }
  if (!confirm("ยืนยันอีกครั้ง: ข้อมูลทั้งหมดของบ้านจะถูกลบถาวร")) return;
  const btn = $("btnReset"); btn.disabled = true;
  try { await api.resetFamily(state.family.id, v, state.members.map(m => m.id)); $("inResetConfirm").value = ""; toast("ล้างข้อมูลทั้งหมดแล้ว"); await reload(); }
  catch (err) { $("resetErr").textContent = friendlyError(err); btn.disabled = false; }
};

/* =========================================================
   ต้องจ่ายเดือนนี้ (แยกจาก "จ่ายตามลำดับความสำคัญ")
   รายการของตัวเอง: ชื่อ จำนวนเงิน วันครบกำหนด · ติ๊กจ่ายแล้ว (สีจาง)
   การเตือนในห้องแชท DarkChat ทำที่ฝั่งเซิร์ฟเวอร์ (ก่อนครบกำหนด 3 วัน ยิ่งใกล้ยิ่งถี่)
   ========================================================= */
const dueKey = (x) => x.key || "n:" + String(x.name || "").trim();
function dueItems(M) {
  const mStr = ymd(M), d = duesFor(mStr), last = lastDayOf(M.getFullYear(), M.getMonth());
  const checks = (state.data.checks || []).filter(c => String(c.cycle_month).slice(0, 10) === mStr);
  return (d?.items || []).filter(x => +x.amount > 0).map((x, i) => {
    const key = dueKey(x), c = checks.find(r => r.item_key === key);
    const due = x.due_day ? new Date(M.getFullYear(), M.getMonth(), Math.min(+x.due_day, last)) : null;
    return { i, key, name: x.name, amount: +x.amount, due, check: c || null };
  }).sort((a, b) => (a.due ? a.due.getTime() : 9e15) - (b.due ? b.due.getTime() : 9e15) || a.i - b.i);
}
function dueStatus(it) {
  if (it.check) return "";
  if (!it.due) return `<span class="tag">ยังไม่กำหนดวัน</span>`;
  const left = Math.round((it.due - today0()) / 864e5);
  if (left < 0) return `<span class="tag no">เลยกำหนด ${-left} วัน</span>`;
  if (left === 0) return `<span class="tag no">ครบกำหนดวันนี้</span>`;
  if (left <= 3) return `<span class="tag part">อีก ${left} วัน</span>`;
  return `<span class="tag">อีก ${left} วัน</span>`;
}
function renderDue(M) {
  const sec = $("secDue"); if (!sec) return;
  sec.classList.toggle("hidden", !feat("dues"));
  const items = dueItems(M), paid = items.filter(x => x.check), total = items.reduce((a, x) => a + x.amount, 0), paidAmt = paid.reduce((a, x) => a + x.amount, 0);
  const d = duesFor(ymd(M)), from = d && String(d.effective_month).slice(0, 10) !== ymd(M) ? parseYmd(d.effective_month) : null;
  $("dueTitle").textContent = monthStart(today0()).getTime() === M.getTime() ? "ต้องจ่ายเดือนนี้" : `ต้องจ่าย ${monthLabel(M)}`;
  if (state.duesMissing) { $("dueSum").textContent = ""; $("dueList").innerHTML = `<div class="empty">ยังใช้ส่วนนี้ไม่ได้<br><small>ให้รันไฟล์ supabase-dues.sql ใน Supabase ก่อน</small></div>`; return; }
  if (!items.length) {
    $("dueSum").textContent = "";
    $("dueList").innerHTML = `<div class="empty">ยังไม่มีรายการที่ต้องจ่าย<br><small>เช่น ค่าเช่า ค่างวดรถ ค่าไฟ ใส่วันครบกำหนดไว้ ระบบจะเตือนก่อน 3 วัน</small><br><button class="btn btn-soft btn-sm" type="button" data-open-due style="margin-top:10px">+ เพิ่มรายการ</button></div>`;
    return;
  }
  $("dueSum").innerHTML = `จ่ายแล้ว <b class="num">${paid.length}/${items.length}</b> รายการ · <b class="num">${baht(paidAmt)}</b> จาก <span class="num">${baht(total)}</span>`
    + (paid.length < items.length ? ` · ยังไม่จ่าย <b class="num" style="color:var(--expense)">${baht(total - paidAmt)}</b>` : ` · <b style="color:var(--income)">ครบแล้ว ✓</b>`)
    + (from ? `<br><small>ใช้รายการจาก ${monthLabel(from)}</small>` : "")
    + `<div class="track" style="margin-top:8px"><i style="width:${(paidAmt / (total || 1) * 100).toFixed(1)}%;background:var(--income)"></i></div>`;
  const whoPaid = (c) => { const m = state.members.find(x => x.user_id && x.user_id === c.paid_by); const t = c.paid_at ? new Date(c.paid_at) : null;
    return `จ่ายแล้ว${m ? " · " + esc(m.display_name) : ""}${t ? " · " + t.toLocaleDateString("th-TH", { day: "numeric", month: "short" }) : ""}`; };
  $("dueList").innerHTML = items.map(it => `<div class="due-row${it.check ? " due-paid" : ""}">
      <button type="button" class="due-tick" data-due-tick="${esc(it.key)}" data-due-name="${esc(it.name)}" data-due-amt="${it.amount}" aria-pressed="${!!it.check}" aria-label="${it.check ? "ยกเลิกติ๊กจ่ายแล้ว" : "ติ๊กว่าจ่ายแล้ว"}: ${esc(it.name)}">${it.check ? "✓" : ""}</button>
      <div class="due-main"><b>${esc(it.name)}</b><small>${it.due ? `ครบกำหนด ${it.due.getDate()} ${it.due.toLocaleDateString("th-TH", { month: "short" })}` : "ไม่ได้กำหนดวันจ่าย"}${it.check ? " · " + whoPaid(it.check) : ""}</small></div>
      <div class="due-right"><span class="num">${baht(it.amount)}</span>${dueStatus(it)}</div></div>`).join("");
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-due-tick]"); if (!b) return;
  const M = monthStart(state.anchor), mStr = ymd(M), key = b.dataset.dueTick, on = b.getAttribute("aria-pressed") === "true";
  const oldSlips = on ? dueSlipsOf(mStr, key) : [];
  if (on && !confirm(`ยกเลิกติ๊ก "${b.dataset.dueName}" ว่าจ่ายแล้ว?\n(ถ้าใกล้หรือเลยกำหนด จะกลับมาเตือนในห้องแชทอีก)` + (oldSlips.length ? `\n\n⚠️ สลิปที่แนบไว้ ${oldSlips.length} รูปจะถูกลบด้วย` : ""))) return;
  b.disabled = true;
  try {
    if (on) { await api.uncheckBill(state.family.id, mStr, key); if (oldSlips.length) { try { await api.removeFiles(oldSlips.map(f => f.path)); } catch (x) { console.warn(x); } } }
    else await api.checkBill({ family_id: state.family.id, cycle_month: mStr, item_key: key, item_name: String(b.dataset.dueName).slice(0, 60), amount: round2(b.dataset.dueAmt) });
    toast(on ? "ยกเลิกแล้ว" : `✓ ${b.dataset.dueName} จ่ายแล้ว`);
    await reload();
  } catch (err) { toast(/bill_checks/.test(String(err.message || err)) ? "ให้รันไฟล์ supabase-ledger.sql ใน Supabase ก่อน" : friendlyError(err)); b.disabled = false; }
});

/* ---------- สลิปของรายการที่ต้องจ่าย (เก็บแยกแต่ละเดือน) ---------- */
function dueCheckOf(mStr, key) { return (state.data.checks || []).find(c => String(c.cycle_month).slice(0, 10) === mStr && c.item_key === key) || null; }
function dueSlipsOf(mStr, key) {
  if (DS.mode === "wf") { const r = (state.data.wslips || []).find(x => String(x.cycle_month).slice(0, 10) === mStr && x.item_key === key); return Array.isArray(r?.slips) ? r.slips : []; }
  const c = dueCheckOf(mStr, key); return Array.isArray(c?.slips) ? c.slips : [];
}
const wfKey = (x) => String(x.name || "").trim().toLowerCase().slice(0, 80) || "x";
const wfSlipsOf = (mStr, x) => { const r = (state.data.wslips || []).find(y => String(y.cycle_month).slice(0, 10) === mStr && y.item_key === wfKey(x)); return Array.isArray(r?.slips) ? r.slips : []; };
function dueSlipBtn(it) {
  const n = Array.isArray(it.check?.slips) ? it.check.slips.length : 0;
  return `<button type="button" class="due-slip${n ? " has" : ""}" data-due-slip="${esc(it.key)}" data-due-name="${esc(it.name)}" data-due-amt="${it.amount}" aria-label="สลิปของ ${esc(it.name)}">${n ? `🧾 สลิป ${n}` : "📎 แนบสลิป"}</button>`;
}
const DS = { key: "", name: "", amt: 0, month: "", busy: false, mode: "due" };
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-due-slip], [data-wf-slip]"); if (!b) return;
  DS.mode = b.dataset.wfSlip !== undefined ? "wf" : "due";
  DS.key = DS.mode === "wf" ? b.dataset.wfSlip : b.dataset.dueSlip; DS.name = b.dataset.dueName; DS.amt = round2(b.dataset.dueAmt);
  DS.month = b.dataset.dueMonth || ymd(monthStart(state.anchor));
  paintDueSlips(); openSheet("sheetDueSlip");
});
function paintDueSlips() {
  const c = DS.mode === "wf" ? null : dueCheckOf(DS.month, DS.key), fs = dueSlipsOf(DS.month, DS.key);
  $("dsTitle").textContent = `สลิป · ${DS.name}`;
  $("dsMeta").innerHTML = DS.mode === "wf"
    ? `รายจ่ายหลัก ${monthLabel(parseYmd(DS.month))} · <span class="num">${baht(DS.amt)}</span><br><small>แนบสลิปของรายการนี้ไว้ก่อนฝากเงินคงเหลือได้ · ใส่หรือไม่ใส่ก็ได้ · เก็บแยกเป็นเดือน</small>`
    : `${monthLabel(parseYmd(DS.month))} · <span class="num">${baht(DS.amt)}</span>` + (c ? ` · <span style="color:var(--income)">จ่ายแล้ว ✓</span>` : ` · <span style="color:var(--expense)">ยังไม่ติ๊กจ่าย</span>`)
    + `<br><small>สลิปเก็บแยกเป็นเดือน ๆ จะใส่หรือไม่ใส่ก็ได้${c ? "" : " · แนบสลิปแล้วระบบจะติ๊กว่าจ่ายแล้วให้"}</small>`;
  const box = $("dsFiles");
  box.innerHTML = fs.length ? fs.map((f, i) => `<div class="ds-item">${docIsImg(f)
      ? `<a class="dv-img" data-ds="${i}" target="_blank" rel="noopener"><span class="muted">กำลังโหลดรูป…</span></a>`
      : `<a class="dv-file" data-ds="${i}" target="_blank" rel="noopener"><span>📄</span><span class="doc-fname">${esc(f.name)}</span><small>${docSize(f.size)} · เปิด</small></a>`}
      <button type="button" class="ds-del" data-ds-del="${i}" aria-label="ลบสลิปนี้">✕</button></div>`).join("")
    : `<div class="empty" style="padding:18px 8px">ยังไม่มีสลิปของเดือนนี้</div>`;
  $("dsErr").textContent = "";
  // รูป: ขอลิงก์รูปย่อทุกใบในครั้งเดียว แตะแล้วค่อยเปิดรูปเต็ม · ไฟล์อื่น: ลิงก์ดาวน์โหลด
  const imgs = fs.map((f, i) => [f, i]).filter(([f]) => docIsImg(f)), others = fs.map((f, i) => [f, i]).filter(([f]) => !docIsImg(f));
  (async () => {
    const want = imgs.flatMap(([f]) => [thumbPathOf(f.path), f.path].filter(Boolean)), U = await slipUrlsCached(want);
    imgs.forEach(([f, i]) => { const a = box.querySelector(`[data-ds="${i}"]`); if (!a) return;
      const t = thumbPathOf(f.path), u = (t && U[t]) || U[f.path];
      if (!u) { a.innerHTML = `<span class="muted">เปิดไฟล์ไม่ได้: ${esc(f.name)}</span>`; return; }
      a.removeAttribute("target"); a.href = "#"; a.dataset.dsOpen = f.path; a.dataset.dsName = f.name || "สลิป";
      a.innerHTML = `<img src="${esc(u)}" alt="${esc(f.name)}" loading="lazy">`;
      if (u !== U[f.path]) a.querySelector("img").onerror = function () { this.onerror = null; if (U[f.path]) this.src = U[f.path]; };
    });
    for (const [f, i] of others) { const a = box.querySelector(`[data-ds="${i}"]`); if (!a) continue;
      try { a.href = (await slipUrlsCached([f.path]))[f.path] || (await api.slipUrl(f.path)); a.setAttribute("download", f.name); }
      catch (err) { a.innerHTML = `<span class="muted">เปิดไฟล์ไม่ได้: ${esc(f.name)}</span>`; } }
  })();
}
$("dsFiles").addEventListener("click", (e) => { const a = e.target.closest("[data-ds-open]"); if (!a) return; e.preventDefault(); openSlipPath(a.dataset.dsOpen, a.dataset.dsName); });
$("dsAdd").onclick = () => { if (!DS.busy) $("dsInput").click(); };
$("dsInput").onchange = async () => {
  const files = [...$("dsInput").files]; $("dsInput").value = ""; if (!files.length || DS.busy) return;
  const fid = state.family.id, mid = state.me?.id; if (!mid) { $("dsErr").textContent = "ไม่พบข้อมูลสมาชิกของคุณ"; return; }
  let cur = dueSlipsOf(DS.month, DS.key);
  if (cur.length + files.length > 10) { $("dsErr").textContent = "แนบได้สูงสุด 10 ไฟล์ต่อรายการต่อเดือน"; return; }
  DS.busy = true; const btn = $("dsAdd"); btn.disabled = true; btn.textContent = "กำลังอัปโหลด…";
  const uploaded = [];
  try {
    if (DS.mode === "due" && !dueCheckOf(DS.month, DS.key)) { // ยังไม่ติ๊ก → ติ๊กว่าจ่ายแล้วให้ก่อน
      await api.checkBill({ family_id: fid, cycle_month: DS.month, item_key: DS.key, item_name: String(DS.name).slice(0, 60), amount: DS.amt });
    }
    const safe = String(DS.key).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24) || "x";
    for (const f of files) {
      let blob = f, type = f.type || "application/octet-stream", name = f.name || "slip";
      if (/^image\//.test(type)) { try { blob = await slipBlob(f); type = "image/jpeg"; name = name.replace(/\.[^.]+$/, "") + ".jpg"; } catch (x) { blob = f; } }
      const ext = type === "image/jpeg" ? "jpg" : (name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "bin";
      const path = `${fid}/${mid}/${DS.mode === "wf" ? "wf" : "due"}-${DS.month}-${safe}-${Date.now()}${Math.random().toString(36).slice(2, 6)}.${ext}`;
      await api.uploadFile(path, blob, type);
      uploaded.push({ path, name: name.slice(0, 80), mime: type, size: blob.size || 0 });
    }
    cur = dueSlipsOf(DS.month, DS.key);
    if (DS.mode === "wf") await api.saveWfSlips(fid, DS.month, DS.key, DS.name, [...cur, ...uploaded]);
    else await api.saveBillSlips(fid, DS.month, DS.key, [...cur, ...uploaded]);
    toast(`แนบสลิปแล้ว ${uploaded.length} ไฟล์`);
    await reload(); paintDueSlips();
  } catch (err) {
    if (uploaded.length) { try { await api.removeFiles(uploaded.map(u => u.path)); } catch (x) { /* ไม่เป็นไร */ } }
    const m = String(err?.message || err);
    $("dsErr").textContent = /mime|not allowed|invalid_mime/i.test(m) ? "ถังเก็บไฟล์ยังรับไฟล์ชนิดนี้ไม่ได้ ให้รัน supabase-sb-docs.sql ก่อน"
      : /size|too large|Payload/i.test(m) ? "ไฟล์ใหญ่เกินที่ระบบรับได้" : friendlyError(err);
    await reload().catch(() => {}); paintDueSlips();
  } finally { DS.busy = false; btn.disabled = false; btn.textContent = "📎 แนบสลิป"; }
};
$("dsFiles").addEventListener("click", async (e) => {
  const b = e.target.closest("[data-ds-del]"); if (!b || DS.busy) return;
  const fs = dueSlipsOf(DS.month, DS.key), f = fs[+b.dataset.dsDel]; if (!f) return;
  if (!confirm("ลบสลิปนี้? กู้คืนไม่ได้")) return;
  DS.busy = true; b.disabled = true;
  try {
    if (DS.mode === "wf") await api.saveWfSlips(state.family.id, DS.month, DS.key, DS.name, fs.filter(x => x.path !== f.path));
    else await api.saveBillSlips(state.family.id, DS.month, DS.key, fs.filter(x => x.path !== f.path));
    try { await api.removeFiles([f.path]); } catch (x) { console.warn(x); }
    toast("ลบสลิปแล้ว"); await reload(); paintDueSlips();
  } catch (err) { $("dsErr").textContent = friendlyError(err); b.disabled = false; }
  finally { DS.busy = false; }
});

/* ---------- แก้รายการที่ต้องจ่าย ---------- */
const dueDayOptions = (v) => `<option value="">วันจ่าย</option>` + Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}" ${+v === i + 1 ? "selected" : ""}>ทุกวันที่ ${i + 1}${i === 30 ? " (สิ้นเดือน)" : ""}</option>`).join("");
function renderDueLines() {
  const items = state.draft.due;
  $("lines-due").innerHTML = items.length ? items.map((x, i) => `
    <div class="li li-due"><input data-due-i="${i}" data-due-k="name" maxlength="40" value="${esc(x.name)}" placeholder="เช่น ค่าเช่าบ้าน" aria-label="ชื่อรายการ">
    <input data-due-i="${i}" data-due-k="amount" class="num" type="number" inputmode="decimal" min="0" step="0.01" value="${x.amount || ""}" placeholder="บาท" aria-label="จำนวนเงิน">
    <select data-due-i="${i}" data-due-k="due_day" class="due-sel" aria-label="ครบกำหนดจ่ายวันที่">${dueDayOptions(x.due_day)}</select>
    <button type="button" data-rm-due="${i}" aria-label="ลบรายการ">×</button></div>`).join("")
    : `<div class="muted" style="font-size:14px">ยังไม่มีรายการ</div>`;
  $("dueDraftTotal").textContent = baht(sumItems(items));
}
function openDue() {
  const M = monthStart(state.anchor), d = duesFor(ymd(M));
  $("dueSheetTitle").textContent = `ต้องจ่าย · ${monthLabel(M)}`;
  $("dueSheetHint").textContent = `ใส่ชื่อ จำนวนเงิน และวันครบกำหนดของแต่ละรายการ · ระบบเตือนก่อนครบกำหนด 3 วัน (ในห้องแชท DarkChat ที่เชื่อมไว้) · ใช้ตั้งแต่ ${monthLabel(M)} เป็นต้นไป เดือนที่ไม่ได้ตั้งจะใช้ของเดือนก่อนหน้า · รายการนี้แยกจาก "จ่ายตามลำดับความสำคัญ"`;
  state.draft.due = (d?.items || []).map(x => ({ ...x }));
  if (!state.draft.due.length) state.draft.due.push({ name: "", amount: "", due_day: "" });
  renderDueLines(); $("dueErr").textContent = "";
  openSheet("sheetDue");
}
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-open-due]")) return openDue();
  if (e.target.closest("[data-add-due]")) { state.draft.due.push({ name: "", amount: "", due_day: "" }); renderDueLines(); const ins = $("lines-due").querySelectorAll("input"); ins[ins.length - 2]?.focus(); return; }
  const r = e.target.closest("[data-rm-due]"); if (r) { state.draft.due.splice(+r.dataset.rmDue, 1); renderDueLines(); }
});
const onDueInput = (e) => {
  const l = e.target.closest("[data-due-i]"); if (!l) return;
  state.draft.due[+l.dataset.dueI][l.dataset.dueK] = l.value;
  $("dueDraftTotal").textContent = baht(sumItems(state.draft.due));
};
document.addEventListener("input", onDueInput);
document.addEventListener("change", onDueInput);
$("formDue").onsubmit = async (e) => {
  e.preventDefault();
  const items = state.draft.due.filter(x => String(x.name).trim() || +x.amount > 0).map(x => {
    const name = String(x.name).trim() || "ไม่ระบุ", o = { key: x.key || "d" + Math.random().toString(36).slice(2, 10), name, amount: round2(x.amount) };
    const d = parseInt(x.due_day, 10); if (d >= 1 && d <= 31) o.due_day = d;
    return o;
  });
  const btn = $("btnSaveDue"); btn.disabled = true;
  try { await api.saveDues({ family_id: state.family.id, effective_month: ymd(monthStart(state.anchor)), items }); closeSheet("sheetDue"); toast("บันทึกรายการที่ต้องจ่ายแล้ว"); await reload(); }
  catch (err) { $("dueErr").textContent = /due_lists/.test(String(err.message || err)) ? "ให้รันไฟล์ supabase-dues.sql ใน Supabase ก่อน" : friendlyError(err); }
  finally { btn.disabled = false; }
};

/* =========================================================
   ล็อกแอปด้วย PIN 6 หลัก (เก็บเฉพาะในเครื่อง) + ล็อกอัตโนมัติ
   ========================================================= */
const PIN = { mode: null, buf: "", first: "", tries: 0, onDone: null, fresh: false, locked: false, lastAct: Date.now(), hiddenAt: 0 };
const pinK = (uid, k) => `samudbaan_pin_${k}_${uid}`;
const pinLS = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* เครื่องไม่ให้เก็บ */ } },
  del: (k) => { try { localStorage.removeItem(k); } catch (e) { /* ไม่เป็นไร */ } } };
const pinOn = (uid) => pinLS.get(pinK(uid, "on")) !== "0";          // ค่าเริ่มต้น: เปิด
const pinHas = (uid) => !!pinLS.get(pinK(uid, "hash"));
const pinIdle = (uid) => { const v = pinLS.get(pinK(uid, "idle")); return v === null ? 60 : +v; };
async function pinHash(uid, pin, salt) {
  const txt = `${salt}|${uid}|${pin}`;
  if (window.crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(txt));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 5381; for (let i = 0; i < txt.length; i++) h = ((h << 5) + h + txt.charCodeAt(i)) | 0;   // สำรองเมื่อเปิดแบบไฟล์ในเครื่อง
  return "f" + (h >>> 0).toString(16);
}
async function pinSave(uid, pin) {
  const salt = Math.random().toString(36).slice(2, 12);
  pinLS.set(pinK(uid, "salt"), salt);
  pinLS.set(pinK(uid, "hash"), await pinHash(uid, pin, salt));
}
async function pinCheck(uid, pin) { return (await pinHash(uid, pin, pinLS.get(pinK(uid, "salt")) || "")) === pinLS.get(pinK(uid, "hash")); }
function pinClear(uid) { ["hash", "salt", "bio"].forEach(k => pinLS.del(pinK(uid, k))); }

// ปลดล็อกด้วย Face ID / Touch ID / สแกนนิ้ว (WebAuthn แบบในเครื่อง) · ไม่เก็บข้อมูลใบหน้า เครื่องตรวจเองแล้วบอกแค่ผ่าน/ไม่ผ่าน
const BIO = {
  _ok: null,
  async supported() {
    if (this._ok !== null) return this._ok;
    try { this._ok = !!(window.isSecureContext && window.PublicKeyCredential && PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); }
    catch (e) { this._ok = false; }
    return this._ok;
  },
  label() { const ua = navigator.userAgent || ""; return /iPhone|iPad|iPod|Macintosh/.test(ua) ? (/iPhone|iPad|iPod/.test(ua) || (navigator.maxTouchPoints > 1) ? "Face ID / Touch ID" : "Touch ID") : "สแกนนิ้ว / ใบหน้า"; },
  b64(buf) { let s = ""; new Uint8Array(buf).forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); },
  unb64(s) { s = String(s).replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); },
  rnd(n) { return crypto.getRandomValues(new Uint8Array(n)); },
  async enroll(app, uid, name) {
    const cred = await navigator.credentials.create({ publicKey: {
      challenge: this.rnd(32), rp: { name: name },
      user: { id: new TextEncoder().encode(`${app}:${uid}`).slice(0, 64), name: name, displayName: name },
      pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
      authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required", residentKey: "discouraged" },
      timeout: 60000, attestation: "none" } });
    if (!cred) throw new Error("ยกเลิก");
    return this.b64(cred.rawId);
  },
  async verify(id) {
    const a = await navigator.credentials.get({ publicKey: {
      challenge: this.rnd(32), allowCredentials: [{ type: "public-key", id: this.unb64(id), transports: ["internal", "hybrid"] }],
      userVerification: "required", timeout: 60000 } });
    if (!a) return false;
    const ad = new Uint8Array(a.response.authenticatorData);
    return ad.length > 32 && !!(ad[32] & 0x04);   // UV = ยืนยันตัวตนด้วยใบหน้า/นิ้ว/รหัสเครื่องแล้ว
  },
  errText(e) { const n = e?.name || ""; return n === "NotAllowedError" ? "ยกเลิก หรือหมดเวลา" : n === "InvalidStateError" ? "เครื่องนี้ตั้งไว้แล้ว" : n === "SecurityError" ? "ต้องเปิดผ่าน https" : (e?.message || "ใช้ไม่ได้บนเครื่องนี้"); }
};
const BIO_SVG = {
  face: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10V7.5A3.5 3.5 0 0 1 7.5 4H10M22 4h2.5A3.5 3.5 0 0 1 28 7.5V10M28 22v2.5a3.5 3.5 0 0 1-3.5 3.5H22M10 28H7.5A3.5 3.5 0 0 1 4 24.5V22"/><path d="M11 12.5v2M21 12.5v2"/><path d="M16 12.5v5.5h-1.5"/><path d="M12 21.5c2.3 1.9 5.7 1.9 8 0"/></svg>',
  finger: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M8.5 9.5A10 10 0 0 1 26 16v1"/><path d="M6 14a10 10 0 0 0-.5 3"/><path d="M11 13a6 6 0 0 1 11 3.5v2.5"/><path d="M10 17v1a14 14 0 0 0 1.5 6.5"/><path d="M16 16.5v2.5a10 10 0 0 0 2.5 6.5"/><path d="M14.5 27a14 14 0 0 1-2-7.5V17a3.5 3.5 0 0 1 7 0v2"/><path d="M22 23.5a18 18 0 0 0 .5-3"/></svg>',
  del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5H9l-6 7 6 7h12a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 21 5z"/><path d="M17 9.5l-5 5M12 9.5l5 5"/></svg>'
};
const bioIsApple = () => /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent || "");
const bioId = (uid) => pinLS.get(pinK(uid, "bio"));
async function bioTry(auto) {
  const uid = state.user?.id, id = uid && bioId(uid); if (!id || PIN.mode !== "unlock" || PIN.bioBusy) return;
  PIN.bioBusy = true; $("pinErr").textContent = "";
  try {
    if (await BIO.verify(id)) { if (PIN.mode !== "unlock") return; PIN.tries = 0; const cb = PIN.onDone; pinHide(); cb?.(); return; }
    $("pinErr").textContent = "สแกนไม่ผ่าน ใส่ PIN แทนได้";
  } catch (e) { if (!auto) $("pinErr").textContent = `${BIO.label()}: ${BIO.errText(e)} · ใส่ PIN แทนได้`; }
  finally { PIN.bioBusy = false; }
}
$("pinBio").onclick = () => bioTry(false);

function pinShow(mode, onDone) {
  PIN.mode = mode; PIN.buf = ""; PIN.first = ""; PIN.onDone = onDone || null;
  if (mode === "unlock") PIN.locked = true;
  const me = state.members?.find(m => m.user_id === state.user?.id);
  $("pinWho").textContent = me ? me.display_name : (state.user?.email || "");
  $("pinAv").innerHTML = me ? avatarHTML(me, "avatar avatar-lg") : '<div class="avatar avatar-lg">🏠</div>';
  pinTexts();
  $("pinLock").classList.remove("hidden");
  document.activeElement?.blur?.();
  const bio = mode === "unlock" && !!bioId(state.user?.id);
  $("pinBio").classList.toggle("off", !bio); $("pinBio").tabIndex = bio ? 0 : -1;
  if (bio) { $("pinBio").innerHTML = bioIsApple() ? BIO_SVG.face : BIO_SVG.finger; $("pinBio").setAttribute("aria-label", `ปลดล็อกด้วย ${BIO.label()}`); setTimeout(() => bioTry(true), 250); }   // ลองสแกนให้เลย ถ้าเครื่องไม่ยอม (ต้องแตะก่อน) ให้กดปุ่มเอง
}
function pinTexts() {
  const T = { create: ["ตั้ง PIN 6 หลัก", "ใช้ปลดล็อกสมุดบ้านทุกครั้งที่เปิดแอป"], confirm: ["ยืนยัน PIN อีกครั้ง", "ใส่ PIN เดิมอีกครั้ง"],
    unlock: ["ใส่ PIN", "ปลดล็อกสมุดบ้าน"], verify: ["ใส่ PIN ปัจจุบัน", "ยืนยันตัวตนก่อนเปลี่ยนการตั้งค่า"] }[PIN.mode];
  $("pinTitle").textContent = T[0]; $("pinSub").textContent = T[1]; $("pinErr").textContent = "";
  $("pinAlt").textContent = PIN.mode === "unlock" ? "ลืม PIN?" : (PIN.mode === "verify" ? "ยกเลิก" : (PIN.mode === "create" && !PIN.required ? "ไม่ใช้ PIN" : ""));
  $("pinAlt").classList.toggle("hidden", !$("pinAlt").textContent);
  pinDots();
}
function pinDots() { [...$("pinDots").children].forEach((d, i) => d.classList.toggle("on", i < PIN.buf.length)); }
function pinHide() { $("pinLock").classList.add("hidden"); PIN.mode = null; PIN.locked = false; PIN.lastAct = Date.now(); }
function pinShake(msg) {
  $("pinErr").textContent = msg; PIN.buf = ""; pinDots();
  $("pinDots").classList.remove("shake"); void $("pinDots").offsetWidth; $("pinDots").classList.add("shake");
}
async function pinEntered() {
  const uid = state.user.id, v = PIN.buf;
  if (PIN.mode === "create") { PIN.first = v; PIN.mode = "confirm"; PIN.buf = ""; return pinTexts(); }
  if (PIN.mode === "confirm") {
    if (v !== PIN.first) { PIN.mode = "create"; PIN.first = ""; pinTexts(); return pinShake("PIN ไม่ตรงกัน ตั้งใหม่อีกครั้ง"); }
    await pinSave(uid, v); pinLS.set(pinK(uid, "on"), "1"); PIN.tries = 0;
    const cb = PIN.onDone; pinHide(); toast("ตั้ง PIN แล้ว"); cb?.(); pinPaintSettings(); return;
  }
  if (await pinCheck(uid, v)) { PIN.tries = 0; const cb = PIN.onDone; pinHide(); cb?.(); return; }
  PIN.tries++;
  if (PIN.tries >= 5) { toast("ใส่ PIN ผิด 5 ครั้ง ออกจากระบบแล้ว เข้าสู่ระบบใหม่เพื่อตั้ง PIN ใหม่"); PIN.tries = 0; noteSignOut("ใส่ PIN ผิด 5 ครั้ง"); return logout(); }
  pinShake(`PIN ไม่ถูกต้อง (เหลืออีก ${5 - PIN.tries} ครั้ง)`);
}
document.addEventListener("click", (e) => {
  const k = e.target.closest("[data-pin]"); if (!k || !PIN.mode) return;
  if (k.dataset.pin === "del") { PIN.buf = PIN.buf.slice(0, -1); return pinDots(); }
  if (PIN.buf.length >= 6) return;
  PIN.buf += k.dataset.pin; pinDots(); $("pinErr").textContent = "";
  if (PIN.buf.length === 6) setTimeout(pinEntered, 120);
});
document.addEventListener("keydown", (e) => {
  if (!PIN.mode) return;
  if (/^[0-9]$/.test(e.key) && PIN.buf.length < 6) { PIN.buf += e.key; pinDots(); if (PIN.buf.length === 6) setTimeout(pinEntered, 120); e.preventDefault(); }
  else if (e.key === "Backspace") { PIN.buf = PIN.buf.slice(0, -1); pinDots(); e.preventDefault(); }
}, true);
$("pinAlt").onclick = () => {
  if (PIN.mode === "unlock") { if (confirm("ลืม PIN?\nต้องออกจากระบบ แล้วเข้าสู่ระบบด้วยอีเมลและรหัสผ่านใหม่ จากนั้นตั้ง PIN ใหม่")) logout(); return; }
  if (PIN.mode === "verify") { pinHide(); pinPaintSettings(); return; }
  if (PIN.mode === "create" || PIN.mode === "confirm") { pinLS.set(pinK(state.user.id, "on"), "0"); pinHide(); toast("ไม่ใช้ PIN · เปิดได้ที่ ตั้งค่า > ความปลอดภัยและการล็อก"); pinPaintSettings(); }
};
$("pinOut").onclick = () => { if (confirm("ออกจากระบบ?")) logout(); };

// เปิดแอป: ยังไม่มี PIN = ตั้ง, มี PIN และไม่ได้เพิ่งล็อกอินด้วยรหัสผ่าน = ใส่ PIN
function pinGate() {
  const uid = state.user?.id; if (!uid) return;
  const fresh = PIN.fresh; PIN.fresh = false;
  if (!pinOn(uid)) return;
  if (!pinHas(uid)) { PIN.required = false; return pinShow("create"); }
  if (!fresh) pinShow("unlock");
}
function pinLockNow() { const uid = state.user?.id; if (!uid || !pinOn(uid) || !pinHas(uid) || PIN.mode) return; pinShow("unlock"); }

// ล็อกอัตโนมัติ
["pointerdown", "keydown", "touchstart", "wheel"].forEach(ev => document.addEventListener(ev, () => { if (!PIN.mode) PIN.lastAct = Date.now(); }, { passive: true, capture: true }));
const pinAppOpen = () => !!state.user && !!state.family && !$("viewApp")?.classList.contains("hidden");
setInterval(() => {
  const uid = state.user?.id; if (!uid || !pinAppOpen() || PIN.mode) return;
  const lim = pinIdle(uid); if (!lim) return;
  if (Date.now() - PIN.lastAct > lim * 1000) pinLockNow();
}, 5000);
document.addEventListener("visibilitychange", () => {
  const uid = state.user?.id; if (!uid) return;
  if (document.hidden) { PIN.hiddenAt = Date.now(); return; }
  const lim = pinIdle(uid);
  if (pinAppOpen() && lim && PIN.hiddenAt && Date.now() - PIN.hiddenAt > lim * 1000) pinLockNow();
  PIN.hiddenAt = 0;
});

// หน้าตั้งค่า
function pinPaintSettings() {
  const uid = state.user?.id; if (!uid || !$("setPinOn")) return;
  const on = pinOn(uid) && pinHas(uid);
  $("setPinOn").setAttribute("aria-checked", String(on));
  $("setPinIdle").value = String(pinIdle(uid));
  $("setPinIdle").disabled = !on; $("btnPinChange").disabled = !on; $("btnPinLockNow").disabled = !on;
  BIO.supported().then(ok => {
    $("setBioRow").classList.toggle("hidden", !ok || !on);
    $("setBioName").textContent = `ปลดล็อกด้วย ${BIO.label()}`;
    $("setBioOn").setAttribute("aria-checked", String(!!bioId(uid)));
  });
}
$("setBioOn").onclick = async () => {
  const uid = state.user.id;
  if (bioId(uid)) { pinLS.del(pinK(uid, "bio")); toast(`ปิด ${BIO.label()} แล้ว · ใช้ PIN อย่างเดียว`); return pinPaintSettings(); }
  try {
    const me = state.members?.find(m => m.user_id === uid);
    const id = await BIO.enroll("samudbaan", uid, `สมุดบ้าน · ${me?.display_name || state.user.email || "ฉัน"}`);
    pinLS.set(pinK(uid, "bio"), id); toast(`เปิดปลดล็อกด้วย ${BIO.label()} แล้ว`);
  } catch (e) { toast(`เปิด ${BIO.label()} ไม่ได้: ${BIO.errText(e)}`); }
  pinPaintSettings();
};
$("setPinOn").onclick = () => {
  const uid = state.user.id, on = pinOn(uid) && pinHas(uid);
  if (on) pinShow("verify", () => { pinLS.set(pinK(uid, "on"), "0"); pinClear(uid); toast("ปิดการล็อกด้วย PIN แล้ว"); pinPaintSettings(); });
  else { PIN.required = true; pinShow("create", () => pinPaintSettings()); }
};
$("setPinIdle").onchange = () => { pinLS.set(pinK(state.user.id, "idle"), $("setPinIdle").value); PIN.lastAct = Date.now(); toast("บันทึกเวลาล็อกอัตโนมัติแล้ว"); };
$("btnPinChange").onclick = () => pinShow("verify", () => { PIN.required = true; pinShow("create", () => pinPaintSettings()); });
$("btnPinLockNow").onclick = () => pinLockNow();
document.addEventListener("keydown", (e) => { if (e.altKey && (e.key === "l" || e.key === "L")) pinLockNow(); });

/* =========================================================
   รายจ่ายหลักที่จ่ายไป (บันทึกตอนกด "ฝากเงินคงเหลือ")
   ไม่นับรวมในรายรับรายจ่าย ใช้ดูว่าแต่ละเดือนจ่ายอะไรไปเท่าไร
   ========================================================= */
function billPayRows(M) {
  const mStr = ymd(M), b = billsFor(mStr), t = today0(), endM = new Date(M.getFullYear(), M.getMonth() + 1, 0), pay_date = ymd(t < endM ? t : endM), rows = [];
  (b?.items || []).filter(x => +x.amount > 0 && !x.off).forEach(x => rows.push({ family_id: state.family.id, cycle_month: mStr, source: "bill", member_id: null, name: String(x.name || "รายจ่ายหลัก").slice(0, 60), amount: round2(x.amount), pay_date }));
  adults().forEach(m => { const p = payFor(m.id, M); if (!p) return;
    p.deductions.forEach(x => rows.push({ family_id: state.family.id, cycle_month: mStr, source: "deduct", member_id: m.id, name: String(x.name || "รายการหัก").slice(0, 60), amount: round2(x.amount), pay_date })); });
  return rows;
}
const bpaysOf = (s0, e0) => (state.data.bpays || []).filter(r => { const k = String(r.cycle_month).slice(0, 10); return k >= s0 && k <= e0; });
async function saveBillPays(M, quiet) {
  const rows = billPayRows(M);
  await api.setBillPays(state.family.id, ymd(M), rows);
  if (!quiet) toast(`บันทึกรายจ่ายหลักของรอบ ${monthLabel(M)} แล้ว ${rows.length} รายการ`);
}
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-bpay-save]"); if (!b) return;
  const M = parseYmd(b.dataset.bpaySave), had = bpaysOf(ymd(M), ymd(M)).length;
  if (had && !confirm(`บันทึกรายจ่ายหลักของรอบ ${monthLabel(M)} ใหม่ ตามรายการและสลิปตอนนี้?`)) return;
  b.disabled = true;
  try { await saveBillPays(M); await reload(); } catch (err) { toast(/bill_payments/.test(String(err.message || err)) ? "ให้รัน schema_phase11.sql ก่อน" : friendlyError(err)); b.disabled = false; }
});
// ภาพรวม: จ่ายประจำ (รายจ่ายหลัก + หักในสลิป)
function renderBillPays() {
  const sec = $("secBillPay"), on = feat("bills");
  sec.classList.toggle("hidden", !on);
  const r = periodRange(state.period), s0 = ymd(monthStart(r.start)), e0 = ymd(r.end), list = bpaysOf(s0, e0);
  const total = list.reduce((a, x) => a + +x.amount, 0);
  $("kBills").textContent = bahtR(total);
  $("kBillsSub").textContent = list.length ? `${new Set(list.map(x => String(x.cycle_month).slice(0, 7))).size} รอบ · ดูยอดรวม` : "กดฝากเงินคงเหลือเพื่อบันทึก";
  if (!on) return;
  const agg = {};
  list.forEach(x => { const k = x.source + "|" + x.name; const g = agg[k] ||= { name: x.name, source: x.source, amount: 0, who: new Set(), n: new Set() };
    g.amount += +x.amount; if (x.member_id) g.who.add(memberName(x.member_id)); g.n.add(String(x.cycle_month).slice(0, 7)); });
  const rows = Object.values(agg).sort((a, b) => b.amount - a.amount), max = Math.max(1, ...rows.map(x => x.amount));
  $("bpSub").textContent = `รวม ${bahtR(total)}`;
  $("bpList").innerHTML = rows.length ? rows.map((x, i) => `<div class="hbar"><div class="top"><b><span class="rank num">${i + 1}</span>${x.source === "deduct" ? "🧾" : "📌"} ${esc(x.name)}</b><span class="num" style="font-weight:700">${baht(round2(x.amount))} <small class="muted">${Math.round(x.amount / (total || 1) * 100)}%</small></span></div>
      <div class="track"><i style="width:${(x.amount / max * 100).toFixed(1)}%;background:${x.source === "deduct" ? "#E0620F" : "var(--bill)"}"></i></div>
      <div class="sub">${x.source === "deduct" ? `หักในสลิป${x.who.size ? " · " + esc([...x.who].join(", ")) : ""}` : "รายจ่ายหลักของบ้าน"}${x.n.size > 1 ? ` · ${x.n.size} รอบ` : ""}</div></div>`).join("")
    : `<div class="empty">ยังไม่มีบันทึกในช่วงนี้<br><small>ไปที่ เงินเดือน → ทั้งบ้าน แล้วกด “ฝากเงินคงเหลือ” ระบบจะบันทึกรายจ่ายหลักและรายการหักในสลิปของรอบนั้นให้</small></div>`;
  // กราฟตามช่วง: แยก รายจ่ายหลัก / หักในสลิป
  const B = compareBuckets(), hi = B.findIndex(b => b.cur);
  const span = (b) => state.period === "all" ? [`${+b.label - 543}-01-01`, `${+b.label - 543}-12-31`] : [ymd(b.f.start), ymd(new Date(b.f.start.getFullYear(), b.f.start.getMonth() + 1, 0))];
  const vb = B.map(b => { const [a, z] = span(b); return bpaysOf(a, z).filter(x => x.source === "bill").reduce((s, x) => s + +x.amount, 0); });
  const vd = B.map(b => { const [a, z] = span(b); return bpaysOf(a, z).filter(x => x.source === "deduct").reduce((s, x) => s + +x.amount, 0); });
  barChart($("chartBP"), $("tipBP"), { labels: B.map(b => b.label), stacked: true, hi: hi >= 0 ? hi : null, initialTip: hi >= 0 ? hi : B.length - 1, emptyText: "ยังไม่มีข้อมูล", totalLabels: true,
    series: [{ color: "var(--bill)", values: vb }, { color: "#E0620F", values: vd }],
    tip: (i) => `<b>${esc(B[i].name)}</b><span>รายจ่ายหลัก <b class="num">${bahtR(vb[i])}</b></span><span>หักในสลิป <b class="num">${bahtR(vd[i])}</b></span><span>รวม <b class="num">${bahtR(vb[i] + vd[i])}</b></span>` });
}

// ลบรายการ: ถ้าเป็นรายการ "ฝากเงินคงเหลือ" ลบรายจ่ายประจำ + การโอนเข้าบัญชีของรอบนั้นตามไปด้วย
function depositMonthOf(t) {
  if (!t || t.category !== SAVE_CAT || !String(t.note || "").startsWith("เงินเหลือรอบ")) return null;
  const d = parseYmd(t.tx_date);
  for (let i = -3; i <= 24; i++) { const M = addMonths(monthStart(d), -i); if (depositNote(M) === t.note) return M; }
  return null;
}
const delTxMsg = (id) => { const t0 = state.data.txs.find(x => x.id === id), B = billGroupMonth(t0);
  if (B) return `ลบรายจ่ายหลักชุดของรอบ ${monthLabel(B)}?\n\nรายจ่ายหลักทุกรายการของรอบนี้ในหน้ารับ–จ่าย และรายการ "${BILL_CAT}" จะถูกลบทั้งชุด (เงินฝากคงเหลือยังอยู่)`;
  const M = depositMonthOf(t0);
  return M ? `ลบรายการฝากเงินคงเหลือ รอบ ${monthLabel(M)}?\n\nรายจ่ายหลักที่ลงไว้ในหน้ารับ–จ่าย รายจ่ายประจำของรอบนี้ในหน้าภาพรวม และเงินที่โอนเข้าบัญชีเงินเก็บ จะถูกลบตามไปด้วย` : "ลบรายการนี้?"; };
async function deleteTxCascade(id) {
  const t = state.data.txs.find(x => x.id === id), M = depositMonthOf(t), B = billGroupMonth(t);
  if (B) { await removeBillTxs(B); return; }   // ลบรายจ่ายหลัก 1 รายการ = ลบทั้งชุดของรอบนั้น (รายรับคู่กันจะได้ไม่ค้าง)
  await api.deleteTx(id);
  if (t?.slip_path) { try { await api.removeFiles([t.slip_path]); } catch (x) { console.warn(x); } }
  if (!M) return;
  const others = state.data.txs.some(x => x.id !== id && x.category === SAVE_CAT && x.note === t.note);
  if (others) return; // ยังมีรายการฝากของรอบนี้อีก
  await removeBillTxs(M);
  for (const m of (state.data.moves || []).filter(m => !m.debt_id && m.note === t.note && (m.kind === "deposit" || m.kind === "withdraw"))) await api.deleteMove(m.id);
  try { await api.setBillPays(state.family.id, ymd(M), []); } catch (e) { console.warn(e); }
}

/* ---------- ภาพรวม: รายรับเดือนก่อน vs รายจ่ายเดือนนี้ ---------- */
const incomeOnly = (s0, e0) => state.data.txs.filter(t => t.type === "income" && countable(t) && !isCarryCat(t.category) && t.tx_date >= s0 && t.tx_date <= e0).reduce((a, t) => a + +t.amount, 0);
const expenseOnly = (s0, e0) => state.data.txs.filter(t => t.type === "expense" && countable(t) && t.tx_date >= s0 && t.tx_date <= e0).reduce((a, t) => a + +t.amount, 0);
const mEnd = (M) => ymd(new Date(M.getFullYear(), M.getMonth() + 1, 0));
const saveIn = (s0, e0) => state.data.txs.filter(t => t.type === "income" && isCarryCat(t.category) && t.tx_date >= s0 && t.tx_date <= e0).reduce((a, t) => a + +t.amount, 0);
// เงินที่ใช้ได้ของเดือน M = รายรับเดือนก่อน + เงินเหลือที่ฝากเข้าเดือน M (ซึ่งลงวันที่เดือนที่ใช้อยู่แล้ว)
function carryPair(M) { const P = addMonths(M, -1); return { M, P, inc: memo("ci|" + ymd(M), () => incomeOnly(ymd(P), mEnd(P)) + saveIn(ymd(M), mEnd(M))), out: memo("co|" + ymd(M), () => expenseOnly(ymd(M), mEnd(M))) }; }
function renderCarry() {
  // เทียบกับช่วงก่อน ตามปุ่มด้านบน: เดือน = เทียบเดือนที่แล้ว · ปี = เทียบปีที่แล้ว · ทั้งหมด = กราฟ 12 เดือนย้อนหลัง
  // (ไม่นับเงินย้ายไปเก็บ / เงินเดือนส่วนจ่ายรายจ่ายหลัก เป็นรายรับซ้ำ)
  const t0 = today0(), a = state.anchor, per = state.period;
  // ใช้ตัวเลขชุดเดียวกับการ์ดด้านบน (เงินเดือนตามรอบ + รายการจากปุ่ม +) จะได้ไม่ขัดกัน
  const sum = (s0, e0) => { const r = summarize(parseYmd(s0), parseYmd(e0), false); return { inc: r.income, out: r.expense, bal: r.income - r.expense }; };
  const box = $("carryBox"), wrap = $("carryChartWrap");

  if (per === "all") {
    const T = monthStart(t0), B = [];
    for (let k = 11; k >= 0; k--) { const M = addMonths(T, -k); B.push(Object.assign({ M }, sum(ymd(M), mEnd(M)))); }
    const tot = B.reduce((x, b) => ({ inc: x.inc + b.inc, out: x.out + b.out }), { inc: 0, out: 0 });
    const minus = B.filter(b => b.bal < 0).length;
    $("carryTitle").textContent = "ย้อนหลัง 12 เดือน";
    $("carrySub").textContent = `${monthLabel(B[0].M)} – ${monthLabel(T)}`;
    box.innerHTML = `<div class="cmp2">
        <div><span>รายรับรวม</span><b class="num" style="color:var(--income)">${bahtR(tot.inc)}</b></div>
        <div><span>รายจ่ายรวม</span><b class="num" style="color:var(--expense)">${bahtR(tot.out)}</b></div>
        <div><span>เฉลี่ยเหลือ/เดือน</span><b class="num" style="color:${tot.inc - tot.out >= 0 ? "var(--income)" : "var(--expense)"}">${tot.inc - tot.out < 0 ? "−" : ""}${bahtR(Math.abs(tot.inc - tot.out) / 12)}</b></div></div>
      <div class="mc-note" style="margin-top:10px">${minus ? `⚠️ ใช้เกินรายรับ ${minus} เดือน จาก 12 เดือน` : "✅ ไม่มีเดือนไหนใช้เกินรายรับ"} · แตะแท่งเพื่อดูแต่ละเดือน</div>`;
    wrap.classList.remove("hidden");
    barChart($("chartCarry"), $("tipCarry"), { labels: B.map(b => monthShort(b.M)), stacked: false, hi: B.length - 1, initialTip: B.length - 1,
      series: [{ color: "var(--income)", values: B.map(b => b.inc) }, { color: "var(--expense)", values: B.map(b => b.out) }],
      tip: (i) => { const b = B[i], p = i ? B[i - 1] : null;
        const ch = p ? b.out - p.out : null;
        return `<b>${esc(monthLabel(b.M))}</b><span>รายรับ <b class="num">${bahtR(b.inc)}</b></span><span>รายจ่าย <b class="num">${bahtR(b.out)}</b></span>
          <span style="color:${b.bal >= 0 ? "var(--income)" : "var(--expense)"}">${b.bal >= 0 ? "เหลือ" : "ใช้เกิน"} ${bahtR(Math.abs(b.bal))}</span>
          ${ch !== null && Math.round(ch) ? `<span>รายจ่าย${ch > 0 ? "มากกว่า" : "น้อยกว่า"}เดือนก่อน ${bahtR(Math.abs(ch))}</span>` : ""}`; } });
    return;
  }
  wrap.classList.add("hidden");

  let cur, prv, labC, labP, shortC, shortP, unit, same = "";
  if (per === "year") {
    const Y = a.getFullYear();
    cur = sum(`${Y}-01-01`, `${Y}-12-31`); prv = sum(`${Y - 1}-01-01`, `${Y - 1}-12-31`);
    labC = `ปี ${Y + 543}`; labP = `ปี ${Y + 542}`; shortC = String(Y + 543); shortP = String(Y + 542); unit = "ปีที่แล้ว";
    if (Y === t0.getFullYear()) {   // ปีนี้ยังไม่จบ: เทียบช่วงเดียวกันของปีที่แล้ว
      const pe = ymd(new Date(Y - 1, t0.getMonth(), Math.min(t0.getDate(), new Date(Y - 1, t0.getMonth() + 1, 0).getDate())));
      const p2 = sum(`${Y - 1}-01-01`, pe), d = cur.out - p2.out;
      same = `<div class="mc-note">📅 ช่วงเดียวกัน (1 ม.ค. – ${esc(dayLabel(ymd(t0)).replace(/^\S+\s/, ""))}) ปี ${Y + 542} จ่ายไป <b class="num">${bahtR(p2.out)}</b> · ปีนี้จ่าย <b class="num">${bahtR(cur.out)}</b>
        ${Math.round(d) === 0 ? "เท่ากัน" : `<b style="color:${d > 0 ? "var(--expense)" : "var(--income)"}">${d > 0 ? "มากกว่า" : "น้อยกว่า"} ${bahtR(Math.abs(d))}</b>`}</div>`;
    }
  } else {
    const T = monthStart(a), P = addMonths(T, -1);
    cur = sum(ymd(T), mEnd(T)); prv = sum(ymd(P), mEnd(P));
    labC = monthLabel(T); labP = monthLabel(P); shortC = monthShort(T); shortP = monthShort(P); unit = "เดือนที่แล้ว";
    if (+T === +monthStart(t0)) {   // เดือนนี้ยังไม่จบ: เทียบช่วงวันเดียวกันของเดือนที่แล้ว
      const dd = t0.getDate(), pe = ymd(new Date(P.getFullYear(), P.getMonth(), Math.min(dd, new Date(P.getFullYear(), P.getMonth() + 1, 0).getDate())));
      const pOut = sum(ymd(P), pe).out, d = cur.out - pOut;
      same = `<div class="mc-note">📅 ช่วงเดียวกัน (วันที่ 1–${dd}) ${esc(shortP)} จ่ายไป <b class="num">${bahtR(pOut)}</b> · เดือนนี้จ่าย <b class="num">${bahtR(cur.out)}</b>
        ${Math.round(d) === 0 ? "เท่ากัน" : `<b style="color:${d > 0 ? "var(--expense)" : "var(--income)"}">${d > 0 ? "มากกว่า" : "น้อยกว่า"} ${bahtR(Math.abs(d))}</b>`}</div>`;
    }
  }
  $("carryTitle").textContent = "เทียบกับ" + unit;
  $("carrySub").textContent = `${labC} เทียบ ${labP}`;
  const rows = [
    { k: "inc", name: "รายรับ", color: "var(--income)", goodUp: true },
    { k: "out", name: "รายจ่าย", color: "var(--expense)", goodUp: false },
    { k: "bal", name: "เงินเหลือ", hint: "รายรับ ลบ รายจ่าย · ติดลบ = ใช้เกินรายรับ", color: "var(--brand)", goodUp: true },
  ];
  const max = Math.max(1, ...rows.flatMap(r => [Math.abs(cur[r.k]), Math.abs(prv[r.k])]));
  const bar = (lab, v, color, now) => `<div class="mc-bar${now ? " now" : ""}"><span>${esc(lab)}</span>
      <div class="mc-track"><i style="width:${(Math.abs(v) / max * 100).toFixed(1)}%;background:${v < 0 ? "var(--expense)" : color}"></i></div>
      <b class="num" style="${v < 0 ? "color:var(--expense)" : ""}">${v < 0 ? "−" : ""}${bahtR(Math.abs(v))}</b></div>`;
  const chg = (r) => {
    const d = cur[r.k] - prv[r.k];
    if (Math.round(d) === 0) return `<span class="mc-chg same">เท่าเดิม</span>`;
    const good = (d > 0) === r.goodUp, pc = prv[r.k] > 0 && cur[r.k] >= 0 ? Math.abs(d / prv[r.k] * 100) : null;   // % เฉพาะตอนไม่ติดลบ ไม่งั้นอ่านแล้วงง
    return `<span class="mc-chg ${good ? "good" : "bad"}">${d > 0 ? "▲" : "▼"} ${d > 0 ? "มากขึ้น" : "น้อยลง"} ${bahtR(Math.abs(d))}${pc !== null && pc < 1000 ? ` (${Math.round(pc)}%)` : ""}</span>`;
  };
  box.innerHTML = `<div class="mc-legend"><span><i class="prev"></i>${esc(labP)}</span><span><i class="cur"></i>${esc(labC)}</span></div>` +
    rows.map(r => `<div class="mc-row"><div class="mc-h"><b>${r.name}${r.hint ? `<small style="display:block;font-weight:400;font-size:11.5px;color:var(--muted)">${r.hint}</small>` : ""}</b>${chg(r)}</div>
      ${bar(shortP, prv[r.k], "color-mix(in srgb," + r.color + " 40%,var(--surface-2))", false)}
      ${bar(shortC, cur[r.k], r.color, true)}</div>`).join("") + same;
}

/* ---------- ปฏิทินการใช้จ่าย: แตะวัน → ป๊อปอัปรายละเอียด ---------- */
function openDayDetail(k) {
  const list = state.data.txs.filter(t => countable(t) && t.tx_date === k).sort(newest("tx_date"));
  const inc = list.filter(t => t.type === "income").reduce((a, t) => a + +t.amount, 0), out = list.filter(t => t.type === "expense").reduce((a, t) => a + +t.amount, 0);
  $("ddTitle").textContent = dayLabel(k) + " " + (parseYmd(k).getFullYear() + 543);
  $("ddSum").innerHTML = `<div><span>รายจ่าย</span><b class="num" style="color:var(--expense)">${bahtR(out)}</b></div><div><span>รายรับ</span><b class="num" style="color:var(--income)">${bahtR(inc)}</b></div><div><span>${list.length} รายการ</span><b class="num">${signed(Math.round(inc - out))}</b></div>`;
  const cats = {}; list.filter(t => t.type === "expense").forEach(t => cats[t.category] = (cats[t.category] || 0) + +t.amount);
  const ce = Object.entries(cats).sort((a, b) => b[1] - a[1]);
  $("ddCats").innerHTML = ce.length > 1 ? `<div class="stackbar" style="margin:10px 0 4px">${ce.map(([c, v], i) => `<i style="width:${(v / out * 100).toFixed(2)}%;background:${CAT_COLORS[i % CAT_COLORS.length]}" title="${esc(c)}"></i>`).join("")}</div>
    <div class="legend-row">${ce.map(([c, v], i) => `<span><i style="background:${CAT_COLORS[i % CAT_COLORS.length]}"></i>${catIcon("expense", c)} ${esc(c)} <b class="num">${bahtR(v)}</b></span>`).join("")}</div>` : "";
  $("ddList").innerHTML = ledgerHTML(list, false) || `<div class="empty">วันนี้ไม่มีรายการ</div>`;
  $("ddAdd").dataset.date = k;
  openSheet("sheetDayList");
}
$("ddList").addEventListener("click", (e) => { if (e.target.closest("[data-edit-tx],[data-del]")) closeSheet("sheetDayList"); }, true);
$("ddAdd").onclick = () => { const k = $("ddAdd").dataset.date; closeSheet("sheetDayList"); openAdd({ date: k }); };

/* =========================================================
   เด็ก: เงินไปโรงเรียน (ไม่นับรวมรายรับรายจ่ายของบ้าน)
   ========================================================= */
const kidDays = (mid, s0 = "0000", e0 = "9999") => (state.data.cdays || []).filter(r => r.member_id === mid && String(r.day_date).slice(0, 10) >= s0 && String(r.day_date).slice(0, 10) <= e0);
const kidBuys = (mid, s0 = "0000", e0 = "9999") => (state.data.cspends || []).filter(r => r.member_id === mid && String(r.spend_date).slice(0, 10) >= s0 && String(r.spend_date).slice(0, 10) <= e0);
function kidSum(mid, s0, e0) {
  const d = kidDays(mid, s0, e0), b = kidBuys(mid, s0, e0);
  const given = d.reduce((a, r) => a + +r.given, 0), spent = d.reduce((a, r) => a + +r.spent, 0), buys = b.reduce((a, r) => a + +r.amount, 0);
  return { given, spent, left: given - spent, buys, days: d.length };
}
const kidWallet = (mid) => { const s = kidSum(mid); return round2(s.left - s.buys); }; // เงินเก็บสะสมของน้อง
const kidLastGiven = (mid) => { const r = [...kidDays(mid)].sort(newest("day_date"))[0]; return r ? +r.given : ""; };
function renderKid(mid) {
  const m = state.members.find(x => x.id === mid), M = monthStart(state.anchor), s0 = ymd(M), e0 = mEnd(M), tStr = ymd(today0()), edit = canKid();
  const S = kidSum(mid, s0, e0), wallet = kidWallet(mid);
  $("kidName").textContent = `เงินไปโรงเรียน · ${m?.display_name || ""}`;
  $("kidPill").textContent = monthLabel(M);
  $("kidLeft").textContent = signed(round2(S.left));
  $("kidGiven").textContent = baht(S.given); $("kidSpent").textContent = baht(S.spent);
  $("kidWallet").textContent = signed(wallet);
  $("kidBuyMonth").textContent = S.buys ? `เดือนนี้ใช้เงินเก็บไป ${baht(S.buys)}` : "เหลือแต่ละวันสะสมไว้ที่นี่";
  $("btnKidBuy").classList.toggle("hidden", !edit);
  $("kidCalHint").textContent = edit ? "แตะวันเพื่อบันทึก" : "แตะวันเพื่อดูรายละเอียด";
  // ปฏิทิน
  const rec = {}; kidDays(mid, s0, e0).forEach(r => rec[String(r.day_date).slice(0, 10)] = r);
  let h = WD.map(w => `<div class="cal-wd">${w}</div>`).join("");
  for (let i = 0; i < M.getDay(); i++) h += "<div></div>";
  eachDay(M, parseYmd(e0), d => { const k = ymd(d), r = rec[k], l = r ? +r.given - +r.spent : 0;
    const cls = ["kday", r ? (l < 0 ? "over" : l > 0 ? "save" : "zero") : "", k === tStr ? "today" : "", k > tStr ? "future" : ""].join(" ");
    h += `<button type="button" class="${cls}" ${edit ? `data-kid-day="${k}"` : `data-kid-view="${k}"`} aria-label="${esc(dayLabel(k))}${r ? ` ให้ ${baht(r.given)} ใช้ ${baht(r.spent)}` : ""}">
      <span class="d num">${d.getDate()}</span>${r ? `<span class="g num">${shortNum(+r.given)}</span><span class="s num">${l > 0 ? "+" + shortNum(l) : l < 0 ? "−" + shortNum(-l) : "0"}</span>` : ""}</button>`; });
  $("kidCal").innerHTML = h;
  // กราฟรายวัน: ใช้ไป + เหลือ
  const days = []; eachDay(M, parseYmd(e0), d => days.push(d));
  const sp = days.map(d => +(rec[ymd(d)]?.spent || 0)), lf = days.map(d => { const r = rec[ymd(d)]; return r ? Math.max(0, +r.given - +r.spent) : 0; });
  const hi = days.findIndex(d => ymd(d) === tStr);
  barChart($("chartKid"), $("tipKid"), { labels: days.map(d => String(d.getDate())), stacked: true, hi: hi >= 0 ? hi : null, initialTip: hi >= 0 && rec[tStr] ? hi : null, emptyText: "ยังไม่ได้บันทึกเดือนนี้",
    series: [{ color: "var(--expense)", values: sp }, { color: "var(--income)", values: lf }],
    tip: (i) => { const r = rec[ymd(days[i])]; if (!r) return `<b>${esc(dayLabel(ymd(days[i])))}</b><span>ไม่ได้บันทึก</span>`;
      const l = +r.given - +r.spent; return `<b>${esc(dayLabel(ymd(days[i])))}</b><span>ให้ไป <b class="num">${baht(r.given)}</b></span><span>ใช้ไป <b class="num">${baht(r.spent)}</b></span><span style="color:${l >= 0 ? "var(--income)" : "var(--expense)"}">${l >= 0 ? "เหลือ" : "ใช้เกิน"} ${baht(Math.abs(l))}</span>${r.note ? `<span>${esc(r.note)}</span>` : ""}`; } });
  // 6 เดือนล่าสุด
  const months = []; for (let i = 5; i >= 0; i--) months.push(addMonths(M, -i));
  const ms = months.map(x => kidSum(mid, ymd(x), mEnd(x)));
  barChart($("chartKid6"), $("tipKid6"), { labels: months.map(monthShort), stacked: false, hi: 5, initialTip: 5,
    series: [{ color: "color-mix(in srgb,var(--brand) 40%,transparent)", values: ms.map(x => x.given) }, { color: "var(--expense)", values: ms.map(x => x.spent) }, { color: "var(--income)", values: ms.map(x => Math.max(0, x.left)) }],
    tip: (i) => `<b>${esc(monthLabel(months[i]))}</b><span>ให้ไป <b class="num">${baht(ms[i].given)}</b> (${ms[i].days} วัน)</span><span>ใช้ไป <b class="num">${baht(ms[i].spent)}</b></span><span>เหลือ <b class="num">${signed(round2(ms[i].left))}</b></span>${ms[i].buys ? `<span>ใช้เงินเก็บ <b class="num">${baht(ms[i].buys)}</b></span>` : ""}` });
  // ใช้เงินเก็บ (ล่าสุดก่อน)
  const buys = [...kidBuys(mid)].sort(newest("spend_date"));
  $("kidBuys").innerHTML = buys.length ? buys.slice(0, 30).map(b => `<div class="row"><div class="cat-ic" style="background:color-mix(in srgb,var(--bill) 16%,var(--surface))" aria-hidden="true">🧸</div>
      <div class="what"><b>${esc(b.note || "ใช้เงินเก็บ")}</b><span>${esc(dayLabel(String(b.spend_date).slice(0, 10)))}</span></div>
      <div class="amt num">−${baht(b.amount)}</div>${edit ? `<button class="del" type="button" data-kid-buy-del="${esc(b.id)}" aria-label="ลบรายการ">×</button>` : "<span></span>"}</div>`).join("")
    : `<div class="empty">ยังไม่ได้ใช้เงินเก็บ</div>`;
  // รายละเอียดรายวัน (ล่าสุดก่อน)
  const dl = Object.values(rec).sort(newest("day_date"));
  $("kidDays").innerHTML = dl.length ? dl.map(r => { const k = String(r.day_date).slice(0, 10), l = +r.given - +r.spent;
    return `<div class="row tap" ${edit ? `data-kid-day="${k}"` : `data-kid-view="${k}"`} role="button" tabindex="0"><div class="cat-ic" style="background:color-mix(in srgb,${l < 0 ? "var(--expense)" : "var(--income)"} 14%,var(--surface))" aria-hidden="true">🎒</div>
      <div class="what"><b>${esc(dayLabel(k))}</b><span class="num">ให้ ${baht(r.given)} · ใช้ ${baht(r.spent)}${r.note ? " · " + esc(r.note) : ""}</span></div>
      <div class="amt num" style="color:${l < 0 ? "var(--expense)" : "var(--income)"}">${l >= 0 ? "เหลือ " : "เกิน "}${baht(Math.abs(l))}</div><span></span></div>`; }).join("")
    : `<div class="empty">ยังไม่ได้บันทึกเดือนนี้${edit ? "<br>แตะวันที่ในปฏิทินเพื่อเริ่ม" : ""}</div>`;
}
// บันทึกรายวัน
let kd = null;
function openKidDay(k) {
  const mid = state.salMember, r = kidDays(mid, k, k)[0] || null;
  kd = { mid, k, r };
  $("kdTitle").textContent = `${memberName(mid)} · ${dayLabel(k)}`;
  const last = kidLastGiven(mid);
  $("kdGiven").value = r ? +r.given : last; $("kdSpent").value = r ? +r.spent : ""; $("kdNote").value = r?.note || "";
  $("kdRemember").textContent = !r && last !== "" ? `ใส่ค่าที่ให้ครั้งก่อน (${baht(last)}) ไว้ให้แล้ว` : "";
  $("kdClear").classList.toggle("hidden", !r); $("kdErr").textContent = "";
  kdPreview(); openSheet("sheetKidDay"); setTimeout(() => $(r || last === "" ? "kdGiven" : "kdSpent").focus(), 60);
}
function kdPreview() {
  const g = +$("kdGiven").value || 0, s = +$("kdSpent").value || 0, l = round2(g - s);
  $("kdLeft").innerHTML = `${l >= 0 ? "เหลือวันนี้" : "ใช้เกิน"} <b class="num" style="color:${l >= 0 ? "var(--income)" : "var(--expense)"}">${baht(Math.abs(l))}</b> <small class="muted">(เก็บสะสมเข้าเงินของน้อง)</small>`;
}
["kdGiven", "kdSpent"].forEach(id => $(id).addEventListener("input", kdPreview));
document.querySelectorAll("[data-kd-quick]").forEach(b => b.onclick = () => { const g = +$("kdGiven").value || 0, q = b.dataset.kdQuick;
  $("kdSpent").value = q === "all" ? g : q === "none" ? 0 : round2(g / 2); kdPreview(); });
$("formKidDay").onsubmit = async (e) => {
  e.preventDefault();
  const given = round2($("kdGiven").value), spent = round2($("kdSpent").value);
  if (given < 0 || spent < 0) { $("kdErr").textContent = "ตัวเลขต้องไม่ติดลบ"; return; }
  if (!given && !spent) { $("kdErr").textContent = "ใส่เงินที่ให้ไปหรือที่ใช้ไป"; return; }
  const btn = $("kdSave"); btn.disabled = true;
  try { await api.saveChildDay({ family_id: state.family.id, member_id: kd.mid, day_date: kd.k, given, spent, note: $("kdNote").value.trim() }); closeSheet("sheetKidDay"); toast("บันทึกแล้ว"); await reload(); }
  catch (err) { $("kdErr").textContent = /child_days/.test(String(err.message || err)) ? "ให้รัน schema_phase11.sql ก่อน" : friendlyError(err); } finally { btn.disabled = false; }
};
$("kdClear").onclick = async () => { if (!kd?.r || !confirm("ลบบันทึกของวันนี้?")) return;
  try { await api.deleteChildDay(kd.mid, kd.k); closeSheet("sheetKidDay"); toast("ลบแล้ว"); await reload(); } catch (err) { $("kdErr").textContent = friendlyError(err); } };
// ใช้เงินเก็บของน้อง (เช่น ซื้อของเล่น)
function openKidBuy() {
  const mid = state.salMember;
  $("kbTitle").textContent = `ใช้เงินเก็บของ ${memberName(mid)}`;
  $("kbAmount").value = ""; $("kbNote").value = ""; $("kbDate").value = ymd(today0()); $("kbErr").textContent = "";
  $("kbHint").textContent = `เงินเก็บของน้องตอนนี้ ${baht(kidWallet(mid))}`;
  openSheet("sheetKidBuy"); setTimeout(() => $("kbAmount").focus(), 60);
}
$("btnKidBuy").onclick = openKidBuy;
$("formKidBuy").onsubmit = async (e) => {
  e.preventDefault();
  const mid = state.salMember, amount = round2($("kbAmount").value);
  if (!(amount > 0)) { $("kbErr").textContent = "ใส่จำนวนเงินมากกว่า 0"; return; }
  const w = kidWallet(mid);
  if (amount > w && !confirm(`ใช้ ${baht(amount)} มากกว่าเงินเก็บที่มี (${baht(w)}) ยอดจะติดลบ บันทึกต่อไหม?`)) return;
  const btn = $("kbSave"); btn.disabled = true;
  try { await api.addChildSpend({ family_id: state.family.id, member_id: mid, amount, note: $("kbNote").value.trim(), spend_date: $("kbDate").value || ymd(today0()) }); closeSheet("sheetKidBuy"); toast("บันทึกแล้ว"); await reload(); }
  catch (err) { $("kbErr").textContent = /child_spends/.test(String(err.message || err)) ? "ให้รัน schema_phase11.sql ก่อน" : friendlyError(err); } finally { btn.disabled = false; }
};
document.querySelectorAll("[data-kb-quick]").forEach(b => b.onclick = () => { $("kbNote").value = b.dataset.kbQuick; });
// ดูรายละเอียดวัน (แบบดูอย่างเดียว เช่น บัญชีเด็ก)
function openKidView(k) {
  const mid = state.salMember, r = kidDays(mid, k, k)[0] || null;
  const buys = kidBuys(mid).filter(b => String(b.spend_date).slice(0, 10) === k);
  const l = r ? round2(+r.given - +r.spent) : 0;
  // เงินเก็บสะสม ณ สิ้นวันนั้น
  const upto = kidDays(mid, "0000-01-01", k).reduce((a, x) => a + (+x.given || 0) - (+x.spent || 0), 0)
    - kidBuys(mid).filter(b => String(b.spend_date).slice(0, 10) <= k).reduce((a, b) => a + (+b.amount || 0), 0);
  $("kvTitle").textContent = `${memberName(mid)} · ${dayLabel(k)}`;
  $("kvBody").innerHTML = (r ? `
    <div class="kv-grid">
      <div><span>ให้ไปโรงเรียน</span><b class="num">${baht(r.given)}</b></div>
      <div><span>ใช้ไป</span><b class="num">${baht(r.spent)}</b></div>
      <div><span>${l >= 0 ? "เหลือเก็บวันนี้" : "ใช้เกิน"}</span><b class="num" style="color:${l >= 0 ? "var(--income)" : "var(--expense)"}">${baht(Math.abs(l))}</b></div>
    </div>${r.note ? `<div class="kv-note">📝 ${esc(r.note)}</div>` : ""}` : `<div class="empty">วันนี้ยังไม่ได้บันทึกเงินไปโรงเรียน</div>`)
    + (buys.length ? `<div class="list-title" style="margin-top:12px">🧸 ใช้เงินเก็บวันนี้</div>` + buys.map(b => `<div class="kv-buy"><span>${esc(b.note || "ใช้เงินเก็บ")}</span><b class="num">−${baht(b.amount)}</b></div>`).join("") : "")
    + `<div class="kv-wallet">💰 เงินเก็บสะสมถึงวันนี้ <b class="num">${signed(round2(upto))}</b></div>`;
  openSheet("sheetKidView");
}
document.addEventListener("click", async (e) => {
  const v = e.target.closest("[data-kid-view]"); if (v) return openKidView(v.dataset.kidView);
  const d = e.target.closest("[data-kid-day]"); if (d && !d.disabled) return openKidDay(d.dataset.kidDay);
  const x = e.target.closest("[data-kid-buy-del]"); if (x) { if (!confirm("ลบรายการนี้? เงินจะกลับเข้าเงินเก็บของน้อง")) return;
    try { await api.deleteChildSpend(x.dataset.kidBuyDel); toast("ลบแล้ว"); await reload(); } catch (err) { toast(friendlyError(err)); } }
});
// ภาพรวม: เงินไปโรงเรียนของเด็กทุกคน
function renderKidsOverview() {
  const K = kids(); $("secKids").classList.toggle("hidden", !K.length); if (!K.length) return;
  const r = periodRange(state.period), s0 = ymd(r.start), e0 = ymd(r.end);
  const max = Math.max(1, ...K.map(m => kidSum(m.id, s0, e0).given));
  $("kidsOv").innerHTML = K.map(m => { const S = kidSum(m.id, s0, e0), w = kidWallet(m.id);
    return `<div class="hbar" role="button" tabindex="0" data-goto-kid="${esc(m.id)}" style="cursor:pointer"><div class="top"><b>${avatarHTML(m)}${esc(m.display_name)}</b><span class="num" style="font-weight:800;color:var(--bill)">เงินเก็บ ${signed(w)}</span></div>
      <div class="track"><i style="width:${(Math.min(S.spent, S.given) / max * 100).toFixed(2)}%;background:var(--expense)"></i><i style="width:${(Math.max(0, S.left) / max * 100).toFixed(2)}%;background:var(--income)"></i></div>
      <div class="sub num">ให้ไป ${baht(S.given)} (${S.days} วัน) · ใช้ ${baht(S.spent)} · เหลือ ${signed(round2(S.left))}${S.buys ? ` · ใช้เงินเก็บ ${baht(S.buys)}` : ""}</div></div>`; }).join("");
  const B = compareBuckets(), hi = B.findIndex(b => b.cur);
  const span = (b) => state.period === "all" ? [`${+b.label - 543}-01-01`, `${+b.label - 543}-12-31`] : [ymd(b.f.start), mEnd(b.f.start)];
  const sums = B.map(b => { const [a, z] = span(b); return K.reduce((acc, m) => { const s = kidSum(m.id, a, z); acc.g += s.given; acc.s += s.spent; return acc; }, { g: 0, s: 0 }); });
  barChart($("chartKidsOv"), $("tipKidsOv"), { labels: B.map(b => b.label), stacked: false, hi: hi >= 0 ? hi : null, initialTip: hi >= 0 ? hi : B.length - 1, emptyText: "ยังไม่มีข้อมูล",
    series: [{ color: "color-mix(in srgb,var(--brand) 40%,transparent)", values: sums.map(x => x.g) }, { color: "var(--expense)", values: sums.map(x => x.s) }],
    tip: (i) => `<b>${esc(B[i].name)}</b><span>ให้ไป <b class="num">${baht(sums[i].g)}</b></span><span>ใช้ไป <b class="num">${baht(sums[i].s)}</b></span><span style="color:var(--income)">เหลือ <b class="num">${signed(round2(sums[i].g - sums[i].s))}</b></span>` });
}
document.addEventListener("click", (e) => { const g = e.target.closest("[data-goto-kid]"); if (g) { state.salMember = g.dataset.gotoKid; setTab("salary"); } });
// ตั้งค่า: เพิ่มเด็ก / เปลี่ยนเป็นเด็ก-ผู้ใหญ่
$("btnAddKid").onclick = async () => {
  const name = $("inKidName").value.trim(); if (!name) { toast("ใส่ชื่อเด็กก่อน"); $("inKidName").focus(); return; }
  const btn = $("btnAddKid"); btn.disabled = true;
  try { await api.addChild(state.family.id, name); $("inKidName").value = ""; toast(`เพิ่ม ${name} แล้ว`); await refreshFamily(); await reload(); }
  catch (err) { toast(/add_child_member|member_kind/.test(String(err.message || err)) ? "ให้รัน schema_phase11.sql ก่อน" : friendlyError(err)); } finally { btn.disabled = false; }
};
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-kind]"); if (!b) return;
  const [mid, kind] = b.dataset.kind.split("|"); b.disabled = true;
  try { await api.setMemberKind(mid, kind); toast(kind === "child" ? "ตั้งเป็นเด็กแล้ว" : "ตั้งเป็นผู้ใหญ่แล้ว"); await refreshFamily(); }
  catch (err) { toast(/set_member_kind|member_kind/.test(String(err.message || err)) ? "ให้รัน schema_phase11.sql ก่อน" : friendlyError(err)); b.disabled = false; }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
boot().catch(err => { bootDone(); show("viewAuth"); $("authErr").textContent = "เริ่มระบบไม่สำเร็จ: " + friendlyError(err); });

/* =========================================================
   📁 ข้อมูลของแต่ละคน (รูป / ไฟล์ / โน้ต) — อยู่ในแท็บเงินเดือน เลือกคนแล้วกด "📁 ข้อมูล"
   ========================================================= */
const DOC_MAX_FILES = 20, DOC_MAX_BYTES = 20 * 1024 * 1024;
const DOC = { id: null, mid: null, files: [], adds: [], removes: [], busy: false };
const docSize = (n) => n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round((n || 0) / 1024)) + " KB";
const docIsImg = (f) => /^image\//.test(f.mime || f.type || "");
const docDate = (s) => new Date(s).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
const docsOf = (mid) => (state.data.docs || []).filter(d => d.member_id === mid).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));

document.addEventListener("click", (e) => {
  const v = e.target.closest("[data-sal-view]"); if (v) { state.salView = v.dataset.salView; renderSalaryChips(); return; }
  const o = e.target.closest("[data-doc-open]"); if (o) openDocView(o.dataset.docOpen);
});

function renderDocs() {
  const mid = state.salMember, list = docsOf(mid), editable = canEditMember(mid);
  $("docsTitle").textContent = `ข้อมูลของ ${memberName(mid)}`;
  $("btnAddDoc").classList.toggle("hidden", !editable || !!state.docsMissing);
  if (state.docsMissing) {
    $("docList").innerHTML = `<div class="empty">ยังไม่ได้เปิดใช้: รันไฟล์ supabase-sb-docs.sql ใน Supabase ก่อน</div>`;
    $("docsNote").textContent = "";
    return;
  }
  $("docList").innerHTML = list.length ? list.map(d => {
    const fs = d.files || [], imgs = fs.filter(docIsImg).length;
    const icon = !fs.length ? "📝" : imgs === fs.length ? "🖼️" : "📄";
    return `<button type="button" class="doc-row" data-doc-open="${esc(d.id)}">
      <span class="doc-ico" aria-hidden="true">${icon}</span>
      <span class="doc-main"><b>${esc(d.title)}</b><small>${fs.length ? `${fs.length} ไฟล์` : "ไม่มีไฟล์"} · ${docDate(d.created_at)}</small></span>
      <span class="doc-go" aria-hidden="true">›</span></button>`;
  }).join("") : `<div class="empty">${editable ? "ยังไม่มีข้อมูล กด “＋ เพิ่มข้อมูล” เพื่อเก็บรูปหรือไฟล์ เช่น บัตรประชาชน สัญญา ใบรับรอง" : "ยังไม่มีข้อมูล"}</div>`;
  $("docsNote").textContent = editable ? "ทุกคนในบ้านเปิดดูได้ · เพิ่ม แก้ ลบ ได้เฉพาะเจ้าตัว เจ้าของบ้าน หรือคนที่มีสิทธิ์แก้เงินเดือนของทุกคน" : "ดูได้อย่างเดียว";
}

// ---------- เพิ่ม / แก้ไข ----------
$("btnAddDoc").onclick = () => openDocEdit(null);
function openDocEdit(id) {
  const d = id ? (state.data.docs || []).find(x => x.id === id) : null;
  Object.assign(DOC, { id: d?.id || null, mid: d?.member_id || state.salMember, files: [...(d?.files || [])], adds: [], removes: [], busy: false });
  $("docSheetTitle").textContent = d ? "แก้ไขข้อมูล" : `เพิ่มข้อมูลของ ${memberName(DOC.mid)}`;
  $("docName").value = d?.title || "";
  $("docNote").value = d?.note || "";
  $("docErr").textContent = "";
  $("docFiles").value = "";
  renderDocFiles();
  openSheet("sheetDoc");
  setTimeout(() => $("docName").focus(), 50);
}
function renderDocFiles() {
  const rows = [
    ...DOC.files.map((f, i) => ({ k: "old", i, name: f.name, size: f.size, img: docIsImg(f) })),
    ...DOC.adds.map((f, i) => ({ k: "new", i, name: f.name, size: f.size, img: docIsImg(f) }))
  ];
  $("docFileList").innerHTML = rows.length ? rows.map(r => `<div class="doc-file">
      <span>${r.img ? "🖼️" : "📄"}</span><span class="doc-fname">${esc(r.name)}</span><small>${docSize(r.size)}${r.k === "new" ? " · ใหม่" : ""}</small>
      <button type="button" class="rm-btn" data-doc-rm="${r.k}|${r.i}" aria-label="เอา ${esc(r.name)} ออก">ลบ</button></div>`).join("")
    : `<div class="muted" style="font-size:13px">ยังไม่ได้แนบ (แนบรูปหรือไฟล์ได้หลายไฟล์ ไฟล์ละไม่เกิน 20 MB)</div>`;
}
$("docFiles").onchange = () => {
  const picked = [...$("docFiles").files];
  for (const f of picked) {
    if (f.size > DOC_MAX_BYTES) { toast(`${f.name} ใหญ่เกิน 20 MB`); continue; }
    if (DOC.files.length + DOC.adds.length >= DOC_MAX_FILES) { toast(`แนบได้ไม่เกิน ${DOC_MAX_FILES} ไฟล์ต่อรายการ`); break; }
    DOC.adds.push(f);
  }
  $("docFiles").value = "";
  renderDocFiles();
};
$("docFileList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-doc-rm]"); if (!b) return;
  const [k, i] = b.dataset.docRm.split("|");
  if (k === "old") DOC.removes.push(DOC.files.splice(+i, 1)[0].path);
  else DOC.adds.splice(+i, 1);
  renderDocFiles();
});
$("formDoc").onsubmit = async (e) => {
  e.preventDefault();
  if (DOC.busy) return;
  const title = $("docName").value.trim();
  if (!title) { $("docErr").textContent = "ตั้งชื่อข้อมูลก่อน"; $("docName").focus(); return; }
  DOC.busy = true;
  const btn = $("btnSaveDoc"); btn.disabled = true;
  const uploaded = [];
  try {
    const out = [...DOC.files];
    for (let i = 0; i < DOC.adds.length; i++) {
      const f = DOC.adds[i];
      btn.textContent = `กำลังอัปโหลด ${i + 1}/${DOC.adds.length}…`;
      let blob = f, type = f.type || "application/octet-stream", name = f.name || "ไฟล์";
      // รูปทั่วไปย่อเป็น JPEG ให้เล็กลง (GIF/SVG/HEIC ที่เบราว์เซอร์เปิดไม่ได้ เก็บไฟล์เดิม)
      if (/^image\/(jpeg|png|webp)$/.test(type)) {
        try { blob = await slipBlob(f); type = "image/jpeg"; name = name.replace(/\.[^.]+$/, "") + ".jpg"; } catch (x) { blob = f; }
      }
      const ext = (name.match(/\.([A-Za-z0-9]{1,8})$/) || [, "bin"])[1].toLowerCase();
      const path = `${state.family.id}/${DOC.mid}/doc-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      await api.uploadFile(path, blob, type);
      uploaded.push(path);
      out.push({ path, name, mime: type, size: blob.size || f.size || 0 });
    }
    btn.textContent = "กำลังบันทึก…";
    await api.saveDoc({ id: DOC.id || undefined, family_id: state.family.id, member_id: DOC.mid, title, note: $("docNote").value.trim(), files: out });
    if (DOC.removes.length) { try { await api.removeFiles(DOC.removes); } catch (x) { console.warn(x); } }
    closeSheet("sheetDoc");
    toast(DOC.id ? "บันทึกการแก้ไขแล้ว" : "เพิ่มข้อมูลแล้ว");
    await reload();
  } catch (err) {
    if (uploaded.length) { try { await api.removeFiles(uploaded); } catch (x) { /* ไม่เป็นไร */ } }
    const m = String(err?.message || err);
    $("docErr").textContent = /mime|not allowed|invalid_mime/i.test(m) ? "ถังเก็บไฟล์ยังรับไฟล์ชนิดนี้ไม่ได้ ให้รัน supabase-sb-docs.sql ก่อน"
      : /size|too large|Payload/i.test(m) ? "ไฟล์ใหญ่เกินที่ระบบรับได้" : friendlyError(err);
  } finally {
    DOC.busy = false; btn.disabled = false; btn.textContent = "บันทึก";
  }
};

// ---------- เปิดดู ----------
async function openDocView(id) {
  const d = (state.data.docs || []).find(x => x.id === id); if (!d) return;
  const editable = canEditMember(d.member_id);
  $("dvTitle").textContent = d.title;
  $("dvMeta").textContent = `ของ ${memberName(d.member_id)} · เพิ่มเมื่อ ${docDate(d.created_at)}${d.updated_at && d.updated_at !== d.created_at ? ` · แก้ไข ${docDate(d.updated_at)}` : ""}`;
  $("dvNote").textContent = d.note || "";
  $("dvNote").classList.toggle("hidden", !d.note);
  $("dvEdit").classList.toggle("hidden", !editable);
  $("dvDel").classList.toggle("hidden", !editable);
  $("dvEdit").onclick = () => { closeSheet("sheetDocView"); openDocEdit(d.id); };
  $("dvDel").onclick = async () => {
    if (!confirm(`ลบ "${d.title}" และไฟล์ทั้งหมดในรายการนี้?\nกู้คืนไม่ได้`)) return;
    try {
      await api.deleteDoc(d.id);
      try { await api.removeFiles((d.files || []).map(f => f.path)); } catch (x) { console.warn(x); }
      closeSheet("sheetDocView"); toast("ลบแล้ว"); await reload();
    } catch (err) { toast(friendlyError(err)); }
  };
  const box = $("dvFiles");
  const fs = d.files || [];
  box.innerHTML = fs.length ? fs.map((f, i) => docIsImg(f)
    ? `<a class="dv-img" data-dv="${i}" target="_blank" rel="noopener"><span class="muted">กำลังโหลดรูป…</span></a>`
    : `<a class="dv-file" data-dv="${i}" target="_blank" rel="noopener"><span>📄</span><span class="doc-fname">${esc(f.name)}</span><small>${docSize(f.size)} · เปิด</small></a>`).join("")
    : `<div class="muted" style="font-size:13px">ไม่มีไฟล์แนบ</div>`;
  openSheet("sheetDocView");
  fs.forEach(async (f, i) => {
    const a = box.querySelector(`[data-dv="${i}"]`); if (!a) return;
    try {
      const url = await api.slipUrl(f.path);
      a.href = url;
      if (docIsImg(f)) a.innerHTML = `<img src="${esc(url)}" alt="${esc(f.name)}" loading="lazy">`;
      else a.setAttribute("download", f.name);
    } catch (err) { a.innerHTML = `<span class="muted">เปิดไฟล์ไม่ได้: ${esc(f.name)}</span>`; }
  });
}

// ล็อกไม่ให้ซูม: iPhone ไม่สนค่า user-scalable จึงกันท่าถ่างนิ้วเอง (แตะสองครั้งกันด้วย CSS touch-action)
["gesturestart", "gesturechange", "gestureend"].forEach(ev => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));


/* ---------- เลื่อนลำดับสมาชิก (ตั้งค่า > สมาชิกและสิทธิ์) ---------- */
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-mv-member]"); if (!b || b.disabled) return;
  const [i, d] = b.dataset.mvMember.split("|").map(Number), j = i + d;
  const ids = state.members.map(m => m.id);
  if (j < 0 || j >= ids.length) return;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  // สลับบนจอทันที แล้วค่อยบันทึก
  const byId = Object.fromEntries(state.members.map(m => [m.id, m]));
  state.members = ids.map((id, k) => Object.assign(byId[id], { sort_order: k + 1 }));
  renderAll();
  try { await api.setMemberOrder(ids); await refreshFamily(); }
  catch (err) {
    toast(/sb_set_member_order|function/.test(String(err?.message || err)) ? "เรียงลำดับไม่ได้: ให้รัน supabase-sb-v8.sql ใน Supabase ก่อน" : friendlyError(err));
    await refreshFamily();
  }
});

/* ---------- ช่องรหัสผ่าน: ปุ่มดวงตา ดู/ซ่อน ---------- */
const EYE_ON = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`;
document.querySelectorAll("[data-eye]").forEach(btn => {
  btn.addEventListener("click", () => {
    const inp = $(btn.dataset.eye), show = inp.type === "password";
    inp.type = show ? "text" : "password";
    btn.setAttribute("aria-pressed", String(show));
    btn.setAttribute("aria-label", show ? "ซ่อนรหัสผ่าน" : "ดูรหัสผ่าน");
    btn.innerHTML = show ? EYE_OFF : EYE_ON;
    inp.focus({ preventScroll: true });
  });
});

/* ---------- แถบเมนูล่าง: ไม่ให้ลอยไปกลางจอ (iPhone เวลาหน้าจอถูกซูมค้าง) ---------- */
(function keepNavPinned() {
  const vv = window.visualViewport, meta = document.querySelector('meta[name="viewport"]');
  if (!vv || !meta) return;
  const base = meta.getAttribute("content");
  let snapping = false;
  const fix = () => {
    if (vv.scale > 1.01 && !snapping) {
      // ซูมค้าง: สั่งให้กลับเป็นขนาดปกติ
      snapping = true;
      meta.setAttribute("content", base.replace(/maximum-scale=[^,]*,?\s*/, "") + ", maximum-scale=1.0001");
      setTimeout(() => { meta.setAttribute("content", base); snapping = false; }, 60);
    }
  };
  // iPhone: หลังคีย์บอร์ดปิด บางครั้งแถบเมนูค้างอยู่กลางจอ (layout viewport ไม่คืนขนาด)
  //   → ถ้าไม่มีช่องที่กำลังพิมพ์ ให้ดันแถบเมนูกลับไปชิดล่างของจอที่เห็นจริง + กระตุ้นให้เบราว์เซอร์วางตำแหน่งใหม่
  const nav = document.querySelector(".nav");
  const typing = () => { const a = document.activeElement; return !!a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.tagName === "SELECT" || a.isContentEditable); };
  // แอปที่ติดตั้งบนหน้าจอ: ยึดแถบเมนูจากขอบบนของจอ (100lvh) แทนขอบล่าง → layout viewport หดค้างก็ไม่ลอยขึ้น
  const pwa = typeof isStandalone === "function" ? isStandalone() : (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true);
  const anchorTop = () => {
    if (!nav || !pwa) return;
    nav.classList.add("nav-top");   // ความสูงคิดจาก CSS (66 + 10 + safe area) ไม่วัดจากหน้าจอ เพราะตอนแถบถูกซ่อนจะวัดได้ 0 แล้วแถบหลุดลงล่างจอ
  };
  anchorTop(); window.addEventListener("resize", anchorTop);
  const pin = () => {
    if (!nav) return;
    if (pwa || typing()) { nav.style.transform = ""; return; }
    const gap = Math.round(window.innerHeight - (vv.height + vv.offsetTop));   // > 0 = แถบอยู่ต่ำกว่าจอ · < 0 = แถบลอยขึ้นมา
    nav.style.transform = Math.abs(gap) > 2 && Math.abs(gap) < window.innerHeight * 0.8 ? `translateY(${-gap}px)` : "";
  };
  const repin = () => {
    fix(); if (typing()) return pin();
    window.scrollBy(0, 1); window.scrollBy(0, -1);
    if (nav) { nav.style.display = "none"; void nav.offsetHeight; nav.style.display = ""; }
    anchorTop(); pin();
  };
  vv.addEventListener("resize", () => { fix(); pin(); });
  vv.addEventListener("scroll", () => { fix(); pin(); });
  window.addEventListener("orientationchange", () => setTimeout(repin, 300));
  document.addEventListener("focusout", () => { setTimeout(repin, 120); setTimeout(repin, 450); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(repin, 200); });
  window.addEventListener("pageshow", () => setTimeout(repin, 200));
})();

/* ---------- ภาพรวม > ล่าสุด > ดูทั้งหมด: ป๊อปอัพทุกรายการ แยกหมวด ---------- */
const ALL_TABS = [["all", "ทั้งหมด"], ["income", "🟢 รายรับ"], ["expense", "🔴 รายจ่าย"], ["loan", "🏦 กู้ยืม"], ["adv", "🤝 ออกให้ก่อน"], ["kid", "🎒 เด็ก"]];
state.allTab = "all"; state.allWho = "all";
// ช่วงเวลาของป๊อปอัพนี้แยกจากปุ่มด้านนอก (เลือกเองได้: เดือน / ปี / ทั้งหมด)
state.allPer = "month"; state.allAnchor = null;
function allRange() {
  const a = state.allAnchor || state.anchor;
  if (state.allPer === "month") return { s0: ymd(monthStart(a)), e0: mEnd(monthStart(a)), label: monthLabel(a) };
  if (state.allPer === "year") return { s0: `${a.getFullYear()}-01-01`, e0: `${a.getFullYear()}-12-31`, label: `ปี ${a.getFullYear() + 543}` };
  return { s0: "0000-01-01", e0: "9999-12-31", label: "ทุกช่วงเวลา" };
}
function allRecords(noNote) {
  const { s0, e0 } = allRange();
  const inR = (d) => { const x = String(d || "").slice(0, 10); return x >= s0 && x <= e0; };
  const w = state.allWho, q = noNote ? "" : ($("allSearch").value || "").trim().toLowerCase();
  const nOk = (x) => !q || String(x.note || "").toLowerCase().includes(q) || (x.category && String(x.category).toLowerCase().includes(q));
  const wTx = (t) => w === "all" || (w === "shared" ? t.scope === "shared" : t.scope !== "shared" && t.member_id === w);
  const wDebt = (d) => w === "all" || (w !== "shared" && (d.member_id === w || d.other_id === w));
  const wKid = (x) => w === "all" || x.member_id === w;
  const txs = (state.data.txs || []).filter(t => inR(t.tx_date) && wTx(t) && nOk(t)).sort(newest("tx_date"));
  const debts = (state.data.debts || []).filter(d => inR(d.tx_date) && wDebt(d) && nOk(d)).sort(newest("tx_date"));
  const kids = state.members.filter(m => isChild(m)).map(m => m.id);
  const kd = (state.data.cdays || []).filter(x => kids.includes(x.member_id) && inR(x.day_date) && wKid(x) && nOk(x))
    .map(x => ({ ...x, _d: String(x.day_date).slice(0, 10), _t: "day" }));
  const ks = (state.data.cspends || []).filter(x => kids.includes(x.member_id) && inR(x.spend_date) && wKid(x) && nOk(x))
    .map(x => ({ ...x, _d: String(x.spend_date).slice(0, 10), _t: "buy" }));
  return {
    income: txs.filter(t => t.type === "income"),
    expense: txs.filter(t => t.type !== "income"),
    loan: feat("loans") ? debts.filter(d => d.kind === "loan") : [],
    adv: feat("advances") ? debts.filter(d => d.kind === "advance") : [],
    kid: [...kd, ...ks].sort((a, b) => b._d.localeCompare(a._d))
  };
}
function kidRowHTML(x) {
  const name = esc(memberName(x.member_id));
  if (x._t === "buy") return `<div class="row"><div class="cat-ic" style="background:color-mix(in srgb,#8456C4 15%,var(--surface))" aria-hidden="true">🛍️</div>
    <div class="what"><b>${name} ใช้เงินเก็บ${x.note ? ": " + esc(x.note) : ""}</b><span>${esc(dayLabel(x._d))}</span></div>
    <div class="amt num">−${baht(x.amount)}</div><span></span></div>`;
  const left = (+x.given || 0) - (+x.spent || 0);
  return `<div class="row"><div class="cat-ic" style="background:color-mix(in srgb,var(--income) 15%,var(--surface))" aria-hidden="true">🎒</div>
    <div class="what"><b>${name} เงินไปโรงเรียน</b><span>${esc(dayLabel(x._d))} · ให้ ${bahtR(x.given)} · ใช้ ${bahtR(x.spent)}${x.note ? " · " + esc(x.note) : ""}</span></div>
    <div class="amt num ${left >= 0 ? "in" : ""}">${left >= 0 ? "เหลือ " : "เกิน "}${baht(Math.abs(left))}</div><span></span></div>`;
}
function allSectionHTML(key, list) {
  if (!list.length) return "";
  const sum = (arr, f) => arr.reduce((a, x) => a + (+f(x) || 0), 0);
  let total = "";
  if (key === "income") total = "+" + baht(sum(list, t => t.amount));
  else if (key === "expense") total = "−" + baht(sum(list, t => t.amount));
  else if (key === "loan") total = `ยืม ${bahtR(sum(list.filter(d => d.action === "borrow"), d => d.amount))} · คืน ${bahtR(sum(list.filter(d => d.action !== "borrow"), d => d.amount))}`;
  else if (key === "adv") total = `ออกให้ ${bahtR(sum(list.filter(d => d.action === "pay"), d => d.amount))} · คืน ${bahtR(sum(list.filter(d => d.action !== "pay"), d => d.amount))}`;
  else if (key === "kid") total = `ให้ ${bahtR(sum(list.filter(x => x._t === "day"), x => x.given))} · ใช้ ${bahtR(sum(list.filter(x => x._t === "day"), x => x.spent) + sum(list.filter(x => x._t === "buy"), x => x.amount))}`;
  const label = ALL_TABS.find(t => t[0] === key)[1];
  const rows = key === "income" || key === "expense" ? ledgerHTML(list, true)
    : key === "kid" ? list.map(kidRowHTML).join("") : list.map(debtRow).join("");
  return `<div class="all-sec"><div class="all-sec-h"><b>${label}</b><small>${list.length} รายการ · ${total}</small></div><div class="ledger">${rows}</div></div>`;
}
function renderAllSheet() {
  const R = allRecords();
  const on = { all: true, income: true, expense: true, loan: feat("loans"), adv: feat("advances"), kid: state.members.some(m => isChild(m)) };
  const tabs = ALL_TABS.filter(([k]) => on[k]);
  if (!tabs.some(t => t[0] === state.allTab)) state.allTab = "all";
  $("allTabs").innerHTML = tabs.map(([k, l]) => `<button type="button" data-all-tab="${k}" aria-pressed="${k === state.allTab}">${l}${k !== "all" ? ` <small>${R[k].length}</small>` : ""}</button>`).join("");
  // กรองตามคน
  const whos = [["all", "👥 ทุกคน"], ...(state.members.length > 1 ? [["shared", "🏠 ใช้ร่วมกัน"]] : []), ...sortMembers(state.members).map(m => [m.id, m.display_name])];
  if (!whos.some(x => x[0] === state.allWho)) state.allWho = "all";
  $("allWho").innerHTML = whos.length > 2 ? whos.map(([k, l]) => `<button type="button" data-all-who="${esc(k)}" aria-pressed="${k === state.allWho}">${esc(l)}</button>`).join("") : "";
  // โน้ตที่ใช้บ่อยในช่วงนี้ (กดเพื่อดูแยกเฉพาะโน้ตนั้น)
  const q = ($("allSearch").value || "").trim(), R0 = q ? allRecords(true) : R;
  const cnt = new Map();
  ["income", "expense", "loan", "adv", "kid"].forEach(k => (state.allTab === "all" || state.allTab === k) && R0[k].forEach(x => {
    const n = String(x.note || "").trim(); if (!n || n.startsWith(LEGACY_SLIP) || /^เงินเหลือรอบ /.test(n)) return;
    const key = n.toLowerCase(), c = cnt.get(key) || { n, c: 0 }; c.c++; cnt.set(key, c); }));
  // หมวดที่ตั้งเองใน "อื่น ๆ" ขึ้นก่อน (กดแล้วกรองเฉพาะหมวดนั้น)
  const cc = new Map();
  ["income", "expense"].forEach(k => (state.allTab === "all" || state.allTab === k) && R0[k].forEach(x => {
    if (!isCustomCat(x.type, x.category)) return; const c = cc.get(x.category) || { n: x.category, c: 0, ic: catIcon(x.type, x.category) }; c.c++; cc.set(x.category, c); }));
  const top = [...[...cc.values()].sort((a, b) => b.c - a.c), ...[...cnt.values()].filter(x => (x.c > 1 || q) && !cc.has(x.n)).sort((a, b) => b.c - a.c)].slice(0, 14);
  $("allNotes").innerHTML = top.length ? (q ? `<button type="button" data-all-note="" aria-pressed="false">✕ ล้าง</button>` : "")
    + top.map(x => `<button type="button" data-all-note="${esc(x.n)}" aria-pressed="${x.n.toLowerCase() === q.toLowerCase()}">${x.ic ? x.ic + " " : ""}${esc(x.n)} <small>${x.c}</small></button>`).join("") : "";
  const keys = state.allTab === "all" ? ["income", "expense", "loan", "adv", "kid"] : [state.allTab];
  const html = keys.map(k => allSectionHTML(k, R[k])).join("");
  paintAllPer();
  if (!html && (q || state.allWho !== "all")) { $("allBody").innerHTML = `<div class="empty">ไม่พบรายการ${q ? ` ที่มีโน้ต “${esc(q)}”` : ""}${state.allWho !== "all" ? ` ของ ${esc(whos.find(x => x[0] === state.allWho)?.[1] || "")}` : ""} ในช่วงนี้</div>`; return; }
  if (!html && state.allTab !== "all") { $("allBody").innerHTML = `<div class="empty">ไม่มีรายการ${ALL_TABS.find(t => t[0] === state.allTab)[1].replace(/^\S+\s/, "")}ในช่วงนี้</div>`; return; }
  $("allBody").innerHTML = html || `<div class="empty">ไม่มีรายการในช่วงนี้</div>`;
}
function paintAllPer() {
  const R = allRange();
  $("allPeriod").textContent = R.label;
  document.querySelectorAll("[data-all-per]").forEach(b => b.setAttribute("aria-pressed", b.dataset.allPer === state.allPer));
  $("allPerNav").classList.toggle("hidden", state.allPer === "all");
  $("allPerLabel").textContent = R.label;
}
function openAllSheet() {
  state.allTab = "all"; state.allWho = "all"; $("allSearch").value = "";
  state.allPer = state.period === "year" || state.period === "all" ? state.period : "month"; state.allAnchor = new Date(state.anchor);   // เริ่มจากช่วงด้านนอก แล้วเปลี่ยนเองได้
  renderAllSheet(); openSheet("sheetAll"); $("allBody").scrollTop = 0;
}
document.addEventListener("click", (e) => {
  const p = e.target.closest("[data-all-per]");
  if (p) { state.allPer = p.dataset.allPer; renderAllSheet(); $("allBody").scrollTop = 0; return; }
  const sh = e.target.closest("[data-all-shift]"); if (!sh) return;
  const a = state.allAnchor || state.anchor, d = +sh.dataset.allShift;
  state.allAnchor = state.allPer === "year" ? new Date(a.getFullYear() + d, 0, 1) : addMonths(monthStart(a), d);
  renderAllSheet(); $("allBody").scrollTop = 0;
});
$("btnSeeAll").onclick = openAllSheet;
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-all-tab]"); if (!t) return;
  state.allTab = t.dataset.allTab; renderAllSheet();
});
document.addEventListener("click", (e) => {
  const w = e.target.closest("[data-all-who]"); if (w) { state.allWho = w.dataset.allWho; renderAllSheet(); return; }
  const n = e.target.closest("[data-all-note]"); if (!n) return;
  const cur = ($("allSearch").value || "").trim().toLowerCase();
  $("allSearch").value = n.dataset.allNote && n.dataset.allNote.toLowerCase() !== cur ? n.dataset.allNote : "";
  renderAllSheet(); $("allBody").scrollTop = 0;
});
$("allSearch").addEventListener("input", () => { clearTimeout($("allSearch")._t); $("allSearch")._t = setTimeout(renderAllSheet, 180); });
// แก้/ลบรายการจากในป๊อปอัพ: ปิดป๊อปอัพก่อน แผ่นแก้ไขจะได้ไม่ซ้อนกัน
$("allBody").addEventListener("click", (e) => {
  if (e.target.closest("[data-edit-tx], [data-edit-debt]") && !e.target.closest(".del")) closeSheet("sheetAll");
}, true);


/* ---------- ภาพรวม: ใครใช้จ่ายเท่าไหร่ (เฉพาะรายจ่าย) ตามช่วงที่เลือกด้านบน (เดือน / ปี / ทั้งหมด) ---------- */
function renderWhoSpent() {
  // รวม: รายจ่ายทั่วไป + รายจ่ายหลัก (นับเข้ารอบเดือนของมัน ตาม "ของใคร") · ไม่นับรายการหักในสลิป
  if (!$("whoSpent")) return;
  const P = effPeriod(), r = periodRange(P);
  const label = P === "all" ? "ทั้งหมด" : periodLabel();
  const { W, planned } = whoSpentMap(r);
  const total = Object.values(W).reduce((a, w) => a + w.v, 0);
  const rows = state.members.filter(m => !isChild(m) || W[m.id])
    .map(m => ({ html: `${avatarHTML(m)}${esc(m.display_name)}`, w: W[m.id] || { v: 0, n: 0, bill: 0 } }));
  if (W.shared) rows.push({ html: "🏠 ใช้ร่วมกัน", w: W.shared });
  rows.sort((a, b) => b.w.v - a.w.v);
  const max = Math.max(1, ...rows.map(x => x.w.v));
  const sub = (w) => [`${w.n} รายการ`, w.bill ? `📌 รายจ่ายหลัก ${bahtR(w.bill)}` : ""].filter(Boolean).join(" · ");
  $("whoSpentSub").textContent = `${label} · รวม ${bahtR(total)}`;
  $("whoSpent").innerHTML = total ? rows.map(x => `<div class="hbar"><div class="top"><b>${x.html}</b><span class="num" style="font-weight:700">${bahtR(round2(x.w.v))} <small class="muted">${Math.round(x.w.v / total * 100)}%</small></span></div>
    <div class="track"><i style="width:${(x.w.v / max * 100).toFixed(1)}%;background:var(--expense)"></i></div>
    <div class="sub">${sub(x.w)}</div></div>`).join("") +
    `<p class="muted" style="font-size:12.5px;margin:8px 0 0">รวมรายจ่ายหลัก (นับเข้ารอบเดือนของมัน ตาม "ของใคร")${planned ? " · รอบนี้ยังไม่ฝากเงินคงเหลือ ใช้ยอดที่ตั้งไว้" : ""} · "ใช้ร่วมกัน" คือรายจ่ายของบ้านที่ไม่ได้ระบุคน</p>`
    : `<div class="empty">ยังไม่มีรายจ่ายในช่วงนี้</div>`;
}
// รายจ่ายแต่ละคนในช่วง r: รายจ่ายจากปุ่ม + รายจ่ายหลัก (นับเข้ารอบเดือนของมัน) · key = member id หรือ "shared"
function whoSpentMap(r) {
  const s0 = ymd(r.start), e0 = ymd(r.end);
  const curM = monthStart(today0()), inRange = (M) => { const k = ymd(M); return k >= ymd(monthStart(r.start)) && k <= e0; };
  const W = {};   // key: member id หรือ "shared"
  const add = (k, a, kind, lab) => { const w = W[k] || (W[k] = { v: 0, n: 0, bill: 0, items: {} }); w.v += a; w.n++; if (kind) w[kind] += a;
    const key = (kind === "bill" ? "📌 " : "") + (lab || "อื่น ๆ"); w.items[key] = (w.items[key] || 0) + a; };
  const postedM = new Set();
  (state.data.txs || []).forEach(t => {
    if (t.type === "income" || !countable(t)) return;
    const a = +t.amount || 0, k = t.scope === "shared" || !t.member_id ? "shared" : t.member_id;
    const bm = billGroupMonth(t);
    if (bm) {   // รายจ่ายหลักที่ลงตอนฝากเงินคงเหลือ: นับเข้ารอบเดือนของมัน (ไม่ใช่วันที่ฝาก)
      postedM.add(ymd(bm));
      if (inRange(bm)) add(k, a, "bill", String(t.note || "").replace(billTag(bm), "") || t.category);
      return;
    }
    if (t.tx_date < s0 || t.tx_date > e0) return;
    add(k, a, null, t.category);
  });
  // รอบที่ยังไม่ได้ฝากเงินคงเหลือ: ใช้รายจ่ายหลักที่ตั้งไว้ (เฉพาะรอบปัจจุบันและรอบที่บันทึกจ่ายประจำแล้ว)
  const bpMonths = new Set((state.data.bpays || []).map(x => String(x.cycle_month).slice(0, 10)));
  const months = [];
  for (let M = monthStart(r.start); M <= r.end && M <= curM; M = addMonths(M, 1)) months.push(M);
  let planned = false;
  months.forEach(M => {
    const k = ymd(M);
    if (!postedM.has(k) && (+M === +curM || bpMonths.has(k))) {
      billTxRows(M).forEach(x => { add(x.who || "shared", x.amount, "bill", x.name); planned = planned || +M === +curM; });
    }
  });
  return { W, planned };
}

/* ---------- บัญชีเด็ก: เห็นได้แค่หน้าเงินไปโรงเรียน/เงินเก็บของตัวเอง ----------
   ข้อมูลอื่นของบ้านถูกกันที่ฐานข้อมูลด้วย (supabase-sb-v9.sql) ตรงนี้ซ่อนหน้าจอให้ตรงกัน */
function applyKidMode() {
  const kid = isChild(meMember());
  document.body.classList.toggle("kid-mode", kid);
  if (!kid) return;
  if (state.tab !== "settings") state.tab = "salary";
  state.salMember = state.me.id;
  state.salView = "pay";
  document.querySelectorAll("#tabSettings details.sgroup").forEach(d => {
    const t = d.querySelector("summary")?.textContent || "";
    d.classList.toggle("hidden", /บ้านและสมาชิก|ฟังก์ชัน|ล้างข้อมูล/.test(t));
  });
}
// ปุ่มย้อนกลับจากตั้งค่าของเด็ก: กลับหน้าเงินเก็บ
document.addEventListener("click", (e) => {
  if (!document.body.classList.contains("kid-mode")) return;
  if (e.target.closest("#btnKidHome")) setTab("salary");
});


/* ---------- รหัสกู้คืนบัญชี (ใช้ร่วมกับ DarkChat · ต้องรัน supabase-v9.sql) ---------- */
const REC = { forced: false, resolve: null };
async function recoveryOk(pre) {
  if (!state.user || (pre === undefined && !api.recoveryStatus)) return true;
  let st = null;
  if (pre !== undefined) st = pre;
  else { try { st = await api.recoveryStatus(); } catch (e) { return true; } }
  paintRecStatus(st);
  if (!st || st.has_code) return true;
  // ยังไม่เคยตั้ง: บังคับตั้งก่อนใช้งาน
  return new Promise((res) => { REC.forced = true; REC.resolve = res; openRecSet(); });
}
function paintRecStatus(st) {
  if (!$("recStatus")) return;
  $("recStatus").textContent = !st ? "ยังไม่ได้เปิดใช้ (ต้องรัน supabase-v9.sql)"
    : st.has_code ? `ตั้งไว้แล้ว${st.updated_at ? " · เปลี่ยนล่าสุด " + new Date(st.updated_at).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" }) : ""} · ใช้ร่วมกับ DarkChat`
    : "ยังไม่ได้ตั้ง";
}
function openRecSet() {
  $("recSet1").value = ""; $("recSet2").value = ""; $("recSetErr").textContent = "";
  $("recSetTitle").textContent = REC.forced ? "ตั้งรหัสกู้คืนก่อนใช้งาน" : "ตั้ง / เปลี่ยนรหัสกู้คืนบัญชี";
  $("btnRecSetCancel").classList.toggle("hidden", REC.forced);
  $("sheetRecSet").dataset.locked = REC.forced ? "1" : "";
  openSheet("sheetRecSet");
  setTimeout(() => $("recSet1").focus(), 60);
}
$("btnRecChange").onclick = openRecSet;
$("formRecSet").onsubmit = async (e) => {
  e.preventDefault();
  const a = $("recSet1").value.trim(), b = $("recSet2").value.trim();
  if (a.length < 6) return ($("recSetErr").textContent = "รหัสกู้คืนต้องมีอย่างน้อย 6 ตัว");
  if (a !== b) return ($("recSetErr").textContent = "พิมพ์สองช่องไม่ตรงกัน");
  const btn = $("btnRecSet"); btn.disabled = true;
  try {
    await api.setRecovery(a);
    $("sheetRecSet").dataset.locked = "";
    closeSheet("sheetRecSet");
    toast("บันทึกรหัสกู้คืนแล้ว อย่าลืมจดเก็บไว้");
    paintRecStatus({ has_code: true, updated_at: new Date().toISOString() });
    if (REC.forced) { REC.forced = false; const r = REC.resolve; REC.resolve = null; r && r(true); }
  } catch (err) { $("recSetErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
// ตอนบังคับตั้ง ห้ามปิดแผ่นนี้ (แตะพื้นหลัง / ปุ่ม Esc)
$("sheetRecSet").addEventListener("click", (e) => { if ($("sheetRecSet").dataset.locked && e.target === $("sheetRecSet")) e.stopImmediatePropagation(); }, true);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("sheetRecSet").dataset.locked) e.stopImmediatePropagation(); }, true);

// ลืมรหัสผ่าน
$("btnForgot").onclick = () => {
  $("recEmail").value = $("authEmail").value.trim();
  ["recCode", "recPass", "recPass2"].forEach(id => $(id).value = "");
  $("recErr").textContent = "";
  openSheet("sheetRecover");
  setTimeout(() => ($("recEmail").value ? $("recCode") : $("recEmail")).focus(), 60);
};
$("formRecover").onsubmit = async (e) => {
  e.preventDefault();
  const email = $("recEmail").value.trim(), code = $("recCode").value.trim(), p1 = $("recPass").value, p2 = $("recPass2").value;
  if (!/^\S+@\S+\.\S+$/.test(email)) return ($("recErr").textContent = "กรอกอีเมลให้ถูกรูปแบบ");
  if (!code) return ($("recErr").textContent = "กรอกรหัสกู้คืน");
  if (p1.length < 6) return ($("recErr").textContent = "รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร");
  if (p1 !== p2) return ($("recErr").textContent = "รหัสผ่านใหม่สองช่องไม่ตรงกัน");
  const btn = $("btnRecover"); btn.disabled = true; $("recErr").textContent = "";
  try {
    const r = await api.recover(email, code, p1);
    if (!r || !r.ok) {
      $("recErr").textContent = r?.reason === "locked" ? `ใส่รหัสกู้คืนผิดหลายครั้ง ลองใหม่ในอีก ${r.minutes || 15} นาที`
        : r?.reason === "weak_password" ? "รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร"
        : `อีเมลหรือรหัสกู้คืนไม่ถูกต้อง${r?.left !== undefined ? ` (ลองได้อีก ${r.left} ครั้ง)` : ""}`;
      return;
    }
    closeSheet("sheetRecover");
    toast("ตั้งรหัสผ่านใหม่แล้ว กำลังเข้าสู่ระบบ…");
    $("authEmail").value = email; $("authPass").value = p1;
    state.user = await api.signIn(email, p1); PIN.fresh = true; await route();
  } catch (err) { $("recErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};



/* ==================== 💳 หนี้สินของเรา ====================
   sb_liabilities (บัญชีหนี้) + sb_liability_moves (pay จ่าย / charge ก่อหนี้เพิ่ม / interest ดอกเบี้ย-ค่าธรรมเนียม / adjust ปรับยอด)
   ยอดค้าง = ยอดเริ่มต้น + ก่อหนี้เพิ่ม + ดอกเบี้ย + ปรับยอด − จ่าย
   จ่ายหนี้ → ลงรายจ่ายหมวด "ผ่อนชำระหนี้" ให้เอง (ยกเว้นตั้ง "ไม่ลงรายจ่ายซ้ำ") · จ่ายจากบัญชีเงินเก็บ = โอนเข้าบัญชีรายรับรายจ่ายก่อน */
const DEBT_CAT = "ผ่อนชำระหนี้";
const DEBT_KINDS = [["card", "💳", "บัตรเครดิต"], ["home", "🏠", "สินเชื่อบ้าน"], ["car", "🚗", "สินเชื่อรถ"], ["personal", "👤", "สินเชื่อส่วนบุคคล"],
  ["student", "🎓", "กยศ."], ["installment", "🛍️", "ผ่อน 0% / ผ่อนสินค้า"], ["informal", "🤝", "หนี้นอกระบบ"], ["other", "📄", "อื่น ๆ"]];
const debtKind = (k) => DEBT_KINDS.find(x => x[0] === k) || DEBT_KINDS[DEBT_KINDS.length - 1];
const DEBT_COLORS = ["#E5484D", "#F5A524", "#8E4EC6", "#3E63DD", "#12A594", "#E54666", "#AD7F58", "#0090FF", "#7C66DC", "#46A758"];
// state.qe = ลองแก้ค่างวด/โปะแบบด่วนบนการ์ด (ยังไม่บันทึก) → ทุกการคำนวณใช้ค่าที่กำลังลอง
const liabs = () => (state.data.liabs || []).map(L => state.qe && state.qe.id === L.id ? { ...L, [state.qe.f]: state.qe.v } : L).sort((a, b) => (a.sort || 0) - (b.sort || 0) || String(a.created_at).localeCompare(String(b.created_at)));
const lmovesOf = (id) => (state.data.lmoves || []).filter(m => m.liability_id === id);
const dmSign = (k) => k === "pay" ? -1 : 1;
function debtBal(L, at = "9999-12-31") {
  if (String(L.start_date).slice(0, 10) > at) return 0;
  return round2(+L.start_balance + lmovesOf(L.id).filter(m => String(m.move_date).slice(0, 10) <= at).reduce((a, m) => a + dmSign(m.kind) * +m.amount, 0));
}
// ยอดที่หักออกจากบัญชีเงินกู้ = จ่าย + ปรับยอดตาม statement ที่ลดลง (ดอกเบี้ยรวมอยู่ในยอด statement แล้ว)
const dmPaidAmt = (m) => m.kind === "pay" ? +m.amount : m.kind === "adjust" && +m.amount < 0 ? -m.amount : 0;
const debtPaid = (L, s0 = "0000", e0 = "9999") => round2(lmovesOf(L.id).filter(m => String(m.move_date).slice(0, 10) >= s0 && String(m.move_date).slice(0, 10) <= e0).reduce((a, m) => a + dmPaidAmt(m), 0));
const debtOpen = (L) => !L.closed_at;
const debtOwnerName = (L) => L.member_id ? (state.members.find(m => m.id === L.member_id)?.display_name || "สมาชิกที่ออกไปแล้ว") : "ของบ้าน";
const canEditDebt = (L) => !L || L.created_by === state.user.id || !L.member_id || canEditMember(L.member_id);
function debtNextDue(L) {
  if (!L.due_day) return null;
  const t = today0(); let d = new Date(t.getFullYear(), t.getMonth(), Math.min(L.due_day, new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate()));
  if (d < t) { const n = addMonths(monthStart(t), 1); d = new Date(n.getFullYear(), n.getMonth(), Math.min(L.due_day, new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate())); }
  return { d, days: Math.round((d - t) / 864e5) };
}
// คาดว่าหมดเมื่อไหร่ จากค่างวด (+ ดอกเบี้ยต่อปี ถ้าใส่)
// ค่างวดที่ใช้คาดว่าหมด: ปกติ = ค่างวด · อยู่ในรายจ่ายหลัก = ค่างวด (ถ้าเคยใส่) หรือยอดจ่ายจริงเฉลี่ย 3 เดือนล่าสุด + โปะ
function debtAvgPay(L) {
  const T = monthStart(today0()), v = [1, 2, 3].map(k => { const x = addMonths(T, -k); return debtPaid(L, ymd(x), mEnd(x)); }).filter(a => a > 0);
  return v.length ? round2(v.reduce((a, b) => a + b, 0) / v.length) : 0;
}
const debtRegular = (L) => +L.installment || (L.in_bills ? debtAvgPay(L) : 0);
const debtExtra = (L) => L.in_bills ? (+L.extra_pay || 0) : 0;
function debtPayoff(L, withExtra = true) {
  const B = debtBal(L), P = debtRegular(L) + (L.in_bills ? (+L.installment ? (withExtra ? debtExtra(L) : 0) : 0) : 0), r = (+L.rate || 0) / 1200;
  if (B <= 0.004) return { done: true };
  if (!P) return null;
  let n;
  if (r > 0) { if (P <= B * r) return { never: true }; n = Math.ceil(-Math.log(1 - r * B / P) / Math.log(1 + r)); }
  else n = Math.ceil(B / P);
  return { n, end: addMonths(monthStart(today0()), n - 1), interest: r > 0 ? round2(P * n - B) : 0 };
}
// ภาระหนี้ต่อรายได้ = ค่างวดรวมต่อเดือน ÷ เงินที่เหลือหลังหักรายจ่ายหลัก (ของเดือนนี้)
//   รายคน: เงินเดือนสุทธิ (หลังหักในสลิป · ใช้ยอดจริงถ้าบันทึกไว้) − รายจ่ายหลักที่เป็นของคนนั้น
//   ทั้งบ้าน: เงินเดือนสุทธิทุกคน − รายจ่ายหลักทั้งหมด · ไม่รวมรายรับอื่น
//   รายจ่ายหลักที่ชื่อตรงกับบัญชีหนี้ (เช่น ตั้ง "ผ่อนรถ" ไว้ทั้งสองที่) ไม่หักซ้ำ
function memberNetNow(mid, M = monthStart(today0())) {
  const p = feat("salary") ? payFor(mid, M) : null;
  return p ? round2(p.actual !== null && p.actual !== undefined ? p.actual : p.net) : 0;
}
// บัญชีหนี้ที่ต้องผ่อนในเดือน M: เริ่มแล้ว · ยังไม่ปิดก่อนเดือนนี้ · ยังมียอดค้างตอนต้นเดือน (หรือจ่ายในเดือนนี้)
function debtActiveIn(L, M) {
  const s0 = ymd(M), e0 = mEnd(M), prev = mEnd(addMonths(M, -1));
  if (String(L.start_date).slice(0, 10) > e0) return false;
  if (L.closed_at && String(L.closed_at).slice(0, 10) < s0) return false;
  return debtBal(L, prev) > 0.004 || debtBal(L, e0) > 0.004 || debtPaid(L, s0, e0) > 0;
}
function debtDsr(M = monthStart(today0())) {
  M = monthStart(M);
  const open = liabs().filter(L => debtActiveIn(L, M));
  const inst = (arr) => arr.reduce((a, L) => a + (L.in_bills ? 0 : (+L.installment || 0)), 0), extra = (arr) => arr.reduce((a, L) => a + debtExtra(L), 0);
  const s0 = ymd(M), e0 = mEnd(M), outside = open.filter(L => !L.in_bills);
  const isDebtBill = (x) => { const n = String(x.name || "").trim().toLowerCase(); return n.length >= 2 && outside.some(L => { const d = String(L.name).trim().toLowerCase(); return n.includes(d) || d.includes(n); }); };
  const bills = billTxRows(M).filter(x => !isDebtBill(x));
  // คิดจากเงินเดือนอย่างเดียว (ไม่รวมรายรับอื่น/เงินเก็บ) เพื่อดูว่าเงินเดือนของเดือนนั้นพอจ่าย/โปะไหม
  const rows = adults().map(m => {
    const net = memberNetNow(m.id, M), other = 0;
    const bill = bills.filter(x => x.who === m.id).reduce((a, x) => a + +x.amount, 0), left = round2(net + other - bill), mine = open.filter(L => L.member_id === m.id), i = inst(mine), x = extra(mine);
    return { m, net, other, bill, left, inst: i, extra: x, inBills: mine.filter(L => L.in_bills).length, pct: net + other <= 0 ? null : left > 0 ? (i + x) / left * 100 : (i + x > 0 ? Infinity : null) };
  });
  const totNet = rows.reduce((a, r) => a + r.net, 0), totOther = 0, totBill = bills.reduce((a, x) => a + +x.amount, 0);
  const left = round2(totNet + totOther - totBill), totI = inst(open), totX = extra(open);
  return { M, paid: round2(open.reduce((a, L) => a + debtPaid(L, s0, e0), 0)), rows, home: inst(open.filter(L => !L.member_id)) + extra(open.filter(L => !L.member_id)), inst: totI, extra: totX,
    inBills: open.filter(L => L.in_bills).length, net: totNet, other: totOther, bill: totBill, left,
    noInc: totNet + totOther <= 0, pct: totNet + totOther <= 0 ? null : left > 0 ? (totI + totX) / left * 100 : (totI + totX > 0 ? Infinity : null), skipped: billTxRows(M).length - bills.length };
}
const dsrColor = (p) => p === null ? "var(--muted)" : p > 60 ? "var(--expense)" : p > 40 ? "#E9A23B" : "var(--income)";
const dsrWord = (p) => p === null ? "ยังไม่มีรายได้ให้คิด" : p === Infinity ? "หักรายจ่ายหลักแล้วไม่เหลือเงินจ่ายหนี้" : p > 100 ? "เงินที่เหลือไม่พอจ่ายค่างวด" : p > 60 ? "สูงมาก ควรรีบลดหนี้" : p > 40 ? "เกิน 40% เริ่มตึงมือ" : "อยู่ในเกณฑ์ปลอดภัย";
const dsrPct = (p) => p === null ? "–" : p === Infinity ? "เกิน" : Math.round(p) + "%";

state.dbFilter = "open"; state.dbOpen = null;
// หน้าหนี้สินใช้เดือนเดียวกับปุ่มเลือกเดือนด้านบน
const debtSelM = () => monthStart(state.anchor || today0());
function renderDebtTab(skipList) {
  const all = liabs(), open = all.filter(debtOpen), t = today0();
  const tot = open.reduce((a, L) => a + Math.max(0, debtBal(L)), 0), N = debtDsr();
  const curM = monthStart(t), selM = debtSelM(), D = +selM === +curM ? N : debtDsr(selM), m0 = ymd(selM), m1 = mEnd(selM);
  $("dbTotal").textContent = bahtR(tot);
  $("dbInst").textContent = bahtR(D.inst + D.extra);
  $("dbInstLbl").textContent = D.inBills ? (D.extra ? "ค่างวดนอกรายจ่ายหลัก + โปะ/เดือน" : "ค่างวดนอกรายจ่ายหลัก/เดือน") : "ค่างวดรวม/เดือน";
  $("dbPaidMLbl").textContent = +selM === +curM ? "จ่ายเดือนนี้" : `จ่ายเดือน ${monthLabel(selM)}`;
  $("dbPaidM").textContent = bahtR(all.reduce((a, L) => a + debtPaid(L, m0, m1), 0));
  $("dbPaid").textContent = bahtR(all.reduce((a, L) => a + debtPaid(L), 0));
  $("dbCount").textContent = `${open.length}${all.length > open.length ? ` (+ปิดแล้ว ${all.length - open.length})` : ""}`;
  $("dbPill").textContent = D.pct === null ? "" : `ภาระหนี้ ${dsrPct(D.pct)}`;
  $("dbPill").style.background = D.pct === null ? "" : `color-mix(in srgb,${dsrColor(D.pct)} 25%,transparent)`;
  const due = open.map(L => ({ L, n: debtNextDue(L) })).filter(x => x.n).sort((a, b) => a.n.days - b.n.days)[0];
  $("dbVerdict").textContent = !all.length ? "ยังไม่มีบัญชีหนี้ · กด + เพิ่มบัญชีหนี้ ด้านล่าง"
    : due ? `ครบกำหนดถัดไป: ${due.L.name} ${due.n.days === 0 ? "วันนี้" : `อีก ${due.n.days} วัน`} (${shortDate(due.n.d)})${+due.L.installment ? ` · ${bahtR(due.L.installment)}` : ""}` : "ไม่มีหนี้ค้าง 🎉";
  // ภาระหนี้ต่อเงินที่เหลือหลังหักรายจ่ายหลัก
  const bar = (p) => `<div class="track"><i style="width:${p === null ? 0 : Math.min(100, p === Infinity ? 100 : p).toFixed(1)}%;background:${dsrColor(p)}"></i></div>`;
  const okc = (v) => v >= 0 ? "var(--income)" : "var(--expense)";
  // r = แถว (ทั้งบ้าน/รายคน): ค่างวดนอกรายจ่ายหลัก แล้วโปะได้อีกเท่าไหร่ · ถ้าตั้งโปะไว้ บอกว่าโปะแล้วพอไหม
  const payLine = (r) => { const room = round2(r.left - r.inst), aft = round2(room - r.extra), parts = [];
    parts.push(r.inst ? `ค่างวด ${bahtR(r.inst)}` : r.inBills ? "งวดอยู่ในรายจ่ายหลักแล้ว" : "ไม่มีค่างวด");
    if (r.inst || r.inBills) parts.push(room >= 0 ? `<b style="color:var(--income)">โปะได้อีกสูงสุด ${bahtR(room)}</b>` : `<b style="color:var(--expense)">ขาด ${bahtR(-room)}</b>`);
    if (r.extra) parts.push(`โปะ ${bahtR(r.extra)} → <b style="color:${okc(aft)}">${aft >= 0 ? `✅ ยังเหลือ ${bahtR(aft)}` : `❌ ขาด ${bahtR(-aft)}`}</b>`);
    return parts.join(" · "); };
  const isCur = +selM === +curM, need = D.inst + D.extra, aftD = round2(D.left - D.inst - D.extra), roomD = round2(D.left - D.inst);
  const verdict = D.noInc ? (need || D.inBills ? "ยังไม่มีข้อมูลรายได้ของเดือนนี้" : "เดือนนี้ไม่มีค่างวด")
    : !need && !D.inBills ? "เดือนนี้ไม่มีค่างวด"
    : D.extra ? (aftD >= 0 ? `✅ โปะ ${bahtR(D.extra)} ได้ · ยังเหลือ ${bahtR(aftD)}` : `❌ โปะ ${bahtR(D.extra)} ไม่พอ · ขาด ${bahtR(-aftD)}`)
    : roomD >= 0 ? `✅ พอจ่าย · โปะได้อีกสูงสุด ${bahtR(roomD)}` : `❌ ไม่พอจ่าย · ขาด ${bahtR(-roomD)}`;
  const vColor = D.noInc || (!need && !D.inBills) ? "var(--muted)" : okc(D.extra ? aftD : roomD);
  const endM = selM > curM ? selM : selM < addMonths(curM, -11) ? addMonths(selM, 11) : curM, hist = []; for (let k = 11; k >= 0; k--) { const x = addMonths(endM, -k); hist.push(+x === +curM ? N : +x === +selM ? D : debtDsr(x)); }
  const restOf = (h) => round2(h.left - h.inst - h.extra), hasOf = (h) => (h.inst + h.extra > 0 || h.inBills > 0) && !h.noInc;
  const maxAbs = Math.max(1, ...hist.filter(hasOf).map(h => Math.abs(restOf(h))));
  const strip = `<div class="dsr-strip">${hist.map(h => { const r = restOf(h), on = +h.M === +selM, has = hasOf(h);
      return `<button type="button" class="dsr-m${on ? " on" : ""}" data-dsr-m="${ymd(h.M)}" title="${esc(monthLabel(h.M))}"><span class="col"><i style="height:${has ? Math.max(4, Math.abs(r) / maxAbs * 100).toFixed(0) : 0}%;background:${okc(r)}"></i></span><small>${esc(monthShort(h.M))}</small><small class="num" style="color:${dsrColor(h.pct)}">${has ? dsrPct(h.pct) : "–"}</small></button>`; }).join("")}</div>`;
  const nav = `<div class="dsr-nav" style="justify-content:center"><b>${esc(monthLabel(selM))}${isCur ? " (เดือนนี้)" : ""}</b></div>
    <div class="dsr-verdict" style="color:${vColor}">${verdict}${D.paid ? `<small> · จ่ายจริงแล้ว ${bahtR(D.paid)}</small>` : ""}</div>${strip}`;
  const eq = (r, own) => `เงินเดือนสุทธิ ${bahtR(r.net)}${r.other ? ` + รายรับอื่น ${bahtR(r.other)}` : ""} − รายจ่ายหลัก${own ? "ของตัวเอง" : ""} ${bahtR(r.bill)} = เหลือ ${r.left < 0 ? "−" : ""}${bahtR(Math.abs(r.left))}`;
  $("dbDsr").innerHTML = nav + `<div class="hbar"><div class="top"><b>🏠 ทั้งบ้าน</b><span class="num" style="font-weight:800;color:${dsrColor(D.pct)}">${dsrPct(D.pct)}</span></div>${bar(D.pct)}
      <div class="sub num">${eq(D, false)}</div><div class="sub num">${payLine(D)}${need ? ` · ${dsrWord(D.pct)}` : ""}</div></div>` +
    D.rows.filter(r => r.inst || r.extra || r.inBills || r.net || r.bill).map(r => `<div class="hbar"><div class="top"><b>${avatarHTML(r.m)}${esc(r.m.display_name)}</b><span class="num" style="font-weight:800;color:${dsrColor(r.pct)}">${dsrPct(r.pct)}</span></div>${bar(r.pct)}
      <div class="sub num">${eq(r, true)}</div><div class="sub num">${payLine(r)}</div></div>`).join("") +
    `<p class="muted" style="font-size:12.5px;margin:6px 0 0">เดือนตามปุ่มเลือกเดือนด้านบน · คิดจากเงินเดือนสุทธิที่เหลือหลังหักรายจ่ายหลักของเดือนนั้น (ไม่รวมรายรับอื่นและเงินเก็บ) · % = (ค่างวดนอกรายจ่ายหลัก + โปะ) ÷ เงินที่เหลือ · แท่งด้านบน = เหลือ/ขาดหลังจ่าย แตะเพื่อดูเดือนนั้น · เกิน 40% ส้ม · เกิน 60% แดง${D.inBills ? ` · หนี้ ${D.inBills} บัญชีตั้งว่าค่างวดอยู่ในรายจ่ายหลักแล้ว ไม่นับซ้ำ` : ""}${D.home ? ` · หนี้ของบ้าน ${bahtR(D.home)}/เดือน นับในทั้งบ้าน` : ""}${D.skipped ? ` · รายจ่ายหลักที่ชื่อตรงกับบัญชีหนี้ ${D.skipped} รายการ ไม่หักซ้ำ` : ""} · หนี้ "เห็นคนเดียว" ของคนอื่นไม่นับในเครื่องนี้</p>`;
  // กราฟยอดหนี้ 12 เดือน (แยกสีตามบัญชี)
  const T = monthStart(t), M = []; for (let k = 11; k >= 0; k--) M.push(addMonths(T, -k));
  const shown = all.filter(L => M.some(x => debtBal(L, mEnd(x)) > 0.004));
  const color = (L) => DEBT_COLORS[all.indexOf(L) % DEBT_COLORS.length];
  $("dbLegend").innerHTML = shown.map(L => `<span><i style="background:${color(L)}"></i>${esc(L.name)}</span>`).join("");
  barChart($("chartDebt"), $("tipDebt"), { labels: M.map(x => monthShort(x)), stacked: true, initialTip: M.length - 1, hi: M.length - 1, emptyText: "ยังไม่มียอดหนี้",
    series: shown.map(L => ({ color: color(L), values: M.map(x => Math.max(0, debtBal(L, mEnd(x)))) })),
    tip: (i) => { const x = M[i], s0 = ymd(x), e0 = mEnd(x), paid = all.reduce((a, L) => a + debtPaid(L, s0, e0), 0);
      return `<b>${esc(monthLabel(x))}</b><span>หนี้คงเหลือ <b class="num">${bahtR(shown.reduce((a, L) => a + Math.max(0, debtBal(L, e0)), 0))}</b></span><span>จ่ายไป <b class="num">${bahtR(paid)}</b></span>`; } });
  if (skipList) return;
  // รายการบัญชี
  document.querySelectorAll("[data-db-filter]").forEach(b => b.setAttribute("aria-pressed", b.dataset.dbFilter === state.dbFilter));
  const list = all.filter(L => state.dbFilter === "all" || (state.dbFilter === "open") === debtOpen(L));
  $("dbList").innerHTML = list.length ? list.map(L => debtCard(L, color(L))).join("") : `<div class="empty">${all.length ? "ไม่มีรายการในกลุ่มนี้" : "ยังไม่มีบัญชีหนี้"}</div>`;
  // รายการของเดือนที่เลือก (ดูย้อนหลังได้ด้วยปุ่มเดือนด้านบน)
  { const runs = {}, rows = all.flatMap(L => lmovesOf(L.id).filter(m => { const d = String(m.move_date).slice(0, 10); return d >= m0 && d <= m1; }).map(m => ({ m, L })))
      .sort((a, b) => String(b.m.move_date).slice(0, 10).localeCompare(String(a.m.move_date).slice(0, 10)) || String(b.m.created_at || "").localeCompare(String(a.m.created_at || "")));
    const paidM = rows.reduce((a, x) => a + dmPaidAmt(x.m), 0), sumK = (k) => rows.filter(x => x.m.kind === k).reduce((a, x) => a + +x.m.amount, 0);
    const upAdj = rows.filter(x => x.m.kind === "adjust" && +x.m.amount > 0).reduce((a, x) => a + +x.m.amount, 0), charge = sumK("charge") + upAdj, intr = sumK("interest");
    $("dbMovesTitle").textContent = `รายการหนี้ ${monthLabel(selM)}`;
    $("dbMovesSub").textContent = rows.length ? `${rows.length} รายการ` : "";
    const legacy = (state.data.lmoves || []).filter(m => (m.tx_id && (state.data.txs || []).some(t => t.id === m.tx_id)) || m.account_move_id);
    $("dbLegacy").classList.toggle("hidden", !legacy.length || !all.some(L => canEditDebt(L)));
    $("dbLegacy").innerHTML = legacy.length ? `<div><b>มีรายจ่าย "${DEBT_CAT}" ที่เคยลงในรับ–จ่ายจากหน้านี้ ${legacy.length} รายการ</b><small>ตอนนี้หน้าหนี้สินแยกจากรับ–จ่ายแล้ว กดเพื่อเอาออกจากรับ–จ่าย (ยอดหนี้และประวัติในหน้านี้ไม่เปลี่ยน)</small></div><button type="button" class="btn btn-ghost btn-sm" id="dbLegacyBtn">เอาออก</button>` : "";
    const endBal = all.reduce((a, L) => a + Math.max(0, debtBal(L, m1)), 0);
    const chips = `<div class="dmv-sum">
        <div class="dmv-chip ok"><small>หักออกจากหนี้</small><b class="num">${bahtR(paidM)}</b></div>
        ${charge ? `<div class="dmv-chip bad"><small>ก่อหนี้/เพิ่มยอด</small><b class="num">${bahtR(charge)}</b></div>` : ""}
        ${intr ? `<div class="dmv-chip warn"><small>ดอกเบี้ย</small><b class="num">${bahtR(intr)}</b></div>` : ""}
        <div class="dmv-chip"><small>คงเหลือสิ้นเดือน</small><b class="num">${bahtR(endBal)}</b></div></div>`;
    let lastDay = "", body = "";
    for (const { m, L } of rows) { const d = String(m.move_date).slice(0, 10);
      if (d !== lastDay) { lastDay = d; body += `<div class="dmv-day">${esc(dayLabel(d))}</div>`; }
      body += debtMoveRow(m, L, runs[L.id] ||= debtRunning(L), canEditDebt(L), true); }
    $("dbMoves").innerHTML = rows.length ? chips + `<div class="dmv">${body}</div>`
      : `<div class="empty">ไม่มีรายการหนี้ในเดือนนี้ · เลือกเดือนด้านบนเพื่อดูย้อนหลัง</div>`; }
}
// ยอดหลังแต่ละรายการ (เรียงตามวัน แล้วตามเวลาบันทึก) · ปรับยอดตาม statement: ยอดตาม statement + ลด/เพิ่มจากรอบก่อน
function debtRunning(L) {
  const mv = lmovesOf(L.id).slice().sort((a, b) => String(a.move_date).slice(0, 10).localeCompare(String(b.move_date).slice(0, 10)) || String(a.created_at || "").localeCompare(String(b.created_at || "")));
  let bal = +L.start_balance, stmt = +L.start_balance; const map = {};
  for (const m of mv) { bal = round2(bal + dmSign(m.kind) * +m.amount); map[m.id] = { after: bal, prevStmt: stmt }; if (m.kind === "adjust") stmt = bal; }
  return { map, lastStmt: stmt };
}
const DM_LAB = { pay: "จ่าย", charge: "ก่อหนี้เพิ่ม", interest: "ดอกเบี้ย/ค่าธรรมเนียม", adjust: "ปรับยอดตาม statement" };
const DM_IC = { pay: "💸", charge: "🛒", interest: "％", adjust: "🧾" };
function debtMoveRow(m, L, run, edit, withName) {
  const r = run.map[m.id] || {}, adj = m.kind === "adjust", down = m.kind === "pay" || (adj && +m.amount < 0), diff = adj ? round2(r.prevStmt - r.after) : 0;
  const tone = down ? "ok" : m.kind === "interest" ? "warn" : "bad";
  const title = m.kind === "pay" ? (m.in_bills ? "จ่ายงวด" : L.in_bills ? "โปะ" : "จ่าย") : adj ? (down ? "ลดยอดตาม statement" : "เพิ่มยอดตาม statement") : DM_LAB[m.kind];
  const meta = [withName ? `<b>${esc(L.name)}</b>` : esc(dayLabel(String(m.move_date).slice(0, 10))), m.note ? esc(m.note) : "",
    m.tx_id && (state.data.txs || []).some(t => t.id === m.tx_id) ? "เคยลงรายจ่าย" : "",
    m.slip_path ? `<a href="#" data-dm-slip="${esc(m.id)}">🧾 สลิป</a>` : ""].filter(Boolean).join(" · ");
  const stmt = adj ? `<div class="dmv-note">ยอดตาม statement <b class="num">${baht(r.after)}</b>${Math.abs(diff) > 0.004 ? ` · ${diff > 0 ? "ลด" : "เพิ่ม"}จากรอบก่อน <b class="num">${baht(Math.abs(diff))}</b>` : ""}</div>` : "";
  return `<div class="dmv-row">
      <div class="dmv-ic ${tone}" aria-hidden="true">${DM_IC[m.kind]}</div>
      <div class="dmv-main"><div class="dmv-t">${title}</div><div class="dmv-m">${meta}</div>${stmt}</div>
      <div class="dmv-r"><b class="num ${tone}">${down ? "−" : "+"}${baht(Math.abs(m.amount))}</b><small class="num">คงเหลือ ${bahtR(Math.max(0, r.after ?? 0))}</small>
        ${edit ? `<button class="dmv-del" type="button" data-dm-del="${esc(m.id)}" aria-label="ลบรายการ">✕</button>` : ""}</div></div>`;
}
// ช่องแก้ค่างวด/โปะแบบด่วนบนการ์ด: พิมพ์แล้วเห็นผลทันที กดบันทึกถึงจะเก็บ
const qeField = (L) => L.in_bills ? "extra_pay" : "installment";
function debtQeHtml(L) {
  const f = qeField(L), v = L[f], dirty = state.qe && state.qe.id === L.id;
  return `<span class="qe">${L.in_bills ? "งวดอยู่ในรายจ่ายหลัก · โปะ" : "งวดละ"} <input type="text" inputmode="decimal" class="num" data-qe="${esc(L.id)}" value="${v === null || v === undefined || v === "" ? "" : esc(String(+v))}" placeholder="0" aria-label="${L.in_bills ? "โปะค่างวดต่อเดือน" : "ค่างวดต่อเดือน"}">${L.in_bills ? "/เดือน" : ""}</span>
    <span class="qe-act${dirty ? "" : " hidden"}" data-qe-act="${esc(L.id)}"><button type="button" class="btn btn-primary btn-sm" data-qe-save="${esc(L.id)}">บันทึก</button><button type="button" class="btn btn-ghost btn-sm" data-qe-undo="${esc(L.id)}">คืนค่า</button></span>`;
}
function debtPoHtml(L) {
  if (!debtOpen(L)) return "";
  const po = debtPayoff(L), po0 = po && debtExtra(L) && +L.installment ? debtPayoff(L, false) : null;
  let h = po ? `<div class="sub" style="margin-top:2px">${po.done ? "✅ จ่ายครบแล้ว" : po.never ? "⚠️ ค่างวดน้อยกว่าดอกเบี้ย ยอดจะไม่ลด" : `คาดว่าหมด ${esc(monthLabel(po.end))} (อีก ${po.n} งวด${po.interest ? ` · ดอกเบี้ยรวมราว ${bahtR(po.interest)}` : ""})${L.in_bills && !+L.installment ? " · คิดจากยอดจ่ายเฉลี่ย 3 เดือน" : ""}`}${po0 && !po0.done && !po0.never && po.n && po0.n > po.n ? ` · <b style="color:var(--income)">โปะแล้วหมดเร็วขึ้น ${po0.n - po.n} งวด${po0.interest > po.interest ? ` ประหยัดดอกราว ${bahtR(po0.interest - po.interest)}` : ""}</b>` : ""}</div>` : "";
  // เดือนนี้เงินเดือนพอไหม (ของเจ้าของหนี้ หรือทั้งบ้านถ้าเป็นหนี้ของบ้าน)
  const SM = debtSelM(), isCur = +SM === +monthStart(today0()), D = debtDsr(SM), r = L.member_id ? D.rows.find(x => x.m.id === L.member_id) : D;
  if (r && !(L.member_id ? (r.net + r.other <= 0) : D.noInc)) {
    const aft = round2(r.left - r.inst - r.extra), who = L.member_id ? `เงินเดือน${esc(r.m.display_name)}` : "เงินเดือนทั้งบ้าน";
    h += `<div class="sub" style="margin-top:2px">${isCur ? "เดือนนี้" : esc(monthLabel(SM))} ${who} หลังรายจ่ายหลัก${r.inst ? " + ค่างวด" : ""}${r.extra ? " + โปะ" : ""}: <b style="color:${aft >= 0 ? "var(--income)" : "var(--expense)"}">${aft >= 0 ? `✅ ยังเหลือ ${bahtR(aft)}` : `❌ ขาด ${bahtR(-aft)}`}</b></div>`;
  }
  return h;
}
function debtCard(L, c) {
  const k = debtKind(L.kind), B = debtBal(L), mv = lmovesOf(L.id), base = +L.start_balance + mv.filter(m => m.kind !== "pay" && +m.amount > 0).reduce((a, m) => a + +m.amount, 0);
  const paid = debtPaid(L), pct = base > 0 ? Math.max(0, Math.min(100, paid / base * 100)) : 0, due = debtOpen(L) ? debtNextDue(L) : null, edit = canEditDebt(L);
  const lab = { pay: "จ่าย", charge: "ก่อหนี้เพิ่ม", interest: "ดอกเบี้ย/ค่าธรรมเนียม", adjust: "ปรับยอด" };
  const run = state.dbOpen === L.id ? debtRunning(L) : null;
  const hist = state.dbOpen === L.id ? `<div class="dmv" style="margin-top:10px;border-top:1px solid var(--line);padding-top:6px">${mv.length ? mv.slice().sort((a, b) => String(b.move_date).slice(0, 10).localeCompare(String(a.move_date).slice(0, 10)) || String(b.created_at || "").localeCompare(String(a.created_at || ""))).slice(0, 30).map(m => debtMoveRow(m, L, run, edit, false)).join("")
    : `<div class="muted" style="padding:6px 0">ยังไม่มีรายการ · ยอดเริ่มต้น ${baht(L.start_balance)} (${esc(dayLabel(String(L.start_date).slice(0, 10)))})</div>`}</div>` : "";
  return `<div class="acct" style="border-left:4px solid ${c}"><div class="acct-h" role="button" tabindex="0" data-db-open="${esc(L.id)}" style="cursor:pointer">
      <div class="goal-e" aria-hidden="true">${k[1]}</div><div style="flex:1;min-width:0"><b>${esc(L.name)}${L.private ? ' <span class="lent-tag" style="background:var(--surface-2);color:var(--muted)">🔒 เห็นคนเดียว</span>' : ""}${!debtOpen(L) ? ' <span class="lent-tag" style="background:var(--surface-2);color:var(--muted)">ปิดแล้ว</span>' : ""}</b>
      <small>${esc(k[2])}${L.lender ? " · " + esc(L.lender) : ""} · ${esc(debtOwnerName(L))}</small></div>
      <div class="acct-bal"><b class="num" style="color:${B > 0.004 ? "var(--expense)" : "var(--income)"}">${bahtR(Math.max(0, B))}</b><small class="muted" style="display:block;font-size:11.5px">คงเหลือ</small></div></div>
    <div class="track" style="margin:8px 0 4px"><i style="width:${pct.toFixed(1)}%;background:var(--income)"></i></div>
    <div class="sub num" style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span>จ่ายแล้ว ${bahtR(paid)} (${Math.round(pct)}%)</span>
      <span>${debtOpen(L) && edit ? debtQeHtml(L) : L.in_bills ? `งวดอยู่ในรายจ่ายหลัก${+L.extra_pay ? ` · โปะ ${bahtR(L.extra_pay)}/เดือน` : ""}` : +L.installment ? `งวดละ ${bahtR(L.installment)}` : ""}${due ? ` · ครบกำหนด${due.days === 0 ? "วันนี้" : `อีก ${due.days} วัน`}` : ""}</span></div>
    <div id="dbPo-${esc(L.id)}">${debtPoHtml(L)}</div>
    ${edit ? `<div class="goal-actions">${debtOpen(L) ? `<button class="btn btn-primary btn-sm" type="button" data-db-pay="${esc(L.id)}">💸 จ่ายหนี้</button><button class="btn btn-ghost btn-sm" type="button" data-db-more="${esc(L.id)}">➕ ก่อหนี้ / ดอกเบี้ย / ปรับยอด</button>` : ""}<button class="btn btn-ghost btn-sm" type="button" data-db-edit="${esc(L.id)}">แก้ไข</button></div>` : ""}
    ${hist}</div>`;
}
document.querySelectorAll("[data-db-filter]").forEach(b => b.onclick = () => { state.dbFilter = b.dataset.dbFilter; renderDebtTab(); });
$("dbDsr").addEventListener("click", (e) => {
  const mb = e.target.closest("[data-dsr-m]");
  if (mb) { state.anchor = parseYmd(mb.dataset.dsrM); if (state.tab === "list" && state.ioPeriod !== "month") state.ioPeriod = "month"; renderAll(); }   // แตะแท่ง = เปลี่ยนเดือนด้านบนด้วย
});
$("dbAdd").onclick = () => openDebtEdit(null);
$("dbList").addEventListener("input", (e) => {
  const inp = e.target.closest("[data-qe]"); if (!inp) return;
  const id = inp.dataset.qe, L0 = (state.data.liabs || []).find(x => x.id === id); if (!L0) return;
  const f = qeField(L0), raw = inp.value.replace(/[^\d.]/g, ""), v = raw === "" ? null : round2(raw), orig = L0[f] === null || L0[f] === undefined ? null : round2(L0[f]);
  state.qe = v === orig ? null : { id, f, v };
  const L = liabs().find(x => x.id === id);
  renderDebtTab(true);   // อัปเดตการ์ดภาระหนี้/ตัวเลขบน โดยไม่วาดช่องที่กำลังพิมพ์ใหม่
  const po = $("dbPo-" + id); if (po) po.innerHTML = debtPoHtml(L);
  document.querySelector(`[data-qe-act="${CSS.escape(id)}"]`)?.classList.toggle("hidden", !state.qe);
});
async function qeSave(id) {
  const q = state.qe; if (!q || q.id !== id) return;
  try { await api.debtSave("sb_liabilities", { id, [q.f]: q.v }); state.qe = null; toast("บันทึกแล้ว"); await reload(); }
  catch (err) { toast(friendlyError(err)); }
}
$("dbList").addEventListener("keydown", (e) => { const inp = e.target.closest("[data-qe]"); if (inp && e.key === "Enter") { e.preventDefault(); inp.blur(); qeSave(inp.dataset.qe); } });
$("dbLegacy").addEventListener("click", async (e) => {
  if (!e.target.closest("#dbLegacyBtn")) return;
  const legacy = (state.data.lmoves || []).filter(m => (m.tx_id && (state.data.txs || []).some(t => t.id === m.tx_id)) || m.account_move_id)
    .filter(m => { const L = (state.data.liabs || []).find(x => x.id === m.liability_id); return L && canEditDebt(L); });
  const tot = legacy.reduce((a, m) => a + +m.amount, 0);
  if (!legacy.length || !confirm(`เอารายจ่าย "${DEBT_CAT}" ${legacy.length} รายการ (รวม ${baht(tot)}) ออกจากหน้ารับ–จ่าย?\nยอดหนี้และประวัติจ่ายในหน้าหนี้สินยังอยู่เหมือนเดิม`)) return;
  try {
    for (const m of legacy) { await undoDebtMoveLinks(m); await api.debtSave("sb_liability_moves", { id: m.id, tx_id: null, account_move_id: null }); }
    toast("เอาออกจากรับ–จ่ายแล้ว"); await reload();
  } catch (err) { toast(friendlyError(err)); }
});
$("dbMoves").addEventListener("click", (e) => {
  const sl = e.target.closest("[data-dm-slip]"); if (sl) { e.preventDefault(); const mv = (state.data.lmoves || []).find(x => x.id === sl.dataset.dmSlip); if (mv) openSlipPath(mv.slip_path, "สลิปจ่ายหนี้"); return; }
  const d = e.target.closest("[data-dm-del]"); if (d) delDebtMove(d.dataset.dmDel);
});
$("dbList").addEventListener("click", (e) => {
  const o = e.target.closest("[data-db-open]"); if (o && !e.target.closest("button")) { state.dbOpen = state.dbOpen === o.dataset.dbOpen ? null : o.dataset.dbOpen; renderDebtTab(); return; }
  const qs = e.target.closest("[data-qe-save]"); if (qs) return qeSave(qs.dataset.qeSave);
  const qu = e.target.closest("[data-qe-undo]"); if (qu) { state.qe = null; return renderDebtTab(); }
  if (e.target.closest("[data-qe]")) return;
  const p = e.target.closest("[data-db-pay]"); if (p) return openDebtMove(p.dataset.dbPay, "pay");
  const m = e.target.closest("[data-db-more]"); if (m) return openDebtMove(m.dataset.dbMore, "charge");
  const ed = e.target.closest("[data-db-edit]"); if (ed) return openDebtEdit(ed.dataset.dbEdit);
  const sl = e.target.closest("[data-dm-slip]"); if (sl) { e.preventDefault(); const mv = (state.data.lmoves || []).find(x => x.id === sl.dataset.dmSlip); if (mv) openSlipPath(mv.slip_path, "สลิปจ่ายหนี้"); return; }
  const d = e.target.closest("[data-dm-del]"); if (d) delDebtMove(d.dataset.dmDel);
});
$("dbList").addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-db-open]")) { e.preventDefault(); e.target.click(); } });

// ---------- เพิ่ม/แก้บัญชีหนี้ ----------
let dbeEdit = null, dbeKind = "card";
const swOn = (id) => $(id).getAttribute("aria-checked") === "true";
["dbePriv", "dbeNoExp", "dbeClosed"].forEach(id => $(id).onclick = () => $(id).setAttribute("aria-checked", String(!swOn(id))));
let dbeVals = { inst: "", extra: "" };
function paintDbeInst() {
  const on = swOn("dbeInBills");
  $("dbeInstLbl").textContent = on ? "โปะค่างวด/เดือน" : "ค่างวด/เดือน";
  $("dbeInst").placeholder = on ? "ยอดที่อยากจ่ายเกิน · ไม่ใส่ก็ได้" : "ไม่ใส่ก็ได้";
  $("dbeInBillsHint").textContent = on ? "การ์ดภาระหนี้จะไม่นับค่างวดซ้ำ และบอกว่าแต่ละเดือนโปะเพิ่มได้ไหม" : "เปิดถ้าค่างวดนี้ใส่ไว้ในรายจ่ายหลักประจำแล้ว";
}
$("dbeInBills").onclick = () => {
  const was = swOn("dbeInBills");
  if (was) dbeVals.extra = $("dbeInst").value; else dbeVals.inst = $("dbeInst").value;
  $("dbeInBills").setAttribute("aria-checked", String(!was));
  $("dbeInst").value = was ? dbeVals.inst : dbeVals.extra; paintDbeInst();
};
function paintDbe() {
  paintDbeInst();
  $("dbeKinds").innerHTML = DEBT_KINDS.map(k => `<button type="button" class="chip" data-dbe-kind="${k[0]}" aria-pressed="${k[0] === dbeKind}">${k[1]} ${esc(k[2])}</button>`).join("");
  $("dbeNoExpRow").classList.add("hidden");   // หน้าหนี้สินไม่ลงรายจ่ายแล้ว สวิตช์นี้ไม่จำเป็น
  $("dbePrivRow").classList.toggle("hidden", !$("dbeOwner").value);
}
$("dbeKinds").addEventListener("click", (e) => { const b = e.target.closest("[data-dbe-kind]"); if (b) { dbeKind = b.dataset.dbeKind; paintDbe(); } });
$("dbeOwner").addEventListener("change", paintDbe);
function openDebtEdit(id) {
  if (state.qe) { state.qe = null; renderDebtTab(); }
  const L = id ? liabs().find(x => x.id === id) : null; dbeEdit = L; dbeKind = L?.kind || "card";
  $("dbeTitle").textContent = L ? "แก้ไขบัญชีหนี้" : "เพิ่มบัญชีหนี้";
  $("dbeName").value = L?.name || ""; $("dbeLender").value = L?.lender || "";
  const mems = adults().filter(m => canEditMember(m.id) || m.id === state.me.id);
  $("dbeOwner").innerHTML = mems.map(m => `<option value="${esc(m.id)}">${esc(m.display_name)}</option>`).join("") + `<option value="">🏠 ของบ้าน (ทุกคนรับผิดชอบร่วมกัน)</option>`;
  $("dbeOwner").value = L ? (L.member_id || "") : state.me.id;
  $("dbeStart").value = L ? L.start_balance : ""; $("dbeStartDate").value = L ? String(L.start_date).slice(0, 10) : ymd(today0());
  $("dbeStartLbl").textContent = L ? "ยอดค้างตอนเริ่มบันทึก" : "ยอดค้างตอนนี้";
  dbeVals = { inst: L?.installment ?? "", extra: L?.extra_pay ?? "" }; $("dbeInBills").setAttribute("aria-checked", String(!!L?.in_bills));
  $("dbeInst").value = L?.in_bills ? dbeVals.extra : dbeVals.inst; $("dbeDue").value = L?.due_day ?? ""; $("dbeRate").value = L?.rate ?? ""; $("dbeEnd").value = L?.end_date ? String(L.end_date).slice(0, 10) : "";
  $("dbePriv").setAttribute("aria-checked", String(!!L?.private)); $("dbeNoExp").setAttribute("aria-checked", String(!!L?.no_expense));
  $("dbeClosed").setAttribute("aria-checked", String(!!L?.closed_at)); $("dbeClosedRow").classList.toggle("hidden", !L);
  $("dbeNote").value = L?.note || ""; $("dbeDel").classList.toggle("hidden", !L); $("dbeErr").textContent = "";
  paintDbe(); openSheet("sheetDebt"); if (!L) setTimeout(() => $("dbeName").focus(), 60);
}
const numOrNull = (v) => String(v).trim() === "" ? null : round2(v);
$("formDebt").onsubmit = async (e) => {
  e.preventDefault();
  const name = $("dbeName").value.trim(); if (!name) { $("dbeErr").textContent = "ใส่ชื่อบัญชีหนี้"; $("dbeName").focus(); return; }
  const sb0 = numOrNull($("dbeStart").value); if (sb0 === null || sb0 < 0) { $("dbeErr").textContent = "ใส่ยอดค้าง (0 ขึ้นไป)"; $("dbeStart").focus(); return; }
  const due = $("dbeDue").value ? Math.max(1, Math.min(31, parseInt($("dbeDue").value, 10))) : null, owner = $("dbeOwner").value || null, L = dbeEdit;
  const row = { name: name.slice(0, 80), kind: dbeKind, lender: $("dbeLender").value.trim().slice(0, 80) || null, member_id: owner,
    start_balance: sb0, start_date: $("dbeStartDate").value || ymd(today0()), due_day: due,
    in_bills: swOn("dbeInBills"), installment: swOn("dbeInBills") ? numOrNull(dbeVals.inst) : numOrNull($("dbeInst").value),
    extra_pay: swOn("dbeInBills") ? numOrNull($("dbeInst").value) : numOrNull(dbeVals.extra),
    rate: numOrNull($("dbeRate").value), end_date: $("dbeEnd").value || null, private: !!owner && swOn("dbePriv"),
    no_expense: dbeKind === "card" && swOn("dbeNoExp"), note: $("dbeNote").value.trim().slice(0, 300) || null,
    closed_at: L ? (swOn("dbeClosed") ? (L.closed_at || ymd(today0())) : null) : null };
  if (L) row.id = L.id; else row.family_id = state.family.id;
  const btn = $("dbeSave"); btn.disabled = true;
  try { await api.debtSave("sb_liabilities", row); closeSheet("sheetDebt"); toast(L ? "บันทึกแล้ว" : "เพิ่มบัญชีหนี้แล้ว"); await reload(); }
  catch (err) { $("dbeErr").textContent = friendlyError(err); } finally { btn.disabled = false; }
};
$("dbeDel").onclick = async () => {
  const L = dbeEdit; if (!L) return;
  const mv = lmovesOf(L.id), linked = mv.filter(m => m.tx_id).length;
  if (!confirm(`ลบบัญชีหนี้ "${L.name}" พร้อมประวัติ ${mv.length} รายการ?${linked ? `\nรายจ่าย "ผ่อนชำระหนี้" ที่ลงไว้ ${linked} รายการจะถูกลบด้วย` : ""}\nกู้คืนไม่ได้`)) return;
  try {
    for (const m of mv) await undoDebtMoveLinks(m);
    await api.debtDelete("sb_liabilities", L.id);
    closeSheet("sheetDebt"); toast("ลบแล้ว"); await reload();
  } catch (err) { $("dbeErr").textContent = friendlyError(err); }
};

// ---------- จ่าย / ก่อหนี้เพิ่ม / ดอกเบี้ย / ปรับยอด ----------
const DMSLIP = makeSlipPicker("dm");
let dmL = null, dmKind = "pay", dmMode = "regular";
function dmAdjHint() {
  const L = dmL, prev = debtRunning(L).lastStmt, v = $("dmAmount").value;
  const base = `ใส่ยอดค้างตาม statement (ส่วนที่ลดลงนับเป็นยอดจ่าย ดอกเบี้ยรวมอยู่แล้ว) · รอบก่อน ${baht(prev)} · ตอนนี้ในแอป ${baht(debtBal(L))}`;
  if (v === "" || !(+v >= 0)) return base;
  const d = round2(prev - +v);
  return `${base} → ${d >= 0 ? `ลดจากรอบก่อน ${baht(d)}` : `เพิ่มจากรอบก่อน ${baht(-d)}`}`;
}
$("dmAmount").addEventListener("input", () => { if (dmKind === "adjust" && dmL) $("dmHint").textContent = dmAdjHint(); });
function paintDm() {
  const L = dmL, B = debtBal(L), reg = dmKind === "pay" && L.in_bills && dmMode === "regular";
  $("dmPayMode").classList.toggle("hidden", !(dmKind === "pay" && L.in_bills));
  document.querySelectorAll("[data-dm-mode]").forEach(b => b.setAttribute("aria-pressed", b.dataset.dmMode === dmMode));
  document.querySelectorAll("[data-dm-kind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.dmKind === dmKind));
  $("dmHead").textContent = `${{ pay: "จ่ายหนี้", charge: "ก่อหนี้เพิ่ม", interest: "ดอกเบี้ย / ค่าธรรมเนียม", adjust: "ปรับยอดตาม statement" }[dmKind]} · ${L.name}`;
  $("dmFromField").classList.add("hidden");   // หน้าหนี้สินเป็นการจำลอง ไม่ย้ายเงินจากบัญชีเงินเก็บ
  $("dmSlipBox").classList.toggle("hidden", dmKind !== "pay");
  $("dmAmount").placeholder = dmKind === "adjust" ? "ยอดค้างตาม statement" : "0";
  $("dmHint").textContent = dmKind === "pay" ? `ยอดค้าง ${baht(B)} · ลดยอดหนี้อย่างเดียว (หน้านี้แยกจากรับ–จ่าย ไม่ลงรายจ่าย)`
    : dmKind === "adjust" ? dmAdjHint() : `ยอดค้างตอนนี้ ${baht(B)} · ไม่ลงรายจ่าย (เพิ่มยอดหนี้อย่างเดียว)`;
  const pre = dmKind !== "pay" ? 0 : L.in_bills ? (dmMode === "regular" ? debtRegular(L) : +L.extra_pay || 0) : +L.installment || 0;
  if (dmKind === "pay" && !$("dmAmount").value && pre) $("dmAmount").value = Math.min(pre, Math.max(0, B)) || "";
}
document.querySelectorAll("[data-dm-kind]").forEach(b => b.onclick = () => { dmKind = b.dataset.dmKind; $("dmAmount").value = ""; paintDm(); });
document.querySelectorAll("[data-dm-mode]").forEach(b => b.onclick = () => { dmMode = b.dataset.dmMode; $("dmAmount").value = ""; paintDm(); });
function openDebtMove(id, kind) {
  dmL = liabs().find(x => x.id === id); if (!dmL) return; dmKind = kind;
  { const M = monthStart(today0()); dmMode = lmovesOf(dmL.id).some(m => m.in_bills && String(m.move_date).slice(0, 10) >= ymd(M) && String(m.move_date).slice(0, 10) <= mEnd(M)) ? "extra" : "regular"; }
  $("dmAmount").value = ""; $("dmDate").value = ymd(today0()); $("dmNote").value = ""; $("dmErr").textContent = "";
  $("dmFrom").innerHTML = acctList().map(a => `<option value="${esc(a.id)}">${esc(a.emoji || "💼")} ${esc(a.main ? "เงินสด / บัญชีรายรับรายจ่าย" : a.name)} · ${esc(baht(acctBalance(a.id)))}</option>`).join("");
  DMSLIP.reset(null); paintDm(); openSheet("sheetDebtMove"); setTimeout(() => $("dmAmount").focus(), 60);
}
const debtTxNote = (L) => L.private ? DEBT_CAT : `ผ่อน ${L.name}`;
$("formDebtMove").onsubmit = async (e) => {
  e.preventDefault();
  const L = dmL, v = round2($("dmAmount").value), date = $("dmDate").value || ymd(today0()), note = $("dmNote").value.trim().slice(0, 200) || null;
  let amount = v;
  if (dmKind === "adjust") { if (!($("dmAmount").value !== "" && v >= 0)) { $("dmErr").textContent = "ใส่ยอดค้างตาม statement"; return; }
    amount = round2(v - debtBal(L)); if (Math.abs(amount) < 0.005) { $("dmErr").textContent = "ยอดตรงกันอยู่แล้ว"; return; } }
  else if (!(v > 0)) { $("dmErr").textContent = "ใส่จำนวนเงินมากกว่า 0"; return; }
  const btn = $("dmSave"); btn.disabled = true;
  try {
    const row = { family_id: state.family.id, liability_id: L.id, kind: dmKind, amount, move_date: date, note };
    // หน้าหนี้สินแยกขาดจากรับ–จ่าย: จ่ายหนี้ = ลดยอดหนี้อย่างเดียว ไม่ลงรายจ่าย ไม่ย้ายเงินบัญชีไหน
    const reg = dmKind === "pay" && L.in_bills && dmMode === "regular";
    if (reg) row.in_bills = true;
    if (dmKind === "pay") { const sl = await DMSLIP.commit(`${state.family.id}/${state.me.id}/debt-${Date.now()}.jpg`); if (sl.path) row.slip_path = sl.path; }
    await api.debtSave("sb_liability_moves", row);
    closeSheet("sheetDebtMove");
    toast(dmKind === "pay" ? (reg ? "บันทึกงวดแล้ว" : L.in_bills ? "บันทึกโปะแล้ว" : "บันทึกการจ่ายแล้ว") : "บันทึกแล้ว");
    await reload();
  } catch (err) { $("dmErr").textContent = friendlyError(err); } finally { btn.disabled = false; }
};
// ลบรายการจ่าย: ลบรายจ่ายที่ลงไว้ และการถอนจากเงินเก็บที่คู่กันด้วย
async function undoDebtMoveLinks(m) {
  if (m.tx_id && (state.data.txs || []).some(t => t.id === m.tx_id)) await api.deleteTx(m.tx_id);
  if (m.account_move_id) {
    const w = (state.data.moves || []).find(x => x.id === m.account_move_id);
    if (w) { const pair = (state.data.moves || []).find(x => x.id !== w.id && !x.account_id && x.kind === "deposit" && x.note === w.note && String(x.move_date) === String(w.move_date) && +x.amount === +w.amount);
      await api.deleteMove(w.id); if (pair) await api.deleteMove(pair.id); }
  }
}
async function delDebtMove(id) {
  const m = (state.data.lmoves || []).find(x => x.id === id); if (!m) return;
  if (!confirm(`ลบรายการนี้ (${baht(Math.abs(m.amount))})?${m.tx_id && (state.data.txs || []).some(t => t.id === m.tx_id) ? `\nรายจ่าย "${DEBT_CAT}" ที่เคยลงไว้จะถูกลบด้วย` : ""}`)) return;
  try { await undoDebtMoveLinks(m); await api.debtDelete("sb_liability_moves", id); toast("ลบแล้ว"); await reload(); }
  catch (err) { toast(friendlyError(err)); }
}
// ลบรายจ่าย "ผ่อนชำระหนี้" จากหน้ารับ–จ่าย: ปลดลิงก์ในประวัติหนี้ด้วย (ยอดหนี้ยังลดอยู่ ต้องลบจากหน้าหนี้สินถ้าจะยกเลิกการจ่าย)

// ---------- ภาพรวม: หนี้สิน vs เงินเก็บ (ดูทั้งหมดเสมอ) ----------
function nwItems() {
  const saves = acctList().map(a => ({ key: "a:" + a.id, kind: "save", name: `${a.emoji || "💼"} ${a.main ? "บัญชีรายรับรายจ่าย" : a.name}`, main: !!a.main,
      bal: (at) => acctBalanceAt(a.id, at) }))
    .concat((state.data.paccts || []).filter(a => a.member_id === state.me.id || a.shared).map(a => ({ key: "p:" + a.id, kind: "save", name: `${a.emoji || "🔒"} ${a.name}${a.member_id !== state.me.id ? ` (ของ${memberName(a.member_id)})` : " (ส่วนตัว)"}`,
      personal: true, mine: a.member_id === state.me.id, bal: (at) => round2((state.data.pmoves || []).filter(m => m.account_id === a.id && String(m.move_date).slice(0, 10) <= at).reduce((x, m) => x + (m.kind === "deposit" ? +m.amount : -m.amount), 0)) })));
  const debts = liabs().map(L => ({ key: "d:" + L.id, kind: "debt", name: `${debtKind(L.kind)[1]} ${L.name}${debtOpen(L) ? "" : " (ปิดแล้ว)"}`, bal: (at) => Math.max(0, debtBal(L, at)) }));
  return { saves, debts };
}
// ค่าเริ่มต้น: บัญชีเงินเก็บของบ้าน (ไม่รวมบัญชีรายรับรายจ่าย) + บัญชีส่วนตัวของฉัน + หนี้ทุกบัญชีที่เห็นได้
const nwDefault = (it) => it.kind === "debt" || (it.kind === "save" && !it.main && (!it.personal || it.mine));
function nwPicked(it) { const p = state.cmpPick; if (!p || !Array.isArray(p.keys)) return nwDefault(it); return p.keys.includes(it.key); }
function acctBalanceAt(id, at) {
  let b = (state.data.moves || []).filter(m => acctKey(m.account_id) === id && String(m.move_date).slice(0, 10) <= at).reduce((a, m) => a + moveSign(m.kind) * +m.amount, 0);
  if (id === MAIN) b += state.data.txs.filter(t => countable(t) && t.tx_date <= at).reduce((a, t) => a + (t.type === "income" ? +t.amount : -t.amount), 0);
  return round2(b);
}
function renderNetWorth() {
  if (!feat("liabilities") || !$("chartNw")) return;
  const { saves, debts } = nwItems(), S = saves.filter(nwPicked), Dd = debts.filter(nwPicked), now = "9999-12-31";
  const sv = S.reduce((a, x) => a + x.bal(now), 0), db = Dd.reduce((a, x) => a + x.bal(now), 0), net = sv - db;
  $("nwKpi").innerHTML = `<div><span>เงินเก็บ (${S.length} บัญชี)</span><b class="num" style="color:var(--income)">${bahtR(sv)}</b></div>
    <div><span>หนี้สิน (${Dd.length} บัญชี)</span><b class="num" style="color:var(--expense)">${bahtR(db)}</b></div>
    <div><span>สุทธิ (เงินเก็บ − หนี้)</span><b class="num" style="color:${net >= 0 ? "var(--income)" : "var(--expense)"}">${net < 0 ? "−" : ""}${bahtR(Math.abs(net))}</b></div>`;
  const D = debtDsr();
  $("nwDsr").innerHTML = `${sv > 0 && db > 0 ? `${sv >= db ? `✅ เงินเก็บพอปิดหนี้ได้ทั้งหมด (เหลือ ${bahtR(sv - db)})` : `เงินเก็บปิดหนี้ได้ ${Math.round(sv / db * 100)}%`} · ` : db > 0 ? "ยังไม่มีเงินเก็บที่เลือกไว้ · " : ""}ค่างวดกินเงินที่เหลือหลังรายจ่ายหลัก <b style="color:${dsrColor(D.pct)}">${dsrPct(D.pct)}</b> ${D.pct !== null && D.pct > 40 ? "⚠️ " + dsrWord(D.pct) : ""}`;
  const T = monthStart(today0()), M = []; for (let k = 11; k >= 0; k--) M.push(addMonths(T, -k));
  const ends = M.map((x, i) => i === M.length - 1 ? ymd(today0()) : mEnd(x));
  const sS = ends.map(e => round2(S.reduce((a, x) => a + x.bal(e), 0))), sD = ends.map(e => round2(Dd.reduce((a, x) => a + x.bal(e), 0)));
  lineChart($("chartNw"), $("tipNw"), { labels: M.map(x => monthShort(x)), initialTip: M.length - 1,
    series: [{ name: "เงินเก็บ", color: "var(--income)", values: sS }, { name: "หนี้สิน", color: "var(--expense)", values: sD }],
    tip: (i) => `<b>${esc(monthLabel(M[i]))}</b><span>เงินเก็บ <b class="num">${bahtR(sS[i])}</b></span><span>หนี้สิน <b class="num">${bahtR(sD[i])}</b></span><span style="color:${sS[i] - sD[i] >= 0 ? "var(--income)" : "var(--expense)"}">สุทธิ ${sS[i] - sD[i] < 0 ? "−" : ""}${bahtR(Math.abs(sS[i] - sD[i]))}</span>` });
}
$("nwPickBtn").onclick = () => {
  const { saves, debts } = nwItems();
  const row = (it) => `<label class="switch-row" style="cursor:pointer"><div><b>${esc(it.name)}</b><small class="num">${it.kind === "save" ? signed(round2(it.bal("9999-12-31"))) : bahtR(it.bal("9999-12-31"))}</small></div><input type="checkbox" data-nwp="${esc(it.key)}" ${nwPicked(it) ? "checked" : ""} style="width:22px;height:22px"></label>`;
  $("nwpList").innerHTML = `<div class="ma-h in">เงินเก็บ</div>${saves.map(row).join("") || '<div class="muted">ยังไม่มีบัญชี</div>'}<div class="ma-h out">หนี้สิน</div>${debts.map(row).join("") || '<div class="muted">ยังไม่มีบัญชีหนี้</div>'}`;
  openSheet("sheetNwPick");
};
$("nwpReset").onclick = () => { const { saves, debts } = nwItems(); saves.concat(debts).forEach(it => { const c = document.querySelector(`[data-nwp="${CSS.escape(it.key)}"]`); if (c) c.checked = nwDefault(it); }); };
$("formNwPick").onsubmit = async (e) => {
  e.preventDefault();
  state.cmpPick = { keys: [...document.querySelectorAll("[data-nwp]")].filter(c => c.checked).map(c => c.dataset.nwp) };
  closeSheet("sheetNwPick"); renderAll();
  if (api.savePrefs && state.prefsReady !== false) api.savePrefs({ cmp_pick: state.cmpPick }).catch(err => toast("บันทึกการเลือกในบัญชีไม่ได้: " + friendlyError(err)));
};

/* ---------- ภาพรวม: จัดลำดับหัวข้อ (ตั้งค่า > หน้าตาและธีม) · เก็บแยกแต่ละเครื่อง ---------- */
const OV_LABELS = { carry: "เทียบกับช่วงก่อน (เดือน/ปี/12 เดือน)", cmp: "รายรับ–รายจ่าย แต่ละเดือน", grow: "เงินเหลือ โตขึ้นหรือลดลง",
  billpay: "จ่ายประจำ · มากไปน้อย", kids: "🎒 เงินไปโรงเรียนของน้อง", who: "ใครใช้จ่ายเท่าไหร่", debts: "เงินเก็บ · กู้ยืม · ออกให้ก่อน",
  ot: "OT แต่ละคน", memberall: "รายรับ–รายจ่ายรวม แต่ละคน", networth: "💳 หนี้สิน vs เงินเก็บ", memberinc: "รายได้–รายการหักในสลิป", personal: "ใช้ส่วนตัวแต่ละคน", cats: "จ่ายไปกับอะไร", recent: "ล่าสุด" };
const OV_DEFAULT = Object.keys(OV_LABELS);
const ovKey = () => "samudbaan_ovorder_" + (state.user?.id || "x");
// ลำดับที่ตั้งไว้: เก็บในบัญชี (ใช้ได้ทุกเครื่อง) และสำรองไว้ในเครื่อง
async function loadPrefs(pre) {
  if (!api.getPrefs) return;
  try {
    const p = pre !== undefined ? pre : await api.getPrefs();
    state.prefsReady = p !== null;
    if (p && p.cmp_pick && typeof p.cmp_pick === "object") state.cmpPick = p.cmp_pick;
    if (p && Array.isArray(p.ov_order)) {
      state.ovOrder = p.ov_order;
      try { localStorage.setItem(ovKey(), JSON.stringify(p.ov_order)); } catch (x) { /* ไม่เป็นไร */ }
    } else if (p && !p.ov_order) {
      // ยังไม่เคยเก็บในบัญชี: ย้ายลำดับที่เคยตั้งไว้ในเครื่องนี้ขึ้นไปเก็บ
      let local = null; try { local = JSON.parse(localStorage.getItem(ovKey()) || "null"); } catch (x) { local = null; }
      state.ovOrder = Array.isArray(local) ? local : null;
      if (state.ovOrder) api.savePrefs({ ov_order: state.ovOrder }).catch(() => {});
    }
  } catch (e) { console.warn("prefs", e); }
}
let ovSaveT = null;
function saveOvOrder(o) {
  state.ovOrder = o;
  try { if (o) localStorage.setItem(ovKey(), JSON.stringify(o)); else localStorage.removeItem(ovKey()); } catch (x) { /* ไม่เป็นไร */ }
  if (!api.savePrefs || state.prefsReady === false) return;
  clearTimeout(ovSaveT);
  ovSaveT = setTimeout(() => api.savePrefs({ ov_order: o }).catch(err => toast("บันทึกลำดับในบัญชีไม่ได้: " + friendlyError(err))), 500);
}
function ovOrder() {
  let saved = [];
  if (Array.isArray(state.ovOrder)) saved = state.ovOrder;
  else try { saved = JSON.parse(localStorage.getItem(ovKey()) || "[]"); } catch (x) { saved = []; }
  const known = saved.filter(k => OV_LABELS[k]);
  return [...known, ...OV_DEFAULT.filter(k => !known.includes(k))];   // หัวข้อใหม่ที่เพิ่มทีหลังต่อท้าย
}
function applyOvOrder() {
  const secs = [...document.querySelectorAll("#tabOverview section[data-ov]")];
  if (!secs.length) return;
  const parent = secs[0].parentNode, after = secs[secs.length - 1].nextSibling;
  const by = Object.fromEntries(secs.map(s => [s.dataset.ov, s]));
  // วางตามลำดับที่ตั้งไว้ ต่อจากตำแหน่งเดิมของกลุ่ม
  const anchor = document.createComment("ov");
  parent.insertBefore(anchor, secs[0]);
  ovOrder().forEach(k => { if (by[k]) parent.insertBefore(by[k], after); });
  anchor.remove();
  renderOvOrderList();
}
function renderOvOrderList() {
  const box = $("ovOrderList"); if (!box) return;
  const o = ovOrder();
  $("ovOrderHint").textContent = state.prefsReady === false
    ? "ใช้ ▲ ▼ เลือกว่าอะไรขึ้นก่อน · ตอนนี้จำไว้แค่เครื่องนี้ (ให้รัน supabase-sb-prefs.sql เพื่อใช้ได้ทุกเครื่อง)"
    : "ใช้ ▲ ▼ เลือกว่าอะไรขึ้นก่อน · ตั้งครั้งเดียวใช้ได้ทุกเครื่องที่เข้าบัญชีนี้";
  box.innerHTML = o.map((k, i) => `<div class="ov-row"><span class="ov-no num">${i + 1}</span><span class="ov-name">${esc(OV_LABELS[k])}</span>
    <button type="button" class="mv-btn" data-ov-mv="${i}|-1" ${i === 0 ? "disabled" : ""} aria-label="เลื่อน ${esc(OV_LABELS[k])} ขึ้น">▲</button>
    <button type="button" class="mv-btn" data-ov-mv="${i}|1" ${i === o.length - 1 ? "disabled" : ""} aria-label="เลื่อน ${esc(OV_LABELS[k])} ลง">▼</button></div>`).join("");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-ov-mv]"); if (!b || b.disabled) return;
  const [i, d] = b.dataset.ovMv.split("|").map(Number), o = ovOrder(), j = i + d;
  if (j < 0 || j >= o.length) return;
  [o[i], o[j]] = [o[j], o[i]];
  saveOvOrder(o);
  applyOvOrder();
  const nb = document.querySelector(`[data-ov-mv="${j}|${d}"]`) || document.querySelector(`[data-ov-mv="${j}|${-d}"]`);
  nb?.focus({ preventScroll: true });
});
$("btnOvReset").onclick = () => {
  saveOvOrder(null);
  applyOvOrder(); toast("กลับเป็นลำดับเดิมแล้ว");
};

/* =====================================================================
   สลิป: ตัวเลือกแนบสลิป (ใส่หรือไม่ใส่ก็ได้) + รูปย่อในรายการ
   ===================================================================== */
function makeSlipPicker(pre) {
  const box = $(pre + "SlipBox"), thumb = $(pre + "SlipThumb"), add = $(pre + "SlipAdd"), del = $(pre + "SlipDel"), inp = $(pre + "SlipIn");
  const st = { orig: null, file: null, removed: false, obj: null };
  const paint = () => {
    const has = !!st.file || (!!st.orig && !st.removed);
    thumb.classList.toggle("hidden", !has); del.classList.toggle("hidden", !has);
    add.textContent = has ? "เปลี่ยนรูป" : "📎 แนบสลิป";
    const img = thumb.querySelector("img");
    if (st.file) { if (st.obj) URL.revokeObjectURL(st.obj); st.obj = URL.createObjectURL(st.file); img.src = st.obj; }
    else if (has) { img.removeAttribute("src"); img.dataset.slipSrc = st.orig; delete img.dataset.loaded; fillSlipThumbs(); }
  };
  add.onclick = () => inp.click();
  inp.onchange = () => { const f = inp.files[0]; inp.value = ""; if (!f) return;
    if (!/^image\//.test(f.type)) { toast("แนบได้เฉพาะรูปภาพ"); return; }
    st.file = f; paint(); };
  del.onclick = () => { if (st.file) st.file = null; else st.removed = true; paint(); };
  thumb.onclick = () => openSlipPath(st.orig, "สลิป", st.file ? st.obj : undefined);
  return {
    reset(path) { st.orig = path || null; st.file = null; st.removed = false; const img = thumb.querySelector("img"); img.removeAttribute("src"); delete img.dataset.slipSrc; paint(); },
    // อัปโหลดรูปใหม่ (ถ้ามี) แล้วบอกว่าต้องบันทึก path อะไร · old = ไฟล์เดิมที่ควรลบหลังบันทึกสำเร็จ
    async commit(path) {
      if (st.file) { const up = await api.uploadSlip(path, await slipBlob(st.file)); return { changed: true, path: up, uploaded: up, old: st.orig }; }
      if (st.removed && st.orig) return { changed: true, path: null, uploaded: null, old: st.orig };
      return { changed: false, path: st.orig, uploaded: null, old: null };
    }
  };
}
const TXSLIP = makeSlipPicker("tx");

const SLIP_URLS = new Map(); // path -> { url, exp }
const NO_THUMB = new Set();  // รูปย่อที่ไม่มีในระบบ
function slipThumbHTML(path, title) {
  return `<button type="button" class="tx-slip" data-slip-view="${esc(path)}" data-slip-title="${esc(title || "สลิป")}" aria-label="ดู${esc(title || "สลิป")}"><img data-slip-src="${esc(path)}" alt=""></button>`;
}
let slipFillQueued = false;
function fillSlipThumbs() {
  if (slipFillQueued) return; slipFillQueued = true;
  requestAnimationFrame(async () => {
    slipFillQueued = false;
    const imgs = [...document.querySelectorAll("img[data-slip-src]:not([data-loaded])")]; if (!imgs.length) return;
    const now = Date.now(), ok = (p) => SLIP_URLS.get(p)?.exp > now, small = (p) => thumbPathOf(p) || p;
    imgs.forEach(i => i.dataset.loaded = "1");
    const fetchUrls = async (ps) => { if (!ps.length) return;
      try { for (let k = 0; k < ps.length; k += 100) Object.entries(await api.slipUrls(ps.slice(k, k + 100))).forEach(([p, u]) => SLIP_URLS.set(p, { url: u, exp: now + 50 * 60e3 })); }
      catch (e) { console.warn(e); } };
    const full = [...new Set(imgs.map(i => i.dataset.slipSrc))];
    await fetchUrls(full.map(small).filter(p => !ok(p) && !NO_THUMB.has(p)));
    // ไม่มีรูปย่อ (รูปเก่า) → ใช้รูปเต็ม
    full.forEach(p => { const t = small(p); if (t !== p && !ok(t)) NO_THUMB.add(t); });
    await fetchUrls(full.filter(p => NO_THUMB.has(small(p)) && !ok(p)));
    imgs.forEach(i => { const p = i.dataset.slipSrc, t = small(p);
      const u = (!NO_THUMB.has(t) && SLIP_URLS.get(t)?.url) || SLIP_URLS.get(p)?.url;
      if (!u) { i.closest(".tx-slip")?.classList.add("broken"); return; }
      const isThumb = t !== p && u === SLIP_URLS.get(t)?.url;
      i.onerror = isThumb ? () => { i.onerror = null; NO_THUMB.add(t); delete i.dataset.loaded; i.removeAttribute("src"); fillSlipThumbs(); } : null;
      i.src = u; });
  });
}
new MutationObserver((ms) => { if (ms.some(m => m.addedNodes.length)) fillSlipThumbs(); }).observe(document.body, { childList: true, subtree: true });
document.addEventListener("click", (e) => { // กดรูปสลิปในรายการ: เปิดดูรูป ไม่เปิดหน้าแก้ไข
  const b = e.target.closest("[data-slip-view]"); if (!b) return;
  e.stopPropagation(); e.preventDefault();
  openSlipPath(b.dataset.slipView, b.dataset.slipTitle, SLIP_URLS.get(b.dataset.slipView)?.url);
}, true);

/* =====================================================================
   💼 ธุรกิจ: งาน/โปรเจกต์ · งวดเบิกเงิน · ต้นทุน (ไม่นับรวมรายรับรายจ่ายบ้าน)
   ===================================================================== */
const BIZ_TYPES = ["ผู้รับเหมา", "รับจ้าง/ฟรีแลนซ์", "ขายของ", "ขายออนไลน์", "บริการ", "อื่น ๆ"];
const BIZ_ST = { pending: ["ยังไม่เบิก", "var(--muted)"], billed: ["เบิกแล้ว รอเงิน", "#D68A1A"], paid: ["ได้เงินแล้ว", "var(--income)"] };
state.bizFilter = "active";
const bizJobs = () => state.data.bizJobs || [];
const bizItemsOf = (jid) => (state.data.bizItems || []).filter(x => x.job_id === jid);
const bizCanEdit = (j) => !!j && canEditMember(j.member_id);
function bizCalc(j) {
  const it = bizItemsOf(j.id), sum = (f) => it.filter(f).reduce((a, x) => a + +x.amount, 0);
  const got = sum(x => x.kind === "bill" && x.status === "paid"), billed = sum(x => x.kind === "bill" && x.status === "billed"),
    pend = sum(x => x.kind === "bill" && x.status === "pending"), cost = sum(x => x.kind === "cost");
  const planned = got + billed + pend, contract = j.contract != null && j.contract !== "" ? +j.contract : planned;
  const unplanned = Math.max(0, contract - planned);
  return { got, billed, pend, cost, planned, contract, unplanned, owed: Math.max(0, contract - got), profit: got - cost, items: it };
}
const daysAgo = (d) => Math.floor((today0() - parseYmd(String(d).slice(0, 10))) / 864e5);
function renderBiz() {
  const jobs = bizJobs(), f = state.bizFilter;
  if (state.data.missing?.includes("sb_biz_jobs")) {
    ["bzChart", "bzOwed"].forEach(id => $(id).innerHTML = "");
    $("bzJobs").innerHTML = `<div class="empty">ยังใช้ส่วนนี้ไม่ได้<br><small>ให้รันไฟล์ supabase-sb-biz.sql ใน Supabase ก่อน</small></div>`;
    return;
  }
  document.querySelectorAll("[data-bz-filter]").forEach(b => b.setAttribute("aria-pressed", b.dataset.bzFilter === f));
  const shown = jobs.filter(j => f === "all" || j.status === f).map(j => ({ j, c: bizCalc(j) }))
    .sort((a, b) => (a.j.status === b.j.status ? 0 : a.j.status === "active" ? -1 : 1) || b.c.owed - a.c.owed);
  const T = shown.reduce((a, { c }) => ({ contract: a.contract + c.contract, got: a.got + c.got, cost: a.cost + c.cost, owed: a.owed + c.owed, billed: a.billed + c.billed }), { contract: 0, got: 0, cost: 0, owed: 0, billed: 0 });
  $("bzOut").textContent = baht(T.owed);
  $("bzPill").textContent = `${shown.length} งาน`;
  $("bzBilled").textContent = T.billed ? `เบิกแล้วรอเงินอยู่ ${baht(T.billed)}` : "";
  $("bzContract").textContent = bahtR(T.contract); $("bzGot").textContent = bahtR(T.got);
  $("bzCost").textContent = bahtR(T.cost);
  $("bzProfit").textContent = signed(Math.round(T.got - T.cost)); $("bzProfit").style.color = T.got - T.cost < 0 ? "#FFB4A8" : "";
  $("bzAdd").classList.toggle("hidden", !adults().some(m => canEditMember(m.id)));
  // กราฟแต่ละงาน
  const max = Math.max(1, ...shown.map(({ c }) => Math.max(c.contract, c.planned, c.cost)));
  const pct = (v) => (v / max * 100).toFixed(2) + "%";
  $("bzChart").innerHTML = shown.length ? shown.map(({ j, c }) => `<button type="button" class="bz-bar" data-bz-job="${esc(j.id)}">
      <div class="bz-bar-h"><b>${esc(j.name)}${j.status === "done" ? ` <small class="muted">· ปิดงาน</small>` : ""}</b><span class="num">${bahtR(c.got)} / ${bahtR(c.contract)}</span></div>
      <div class="track bz-track"><i style="width:${pct(c.got)};background:var(--income)"></i><i style="width:${pct(c.billed)};background:#E9A23B"></i><i style="width:${pct(c.pend + c.unplanned)};background:var(--line)"></i></div>
      <div class="track bz-track bz-cost"><i style="width:${pct(c.cost)};background:var(--expense)"></i></div>
      <small class="muted">ได้แล้ว ${Math.round(c.got / (c.contract || 1) * 100)}% · ค้างรับ <b class="num">${bahtR(c.owed)}</b> · จ่ายไป <span class="num">${bahtR(c.cost)}</span> · กำไรตอนนี้ <b class="num" style="color:${c.profit < 0 ? "var(--expense)" : "var(--income)"}">${signed(Math.round(c.profit))}</b></small>
    </button>`).join("") : `<div class="empty">ยังไม่มีงาน${f === "done" ? "ที่ปิดแล้ว" : ""}</div>`;
  // เงินค้างอยู่ที่ไหน
  const owed = [];
  shown.forEach(({ j, c }) => {
    c.items.filter(x => x.kind === "bill" && x.status !== "paid").forEach(x => owed.push({ j, x, w: x.status === "billed" ? 0 : 1 }));
    if (c.unplanned > 0.004) owed.push({ j, x: null, amt: c.unplanned, w: 2 });
  });
  owed.sort((a, b) => a.w - b.w || String(a.x?.item_date || "").localeCompare(String(b.x?.item_date || "")));
  $("bzOwedSum").textContent = owed.length ? `${owed.length} รายการ` : "";
  $("bzOwed").innerHTML = owed.length ? owed.map(({ j, x, amt }) => {
    if (!x) return `<div class="row tap" data-bz-job="${esc(j.id)}" role="button" tabindex="0"><div class="cat-ic" style="background:var(--surface-2)" aria-hidden="true">📋</div>
      <div class="what"><b>${esc(j.name)}</b><span>ยังไม่ได้แบ่งงวด (มูลค่างานที่เหลือ)</span></div><div class="amt num">${baht(amt)}</div><span></span></div>`;
    const age = daysAgo(x.item_date), [stTxt, stCol] = BIZ_ST[x.status];
    const ageTxt = x.status === "billed" ? (age > 0 ? ` · เบิกไป ${age} วันแล้ว` : " · เบิกวันนี้") : (age < 0 ? ` · กำหนด ${dayLabel(x.item_date)}` : "");
    return `<div class="row tap" data-bz-item="${esc(x.id)}" role="button" tabindex="0">
      ${bizCanEdit(j) ? `<button type="button" class="due-tick" data-bz-tick="${esc(x.id)}" aria-pressed="false" aria-label="ติ๊กว่าได้เงินแล้ว: ${esc(x.title)}"></button>` : `<div class="cat-ic" aria-hidden="true">💰</div>`}
      <div class="what"><b>${esc(x.title)} · ${esc(j.name)}</b><span><span style="color:${stCol};font-weight:600">${stTxt}</span>${ageTxt}${x.status === "billed" && age > 30 ? ` <span class="tag no">ค้างนาน</span>` : ""}</span></div>
      <div class="amt num">${x.slip_path ? slipThumbHTML(x.slip_path, `สลิป · ${x.title}`) : ""}${baht(x.amount)}</div><span></span></div>`;
  }).join("") : `<div class="empty">ไม่มีเงินค้างรับ 🎉</div>`;
  // รายชื่องาน
  $("bzJobs").innerHTML = shown.length ? shown.map(({ j, c }) => `<div class="row tap" data-bz-job="${esc(j.id)}" role="button" tabindex="0">
      <div class="cat-ic" style="background:color-mix(in srgb,var(--brand) 14%,var(--surface))" aria-hidden="true">${j.status === "done" ? "✅" : "💼"}</div>
      <div class="what"><b>${esc(j.name)}</b><span>${[j.client && esc(j.client), j.biz_type && esc(j.biz_type), esc(memberName(j.member_id))].filter(Boolean).join(" · ")}</span></div>
      <div class="amt num">${bahtR(c.owed)}<small class="bz-sub">ค้างรับ</small></div><span></span></div>`).join("")
    : `<div class="empty">ยังไม่มีงาน<br><small>กด “+ เพิ่มงาน” เพื่อเริ่ม เช่น งานต่อเติมบ้านคุณเอ แบ่งเบิก 3 งวด</small></div>`;
}
document.addEventListener("click", (e) => {
  const fb = e.target.closest("[data-bz-filter]"); if (fb) { state.bizFilter = fb.dataset.bzFilter; renderBiz(); return; }
  if (e.target.closest("[data-bz-tick]")) return;
  const jb = e.target.closest("[data-bz-job]"); if (jb) { openBizJob(jb.dataset.bzJob); return; }
  const ib = e.target.closest("[data-bz-item]"); if (ib) { const x = (state.data.bizItems || []).find(i => i.id === ib.dataset.bzItem); if (x) openBizItem({ edit: x }); }
});
document.addEventListener("click", async (e) => { // ติ๊กได้เงินงวดนี้แล้ว / ยกเลิกติ๊ก
  const b = e.target.closest("[data-bz-tick]"); if (!b || b.disabled) return;
  const x = (state.data.bizItems || []).find(i => i.id === b.dataset.bzTick); if (!x) return;
  const on = x.status === "paid";
  if (on && !confirm(`ยกเลิกว่าได้เงิน "${x.title}" แล้ว?\n(จะกลับเป็น "เบิกแล้ว รอเงิน")`)) return;
  b.disabled = true;
  try {
    await api.bizSave("sb_biz_items", { id: x.id, status: on ? "billed" : "paid", paid_date: on ? null : ymd(today0()) });
    toast(on ? "ยกเลิกแล้ว" : `✓ ได้เงิน ${x.title} แล้ว`);
    await reload(); if (!$("sheetBizJob").classList.contains("hidden")) paintBizJob();
  } catch (err) { toast(friendlyError(err)); b.disabled = false; }
});
$("bzAdd").onclick = () => openBizJobEdit(null);

// ---------- หน้ารายละเอียดงาน ----------
function openBizJob(id) { state.bizJob = id; if (paintBizJob()) openSheet("sheetBizJob"); }
function paintBizJob() {
  const j = bizJobs().find(x => x.id === state.bizJob); if (!j) { closeSheet("sheetBizJob"); return false; }
  const c = bizCalc(j), ed = bizCanEdit(j);
  $("bjTitle").textContent = j.name;
  $("bjMeta").textContent = [j.client && `ผู้ว่าจ้าง ${j.client}`, j.biz_type, `ของ ${memberName(j.member_id)}`, j.start_date && `เริ่ม ${dayLabel(j.start_date)}`, j.status === "done" && "ปิดงานแล้ว"].filter(Boolean).join(" · ");
  $("bjNote").textContent = j.note || ""; $("bjNote").classList.toggle("hidden", !j.note);
  $("bjNums").innerHTML = [["มูลค่างาน", c.contract, ""], ["ได้รับแล้ว", c.got, "var(--income)"], ["ค้างรับ", c.owed, "#D68A1A"], ["จ่ายไปแล้ว", c.cost, "var(--expense)"]]
    .map(([l, v, col]) => `<div><span>${l}</span><b class="num" style="color:${col}">${bahtR(v)}</b></div>`).join("")
    + `<div class="bj-profit"><span>กำไรตอนนี้ (ได้รับ − จ่ายไป)</span><b class="num" style="color:${c.profit < 0 ? "var(--expense)" : "var(--income)"}">${signed(Math.round(c.profit))}</b></div>`;
  const pc = (v) => (v / (Math.max(c.contract, c.planned) || 1) * 100).toFixed(2) + "%";
  $("bjTrack").innerHTML = `<i style="width:${pc(c.got)};background:var(--income)"></i><i style="width:${pc(c.billed)};background:#E9A23B"></i><i style="width:${pc(c.pend)};background:var(--muted);opacity:.35"></i>`;
  const bills = c.items.filter(x => x.kind === "bill").sort((a, b) => String(a.item_date).localeCompare(String(b.item_date)));
  const costs = c.items.filter(x => x.kind === "cost").sort((a, b) => String(b.item_date).localeCompare(String(a.item_date)));
  $("bjBillSum").textContent = `ได้ ${bills.filter(x => x.status === "paid").length}/${bills.length} งวด`;
  $("bjBills").innerHTML = (bills.length ? bills.map(x => { const [stTxt, stCol] = BIZ_ST[x.status];
    return `<div class="row tap${x.status === "paid" ? " bz-paid" : ""}" data-bz-item="${esc(x.id)}" role="button" tabindex="0">
      ${ed ? `<button type="button" class="due-tick" data-bz-tick="${esc(x.id)}" aria-pressed="${x.status === "paid"}" aria-label="ได้เงินแล้ว: ${esc(x.title)}">${x.status === "paid" ? "✓" : ""}</button>` : `<div class="cat-ic" aria-hidden="true">${x.status === "paid" ? "✅" : "💰"}</div>`}
      <div class="what"><b>${esc(x.title)}</b><span><span style="color:${stCol};font-weight:600">${stTxt}</span> · ${esc(dayLabel(x.status === "paid" && x.paid_date ? x.paid_date : x.item_date))}${x.note ? " · " + esc(x.note) : ""}</span></div>
      <div class="amt num ${x.status === "paid" ? "in" : ""}">${x.slip_path ? slipThumbHTML(x.slip_path, `สลิป · ${x.title}`) : ""}${baht(x.amount)}</div><span></span></div>`; }).join("")
    : `<div class="empty" style="padding:14px">ยังไม่มีงวด</div>`)
    + (c.unplanned > 0.004 ? `<div class="hint" style="margin:8px 0 0">ยังไม่ได้แบ่งงวดอีก <b class="num">${baht(c.unplanned)}</b> จากมูลค่างาน</div>` : "");
  $("bjCostSum").textContent = costs.length ? `รวม ${baht(c.cost)}` : "";
  $("bjCosts").innerHTML = costs.length ? costs.map(x => `<div class="row tap" data-bz-item="${esc(x.id)}" role="button" tabindex="0">
      <div class="cat-ic" style="background:color-mix(in srgb,var(--expense) 14%,var(--surface))" aria-hidden="true">🧾</div>
      <div class="what"><b>${esc(x.title)}</b><span>${esc(dayLabel(x.item_date))}${x.note ? " · " + esc(x.note) : ""}</span></div>
      <div class="amt num">${x.slip_path ? slipThumbHTML(x.slip_path, `สลิป · ${x.title}`) : ""}−${baht(x.amount)}</div><span></span></div>`).join("")
    : `<div class="empty" style="padding:14px">ยังไม่มีค่าใช้จ่าย<br><small>เช่น ค่าวัสดุ ค่าแรงลูกน้อง ค่าน้ำมัน</small></div>`;
  ["bjAddBill", "bjAddCost", "bjEdit"].forEach(id => $(id).classList.toggle("hidden", !ed));
  return true;
}
$("bjAddBill").onclick = () => openBizItem({ kind: "bill" });
$("bjAddCost").onclick = () => openBizItem({ kind: "cost" });
$("bjEdit").onclick = () => openBizJobEdit(state.bizJob);

// ---------- เพิ่ม/แก้งาน ----------
function openBizJobEdit(id) {
  const j = id ? bizJobs().find(x => x.id === id) : null;
  state.bizEditJob = j;
  $("bjeTitle").textContent = j ? "แก้ไขงาน" : "เพิ่มงานธุรกิจ";
  $("bjeName").value = j?.name || ""; $("bjeClient").value = j?.client || ""; $("bjeType").value = j?.biz_type || "";
  $("bjeContract").value = j?.contract ?? ""; $("bjeStart").value = j?.start_date || ymd(today0()); $("bjeNote").value = j?.note || "";
  $("bjeTypes").innerHTML = BIZ_TYPES.map(t => `<button type="button" class="chip" data-bje-type="${esc(t)}" aria-pressed="${t === $("bjeType").value}">${esc(t)}</button>`).join("");
  const mems = adults().filter(m => canEditMember(m.id));
  $("bjeMember").innerHTML = mems.map(m => `<option value="${esc(m.id)}" ${m.id === (j?.member_id || state.me.id) ? "selected" : ""}>${esc(m.display_name)}</option>`).join("");
  $("bjeDone").setAttribute("aria-checked", String(j?.status === "done"));
  $("bjeDoneRow").classList.toggle("hidden", !j);
  $("bjeDel").classList.toggle("hidden", !j);
  $("bjeErr").textContent = "";
  openSheet("sheetBizJobEdit"); if (!j) setTimeout(() => $("bjeName").focus(), 60);
}
$("bjeTypes").addEventListener("click", (e) => { const b = e.target.closest("[data-bje-type]"); if (!b) return;
  $("bjeType").value = b.dataset.bjeType; $("bjeTypes").querySelectorAll("[data-bje-type]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
$("bjeDone").onclick = () => $("bjeDone").setAttribute("aria-checked", String($("bjeDone").getAttribute("aria-checked") !== "true"));
$("formBizJob").onsubmit = async (e) => {
  e.preventDefault();
  const name = $("bjeName").value.trim(); if (!name) { $("bjeErr").textContent = "ใส่ชื่องาน"; $("bjeName").focus(); return; }
  const cv = $("bjeContract").value.trim(), j = state.bizEditJob;
  const row = { name: name.slice(0, 80), client: $("bjeClient").value.trim().slice(0, 80), biz_type: $("bjeType").value.trim().slice(0, 40),
    contract: cv === "" ? null : round2(cv), start_date: $("bjeStart").value || null, note: $("bjeNote").value.trim().slice(0, 1000),
    member_id: $("bjeMember").value || state.me.id, status: $("bjeDone").getAttribute("aria-checked") === "true" ? "done" : "active" };
  if (j) { row.id = j.id; row.updated_at = new Date().toISOString(); } else row.family_id = state.family.id;
  const btn = $("bjeSave"); btn.disabled = true;
  try {
    const saved = await api.bizSave("sb_biz_jobs", row);
    closeSheet("sheetBizJobEdit"); toast(j ? "บันทึกแล้ว" : "เพิ่มงานแล้ว");
    await reload();
    if (!j) openBizJob(saved.id); else if (!$("sheetBizJob").classList.contains("hidden")) paintBizJob();
  } catch (err) { $("bjeErr").textContent = friendlyError(err); }
  finally { btn.disabled = false; }
};
$("bjeDel").onclick = async () => {
  const j = state.bizEditJob; if (!j) return;
  const it = bizItemsOf(j.id);
  if (!confirm(`ลบงาน "${j.name}" พร้อมงวดและค่าใช้จ่ายทั้งหมด ${it.length} รายการ?\nกู้คืนไม่ได้`)) return;
  try {
    await api.bizDelete("sb_biz_jobs", j.id);
    const files = it.map(x => x.slip_path).filter(Boolean); if (files.length) { try { await api.removeFiles(files); } catch (x) { console.warn(x); } }
    closeSheet("sheetBizJobEdit"); closeSheet("sheetBizJob"); toast("ลบงานแล้ว"); await reload();
  } catch (err) { $("bjeErr").textContent = friendlyError(err); }
};

// ---------- เพิ่ม/แก้งวด หรือ ค่าใช้จ่าย ----------
const BZSLIP = makeSlipPicker("bi");
function setBizKind(k) {
  state.bizItem.kind = k;
  document.querySelectorAll("[data-bi-kind]").forEach(b => b.setAttribute("aria-pressed", b.dataset.biKind === k));
  $("biStatusBox").classList.toggle("hidden", k !== "bill");
  $("biDateLbl").textContent = k === "bill" ? "วันที่ส่งเบิก / กำหนดเบิก" : "วันที่จ่าย";
  $("biTitle").placeholder = k === "bill" ? "เช่น งวดที่ 1 (มัดจำ)" : "เช่น ค่าปูน ค่าแรงลูกน้อง";
  paintBizStatus();
}
function setBizStatus(s) { state.bizItem.status = s; paintBizStatus(); }
function paintBizStatus() {
  const s = state.bizItem.status, x = state.bizItem.edit;
  document.querySelectorAll("[data-bi-status]").forEach(b => b.setAttribute("aria-pressed", b.dataset.biStatus === s));
  $("biPaidField").classList.toggle("hidden", state.bizItem.kind !== "bill" || s !== "paid");
  $("biToIncome").classList.toggle("hidden", !(x && x.kind === "bill" && x.status === "paid" && state.bizItem.kind === "bill" && s === "paid"));
}
function openBizItem(o) {
  const x = o.edit || null, j = bizJobs().find(q => q.id === (x ? x.job_id : state.bizJob)); if (!j) return;
  const ed = bizCanEdit(j);
  state.bizItem = { edit: x, job: j, kind: x?.kind || o.kind || "bill", status: x?.status || "pending" };
  $("biHead").textContent = (x ? "แก้ไข" : "เพิ่ม") + (state.bizItem.kind === "bill" ? "งวดรับเงิน" : "ค่าใช้จ่าย") + " · " + j.name;
  const nBills = bizItemsOf(j.id).filter(q => q.kind === "bill").length;
  $("biTitle").value = x?.title || (state.bizItem.kind === "bill" ? `งวดที่ ${nBills + 1}` : "");
  $("biAmount").value = x?.amount ?? ""; $("biDate").value = x?.item_date || ymd(today0());
  $("biPaid").value = x?.paid_date || ymd(today0()); $("biNote").value = x?.note || ""; $("biErr").textContent = "";
  BZSLIP.reset(x?.slip_path || null);
  setBizKind(state.bizItem.kind);
  document.querySelectorAll("#formBizItem input, #formBizItem button:not([data-close]):not(.slip-thumb)").forEach(el => el.disabled = !ed);
  $("biDel").classList.toggle("hidden", !x || !ed); $("biSave").classList.toggle("hidden", !ed);
  openSheet("sheetBizItem"); if (!x && ed) setTimeout(() => $("biAmount").focus(), 60);
}
document.querySelectorAll("[data-bi-kind]").forEach(b => b.onclick = () => setBizKind(b.dataset.biKind));
document.querySelectorAll("[data-bi-status]").forEach(b => b.onclick = () => setBizStatus(b.dataset.biStatus));
$("formBizItem").onsubmit = async (e) => {
  e.preventDefault();
  const B = state.bizItem, x = B.edit, title = $("biTitle").value.trim(), amount = round2($("biAmount").value);
  if (!title) { $("biErr").textContent = "ใส่ชื่อรายการ"; $("biTitle").focus(); return; }
  if (!(amount >= 0) || $("biAmount").value === "") { $("biErr").textContent = "ใส่จำนวนเงิน"; $("biAmount").focus(); return; }
  const status = B.kind === "bill" ? B.status : "paid";
  const row = { kind: B.kind, title: title.slice(0, 80), amount, item_date: $("biDate").value || ymd(today0()), status,
    paid_date: B.kind === "bill" && status === "paid" ? ($("biPaid").value || ymd(today0())) : null, note: $("biNote").value.trim().slice(0, 500) };
  if (x) row.id = x.id; else Object.assign(row, { family_id: state.family.id, job_id: B.job.id });
  const btn = $("biSave"); btn.disabled = true; let up = null;
  try {
    const sl = await BZSLIP.commit(`${state.family.id}/${B.job.member_id}/biz-${Date.now()}.jpg`); up = sl.uploaded;
    if (sl.changed) row.slip_path = sl.path;
    await api.bizSave("sb_biz_items", row); up = null;
    if (sl.old) { try { await api.removeFiles([sl.old]); } catch (q) { console.warn(q); } }
    closeSheet("sheetBizItem"); toast("บันทึกแล้ว");
    await reload(); if (!$("sheetBizJob").classList.contains("hidden")) paintBizJob();
  } catch (err) {
    if (up) { try { await api.removeFiles([up]); } catch (q) { /* ไม่เป็นไร */ } }
    $("biErr").textContent = friendlyError(err);
  } finally { btn.disabled = false; }
};
$("biDel").onclick = async () => {
  const x = state.bizItem.edit; if (!x || !confirm(`ลบ "${x.title}"?`)) return;
  try {
    await api.bizDelete("sb_biz_items", x.id);
    if (x.slip_path) { try { await api.removeFiles([x.slip_path]); } catch (q) { console.warn(q); } }
    closeSheet("sheetBizItem"); toast("ลบแล้ว"); await reload(); if (!$("sheetBizJob").classList.contains("hidden")) paintBizJob();
  } catch (err) { $("biErr").textContent = friendlyError(err); }
};
// ได้เงินแล้วอยากลงเป็นรายรับของบ้านด้วย (ทำเองเมื่อพร้อม ระบบไม่ลงให้อัตโนมัติ)
$("biToIncome").onclick = () => {
  const x = state.bizItem.edit, j = state.bizItem.job; if (!x) return;
  closeSheet("sheetBizItem"); closeSheet("sheetBizJob");
  openAdd({ type: "income", amount: +x.amount, date: x.paid_date || ymd(today0()), who: j.member_id });
  $("txNote").value = `${j.name} · ${x.title}`.slice(0, 200);
};

/* ---------- โน้ตที่เคยใส่: กดช่องโน้ตแล้วเด้งขึ้นมาให้เลือก พิมพ์แล้วค้นหาให้ ---------- */
function noteHistory() {
  const type = state.tx?.type === "income" ? "income" : "expense", m = new Map();
  (state.data.txs || []).forEach(t => {
    if ((t.type === "income" ? "income" : "expense") !== type) return;
    const n = String(t.note || "").trim(); if (!n || n.startsWith(LEGACY_SLIP) || /^เงินเหลือรอบ /.test(n)) return;
    const k = n.toLowerCase(), x = m.get(k) || { n, c: 0, last: "", cat: t.category, amt: +t.amount };
    x.c++; const d = String(t.tx_date || "").slice(0, 10); if (d >= x.last) { x.last = d; x.cat = t.category; x.amt = +t.amount; x.n = n; }
    m.set(k, x);
  });
  return [...m.values()];
}
function paintNoteSug() {
  const box = $("txNoteSug"), inp = $("txNote"), q = inp.value.trim().toLowerCase();
  if (document.activeElement !== inp) { box.classList.add("hidden"); inp.setAttribute("aria-expanded", "false"); return; }
  let list = noteHistory();
  if (q) list = list.filter(x => x.n.toLowerCase().includes(q) && x.n.toLowerCase() !== q)
    .sort((a, b) => (b.n.toLowerCase().startsWith(q) - a.n.toLowerCase().startsWith(q)) || b.c - a.c || b.last.localeCompare(a.last));
  else list.sort((a, b) => b.last.localeCompare(a.last) || b.c - a.c);
  list = list.slice(0, 8);
  box.innerHTML = list.length ? `<div class="note-sug-h">${q ? "เคยใส่ไว้แล้ว" : "โน้ตที่เคยใส่"}</div>` + list.map(x => {
    return `<button type="button" role="option" data-note-pick="${esc(x.n)}" data-note-cat="${esc(x.cat || "")}"><span aria-hidden="true">${catIcon(state.tx?.type === "income" ? "income" : "expense", x.cat)}</span><b>${esc(x.n)}</b><small>${x.c > 1 ? `${x.c} ครั้ง · ` : ""}ล่าสุด ${bahtR(x.amt)}</small></button>`;
  }).join("") : "";
  box.classList.toggle("hidden", !list.length); inp.setAttribute("aria-expanded", String(!!list.length));
}
$("txNote").addEventListener("focus", paintNoteSug);
$("txNote").addEventListener("input", paintNoteSug);
$("txNote").addEventListener("blur", () => setTimeout(paintNoteSug, 150));
$("txNoteSug").addEventListener("pointerdown", (e) => e.preventDefault()); // ไม่ให้ช่องโน้ตหลุดโฟกัสก่อนกดเลือก
$("txNoteSug").addEventListener("click", (e) => {
  const b = e.target.closest("[data-note-pick]"); if (!b) return;
  $("txNote").value = b.dataset.notePick;
  const c = b.dataset.noteCat, T = state.tx.type; // ใช้หมวดเดิมของโน้ตนี้ด้วย
  if (c && (CATEGORIES[T]?.some(x => x[0] === c) || isCustomCat(T, c))) { state.tx.category = c; closeCatOther(); paintCatGrid(); }
  $("txNoteSug").classList.add("hidden"); $("txNote").setAttribute("aria-expanded", "false");
  $("txNote").blur();
});

/* =====================================================================
   "อื่น ๆ" ที่ตั้งเอง: ใส่ไอคอน + ชื่อ จำไว้ทั้งบ้าน กดอื่น ๆ แล้วเด้งขึ้นมาให้เลือก
   (บันทึกเป็นหมวดชื่อนั้นเลย จึงกรอง/ดูกราฟ/ค้นหาแยกได้เหมือนหมวดปกติ)
   ===================================================================== */
const OTHER_CAT = "อื่น ๆ";
const CO_ICONS = ["📦", "🍼", "🧸", "🐶", "🐱", "🎮", "📱", "💻", "👕", "👟", "💄", "💇", "🎂", "🎁", "🙏", "⛽", "🅿️", "🚕", "✈️", "🏨", "🍺", "☕", "🧋", "🍱", "🛒", "🧾", "💳", "🏥", "🦷", "📮", "🔧", "🪴", "🎓", "🏋️", "⚽", "🎵", "💰", "🧧", "🏷️", "✨"];
const customCats = (type) => (state.data.txCats || []).filter(c => c.type === type);
const isCustomCat = (type, name) => !!name && name !== OTHER_CAT && !CATEGORIES[type]?.some(c => c[0] === name)
  && (customCats(type).some(c => c.name === name) || (state.data.txs || []).some(t => t.type === type && t.category === name));
function paintCatGrid() {
  const T = state.tx.type, cur = state.tx.category; if (!CATEGORIES[T]) return;
  const custom = cur && !CATEGORIES[T].some(c => c[0] === cur) ? cur : null;
  $("catGrid").innerHTML = CATEGORIES[T].map(([c, e]) => {
    if (c === OTHER_CAT) {
      const on = c === cur || !!custom, n = customCats(T).length;
      return `<button type="button" class="cat-btn cat-other-btn" data-cat="${esc(c)}" aria-pressed="${on}" aria-expanded="${!$("catOther").classList.contains("hidden")}">
        <span class="e">${custom ? catIcon(T, custom) : e}</span>${custom ? esc(custom) : esc(c)}${n && !custom ? `<small class="co-n">${n}</small>` : ""}</button>`;
    }
    return `<button type="button" class="cat-btn" data-cat="${esc(c)}" aria-pressed="${c === cur}"><span class="e">${e}</span>${esc(c)}</button>`;
  }).join("");
}
const CO = { adding: false, manage: false, icon: "📦" };
function openCatOther() { CO.adding = false; CO.manage = false; paintCatOther(); $("catOther").classList.remove("hidden"); paintCatGrid(); }
function closeCatOther() { if (!$("catOther")) return; $("catOther").classList.add("hidden"); }
function paintCatOther() {
  const T = state.tx.type, cur = state.tx.category, list = customCats(T);
  // รวมชื่อที่เคยใช้จริงแต่ยังไม่ได้จำไว้ (เช่นข้อมูลเก่า) ให้เลือกได้ด้วย
  const used = [...new Set((state.data.txs || []).filter(t => t.type === T && isCustomCat(T, t.category) && !list.some(c => c.name === t.category)).map(t => t.category))];
  const missing = state.data.missing?.includes("sb_tx_cats");
  $("coList").innerHTML = `<button type="button" class="co-chip" data-co="${esc(OTHER_CAT)}" aria-pressed="${cur === OTHER_CAT}">${T === "income" ? "✨" : "📦"} อื่น ๆ (ไม่ระบุ)</button>`
    + list.map(c => `<span class="co-wrap"><button type="button" class="co-chip" data-co="${esc(c.name)}" aria-pressed="${c.name === cur}">${esc(c.icon)} ${esc(c.name)}</button>${CO.manage ? `<button type="button" class="co-del" data-co-del="${esc(c.id)}" aria-label="ลบ ${esc(c.name)}">✕</button>` : ""}</span>`).join("")
    + used.map(n => `<button type="button" class="co-chip" data-co="${esc(n)}" aria-pressed="${n === cur}">${catIcon(T, n)} ${esc(n)}</button>`).join("")
    + (missing ? "" : `<button type="button" class="co-chip co-add" id="coAddBtn" aria-expanded="${CO.adding}">＋ เพิ่มใหม่</button>`);
  $("coManage").classList.toggle("hidden", !list.length || missing); $("coManage").textContent = CO.manage ? "เสร็จ" : "จัดการ";
  $("coHint").textContent = missing ? "ยังเพิ่มรายการเองไม่ได้: ให้รันไฟล์ supabase-sb-cats.sql ใน Supabase ก่อน" : list.length ? "" : "ตั้งรายการเองได้ เช่น 🍼 นมลูก 🐶 ค่าอาหารหมา แล้วระบบจะจำไว้ให้";
  $("coForm").classList.toggle("hidden", !CO.adding);
  if (CO.adding) $("coIcons").innerHTML = CO_ICONS.map(i => `<button type="button" data-co-icon="${i}" aria-pressed="${i === CO.icon}">${i}</button>`).join("");
  $("coIconOwn").value = CO_ICONS.includes(CO.icon) ? "" : CO.icon;
}
$("catOther").addEventListener("click", async (e) => {
  const T = state.tx.type;
  const pick = e.target.closest("[data-co]");
  if (pick) { state.tx.category = pick.dataset.co; closeCatOther(); paintCatGrid(); return; }
  if (e.target.closest("#coAddBtn")) { CO.adding = !CO.adding; CO.icon = T === "income" ? "✨" : "📦"; paintCatOther(); if (CO.adding) setTimeout(() => $("coName").focus(), 30); return; }
  const ic = e.target.closest("[data-co-icon]");
  if (ic) { CO.icon = ic.dataset.coIcon; $("coIconOwn").value = ""; $("coIcons").querySelectorAll("[data-co-icon]").forEach(b => b.setAttribute("aria-pressed", b === ic)); return; }
  if (e.target.closest("#coManage")) { CO.manage = !CO.manage; paintCatOther(); return; }
  const del = e.target.closest("[data-co-del]");
  if (del) {
    const c = customCats(T).find(x => x.id === del.dataset.coDel); if (!c) return;
    if (!confirm(`ลบ "${c.icon} ${c.name}" ออกจากรายการที่จำไว้?\n(รายการที่เคยบันทึกไว้ยังอยู่ครบ)`)) return;
    try { await api.delTxCat(c.id); state.data.txCats = (state.data.txCats || []).filter(x => x.id !== c.id); paintCatOther(); paintCatGrid(); }
    catch (err) { $("coHint").textContent = friendlyError(err); }
  }
});
$("coIconOwn").addEventListener("input", () => { const v = [...$("coIconOwn").value.trim()].slice(0, 4).join(""); if (v) { CO.icon = v; $("coIcons").querySelectorAll("[data-co-icon]").forEach(b => b.setAttribute("aria-pressed", "false")); } });
$("coName").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("coSave").click(); } });
$("coSave").onclick = async () => {
  const T = state.tx.type, name = $("coName").value.trim().replace(/\|/g, "/").slice(0, 30);
  if (!name) { $("coHint").textContent = "ใส่ชื่อรายการ"; $("coName").focus(); return; }
  if (CATEGORIES[T].some(c => c[0] === name)) { $("coHint").textContent = "ชื่อนี้มีอยู่แล้วในหมวดหลัก"; return; }
  const ex = customCats(T).find(c => c.name === name);
  $("coSave").disabled = true;
  try {
    if (!ex) { const r = await api.addTxCat({ family_id: state.family.id, type: T, name, icon: CO.icon || "📦" }); state.data.txCats = [...(state.data.txCats || []), r]; }
    state.tx.category = name; $("coName").value = ""; CO.adding = false;
    closeCatOther(); paintCatGrid(); toast(`เพิ่ม “${name}” แล้ว ครั้งหน้ากด อื่น ๆ จะเห็นรายการนี้`);
  } catch (err) { $("coHint").textContent = friendlyError(err); }
  finally { $("coSave").disabled = false; }
};
