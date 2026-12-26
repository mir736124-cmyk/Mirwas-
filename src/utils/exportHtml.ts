import type { AppData } from '../types';
import { downloadTextFile } from './storage';

function escapeHtml(text: string): string {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Exports a real, self-contained single HTML file snapshot of Burhan Computer Academy
 * containing all current localStorage records, multilingual switcher (EN/UR/PS),
 * online admission WhatsApp sender, courses, students, fees, attendance, and AI assistant.
 */
export function downloadStandaloneHtmlFile(data: AppData): void {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c');
  const html = `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1.0" />
<title>${escapeHtml(data.settings.centerName)} — Standalone Portal</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:radial-gradient(circle at 15% 10%,#3b1d7a 0%,transparent 45%),radial-gradient(circle at 85% 20%,#0e4f6e 0%,transparent 45%),#06091a;color:#f1f5f9;min-height:100vh;padding:16px 16px 90px}
  .wrap{max-width:1180px;margin:0 auto}
  .glass{background:rgba(16,24,56,.82);border:1px solid rgba(139,92,246,.38);backdrop-filter:blur(16px);border-radius:18px;padding:18px;margin-bottom:16px;box-shadow:0 12px 35px rgba(0,0,0,.45)}
  header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
  h1{font-size:1.55rem;background:linear-gradient(90deg,#60a5fa,#c084fc,#f472b6,#fbbf24);-webkit-background-clip:text;color:transparent}
  .btns{display:flex;flex-wrap:wrap;gap:8px}
  button,a.btn{border:none;border-radius:12px;padding:10px 16px;font-weight:700;cursor:pointer;color:#fff;text-decoration:none;display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#6366f1,#ec4899)}
  .wa{background:linear-gradient(135deg,#10b981,#059669)}
  .cyan{background:linear-gradient(135deg,#0ea5e9,#2563eb)}
  .orange{background:linear-gradient(135deg,#f97316,#ec4899)}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
  .course{border-radius:16px;padding:16px;color:#fff;background:linear-gradient(135deg,#2563eb,#7c3aed);box-shadow:0 8px 24px rgba(0,0,0,.35)}
  table{width:100%;border-collapse:collapse;font-size:.92rem}
  th,td{padding:10px;border-bottom:1px solid rgba(148,163,184,.2);text-align:start}
  input,select{width:100%;padding:10px;border-radius:10px;border:1px solid rgba(129,140,248,.4);background:#0b122b;color:#fff;margin-top:4px;margin-bottom:10px}
  .badge-paid{color:#4ade80;font-weight:700}.badge-unpaid{color:#f87171;font-weight:700}
  .tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
  .tabs button{background:rgba(30,41,89,.9);border:1px solid rgba(129,140,248,.3)}
  .tabs button.active{background:linear-gradient(135deg,#f97316,#ec4899)}
  .ai-fab{position:fixed;right:18px;bottom:18px;border-radius:999px;padding:14px 20px;box-shadow:0 10px 30px rgba(14,165,233,.5)}
</style>
</head>
<body>
<div class="wrap">
  <div class="glass">
    <header>
      <div>
        <h1 id="title">${escapeHtml(data.settings.centerName)}</h1>
        <p style="color:#cbd5e1;font-size:.9rem;margin-top:4px" id="addr">${escapeHtml(data.settings.address)}</p>
      </div>
      <div class="btns">
        <button onclick="setLang('en')">EN</button>
        <button onclick="setLang('ur')">اردو</button>
        <button onclick="setLang('ps')">پښتو</button>
        <a class="btn wa" target="_blank" rel="noreferrer" href="https://wa.me/${escapeHtml(data.settings.whatsappNumber)}">WhatsApp ${escapeHtml(data.settings.whatsappNumber)}</a>
      </div>
    </header>
  </div>
  <div class="tabs" id="tabs"></div>
  <div id="view"></div>
</div>
<button class="ai-fab cyan" onclick="askAiPrompt()">Ask AI</button>
<script>
const STATE = JSON.parse(localStorage.getItem('burhan_standalone_v1') || 'null') || ${safeJson};
let LANG = 'en';
let TAB = 'home';
const save = () => localStorage.setItem('burhan_standalone_v1', JSON.stringify(STATE));
const T = {
  en:{home:'Home',courses:'Courses',admission:'Online Admission',students:'Students',fees:'Fees',attendance:'Attendance',contact:'Contact'},
  ur:{home:'ہوم',courses:'کورسز',admission:'آن لائن داخلہ',students:'طلباء',fees:'فیس',attendance:'حاضری',contact:'رابطہ'},
  ps:{home:'کورپاڼه',courses:'کورسونه',admission:'آنلاین داخله',students:'زده کوونکي',fees:'فیسونه',attendance:'حاضري',contact:'اړیکه'}
};
function setLang(l){LANG=l;document.documentElement.dir=(l==='ur'||l==='ps')?'rtl':'ltr';document.documentElement.lang=l;render();}
function setTab(t){TAB=t;render();}
function renderTabs(){
  const el=document.getElementById('tabs');
  el.innerHTML=Object.keys(T.en).map(k=>'<button class="'+(TAB===k?'active':'')+'" onclick="setTab(\\''+k+'\\')">'+T[LANG][k]+'</button>').join('');
}
function render(){
  renderTabs();
  const v=document.getElementById('view');
  if(TAB==='home'){
    v.innerHTML='<div class="glass"><h2>Welcome to '+STATE.settings.centerName+'</h2><p style="margin:8px 0 14px;color:#cbd5e1">'+STATE.settings.tagline+'</p><div class="btns"><button class="orange" onclick="setTab(\\'admission\\')">Online Admission</button><a class="btn cyan" target="_blank" href="'+STATE.settings.onlineClassLink+'">Join Online Class</a><a class="btn wa" target="_blank" href="'+STATE.settings.whatsappGroupLink+'">WhatsApp Group</a></div></div><div class="grid"><div class="glass"><h3>Students</h3><p style="font-size:2rem;font-weight:800">'+STATE.students.length+'</p></div><div class="glass"><h3>Teachers</h3><p style="font-size:2rem;font-weight:800">'+STATE.teachers.length+'</p></div><div class="glass"><h3>Courses</h3><p style="font-size:2rem;font-weight:800">'+STATE.courses.length+'</p></div></div>';
  } else if(TAB==='courses'){
    v.innerHTML='<div class="grid">'+STATE.courses.map(c=>'<div class="course"><h3>'+c.name+'</h3><p style="margin:6px 0;opacity:.9">'+c.duration+' · Rs '+c.fee+'/mo</p><p style="font-size:.88rem;opacity:.9">'+c.description+'</p></div>').join('')+'</div>';
  } else if(TAB==='admission'){
    v.innerHTML='<div class="glass"><h2>Online Admission</h2><form onsubmit="submitAdm(event)"><label>Student Name<input id="sn" required/></label><label>Father Name<input id="fn" required/></label><label>WhatsApp<input id="wn" required/></label><label>Course<select id="cn">'+STATE.courses.map(c=>'<option>'+c.name+'</option>').join('')+'</select></label><label>Class Time<select id="ct"><option>08:00 AM - 10:00 AM</option><option>10:00 AM - 12:00 PM</option><option>12:00 PM - 02:00 PM</option><option>02:00 PM - 04:00 PM</option><option>04:00 PM - 06:00 PM</option></select></label><button type="submit" class="orange">Submit & Open WhatsApp</button></form></div>';
  } else if(TAB==='students'){
    v.innerHTML='<div class="glass" style="overflow-x:auto"><h2>Students ('+STATE.students.length+')</h2><table><tr><th>Roll No</th><th>Name</th><th>Father</th><th>Course</th><th>Time</th></tr>'+STATE.students.map(s=>'<tr><td>'+s.rollNo+'</td><td>'+s.name+'</td><td>'+s.fatherName+'</td><td>'+s.courseName+'</td><td>'+s.classTime+'</td></tr>').join('')+'</table></div>';
  } else if(TAB==='fees'){
    v.innerHTML='<div class="glass" style="overflow-x:auto"><h2>Fees</h2><table><tr><th>Student</th><th>Month</th><th>Amount</th><th>Status</th><th>Reminder</th></tr>'+STATE.feePayments.map(f=>{const st=STATE.students.find(s=>s.id===f.studentId);const msg=encodeURIComponent('Fee reminder for '+(st?st.name:'Student')+' ('+f.month+'): Rs '+f.amount);return '<tr><td>'+(st?st.name:'')+'</td><td>'+f.month+'</td><td>Rs '+f.amount+'</td><td class="'+(f.status==='Paid'?'badge-paid':'badge-unpaid')+'">'+f.status+'</td><td><a class="btn wa" target="_blank" href="https://wa.me/'+(st?st.fatherWhatsapp:STATE.settings.whatsappNumber)+'?text='+msg+'">WhatsApp</a></td></tr>';}).join('')+'</table></div>';
  } else if(TAB==='attendance'){
    v.innerHTML='<div class="glass" style="overflow-x:auto"><h2>Attendance</h2><table><tr><th>Student</th><th>Date</th><th>Status</th><th>Absent Alert</th></tr>'+STATE.attendance.map(a=>{const st=STATE.students.find(s=>s.id===a.studentId);const msg=encodeURIComponent('Assalamu Alaikum, your son '+(st?st.name:'Student')+' is absent today from Burhan Computer Academy, Pishin. Please contact: '+STATE.settings.whatsappNumber);return '<tr><td>'+(st?st.name:'')+'</td><td>'+a.date+'</td><td>'+a.status+'</td><td>'+(a.status==='Absent'?'<a class="btn wa" target="_blank" href="https://wa.me/'+(st?st.fatherWhatsapp:STATE.settings.whatsappNumber)+'?text='+msg+'">Send</a>':'—')+'</td></tr>';}).join('')+'</table></div>';
  } else {
    v.innerHTML='<div class="glass"><h2>Contact</h2><p style="margin:8px 0">'+STATE.settings.address+'</p><a class="btn wa" target="_blank" href="https://wa.me/'+STATE.settings.whatsappNumber+'">WhatsApp '+STATE.settings.whatsappNumber+'</a> <a class="btn cyan" target="_blank" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(STATE.settings.address)+'">Google Maps</a></div>';
  }
}
function submitAdm(e){
  e.preventDefault();
  const s={id:'s-'+Date.now(),rollNo:'BCA-'+Math.floor(1000+Math.random()*9000),name:sn.value,fatherName:fn.value,fatherWhatsapp:wn.value,studentPhone:wn.value,courseId:'c-custom',courseName:cn.value,classTime:ct.value,admissionDate:new Date().toISOString().slice(0,10),status:'New Admission',totalFee:36000};
  STATE.students.unshift(s);save();
  const msg=encodeURIComponent('New Online Admission\\nName: '+s.name+'\\nFather: '+s.fatherName+'\\nWhatsApp: '+s.fatherWhatsapp+'\\nCourse: '+s.courseName+'\\nTime: '+s.classTime);
  const a=document.createElement('a');a.href='https://wa.me/'+STATE.settings.whatsappNumber+'?text='+msg;a.target='_blank';a.rel='noreferrer';a.click();
  setTab('students');
}
function askAiPrompt(){
  const q=prompt('Ask Burhan Computer Academy AI (courses, fees, location, admission, whatsapp):');
  if(!q)return;
  const l=q.toLowerCase();
  if(l.includes('fee')) alert('Fees range from Rs 2,500 to Rs 5,500 per month.');
  else if(l.includes('course')) alert('Courses: '+STATE.courses.map(c=>c.name).join(', '));
  else if(l.includes('location')||l.includes('address')) alert(STATE.settings.address);
  else alert('Contact us on WhatsApp: '+STATE.settings.whatsappNumber);
}
render();
</script>
</body>
</html>`;
  downloadTextFile('burhan-computer-academy-single.html', html, 'text/html;charset=utf-8');
}
