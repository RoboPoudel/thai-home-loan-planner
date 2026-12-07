"""Build site/download.html: the page people open (or scan) to get the apps straight from GitHub - no app store.

Called by tools/make_site.py. The QR codes are drawn in the browser with the vendored qrcode-generator,
and the version, date and sizes come live from the GitHub releases API (the links work without it).
"""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
REL = "https://github.com/RoboPoudel/thai-home-loan-planner/releases/latest/download/"
PAGE = "https://robopoudel.github.io/thai-home-loan-planner/"

# a few short strings per language; anything missing falls back to English
T = {
 "en": {"by": "Developed by Henry Poudel", "lead": "Plan, compare and pay off your home loan – free, works offline, in 8 languages.",
        "android": "Android phone", "android_s": "Download the APK, open it and allow installing from this source. The app then updates itself.",
        "get": "Download", "watch": "Wear OS watch", "watch_s": "Install on the watch with the phone app on the paired phone.",
        "win": "Windows computer", "win_s": "Installer with Start-menu shortcut; updates itself.", "portable": "Portable (no install)",
        "web": "iPhone, iPad or any browser", "web_s": "Open the web app, then Share → Add to Home Screen.", "open": "Open the web app",
        "scan": "Scan with your phone's camera", "new": "What's new", "ver": "Version {v} · {d}", "how": "Installing on Android",
        "steps": ["Tap Download on your phone.", "Open the downloaded file (Downloads or the notification).", "If asked, allow “Install unknown apps” for your browser.", "Tap Install. Your data stays on your phone."],
        "contact": "Questions or ideas?"},
 "th": {"by": "พัฒนาโดย Henry Poudel", "lead": "วางแผน เปรียบเทียบ และผ่อนบ้านให้หมดเร็วขึ้น – ฟรี ใช้ได้แม้ออฟไลน์ มี 8 ภาษา",
        "android": "โทรศัพท์ Android", "android_s": "ดาวน์โหลดไฟล์ APK เปิดไฟล์ แล้วอนุญาตให้ติดตั้งจากแหล่งนี้ แอปจะอัปเดตตัวเองต่อไป",
        "get": "ดาวน์โหลด", "watch": "นาฬิกา Wear OS", "watch_s": "ติดตั้งบนนาฬิกา โดยมีแอปบนโทรศัพท์ที่จับคู่ไว้",
        "win": "คอมพิวเตอร์ Windows", "win_s": "ตัวติดตั้งพร้อมทางลัดในเมนู Start อัปเดตตัวเองได้", "portable": "แบบพกพา (ไม่ต้องติดตั้ง)",
        "web": "iPhone, iPad หรือเบราว์เซอร์ใดก็ได้", "web_s": "เปิดเว็บแอป แล้วกด แชร์ → เพิ่มไปยังหน้าจอโฮม", "open": "เปิดเว็บแอป",
        "scan": "สแกนด้วยกล้องโทรศัพท์", "new": "มีอะไรใหม่", "ver": "เวอร์ชัน {v} · {d}", "how": "วิธีติดตั้งบน Android",
        "steps": ["กดดาวน์โหลดบนโทรศัพท์", "เปิดไฟล์ที่ดาวน์โหลด (ในโฟลเดอร์ดาวน์โหลดหรือการแจ้งเตือน)", "ถ้าระบบถาม ให้อนุญาต “ติดตั้งแอปที่ไม่รู้จัก” สำหรับเบราว์เซอร์", "กดติดตั้ง ข้อมูลของคุณอยู่ในโทรศัพท์ของคุณเท่านั้น"],
        "contact": "มีคำถามหรือไอเดีย?"},
 "my": {"by": "Henry Poudel မှ ဖန်တီးသည်", "lead": "အိမ်ချေးငွေကို စီစဉ်၊ နှိုင်းယှဉ်ပြီး ဆပ်ပါ – အခမဲ့၊ အော့ဖ်လိုင်းသုံးနိုင်၊ ဘာသာ ၈ မျိုး။",
        "android": "Android ဖုန်း", "get": "ဒေါင်းလုဒ်", "watch": "Wear OS နာရီ", "win": "Windows ကွန်ပျူတာ", "web": "iPhone၊ iPad သို့မဟုတ် ဘရောက်ဆာ", "open": "ဝဘ်အက်ပ် ဖွင့်ရန်", "scan": "ဖုန်းကင်မရာဖြင့် စကန်ဖတ်ပါ", "new": "အသစ်များ", "how": "Android တွင် ထည့်သွင်းနည်း", "contact": "မေးခွန်း သို့မဟုတ် အကြံဉာဏ်?"},
 "ne": {"by": "Henry Poudel द्वारा विकसित", "lead": "घर ऋण योजना, तुलना र भुक्तानी – निःशुल्क, अफलाइनमा चल्छ, ८ भाषामा।",
        "android": "Android फोन", "get": "डाउनलोड", "watch": "Wear OS घडी", "win": "Windows कम्प्युटर", "web": "iPhone, iPad वा कुनै पनि ब्राउजर", "open": "वेब एप खोल्नुहोस्", "scan": "फोनको क्यामेराले स्क्यान गर्नुहोस्", "new": "नयाँ के छ", "how": "Android मा कसरी इन्स्टल गर्ने", "contact": "प्रश्न वा सुझाव?"},
 "hi": {"by": "Henry Poudel द्वारा विकसित", "lead": "होम लोन की योजना, तुलना और भुगतान – मुफ़्त, ऑफ़लाइन चलता है, 8 भाषाओं में।",
        "android": "Android फ़ोन", "get": "डाउनलोड", "watch": "Wear OS घड़ी", "win": "Windows कंप्यूटर", "web": "iPhone, iPad या कोई भी ब्राउज़र", "open": "वेब ऐप खोलें", "scan": "फ़ोन के कैमरे से स्कैन करें", "new": "नया क्या है", "how": "Android पर कैसे इंस्टॉल करें", "contact": "सवाल या सुझाव?"},
 "vi": {"by": "Phát triển bởi Henry Poudel", "lead": "Lập kế hoạch, so sánh và trả hết khoản vay mua nhà – miễn phí, dùng ngoại tuyến, 8 ngôn ngữ.",
        "android": "Điện thoại Android", "get": "Tải về", "watch": "Đồng hồ Wear OS", "win": "Máy tính Windows", "web": "iPhone, iPad hoặc trình duyệt bất kỳ", "open": "Mở ứng dụng web", "scan": "Quét bằng camera điện thoại", "new": "Có gì mới", "how": "Cài đặt trên Android", "contact": "Câu hỏi hoặc ý tưởng?"},
 "zh": {"by": "由 Henry Poudel 开发", "lead": "规划、比较并还清房贷——免费、可离线使用、支持 8 种语言。",
        "android": "Android 手机", "get": "下载", "watch": "Wear OS 手表", "win": "Windows 电脑", "web": "iPhone、iPad 或任意浏览器", "open": "打开网页版", "scan": "用手机相机扫描", "new": "新功能", "how": "在 Android 上安装", "contact": "有问题或建议？"},
 "ja": {"by": "開発：Henry Poudel", "lead": "住宅ローンを計画・比較して完済まで――無料、オフライン対応、8言語。",
        "android": "Android スマホ", "get": "ダウンロード", "watch": "Wear OS ウォッチ", "win": "Windows パソコン", "web": "iPhone・iPad・ブラウザ", "open": "Web アプリを開く", "scan": "スマホのカメラで読み取る", "new": "新機能", "how": "Android へのインストール", "contact": "ご質問やご意見は"},
}

HTML = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Download Home Loan Planner</title>
<meta name="description" content="Download Home Loan Planner for Android, Wear OS and Windows, or open it in any browser. Developed by Henry Poudel.">
<link rel="icon" type="image/png" href="icons/icon-192.png">
<meta name="theme-color" content="#2E5BE6">
<style>
@font-face{font-family:"Sora";font-weight:600;font-display:swap;src:url(fonts/sora-latin-600-normal.woff2) format("woff2")}
@font-face{font-family:"Sora";font-weight:700;font-display:swap;src:url(fonts/sora-latin-700-normal.woff2) format("woff2")}
@font-face{font-family:"IBM Plex Sans Thai";font-weight:400;font-display:swap;src:url(fonts/ibm-plex-sans-thai-thai-400-normal.woff2) format("woff2");unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC}
@font-face{font-family:"IBM Plex Sans Thai";font-weight:400;font-display:swap;src:url(fonts/ibm-plex-sans-thai-latin-400-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"IBM Plex Sans Thai";font-weight:600;font-display:swap;src:url(fonts/ibm-plex-sans-thai-thai-600-normal.woff2) format("woff2");unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC}
@font-face{font-family:"IBM Plex Sans Thai";font-weight:600;font-display:swap;src:url(fonts/ibm-plex-sans-thai-latin-600-normal.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
:root{--ink:#14213D;--muted:#5B6476;--bg:#F2F5FB;--card:#fff;--line:#DFE5F1;--brand:#2E5BE6;--paid:#12A46B}
@media (prefers-color-scheme:dark){:root{--ink:#E8ECF4;--muted:#98A2B6;--bg:#0C1322;--card:#141D31;--line:#243049;--brand:#7C9BFF;--paid:#34D399}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "IBM Plex Sans Thai","Noto Sans Myanmar","Noto Sans Devanagari",system-ui,sans-serif}
a{color:var(--brand)}
.top{background:linear-gradient(160deg,#2E5BE6 0%,#1B3FB0 55%,#14213D 100%);color:#fff;padding:28px 20px 34px}
.wrap{max-width:860px;margin:0 auto}
.lang{display:flex;justify-content:flex-end}.lang select{font:inherit;font-size:14px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.12);color:#fff;padding:6px 12px}
.lang option{color:#14213D}
.brand{display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center;margin-top:10px}
.brand img{width:88px;height:88px;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.brand h1{font:700 clamp(28px,6vw,42px)/1.1 "Sora","IBM Plex Sans Thai",system-ui,sans-serif;margin:0;letter-spacing:-.02em}
.brand p{margin:6px 0 0;color:#DCE6FF;font-weight:600}
.lead{max-width:560px;color:#E7EDFF;margin:18px 0 0;font-size:17px}
main{padding:0 20px 40px;margin-top:-18px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px;margin-top:14px}
.row{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center}
.card h2{font:600 19px/1.3 "Sora","IBM Plex Sans Thai",system-ui,sans-serif;margin:0}
.card p{margin:6px 0 0;color:var(--muted);font-size:15px}
.meta{font-size:13.5px;color:var(--muted);margin-top:6px}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.btn{display:inline-flex;align-items:center;gap:8px;border-radius:12px;padding:11px 18px;font-weight:600;text-decoration:none;background:var(--brand);color:#fff;min-height:44px}
.btn.alt{background:none;color:var(--brand);border:1.5px solid var(--brand)}
.qr{width:132px;background:#fff;border-radius:12px;padding:6px;text-align:center}.qr svg{display:block;width:100%;height:auto}.qr small{display:block;font-size:11px;color:#5B6476;line-height:1.3;padding:4px 2px 2px}
.featured{border:2px solid var(--brand)}
ol{margin:10px 0 0;padding-left:22px;color:var(--ink)}ol li{margin:4px 0}
details summary{cursor:pointer;font-weight:600}
.notes{white-space:pre-line;color:var(--muted);font-size:15px;margin-top:8px}
.contact{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
footer{text-align:center;color:var(--muted);font-size:13px;padding:10px 20px 30px}
@media (max-width:560px){.row{grid-template-columns:1fr}.qr{display:none}}
</style>
</head>
<body>
<header class="top"><div class="wrap">
  <div class="lang"><select id="lang" aria-label="Language">
    <option value="en">English</option><option value="th">ไทย</option><option value="my">မြန်မာ</option><option value="ne">नेपाली</option><option value="hi">हिन्दी</option><option value="vi">Tiếng Việt</option><option value="zh">中文</option><option value="ja">日本語</option></select></div>
  <div class="brand"><img src="icons/icon-192.png" alt=""><div><h1>Home Loan Planner</h1><p data-k="by">Developed by Henry Poudel</p></div></div>
  <p class="lead" data-k="lead"></p>
</div></header>
<main class="wrap">
  <section class="card featured"><div class="row"><div>
    <h2>📱 <span data-k="android"></span></h2><p data-k="android_s"></p><p class="meta" id="v-apk"></p>
    <div class="btns"><a class="btn" href="{REL}HomeLoanPlanner.apk">⬇ <span data-k="get"></span> APK</a></div></div>
    <div class="qr" data-qr="{REL}HomeLoanPlanner.apk"><small data-k="scan"></small></div></div>
    <details style="margin-top:14px"><summary data-k="how"></summary><ol id="steps"></ol></details></section>
  <section class="card"><div class="row"><div>
    <h2>⌚ <span data-k="watch"></span></h2><p data-k="watch_s"></p>
    <div class="btns"><a class="btn alt" href="{REL}HomeLoanPlanner-Watch.apk">⬇ <span data-k="get"></span> APK</a></div></div></div></section>
  <section class="card"><div class="row"><div>
    <h2>💻 <span data-k="win"></span></h2><p data-k="win_s"></p>
    <div class="btns"><a class="btn alt" href="{REL}HomeLoanPlanner-setup.exe">⬇ <span data-k="get"></span> (.exe)</a><a class="btn alt" href="{REL}HomeLoanPlanner-portable.exe" data-k="portable"></a></div></div></div></section>
  <section class="card"><div class="row"><div>
    <h2>🌐 <span data-k="web"></span></h2><p data-k="web_s"></p>
    <div class="btns"><a class="btn alt" href="{PAGE}" data-k="open"></a></div></div>
    <div class="qr" data-qr="{PAGE}"><small data-k="scan"></small></div></div></section>
  <section class="card" id="newcard" hidden><details open><summary data-k="new"></summary><div class="notes" id="notes"></div></details></section>
  <section class="card"><h2 data-k="contact"></h2>
    <div class="contact"><a class="btn alt" href="mailto:hennrywebworm@gmail.com?subject=Home%20Loan%20Planner">✉️ hennrywebworm@gmail.com</a><a class="btn alt" href="https://wa.me/66874075116">💬 WhatsApp +66 87 407 5116</a></div></section>
</main>
<footer>Home Loan Planner · <span data-k="by"></span> · <a href="https://github.com/RoboPoudel/thai-home-loan-planner">GitHub</a> · <a href="privacy.html">Privacy</a></footer>
<script>{QRLIB}</script>
<script>
const T={T};
const pick=()=>{ try{ const s=localStorage.getItem('thlp_lang'); if(s) return JSON.parse(s); }catch(e){} const n=(navigator.language||'en').slice(0,2); return T[n]?n:'en'; };
let L=pick();
function apply(){ const d=Object.assign({},T.en,T[L]||{}); document.documentElement.lang=L; document.getElementById('lang').value=L;
  document.querySelectorAll('[data-k]').forEach(e=>{ const v=d[e.dataset.k]; if(typeof v==='string') e.textContent=v; });
  document.getElementById('steps').innerHTML=''; d.steps.forEach(s=>{ const li=document.createElement('li'); li.textContent=s; document.getElementById('steps').appendChild(li); });
  if(window.REL) meta(); }
document.getElementById('lang').addEventListener('change',e=>{ L=e.target.value; apply(); });
document.querySelectorAll('[data-qr]').forEach(b=>{ const q=qrcode(0,'M'); q.addData(b.dataset.qr); q.make(); b.insertAdjacentHTML('afterbegin',q.createSvgTag({cellSize:4,margin:2,scalable:true})); });
function meta(){ const d=Object.assign({},T.en,T[L]||{}), r=window.REL, a=(r.assets||[]).find(x=>/^HomeLoanPlanner-[\\d.]+\\.apk$/.test(x.name)); const v=String(r.tag_name||'').replace(/^v/,''), dt=new Date(r.published_at||Date.now()).toLocaleDateString(L,{day:'numeric',month:'short',year:'numeric'});
  document.getElementById('v-apk').textContent=d.ver.replace('{v}',v).replace('{d}',dt)+(a?' · '+(a.size/1048576).toFixed(1)+' MB':'');
  const body=String(r.body||'').split(/\\n---|\\n\\*\\*Android/)[0].replace(/[#*`]/g,'').trim(); if(body){ document.getElementById('notes').textContent=body; document.getElementById('newcard').hidden=false; } }
apply();
fetch('https://api.github.com/repos/RoboPoudel/thai-home-loan-planner/releases/latest').then(r=>r.json()).then(j=>{ if(j&&j.tag_name){ window.REL=j; meta(); } }).catch(()=>{});
</script>
</body>
</html>
"""


def build():
    qr = (root / "src" / "vendor" / "qrcode.min.js").read_text(encoding="utf-8")
    out = (HTML.replace("{REL}", REL).replace("{PAGE}", PAGE).replace("{QRLIB}", qr)
           .replace("{T}", json.dumps(T, ensure_ascii=False).replace("<", "\\u003c")))
    (root / "site" / "download.html").write_text(out, encoding="utf-8")
    print("site/download.html written,", len(out), "bytes")


if __name__ == "__main__":
    build()
