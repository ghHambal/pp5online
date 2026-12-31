const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/api-C0Nj2Cmh.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/prayer-face-enrollment-flow-D3Z5ZCfQ.js","assets/ui-CUsAEER3.js","assets/prayer-face-DTsFdvqA.js","assets/asr-prayer.js_v_10.22-DNBtio3P.js","assets/prayer-face.js_v_10.22-BeorKyKM.js","assets/scan-methods-BjQdjal_.js","assets/views-DdRJWauT.js","assets/leave-monitor.js_v_10.18-BYHc6IqL.js","assets/leave-time-CrS9gT63.js","assets/teacher-views-BetX4UHd.js","assets/academic-term-switcher-CUxLpy7p.js","assets/sync-BkfW4KQM.js","assets/print-overlay-BVfxEd6n.js","assets/teacher-views-utils-R7r9WiJ2.js","assets/vocational-moral-ByXVxJ99.js","assets/teacher-views-classes-TXNGZMLL.js","assets/browser-JP79f-a9.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/pp5-doc-eDJURT1P.js","assets/score-display-EKXBehKd.js","assets/storage-CuUjCgvI.js","assets/ai-prompt-gate-D6R7FVed.js","assets/teacher-views-grades-CLPgylsf.js","assets/score-qr-scanner-JY1-Vtzl.js","assets/student-face-scan-BIXnhHta.js","assets/teacher-views-attendance-DtGmIE9E.js","assets/confetti-loader-BAN5Lv-C.js","assets/workload-scheduler-C9WpzjbH.js","assets/import-lgUWS9Pr.js","assets/theme-D09NJWAW.js","assets/anti-pull-refresh-BGrI1pMY.js","assets/feature-hub.js_v_10.22-DeQwb3An.js","assets/sports-portals.js_v_10.22-D34kMH_q.js","assets/sports-awards-admin-6oCPrlSb.js","assets/feature-hub.js_v_10.22-DiuR6F_a.js"])))=>i.map(i=>d[i]);
import{a as qa,_ as $t,g as Re}from"./ui-CUsAEER3.js";import{b as dt,b4 as Ba,da as Ta,dl as zt,dm as Ma,dn as Na,L as oa,dp as Da}from"./api-C0Nj2Cmh.js";import{i as Et,g as Qt,c as Pa,b as Aa,d as Ra,f as Lt,r as Fa}from"./score-display-EKXBehKd.js";import{c as la,d as Ha,s as da,e as Oa,f as kt,h as za,i as Qa,j as Ga,k as Va,l as Wa,m as Ya,n as Ua,b as Rt,o as Ka,p as Ja,q as ia,r as Za,u as ca,t as ua,v as Xa,w as es,x as ts,y as Gt,z as Vt,A as as,B as Wt,C as Yt,D as Nt,E as ss,F as rs,G as ns,H as os,I as ls,J as ma,K as ds,L as is,M as cs,N as us,O as pa,P as ms,Q as xa,R as ba,S as ps,T as xs,U as bs}from"./student-api-_xXgDgs2.js";import{getMyStudentLeaveRequests as gs,submitStudentLeaveRequest as fs}from"./student-leave-api-nEj5qkSI.js";import{o as ys}from"./student-leave-proof-viewer-C2jE67Pm.js";import{submitStudentPasswordResetRequest as hs}from"./student-password-reset-api-Ath5foA7.js";import{g as vs}from"./theme-D09NJWAW.js";import{i as Ft}from"./skill-groups-BY1NTbf4.js";import{_htmlEsc as lt,_dateInputValue as ga,_currentWeek as ws,applyReadingGradesFromConfig as _s,_readingGrade as $s,renderIconTile as ot}from"./teacher-views-utils-R7r9WiJ2.js";import{getQuizzesForStudentClass as fa,getMyQuizFinalizations as ya,getLatestQuizAttempt as ha,rpcStartAttempt as va}from"./quiz-api-D0bxCbKl.js";import{f as Ss}from"./leave-time-CrS9gT63.js";import{uploadAssignmentFile as ks}from"./storage-CuUjCgvI.js";import{s as Ge}from"./supabase-BV-W2lsh.js";import{b as Es}from"./browser-JP79f-a9.js";import{g as Ls,Q as Cs,R as Is}from"./regrade-menu-window-DuuFB9GJ.js";import{e as js,o as Ut}from"./certificate-engine-Bn4Xdc-e.js";import{o as qs,c as Bs,a as Kt,r as Ts}from"./academic-term-switcher-CUxLpy7p.js";import{P as Ct,s as Ms,a as Jt,g as Ns,p as Ds,l as Ps,b as As,r as yt,m as Rs,c as Fs,d as wa}from"./prayer-face.js_v_10.22-BeorKyKM.js";import{s as Hs,g as Zt}from"./prayer-camera.js_v_10.22-DrFMneER.js";import{a as It}from"./scan-methods-BjQdjal_.js";import"./supabase-errors-BniCCodr.js";import"./assignment-annotations-api-Y9qfMpYa.js";import"./print-overlay-BVfxEd6n.js";const jt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function _a(e){if(!e)return"";if(e.image_review_error)return'<p class="text-xs text-amber-700 mt-2">เปิดผลตรวจแบบเขียนไม่สำเร็จ กรุณาโหลดหน้าใหม่เพื่อลองอีกครั้ง</p>';const t=e.image_reviews??[];return t.length?`<div class="mt-3 rounded-xl border border-indigo-100 bg-indigo-50 p-3"><p class="text-xs font-bold text-indigo-700 mb-2">✍️ งานที่ครูตรวจแล้ว</p>${t.map(n=>`<div class="mb-3 last:mb-0"><p class="text-xs text-indigo-700 mb-1">${new Date(n.source_submitted_at).getTime()===new Date(e.submitted_at).getTime()&&(e.file_urls??[]).some(c=>c.url===n.source_url)?"ผลตรวจงานรอบปัจจุบัน":"ผลตรวจงานรอบก่อน"} · ${jt(new Date(n.source_submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}))}</p><a href="${jt(n.image_url)}" target="_blank" rel="noopener" class="block"><img src="${jt(n.image_url)}" alt="งานที่ครูเขียนตรวจแล้ว" loading="lazy" class="max-h-64 w-full object-contain rounded-lg bg-white"><span class="block text-xs font-bold text-indigo-700 mt-1">เปิดดูฉบับตรวจ ↗</span></a></div>`).join("")}</div>`:""}const Os="10.22.1301",qt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);async function $a(e){var D;(D=document.getElementById("my-certificates-modal"))==null||D.remove();const t=document.body.style.overflow;document.body.style.overflow="hidden";const n=document.createElement("div");n.id="my-certificates-modal",n.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade",n.innerHTML=`
    <div class="h-14 flex items-center gap-3 px-4 border-b border-gray-200 bg-white shadow-sm flex-shrink-0">
      <span class="text-xl">🎖️</span>
      <h2 class="text-sm font-bold text-gray-800 flex-1">เกียรติบัตรของฉัน</h2>
      <button type="button" data-mycert-close class="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 text-lg">✕</button>
    </div>
    <div id="my-certificates-body" class="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
      <p class="text-sm text-gray-400 text-center py-16">⏳ กำลังโหลด...</p>
    </div>`;const a=()=>{document.removeEventListener("keydown",c),document.body.style.overflow=t,n.remove()},c=l=>{l.key==="Escape"&&a()};document.addEventListener("keydown",c),document.body.appendChild(n),n.querySelector("[data-mycert-close]").addEventListener("click",a);const u=n.querySelector("#my-certificates-body"),x=[];(await js(e.id).catch(()=>[])).forEach(l=>x.push({key:`central-${l.id}`,emoji:"🏅",title:l.title||"เกียรติบัตร",sub:new Date(l.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),onOpen:()=>Ut({layout:l.layout_snapshot,variables:{name:e.full_name,date:new Date(l.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),no:l.certificate_no,...l.variables},docTitle:l.title})}));const _=await la(e.main_room).catch(()=>null),N=_&&Number(_.head_student_id)===Number(e.id),G=_&&Number(_.vice_head_student_id)===Number(e.id),R=N?_==null?void 0:_.head_cert_url:G?_==null?void 0:_.vice_head_cert_url:null;R&&x.push({key:"classroom-leader",emoji:"👑",title:`เกียรติบัตรแต่งตั้ง${N?"หัวหน้าห้อง":"รองหัวหน้าห้อง"}`,sub:"ประจำชั้นปีการศึกษานี้",onOpen:()=>window.open(R,"_blank")});try{const{data:l}=await Ge.from("events").select("id, status").order("academic_year",{ascending:!1}).order("created_at",{ascending:!1}).limit(1).maybeSingle();if(l){const[p,E]=await Promise.all([Ge.rpc("get_my_sports_eligibility",{p_event:l.id}).then(m=>m.error?null:m.data).catch(()=>null),Ge.rpc("get_my_sports_certificates",{p_event:l.id}).then(m=>m.error?[]:m.data??[]).catch(()=>[])]);(Array.isArray(E)?E:[]).forEach(m=>{const q=m.certificate_kind==="outstanding";x.push({key:`sports-${m.certificate_kind||"medal"}-${m.id}`,emoji:q?"🏆":"🏅",title:m.title||`เกียรติบัตร${m.medal_label?` · ${m.medal_label}`:""}`,sub:q?`นักกีฬาดีเด่น · ${m.sport_name||"กีฬาสี"}`:`${m.sport_name||"รายการแข่งขัน"} · สี${m.color||""}`,onOpen:()=>Ut({layout:m.layout,variables:{name:e.full_name,date:new Date(m.awarded_at||Date.now()).toLocaleDateString("th-TH",{dateStyle:"long"}),no:m.certificate_no,...m.variables||{}},docTitle:m.title},qa)})}),p!=null&&p.eligible&&(p!=null&&p.certificate_url)&&x.push({key:"sports-color",emoji:"🎖️",title:"เกียรติบัตรกีฬาสี",sub:`ทีมสี${e.house_color??""}`,onOpen:()=>window.open(p.certificate_url,"_blank")})}}catch{}x.push({key:"azfutsal",emoji:"⚽",title:"เกียรติบัตรฟุตซอล AZFUTSALCUP",sub:"เปิดดูในระบบฟุตซอล (ถ้ามี)",onOpen:()=>qs(e.student_code)}),u.innerHTML=x.length?`
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      ${x.map(l=>`
        <div data-key="${qt(l.key)}" class="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm ${l.onOpen?"cursor-pointer hover:shadow-md hover:border-amber-300 active:scale-[0.98] transition":""}">
          <div class="text-3xl mb-2">${l.emoji}</div>
          <p class="text-xs font-bold text-gray-800 leading-snug">${qt(l.title)}</p>
          <p class="text-[10px] text-gray-500 mt-1">${qt(l.sub||"")}</p>
          ${l.onOpen?'<p class="text-[10px] text-indigo-600 mt-2 font-bold">กดเพื่อเปิด / บันทึก PDF</p>':""}
        </div>`).join("")}
    </div>
  `:'<p class="text-sm text-gray-400 text-center py-16">ยังไม่มีเกียรติบัตร</p>',x.forEach(l=>{var p;l.onOpen&&((p=u.querySelector(`[data-key="${CSS.escape(l.key)}"]`))==null||p.addEventListener("click",l.onOpen))})}async function zs(e,{returnLabel:t="เรียบร้อย · กลับหน้าโปรไฟล์",onSuccess:n=null}={}){var p,E;(p=document.getElementById("student-attendance-checkin-modal"))==null||p.remove();const a=document.createElement("div");a.id="student-attendance-checkin-modal",a.className="fixed inset-0 z-[320] flex items-center justify-center bg-slate-950/75 p-4",a.innerHTML=`
    <section class="w-full max-w-md overflow-hidden rounded-3xl border border-[var(--line-soft,#f3f4f6)] bg-[var(--surface,#ffffff)] shadow-2xl">
      <header class="flex items-center justify-between gap-3 border-b border-[var(--line-soft,#f3f4f6)] px-5 py-4">
        <div class="min-w-0 text-left"><h3 class="text-base font-extrabold text-[var(--ink,#111827)]">สแกน QR เช็กชื่อ</h3>
          <p data-student-name class="mt-1 truncate text-sm text-[var(--muted,#4b5563)]"></p></div>
        <button type="button" data-close class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-2xl text-[var(--muted,#6b7280)] hover:bg-[var(--surface-2,#f3f4f6)]" aria-label="ปิด">×</button>
      </header>
      <div data-scan-stage class="p-5 text-center">
        <div id="student-attendance-camera" class="mx-auto min-h-64 w-full overflow-hidden rounded-2xl bg-gray-950"></div>
        <p data-message role="status" aria-live="polite" class="mt-3 text-sm font-semibold text-[var(--ink-2,#374151)]">กำลังขอเปิดกล้อง...</p>
        <button type="button" data-retry class="mt-3 hidden min-h-11 w-full rounded-xl bg-[var(--primary,#047857)] px-4 text-sm font-bold text-white hover:opacity-95">ลองเปิดกล้องอีกครั้ง</button>
        <button type="button" data-close class="mt-3 min-h-11 w-full rounded-xl border border-[var(--line,#e5e7eb)] px-4 text-sm font-bold text-[var(--ink-2,#374151)] hover:bg-[var(--surface-2,#f9fafb)]">ปิดกล้อง</button>
      </div>
      <div data-result role="status" aria-live="assertive" class="hidden p-6 text-center">
        <div data-result-icon class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--ok-soft,#d1fae5)] text-5xl font-black text-[var(--ok,#065f46)]">✓</div>
        <h4 data-result-title class="mt-4 text-2xl font-extrabold text-[var(--ok,#064e3b)]">เช็กชื่อสำเร็จ</h4>
        <p data-result-message class="mt-2 text-sm leading-relaxed text-[var(--ink-2,#374151)]"></p>
        <p data-result-detail class="mt-3 rounded-xl bg-[var(--ok-soft,#ecfdf5)] px-4 py-3 text-sm font-semibold text-[var(--ok,#064e3b)]"></p>
        <button type="button" data-close data-return-btn class="mt-5 min-h-12 w-full rounded-xl bg-[var(--primary,#047857)] px-4 text-sm font-extrabold text-white hover:opacity-95">เรียบร้อย</button>
      </div>
    </div>`,document.body.appendChild(a);const c=a.querySelector("[data-return-btn]");c&&(c.textContent=t);const u=a.querySelector("[data-student-name]");u&&(u.textContent=(e==null?void 0:e.full_name)||"สแกน QR ที่ครูแสดง");let x=null,g=!1,_=!1;const N=b=>{var m;if(b){try{Promise.resolve(b.stop()).catch(()=>{})}catch{}try{(m=b.clear)==null||m.call(b)}catch{}}},G=()=>{if(_)return;_=!0;const b=x;x=null,a.remove(),N(b)};a.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",G)),a.addEventListener("click",b=>{b.target===a&&G()});const R=b=>{const m=a.querySelector("[data-scan-stage]"),q=a.querySelector("[data-result]"),C=a.querySelector("[data-result-icon]"),I=a.querySelector("[data-result-title]"),z=a.querySelector("[data-result-message]"),te=a.querySelector("[data-result-detail]"),de=(b==null?void 0:b.status)==="status_preserved",we=(b==null?void 0:b.status)==="already_checked_in",ce=(b==null?void 0:b.duty_type)&&["assembly","dhuhr","asr"].includes(b.duty_type),Ie=!!(b!=null&&b.activity_id);if(m&&m.classList.add("hidden"),q&&q.classList.remove("hidden"),de?(C.className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--gold-soft,#fef3c7)] text-5xl font-black text-[var(--gold-ink,#92400e)]",C.textContent="✓",I.className="mt-4 text-2xl font-extrabold text-[var(--gold-ink,#78350f)]",I.textContent=ce?"รับการเช็คอินแล้ว":Ie?"รับการเช็คชื่อกิจกรรมแล้ว":"รับการสแกนแล้ว",z.textContent=ce?`ระบบคงสถานะเวรเดิมที่ผู้ดูแลบันทึกไว้ (${b.attendance_status||"มีสถานะแล้ว"})`:Ie?"ระบบบันทึกการเข้าร่วมกิจกรรมนี้ไว้แล้ว":"ระบบคงสถานะเช็กชื่อเดิมที่ครูกำหนดไว้ ไม่ได้เปลี่ยนเป็น “มาเรียน”",te.className="mt-3 rounded-xl bg-[var(--gold-soft,#fffbeb)] px-4 py-3 text-sm font-semibold text-[var(--gold-ink,#78350f)]"):(C.className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--ok-soft,#d1fae5)] text-5xl font-black text-[var(--ok,#065f46)]",I.className="mt-4 text-2xl font-extrabold text-[var(--ok,#064e3b)]",I.textContent=ce?we?"เช็คอินเวรแล้ว":"เช็คอินเวรสำเร็จ":Ie?we?"เช็คชื่อกิจกรรมแล้ว":"เช็คชื่อกิจกรรมสำเร็จ":we?"เช็กชื่อเรียบร้อยแล้ว":"เช็กชื่อสำเร็จ",z.textContent=ce?we?"ระบบบันทึกการปฏิบัติงานของคุณไว้แล้ว":"ระบบบันทึกสถานะมาปฏิบัติงานของคุณเรียบร้อยแล้ว":Ie?we?"ระบบบันทึกการเข้าร่วมกิจกรรมของคุณไว้แล้ว":"ระบบบันทึกการเข้าร่วมกิจกรรมของคุณเรียบร้อยแล้ว":we?"ระบบบันทึกชื่อของคุณไว้แล้ว":"ระบบบันทึกสถานะมาเรียนของคุณเรียบร้อยแล้ว",te.className="mt-3 rounded-xl bg-[var(--ok-soft,#ecfdf5)] px-4 py-3 text-sm font-semibold text-[var(--ok,#064e3b)]"),ce){const De={assembly:"กิจกรรมเข้าแถว",dhuhr:"เวรช่วงละหมาดดุฮรี",asr:"เวรช่วงละหมาดอัศรี"},Be=b.duty_date?new Date(`${b.duty_date}T00:00:00`):null;te.textContent=[De[b.duty_type],Be&&!Number.isNaN(Be.getTime())?Be.toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"}):""].filter(Boolean).join(" · ");return}if(Ie){const De=b.activity_date?new Date(`${b.activity_date}T00:00:00`):null;te.textContent=[b.activity_title,De&&!Number.isNaN(De.getTime())?De.toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"}):""].filter(Boolean).join(" · ");return}const Me=Array.isArray(b==null?void 0:b.session_numbers)?b.session_numbers.length:0,Ve=String((b==null?void 0:b.class_name)??"").trim();te.textContent=[Ve,Me?`บันทึก ${Me} คาบ`:"บันทึกการเช็กชื่อแล้ว"].filter(Boolean).join(" · ")},D=async b=>{var de;if(g||_)return;const m=String(b??"").trim(),q=m.match(/^PP5ATT:([0-9a-f-]{36})$/i),C=m.match(/^PP5CDUTY:([0-9a-f-]{36})$/i),I=m.match(/^PP5CACT:([0-9a-f-]{36})$/i),z=a.querySelector("[data-message]");if(!q&&!C&&!I){z&&(z.textContent="QR นี้ไม่ใช่ QR เช็กชื่อหรือเช็คอินเวร/กิจกรรมของ ปพ.5 กรุณาสแกน QR ที่ผู้ดูแลแสดง");return}g=!0,z&&(z.textContent="สแกนแล้ว · กำลังบันทึกการเช็คอิน...");const te=x;x=null,N(te);try{const{data:we,error:ce}=I?await Ge.rpc("submit_council_activity_qr_checkin",{p_token:I[1]}):C?await Ge.rpc("submit_council_daily_duty_qr_checkin",{p_token:C[1]}):await Ge.rpc("submit_attendance_qr_checkin",{p_token:q[1]});if(ce)throw ce;typeof n=="function"&&n(we),_||R(we)}catch(we){if(g=!1,_)return;z&&(z.textContent="เช็กชื่อไม่สำเร็จ: "+Zt(we)),(de=a.querySelector("[data-retry]"))==null||de.classList.remove("hidden")}},l=async()=>{if(_||g)return;const b=a.querySelector("[data-message]"),m=a.querySelector("[data-retry]");b&&(b.textContent="กำลังขอเปิดกล้อง..."),m==null||m.classList.add("hidden");try{const q=await Hs("student-attendance-camera",D);_||g?N(q):(x=q,b&&(b.textContent="เปิดกล้องแล้ว · เล็งไปที่ QR เช็กชื่อ เวร หรือกิจกรรมที่ผู้ดูแลแสดง"))}catch(q){if(_)return;b&&(b.textContent="เปิดกล้องไม่สำเร็จ: "+Zt(q)),m==null||m.classList.remove("hidden")}};(E=a.querySelector("[data-retry]"))==null||E.addEventListener("click",l),await l()}const Ze=e=>(e??"").replace(/\/\d+/,"").trim(),gt=e=>!e.mySubmission||e.mySubmission.status==="rejected",W=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Te(e,t){if(t!==void 0&&t!==window._pp5StudentNavigationToken)return;const n=document.getElementById("stu-content")||document.getElementById("main-content");n&&(n.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${e}</div>`)}function F(e,t="info"){const n={success:"bg-emerald-500",error:"bg-red-500",warning:"bg-amber-500",info:"bg-indigo-500"},a=document.createElement("div");a.className=`fixed top-4 left-1/2 -translate-x-1/2 z-[999] px-4 py-2.5 rounded-xl text-white text-sm
                 font-medium shadow-lg ${n[t]??n.info} transition-all`,a.textContent=e,document.body.appendChild(a),setTimeout(()=>a.remove(),2800)}const Qs={present:"ม",absent:"ข",late:"ส",sick:"ป",excused:"ก"},Gs={present:"bg-emerald-50 text-emerald-700",absent:"bg-red-50 text-red-600",late:"bg-amber-50 text-amber-700",sick:"bg-blue-50 text-blue-600",excused:"bg-purple-50 text-purple-600"},pt={pending:{label:"รอดำเนินการ",cls:"bg-amber-50 text-amber-700 border-amber-200"},approved:{label:"อนุมัติแล้ว",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},rejected:{label:"ปฏิเสธ",cls:"bg-red-50 text-red-600 border-red-200"}},St=["อา","จ","อ","พ","พฤ","ศ","ส"],ft={pray:{label:"/",score:2,cls:"bg-emerald-50 text-emerald-700 border-emerald-100",title:"ละหมาด"},absent:{label:"X",score:0,cls:"bg-red-50 text-red-600 border-red-100",title:"ขาดละหมาด"},usor:{label:"U",score:2,cls:"bg-purple-50 text-purple-600 border-purple-100",title:"อูโซร"},followed:{label:"-",score:1,cls:"bg-blue-50 text-blue-600 border-blue-100",title:"ติดตามแล้ว"},avoid:{label:"N",score:-1,cls:"bg-orange-50 text-orange-600 border-orange-100",title:"หลีกเลี่ยง"}},Bt=[{id:"musolla_male",label:"มูซอลลาชาย",detail:"ม.1 - ม.5 ชาย",icon:"🕌",genders:["ชาย"]},{id:"masjid_kuwait",label:"มัสยิดคูเวต",detail:"ม.6, ปวช. ชาย",icon:"🕌",genders:["ชาย"]},{id:"musolla_female_1",label:"มูซอลลาหญิง 1",detail:"โรงอาหาร",icon:"🕌",genders:["หญิง"]},{id:"musolla_female_2",label:"มูซอลลาหญิง 2",detail:"อาคาร 5",icon:"🕌",genders:["หญิง"]}];function Vs(e){if(e!=null&&e.teacher_code)return Bt;const t=String((e==null?void 0:e.gender)||"").trim(),n=Bt.filter(a=>a.genders.includes(t));return n.length?n:Bt}function Ws(e){const t=String((e==null?void 0:e.main_room)||"").replace(/\s+/g,"").trim();if(!t)return{grade:null,isVoc:!1};const n=t.match(/^ม\.?([1-6])/);return{grade:n?parseInt(n[1],10):null,isVoc:t.startsWith("ปวช")}}function Ys(e,t){if(String((e==null?void 0:e.gender)||"").trim()!=="ชาย")return"";const{grade:n,isVoc:a}=Ws(e),c=t==="musolla_male",u=t==="masjid_kuwait";return!c&&!u?"":u&&!(n===6||a)?"นักเรียนชาย ม.1 - ม.5 ต้องสแกนที่มูซอลลาชาย ไม่สามารถบันทึกที่มัสยิดคูเวตได้":c&&!(n>=1&&n<=5)?"นักเรียนชาย ม.6 และ ปวช. ต้องสแกนที่มัสยิดคูเวต ไม่สามารถบันทึกที่มูซอลลาชายได้":""}function Xt(e){const n=(/^#[0-9a-f]{6}$/i.test(String(e??""))?e:"#059669").slice(1);return{r:parseInt(n.slice(0,2),16),g:parseInt(n.slice(2,4),16),b:parseInt(n.slice(4,6),16)}}function Us({r:e,g:t,b:n}){return"#"+[e,t,n].map(a=>Math.max(0,Math.min(255,Math.round(a))).toString(16).padStart(2,"0")).join("")}function ht(e,t,n){const a=Xt(e),c=Xt(t);return Us({r:a.r+(c.r-a.r)*n,g:a.g+(c.g-a.g)*n,b:a.b+(c.b-a.b)*n})}function mt(e){if(!e)return"—";const t=new Date(e);return`${t.getDate()}/${t.getMonth()+1}/${t.getFullYear()+543}`}function Tt(e){if(!e)return"";const t=new Date(e),n=new Date;t.setHours(0,0,0,0),n.setHours(0,0,0,0);const a=Math.round((t-n)/864e5);return a>1?`อีก ${a} วัน`:a===1?"พรุ่งนี้":a===0?"วันนี้":a===-1?"เมื่อวาน":`ผ่านมาแล้ว ${Math.abs(a)} วัน`}function Ks(e){var c,u,x;const t=((c=e.master_subjects)==null?void 0:c.subject_group)??"",n=e.skill_group??"";return(((x=(u=e.master_subjects)==null?void 0:u.teachers)==null?void 0:x.category)??"")==="ศาสนา"||t==="AGM"||t==="AGMVOC"?{bg:"bg-amber-50",border:"border-amber-200",text:"text-amber-800",tag:"bg-amber-100 text-amber-700",accent:"border-l-amber-400"}:t==="ACDMVOC"||n==="สามัญปวช"?{bg:"bg-purple-50",border:"border-purple-200",text:"text-purple-800",tag:"bg-purple-100 text-purple-700",accent:"border-l-purple-400"}:n==="ภาษา"?{bg:"bg-blue-50",border:"border-blue-200",text:"text-blue-800",tag:"bg-blue-100 text-blue-700",accent:"border-l-blue-400"}:Ft(n)?{bg:"bg-emerald-50",border:"border-emerald-200",text:"text-emerald-800",tag:"bg-emerald-100 text-emerald-700",accent:"border-l-emerald-400"}:n==="วิชาการ"?{bg:"bg-orange-50",border:"border-orange-200",text:"text-orange-800",tag:"bg-orange-100 text-orange-700",accent:"border-l-orange-400"}:{bg:"bg-gray-50",border:"border-gray-200",text:"text-gray-800",tag:"bg-gray-100 text-gray-600",accent:"border-l-gray-300"}}function Js(e,t={}){var _,N,G;const n=((_=e.master_subjects)==null?void 0:_.subject_group)??"",a=e.skill_group??"",c=((G=(N=e.master_subjects)==null?void 0:N.teachers)==null?void 0:G.category)??"",u=c==="ศาสนา"||n==="AGM"||n==="AGMVOC"?t.teacherReligionColor||"#b45309":n==="ACDMVOC"||a==="สามัญปวช"?t.teacherVocColor||"#7c3aed":a==="ภาษา"?t.teacherLanguageColor||"#2563eb":Ft(a)?t.teacherLifeColor||"#059669":a==="วิชาการ"?t.teacherAcademicColor||"#ea580c":t.teacherDefaultColor||"#059669",x=c==="ศาสนา"||n==="AGM"||n==="AGMVOC"?n==="AGMVOC"?"กลุ่มวิชาศาสนา ปวช":"กลุ่มวิชาศาสนา":n==="ACDMVOC"||a==="สามัญปวช"?"กลุ่มสามัญ ปวช":a?`กลุ่มทักษะ: ${a}`:"กลุ่มวิชาสามัญ",g=x.replace("กลุ่มทักษะ: ","");return{color:u,label:x,short:g,bg:ht(u,"#ffffff",.9),badgeBg:ht(u,"#ffffff",.86),border:ht(u,"#ffffff",.35),text:ht(u,"#000000",.35)}}function Mt(e=0){const t=new Date,n=t.getDay(),a=new Date(t);a.setDate(t.getDate()-(n===0?6:n-1)),a.setDate(a.getDate()+e*7);const c=new Date(a);c.setDate(a.getDate()-1);const u={};u[0]=c;for(let x=1;x<=7;x++){const g=new Date(a);g.setDate(a.getDate()+x-1),u[x]=g}return u}function vt(e){return`${e.getDate()}/${e.getMonth()+1}/${e.getFullYear()+543}`}const Dt="12:20",ea="12:50",Zs="13:05",Xs=60;function ct(e,t){const a=String(e||t||"").trim().match(/^(\d{1,2}):(\d{2})$/);if(!a)return ct(t,Dt);const c=Math.max(0,Math.min(23,parseInt(a[1],10))),u=Math.max(0,Math.min(59,parseInt(a[2],10)));return c*60+u}function wt(e){const t=(e%1440+1440)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function ut(e){return String(e||"").split(/[\s,]+/).map(t=>t.trim()).filter(Boolean)}function ta(e,t=!1){return e==null||e===""?t:["1","true","yes","on"].includes(String(e).trim().toLowerCase())}function er(e,t={}){return String(e||"").trim()==="หญิง"?ta(t.prayerSameRoomGuardFemaleEnabled,!1):ta(t.prayerSameRoomGuardMaleEnabled,!0)}function aa(e){return String(e||"").replace(/\s+/g,"").trim()}function Sa(e,t={}){return e!=null&&e.student_code?ut(t.prayerExtendedScannerStudents).includes(String(e.student_code).trim()):!1}function ka(e,t={}){if(!(e!=null&&e.student_code)||!e.can_scan_prayer)return!1;const n=String(e.student_code).trim(),a=ut(t.prayerScannerSun),c=ut(t.prayerScannerMon),u=ut(t.prayerScannerTue),x=ut(t.prayerScannerWed),g=ut(t.prayerScannerThu);if(!(a.includes(n)||c.includes(n)||u.includes(n)||x.includes(n)||g.includes(n)))return!0;const N=new Date().getDay();return!!(N===0&&a.includes(n)||N===1&&c.includes(n)||N===2&&u.includes(n)||N===3&&x.includes(n)||N===4&&g.includes(n))}function Ht(e={},t=!1){const a=["Sun","Mon","Tue","Wed","Thu"][new Date().getDay()],c=a?e[`prayerScan${a}StartTime`]:null,u=a?e[`prayerScan${a}EndTime`]:null;if(c&&u){const G=ct(c,Dt),R=ct(u,ea);return{start:G,end:R,startLabel:wt(G),endLabel:wt(R)}}const x=ct(e.prayerScanStartTime,Dt),g=ct(e.prayerScanEndTime,ea),_=ct(e.prayerScanExtendedEndTime,Zs),N=t?_:g;return{start:x,end:N,startLabel:wt(x),endLabel:wt(N)}}function bt(e={},t=!1){const n=new Date,a=n.getHours(),c=n.getMinutes(),u=a*60+c,{start:x,end:g}=Ht(e,t);return g<x?u>=x||u<=g:u>=x&&u<=g}function tr(e={},t=!1){const n=new Date,a=n.getHours()*3600+n.getMinutes()*60+n.getSeconds(),{start:c,end:u}=Ht(e,t),x=c*60;let g=u*60,_=a;return u<c&&_<x&&(_+=86400),u<c&&(g+=86400),Math.max(0,g-_)}function ar(e){const t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function rt(e){var x,g;let t=e.getFullYear();const n=((x=window._pp5SystemCfg)==null?void 0:x.academicYear)||((g=window._pp5SystemCfg)==null?void 0:g.academic_year)||2569,a=parseInt(n)-543;(t>2030||t<2024)&&(t=a);const c=String(e.getMonth()+1).padStart(2,"0"),u=String(e.getDate()).padStart(2,"0");return`${t}-${c}-${u}`}function Ea(e,t=[]){const n=t.map(x=>x.check_date).filter(Boolean).sort()[0],a=e||n||new Date().toISOString().slice(0,10),c=new Date(a);c.setHours(0,0,0,0);const u=c.getDay();return u&&c.setDate(c.getDate()-u),Array.from({length:20},(x,g)=>{const _=Array.from({length:5},(N,G)=>{const R=new Date(c);return R.setDate(c.getDate()+g*7+G),{date:R,ds:rt(R),day:St[G]}});return{n:g+1,days:_}})}function sa(e,t){const n=Object.fromEntries((t??[]).map(a=>[a.column_id,a.score]));return(e??[]).map(a=>({...a,score:n[a.id]??null}))}async function Rr(e,t){var je,Le,oe,_e,he,et;Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`,t);const[n,a,c,u,x,g,_,N,G,R,D]=await Promise.all([kt(e.id).catch(()=>[]),Rt(e.id).catch(()=>[]),ma(e.id).catch(()=>({linked:[],unlinked:[]})),ds(e.id).catch(()=>[]),is(e.id).catch(v=>(console.error("[student GPA] โหลดเกรดเฉลี่ยไม่สำเร็จ",v),{samai:[],sasana:[],error:Re(v)})),dt().catch(()=>({})),la(e.main_room).catch(()=>null),ua(e.id).catch(()=>[]),(je=window._pp5StudentAcademicTerms)!=null&&je.length?Promise.resolve(window._pp5StudentAcademicTerms):oa().catch(()=>[]),Ge.rpc("asr_prayer_my_access").then(({data:v,error:L})=>L?null:v).catch(()=>null),Ge.rpc("tfb_my_access").then(({data:v,error:L})=>L?null:v).catch(()=>null)]);window._pp5AsrPrayerAccess=R,window._pp5TfbAccess=D;const l=!!(D!=null&&D.student_visible||D!=null&&D.has_complaints),p=Bs(G,g),E=Kt({academic_year:Number(g.academicYear??g.academic_year??2568),semester:Number(g.semester??1)});let b=E;try{const v=localStorage.getItem(`pp5_student_score_term_${e==null?void 0:e.id}`);p.some(L=>Kt(L)===v)&&(b=v)}catch{}const m=N.filter(gt).sort((v,L)=>(v.due_at?new Date(v.due_at).getTime():1/0)-(L.due_at?new Date(L.due_at).getTime():1/0)),q=a.filter(v=>v.status==="pending"),C=a.slice(0,3),I=Sa(e,g),z=await Promise.all(n.map(v=>fa(v.id,e.id).catch(()=>[]))),te=n.flatMap((v,L)=>(z[L]??[]).map(T=>({...T,_class:v}))),de=await ya(te.map(v=>v.id),e.id).catch(()=>new Set),we=te.filter(v=>{const L=v.attempts.some($e=>$e.status==="in_progress"),T=v.status==="closed"&&v.makeupAccess&&Date.now()>=new Date(v.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(v.makeupAccess.closes_at).getTime();if(v.status!=="started"&&!(v.status==="closed"&&(T||L))||de.has(v.id))return!1;const U=v.attempts.filter($e=>$e.status==="submitted"||$e.status==="terminated_violation").length;return!(v.attempts.length&&v.attempts[v.attempts.length-1].status==="terminated_violation")&&U<v.max_attempts}),ce=_&&Number(_.head_student_id)===Number(e.id),Ie=_&&Number(_.vice_head_student_id)===Number(e.id),Me=(g.council_test_student_codes||"").split(/[\s,]+/).map(v=>v.trim()).filter(Boolean),Ve=g.council_visible_to_all!=="false"||Me.includes(e.student_code);let De=!1;try{const{data:v,error:L}=await Ge.rpc("get_terangganu_access");L||(De=(v==null?void 0:v.visible)===!0&&(v==null?void 0:v.student_allowed)===!0)}catch{De=!1}let Be=0,He={};try{const[v,L]=await Promise.all([Ls(),Promise.resolve(Ge.from("regrade_subjects").select("id",{count:"exact",head:!0}).eq("student_id",e.id).eq("status","กำลังดำเนินการปรับแก้")).catch(()=>({count:0}))]);He=v||{},Be=Number(L==null?void 0:L.count)||0}catch{Be=0}const We=Cs(He,"student",{badge:Be});let i=!0;try{const{data:v}=await Ge.from("settings").select("value").eq("key","sports_visibility").maybeSingle();v!=null&&v.value&&(i=v.value.enabled!==!1&&v.value.student_menu!==!1)}catch{i=!0}let s=!1;try{const{data:v}=await Ge.from("azfutsal_players").select("id").eq("student_id",e.id).maybeSingle();s=!!v}catch{s=!1}let S=!1;try{const{data:v}=await Ge.from("attendance_delegates").select("id, classes!inner(attendance_delegate_enabled)").eq("student_id",e.id).eq("classes.attendance_delegate_enabled",!0).limit(1);S=!!(v!=null&&v.length)}catch{S=!1}const k=`<section class="mb-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-4 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h2 class="text-sm font-bold text-indigo-900">🗓️ ภาคเรียนที่กำลังดู</h2>
        <p class="mt-1 text-xs text-indigo-700">ข้อมูลการเรียน งาน และกิจกรรมในหน้าภาพรวมเป็นภาคเรียนปัจจุบัน หากเลือกย้อนหลัง ระบบจะเปิดหน้าคะแนนของเทอมนั้น</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
        <span>เลือกภาคเรียน</span>
        <select id="student-overview-term-switcher" aria-label="เลือกภาคเรียนจากหน้าภาพรวม"
          class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-200">
          ${Ts(p,b,E)}
        </select>
      </label>
    </div>
  </section>`;Te(`
    ${k}
    <!-- Profile card -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6 mb-4 flex items-center gap-4 sm:gap-6">
      <div class="w-14 h-20 rounded-t-2xl rounded-b-lg overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-2xl font-bold shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover object-top"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <p class="font-bold text-gray-800 text-base truncate">${e.full_name}</p>
          ${ce?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
              👑 หัวหน้าห้อง
            </span>
          `:""}
          ${Ie?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
              🥈 รองหัวหน้าห้อง
            </span>
          `:""}
        </div>
        <p class="text-xs text-gray-400 mt-0.5 truncate">รหัส ${e.student_code} · ${Ze(e.main_room??"—")}</p>
      </div>
    </div>

    ${We?`<div class="mb-4">${We}</div>`:""}

    ${l?`
    <button type="button" onclick="window._stuOpenTeacherFeedback()"
      class="mb-4 w-full text-left flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 active:scale-[0.99] transition hover:border-emerald-300">
      <span class="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style="background:#ECFDF5;color:#0D7A5F" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>
      </span>
      <span class="flex-1 min-w-0">
        <span class="flex items-center gap-2">
          <span class="font-bold text-sm text-slate-900 truncate">${D!=null&&D.student_visible?"ประเมินการสอนและแจ้งเรื่อง":"ติดตามเรื่องที่แจ้งไว้"}</span>
          ${D!=null&&D.is_test_student?'<span class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold" style="background:#ECFDF5;color:#065F46">ทดสอบ</span>':""}
        </span>
        <span class="block text-xs text-slate-500 mt-0.5 truncate">${D!=null&&D.student_visible?"ประเมินรายวิชาหรือแจ้งเรื่องอย่างเป็นส่วนตัว":"ดูความคืบหน้าของเรื่องร้องเรียน"}</span>
      </span>
      <svg class="w-5 h-5 text-slate-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
    </button>`:""}

    <!-- ระบบอื่น ๆ — กริดไอคอนแอปเลื่อนแนวนอนได้ถ้ามีมากกว่าที่จอแสดงพอดี (sportsVisible/councilVisible/
         terangganuVisible/can_scan_prayer ล้วนเปิด-ปิดแยกอิสระ รวมกันอาจเกิน 4 ช่องได้)
         — เกียรติบัตรแสดงเสมอ ส่วนที่เหลือ conditional เหมือนเดิมทุกประการ แค่เปลี่ยนรูปแบบจากแบนเนอร์
         เต็มแถว/แถบเมนูล่างถาวร (กีฬาสี) มาเป็นไอคอน -->
    <div class="mb-4">
      <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2 px-0.5">ระบบอื่น ๆ</p>
      ${[i,s,Ve,De,e.can_scan_prayer,S,l,R==null?void 0:R.can_manage,R==null?void 0:R.can_view_all,((R==null?void 0:R.assignments)??[]).length>0].filter(Boolean).length+1>5?'<p class="text-[10px] text-gray-400 mb-1.5 px-0.5">👉 เลื่อนซ้าย-ขวาเพื่อดูระบบทั้งหมด</p>':""}
      <div class="flex gap-3 overflow-x-auto pb-1">
        ${ot({id:"btn-stu-my-certificates",emoji:"🎖️",label:"เกียรติบัตร<br>ของฉัน",from:"#FCE7A8",to:"#E3B657"},g.iconTileStyle)}
        ${l?ot({id:"student-teacher-feedback-tile",emoji:"🛡️",label:"ประเมิน/<br>ร้องเรียน",from:"#C7D2FE",to:"#4338CA",onclick:"window._stuOpenTeacherFeedback()"},g.iconTileStyle):""}
        ${i?ot({emoji:"🏆",label:"กีฬาสี",from:"#FDD9B5",to:"#E8865C",onclick:"window._stuNav('sports')"},g.iconTileStyle):""}
        ${s?ot({emoji:"⚽",label:"ฟุตซอล",from:"#C6E6FA",to:"#4F9BD6",onclick:"window._stuNav('futsal')"},g.iconTileStyle):""}
        ${Ve?ot({emoji:"🏛️",label:"สภา<br>นักเรียน",from:"#E2D3F5",to:"#9663D1",onclick:"window.location.href='council.html'"},g.iconTileStyle):""}
        ${De?ot({emoji:"⚜️",label:"ค่าย<br>TERANGGANU",from:"#B7ECDB",to:"#3F9C7E",onclick:"window.location.href='terangganu.html'"},g.iconTileStyle):""}
        ${e.can_scan_prayer?ot({emoji:"🗂️",label:"ประวัติ<br>การสแกน",from:"#B7ECDB",to:"#5FBFA3",onclick:"window._stuNav('prayer_scan_history')"},g.iconTileStyle):""}
        ${R!=null&&R.can_manage||R!=null&&R.can_view_all||((R==null?void 0:R.assignments)??[]).length>0?ot({emoji:"🕌",label:"ละหมาด<br>อัซรี",from:"#CDEEDB",to:"#48A77E",onclick:"window._stuNav('asr_prayer')"},g.iconTileStyle):""}
        ${S?ot({id:"student-attendance-delegate-tile",emoji:"✅",label:"เช็คชื่อ<br>แทนครู",from:"#CDEBD6",to:"#4CA778",onclick:"window._stuNav('attendance_delegate')"},g.iconTileStyle):""}
      </div>
    </div>

    <!-- Scanner Access Banner — เร่งด่วน/ตามช่วงเวลาจริง จึงยังคงเป็นแบนเนอร์เด่นเหมือนเดิม ไม่ยุบเป็นไอคอน -->
    ${ka(e,g)&&bt(g,I)?`
    <div class="relative overflow-hidden bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl border border-emerald-500/20 shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4">
      <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">🕌</div>
      <div class="min-w-0 z-10">
        <h4 class="font-bold text-sm sm:text-base">🕌 ระบบเช็คชื่อละหมาด (สภานักเรียน)</h4>
        <p class="text-xs text-emerald-100 mt-1">นักเรียนได้รับสิทธิ์ให้ทำหน้าที่สแกนเนอร์ บันทึกเวลาละหมาด</p>
      </div>
      <button onclick="window._stuNav('prayer_scanner')" class="relative z-10 px-4 py-2 bg-white text-emerald-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-emerald-50 active:scale-95 transition-all shadow flex-shrink-0">
        เข้าสู่ระบบสแกน →
      </button>
    </div>
    `:""}

    <!-- แบบทดสอบที่เปิดสอบอยู่ตอนนี้ (ครูกดเริ่มแล้ว) -->
    ${we.map(v=>{var T,U;const L=v.attempts.some(se=>se.status==="in_progress");return`
      <div class="relative overflow-hidden rounded-2xl border shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4"
        style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-color:rgba(99,102,241,.3)">
        <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">📝</div>
        <div class="min-w-0 z-10">
          <h4 class="font-bold text-sm sm:text-base">📝 ${L?"กำลังทำแบบทดสอบอยู่":"มีแบบทดสอบเปิดสอบอยู่ตอนนี้"}</h4>
          <p class="text-xs text-indigo-100 mt-1 truncate">${W(v.title)} · ${W(((U=(T=v._class)==null?void 0:T.master_subjects)==null?void 0:U.subject_name)??"")}</p>
        </div>
        <button onclick="window._stuStartQuiz('${v.id}')" class="relative z-10 px-4 py-2 bg-white text-indigo-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-indigo-50 active:scale-95 transition-all shadow flex-shrink-0">
          ${L?"ทำต่อ →":"เข้าสอบ →"}
        </button>
      </div>`}).join("")}

    <!-- Stats row — คลิกได้แล้ว ลิงก์ไปหน้าที่เกี่ยวข้องโดยตรง -->
    <div class="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
      <button type="button" onclick="window._stuNav('subjects')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-emerald-600">${n.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">รายวิชา</p>
      </button>
      <button type="button" onclick="window._stuNav('requests')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-amber-600">${q.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">คำร้อง<br>รอดำเนินการ</p>
      </button>
      <button type="button" onclick="window._stuNav('requests')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-blue-600">${a.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">คำร้อง<br>ทั้งหมด</p>
      </button>
    </div>

    <!-- Quick actions — ย้ายมาอยู่ใต้การ์ดตัวเลขทันที (เดิมอยู่ล่างสุดของหน้า) — 4 ปุ่มใน grid เดียว -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
      <button onclick="window._stuNav('subjects')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
        style="background:linear-gradient(135deg,#059669,#047857)">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-xl mb-2 relative">📚</p>
        <p class="font-bold text-sm text-white relative">รายวิชาของฉัน</p>
        <p class="text-[10px] text-emerald-200 mt-0.5 relative">${n.length} วิชา</p>
      </button>
      <button onclick="window._stuNav('scores')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
        style="background:linear-gradient(135deg,#4f46e5,#4338ca)">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-xl mb-2 relative">📊</p>
        <p class="font-bold text-sm text-white relative">คะแนนของฉัน</p>
        <p class="text-[10px] text-indigo-200 mt-0.5 relative">ทักษะ / ละหมาด</p>
      </button>
      ${(()=>{const v=`stu_ann_seen_${e.id}`,L=new Set(JSON.parse(localStorage.getItem(v)??"[]")),T=u.filter(U=>!L.has(U.id)).length;return`<button id="btn-stu-anns"
          class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
          style="background:linear-gradient(135deg,#d97706,#b45309)">
          <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
          <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
          <p class="text-xl mb-2 relative">📢</p>
          <p class="font-bold text-sm text-white relative">ประกาศของฉัน</p>
          <p class="text-[10px] text-amber-200 mt-0.5 relative">${u.length} รายการ</p>
          ${T>0?`<span class="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">${T}</span>`:""}
        </button>`})()}
      <button id="btn-stu-gpa"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
        style="background:linear-gradient(135deg,#7c3aed,#6d28d9)">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-xl mb-2 relative">🎓</p>
        <p class="font-bold text-sm text-white relative">เกรดเฉลี่ย</p>
        <p class="text-[10px] text-purple-200 mt-0.5 relative">GPA ภาคเรียนนี้</p>
      </button>
    </div>

    <!-- ปุ่มภาระงานของฉัน — แสดงตลอด ไม่ใช่แค่ตอนมีงานค้าง (หาเจอง่าย เข้าถึงได้ทุกครั้ง) -->
    ${(()=>{const v=m.length>0,L=m[0],T=L!=null&&L.due_at?new Date(L.due_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):null;return`<button onclick="window._stuNav('assignments')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150 w-full mb-4 flex items-center gap-3"
        style="background:linear-gradient(135deg,${v?"#dc2626,#b91c1c":"#059669,#047857"})">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-2xl relative flex-shrink-0">📝</p>
        <div class="relative min-w-0 flex-1">
          <p class="font-bold text-sm text-white">ภาระงานของฉัน</p>
          <p class="text-[11px] ${v?"text-red-200":"text-emerald-200"} mt-0.5 truncate">${v?`ค้างอยู่ ${m.length} ชิ้น · ใกล้สุด: ${W(L.title)}${T?` (${T})`:""}`:"ไม่มีงานค้าง 🎉"}</p>
        </div>
        <p class="relative text-white text-lg flex-shrink-0">→</p>
      </button>`})()}

    <!-- รูทีนของวัน -->
    ${(()=>{const L=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"][new Date().getDay()],T=new Date,U=T.getHours()*3600+T.getMinutes()*60+T.getSeconds(),se=me=>{if(!me)return null;const[Pe,le]=me.split(":").map(Number);return Pe*3600+le*60},$e=c.linked.map(({cls:me,sched:Pe,period:le})=>{var pe,be;const Qe=me==null?void 0:me.master_subjects,Ue=se(le==null?void 0:le.start_time),qe=se(le==null?void 0:le.end_time),P=Ue!=null&&qe!=null&&U>=Ue&&U<qe,re=qe!=null&&U>=qe,Ee=P?"🟢":re?"✅":"⬜",ie=le?`${(pe=le.start_time)==null?void 0:pe.slice(0,5)}–${(be=le.end_time)==null?void 0:be.slice(0,5)}`:`คาบ ${Pe.period_no}`;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">${Ee}</span>
          <div class="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 text-xs font-bold text-emerald-700">${Pe.period_no}</div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${(Qe==null?void 0:Qe.subject_name)??Pe.subject_name??"—"}</p>
            <p class="text-[11px] text-gray-400">${ie} · ${(me==null?void 0:me.class_name)??""}</p>
          </div>
          ${P?'<span id="stu-period-countdown" class="text-xs font-bold text-emerald-600 tabular-nums flex-shrink-0">—</span>':""}
        </div>`}).join(""),Se=u.filter(me=>me.ann_type==="deadline"&&me.deadline_at&&new Date(me.deadline_at)>T).sort((me,Pe)=>new Date(me.deadline_at)-new Date(Pe.deadline_at)).slice(0,5),Oe=me=>{const Pe=new Date(me)-T,le=Math.floor(Pe/6e4);if(le<60)return`<span class="text-red-600 font-bold text-[10px]">🔴 อีก ${le} น.</span>`;const Qe=Math.floor(le/60);return Qe<24?`<span class="text-orange-500 font-semibold text-[10px]">🟠 อีก ${Qe} ชม. ${le%60} น.</span>`:`<span class="text-amber-600 text-[10px]">📅 อีก ${Math.floor(Qe/24)} วัน</span>`},ze=Se.map(me=>{var le,Qe;const Pe=(le=me.cls)==null?void 0:le.master_subjects;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">⏰</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${me.title??""}</p>
            <p class="text-[10px] text-gray-400 truncate">${(Pe==null?void 0:Pe.subject_name)??""} · ${((Qe=me.cls)==null?void 0:Qe.class_name)??""}</p>
          </div>
          <div class="flex-shrink-0">${Oe(me.deadline_at)}</div>
        </div>`}).join("");return`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md mb-4 overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0 flex-wrap">
            <span class="text-sm font-bold text-gray-700 whitespace-nowrap">📅 ${L}</span>
            <span class="text-xs font-medium text-gray-500 whitespace-nowrap bg-gray-100 px-2 py-0.5 rounded-full">${T.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"})}</span>
            <span id="stu-live-clock"
              class="text-sm font-mono font-bold tabular-nums whitespace-nowrap px-2 py-0.5 rounded-lg"
              style="background:var(--theme-primary-soft,#d1fae5);color:var(--theme-primary,#059669)"></span>
          </div>
          <button id="btn-stu-timetable" class="text-[10px] text-teal-600 font-semibold hover:text-teal-800 transition flex items-center gap-0.5 flex-shrink-0">📋 ตารางเรียน →</button>
        </div>
        ${$e?`
        <div class="px-3 py-1.5 bg-emerald-50 border-b border-emerald-100">
          <p class="text-[10px] font-semibold text-emerald-600 uppercase tracking-wide">🕐 คาบเรียน</p>
        </div>
        <div class="px-4">${$e}</div>`:'<div class="px-4"><p class="text-xs text-gray-400 text-center py-4">ไม่มีคาบเรียนวันนี้</p></div>'}
        ${ze?`
        <div class="px-3 py-1.5 bg-amber-50 border-t border-amber-100 border-b border-amber-100">
          <p class="text-[10px] font-semibold text-amber-600 uppercase tracking-wide">⏰ กำหนดการ</p>
        </div>
        <div class="px-4">${ze}</div>`:""}
      </div>`})()}


    <!-- Recent requests -->
    ${C.length>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📋 คำร้องล่าสุด</h3>
        <button onclick="window._stuNav('requests')" class="text-xs text-emerald-600 font-medium">ดูทั้งหมด →</button>
      </div>
      <div class="divide-y divide-gray-50">
        ${C.map(v=>{var U;const L=pt[v.status]??pt.pending,T=v.classes;return`<div class="px-4 py-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-semibold text-gray-800 truncate">${((U=T==null?void 0:T.master_subjects)==null?void 0:U.subject_name)??"—"}</p>
                <p class="text-[11px] text-gray-400 mt-0.5">${v.request_type} · ${mt(v.requested_date)}</p>
              </div>
              <span class="flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${L.cls}">${L.label}</span>
            </div>
          </div>`}).join("")}
      </div>
    </div>`:`
    <div class="text-center py-8 text-gray-300">
      <p class="text-3xl mb-2">📭</p>
      <p class="text-sm">ยังไม่มีคำร้อง</p>
    </div>`}
  `,t),Is();const A=document.getElementById("stu-live-clock");if(A){const v=()=>{const T=new Date;A.textContent=`${String(T.getHours()).padStart(2,"0")}:${String(T.getMinutes()).padStart(2,"0")}:${String(T.getSeconds()).padStart(2,"0")}`};v();const L=setInterval(()=>{if(!document.getElementById("stu-live-clock")){clearInterval(L);return}v()},1e3)}const h=(v,L)=>{const T=document.createElement("div");return T.className="stu-fullpop fixed inset-0 z-[400] bg-white flex flex-col",T.innerHTML=`
    <div class="flex items-center gap-3 px-4 py-4 border-b border-gray-100 flex-shrink-0">
      <button id="stu-popup-back" class="text-emerald-600 font-medium text-sm">← กลับ</button>
      <h3 class="font-bold text-gray-800 flex-1">${v}</h3>
    </div>
    <div class="flex-1 overflow-y-auto px-4 py-4">${L}</div>`,document.body.appendChild(T),T.querySelector("#stu-popup-back").addEventListener("click",()=>T.remove()),T},M=c.linked.find(({period:v})=>{if(!(v!=null&&v.start_time)||!(v!=null&&v.end_time))return!1;const L=new Date,T=L.getHours()*3600+L.getMinutes()*60+L.getSeconds(),[U,se]=v.start_time.split(":").map(Number),[$e,Se]=v.end_time.split(":").map(Number);return T>=U*3600+se*60&&T<$e*3600+Se*60});if(M){const v=(()=>{const[T,U]=M.period.end_time.split(":").map(Number);return T*3600+U*60})(),L=setInterval(()=>{const T=document.getElementById("stu-period-countdown");if(!T){clearInterval(L);return}const U=new Date().getHours()*3600+new Date().getMinutes()*60+new Date().getSeconds(),se=Math.max(0,v-U);if(se===0){T.textContent="หมดคาบ",clearInterval(L);return}const $e=Math.floor(se/3600),Se=Math.floor(se%3600/60),Oe=se%60;T.textContent=`${String($e).padStart(2,"0")}:${String(Se).padStart(2,"0")}:${String(Oe).padStart(2,"0")}`},1e3)}const X={general:{icon:"📢",label:"ประกาศ",bg:"bg-gray-50",border:"border-gray-200"},deadline:{icon:"⏰",label:"กำหนดส่งงาน/สอบ",bg:"bg-red-50",border:"border-red-200"},learning_doc:{icon:"📄",label:"เอกสารประกอบการเรียน",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{icon:"📝",label:"แบบฝึกเพิ่มเติม",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{icon:"📋",label:"แนวข้อสอบ",bg:"bg-amber-50",border:"border-amber-200"}},ne=v=>{if(!v)return"";const L=new Date(v),U=Math.floor((L-new Date)/6e4),se=L.toLocaleDateString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});if(U<0)return`<span class="text-red-500 text-xs font-bold">⛔ หมดเวลา · ${se}</span>`;if(U<60)return`<span class="text-red-600 text-xs font-bold">🔴 อีก ${U} น. · ${se}</span>`;const $e=Math.floor(U/60);return $e<24?`<span class="text-orange-500 text-xs font-semibold">🟠 อีก ${$e} ชม. ${U%60} น. · ${se}</span>`:`<span class="text-amber-600 text-xs">📅 อีก ${Math.floor($e/24)} วัน · ${se}</span>`};(Le=document.getElementById("btn-stu-my-certificates"))==null||Le.addEventListener("click",()=>$a(e)),(oe=document.getElementById("btn-stu-anns"))==null||oe.addEventListener("click",()=>{const v=`stu_ann_seen_${e.id}`,L=new Set(JSON.parse(localStorage.getItem(v)??"[]"));u.forEach(se=>L.add(se.id)),localStorage.setItem(v,JSON.stringify([...L]));const T=document.querySelector("#btn-stu-anns span.absolute");T&&T.remove();const U=u.length?`<div class="space-y-3">${u.map(se=>{var Oe,ze,me;const $e=X[se.ann_type]??X.general,Se=(Oe=se.cls)==null?void 0:Oe.master_subjects;return`<div class="rounded-2xl border ${$e.border} ${$e.bg} p-4">
        <div class="flex items-center gap-2 mb-1 flex-wrap">
          ${se.priority>0?'<span class="text-[10px] font-bold text-amber-600">📌</span>':""}
          <span class="text-[10px] text-gray-500">${$e.icon} ${$e.label}</span>
          <span class="text-[10px] text-gray-400 ml-auto">${(Se==null?void 0:Se.subject_name)??""} · ${((ze=se.cls)==null?void 0:ze.class_name)??""}</span>
        </div>
        <p class="text-sm font-semibold text-gray-800">${se.title??""}</p>
        ${se.body?`<p class="text-xs text-gray-500 mt-1">${se.body}</p>`:""}
        ${se.ann_type==="deadline"&&se.deadline_at?`<div class="mt-2">${ne(se.deadline_at)}</div>`:""}
        ${se.file_url?`<a href="${se.file_url}" target="_blank" class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">📎 เปิดไฟล์ →</a>`:""}
        ${(me=se.attachment_urls)!=null&&me.length?`<div class="flex flex-wrap gap-1.5 mt-2">${se.attachment_urls.map(Pe=>`<a href="${W(Pe.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100">📎 ${W(Pe.name)}</a>`).join("")}</div>`:""}
      </div>`}).join("")}</div>`:'<p class="text-center text-gray-400 py-16 text-sm">ยังไม่มีประกาศ</p>';h("📢 ประกาศของฉัน",U)}),(_e=document.getElementById("btn-stu-gpa"))==null||_e.addEventListener("click",()=>{const v=P=>{const re=P.filter(pe=>pe.grade!=null);if(!re.length)return null;const Ee=re.reduce((pe,be)=>pe+(be.credit||1),0),ie=re.reduce((pe,be)=>pe+be.grade*(be.credit||1),0);return Ee>0?(ie/Ee).toFixed(2):null},L=P=>P==null?"text-gray-400":P>=3.5?"text-emerald-600":P>=3?"text-blue-500":P>=2?"text-amber-600":"text-red-500",T=P=>P>=3.5?"ดีเยี่ยม":P>=3?"ดี":P>=2?"พอใช้":P>=1?"ผ่าน":"ไม่ผ่าน",U=P=>P.loadError?'<span class="text-[10px] font-semibold text-red-500 whitespace-nowrap">⚠️ โหลดข้อมูลไม่ครบ</span>':P.grade==null&&P.totalCols>0?`<span class="text-[10px] font-semibold text-amber-500 whitespace-nowrap" title="ครูให้คะแนนแล้ว ${P.scoredCount}/${P.totalCols} ช่อง — วิชานี้ยังไม่ถูกนับเข้าเกรดเฉลี่ยจนกว่าจะครบ">⏳ ${P.scoredCount}/${P.totalCols} · ยังไม่นับเข้า GPA</span>`:null,se=(P,re,Ee)=>{const pe=P.filter(ve=>ve.grade!=null).reduce((ve,o)=>ve+(o.credit||1),0),be=parseFloat(re);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${Ee}" class="text-5xl font-extrabold ${re?L(be):"text-gray-300"} hover:opacity-70 transition">${re??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${re?L(be):"text-gray-400"}">${re?T(be):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${P.length?`
      <div class="overflow-x-auto -mx-4">
        <table class="w-full text-xs">
          <thead>
            <tr class="border-b border-gray-200 text-gray-400 text-left">
              <th class="px-4 py-2 font-medium">#</th>
              <th class="px-2 py-2 font-medium">รายวิชา</th>
              <th class="px-2 py-2 font-medium text-center">หน่วย</th>
              <th class="px-2 py-2 font-medium text-center">คะแนน</th>
              <th class="px-2 py-2 font-medium text-center">เกรด</th>
              <th class="px-2 py-2 font-medium text-center">แก้</th>
              <th class="px-2 py-2 font-medium text-center">เปิด</th>
            </tr>
          </thead>
          <tbody>
            ${P.map((ve,o)=>`
            <tr class="border-b border-gray-50 hover:bg-gray-50 transition">
              <td class="px-4 py-2.5 text-gray-400">${o+1}</td>
              <td class="px-2 py-2.5 min-w-0">
                <p class="text-gray-400 font-mono text-[10px]">${ve.subjectCode??""}</p>
                <p class="font-semibold text-gray-800 leading-tight">${ve.subjectName}</p>
              </td>
              <td class="px-2 py-2.5 text-center text-gray-600">${ve.credit}</td>
              <td class="px-2 py-2.5 text-center font-medium text-gray-700">${ve.score!=null?ve.score:U(ve)??"—"}</td>
              <td class="px-2 py-2.5 text-center font-bold ${L(ve.grade)}">${ve.grade!=null?ve.grade.toFixed(1):U(ve)?"":"—"}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">${ve.hasRetake?"✓":""}</td>
              <td class="px-2 py-2.5 text-center">
                <button class="gpa-pp5-btn px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold hover:bg-emerald-600 transition"
                  data-class-id="${ve.classId}">→</button>
              </td>
            </tr>`).join("")}
            <!-- แถวรวม -->
            <tr class="border-t border-gray-200 bg-gray-50 font-semibold">
              <td colspan="2" class="px-4 py-2 text-xs text-gray-600 text-right">รวม</td>
              <td class="px-2 py-2 text-center text-gray-700">${pe}</td>
              <td class="px-2 py-2 text-center text-gray-400">—</td>
              <td colspan="3"></td>
            </tr>
            <!-- แถว GPA -->
            <tr class="border-t-2 border-gray-300 bg-purple-50">
              <td colspan="2" class="px-4 py-2.5 text-xs font-bold text-gray-700 text-right">ผลการเรียนเฉลี่ยรายภาคเรียน</td>
              <td class="px-2 py-2.5 text-center text-xs text-gray-600">${pe}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">—</td>
              <td class="px-2 py-2.5 text-center text-sm font-extrabold ${L(re?be:null)}">${re??"—"}</td>
              <td colspan="2"></td>
            </tr>
          </tbody>
        </table>
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},$e=(P,re,Ee)=>{const ie=parseFloat(re);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${Ee}" class="text-5xl font-extrabold ${re?L(ie):"text-gray-300"} hover:opacity-70 transition">${re??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${re?L(ie):"text-gray-400"}">${re?T(ie):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${P.length?`
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        ${P.map(pe=>`
        <button class="gpa-pp5-btn text-left border border-gray-200 rounded-2xl p-3 hover:shadow-md transition bg-white" data-class-id="${pe.classId}">
          <p class="text-[10px] text-gray-400 font-mono truncate">${pe.subjectCode??""}</p>
          <p class="font-bold text-xs text-gray-800 leading-tight line-clamp-2 mt-0.5 min-h-[2rem]">${pe.subjectName}</p>
          <div class="flex items-center justify-between mt-2 gap-1">
            <span class="text-[10px] text-gray-400 whitespace-nowrap">${pe.credit} นก. ${pe.hasRetake?"· แก้":""}</span>
            ${U(pe)??`<span class="text-lg font-extrabold ${L(pe.grade)}">${pe.grade!=null?pe.grade.toFixed(1):"—"}</span>`}
          </div>
        </button>`).join("")}
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},Se=v(x.samai),Oe=v(x.sasana),ze=P=>{const re=P==="samai"?x.samai:x.sasana,Ee=P==="samai"?Se:Oe;return(localStorage.getItem("studentGpaView")==="card"?"card":"table")==="card"?$e(re,Ee,P):se(re,Ee,P)},Pe=`
      ${x.error?`
      <div class="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
        <p class="font-bold">⚠️ โหลดข้อมูลเกรดเฉลี่ยได้ไม่ครบ</p>
        <p class="mt-1">${W(x.error)}</p>
        <p class="mt-1 text-amber-600">วิชาที่โหลดได้จะแสดงตามปกติ ส่วนวิชาที่มีปัญหาจะไม่ถูกนำไปคำนวณ GPA</p>
      </div>`:""}
      <div class="flex items-center justify-between gap-2 mb-4">
        <div id="gpa-pop-tabs" class="flex gap-2 flex-1">
          <button data-tab="samai" class="gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold bg-purple-600 text-white">สามัญ</button>
          <button data-tab="sasana" class="gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold text-gray-500 border border-gray-200">ศาสนา</button>
        </div>
        <div class="flex items-center bg-gray-100 rounded-xl p-1 flex-shrink-0">
          <button type="button" id="gpa-view-table" class="px-2.5 py-2 rounded-lg text-xs font-semibold transition">ตาราง</button>
          <button type="button" id="gpa-view-card" class="px-2.5 py-2 rounded-lg text-xs font-semibold transition">การ์ด</button>
        </div>
      </div>
      <div id="gpa-pop-samai">${ze("samai")}</div>
      <div id="gpa-pop-sasana" class="hidden">${ze("sasana")}</div>`,le=h("🎓 เกรดเฉลี่ยของฉัน",Pe),Qe=()=>{le.querySelectorAll(".gpa-pp5-btn").forEach(P=>{P.addEventListener("click",()=>{var Ee;const re=Number(P.dataset.classId);le.remove(),(Ee=window._stuOpenClass)==null||Ee.call(window,re)})}),["samai","sasana"].forEach(P=>{const re=le.querySelector(`#gpa-val-btn-${P}`);re&&re.addEventListener("click",()=>{const ie=(P==="samai"?x.samai:x.sasana).filter(w=>w.grade!=null),pe=ie.reduce((w,Z)=>w+(Z.credit||1),0),be=ie.reduce((w,Z)=>w+Z.grade*(Z.credit||1),0),ve=pe>0?(be/pe).toFixed(2):"—",o=document.createElement("div");o.className="fixed inset-0 z-[500] flex items-center justify-center bg-black/40 p-6",o.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-xs w-full text-center">
            <p class="font-bold text-gray-800 mb-4">สูตรการคำนวณเกรดเฉลี่ย</p>
            <div class="text-sm text-gray-600 mb-3">
              <p class="font-mono text-base font-semibold text-purple-700">
                Σ(เกรด × หน่วยกิต) ÷ Σหน่วยกิต
              </p>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-sm font-mono">
              <p class="text-gray-700">${be.toFixed(2)} ÷ ${pe}</p>
              <p class="text-purple-700 font-bold text-lg mt-1">= ${ve}</p>
            </div>
            <p class="text-xs text-gray-400 mt-3">คิดเฉพาะวิชาที่ครูให้คะแนนครบทุกช่องแล้วเท่านั้น (${ie.length} วิชา)</p>
            <button id="gpa-tip-close" class="mt-4 w-full py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold">ปิด</button>
          </div>`,document.body.appendChild(o),o.querySelector("#gpa-tip-close").addEventListener("click",()=>o.remove()),o.addEventListener("click",w=>{w.target===o&&o.remove()})})})},Ue=()=>{const P=localStorage.getItem("studentGpaView")==="card"?"card":"table";le.querySelector("#gpa-view-table").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${P==="table"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`,le.querySelector("#gpa-view-card").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${P==="card"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`};Ue(),Qe();const qe=P=>{localStorage.setItem("studentGpaView",P==="card"?"card":"table"),le.querySelector("#gpa-pop-samai").innerHTML=ze("samai"),le.querySelector("#gpa-pop-sasana").innerHTML=ze("sasana"),Ue(),Qe()};le.querySelector("#gpa-view-table").addEventListener("click",()=>qe("table")),le.querySelector("#gpa-view-card").addEventListener("click",()=>qe("card")),le.querySelectorAll(".gpa-pop-tab").forEach(P=>{P.addEventListener("click",()=>{const re=P.dataset.tab;le.querySelector("#gpa-pop-samai").classList.toggle("hidden",re!=="samai"),le.querySelector("#gpa-pop-sasana").classList.toggle("hidden",re!=="sasana"),le.querySelectorAll(".gpa-pop-tab").forEach(Ee=>{Ee.className=`gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold ${Ee.dataset.tab===re?"bg-purple-600 text-white":"text-gray-500 border border-gray-200"}`})})})}),window._stuOpenClassFromTT=v=>{var L;document.querySelectorAll(".stu-fullpop").forEach(T=>T.remove()),window._stuFromTimetable=!0,(L=window._stuOpenClass)==null||L.call(window,v)},window._stuBackFromSubject=()=>{window._stuFromTimetable?(window._stuFromTimetable=!1,window._stuOpenTimetablePopup?(window._stuNav("overview"),setTimeout(()=>window._stuOpenTimetablePopup(),300)):window._stuNav("overview")):window._stuNav("subjects")};const ue=async()=>{const v=h("📅 ตารางเรียน",`<div class="flex justify-center py-10 text-gray-300">
      <svg class="animate-spin h-6 w-6 text-teal-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg></div>`),{slots:L,periods:T}=await cs(e.id).catch(()=>({slots:[],periods:[]})),U=v.querySelector(".flex-1.overflow-y-auto");if(!U)return;const se=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"],$e=["อา","จ","อ","พ","พฤ","ศ","ส"],Se=[0,1,2,3,4,5,6].filter(qe=>L.some(P=>P.dow===qe)),Oe=new Date().getDay();let ze="day",me=Se.includes(Oe)?Oe:Se[0]??0;const Pe={};L.forEach(qe=>{Pe[`${qe.dow}-${qe.periodNo}`]=qe});const le=qe=>{var o,w,Z,ge;const P=new Date,re=P.getHours()*3600+P.getMinutes()*60+P.getSeconds(),Ee={};L.filter(K=>K.dow===qe&&K.span>1).forEach(K=>{for(let Y=1;Y<K.span;Y++)Ee[K.periodNo+Y]=K.periodNo});const ie=((w=(o=T.find(K=>K.period_no===5))==null?void 0:o.end_time)==null?void 0:w.slice(0,5))??"",pe=((ge=(Z=T.find(K=>K.period_no===6))==null?void 0:Z.start_time)==null?void 0:ge.slice(0,5))??"",be=ie&&pe?`${ie}–${pe}`:"";let ve="";return T.forEach(K=>{var fe,Fe;K.period_no===6&&T.find(Ce=>Ce.period_no===5)&&(ve+=`<tr>
            <td colspan="2" class="bg-emerald-50 text-center py-2.5 border-b border-emerald-100">
              <p class="text-[11px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี</p>
              ${be?`<p class="text-[10px] text-emerald-500 mt-0.5">${be}</p>`:""}
            </td></tr>`);const Y=Pe[`${qe}-${K.period_no}`],ke=(Y==null?void 0:Y.span)??1,r=ke>1?T.find(Ce=>Ce.period_no===K.period_no+ke-1)??K:K,[y,d]=(K.start_time??"0:0").split(":").map(Number),[$,V]=(r.end_time??"0:0").split(":").map(Number),f=re>=y*3600+d*60&&re<$*3600+V*60,B=(fe=Y==null?void 0:Y.cls)==null?void 0:fe.master_subjects,O=["AGM","AGMVOC"].includes((B==null?void 0:B.subject_group)??""),J=Y?O?"bg-amber-50":"bg-emerald-50":"",H=Y?O?"text-amber-800":"text-emerald-800":"text-gray-300",ae=Ee[K.period_no]!=null;ve+=`<tr>
          <td class="border-b border-gray-100 border-r border-gray-100 text-center py-2 px-1 bg-gray-50 align-middle" style="width:56px">
            <p class="text-xs font-bold ${f?"text-emerald-600":"text-gray-500"}">คาบ ${K.period_no}</p>
            <p class="text-[10px] text-gray-400">${((Fe=K.start_time)==null?void 0:Fe.slice(0,5))??""}</p>
          </td>
          ${ae?"":`
          <td class="border-b border-gray-100 p-1.5" style="vertical-align:stretch"
              ${ke>1?`rowspan="${ke}"`:""}
              ${Y?`onclick="window._stuOpenClassFromTT(${Y.cls.id})"`:""}>
            ${Y?`
              <div class="rounded-xl ${J} border-l-4 ${O?"border-amber-400":"border-emerald-400"}
                px-3 py-2 shadow-sm hover:shadow-md transition cursor-pointer
                ${f?"ring-2 ring-emerald-400":""}"
                style="height:100%;min-height:${ke>1?ke*52:48}px;display:flex;flex-direction:column;justify-content:center">
                <p class="text-sm font-semibold ${H} leading-tight">${(B==null?void 0:B.subject_name)??"—"}</p>
                <p class="text-[10px] ${H} opacity-60 mt-0.5">${(B==null?void 0:B.subject_code)??""}</p>
                ${f?'<p id="tt-day-cd" class="text-[10px] font-bold text-emerald-600 tabular-nums mt-1">—</p>':""}
              </div>`:'<div class="h-10 flex items-center justify-center"><span class="text-xs text-gray-200">—</span></div>'}
          </td>`}
        </tr>`}),`<table class="w-full border-collapse">
        <tbody>${ve}</tbody>
      </table>`},Qe=()=>{const qe=`${Math.floor(100/(Se.length+1))}%`,P=`<th style="width:${qe}" class="py-2 text-[9px] text-gray-400 font-medium text-center border-r border-gray-100">คาบ</th>`+Se.map(ie=>`<th style="width:${qe}" class="py-2 text-[9px] font-bold text-center border-r border-gray-100 last:border-0 ${ie===Oe?"text-teal-600":"text-gray-600"}">${$e[ie]}</th>`).join(""),re={};Se.forEach(ie=>{re[ie]=new Set});let Ee="";return T.forEach((ie,pe)=>{var o,w,Z,ge;const be=new Date;be.getHours()*3600+be.getMinutes()*60+be.getSeconds();const ve=Se.map(K=>{var H;if(re[K].has(ie.period_no))return"";const Y=Pe[`${K}-${ie.period_no}`],ke=(Y==null?void 0:Y.span)??1,r=(H=Y==null?void 0:Y.cls)==null?void 0:H.master_subjects,y=["AGM","AGMVOC"].includes((r==null?void 0:r.subject_group)??""),d=Y?y?"bg-amber-50":"bg-emerald-50":"",$=Y?y?"text-amber-700":"text-emerald-700":"text-gray-200",V=ke>1?T.find(ae=>ae.period_no===ie.period_no+ke-1)??ie:ie,[f,B]=(ie.start_time??"0:0").split(":").map(Number),[O,J]=(V.end_time??"0:0").split(":").map(Number);for(let ae=1;ae<ke;ae++)re[K].add(ie.period_no+ae);return`<td style="width:${qe};padding:2px" ${ke>1?`rowspan="${ke}"`:""}
            class="border-r border-gray-100 last:border-0 border-b border-gray-50 align-middle"
            ${Y?`onclick="window._stuOpenClassFromTT(${Y.cls.id})"`:""}>
            ${Y?`
              <div class="rounded-lg ${d} border-l-2 ${y?"border-amber-400":"border-emerald-400"}
                px-1 py-1 shadow-sm hover:shadow transition cursor-pointer text-center"
                style="min-height:${ke>1?ke*36:32}px;display:flex;flex-direction:column;justify-content:center">
                <p class="${$} text-[8px] font-semibold leading-tight line-clamp-3">${(r==null?void 0:r.subject_name)??""}</p>
              </div>`:'<div style="height:32px"></div>'}
          </td>`}).join("");if(Ee+=`<tr>
          <td style="width:${qe}" class="border-r border-gray-100 border-b border-gray-50 text-center py-1 bg-gray-50">
            <p class="text-[9px] font-bold text-gray-500">${ie.period_no}</p>
            <p class="text-[8px] text-gray-300">${((o=ie.start_time)==null?void 0:o.slice(0,5))??""}</p>
          </td>${ve}</tr>`,ie.period_no===5&&T.find(K=>K.period_no===6)){const K=((w=ie.end_time)==null?void 0:w.slice(0,5))??"",Y=((ge=(Z=T.find(ke=>ke.period_no===6))==null?void 0:Z.start_time)==null?void 0:ge.slice(0,5))??"";Ee+=`<tr><td colspan="${Se.length+1}" class="bg-emerald-50 text-center py-1.5 border-b border-emerald-100">
            <p class="text-[9px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี${K&&Y?` ${K}–${Y}`:""}</p>
          </td></tr>`}}),`<div class="overflow-x-auto -mx-4">
        <table class="w-full border-collapse" style="min-width:100%">
          <thead><tr class="border-b-2 border-gray-200">${P}</tr></thead>
          <tbody>${Ee}</tbody>
        </table>
      </div>`},Ue=()=>{var P,re,Ee,ie;const qe=ze==="week";if(U.innerHTML=`
      <!-- mode toggle -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex gap-1 bg-gray-100 rounded-xl p-1">
          <button id="tt-btn-day" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${qe?"text-gray-500":"bg-white shadow text-teal-600"}">รายวัน</button>
          <button id="tt-btn-week" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${qe?"bg-white shadow text-teal-600":"text-gray-500"}">ทั้งสัปดาห์</button>
        </div>
        ${qe?"":`
        <div class="flex items-center gap-2">
          <button id="tt-prev" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">◀</button>
          <span class="text-sm font-semibold text-gray-700">${se[me]}</span>
          <button id="tt-next" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">▶</button>
        </div>`}
      </div>
      ${qe?Qe():le(me)}
      ${L.length?"":'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลตารางสอน — ครูต้องเชื่อมตารางสอนก่อน</p>'}`,(P=U.querySelector("#tt-btn-day"))==null||P.addEventListener("click",()=>{ze="day",Ue()}),(re=U.querySelector("#tt-btn-week"))==null||re.addEventListener("click",()=>{ze="week",Ue()}),(Ee=U.querySelector("#tt-prev"))==null||Ee.addEventListener("click",()=>{const pe=Se.indexOf(me);me=Se[(pe-1+Se.length)%Se.length],Ue()}),(ie=U.querySelector("#tt-next"))==null||ie.addEventListener("click",()=>{const pe=Se.indexOf(me);me=Se[(pe+1)%Se.length],Ue()}),!qe&&U.querySelector("#tt-day-cd")){const be=T.find(ve=>{if(!Pe[`${me}-${ve.period_no}`]||!ve.end_time)return!1;const w=new Date,Z=w.getHours()*3600+w.getMinutes()*60+w.getSeconds(),[ge,K]=ve.end_time.split(":").map(Number),[Y,ke]=(ve.start_time??"0:0").split(":").map(Number);return Z>=Y*3600+ke*60&&Z<ge*3600+K*60});if(be){const[ve,o]=be.end_time.split(":").map(Number),w=ve*3600+o*60,Z=setInterval(()=>{const ge=U.querySelector("#tt-day-cd");if(!ge){clearInterval(Z);return}const K=new Date,Y=Math.max(0,w-K.getHours()*3600-K.getMinutes()*60-K.getSeconds()),ke=Math.floor(Y/3600),r=Math.floor(Y%3600/60),y=Y%60;ge.textContent=`${String(ke).padStart(2,"0")}:${String(r).padStart(2,"0")}:${String(y).padStart(2,"0")}`,Y===0&&clearInterval(Z)},1e3)}}};Ue()};(he=document.getElementById("student-overview-term-switcher"))==null||he.addEventListener("change",v=>{var T,U;const L=v.target.value;try{localStorage.setItem(`pp5_student_score_term_${e==null?void 0:e.id}`,L)}catch{}L===E?(T=window._stuNav)==null||T.call(window,"overview"):(U=window._stuNav)==null||U.call(window,"scores")}),window._stuOpenTimetablePopup=ue,(et=document.getElementById("btn-stu-timetable"))==null||et.addEventListener("click",ue),window._stuStartQuiz=async v=>{try{const L=await ha(v,e.id).catch(()=>null);if(L&&L.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${L.id}`;return}const T=await va(v);window.location.href=`quiz-exam.html?attempt=${T.id}`}catch(L){F("เข้าสอบไม่สำเร็จ: "+Re(L),"error")}}}async function sr(e,t="life",n=null){var A;Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[a,c]=await Promise.all([dt().catch(()=>({})),oa().catch(()=>[])]);_s(a);const u=Number(a.academicYear??a.academic_year),x=Number(a.semester),g=Array.isArray(c)&&c.length?c:[{academic_year:u,semester:x,start_date:a.semester_start,end_date:a.semester_end,is_current:!0}],_=h=>`${Number(h.academic_year)}:${Number(h.semester)}`,N=`${u}:${x}`,G=n?`${Number(n.academicYear)}:${Number(n.semester)}`:null,R=localStorage.getItem(`pp5_student_score_term_${e.id}`),D=[G,R,N].find(h=>h&&g.some(M=>_(M)===h))??N,l=g.find(h=>_(h)===D)??g[0],p=Number(l.academic_year),E=Number(l.semester),b={...a,semester_start:l.start_date??a.semester_start,semester_end:l.end_date??a.semester_end},[m,q,C]=await Promise.all([ss(e.id,p,E).catch(h=>({columns:[],scores:[],error:h})),rs(e.id,p,E).catch(h=>({columns:[],scores:[],error:h})),ns(e.id,p,E,b.semester_start,b.semester_end).then(h=>({records:h,error:null})).catch(h=>({records:[],error:h}))]),I=C.records,z=sa(m.columns,m.scores),te=sa(q.columns,q.scores),de=te.reduce((h,M)=>h+(parseFloat(M.score)||0),0),we=te.reduce((h,M)=>h+(parseFloat(M.max_score)||0),0),ce=we>0?Math.round(de/we*1e3)/10:0,Ie=de>0?$s(ce):null,Me=Object.fromEntries((I??[]).map(h=>[h.check_date,h.status])),Ve=Ea(b.semester_start,I??[]),De=Ve.flatMap(h=>h.days),Be=De.reduce((h,M)=>{var X;return h+(((X=ft[Me[M.ds]])==null?void 0:X.score)??0)},0),He=De.length*2,We=He?Math.max(0,Math.round(Be/He*100)/10):0,i=(h,M,X,ne)=>`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-bold text-gray-800 text-sm">${M} ${h}</h3>
        <span class="text-[11px] text-gray-400">${X.length} หัวข้อ</span>
      </div>
      ${X.length?`<div class="divide-y divide-gray-50">
        ${X.map(ue=>`
          <div class="px-4 py-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-gray-700 truncate">${ue.name}</p>
              <p class="text-[11px] text-gray-400">${ue.sheet_col?`คอลัมน์ ${ue.sheet_col} · `:""}เต็ม ${ue.max_score??"—"}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <p class="text-lg font-bold ${ne}">${ue.score??"—"}</p>
              <p class="text-[10px] text-gray-400">/ ${ue.max_score??"—"}</p>
            </div>
          </div>`).join("")}
      </div>`:'<div class="py-8 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลคะแนน</div>'}
    </section>`,s=`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${C.error?'<div class="px-4 py-3 bg-amber-50 border-b border-amber-100 text-xs text-amber-800">โหลดคะแนนละหมาดไม่สำเร็จ กรุณากดรีเฟรชหรือลองใหม่อีกครั้ง</div>':""}
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 class="font-bold text-gray-800 text-sm">🕌 คะแนนละหมาด</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">20 สัปดาห์ · สัปดาห์ละ 5 วัน</p>
        </div>
        <div class="text-right">
          <p class="text-lg font-bold text-amber-600">${We}</p>
          <p class="text-[10px] text-gray-400">/ 10</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[520px] text-xs">
          <thead>
            <tr class="bg-gray-50 text-gray-500">
              <th class="px-2 py-2 text-left font-semibold">สัปดาห์</th>
              ${["อา","จ","อ","พ","พฤ"].map(h=>`<th class="px-2 py-2 text-center font-semibold">${h}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${Ve.map(h=>`<tr>
              <td class="px-2 py-2 font-semibold text-gray-600">สัปดาห์ ${h.n}</td>
              ${h.days.map(M=>{const X=Me[M.ds],ne=ft[X];return`<td class="px-1 py-1 text-center">
                  <span title="${(ne==null?void 0:ne.title)??"ยังไม่บันทึก"}" class="inline-flex items-center justify-center w-8 h-8 rounded-lg border text-[11px] font-bold ${(ne==null?void 0:ne.cls)??"bg-gray-50 text-gray-300 border-gray-100"}">${(ne==null?void 0:ne.label)??"—"}</span>
                </td>`}).join("")}
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="px-4 py-3 border-t border-gray-50 flex flex-wrap gap-2 text-[10px] text-gray-400">
        ${Object.values(ft).map(h=>`<span><b class="${h.cls.split(" ").find(M=>M.startsWith("text-"))??""}">${h.label}</b> ${h.title}</span>`).join("")}
      </div>
    </section>
  `,S={life:"คะแนนทักษะชีวิต",prayer:"คะแนนละหมาด",reading:"คะแนนอ่านคิดวิเคราะห์ฯ"}[t]??"คะแนนทักษะชีวิต",k={life:i("คะแนนทักษะชีวิต","🌱",z,"text-emerald-600"),prayer:s,reading:`
      <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
        <div class="px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 class="font-bold text-gray-800 text-sm">📝 ผลประเมินการอ่าน</h3>
            <p class="text-[11px] text-gray-400 mt-0.5">คำนวณจากคะแนนอ่านคิดวิเคราะห์ฯ ทั้งหมด</p>
          </div>
          <div class="text-right flex-shrink-0">
            ${Ie?`<span class="inline-flex px-3 py-1 rounded-full border text-sm font-bold ${Ie.cls}">${Ie.label}</span>`:'<span class="text-sm font-semibold text-gray-300">—</span>'}
            <p class="text-[11px] text-gray-400 mt-1">${de?`${ce} / 100`:"ยังไม่มีคะแนน"}</p>
          </div>
        </div>
        <div class="px-4 pb-4 grid grid-cols-2 gap-3 text-center">
          <div class="rounded-xl bg-sky-50 border border-sky-100 py-3">
            <p class="text-lg font-bold text-sky-700">${de||"—"}</p>
            <p class="text-[10px] text-sky-500">คะแนนรวม / ${we||"—"}</p>
          </div>
          <div class="rounded-xl bg-indigo-50 border border-indigo-100 py-3">
            <p class="text-lg font-bold text-indigo-700">${de?ce:"—"}</p>
            <p class="text-[10px] text-indigo-500">คะแนนเทียบ 100</p>
          </div>
        </div>
      </section>
      ${i("คะแนนอ่านคิดวิเคราะห์ฯ","📖",te,"text-sky-600")}
    `}[t]??i("คะแนนทักษะชีวิต","🌱",z,"text-emerald-600");Te(`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-1">
      <div>
        <h2 class="font-bold text-gray-800">📊 คะแนนของฉัน</h2>
        <p class="text-xs text-gray-400 mt-1">คะแนนประกอบรายภาคเรียน</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700">
        <span>ภาคเรียน</span>
        <select id="student-score-term" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700">
          ${g.slice().sort((h,M)=>_(h)===N?-1:_(M)===N?1:_(M).localeCompare(_(h),void 0,{numeric:!0})).map(h=>`<option value="${W(_(h))}" ${_(h)===D?"selected":""}>ภาค ${W(h.semester)}/${W(h.academic_year)}${_(h)===N?" (ปัจจุบัน)":" (ย้อนหลัง)"}</option>`).join("")}
        </select>
      </label>
    </div>
    <p class="text-xs text-gray-400 mb-2">ข้อมูลภาค ${E||"—"} / ${p||"—"} · ${D===N?"ภาคเรียนปัจจุบัน":"ข้อมูลย้อนหลัง"}</p>
    <p class="text-sm font-semibold text-gray-700 mb-4">${S}</p>
    ${k}
  `),(A=document.getElementById("student-score-term"))==null||A.addEventListener("change",h=>{const[M,X]=String(h.target.value).split(":").map(Number);localStorage.setItem(`pp5_student_score_term_${e.id}`,`${M}:${X}`),sr(e,t,{academicYear:M,semester:X})})}async function Pt(e){var b;Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[t,n,a]=await Promise.all([kt(e.id).catch(()=>[]),vs().catch(()=>({})),os(e.id).catch(()=>[])]),c=Object.fromEntries(a.filter(m=>m.status==="pending").map(m=>[m.class_id,m])),u=["อา","จ","อ","พ","พฤ","ศ","ส"],x=t.length?await ls(t.map(m=>m.id)).catch(()=>({})):{},g=m=>{const q=x[m]??[];if(!q.length)return"";const C={};return q.forEach(I=>{const z=I.day_of_week;C[z]||(C[z]=[]);const te=I.span_periods??1;for(let de=0;de<te;de++)C[z].push((I.period_no??0)+de)}),Object.entries(C).sort(([I],[z])=>Number(I)-Number(z)).map(([I,z])=>{const te=[...new Set(z)].sort((we,ce)=>we-ce),de=te.length===1?`คาบ ${te[0]}`:`คาบ ${te[0]}–${te[te.length-1]}`;return`${u[Number(I)]??I} ${de}`}).join(" · ")};if(!t.length){Te(`<div class="text-center py-16 text-gray-300">
      <p class="text-4xl mb-3">📚</p>
      <p class="font-medium text-gray-500">ยังไม่มีรายวิชา</p>
      <p class="text-xs mt-1">ติดต่อครูเพื่อลงทะเบียนรายวิชา</p>
    </div>`);return}const _=m=>{var I,z,te;if(m.subject_group_override)return m.subject_group_override==="sasana";const q=((I=m.master_subjects)==null?void 0:I.subject_group)??"";return(((te=(z=m.master_subjects)==null?void 0:z.teachers)==null?void 0:te.category)??"")==="ศาสนา"||q==="AGM"||q==="AGMVOC"},N=t.filter(m=>!_(m)),G=t.filter(m=>_(m)),D=(localStorage.getItem("studentSubjectsView")==="grid"?"grid":"list")==="grid",l=localStorage.getItem("studentSubjectsGroup")==="sasana"?"sasana":"samai";window._stuSetSubjectView=m=>{localStorage.setItem("studentSubjectsView",m==="grid"?"grid":"list"),Pt(e)},window._stuSetSubjectGroup=m=>{localStorage.setItem("studentSubjectsGroup",m==="sasana"?"sasana":"samai"),Pt(e)};const p=m=>{const q=m.master_subjects,C=q==null?void 0:q.teachers,I=Js(m,n);return D?`<button onclick="window._stuOpenClass(${m.id})"
        class="min-h-[132px] border border-l-4 rounded-2xl shadow-md p-2.5 text-left cursor-pointer hover:shadow-md transition overflow-hidden"
        style="background:${I.bg}; border-color:${I.border}; border-left-color:${I.color};">
        <div class="h-full flex flex-col">
          <div class="flex items-start justify-between gap-1">
            <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold max-w-full truncate"
              style="background:${I.badgeBg}; color:${I.text};">${I.short}</span>
          </div>
          <div class="mt-2 min-w-0">
            <p class="font-bold text-[12px] leading-tight line-clamp-2" style="color:${I.text};">${(q==null?void 0:q.subject_name)??"—"}</p>
            <p class="text-[10px] text-gray-400 mt-0.5 font-mono truncate">${(q==null?void 0:q.subject_code)??""}</p>
            <p class="text-[10px] text-gray-500 mt-1 truncate">${Ze(m.class_name)}</p>
            ${g(m.id)?`<p class="text-[9px] text-indigo-500 mt-0.5 font-medium truncate">🕐 ${g(m.id)}</p>`:'<p class="text-[9px] text-amber-500 mt-0.5 font-medium">⚠️ ยังไม่มีตารางสอน</p>'}
          </div>
          <div class="mt-auto pt-2 flex items-center gap-1.5 min-w-0">
            ${C!=null&&C.image_url?`<img src="${C.image_url}" class="w-5 h-5 rounded-full object-cover flex-shrink-0"/>`:`<div class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-600 font-medium flex-shrink-0">${((C==null?void 0:C.full_name)??"ค").charAt(0)}</div>`}
            <span class="text-[10px] text-gray-500 truncate">${(C==null?void 0:C.full_name)??"—"}</span>
          </div>
        </div>
      </button>`:`<div onclick="window._stuOpenClass(${m.id})"
      class="border border-l-4 rounded-2xl shadow-md p-4 cursor-pointer hover:shadow-md transition"
      style="background:${I.bg}; border-color:${I.border}; border-left-color:${I.color};">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <p class="font-bold text-sm leading-tight" style="color:${I.text};">${(q==null?void 0:q.subject_name)??"—"}</p>
          <p class="text-xs text-gray-400 mt-0.5 font-mono">${(q==null?void 0:q.subject_code)??""}</p>
          <p class="text-[11px] font-medium mt-1" style="color:${I.text};">${I.label}</p>
        </div>
        <div class="flex flex-col items-end gap-1 flex-shrink-0">
          <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold"
            style="background:${I.badgeBg}; color:${I.text};">${I.short}</span>
          <span class="text-[10px] text-gray-400">${(q==null?void 0:q.credit)??"—"} หน่วยกิต</span>
        </div>
      </div>
      ${g(m.id)?`<p class="text-[11px] text-indigo-500 font-medium mt-2">🕐 ${g(m.id)}</p>`:'<p class="text-[11px] text-amber-500 font-medium mt-2">⚠️ ครูยังไม่เชื่อมตารางสอน — โปรดแจ้งครูทราบ</p>'}
      <div class="flex items-center gap-3 mt-2 pt-2 border-t border-white/60">
        <div class="flex items-center gap-1.5">
          ${C!=null&&C.image_url?`<img src="${C.image_url}" class="w-6 h-6 rounded-full object-cover"/>`:`<div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600 font-medium">${((C==null?void 0:C.full_name)??"ค").charAt(0)}</div>`}
          <span class="text-xs text-gray-600">${(C==null?void 0:C.full_name)??"—"}</span>
        </div>
        <span class="ml-auto text-xs text-gray-400">${Ze(m.class_name)}</span>
      </div>
    </div>`},E=(m,q,C)=>C.length?`
      <div class="mb-5">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-base">${q}</span>
          <h3 class="font-bold text-gray-700 text-sm">${m}</h3>
          <span class="ml-1 text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">${C.length} วิชา</span>
        </div>
        <div class="${D?"grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3":"space-y-3 sm:grid sm:grid-cols-2 sm:gap-3"}">
          ${C.map(p).join("")}
        </div>
      </div>`:"";Te(`
    <div class="flex items-center justify-between gap-3 mb-3">
      <h2 class="font-bold text-gray-800">📚 รายวิชาของฉัน <span class="text-sm font-normal text-gray-400">(${t.length} วิชา)</span></h2>
      <div class="flex items-center bg-gray-100 rounded-xl p-1 flex-shrink-0">
        <button type="button" onclick="window._stuSetSubjectView('list')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${D?"text-gray-400":"bg-white text-emerald-600 shadow-sm"}">แถบ</button>
        <button type="button" onclick="window._stuSetSubjectView('grid')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${D?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}">กริด</button>
      </div>
    </div>
    <div class="flex gap-2 mb-2">
      <button type="button" onclick="window._stuSetSubjectGroup('samai')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${l==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">📖 สามัญ (${N.length})</button>
      <button type="button" onclick="window._stuSetSubjectGroup('sasana')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${l==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">🕌 ศาสนา (${G.length})</button>
    </div>
    <div class="flex justify-end mb-4">
      <button id="btn-manage-subject-groups" type="button" class="text-xs text-indigo-600 font-semibold hover:text-indigo-800">🔧 จัดการกลุ่มรายวิชา</button>
    </div>
    ${l==="samai"?E("วิชาสามัญ","📖",N):E("วิชาศาสนา","🕌",G)}
  `),(b=document.getElementById("btn-manage-subject-groups"))==null||b.addEventListener("click",()=>{rr(e,t,c,_)})}function rr(e,t,n,a){var N;(N=document.getElementById("subject-group-mgr"))==null||N.remove();const c=document.createElement("div");c.id="subject-group-mgr",c.className="fixed inset-0 z-[400] bg-white flex flex-col";const u=(G,R)=>{const D=G.master_subjects,l=n[G.id];return`
    <div class="flex items-center justify-between gap-3 border border-gray-100 rounded-xl p-3">
      <p class="font-semibold text-sm text-gray-800 truncate min-w-0">${(D==null?void 0:D.subject_name)??"—"}</p>
      ${l?'<span class="text-[11px] font-semibold text-amber-500 whitespace-nowrap flex-shrink-0">⏳ รอตรวจสอบ</span>':R?`<button class="sgm-move-btn text-[11px] font-semibold text-indigo-600 border border-indigo-200 rounded-lg px-2.5 py-1.5 hover:bg-indigo-50 whitespace-nowrap flex-shrink-0"
              data-class-id="${G.id}" data-requested="samai">ย้ายไป 📖 สามัญ</button>`:""}
    </div>`};let x="samai";const g=()=>{const G=t.filter(D=>(a(D)?"sasana":"samai")===x),R=c.querySelector("#sgm-list");R.innerHTML=G.length?G.map(D=>u(D,x==="sasana")).join(""):'<p class="text-center text-gray-400 text-sm py-8">ไม่มีวิชาในกลุ่มนี้</p>',R.querySelectorAll(".sgm-move-btn").forEach(D=>{D.addEventListener("click",async()=>{var E,b;const l=Number(D.dataset.classId),p=t.find(m=>m.id===l);if(confirm(`ขอย้ายวิชา "${((E=p==null?void 0:p.master_subjects)==null?void 0:E.subject_name)??""}" ไปกลุ่ม 📖 สามัญ?
(ต้องรอแอดมินตรวจสอบและอนุมัติก่อนจึงจะมีผลจริง)`)){D.disabled=!0,D.textContent="กำลังส่ง...";try{await ps(l,"samai"),Da({title:"🔀 มีคำขอย้ายกลุ่มวิชาใหม่",body:`นักเรียนขอย้ายวิชา "${((b=p==null?void 0:p.master_subjects)==null?void 0:b.subject_name)??""}" ไปกลุ่ม 📖 สามัญ — รอตรวจสอบ`,url:"dashboard.html"}).catch(()=>{}),F("ส่งคำขอแล้ว รอแอดมินตรวจสอบ","success"),c.remove(),Pt(e)}catch(m){F("ส่งคำขอไม่สำเร็จ: "+Re(m),"error"),D.disabled=!1,D.textContent="ย้ายไป 📖 สามัญ"}}})})};c.innerHTML=`
    <div class="flex items-center gap-3 px-4 py-4 border-b border-gray-100 flex-shrink-0">
      <button id="sgm-back" class="text-emerald-600 font-medium text-sm">← กลับ</button>
      <h3 class="font-bold text-gray-800 flex-1">🔧 จัดการกลุ่มรายวิชา</h3>
    </div>
    <div class="px-4 pt-3 pb-2 flex-shrink-0 space-y-2">
      <p class="text-[11px] text-gray-400 leading-relaxed">บางวิชาสามัญอาจถูกจัดเข้ากลุ่มศาสนาไปเพราะครูผู้สอนอยู่หมวดศาสนา — ขอย้ายกลับได้ที่นี่ แต่จะยังไม่มีผลทันที ต้องรอแอดมินตรวจสอบและอนุมัติก่อนเสมอ</p>
      <div class="flex gap-2">
        <button id="sgm-tab-samai" class="sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition"></button>
        <button id="sgm-tab-sasana" class="sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition"></button>
      </div>
    </div>
    <div id="sgm-list" class="flex-1 overflow-y-auto px-4 py-3 space-y-2"></div>`,document.body.appendChild(c),c.querySelector("#sgm-back").addEventListener("click",()=>c.remove());const _=()=>{c.querySelector("#sgm-tab-samai").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,c.querySelector("#sgm-tab-samai").textContent=`📖 สามัญ (${t.filter(G=>!a(G)).length})`,c.querySelector("#sgm-tab-sasana").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,c.querySelector("#sgm-tab-sasana").textContent=`🕌 ศาสนา (${t.filter(G=>a(G)).length})`};c.querySelector("#sgm-tab-samai").addEventListener("click",()=>{x="samai",_(),g()}),c.querySelector("#sgm-tab-sasana").addEventListener("click",()=>{x="sasana",_(),g()}),_(),g()}async function nr(e,t="samai"){Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const n=await ua(e.id).catch(()=>[]),a=l=>{var b,m,q,C,I;const p=((m=(b=l._class)==null?void 0:b.master_subjects)==null?void 0:m.subject_group)??"";return(((I=(C=(q=l._class)==null?void 0:q.master_subjects)==null?void 0:C.teachers)==null?void 0:I.category)??"")==="ศาสนา"||p==="AGM"||p==="AGMVOC"},c=n.filter(l=>!a(l)),u=n.filter(l=>a(l)),x=l=>l?new Date(l).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",g=(l,p)=>l.due_at?new Date(p).getTime()>new Date(l.due_at).getTime():!1,_=l=>l.due_at?Date.now()>new Date(l.due_at).getTime():!1,N=l=>{var m,q;const p=l.mySubmission,E=p?g(l,p.submitted_at):!1,b=!p&&_(l);return`<div onclick="window._stuOpenClass(${l.class_id})"
      class="bg-white rounded-2xl border ${p?"border-emerald-100":b?"border-red-200":"border-gray-200"} shadow-sm p-3.5 cursor-pointer hover:shadow-md transition">
      <div class="flex items-start justify-between gap-2 mb-1">
        <p class="text-[10px] font-semibold text-gray-400 truncate">${W(((q=(m=l._class)==null?void 0:m.master_subjects)==null?void 0:q.subject_name)??"")}</p>
        ${p?`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${E?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${E?"⏰ ส่งช้า":"✅ ทำแล้ว"}</span>`:`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${b?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${b?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      <p class="font-semibold text-gray-800 text-sm">${W(l.title)}</p>
      <p class="text-xs text-gray-400 mt-1">📅 กำหนดส่ง: ${x(l.due_at)}</p>
      ${_a(p)}
      ${p!=null&&p.teacher_feedback?`<p class="text-[11px] text-indigo-600 mt-1.5">💬 ${W(p.teacher_feedback)}</p>`:""}
    </div>`},G=l=>{if(!l.length)return'<div class="text-center py-14 text-gray-300"><p class="text-4xl mb-2">📭</p><p class="text-sm">ไม่มีงานในกลุ่มนี้</p></div>';const p=l.filter(gt).sort((b,m)=>(b.due_at?new Date(b.due_at).getTime():1/0)-(m.due_at?new Date(m.due_at).getTime():1/0)),E=l.filter(b=>b.mySubmission&&b.mySubmission.status!=="rejected").sort((b,m)=>new Date(m.mySubmission.submitted_at).getTime()-new Date(b.mySubmission.submitted_at).getTime());return`
      <div class="mb-5">
        <p class="text-xs font-bold text-red-500 mb-2">🔴 ค้างอยู่ (${p.length})</p>
        ${p.length?`<div class="space-y-2.5">${p.map(N).join("")}</div>`:'<p class="text-xs text-gray-300">ไม่มีงานค้าง 🎉</p>'}
      </div>
      <div>
        <p class="text-xs font-bold text-emerald-600 mb-2">✅ ทำแล้ว (${E.length})</p>
        ${E.length?`<div class="space-y-2.5">${E.map(N).join("")}</div>`:'<p class="text-xs text-gray-300">ยังไม่มีงานที่ทำเสร็จ</p>'}
      </div>`},R=c.filter(gt).length,D=u.filter(gt).length;Te(`
    <div class="flex items-center justify-between gap-3 mb-4">
      <h2 class="font-bold text-gray-800">📝 ภาระงานของฉัน</h2>
    </div>
    <div class="flex gap-2 mb-4">
      <button data-grp="samai" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${t==="samai"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        📖 สามัญ ${R?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${t==="samai"?"bg-white/25":"bg-red-100 text-red-600"}">${R}</span>`:""}
      </button>
      <button data-grp="sasana" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${t==="sasana"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        🕌 ศาสนา ${D?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${t==="sasana"?"bg-white/25":"bg-red-100 text-red-600"}">${D}</span>`:""}
      </button>
    </div>
    <div id="stu-assign-content">${G(t==="sasana"?u:c)}</div>
  `),document.querySelectorAll(".stu-assign-tab").forEach(l=>{l.addEventListener("click",()=>nr(e,l.dataset.grp))})}async function or(e,t,n="todo",a=null){var ve;Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const u=(await kt(e.id,a==null?void 0:a.academicYear,a==null?void 0:a.semester).catch(()=>[])).find(o=>o.id===t);if(!u){Te('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}const{getClassAnnouncements:x}=await $t(async()=>{const{getClassAnnouncements:o}=await import("./api-C0Nj2Cmh.js").then(w=>w.f0);return{getClassAnnouncements:o}},__vite__mapDeps([0,1,2,3])).catch(()=>({})),g=Ft(u.skill_group),[{columns:_,scores:N},G,R,D,l,p,E,b]=await Promise.all([Ya(e.id,t).catch(()=>({columns:[],scores:[]})),Ua(e.id,t).catch(()=>[]),Rt(e.id).catch(()=>[]),x?x(t).catch(()=>[]):Promise.resolve([]),fa(t,e.id).catch(()=>[]),Ka(t,e.id).catch(()=>[]),Ja(t).catch(()=>[]),g?Ba(u.academic_year,u.semester,"สามัญ").catch(()=>null):Promise.resolve([])]),m=["EH","EI","EJ"],q=(b==null?void 0:b.slice(0,3).findIndex(o=>o.name==="ความสะอาด"))??-1,C=b===null?m:m.filter((o,w)=>w===q&&!b[w].show_to_students),I=o=>o.assignment_name!=="ความสะอาด"||!C.includes(o.sheet_column),z=await ya(l.map(o=>o.id),e.id).catch(()=>new Set),te=window._pp5SystemCfg??await dt().catch(()=>({})),de=ws(te.semester_start),we=E.find(o=>de>=o.week_start&&de<=o.week_end),ce=R.filter(o=>{var w;return((w=o.classes)==null?void 0:w.id)===t}),Ie=Object.fromEntries(N.map(o=>[o.assignment_id,o])),Me=u.master_subjects,Ve=Me==null?void 0:Me.teachers,De=await Ta(t).catch(()=>(F("โหลดค่าปัดเลขร่วมไม่สำเร็จ","error"),null)),Be=o=>Ra(_,o,w=>{var Z,ge;return((Z=Ie[w])==null?void 0:Z.final_score)??((ge=Ie[w])==null?void 0:ge.original_score)},Ie[o.id]),He=_.filter(Et),We=_.filter(o=>o.column_type==="derived"),i=_.filter(o=>!Qt(o)&&!Et(o)&&!["override","derived"].includes(o.column_type)),s=_.filter(o=>Qt(o)&&!Et(o)&&!["override","derived"].includes(o.column_type)),S=i.reduce((o,w)=>o+(w.max_score||0),0),k=s.reduce((o,w)=>o+(w.max_score||0),0),A=i.reduce((o,w)=>o+Be(w),0),h=s.reduce((o,w)=>o+Be(w),0),M=He.reduce((o,w)=>o+Be(w),0),X=We.reduce((o,w)=>o+Be(w),0),ne=We.reduce((o,w)=>o+Number(w.max_score||0),0),ue=A+h+X,je=Pa(De,ue),Le=S+k+ne,oe=Le>0?je/Le*100:0,_e=_.filter(Aa),he=_e.filter(o=>{const w=Ie[o.id];return o.column_type==="derived"||w&&(w.final_score!=null||w.original_score!=null)}),et=_e.length>0&&he.length===_e.length,v=G.length,L=G.filter(o=>o.status==="present").length,T=v>0?Math.round(L/v*100):null,U=o=>o>=80?{label:"ดีเยี่ยม",cls:"bg-emerald-100 text-emerald-700"}:o>=65?{label:"ดี",cls:"bg-blue-100 text-blue-700"}:o>=50?{label:"พอใช้",cls:"bg-yellow-100 text-yellow-700"}:{label:"ปรับปรุง",cls:"bg-red-100 text-red-600"},se=o=>o>=80?4:o>=75?3.5:o>=70?3:o>=65?2.5:o>=60?2:o>=55?1.5:o>=50?1:0,$e=et&&Le>0?{...U(oe),point:se(oe)}:null,Se=o=>{const w=Ie[o.id],ge=o.column_type==="derived"||w&&(w.final_score!=null||w.original_score!=null)?Be(o):null,K=ge!=null&&o.max_score>0?Math.round(ge/o.max_score*100):null,Y=(w==null?void 0:w.retake_score)!=null;return`<tr class="border-b border-gray-100 last:border-0">
      <td class="py-2.5 px-3 text-xs text-gray-700 w-full">
        ${o.assignment_name}
        ${Y?'<span class="ml-1 text-[10px] text-purple-500">(ปรับ)</span>':""}
      </td>
      <td class="py-2.5 px-3 text-center text-xs font-bold ${ge!=null?"text-blue-600":"text-gray-300"} whitespace-nowrap">
        ${ge!=null?Lt(De,Fa(o),ge,o.column_type==="derived"?2:1):"—"}
      </td>
      <td class="py-2.5 px-3 text-center text-xs text-gray-400 whitespace-nowrap">${o.max_score!=null?"/"+o.max_score:'<span class="text-amber-500 text-[10px]">โบนัส</span>'}</td>
      <td class="py-2.5 px-3 text-center text-xs ${ge!=null?"text-gray-500":"text-gray-300"} whitespace-nowrap">
        ${o.max_score!=null?K!=null?K+"%":"—%":""}
      </td>
    </tr>`},Oe=(o,w,Z,ge,K)=>{if(!o.length)return"";const Y=Z>0?Math.round(w/Z*100):0;return`
    <div class="mb-4">
      <div class="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100">
        <span class="text-sm">${K}</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="bg-gray-50 text-[10px] text-gray-400 uppercase tracking-wide">
              <th class="py-2 px-3 text-left font-semibold">ชื่องาน</th>
              <th class="py-2 px-3 text-center font-semibold">คะแนน</th>
              <th class="py-2 px-3 text-center font-semibold">เต็ม</th>
              <th class="py-2 px-3 text-center font-semibold">%</th>
            </tr>
          </thead>
          <tbody>
            ${o.filter(I).map(Se).join("")}
            <tr class="${ge}">
              <td class="py-2.5 px-3 text-xs font-bold text-gray-700">รวม</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-800">${Lt(De,o===i?"mid_subtotal":o===s?"fin_subtotal":"bonus_subtotal",w)}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-500">/${Z}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-600">${Y}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`},ze=Ks(u),me=()=>`
    <div class="${ze.bg} ${ze.border} border border-l-4 ${ze.accent} rounded-2xl p-4 mb-4 flex items-start gap-3">
      <div class="w-12 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-xl font-bold border-2 border-white shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-bold ${ze.text} text-sm leading-tight">${(Me==null?void 0:Me.subject_name)??"—"}</p>
        <p class="text-[11px] text-gray-400 font-mono mt-0.5">${(Me==null?void 0:Me.subject_code)??""}</p>
        <p class="text-xs text-gray-500 mt-0.5">${e.full_name} · ${e.student_code}</p>
        <p class="text-[11px] text-gray-400 mt-0.5">${(Ve==null?void 0:Ve.full_name)??"—"} · ${Ze(u.class_name)}</p>
      </div>
      <div class="flex-shrink-0 text-right">
        <p class="text-2xl font-bold text-gray-800">${Le>0?Lt(De,"total",ue):"—"}</p>
        <p class="text-[10px] text-gray-400">/${Le} คะแนน</p>
        ${M>0?`<p class="text-[10px] text-amber-500 font-medium">คะแนนพิเศษ ${M.toFixed(1).replace(/\.0$/,"")} (แยก ไม่บวกยอดรวม)</p>`:""}
        ${$e?`<div class="mt-1 flex items-center justify-end gap-1.5"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-extrabold">เกรด ${$e.point.toFixed(1)}</span><span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${$e.cls}">${$e.label}</span></div>`:Le>0?`<span class="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">ยังไม่สรุปเกรด (${he.length}/${_e.length} หัวข้อ)</span>`:""}
      </div>
    </div>`,Pe=o=>{const w=pt[o.status]??pt.pending,Z=o.class_score_columns,ge=Tt(o.requested_date);return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
      <div class="flex items-start justify-between gap-2 mb-2">
        <div class="min-w-0">
          <p class="font-semibold text-gray-800 text-sm truncate">${o.request_type}</p>
          ${Z?`<p class="text-[11px] text-gray-400 mt-0.5">${Z.assignment_name}</p>`:""}
        </div>
        <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${w.cls}">${w.label}</span>
      </div>
      <div class="space-y-1 text-xs text-gray-500">
        <p>📅 ${mt(o.requested_date)}${o.requested_period_no?` · คาบ ${o.requested_period_no}`:""}${ge?` · ${ge}`:""}</p>
        ${o.reason?`<p>💬 ${o.reason}</p>`:""}
        ${o.teacher_comment?`<p class="${o.status==="approved"?"text-emerald-600":"text-red-500"}">👩‍🏫 ${o.teacher_comment}</p>`:""}
      </div>
      ${o.status==="pending"?`
        <button onclick="window._stuCancelRequest(${o.id}, ${t})"
          class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">✕ ยกเลิกคำร้อง</button>`:""}
    </div>`},le=()=>{const o=[],w=p.filter(gt);w.length>0&&o.push(`
        <button onclick="window._stuOpenClassTab(${t},'assignments')"
          class="w-full bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-center gap-3 text-left hover:border-indigo-300 transition">
          <span class="text-2xl flex-shrink-0">📚</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">งานที่ยังไม่ได้ส่ง</p>
            <p class="text-xs text-gray-400 mt-0.5">${w.length} งาน — แตะเพื่อดู/ส่งงาน</p>
          </div>
          <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">${w.length}</span>
        </button>`);const Z=ce.filter(d=>d.status==="pending");Z.length>0&&Z.forEach(d=>{const $=d.class_score_columns,V=Tt(d.requested_date);o.push(`
          <div class="bg-white rounded-2xl border border-amber-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">⏳</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${d.request_type} — รอครูอนุมัติ</p>
              ${$?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${$.assignment_name}</p>`:""}
              <p class="text-xs text-amber-600 mt-0.5">📅 ${mt(d.requested_date)}${d.requested_period_no?` · คาบ ${d.requested_period_no}`:""}${V?` · ${V}`:""}</p>
            </div>
            <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอดำเนินการ</span>
          </div>`)});const ge=ce.filter(d=>d.status==="approved"&&d.exam_attended==null);ge.length>0&&ge.forEach(d=>{const $=d.class_score_columns,V=Tt(d.requested_date);o.push(`
          <div class="bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">✅</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${d.request_type} — อนุมัติแล้ว รอสอบ</p>
              ${$?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${$.assignment_name}</p>`:""}
              <p class="text-xs text-emerald-600 mt-0.5">📅 ${mt(d.requested_date)}${d.requested_period_no?` · คาบ ${d.requested_period_no}`:""}${V?` · ${V}`:""}</p>
              ${d.teacher_comment?`<p class="text-xs text-gray-400 mt-0.5">💬 ${d.teacher_comment}</p>`:""}
            </div>
          </div>`)}),l.forEach(d=>{const $=d.attempts.filter(Fe=>Fe.status==="submitted"||Fe.status==="terminated_violation").reduce((Fe,Ce)=>Math.max(Fe,Ce.score_pct??0),null),V=d.attempts.length&&d.attempts[d.attempts.length-1].status==="terminated_violation"?d.attempts[d.attempts.length-1]:null,f=d.attempts.find(Fe=>Fe.status==="in_progress"),B=d.attempts.filter(Fe=>Fe.status==="submitted"||Fe.status==="terminated_violation").length,O=d.status==="closed"&&d.makeupAccess&&Date.now()>=new Date(d.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(d.makeupAccess.closes_at).getTime(),J=d.status==="closed"&&d.makeupAccess&&(O||f),H=d.status==="started"||J;let ae="",fe="";d.status==="announced"?ae='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอครูเริ่ม</span>':H&&z.has(d.id)?ae='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✅ ยืนยันคะแนนสุดท้ายแล้ว</span>':H&&V?ae='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">🔒 ถูกล็อก — ติดต่อครูผู้สอน</span>':H&&f?(ae=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${J?"กำลังทำสอบชดเชย":"กำลังทำอยู่"}</span>`,fe=`<button onclick="window._stuStartQuiz('${d.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">ทำต่อ →</button>`):H&&B>=d.max_attempts?ae='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ทำครบจำนวนครั้งแล้ว</span>':H?(ae=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${J?"bg-teal-50 text-teal-700 border border-teal-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${J?"เปิดสอบชดเชย":"เปิดสอบอยู่"}</span>`,fe=`<button onclick="window._stuStartQuiz('${d.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">เข้าสอบ →</button>`):d.status==="closed"&&(ae='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ปิดสอบแล้ว</span>'),o.push(`
        <div class="bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-start gap-3">
          <span class="text-2xl flex-shrink-0">📝</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">${W(d.title)}</p>
            <p class="text-xs text-gray-400 mt-0.5">${d.num_questions} ข้อ${d.time_limit_minutes?` · ${d.time_limit_minutes} นาที`:""} · ทำได้ ${B}/${d.max_attempts} ครั้ง</p>
            ${$!=null?`<p class="text-xs text-indigo-600 font-bold mt-0.5">คะแนนล่าสุด: ${$.toFixed(1)}%</p>`:""}
            <div class="mt-1">${ae}</div>
            ${fe}
          </div>
        </div>`)});const K=[u.day1_date,u.day2_date,u.day3_date,u.day4_date,u.day5_date,u.day6_date].filter(Boolean),Y=new Date;Y.setHours(0,0,0,0);const ke=K.map(d=>{const $=new Date(d);return $.setHours(0,0,0,0),$}).filter(d=>d>=Y).sort((d,$)=>d-$);if(ke.length>0){const d=ke[0],$=Math.round((d-Y)/864e5),V=$===0?"🔴 วันนี้!":$===1?"🟡 พรุ่งนี้":`⏰ อีก ${$} วัน`,f=St[d.getDay()]??"";o.push(`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 flex flex-col items-center justify-center flex-shrink-0">
            <span class="text-xs text-emerald-600 font-bold">${f}</span>
            <span class="text-lg font-extrabold text-emerald-700 leading-tight">${d.getDate()}</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">📅 วันเรียนถัดไป</p>
            <p class="text-xs text-gray-400 mt-0.5">${mt(ga(d))}</p>
          </div>
          <span class="text-xs font-bold ${$===0?"text-red-500":$===1?"text-amber-500":"text-emerald-600"}">${V}</span>
        </div>`)}const r={general:{label:"ประกาศ",icon:"📢",bg:"bg-gray-50",border:"border-gray-200"},deadline:{label:"กำหนดส่งงาน/สอบ",icon:"⏰",bg:"bg-red-50",border:"border-red-200"},learning_doc:{label:"เอกสารประกอบการเรียน",icon:"📄",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{label:"เอกสารแบบฝึกเพิ่มเติม",icon:"📝",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{label:"เอกสารแนวข้อสอบ",icon:"📋",bg:"bg-amber-50",border:"border-amber-200"}},y=d=>{if(!d)return"";const $=new Date(d),f=$-new Date,B=Math.floor(f/6e4),O=$.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"});if(f<0)return`<span class="text-red-500 font-bold text-xs">⛔ หมดเวลาแล้ว · ${O}</span>`;if(B<60)return`<span class="text-red-600 font-bold text-xs">🔴 อีก ${B} นาที · ${O}</span>`;const J=Math.floor(B/60);return J<24?`<span class="text-orange-500 font-semibold text-xs">🟠 อีก ${J} ชม. ${B%60} น. · ${O}</span>`:`<span class="text-amber-600 font-semibold text-xs">📅 อีก ${Math.floor(J/24)} วัน · ${O}</span>`};return D.length>0&&[...D].sort((d,$)=>($.priority||0)-(d.priority||0)).forEach(d=>{const $=r[d.ann_type]??r.general,V=d.ann_type==="deadline"&&d.deadline_at?y(d.deadline_at):"";o.push(`
          <div class="rounded-2xl border ${$.border} ${$.bg} p-4">
            <div class="flex items-start gap-3">
              <span class="text-xl flex-shrink-0">${$.icon}</span>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1 flex-wrap">
                  ${d.priority>0?'<span class="text-[10px] font-bold text-amber-600">📌 ปักหมุด</span>':""}
                  <span class="text-[10px] text-gray-500">${$.label}</span>
                </div>
                <p class="text-sm font-semibold text-gray-800">${d.title??""}</p>
                ${d.body?`<p class="text-xs text-gray-500 mt-1">${d.body}</p>`:""}
                ${V?`<div class="mt-2">${V}</div>`:""}
                ${d.file_url?`<a href="${d.file_url}" target="_blank" rel="noopener"
                  class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">
                  📎 เปิดไฟล์แนบ →</a>`:""}
              </div>
            </div>
          </div>`)}),`
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-bold text-gray-800">✅ ภารกิจ / สิ่งที่ต้องทำ</h2>
      </div>
      ${o.length?`<div class="space-y-3">${o.join("")}</div>`:`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
          <p class="text-4xl mb-2">🎉</p>
          <p class="text-sm font-medium text-gray-500">ไม่มีรายการที่ต้องทำ</p>
          <p class="text-xs mt-1">ถ้าครูประกาศกำหนดสอบหรือแจ้งงานในรายวิชา ระบบจะแสดงพร้อมนับถอยหลังที่นี่</p>
        </div>`}`},Qe=()=>`
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-bold text-gray-800">📊 สรุปคะแนน</h2>
      ${Le>0?`<span class="text-xs text-gray-400">${oe.toFixed(0)}% รวม</span>`:""}
    </div>
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${_.length===0?'<p class="px-4 py-8 text-center text-xs text-gray-300">ยังไม่มีคะแนน</p>':`<div>
            ${Oe(i,A,S,"bg-blue-50","📘 กลางภาค")}
            ${Oe(s,h,k,"bg-purple-50","📙 ปลายภาค")}
            ${Oe(We,X,ne,"bg-indigo-50","🔢 คะแนนสูตร")}
            ${He.length?Oe(He,He.reduce((o,w)=>o+Be(w),0),0,"bg-amber-50","⭐ คะแนนพิเศษ (ไม่รวมเกรด)"):""}
          </div>`}
    </div>
    ${v>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📅 การเข้าเรียน</h3>
        ${T!==null?`<span class="text-xs text-gray-400">${L}/${v} คาบ · ${T}%</span>`:""}
      </div>
      <div class="px-4 py-3 grid grid-cols-5 gap-1.5">
        ${G.map(o=>`
        <div class="flex flex-col items-center gap-0.5">
          <span class="text-[9px] text-gray-400">${o.session_number}</span>
          <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                       ${Gs[o.status]??"bg-gray-50 text-gray-400"}">
            ${Qs[o.status]??"?"}
          </span>
        </div>`).join("")}
      </div>
    </div>`:""}`,Ue=()=>`
    <button onclick="window._stuOpenRequest(${t})"
      class="w-full mb-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
             hover:bg-indigo-700 transition flex items-center justify-center gap-2">
      📝 ยื่นคำร้องสอบย้อนหลัง / ปรับคะแนน
    </button>
    <h2 class="font-bold text-gray-800 mb-3">ประวัติคำร้องในรายวิชานี้</h2>
    ${ce.length?`<div class="space-y-3">${ce.map(Pe).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีคำร้องในรายวิชานี้</p>
      </div>`}`,qe=o=>o?new Date(o).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",P=(o,w)=>o.due_at?new Date(w).getTime()>new Date(o.due_at).getTime():!1,re=o=>o.due_at?Date.now()>new Date(o.due_at).getTime():!1,Ee=o=>{var Y,ke;const w=o.mySubmission,Z=(w==null?void 0:w.status)==="rejected",ge=w?P(o,w.submitted_at):!1,K=!w&&re(o);return`<div class="bg-white rounded-2xl border ${Z?"border-red-200":w?"border-emerald-100":K?"border-red-100":"border-gray-200"} shadow-sm p-4">
      <div class="flex items-start justify-between gap-2 mb-1.5">
        <p class="font-semibold text-gray-800 text-sm">${W(o.title)}</p>
        ${Z?'<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">❌ ถูกตีกลับ ให้แก้ไข</span>':w?`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${ge?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${ge?"⏰ ส่งช้า":"✅ ส่งแล้ว"}</span>`:`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${K?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${K?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      ${o.description?`<p class="text-xs text-gray-500 mb-1.5">${W(o.description)}</p>`:""}
      <p class="text-xs text-gray-400 mb-2">📅 กำหนดส่ง: ${qe(o.due_at)}</p>
      ${(Y=o.attachment_urls)!=null&&Y.length?`<div class="flex flex-wrap gap-1.5 mb-2">${o.attachment_urls.map(r=>`<a href="${W(r.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600">📎 ${W(r.name)}</a>`).join("")}</div>`:""}
      ${(ke=w==null?void 0:w.file_urls)!=null&&ke.length?`<div class="border-t border-gray-50 pt-2 mt-1"><p class="text-[10px] text-gray-400 mb-1">ไฟล์ที่ส่ง (${new Date(w.submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})})</p>
        <div class="flex flex-wrap gap-1.5">${w.file_urls.map(r=>`<a href="${W(r.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700">📎 ${W(r.name)}</a>`).join("")}</div></div>`:""}
      ${_a(w)}
      ${w!=null&&w.teacher_feedback?Z?`<div class="bg-red-50 border border-red-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-red-500 mb-0.5">❌ เหตุผลที่ถูกตีกลับ</p><p class="text-xs text-red-800">${W(w.teacher_feedback)}</p></div>`:`<div class="bg-indigo-50 border border-indigo-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-indigo-500 mb-0.5">💬 คอมเมนต์จากครู</p><p class="text-xs text-indigo-800">${W(w.teacher_feedback)}</p></div>`:""}
      <button class="stu-submit-assign-btn mt-3 w-full py-2 rounded-xl text-xs font-bold ${Z?"bg-red-600 text-white hover:bg-red-700":w?"bg-gray-100 text-gray-600 hover:bg-gray-200":"bg-indigo-600 text-white hover:bg-indigo-700"}" data-aid="${o.id}">${Z?"📤 ส่งแก้ไขใหม่":w?"📤 ส่งใหม่ (แทนที่ของเดิม)":"📤 ส่งงาน"}</button>
    </div>`},pe=n==="scores"?Qe():n==="requests"?Ue():n==="assignments"?`
    <h2 class="font-bold text-gray-800 mb-3">📚 งานที่ได้รับมอบหมาย</h2>
    ${p.length?`<div class="space-y-3">${p.map(Ee).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีงานที่ได้รับมอบหมายในวิชานี้</p>
      </div>`}`:le();Te(`
    <div class="flex items-center justify-between gap-2 mb-3">
      <button onclick="window._stuBackFromSubject()" class="text-xs text-gray-400 hover:text-emerald-600 flex items-center gap-1">← ${window._stuFromTimetable?"ตารางเรียน":"รายวิชาอื่น"}</button>
      ${(ve=window._pp5TfbAccess)!=null&&ve.student_visible?`<button type="button" onclick="window._stuOpenTeacherFeedback(${Number(u.id)})" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg><span>ประเมินหรือร้องเรียนวิชานี้</span></button>`:""}
    </div>
    ${me()}
    ${we?`
    <div class="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 mb-4">
      <p class="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">📘 สัปดาห์นี้ — สัปดาห์ที่ ${de}</p>
      <p class="text-sm font-bold text-indigo-700 mt-0.5">${W(we.topic)}</p>
      ${we.description?`<p class="text-xs text-indigo-400 mt-0.5">${W(we.description)}</p>`:""}
    </div>`:""}
    ${pe}
  `),window._stuCancelRequest=async(o,w=t)=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await ia(o),F("ยกเลิกคำร้องแล้ว","success"),window._stuOpenClassTab(w,"requests")}catch(Z){F("ยกเลิกไม่สำเร็จ: "+Re(Z),"error")}},window._stuStartQuiz=async o=>{try{const w=await ha(o,e.id).catch(()=>null);if(w&&w.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${w.id}`;return}const Z=await va(o);window.location.href=`quiz-exam.html?attempt=${Z.id}`}catch(w){F("เข้าสอบไม่สำเร็จ: "+Re(w),"error")}},document.querySelectorAll(".stu-submit-assign-btn").forEach(o=>{o.addEventListener("click",()=>{const w=p.find(Z=>Z.id===parseInt(o.dataset.aid,10));w&&be(w)})});function be(o){var Z;(Z=document.getElementById("stu-submit-modal"))==null||Z.remove();const w=document.createElement("div");w.id="stu-submit-modal",w.className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4",w.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-3 animate-fade">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">📤 ส่งงาน — ${W(o.title)}</h3>
          <button id="ss-close" class="text-gray-400 hover:text-gray-700 text-lg">✕</button>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-500 mb-1">แนบไฟล์ (เลือกได้หลายไฟล์)</label>
          <input id="ss-files" type="file" multiple class="w-full text-xs" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-500 mb-1">หมายเหตุถึงครู (ไม่บังคับ)</label>
          <textarea id="ss-note" rows="2" class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300"></textarea>
        </div>
        <button id="ss-submit" class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700">ส่งงาน</button>
      </div>`,document.body.appendChild(w),w.addEventListener("click",ge=>{ge.target===w&&w.remove()}),w.querySelector("#ss-close").addEventListener("click",()=>w.remove()),w.querySelector("#ss-submit").addEventListener("click",async()=>{var Y;const ge=[...w.querySelector("#ss-files").files??[]];if(!ge.length&&!o.mySubmission){F("เลือกไฟล์อย่างน้อย 1 ไฟล์ก่อนส่งนะ","warning");return}const K=w.querySelector("#ss-submit");K.disabled=!0,K.textContent="กำลังส่ง...";try{const ke=[];for(const y of ge)ke.push(await ks(y,`class-${t}/student-${e.id}`));const r=ke.length?ke:((Y=o.mySubmission)==null?void 0:Y.file_urls)??[];await Za(o.id,e.id,r,w.querySelector("#ss-note").value.trim()||null),F("ส่งงานสำเร็จ ✅","success"),w.remove(),or(e,t,"assignments")}catch(ke){F("ส่งงานไม่สำเร็จ: "+Re(ke),"error"),K.disabled=!1,K.textContent="ส่งงาน"}})}}async function lr(e){Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const t=await Rt(e.id).catch(()=>[]),n=`<button onclick="window._stuNav('subjects')"
    class="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
           hover:bg-indigo-700 transition mb-4">
    + ยื่นคำร้องใหม่ (เลือกรายวิชาก่อน)
  </button>`;if(!t.length){Te(`
      <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน</h2>
      ${n}
      <div class="text-center py-12 text-gray-300">
        <p class="text-4xl mb-3">📭</p>
        <p class="text-sm">ยังไม่มีคำร้อง</p>
      </div>`);return}Te(`
    <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน <span class="text-sm font-normal text-gray-400">(${t.length} รายการ)</span></h2>
    ${n}
    <div class="space-y-3">
      ${t.map(a=>{var g,_;const c=pt[a.status]??pt.pending,u=a.classes,x=a.class_score_columns;return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="min-w-0">
              <p class="font-semibold text-gray-800 text-sm truncate">${((g=u==null?void 0:u.master_subjects)==null?void 0:g.subject_name)??"—"}</p>
              <p class="text-[11px] text-gray-400 font-mono">${((_=u==null?void 0:u.master_subjects)==null?void 0:_.subject_code)??""}</p>
            </div>
            <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${c.cls}">${c.label}</span>
          </div>
          <div class="space-y-1 text-xs text-gray-500">
            <p>📋 ประเภท: <span class="text-gray-700 font-medium">${a.request_type}</span></p>
            ${x?`<p>📝 หัวข้อ: <span class="text-gray-700">${x.assignment_name}</span></p>`:""}
            <p>📅 วันที่ขอสอบ: <span class="text-gray-700">${mt(a.requested_date)}</span>
              ${a.requested_period_no?` คาบ ${a.requested_period_no}`:""}</p>
            ${a.reason?`<p>💬 เหตุผล: <span class="text-gray-600">${a.reason}</span></p>`:""}
            ${a.teacher_comment?`<p class="${a.status==="approved"?"text-emerald-600":"text-red-500"}">
              👩‍🏫 ครู: ${a.teacher_comment}</p>`:""}
          </div>
          ${a.status==="pending"?`
          <button onclick="window._stuCancelRequest(${a.id})"
            class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">
            ✕ ยกเลิกคำร้อง
          </button>`:""}
        </div>`}).join("")}
    </div>
  `),window._stuCancelRequest=async a=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await ia(a),F("ยกเลิกคำร้องแล้ว","success"),lr(e)}catch(c){F("ยกเลิกไม่สำเร็จ: "+Re(c),"error")}}}async function La(e){Te('<div class="text-center py-12 text-gray-400">กำลังโหลดข้อมูลแจ้งลา...</div>');let t;try{t=await gs(e.id)}catch(g){Te(`<div class="rounded-2xl bg-white border border-red-100 p-5 text-sm text-red-600">โหลดรายการแจ้งลาไม่สำเร็จ: ${W(Re(g))}</div>`);return}const n={pending:"รอครูที่ปรึกษาตรวจ",approved:"ครูตรวจแล้ว · บันทึกเช็คชื่อ",rejected:"ไม่ผ่านการตรวจ",expired:"หมดอายุ · กรุณาส่งใหม่"},a={pending:"bg-amber-50 text-amber-700 border-amber-200",approved:"bg-emerald-50 text-emerald-700 border-emerald-200",rejected:"bg-red-50 text-red-600 border-red-200",expired:"bg-gray-100 text-gray-600 border-gray-200"},c={excused:"ก · ลากิจ",sick:"ป · ลาป่วย"},u=g=>g?new Date(`${g}T00:00:00`).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"}):"—";Te(`<div class="max-w-2xl mx-auto space-y-4">
    <section class="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5">
      <h2 class="font-bold text-gray-800 text-lg">📄 ส่งใบลา</h2>
      <div class="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-900">
        <strong>ระบบนี้ใช้ส่งใบลาที่ฝ่ายปกครองอนุมัติแล้วให้ครูที่ปรึกษาตรวจ เพื่อบันทึกสถานะเช็คชื่อเท่านั้น</strong> ไม่ใช่การลาตามระเบียบโรงเรียน นักเรียนยังต้องยื่นใบลาและขออนุมัติจากฝ่ายปกครองตามปกติ การส่งใบลาในระบบนี้ยังไม่เปลี่ยนข้อมูลเช็คชื่อจนกว่าครูที่ปรึกษาจะตรวจและยืนยัน
      </div>
      <form id="student-leave-form" class="mt-4 space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label class="text-xs font-semibold text-gray-600">ประเภท
            <select name="leave_type" required class="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm">
              <option value="excused">ก · ลากิจ</option><option value="sick">ป · ลาป่วย</option>
            </select>
          </label>
          <label class="text-xs font-semibold text-gray-600">ตั้งแต่วันที่
            <input name="start_date" type="date" required class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm">
          </label>
          <label class="text-xs font-semibold text-gray-600">ถึงวันที่
            <input name="end_date" type="date" required class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm">
          </label>
        </div>
        <label class="block text-xs font-semibold text-gray-600">รายละเอียดเพิ่มเติม <span class="font-normal text-gray-400">(ไม่บังคับ)</span>
          <textarea name="reason" rows="2" maxlength="500" class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm" placeholder="ระบุข้อมูลเพิ่มเติมถึงครูที่ปรึกษา"></textarea>
        </label>
        <label class="block text-xs font-semibold text-gray-600">ใบลาที่ฝ่ายปกครองอนุมัติแล้ว <span class="text-red-500">*</span>
          <input name="proof" type="file" required accept="image/jpeg,image/png,application/pdf" class="mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 p-2 text-xs">
          <span class="mt-1 block text-[11px] font-normal text-gray-400">JPG, PNG หรือ PDF ขนาดไม่เกิน 5 MB · หากคำขอยังไม่ถูกตรวจภายใน 7 วัน จะหมดอายุและลบไฟล์ ส่วนคำขอที่ยืนยันแล้วจะลบไฟล์หลังพ้นวันลาตามกำหนด</span>
        </label>
        <button type="submit" class="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700">ส่งใบลา</button>
      </form>
    </section>
    <section class="space-y-3">
      <h3 class="font-bold text-gray-800">ประวัติการแจ้งลา</h3>
      ${t.length?t.map(g=>`<article class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${c[g.leave_type]??"ลา"}</p><p class="mt-1 text-xs text-gray-500">${u(g.start_date)}${g.end_date!==g.start_date?` – ${u(g.end_date)}`:""}</p></div>
          <span class="rounded-full border px-2.5 py-1 text-[11px] font-semibold ${a[g.status]??""}">${n[g.status]??g.status}</span>
        </div>
        ${g.reason?`<p class="mt-2 whitespace-pre-wrap text-xs text-gray-600">${W(g.reason)}</p>`:""}
        ${g.teacher_comment?`<p class="mt-2 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">หมายเหตุครู: ${W(g.teacher_comment)}</p>`:""}
        <div class="mt-3 flex items-center justify-between gap-2">
          <button type="button" class="student-leave-proof text-xs font-semibold text-indigo-600 hover:text-indigo-800" data-proof-path="${W(g.proof_path??"")}" ${g.proof_path?"":"disabled"}>${g.proof_path?"เปิดใบลาที่แนบ":"ไฟล์หลักฐานถูกลบแล้ว"}</button>
          ${g.status==="approved"?`<span class="text-[11px] text-emerald-700">บันทึกสถานะเช็คชื่อแล้ว ${Number(g.attendance_rows_count)||0} รายการ</span>`:""}
        </div>
      </article>`).join(""):'<div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-400">ยังไม่มีรายการแจ้งลา</div>'}
    </section>
  </div>`);const x=document.getElementById("student-leave-form");x==null||x.addEventListener("submit",async g=>{g.preventDefault();const _=new FormData(x),N=x.querySelector('[type="submit"]'),G=String(_.get("start_date")??""),R=String(_.get("end_date")??"");if(G>R){F("วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่มลา","warning");return}N.disabled=!0,N.textContent="กำลังส่ง...";try{await fs(e,{leaveType:_.get("leave_type"),startDate:G,endDate:R,reason:_.get("reason"),file:_.get("proof")}),F("ส่งใบลาให้ครูที่ปรึกษาตรวจแล้ว","success"),await La(e)}catch(D){F(`ส่งใบลาไม่สำเร็จ: ${Re(D)}`,"error"),N.disabled=!1,N.textContent="ส่งใบลา"}}),document.querySelectorAll(".student-leave-proof").forEach(g=>g.addEventListener("click",async()=>{try{await ys(g.dataset.proofPath)}catch(_){F(`เปิดหลักฐานไม่สำเร็จ: ${Re(_)}`,"error")}}))}async function Fr(e,t){var He,We,i;Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[n,a]=await Promise.all([kt(e.id).catch(()=>[]),za(e.id).catch(()=>0)]),c=n.find(s=>s.id===t);if(!c){Te('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}if(a>=2){Te(`
      <button onclick="window._stuOpenClassTab(${t},'requests')" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับ</button>
      <div class="bg-white rounded-2xl border border-red-100 shadow-sm p-6 text-center">
        <p class="text-4xl mb-3">🚫</p>
        <p class="font-bold text-red-700 text-base mb-2">ไม่สามารถยื่นคำร้องได้</p>
        <p class="text-sm text-gray-500">เนื่องจากผิดนัดสอบครบ <b class="text-red-600">2 ครั้ง</b> แล้ว</p>
        <p class="text-xs text-gray-400 mt-2">กรุณาติดต่อครูผู้สอนโดยตรง</p>
      </div>`);return}const u=a===1?`<div class="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-700 font-medium">
         ⚠️ คุณผิดนัดสอบมาแล้ว 1 ครั้ง — หากผิดนัดอีก 1 ครั้ง จะไม่สามารถยื่นคำร้องได้อีก
       </div>`:"",x=c.master_subjects,g=x==null?void 0:x.teacher_id,_=x==null?void 0:x.teachers,N=g?(_==null?void 0:_.full_name)??"ครูผู้สอน":"ครูผู้สอน",G=String(N||"ค").trim().charAt(0).toUpperCase()||"ค",R=(e==null?void 0:e.main_room)||(e==null?void 0:e.religion_room)||c.class_name||"—";let D=null;const[l,p,E]=await Promise.all([Qa(t).catch(()=>[]),g?Ga(g,t).catch(s=>(D=s,[])):Promise.resolve([]),Va().catch(()=>[])]),b=l.filter(s=>s.column_type!=="override"),m={};for(const s of p){m[`${s.day_of_week}_${s.period_no}`]=s;const S=s.span_periods??1;for(let k=1;k<S;k++)m[`${s.day_of_week}_${s.period_no+k}`]={...s,_secondary:!0}}const q=p.length>0;if(!q){Te(`
      <button onclick="window._stuOpenClassTab(${t}, 'requests')"
        class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับคำร้อง</button>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
        <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
        <p class="text-xs text-gray-400 mb-5">${(x==null?void 0:x.subject_name)??""} · ${Ze(c.class_name)}</p>

        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center">
          <p class="text-3xl mb-2">📅</p>
          <p class="text-sm font-bold text-amber-800">ยังไม่สามารถยื่นคำร้องได้</p>
          <p class="mt-2 text-xs leading-relaxed text-amber-700">
            ${g?D?`ระบบอ่านตารางครูไม่สำเร็จ: ${D.message??D}`:"ครูผู้สอนยังไม่ได้สร้างตารางสอนในระบบ จึงยังไม่สามารถเลือกคาบว่างสำหรับขอสอบได้":"รายวิชานี้ยังไม่ได้ผูกข้อมูลครูผู้สอนในระบบ จึงยังไม่สามารถเปิดตารางครูได้"}
          </p>
          <p class="mt-2 text-xs text-amber-600">
            ${g?"กรุณาติดต่อครูผู้สอนหรือผู้ดูแลระบบ":"กรุณาติดต่อผู้ดูแลให้ตรวจการผูกครูประจำรายวิชา"}
          </p>
        </div>
      </div>
    `);return}const C="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white",I=C+" cursor-pointer";let z=null,te=0;const de=[{bg:"bg-emerald-100",text:"text-emerald-800"},{bg:"bg-indigo-100",text:"text-indigo-800"},{bg:"bg-amber-100",text:"text-amber-800"},{bg:"bg-rose-100",text:"text-rose-800"},{bg:"bg-cyan-100",text:"text-cyan-800"},{bg:"bg-violet-100",text:"text-violet-800"},{bg:"bg-lime-100",text:"text-lime-800"},{bg:"bg-orange-100",text:"text-orange-800"},{bg:"bg-pink-100",text:"text-pink-800"},{bg:"bg-teal-100",text:"text-teal-800"},{bg:"bg-green-100",text:"text-green-800"}],we=(s,S,k=null)=>{const A=String(s??"").trim(),h=String(S??"").trim();return A&&h?`${A} — ${h}`:A||(k!=null?String(k):"")},ce=s=>{const S=de[s%de.length];return`${S.bg} ${S.text}`};let Ie={};try{Ie=JSON.parse(localStorage.getItem(`scheduleColors_${g??"x"}`)??"{}")}catch{}const Me={};let Ve=0;p.forEach(s=>{const S=we(s.subject_name,s.class_name,s.subject_id);if(!S||Me[S]!=null)return;const k=Ie[S]??Ie[s.subject_id]??Ie[s.subject_name],A=Number(k);Me[S]=Number.isFinite(A)?A:Ve++});const De=(s=0)=>{const S=[0,1,2,3,4,5],k={0:"อาทิตย์",1:"จันทร์",2:"อังคาร",3:"พุธ",4:"พฤหัส",5:"ศุกร์"},A={0:"bg-red-50",1:"bg-yellow-50",2:"bg-pink-50",3:"bg-green-50",4:"bg-orange-50",5:"bg-purple-50"},h=Mt(s),M=new Date;M.setHours(0,0,0,0);const X=S.map(ue=>{const je=h[ue];return`<th class="border border-gray-100 px-3 py-2.5 text-center font-semibold text-gray-700 ${A[ue]}">
        <p class="text-sm font-bold text-gray-700">${k[ue]}</p>
        <p class="text-xs text-gray-400">${je.getDate()}/${je.getMonth()+1}</p>
      </th>`}).join(""),ne=E.map(ue=>{var _e,he;const je=((_e=ue.start_time)==null?void 0:_e.slice(0,5))??"",Le=((he=ue.end_time)==null?void 0:he.slice(0,5))??"",oe=S.map(et=>{const v=`${et}_${ue.period_no}`,L=m[v];if(L!=null&&L._secondary)return"";const U=h[et]<M;if(!L)return`<td class="border border-gray-100 p-0" style="height:1px">
            <button type="button"
              data-period="${ue.period_no}" data-day="${et}" data-week-offset="${s}"
              ${U?'disabled aria-disabled="true"':""}
              class="sched-period-btn group w-full h-full min-h-[52px] flex items-center justify-center
                     ${U?"bg-gray-50 text-gray-300 cursor-not-allowed":"bg-white hover:bg-indigo-50/30 transition-colors cursor-pointer text-indigo-300"}">
              <span class="${U?"opacity-100 text-[10px]":"opacity-0 group-hover:opacity-100 text-2xl"} transition">${U?"ล็อก":"＋"}</span>
            </button>
          </td>`;const se=L.span_periods??1,$e=we(L.subject_name,L.class_name,L.subject_id),Se=Me[$e]??0,Oe=ce(Se);return`<td class="border border-gray-100 p-0" style="height:1px" ${se>1?`rowspan="${se}"`:""}>
          <div class="w-full h-full ${Oe} flex flex-col justify-center items-center
                      gap-0.5 px-2 py-2 text-center" style="min-height:52px">
            <p class="font-bold leading-tight text-xs break-words">${L.subject_name??"ไม่ว่าง"}</p>
            ${L.class_name?`<p class="text-[10px] opacity-80 leading-tight">${Ze(L.class_name)}</p>`:""}
            ${L.teacher_name?`<p class="text-[9px] opacity-55 leading-tight">${L.teacher_name}</p>`:""}
            ${se>1?`<p class="text-[9px] opacity-40 mt-0.5">${se} คาบ</p>`:""}
          </div>
        </td>`}).join("");return`<tr>
        <td class="border border-gray-100 px-3 py-2 text-center bg-gray-50 sticky left-0 z-10">
          <p class="font-bold text-gray-700">คาบ ${ue.period_no}</p>
          <p class="text-[10px] text-gray-400">${je}–${Le}</p>
        </td>
        ${oe}
      </tr>`}).join("");return`
    <div class="overflow-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
      <table class="w-full min-w-[760px] border-collapse text-xs">
        <thead>
          <tr class="bg-gray-50">
            <th class="border border-gray-100 px-3 py-2.5 text-center bg-gray-50 text-gray-500 sticky left-0 z-20 w-24 font-medium">คาบ / เวลา</th>
            ${X}
          </tr>
        </thead>
        <tbody>${ne}</tbody>
      </table>
    </div>`},Be=s=>{const S=Mt(s);return`${s===0?"สัปดาห์นี้":s===1?"สัปดาห์หน้า":`อีก ${s} สัปดาห์`} (${vt(S[0])} - ${vt(S[5])})`};if(Te(`
    <button onclick="window._stuOpenClass(${t})" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับรายวิชา</button>

    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
      <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
      <p class="text-xs text-gray-400 mb-3">${(x==null?void 0:x.subject_name)??""} · ${Ze(c.class_name)}</p>
      ${u}

      ${q?`
      <div id="schedule-first-gate" class="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <p class="text-sm font-bold text-emerald-800">เลือกคาบว่างของครูก่อน</p>
        <p class="mt-1 text-xs text-emerald-600">ระบบจะเปิดตารางสอนให้เลือกวันและคาบ แล้วค่อยกรอกข้อมูลคำร้องต่อ</p>
      </div>`:""}

      <form id="req-form" class="space-y-4 ${q?"hidden":""}">
        <!-- ประเภทคำร้อง -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">ประเภทคำร้อง <span class="text-red-400">*</span></label>
          <div class="grid grid-cols-2 gap-2">
            <label class="req-type-opt flex items-center gap-2 border-2 border-gray-200 rounded-xl px-3 py-3 cursor-pointer has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 transition">
              <input type="radio" name="req_type" value="สอบย้อนหลัง" class="accent-indigo-500" required />
              <span class="text-sm font-medium text-gray-700">สอบย้อนหลัง</span>
            </label>
            <label class="req-type-opt flex items-center gap-2 border-2 border-gray-200 rounded-xl px-3 py-3 cursor-pointer has-[:checked]:border-indigo-500 has-[:checked]:bg-indigo-50 transition">
              <input type="radio" name="req_type" value="สอบปรับคะแนน" class="accent-indigo-500" />
              <span class="text-sm font-medium text-gray-700">สอบปรับคะแนน</span>
            </label>
          </div>
        </div>

        <!-- หัวข้อคะแนน -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1.5">หัวข้อคะแนนที่ต้องการสอบ <span class="text-red-400">*</span></label>
          <select id="req-col" class="${I}" required>
            <option value="">— เลือกหัวข้อ —</option>
            ${b.map(s=>`<option value="${s.id}">${s.assignment_name} (${s.assignment_type} · เต็ม ${s.max_score})</option>`).join("")}
          </select>
        </div>

        <!-- Schedule grid / manual date -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">วันและคาบที่ขอสอบ <span class="text-red-400">*</span></label>
          ${q?`
          <button type="button" id="open-schedule-modal"
            class="w-full border-2 border-emerald-200 rounded-xl px-4 py-3 text-left bg-emerald-50 hover:bg-emerald-100 transition">
            <p class="text-sm font-semibold text-emerald-700">ดูตารางครูและเลือกคาบว่าง</p>
            <p id="schedule-picker-label" class="text-xs text-emerald-500 mt-0.5">แตะเพื่อเปิดตารางสอนของครูในสัปดาห์นี้</p>
          </button>
          <div id="period-summary" class="hidden mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
            <p class="text-sm font-semibold text-emerald-700">✅ เลือกแล้ว: <span id="period-summary-text"></span></p>
          </div>
          <input type="hidden" id="req-date" />
          <input type="hidden" id="req-period-hidden" />
          `:`
          <!-- No schedule data: show manual inputs -->
          <div class="space-y-3">
            <div>
              <label class="block text-xs text-gray-500 mb-1">วันที่ขอสอบ</label>
              <input type="date" id="req-date" class="${C}"
                min="${ga(new Date)}" required />
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1">คาบที่ขอสอบ</label>
              <select id="req-period-sel" class="${I}" required>
                <option value="">— เลือกคาบ —</option>
                ${E.map(s=>`<option value="${s.period_no}">คาบ ${s.period_no} (${s.start_time.slice(0,5)}–${s.end_time.slice(0,5)})</option>`).join("")}
              </select>
            </div>
          </div>
          `}
        </div>

        <!-- เหตุผล (แสดงเมื่อสอบย้อนหลัง) -->
        <div id="req-reason-wrap" class="hidden">
          <label class="block text-sm font-medium text-gray-700 mb-1.5">เหตุผลที่ขาดสอบ <span class="text-red-400">*</span></label>
          <textarea id="req-reason" rows="3" class="${C} resize-none"
            placeholder="ระบุเหตุผลที่ขาดสอบ..."></textarea>
        </div>

        <button type="submit" id="req-submit"
          class="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm
                 hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
          ยื่นคำร้อง
        </button>
      </form>
    </div>
    ${q?`
      <div id="teacher-schedule-modal" class="hidden fixed inset-0 z-[120] bg-black/50 p-4 items-center justify-center">
        <div class="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-5">
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex items-start gap-3 min-w-0">
              <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center overflow-hidden flex-shrink-0 font-bold shadow-sm">
                ${_!=null&&_.image_url?`<img src="${_.image_url}" class="w-full h-full object-cover" alt="รูปครูผู้สอน"/>`:`<span>${G}</span>`}
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-gray-800">เลือกคาบว่างของครู</h3>
                <p class="text-xs text-gray-500 mt-0.5 truncate">${N} · ${(x==null?void 0:x.subject_name)??""}</p>
                <p class="text-[11px] text-gray-400 mt-0.5 truncate">นักเรียน ${(e==null?void 0:e.full_name)??"—"} · รหัส ${(e==null?void 0:e.student_code)??"—"} · ห้อง ${R}</p>
              </div>
            </div>
            <button type="button" id="close-schedule-modal"
              class="w-9 h-9 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600">×</button>
          </div>
          <div class="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p class="text-[11px] text-emerald-600 font-medium">กรุณาเลือกคาบว่างก่อนกรอกคำร้อง · ช่องว่างที่ไม่ถูกล็อกเลือกได้</p>
            <select id="schedule-week-select"
              class="border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200">
              ${[0,1,2,3,4].map(s=>`<option value="${s}">${Be(s)}</option>`).join("")}
            </select>
          </div>
          <div id="schedule-grid-wrap">${De(0)}</div>
          <p class="text-[11px] text-gray-400 mt-3">ระบบจะนำวันของสัปดาห์ที่เลือกและคาบที่เลือกไปเติมในคำร้องให้อัตโนมัติ</p>
        </div>
      </div>`:""}
  `),document.querySelectorAll('input[name="req_type"]').forEach(s=>{s.addEventListener("change",()=>{var A;const S=document.getElementById("req-reason-wrap"),k=s.value==="สอบย้อนหลัง";S.classList.toggle("hidden",!k),(A=document.getElementById("req-reason"))==null||A.toggleAttribute("required",k)})}),q){const s=document.getElementById("teacher-schedule-modal");(He=document.getElementById("open-schedule-modal"))==null||He.addEventListener("click",()=>{s==null||s.classList.remove("hidden"),s==null||s.classList.add("flex")}),(We=document.getElementById("close-schedule-modal"))==null||We.addEventListener("click",()=>{var k;if(!z){(k=window._stuOpenClassTab)==null||k.call(window,t,"requests");return}s==null||s.classList.add("hidden"),s==null||s.classList.remove("flex")}),s==null||s.addEventListener("click",k=>{k.target===s&&z&&(s.classList.add("hidden"),s.classList.remove("flex"))});const S=()=>{document.querySelectorAll(".sched-period-btn:not([disabled])").forEach(k=>{k.addEventListener("click",()=>{var oe,_e;const A=parseInt(k.dataset.period),h=parseInt(k.dataset.day),M=parseInt(k.dataset.weekOffset??te),ne=Mt(M)[h];z={period_no:A,day_of_week:h,date:ne,week_offset:M},document.getElementById("req-date").value=rt(ne),document.getElementById("req-period-hidden").value=A;const ue=document.getElementById("period-summary"),je=document.getElementById("period-summary-text");ue==null||ue.classList.remove("hidden"),je&&(je.textContent=`คาบ ${A} วัน${St[h]??""} ${vt(ne)}`);const Le=document.getElementById("schedule-picker-label");Le&&(Le.textContent=`เลือกคาบ ${A} วัน${St[h]??""} ${vt(ne)} แล้ว`),(oe=document.getElementById("schedule-first-gate"))==null||oe.classList.add("hidden"),(_e=document.getElementById("req-form"))==null||_e.classList.remove("hidden"),document.querySelectorAll(".sched-period-btn").forEach(he=>{he.classList.toggle("ring-2",he===k),he.classList.toggle("ring-emerald-500",he===k),he.classList.toggle("bg-emerald-200",he===k)}),s==null||s.classList.add("hidden"),s==null||s.classList.remove("flex")})})};S(),(i=document.getElementById("schedule-week-select"))==null||i.addEventListener("change",k=>{te=parseInt(k.target.value||"0");const A=document.getElementById("schedule-grid-wrap");A&&(A.innerHTML=De(te)),S()}),setTimeout(()=>{s==null||s.classList.remove("hidden"),s==null||s.classList.add("flex")},80)}document.getElementById("req-form").addEventListener("submit",async s=>{var ne,ue,je,Le,oe;s.preventDefault();const S=document.getElementById("req-submit"),k=(ne=document.querySelector('input[name="req_type"]:checked'))==null?void 0:ne.value,A=document.getElementById("req-col").value,h=((ue=document.getElementById("req-reason"))==null?void 0:ue.value.trim())||null,M=(je=document.getElementById("req-date"))==null?void 0:je.value,X=q?(Le=document.getElementById("req-period-hidden"))==null?void 0:Le.value:(oe=document.getElementById("req-period-sel"))==null?void 0:oe.value;if(!k||!A||!M||!X){if(F("กรุณากรอกข้อมูลให้ครบ","warning"),q&&!X){F("กรุณาเลือกคาบว่างจากตารางครู","warning");const _e=document.getElementById("teacher-schedule-modal");_e==null||_e.classList.remove("hidden"),_e==null||_e.classList.add("flex")}return}if(k==="สอบย้อนหลัง"&&!h){F("กรุณาระบุเหตุผล","warning");return}S.disabled=!0,S.textContent="กำลังยื่น...";try{await Wa({student_id:e.id,class_id:t,assignment_id:parseInt(A),request_type:k,requested_date:M,requested_period_no:parseInt(X),reason:k==="สอบย้อนหลัง"?h:null,status:"pending"}),F("ยื่นคำร้องสำเร็จ ✅","success"),window._stuOpenClassTab(t,"requests")}catch(_e){F("ยื่นไม่สำเร็จ: "+Re(_e),"error")}finally{S.disabled=!1,S.textContent="ยื่นคำร้อง"}})}async function Hr(e,t,n){var te,de,we,ce,Ie,Me,Ve,De,Be,He,We;const a={mint:{name:"มิ้นต์",bg:"#ecfdf5",border:"#a7f3d0",ink:"#065f46",accent:"#10b981"},rose:{name:"ชมพู",bg:"#fff1f2",border:"#fecdd3",ink:"#9f1239",accent:"#e11d48"},ocean:{name:"ฟ้า",bg:"#eff6ff",border:"#bfdbfe",ink:"#1e40af",accent:"#3b82f6"},violet:{name:"ม่วง",bg:"#f5f3ff",border:"#ddd6fe",ink:"#5b21b6",accent:"#8b5cf6"},amber:{name:"ส้ม",bg:"#fffbeb",border:"#fde68a",ink:"#92400e",accent:"#f59e0b"},slate:{name:"เทา",bg:"#f8fafc",border:"#cbd5e1",ink:"#334155",accent:"#64748b"}};let c=Xa(e==null?void 0:e.profile_id),u=!1,x=a[c==null?void 0:c.theme_color]?c.theme_color:"mint",g=(c==null?void 0:c.profile_image_path)||null,_=e.image_url||null;const N=es(e==null?void 0:e.profile_id)?Promise.resolve(null):ts().catch(()=>null),G=(async()=>{if(!(e!=null&&e.can_scan_prayer))return null;try{const{data:i,error:s}=await Ge.rpc("prayer_equipment_access");if(!(!s&&(i==null?void 0:i.can_borrow)===!0))return{enabled:!1};const{data:k,error:A}=await Ge.rpc("prayer_equipment_my_loans"),h=!A&&(k||[]).find(M=>["borrowed","return_pending"].includes(M.status));return{enabled:!0,action:(h==null?void 0:h.status)==="borrowed"?"คืนเครื่องสแกนละหมาด":(h==null?void 0:h.status)==="return_pending"?"ติดตามการคืนเครื่องสแกนละหมาด":"ยืมคืนเครื่องสแกนละหมาด",description:(h==null?void 0:h.status)==="borrowed"?"ถ่ายรูปอุปกรณ์เพื่อส่งคืนเครื่องสแกน":(h==null?void 0:h.status)==="return_pending"?"ส่งหลักฐานแล้ว รอผู้ดูแลยืนยันรับคืน":"สำหรับนักเรียนที่ได้รับสิทธิ์สแกนเท่านั้น"}}catch{return{enabled:!1}}})(),R=i=>_?`<img id="${i}" src="${lt(_)}" alt="รูปโปรไฟล์ของฉัน" class="h-full w-full object-cover"/>`:`<span id="${i}" style="background:${a[x].accent}" class="flex h-full w-full items-center justify-center select-none text-3xl font-bold text-white">${lt((e.full_name??"น").charAt(0))}</span>`,D=()=>`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
        <div class="px-5 py-3 border-b border-gray-50">
          <p class="text-sm font-semibold text-gray-700">💬 ติดต่อแอดมิน</p>
        </div>
        <div class="p-4 grid grid-cols-2 gap-3">
          <button id="btn-stu-contact-admin" type="button"
            class="flex flex-col items-center justify-center gap-1.5 py-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition">
            <span class="text-2xl">📞</span>
            <span class="text-xs font-semibold text-gray-700">ติดต่อผู้ดูแล</span>
          </button>
          <button id="btn-stu-pw-reset" type="button"
            class="flex flex-col items-center justify-center gap-1.5 py-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition">
            <span class="text-2xl">🔑</span>
            <span class="text-xs font-semibold text-gray-700">รีเซ็ทรหัสผ่าน</span>
          </button>
        </div>
      </div>`;Te(`
    <h2 class="font-bold text-gray-800 mb-4">👤 โปรไฟล์ของฉัน</h2>
    <div id="stu-profile-card" style="background:${a[x].bg};border-color:${a[x].border};color:${a[x].ink}" class="rounded-2xl border shadow-md p-4 mb-4 flex flex-col gap-4 relative overflow-hidden min-h-[15rem]">
      <div class="flex w-full items-center gap-4">
        <!-- Specular vertical frame with 3D shadow and sheen -->
        <div class="relative w-[84px] h-[112px] sm:w-24 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-gradient-to-b from-gray-100 to-gray-200 border-2 border-white shadow-[0_8px_16px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.7)] flex items-center justify-center">
          <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/35 pointer-events-none z-10"></div>
          <div class="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none z-20"></div>
          ${R("stu-profile-photo")}
        </div>
        <div class="flex-1 min-w-0">
          <p class="font-bold text-gray-800 text-lg sm:text-xl leading-snug break-words">${e.full_name}</p>
          <p class="text-sm text-gray-400 mt-1">รหัส ${e.student_code}</p>
          <p class="text-sm text-gray-500 mt-0.5">ห้อง ${e.main_room??"—"}</p>
          ${e.religion_room?`<p class="text-sm text-gray-500 mt-0.5">ห้องศาสนา ${e.religion_room}</p>`:""}
        </div>
      </div>
      <div class="flex justify-end border-t border-black/5 pt-3">
        <button id="btn-stu-edit-profile" type="button" class="rounded-xl border border-black/10 bg-white/80 px-4 py-2.5 text-sm font-semibold transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300">✏️ แก้ไขโปรไฟล์</button>
      </div>
      <div class="grid w-full grid-cols-4 gap-2 border-t border-gray-100 pt-4">
        <button id="btn-show-my-qr" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-emerald-100 bg-emerald-50 px-1 py-2 text-emerald-600 shadow-sm transition hover:bg-emerald-100 active:scale-95" title="แสดง QR Code ของฉัน">
          <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 3h6v6H3V3zm2 2v2h2V5H5z"/>
            <path d="M15 3h6v6h-6V3zm2 2v2h2V5h-2z"/>
            <path d="M3 15h6v6H3v-6zm2 2v2h2v-2H5z"/>
            <path d="M10 3h2v2h-2V3zm0 4h2v2h-2V7zm3 0h2v2h-2V7zm0-4h2v2h-2V3zm5 8h2v2h-2v-2zm-3 2h2v2h-2v-2zm3 3h2v2h-2v-2zm-3 3h2v2h-2v-2zm-3-3h2v2h-2v-2zm-3 3h2v2h-2v-2zm6-3h2v2h-2v-2zm3-3h2v2h-2v-2z"/>
          </svg>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">QR Code</span>
        </button>
        <button id="btn-show-my-leave" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-amber-100 bg-amber-50 px-1 py-2 text-amber-600 shadow-sm transition hover:bg-amber-100 active:scale-95" title="ใบอนุญาตออกนอกห้อง" aria-label="ใบอนุญาตออกนอกห้อง">
          <span class="text-xl leading-none" aria-hidden="true">🚪</span>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">ออกนอกห้อง</span>
        </button>
        <button id="btn-stu-leave-request" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-indigo-100 bg-indigo-50 px-1 py-2 text-indigo-600 shadow-sm transition hover:bg-indigo-100 active:scale-95" title="ส่งใบลาที่ฝ่ายปกครองอนุมัติแล้วให้ครูที่ปรึกษาตรวจเพื่อบันทึกเช็คชื่อ" aria-label="ส่งใบลาให้ครูที่ปรึกษาตรวจ">
          <span class="text-xl leading-none" aria-hidden="true">📄</span>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">ส่งใบลา</span>
        </button>
        <button id="btn-request-qr-card" class="flex min-h-16 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-pink-100 bg-pink-50 px-1 py-2 text-pink-600 shadow-sm transition hover:bg-pink-100 active:scale-95" title="แจ้งขอทำบัตร QR Code">
          <span class="text-xl leading-none" aria-hidden="true">🎫</span>
          <span class="text-center text-[9px] font-semibold leading-tight sm:text-[11px]">ขอบัตร QR</span>
        </button>
      </div>
      <button id="btn-stu-face-enrollment" type="button" class="flex w-full items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-left text-indigo-950 shadow-sm transition hover:bg-indigo-100 active:scale-[0.99]">
        <span class="flex min-w-0 items-center gap-3"><span class="text-2xl" aria-hidden="true">🧑‍🦱</span><span><span class="block text-sm font-bold">ลงทะเบียน / จัดการใบหน้า</span><span class="mt-0.5 block text-xs text-indigo-800">ใช้ยืนยันการเข้าร่วมละหมาด · ภาพจากกล้องไม่ถูกบันทึก</span></span></span><span class="text-xl" aria-hidden="true">›</span>
      </button>
      <div id="stu-prayer-equipment-slot"></div>
      <button id="btn-stu-attendance-checkin" type="button"
        class="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99]">
        <span class="text-lg" aria-hidden="true">📷</span>
        <span>เปิดกล้องเช็กชื่อ / เช็กอิน</span>
      </button>
    </div>

    <div id="stu-profile-edit-modal" class="fixed inset-0 z-[9999] hidden items-center justify-center bg-slate-950/55 p-4" role="presentation" aria-hidden="true">
      <section role="dialog" aria-modal="true" aria-labelledby="stu-profile-edit-title" class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
        <div class="mb-4 flex items-start justify-between gap-3">
          <div>
            <h3 id="stu-profile-edit-title" class="text-lg font-bold text-gray-900">แก้ไขโปรไฟล์</h3>
            <p class="mt-1 text-xs text-gray-500">รูปและธีมนี้แสดงเฉพาะในโปรไฟล์ของคุณ</p>
          </div>
          <button id="btn-close-stu-profile-edit" type="button" aria-label="ปิดหน้าต่างแก้ไขโปรไฟล์" class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xl text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-400">&times;</button>
        </div>
        <div class="flex items-center gap-4 border-b border-gray-100 pb-4">
          <div class="h-24 w-[72px] flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm">${R("stu-edit-profile-photo")}</div>
          <div class="min-w-0">
            <p class="break-words font-bold text-gray-900">${lt(e.full_name||"")}</p>
            <p class="mt-1 text-sm text-gray-500">รหัส ${lt(e.student_code||"—")}</p>
            <input id="stu-profile-photo-input" type="file" accept="image/jpeg,image/png,image/webp" class="hidden" aria-label="เลือกรูปโปรไฟล์ JPG, PNG หรือ WebP ขนาดไม่เกิน 5 MB" />
            <button id="stu-profile-photo-button" type="button" class="mt-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-300">เปลี่ยนรูปโปรไฟล์</button>
            <p class="mt-1 text-[11px] text-gray-500">JPG, PNG หรือ WebP · ไม่เกิน 5 MB</p>
          </div>
        </div>
        <div class="pt-4">
          <h4 class="mb-3 text-sm font-bold text-gray-800">เลือกธีมสีโปรไฟล์</h4>
          <div class="grid grid-cols-3 gap-2.5" role="group" aria-label="เลือกธีมสีโปรไฟล์">
            ${Object.entries(a).map(([i,s])=>`
              <button type="button" data-profile-theme="${i}" aria-pressed="${x===i}" aria-label="ธีม${s.name}" style="border-color:${x===i?s.accent:"#e5e7eb"}" class="relative min-w-0 rounded-xl border-2 bg-white p-2 text-left transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <span class="block rounded-lg border p-2" style="background:${s.bg};border-color:${s.border}">
                  <span class="block h-5 rounded-md" style="background:${s.accent}"></span>
                  <span class="mt-1.5 block h-2.5 rounded-md" style="background:${s.ink}"></span>
                </span>
                <span class="mt-1.5 block truncate text-xs font-semibold text-gray-800">${s.name}</span>
                <span data-theme-check class="${x===i?"":"hidden"} absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white" style="background:${s.accent}" aria-hidden="true">✓</span>
              </button>`).join("")}
          </div>
        </div>
        <button id="btn-done-stu-profile-edit" type="button" class="mt-5 min-h-11 w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">เสร็จสิ้น</button>
      </section>
    </div>

    <button type="button" id="btn-stu-my-certificates-profile" class="relative overflow-hidden bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl border border-amber-400 shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4 hover:opacity-95 active:scale-[0.98] transition-all w-full text-left">
      <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">🎖️</div>
      <div class="min-w-0 z-10">
        <h4 class="font-bold text-xs sm:text-sm">🎖️ เกียรติบัตรของฉัน</h4>
        <p class="text-[10px] text-amber-50 mt-0.5">เกียรติบัตรทั้งหมดที่นักเรียนได้รับ</p>
      </div>
      <span class="relative z-10 px-3 py-1.5 bg-white text-amber-700 font-bold text-[10px] rounded-xl shadow flex-shrink-0">
        📄 เปิดดู
      </span>
    </button>

    ${D()}

    <button id="stu-logout-btn"
      class="w-full py-3.5 rounded-2xl bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold text-sm
             shadow-md shadow-red-200/60 transition flex items-center justify-center gap-2">
      🚪 ออกจากระบบ
    </button>

    <p class="text-center text-[10px] text-gray-300 mt-4 leading-relaxed">
      พัฒนาโดย <span class="text-gray-400 font-medium">KruHambalWaji</span><br/>
      ปพ.5 ออนไลน์ © 2026 v${Os}
    </p>
  `,n);const l=document.getElementById("stu-profile-edit-modal"),p=()=>n===void 0||n===window._pp5StudentNavigationToken,E=()=>{if(!p())return;const i=document.getElementById("stu-profile-card");if(!i)return;const s=a[x];i.style.background=s.bg,i.style.borderColor=s.border,i.style.color=s.ink;for(const S of["stu-profile-photo","stu-edit-profile-photo"]){const k=document.getElementById(S);k&&(_?k.outerHTML=R(S):k.tagName==="SPAN"&&(k.style.background=s.accent))}l==null||l.querySelectorAll("[data-profile-theme]").forEach(S=>{const k=S.dataset.profileTheme===x;S.setAttribute("aria-pressed",String(k)),S.style.borderColor=k?s.accent:"#e5e7eb";const A=S.querySelector("[data-theme-check]");A==null||A.classList.toggle("hidden",!k),k&&A&&(A.style.background=s.accent)})};g&&Gt(e==null?void 0:e.profile_id,g).then(i=>{!i||!p()||g!==(c==null?void 0:c.profile_image_path)||(_=i,E())}).catch(()=>{}),N.then(async i=>{if(!(!i||u||!p())){if(c=i,x=a[i.theme_color]?i.theme_color:"mint",g=i.profile_image_path||null,_=i.profile_image_url||e.image_url||null,g){const s=await Gt(e==null?void 0:e.profile_id,g).catch(()=>null);s&&p()?_=s:i.profile_image_url&&fetch(i.profile_image_url).then(S=>S.ok?S.blob():null).then(S=>{!S||!p()||u||g!==i.profile_image_path||Vt(e==null?void 0:e.profile_id,i.profile_image_path,S).catch(()=>{})}).catch(()=>{})}E()}}).catch(()=>{}),G.then(i=>{var S;if(!(i!=null&&i.enabled)||!p())return;const s=document.getElementById("stu-prayer-equipment-slot");s&&(s.innerHTML=`<button id="btn-stu-prayer-equipment" type="button" class="flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left text-emerald-900 shadow-sm transition hover:bg-emerald-100 active:scale-[0.99]"><span class="flex min-w-0 items-center gap-3"><span class="text-2xl" aria-hidden="true">📦</span><span><span class="block text-sm font-bold">${i.action}</span><span class="mt-0.5 block text-xs text-emerald-800">${i.description}</span></span></span><span class="text-xl" aria-hidden="true">›</span></button>`,(S=s.querySelector("#btn-stu-prayer-equipment"))==null||S.addEventListener("click",()=>{var k;return(k=window._stuNav)==null?void 0:k.call(window,"prayer_equipment")}))}).catch(()=>{}),(te=document.getElementById("btn-stu-my-certificates-profile"))==null||te.addEventListener("click",()=>$a(e)),(de=document.getElementById("btn-stu-face-enrollment"))==null||de.addEventListener("click",async i=>{const s=i.currentTarget;s.disabled=!0;try{const{openPrayerFaceEnrollmentFlow:S}=await $t(async()=>{const{openPrayerFaceEnrollmentFlow:k}=await import("./prayer-face-enrollment-flow-D3Z5ZCfQ.js");return{openPrayerFaceEnrollmentFlow:k}},__vite__mapDeps([4,1,5,6]));await S(e,{source:"student_profile"})}catch(S){F(S.message||"เปิดหน้าลงทะเบียนใบหน้าไม่สำเร็จ","error")}finally{p()&&(s.disabled=!1)}});const b=document.getElementById("btn-stu-edit-profile"),m=()=>{l==null||l.classList.add("hidden"),l==null||l.classList.remove("flex"),l==null||l.setAttribute("aria-hidden","true"),b==null||b.focus()};b==null||b.addEventListener("click",()=>{var i;l==null||l.classList.remove("hidden"),l==null||l.classList.add("flex"),l==null||l.setAttribute("aria-hidden","false"),(i=document.getElementById("btn-close-stu-profile-edit"))==null||i.focus()}),(we=document.getElementById("btn-close-stu-profile-edit"))==null||we.addEventListener("click",m),(ce=document.getElementById("btn-done-stu-profile-edit"))==null||ce.addEventListener("click",m),l==null||l.addEventListener("click",i=>{i.target===l&&m()}),l==null||l.addEventListener("keydown",i=>{i.key==="Escape"&&m()}),(Ie=document.getElementById("stu-profile-photo-button"))==null||Ie.addEventListener("click",()=>{var i;return(i=document.getElementById("stu-profile-photo-input"))==null?void 0:i.click()}),(Me=document.getElementById("stu-profile-photo-input"))==null||Me.addEventListener("change",async i=>{var A;const s=(A=i.currentTarget.files)==null?void 0:A[0];if(!s)return;const S=document.getElementById("stu-profile-photo-button"),k=g;S.disabled=!0,S.textContent="กำลังบันทึกรูป…";try{const h=await as(s);try{await Wt({profileImagePath:h})}catch(M){throw await Yt(h).catch(()=>{}),M}g=h,_=URL.createObjectURL(s),Vt(e==null?void 0:e.profile_id,h,s).catch(()=>{}),u=!0;for(const M of["stu-profile-photo","stu-edit-profile-photo"]){const X=document.getElementById(M);X&&(X.outerHTML=R(M))}k&&k!==h&&await Yt(k).catch(()=>{}),F("เปลี่ยนรูปโปรไฟล์แล้ว","success")}catch(h){F(`เปลี่ยนรูปไม่สำเร็จ: ${Re(h)}`,"error")}finally{S.disabled=!1,S.textContent="เปลี่ยนรูปโปรไฟล์",i.currentTarget.value=""}}),document.querySelectorAll("[data-profile-theme]").forEach(i=>i.addEventListener("click",async()=>{const s=i.dataset.profileTheme;if(!a[s]||s===x)return;const S=x;i.disabled=!0;try{await Wt({themeColor:s}),u=!0,x=s;const k=document.getElementById("stu-profile-card");k.style.background=a[s].bg,k.style.borderColor=a[s].border,k.style.color=a[s].ink;for(const A of["stu-profile-photo","stu-edit-profile-photo"]){const h=document.getElementById(A);(h==null?void 0:h.tagName)==="SPAN"&&(h.style.background=a[s].accent)}l==null||l.querySelectorAll("[data-profile-theme]").forEach(A=>{const h=A.dataset.profileTheme===s;A.setAttribute("aria-pressed",String(h)),A.style.borderColor=h?a[s].accent:"#e5e7eb";const M=A.querySelector("[data-theme-check]");M==null||M.classList.toggle("hidden",!h),h&&M&&(M.style.background=a[s].accent)}),F(`เปลี่ยนธีมเป็น${a[s].name}แล้ว`,"success")}catch(k){x=S,F(`บันทึกสีไม่สำเร็จ: ${Re(k)}`,"error")}finally{i.disabled=!1}})),(Ve=document.getElementById("btn-stu-attendance-checkin"))==null||Ve.addEventListener("click",()=>zs(e)),(De=document.getElementById("btn-stu-leave-request"))==null||De.addEventListener("click",()=>La(e)),(Be=document.getElementById("btn-stu-contact-admin"))==null||Be.addEventListener("click",()=>{var i;(i=window._openFeedbackWidget)==null||i.call(window)}),(He=document.getElementById("btn-stu-pw-reset"))==null||He.addEventListener("click",()=>{q()});function q(){var s;(s=document.getElementById("pw-choice-modal"))==null||s.remove();const i=document.createElement("div");i.id="pw-choice-modal",i.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center space-y-4 animate-fade">
        <div class="text-4xl">🔑</div>
        <p class="font-bold text-gray-800">ต้องการเปลี่ยนรหัสผ่านแบบไหน?</p>
        <div class="space-y-2.5">
          <button id="pwc-self" class="w-full py-3 rounded-2xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition text-sm font-semibold text-gray-700">
            ✏️ เปลี่ยนด้วยตนเอง
          </button>
          <button id="pwc-admin" class="w-full py-3 rounded-2xl text-white text-sm font-semibold transition"
            style="background:linear-gradient(135deg,#db2777,#9d174d);">
            📨 ส่งคำขอให้ครูที่ปรึกษา
          </button>
        </div>
        <button id="pwc-cancel" class="text-xs text-gray-400 hover:text-gray-600">ยกเลิก</button>
      </div>`,document.body.appendChild(i),i.addEventListener("click",S=>{S.target===i&&i.remove()}),i.querySelector("#pwc-cancel").addEventListener("click",()=>i.remove()),i.querySelector("#pwc-self").addEventListener("click",()=>{i.remove(),I()}),i.querySelector("#pwc-admin").addEventListener("click",()=>{i.remove(),C(e)})}function C(i){var Le;(Le=document.getElementById("stu-password-reset-request-modal"))==null||Le.remove();const s=document.createElement("div");s.id="stu-password-reset-request-modal",s.className="fixed inset-0 z-[500] overflow-y-auto bg-white sm:flex sm:items-center sm:justify-center sm:bg-black/60 sm:p-4",s.innerHTML=`
      <div class="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col sm:min-h-0 sm:max-h-[92dvh] sm:rounded-3xl sm:bg-white sm:shadow-2xl">
        <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div><h3 class="font-bold text-gray-800">🔑 ขอรีเซ็ตรหัสผ่าน</h3><p class="mt-1 text-xs text-gray-500">ครูที่ปรึกษาต้องตรวจสอบนักเรียนต่อหน้าก่อนยืนยัน</p></div>
          <button type="button" data-request-close class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
        </header>
        <div class="flex-1 space-y-4 overflow-y-auto p-5">
          <div class="grid grid-cols-2 gap-2">
            <button type="button" data-request-kind="self" class="rounded-xl border px-3 py-3 text-sm font-semibold">🙋 ขอให้ฉันเอง</button>
            <button type="button" data-request-kind="friend" class="rounded-xl border px-3 py-3 text-sm font-semibold">📣 แจ้งรีเซ็ตให้เพื่อน</button>
          </div>
          <div class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800" data-request-warning></div>
          <label class="block text-sm font-semibold text-gray-600">รหัสนักเรียน</label>
          <div class="flex gap-2"><input data-request-code class="min-w-0 flex-1 rounded-xl border border-gray-300 px-4 py-3 text-base" inputmode="numeric" autocomplete="off"><button type="button" data-request-search class="rounded-xl border border-indigo-200 px-4 text-sm font-semibold text-indigo-700">ค้นหา</button></div>
          <div data-request-preview class="hidden rounded-2xl border border-gray-200 bg-gray-50 p-4"></div>
          <div data-request-result class="hidden rounded-xl px-4 py-3 text-sm leading-relaxed"></div>
        </div>
        <footer class="border-t border-gray-100 p-5"><button type="button" data-request-submit class="w-full rounded-2xl bg-pink-600 py-3.5 font-bold text-white shadow">ส่งคำขอให้ครูที่ปรึกษา</button></footer>
      </div>`,document.body.appendChild(s);let S="self",k=i;const A=s.querySelector("[data-request-code]"),h=s.querySelector("[data-request-preview]"),M=s.querySelector("[data-request-warning]"),X=s.querySelector("[data-request-result]"),ne=s.querySelector("[data-request-submit]"),ue=()=>{const oe=k;if(!oe){h.classList.add("hidden"),h.innerHTML="";return}const _e=oe.image_url||oe.photo_url;h.classList.remove("hidden"),h.innerHTML=`<div class="flex items-center gap-3">${_e?`<img src="${W(_e)}" alt="" class="h-16 w-14 rounded-xl border border-gray-200 object-cover">`:`<div class="grid h-16 w-14 place-items-center rounded-xl bg-indigo-50 font-bold text-indigo-600">${W((oe.full_name||"?").charAt(0))}</div>`}<div><p class="font-bold text-gray-800">${W(oe.full_name||"")}</p><p class="text-sm text-gray-500">${W(oe.student_code||"")} · ${W(oe.main_room||oe.religion_room||"—")}</p></div></div>`},je=oe=>{S=oe,s.querySelectorAll("[data-request-kind]").forEach(_e=>{const he=_e.dataset.requestKind===oe;_e.className=`rounded-xl border px-3 py-3 text-sm font-semibold ${he?"border-indigo-300 bg-indigo-50 text-indigo-700":"border-gray-200 text-gray-500"}`}),oe==="self"?(k=i,A.value=i.student_code||"",A.readOnly=!0,M.textContent="ครูจะรีเซ็ตรหัสของคุณหลังตรวจสอบตัวตนต่อหน้า และจะแจ้งรหัสชั่วคราวให้คุณโดยตรง",s.querySelector("[data-request-search]").classList.add("hidden")):(k=null,A.value="",A.readOnly=!1,M.textContent="คุณต้องพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาด้วยตนเอง ครูจะยืนยันความยินยอมก่อนรีเซ็ต และจะบอกรหัสใหม่กับเพื่อนโดยตรง",s.querySelector("[data-request-search]").classList.remove("hidden")),X.classList.add("hidden"),ue()};s.querySelectorAll("[data-request-kind]").forEach(oe=>oe.addEventListener("click",()=>je(oe.dataset.requestKind))),s.querySelector("[data-request-close]").addEventListener("click",()=>s.remove()),s.querySelector("[data-request-search]").addEventListener("click",async()=>{const oe=A.value.trim();if(!oe){F("กรุณากรอกรหัสนักเรียนของเพื่อน","warning");return}try{if(k=await Nt(oe),!k)throw new Error("ไม่พบนักเรียนรหัสนี้");ue()}catch(_e){F(Re(_e)||"ค้นหานักเรียนไม่สำเร็จ","error")}}),ne.addEventListener("click",async()=>{if(!k||A.value.trim()!==String(k.student_code)){F(S==="friend"?"กรุณาค้นหาเพื่อนก่อนส่งคำขอ":"ตรวจสอบรหัสนักเรียนไม่สำเร็จ","warning");return}ne.disabled=!0,ne.textContent="กำลังส่งคำขอ...";try{await hs(A.value,S),X.className="rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-800",X.textContent=S==="friend"?"ส่งคำขอแล้ว กรุณาพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและความยินยอม":"ส่งคำขอแล้ว กรุณามาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและรับรหัสชั่วคราว",X.classList.remove("hidden"),ne.textContent="ส่งคำขอแล้ว"}catch(oe){F(`ส่งคำขอไม่สำเร็จ: ${Re(oe)}`,"error"),ne.disabled=!1,ne.textContent="ส่งคำขอให้ครูที่ปรึกษา"}}),je("self")}function I(){var s;(s=document.getElementById("self-pw-modal"))==null||s.remove();const i=document.createElement("div");i.id="self-pw-modal",i.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 space-y-4 animate-fade">
        <h3 class="font-bold text-gray-700 text-sm flex items-center gap-1.5">🔒 เปลี่ยนรหัสผ่าน</h3>
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-semibold text-gray-400 mb-1">รหัสผ่านใหม่ (อย่างน้อย 6 ตัว)</label>
            <input id="stu-new-pw" type="password" placeholder="รหัสผ่านใหม่"
              class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-400 mb-1">ยืนยันรหัสผ่านใหม่</label>
            <input id="stu-new-pw-confirm" type="password" placeholder="พิมพ์ยืนยันอีกครั้ง"
              class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
          </div>
          <button id="btn-stu-save-pw"
            class="w-full py-2.5 rounded-xl bg-gray-700 hover:bg-gray-800 active:bg-gray-900 text-white font-semibold text-sm transition">
            บันทึกรหัสผ่านใหม่
          </button>
          <div id="stu-pw-msg" class="hidden text-xs text-center py-2.5 rounded-xl"></div>
        </div>
        <button id="self-pw-close" class="w-full text-xs text-gray-400 hover:text-gray-600">ปิด</button>
      </div>`,document.body.appendChild(i),i.addEventListener("click",S=>{S.target===i&&i.remove()}),i.querySelector("#self-pw-close").addEventListener("click",()=>i.remove()),i.querySelector("#btn-stu-save-pw").addEventListener("click",async()=>{const S=i.querySelector("#btn-stu-save-pw"),k=i.querySelector("#stu-new-pw").value,A=i.querySelector("#stu-new-pw-confirm").value,h=i.querySelector("#stu-pw-msg"),M=(X,ne)=>{h.className=`text-xs text-center py-2.5 rounded-xl ${ne?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,h.textContent=X,h.classList.remove("hidden")};if(!k||k.length<6){M("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",!0);return}if(k!==A){M("รหัสผ่านทั้งสองช่องไม่ตรงกัน",!0);return}S.disabled=!0,S.textContent="กำลังบันทึก...",h.classList.add("hidden");try{const{error:X}=await Ge.auth.updateUser({password:k});if(X)throw X;M("เปลี่ยนรหัสผ่านสำเร็จแล้ว ✅",!1),i.querySelector("#stu-new-pw").value="",i.querySelector("#stu-new-pw-confirm").value=""}catch(X){M("ไม่สำเร็จ: "+Re(X),!0)}finally{S.disabled=!1,S.textContent="บันทึกรหัสผ่านใหม่"}})}(We=document.getElementById("stu-logout-btn"))==null||We.addEventListener("click",()=>{var s;(s=document.getElementById("stu-logout-confirm"))==null||s.remove();const i=document.createElement("div");i.id="stu-logout-confirm",i.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",i.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
        <div class="text-4xl mb-3">🚪</div>
        <h3 class="font-bold text-gray-800 text-base mb-1">ออกจากระบบ?</h3>
        <p class="text-xs text-gray-400 mb-6">คุณต้องการออกจากระบบใช่ไหมครับ</p>
        <div class="flex gap-3">
          <button id="stu-logout-cancel"
            class="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition">
            ยกเลิก
          </button>
          <button id="stu-logout-confirm-btn"
            class="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm shadow-md shadow-red-200/60 transition">
            ยืนยัน
          </button>
        </div>
      </div>`,document.body.appendChild(i),i.querySelector("#stu-logout-cancel").addEventListener("click",()=>i.remove()),i.addEventListener("click",S=>{S.target===i&&i.remove()}),i.querySelector("#stu-logout-confirm-btn").addEventListener("click",t)}),document.getElementById("btn-show-my-leave").addEventListener("click",()=>{Ot(e)});const z=()=>{var s,S;(s=document.getElementById("qr-request-confirm"))==null||s.remove(),(S=document.getElementById("qr-request-existing"))==null||S.remove();const i=document.createElement("div");i.id="qr-request-existing",i.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <h3 class="text-base font-bold text-gray-800">คุณเคยแจ้งขอทำบัตรแล้ว</h3>
        <p class="text-sm text-gray-600 leading-relaxed">กรุณารอแอดมินดำเนินการ และติดตามข้อความตอบกลับในหน้าข้อความเพื่อมารับ QR Code</p>
        <div class="flex gap-2">
          <button id="qr-request-existing-close" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
          <button id="qr-request-existing-messages" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ไปที่ข้อความ</button>
        </div>
      </div>`,document.body.appendChild(i),i.addEventListener("click",k=>{k.target===i&&i.remove()}),i.querySelector("#qr-request-existing-close").addEventListener("click",()=>i.remove()),i.querySelector("#qr-request-existing-messages").addEventListener("click",()=>{var k;i.remove(),(k=window._openFeedbackWidget)==null||k.call(window,void 0,void 0,"history")})};document.getElementById("btn-request-qr-card").addEventListener("click",async()=>{var s;try{if(await zt(e.id)){z();return}}catch(S){F("ตรวจสอบคำขอเดิมไม่สำเร็จ: "+Re(S),"error");return}(s=document.getElementById("qr-request-confirm"))==null||s.remove();const i=document.createElement("div");i.id="qr-request-confirm",i.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <p class="text-sm text-gray-700 leading-relaxed">ต้องการแจ้งขอทำบัตร QR Code ใหม่จริงๆ ใช่ไหม?<br><span class="text-xs text-gray-400">แอดมิน/ครูจะพิมพ์บัตรให้แล้วนัดให้มารับที่ห้องธุรการ</span></p>
        <div class="flex gap-2">
          <button id="qr-request-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="qr-request-ok" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ยืนยัน</button>
        </div>
      </div>`,document.body.appendChild(i),i.addEventListener("click",S=>{S.target===i&&i.remove()}),i.querySelector("#qr-request-cancel").addEventListener("click",()=>i.remove()),i.querySelector("#qr-request-ok").addEventListener("click",async()=>{const S=i.querySelector("#qr-request-ok");S.disabled=!0,S.textContent="กำลังส่ง...";try{if(await zt(e.id)){z();return}await Ma({studentId:e.id,profileId:e.profile_id,senderName:e.full_name}),Na({title:"🎫 มีคำขอทำบัตร QR Code ใหม่",body:`${e.full_name||"นักเรียน"} (${e.student_code||""}) แจ้งขอทำบัตร QR Code`,url:"teacher.html?view=student-qr-print&tab=requests"}),i.remove(),F("แจ้งขอทำบัตรแล้ว รอแอดมิน/ครูดำเนินการนะครับ 🙏","success")}catch(k){if((k==null?void 0:k.code)==="23505"||String((k==null?void 0:k.message)??"").includes("QR_REISSUE_REQUEST_ALREADY_OPEN")){z();return}S.disabled=!1,S.textContent="ยืนยัน",F("ส่งไม่สำเร็จ: "+Re(k),"error")}})}),document.getElementById("btn-show-my-qr").addEventListener("click",async()=>{var he;const i=window._pp5SystemCfg??await dt().catch(()=>({})),s=parseInt(i.studentQrDailyLimit||"3",10),S=parseInt(i.studentQrExpirySeconds||"60",10),k=`qr_generation_logs_${e.id}`,A=rt(new Date);let h=JSON.parse(localStorage.getItem(k)||"null");if((!h||h.date!==A)&&(h={date:A,count:0}),h.count>=s){F(`คุณสร้าง QR Code ครบโควต้า ${s} ครั้งของวันนี้แล้ว ⚠️`,"warning");return}h.count+=1,localStorage.setItem(k,JSON.stringify(h)),(he=document.getElementById("student-qr-modal"))==null||he.remove();const M=document.createElement("div");M.id="student-qr-modal",M.className="fixed inset-0 z-[300] bg-white flex flex-col items-center justify-center p-6 animate-fade",M.innerHTML=`
      <div class="text-center w-full max-w-sm">
        <div class="mb-5">
          <h3 class="text-2xl font-bold text-gray-800">🎫 QR Code ของฉัน</h3>
          <p class="text-sm font-semibold text-emerald-600 mt-1">${e.full_name}</p>
          <p class="text-xs text-gray-400 mt-0.5">รหัส: ${e.student_code} · ห้อง: ${Ze(e.main_room)}</p>
        </div>
        
        <div class="relative w-64 h-64 mx-auto mb-6 bg-gray-50 border border-gray-100 rounded-3xl flex items-center justify-center shadow-inner">
          <canvas id="student-qr-canvas" class="w-56 h-56 object-contain"></canvas>
        </div>

        <div class="mb-8 px-4">
          <div class="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mb-2.5">
            <div id="qr-timer-bar" class="bg-emerald-500 h-full w-full transition-all duration-1000 ease-linear"></div>
          </div>
          <p class="text-xs font-semibold text-gray-500">QR Code จะหมดอายุและปิดตัวลงใน <span id="qr-timer-sec" class="text-emerald-600 font-bold text-sm">${S}</span> วินาที</p>
          <p class="text-[10px] text-gray-400 mt-1">(สิทธิ์การสร้างวันนี้เหลือ: ${s-h.count} / ${s} ครั้ง)</p>
        </div>

        <button id="btn-close-qr" class="w-full py-3.5 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          ✕ ปิดหน้าจอ
        </button>
      </div>`,document.body.appendChild(M);const X=M.querySelector("#student-qr-canvas"),ne=Math.floor(Date.now()/1e3),ue=`SQ:${e.student_code}:${ne}`;try{await Es.toCanvas(X,ue,{width:220,margin:1.5,color:{dark:"#111827",light:"#FFFFFF"}})}catch(et){console.error("Failed to draw QR Code:",et),F("สร้าง QR Code ไม่สำเร็จ","error"),M.remove();return}let je=S;const Le=M.querySelector("#qr-timer-bar"),oe=M.querySelector("#qr-timer-sec"),_e=setInterval(()=>{je-=1,oe&&(oe.textContent=je),Le&&(Le.style.width=`${je/S*100}%`),je<=0&&(clearInterval(_e),M.remove(),F("QR Code หมดอายุและปิดตัวลงแล้ว ⏱","info"))},1e3);M.querySelector("#btn-close-qr").addEventListener("click",()=>{clearInterval(_e),M.remove()})})}const dr={safe:{border:"border-emerald-400",badgeBg:"bg-emerald-50",badgeText:"text-emerald-700",label:"🟢 ปกติ"},warning:{border:"border-amber-400",badgeBg:"bg-amber-50",badgeText:"text-amber-700",label:"🟠 เสี่ยง"},danger:{border:"border-red-500",badgeBg:"bg-red-50",badgeText:"text-red-700",label:"🔴 โดนตัดสิทธิ์"}};function Ot(e){var a;(a=document.getElementById("student-leave-modal"))==null||a.remove();const t=document.createElement("div");t.id="student-leave-modal",t.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 border-transparent transition-colors",t.innerHTML=`
    <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-shrink-0">
      <h3 class="text-lg font-bold text-gray-800">🚪 ใบอนุญาตออกนอกห้อง</h3>
      <button id="btn-leave-modal-close" class="w-9 h-9 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 flex items-center justify-center text-lg transition">✕</button>
    </div>
    <div class="flex border-b border-gray-100 flex-shrink-0">
      <button type="button" data-leave-tab="permit" class="leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition">📋 ใบอนุญาต</button>
      <button type="button" data-leave-tab="history" class="leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition">🕘 ประวัติ</button>
    </div>
    <div id="student-leave-body" class="flex-1 overflow-y-auto px-5 py-4 space-y-4">
      <div class="text-center text-sm text-gray-400 py-8">กำลังโหลดข้อมูล...</div>
    </div>
  `,document.body.appendChild(t);const n=()=>{t._leaveTimer&&clearInterval(t._leaveTimer),t.remove()};t.querySelector("#btn-leave-modal-close").addEventListener("click",n),cr(e,t)}function ir(e,t){e.querySelectorAll(".leave-tab-btn").forEach(n=>{const a=n.dataset.leaveTab===t;n.className=`leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition ${a?"text-indigo-600 border-indigo-600":"text-gray-400 border-transparent hover:text-gray-600"}`})}async function cr(e,t){const n=t.querySelector("#student-leave-body");let a="permit";try{const[c,u,x]=await Promise.all([pa(e.id),ms(e.id),xa(e.id)]),g=u.filter(l=>l.status==="overdue").length,_=g>=3?"danger":g>=1?"warning":"safe",N=dr[_],G=()=>{var E,b,m,q;let l="";const p=x.map(C=>{var z,te,de;const I=((te=(z=C.classes)==null?void 0:z.master_subjects)==null?void 0:te.subject_name)||((de=C.classes)==null?void 0:de.class_name)||"ห้องเรียน";return`<div class="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-3">
          <div class="min-w-0"><p class="text-xs font-bold text-indigo-800">🕒 รอครูอนุมัติ · ${W(I)}</p>
            <p class="mt-1 text-[11px] text-indigo-600">คำขอจองโควต้าไว้แล้ว ระบบเรียงคิวตามเวลาที่ส่ง</p></div>
          <button type="button" data-cancel-pending-room-leave="${W(C.id)}" class="shrink-0 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100">ยกเลิกคิว</button>
        </div>`}).join("");if(c){const C=((b=(E=c.classes)==null?void 0:E.master_subjects)==null?void 0:b.subject_name)||((m=c.classes)==null?void 0:m.class_name)||"—";l=`
          <div id="student-leave-active-card" class="rounded-2xl border border-amber-200 bg-amber-50 p-4 transition-colors">
            <div class="flex items-center justify-between mb-1">
              <span id="student-leave-active-label" class="text-xs font-bold text-amber-700">🚪 กำลังออกนอกห้องอยู่</span>
              <span id="student-leave-active-timer" class="font-mono text-sm font-extrabold text-amber-700">--:--</span>
            </div>
            <p id="student-leave-active-detail" class="text-xs text-amber-800">${W(C)} · เหตุผล: ${W(c.reason)}</p>
            <p id="student-leave-active-teacher" class="text-[11px] text-amber-600 mt-1">ครูผู้อนุญาต: ${W(((q=c.teachers)==null?void 0:q.full_name)||"—")}</p>
          </div>
        `}return`
        <div class="rounded-2xl ${N.badgeBg} border ${N.border} px-4 py-3 flex items-center justify-between">
          <div>
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">สถานะปัจจุบัน</p>
            <p class="text-sm font-extrabold ${N.badgeText} mt-0.5">${N.label}</p>
          </div>
          <div class="text-right">
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">เลยเวลา/ไม่กลับ</p>
            <p class="text-sm font-extrabold ${N.badgeText} mt-0.5">${g}/3 ครั้ง</p>
          </div>
        </div>
        ${p}
        ${l}
        <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 leading-relaxed">
          ⚠️ <strong>ข้อควรระวัง:</strong> เมื่อได้รับอนุญาตออกนอกห้องแล้ว นักเรียนต้อง<strong>กลับเข้าห้องให้ทันเวลาที่กำหนดทุกครั้ง</strong>
          หากไม่กลับเข้าห้อง หรือกลับไม่ทันเวลา สะสมครบ <strong>3 ครั้ง</strong> จะถูก<strong>ระงับสิทธิ์การขออนุญาตออกนอกห้อง</strong>
          และระบบจะ<strong>หักคะแนนความประพฤติ</strong>ในระบบดูแลนักเรียน
        </div>
        <button type="button" id="btn-student-room-leave-request" ${c?"disabled":""}
          class="w-full rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-sm transition ${c?"bg-gray-300 cursor-not-allowed":"bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]"}">
          📝 ขออนุญาตออกจากห้อง
        </button>
      `},R=()=>`
        <div>
          <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ประวัติการขอออกนอกห้องทั้งหมด</p>
          <div class="rounded-2xl border border-gray-100 overflow-hidden">
            ${u.length?u.map(p=>{var C,I,z;const E=((I=(C=p.classes)==null?void 0:C.master_subjects)==null?void 0:I.subject_name)||((z=p.classes)==null?void 0:z.class_name)||"—",b=p.status==="active"?"🚪 กำลังออก":p.status==="overdue"?"⛔ เลยเวลา":"✅ กลับแล้ว",m=p.status==="active"?"text-amber-600":p.status==="overdue"?"text-red-600":"text-emerald-600",q=new Date(p.created_at).toLocaleString("th-TH",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"});return`
              <div class="px-3 py-2.5 border-b border-gray-50 last:border-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-gray-700">${W(E)}</span>
                  <span class="text-[10px] font-bold ${m}">${b}</span>
                </div>
                <p class="text-[11px] text-gray-400 mt-0.5">${q} · ${W(p.reason)} · ${p.allowed_duration} นาที</p>
              </div>
            `}).join(""):'<p class="text-xs text-gray-400 text-center py-6">ยังไม่มีประวัติการขอออกนอกห้อง</p>'}
          </div>
        </div>
      `,D=()=>{var l;if(n.innerHTML=a==="permit"?G():R(),ir(t,a),t.className=`fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 transition-colors ${a==="permit"?N.border:"border-transparent"}`,a==="permit"&&c){const p=n.querySelector("#student-leave-active-card"),E=n.querySelector("#student-leave-active-label"),b=n.querySelector("#student-leave-active-timer"),m=n.querySelector("#student-leave-active-detail"),q=n.querySelector("#student-leave-active-teacher"),C=()=>{const I=Ss(c.created_at,c.allowed_duration);b&&(b.textContent=I.timerText),I.isOverdue&&p&&!p.classList.contains("bg-red-50")&&(p.classList.remove("border-amber-200","bg-amber-50"),p.classList.add("border-red-200","bg-red-50","animate-pulse"),E&&(E.textContent="⛔ เลยเวลา",E.classList.replace("text-amber-700","text-red-700")),b&&b.classList.replace("text-amber-700","text-red-700"),m&&m.classList.replace("text-amber-800","text-red-800"),q&&q.classList.replace("text-amber-600","text-red-600")),I.isBeyondLimit&&p&&p.classList.remove("animate-pulse")};C(),t._leaveTimer=setInterval(C,1e3)}(l=n.querySelector("#btn-student-room-leave-request"))==null||l.addEventListener("click",()=>{ur(e,t)}),n.querySelectorAll("[data-cancel-pending-room-leave]").forEach(p=>p.addEventListener("click",async()=>{p.disabled=!0;try{await ba(p.dataset.cancelPendingRoomLeave),F("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success"),t._leaveTimer&&clearInterval(t._leaveTimer),t.remove(),Ot(e)}catch(E){p.disabled=!1,F(Re(E)||"ยกเลิกคำขอไม่สำเร็จ","error")}}))};t.querySelectorAll(".leave-tab-btn").forEach(l=>{l.addEventListener("click",()=>{t._leaveTimer&&clearInterval(t._leaveTimer),a=l.dataset.leaveTab,D()})}),D()}catch(c){n.innerHTML=`<p class="text-xs text-red-500 text-center py-6">โหลดข้อมูลไม่สำเร็จ: ${W(Re(c))}</p>`}}async function ur(e,t){var c,u;(c=document.getElementById("student-room-leave-request-modal"))==null||c.remove();const n=document.createElement("div");n.id="student-room-leave-request-modal",n.className="fixed inset-0 z-[360] flex items-center justify-center bg-black/50 p-4",n.innerHTML=`
    <section class="max-h-[85dvh] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h3 class="font-bold text-gray-800">📝 ขออนุญาตออกจากห้อง</h3><p class="mt-1 text-xs text-gray-500">คำขอจะจองโควต้าไว้ตามลำดับที่ส่ง</p></div>
        <button type="button" data-room-leave-close class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
      </header>
      <div data-room-leave-classes class="max-h-[65dvh] space-y-3 overflow-y-auto p-4"><p class="py-6 text-center text-sm text-gray-400">กำลังตรวจสอบคาบเรียน...</p></div>
    </section>`,document.body.append(n),(u=n.querySelector("[data-room-leave-close]"))==null||u.addEventListener("click",()=>n.remove());const a=n.querySelector("[data-room-leave-classes]");try{const[{linked:x=[]},g,_,N]=await Promise.all([ma(e.id),xa(e.id),pa(e.id),dt().catch(()=>({}))]);if(_){a.innerHTML='<p class="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">ขณะนี้คุณได้รับอนุญาตให้ออกจากห้องอยู่แล้ว</p>';return}const G=new Date,R=G.getHours()*60+G.getMinutes(),D=x.filter(p=>{var C,I,z,te,de;if(N.academicYear&&Number((C=p.cls)==null?void 0:C.academic_year)!==Number(N.academicYear)||N.semester&&Number((I=p.cls)==null?void 0:I.semester)!==Number(N.semester))return!1;const E=String(((z=p.period)==null?void 0:z.start_time)??"").slice(0,5).split(":").map(Number),b=String(((te=p.actualEndPeriod)==null?void 0:te.end_time)??((de=p.period)==null?void 0:de.end_time)??"").slice(0,5).split(":").map(Number);if(E.length!==2||b.length!==2||!E.every(Number.isFinite)||!b.every(Number.isFinite))return!1;const m=E[0]*60+E[1],q=b[0]*60+b[1];return R>=m&&R<q});if(!D.length){a.innerHTML='<p class="rounded-2xl bg-gray-50 p-4 text-center text-sm leading-relaxed text-gray-600">ไม่พบคาบเรียนที่กำลังสอนในขณะนี้ กรุณาส่งคำขอระหว่างคาบเรียนที่มีตารางสอนในระบบ</p>';return}const l=await Promise.all(D.map(async p=>{var de,we;const E=p.cls;if(!(E!=null&&E.id))return"";const b=await xs(E.id),m=g.find(ce=>Number(ce.class_id)===Number(E.id)),q=((de=E.master_subjects)==null?void 0:de.subject_name)||E.class_name||"ห้องเรียน",C=Number(b.pending)||0,I=Number(b.active)||0,z=b.can_request===!0&&!m,te=m?"ยกเลิกคำขอที่รออยู่":z?"ส่งคำขอและเข้าคิว":"โควต้าถูกจองครบแล้ว";return`<article class="rounded-2xl border border-gray-200 p-4">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${W(q)}</p><p class="mt-1 text-xs text-gray-500">คาบ ${W(((we=p.sched)==null?void 0:we.period_no)??"")} · ห้อง ${W(E.class_name??"—")}</p></div>
          <span class="whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">ออก ${I} · รอ ${C} / ${Number(b.max_active)||0}</span>
        </div>
        ${m?'<p class="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">คำขอของคุณอยู่ในคิวแล้ว ครูจะพิจารณาตามลำดับที่ส่ง</p>':""}
        <button type="button" data-room-leave-action data-class-id="${Number(E.id)}" data-request-id="${W((m==null?void 0:m.id)??"")}" ${!z&&!m?"disabled":""}
          class="mt-3 w-full rounded-xl px-4 py-2.5 text-xs font-bold transition ${m?"border border-gray-200 bg-white text-gray-700 hover:bg-gray-50":z?"bg-indigo-600 text-white hover:bg-indigo-700":"cursor-not-allowed bg-gray-100 text-gray-400"}">${te}</button>
      </article>`}));a.innerHTML=l.filter(Boolean).join("")||'<p class="text-center text-sm text-gray-500">ไม่พบข้อมูลห้องเรียนในคาบนี้</p>',a.querySelectorAll("[data-room-leave-action]").forEach(p=>p.addEventListener("click",async()=>{p.disabled=!0;try{p.dataset.requestId?(await ba(p.dataset.requestId),F("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success")):(await bs(Number(p.dataset.classId)),F("ส่งคำขอเข้าคิวแล้ว รอครูพิจารณา","success")),n.remove(),t._leaveTimer&&clearInterval(t._leaveTimer),t.remove(),Ot(e)}catch(E){F(Re(E)||"ดำเนินการไม่สำเร็จ กรุณาลองใหม่","error"),p.disabled=!1}}))}catch(x){a.innerHTML=`<p class="rounded-2xl bg-red-50 p-4 text-sm text-red-700">ตรวจสอบคิวไม่สำเร็จ: ${W(Re(x))}</p>`}}const mr="311508971789-1uqrf0e36knhlp2epsdfk34e12820ef8.apps.googleusercontent.com",pr="https://isupghduywzqbmnjgtip.supabase.co/functions/v1/google-oauth-redirect";let _t=null;function xr(){return _t||(_t=new Promise((e,t)=>{var a,c;if((c=(a=window.google)==null?void 0:a.accounts)!=null&&c.id){e();return}const n=document.createElement("script");n.src="https://accounts.google.com/gsi/client",n.async=!0,n.defer=!0,n.onload=()=>e(),n.onerror=()=>t(new Error("โหลดสคริปต์ Google ไม่สำเร็จ")),document.head.appendChild(n)}),_t)}function Or(){var a;(a=document.getElementById("stu-email-link-modal"))==null||a.remove();const e=document.createElement("div");e.id="stu-email-link-modal",e.className="fixed inset-0 z-[210] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",e.innerHTML=`
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6">
      <div class="text-center mb-4">
        <div class="text-4xl mb-2">📧</div>
        <h3 class="font-bold text-gray-800 text-base">เชื่อมอีเมลส่วนตัวของคุณ</h3>
        <p class="text-xs text-gray-400 mt-1 leading-relaxed">เผื่อไว้กรณีลืมรหัสผ่านในอนาคต ระบบจะส่งลิงก์กู้คืนให้ทางอีเมลนี้ได้ทันที ไม่ต้องรอครูช่วยตั้งรหัสผ่านให้</p>
      </div>
      <div id="sel-google-btn" class="flex justify-center mb-1"></div>
      <p id="sel-google-status" class="hidden text-[11px] text-gray-300 text-center mb-2"></p>
      <div class="flex items-center gap-2 my-3">
        <div class="flex-1 h-px bg-gray-200"></div>
        <span class="text-[10px] text-gray-300">หรือพิมพ์เอง</span>
        <div class="flex-1 h-px bg-gray-200"></div>
      </div>
      <div class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">อีเมลของคุณ</label>
          <input id="sel-email" type="email" placeholder="example@gmail.com" autocomplete="email" inputmode="email"
            class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-400 mb-1">พิมพ์อีเมลอีกครั้งเพื่อยืนยัน</label>
          <input id="sel-email-confirm" type="email" placeholder="พิมพ์ซ้ำอีกครั้ง" autocomplete="off" inputmode="email"
            class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition" />
        </div>
        <button id="sel-save"
          class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-sm transition">
          เชื่อมอีเมล
        </button>
        <button id="sel-later" class="w-full py-2 text-xs text-gray-400 hover:text-gray-600 transition">
          ไว้ทีหลัง
        </button>
        <div id="sel-msg" class="hidden text-xs text-center py-2.5 rounded-xl"></div>
      </div>
    </div>`,document.body.appendChild(e);const t=(c,u)=>{const x=e.querySelector("#sel-msg");x.className=`text-xs text-center py-2.5 rounded-xl ${u?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,x.textContent=c,x.classList.remove("hidden")},n=async(c,u,x)=>{u&&(u.disabled=!0);try{await ca(c),t(`เชื่อมอีเมล ${c} สำเร็จแล้ว ✅`,!1),setTimeout(()=>e.remove(),1200)}catch(g){t("ไม่สำเร็จ: "+Re(g),!0),u&&(u.disabled=!1,u.textContent=x)}};xr().then(()=>{window.google.accounts.id.initialize({client_id:mr,ux_mode:"redirect",login_uri:pr}),window.google.accounts.id.renderButton(e.querySelector("#sel-google-btn"),{type:"standard",theme:"outline",size:"large",text:"continue_with",width:300})}).catch(()=>{e.querySelector("#sel-google-status").textContent="ไม่สามารถโหลดปุ่ม Google ได้ในขณะนี้ — พิมพ์อีเมลด้านล่างแทนได้เลยครับ",e.querySelector("#sel-google-status").classList.remove("hidden")}),e.querySelector("#sel-later").addEventListener("click",()=>e.remove()),e.addEventListener("click",c=>{c.target===e&&e.remove()}),e.querySelector("#sel-save").addEventListener("click",async()=>{const c=e.querySelector("#sel-save"),u=e.querySelector("#sel-email").value.trim(),x=e.querySelector("#sel-email-confirm").value.trim();if(!u||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u)){t("กรุณากรอกอีเมลให้ถูกต้อง",!0);return}if(u!==x){t("อีเมลทั้งสองช่องไม่ตรงกัน",!0);return}c.textContent="กำลังบันทึก...",await n(u,c,"เชื่อมอีเมล")})}async function zr(e){try{await ca(e),F(`เชื่อมอีเมล ${e} สำเร็จแล้ว ✅`,"success")}catch(t){F("เชื่อมอีเมลไม่สำเร็จ: "+Re(t),"error")}}const ra={success:{male:"prayer-scan-success.wav",female:"prayer-scan-success-female.wav"},error:{male:"prayer-scan-error.wav",female:"prayer-scan-error-female.wav"},duplicate:{male:"prayer-scan-duplicate.wav",female:"prayer-scan-duplicate-female.wav"}},na={};function st(e="success",t=null){try{const n=ra[e]?e:"error",a=t==="หญิง"?"female":"male",c=`${n}_${a}`;let u=na[c];if(!u){const x="/pp5online/";u=new Audio(`${x}sounds/${ra[n][a]}`),na[c]=u}u.currentTime=0,u.volume=1,u.play().catch(x=>console.warn("Play scan sound failed:",x))}catch(n){console.error("Play scan sound failed",n)}}function At(e,t){const a=Ea(t==null?void 0:t.semester_start,[]).find(c=>c.days.some(u=>u.ds===e));return a?a.n:1}async function Qr(e,t={}){var Y,ke;if((t==null?void 0:t.prayerType)==="asr"){const{renderAsrPrayerView:r}=await $t(async()=>{const{renderAsrPrayerView:y}=await import("./asr-prayer.js_v_10.22-DNBtio3P.js");return{renderAsrPrayerView:y}},__vite__mapDeps([7,1,5,8,9,0,2,3]));return r(document.getElementById("stu-content"),e,{onBack:()=>{var y;return(y=window._stuNav)==null?void 0:y.call(window,"overview")}})}const{authorizedByCouncil:n=!1,onBack:a=null}=t,c=e;window._lastSuccessFeedbackHTML="",Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6 text-emerald-500" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[u,x]=await Promise.all([dt().catch(()=>({})),Ha().catch(()=>[])]);window._pp5SystemCfg=u;let g=!1;if(n)g=!0;else if(e.student_code)g=ka(e,u);else if(e.teacher_code){const r=(u.prayerScannerTeachers||"").split(/[\s,]+/).map(d=>d.trim()).filter(Boolean);let y=null;try{const d=await Ge.from("profiles").select("role").eq("id",e.profile_id).maybeSingle();y=(d==null?void 0:d.data)??null}catch{}g=r.includes(e.teacher_code)||e.staff_type==="แอดมิน"||e.position==="admin"||(y==null?void 0:y.role)==="admin"}if(!g){Te(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานระบบสแกนนี้</p>
        <p class="text-xs mt-1">ติดต่อผู้ดูแลระบบเพื่อขอสิทธิ์ใช้งาน</p>
      </div>`);return}const _=!!e.teacher_code,N=!_&&Sa(e,u),G=Ht(u,N);if(!_&&!bt(u,N)){Te(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <div class="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-100 text-3xl">
          🕌
        </div>
        <h3 class="font-extrabold text-gray-800 text-base mb-1">นอกช่วงเวลาบันทึกกิจกรรมละหมาด</h3>
        <p class="text-xs text-gray-500 leading-relaxed">
          ระบบสแกนเปิดให้บันทึกเวลาเฉพาะช่วงเวลา <b>${G.startLabel} น. ถึง ${G.endLabel} น.</b> เท่านั้น<br>
          (ยกเว้นคุณครูที่สามารถเข้าใช้งานได้ตลอดเวลา)
        </p>
        <button id="scanner-btn-back-restricted" class="mt-6 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl active:scale-95 transition-all shadow-sm">
          ← กลับหน้าหลัก
        </button>
      </div>`),(Y=document.getElementById("scanner-btn-back-restricted"))==null||Y.addEventListener("click",()=>{a?a():window._stuNav("overview")});return}const R=document.querySelector("nav.safe-area-bottom");R&&R.classList.add("hidden");const D=document.getElementById("sidebar"),l=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(D&&D.classList.add("hidden"),l&&l.classList.remove("md:ml-64"),window._activePrayerScannerState){try{window._activePrayerScannerState.faceStop&&window._activePrayerScannerState.faceStop(),window._activePrayerScannerState.html5Qrcode&&window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{})}catch{}window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)}window._activePrayerScannerState={html5Qrcode:null,focusInterval:null,syncInterval:null,countdownInterval:null,faceStop:null},window._syncedStudentIdsToday||(window._syncedStudentIdsToday=new Set);const p=rt(new Date);let E=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");E=E.filter(r=>r.check_date===p),localStorage.setItem("prayer_scan_history_today",JSON.stringify(E)),E.forEach(r=>window._syncedStudentIdsToday.add(r.student_id));let b=localStorage.getItem("prayer_scan_input_mode")||"camera",m=localStorage.getItem("prayer_scan_device_mode")||"single";const q=Vs(e),C=localStorage.getItem("prayer_scan_active_location");let I=q.some(r=>r.id===C)?C:((ke=q[0])==null?void 0:ke.id)||"musolla_male",z=localStorage.getItem("prayer_scan_record_status")||"pray",te=!1,de=null,we=!1,ce=!1,Ie=null,Me=null,Ve=null,De=!1,Be=0,He=!1,We=!1,i="server-cache",s=[],S=null,k=null,A="",h="";const M=new Map,X=new Set,ne=new Set,ue=new Map,je=new Map,Le=new Map,oe=new Map,_e=localStorage.getItem(Ct)==="local"?"local":"server-cache";let he=localStorage.getItem("prayer_scan_result_columns")==="one"?"one":"two";const et="/pp5online/prayer-scanner-amanah.png";function v(){var Ne,Ke,tt,Je,xe,Q;const r=rt(new Date),y=At(r,u),d=q.map(j=>`
      <option value="${j.id}" ${I===j.id?"selected":""}>${j.icon} ${j.label}${j.detail?` (${j.detail})`:""}</option>
    `).join(""),$=q.map(j=>`
      <option value="${j.id}">${j.icon} ${j.label}${j.detail?` (${j.detail})`:""}</option>
    `).join(""),V=`
      <!-- Flash green screen overlay -->
      <div id="scanner-flash" class="fixed inset-0 pointer-events-none z-50 bg-emerald-500 opacity-0 transition-opacity duration-150 hidden"></div>
      <div id="scanner-time-warning-border" class="hidden fixed inset-0 pointer-events-none z-[60] border-4 border-red-500 rounded-[2rem] animate-pulse"></div>
      <div id="scanner-result-popup" class="hidden fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm items-center justify-center p-4" role="status" aria-live="polite"></div>
      <div id="scanner-expired-modal" class="hidden fixed inset-0 z-[110] bg-slate-950/85 backdrop-blur-sm items-center justify-center p-5" role="alertdialog" aria-modal="true">
        <div class="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl border border-amber-100">
          <div class="mx-auto mb-4 w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center text-5xl">⏰</div>
          <h2 class="text-2xl font-extrabold text-slate-900">หมดเวลาสแกน</h2>
          <p class="mt-3 text-base font-semibold leading-relaxed text-emerald-800">ขอให้องค์อัลลอฮฺทรงตอบรับละหมาดของนักเรียน</p>
          <p class="mt-3 text-sm text-gray-500">ระบบปิดรับการสแกนแล้ว</p>
        </div>
      </div>

      ${_?"":`
      <div id="scanner-amanah-modal" class="fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center px-4 py-6">
        <div class="w-full max-w-3xl max-h-[92vh] overflow-hidden bg-white rounded-3xl shadow-2xl border border-emerald-100 flex flex-col">
          <div class="flex-1 overflow-y-auto bg-emerald-950/5">
            <img id="scanner-amanah-poster" src="${et}" alt="นาซีฮัทถึงนักเรียนแกนนำผู้รับผิดชอบการสแกนละหมาด"
              class="w-full h-auto block"
              onerror="this.classList.add('hidden');document.getElementById('scanner-amanah-fallback')?.classList.remove('hidden')" />
            <div id="scanner-amanah-fallback" class="hidden p-5 space-y-4">
              <div class="bg-emerald-900 text-white px-5 py-4 text-center rounded-2xl">
                <p class="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-100">นาซีฮัท</p>
                <h3 class="text-lg font-extrabold leading-snug mt-1">ถึงนักเรียนแกนนำผู้รับผิดชอบการสแกนละหมาด</h3>
              </div>
              <div class="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
                <p class="text-sm font-extrabold text-emerald-900 leading-relaxed">
                  หน้าที่นี้คืออะมานะห์ที่ได้รับความไว้วางใจจากเพื่อน ครู และที่สำคัญคือความรับผิดชอบต่ออัลลอฮ์
                </p>
                <p class="text-xs text-emerald-700 leading-relaxed mt-2">
                  ทุกการสแกนควรสะท้อนความจริง ผู้ที่มาละหมาดจริงควรได้รับสิทธิ์ของเขา และผู้ที่ไม่ได้มาละหมาดไม่ควรถูกบันทึกแทน
                </p>
              </div>
              <div class="space-y-2.5 text-sm text-gray-700">
                <div class="flex gap-3">
                  <span class="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold flex-shrink-0">1</span>
                  <p class="leading-relaxed"><b>สแกนเฉพาะผู้ที่อยู่ต่อหน้า</b> และมาละหมาดจริงเท่านั้น</p>
                </div>
                <div class="flex gap-3">
                  <span class="w-7 h-7 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-extrabold flex-shrink-0">2</span>
                  <p class="leading-relaxed"><b>ห้ามฝากสแกน สแกนแทน หรือบันทึกข้อมูลเท็จ</b> เพราะเป็นการทำลายความไว้วางใจ</p>
                </div>
                <div class="flex gap-3">
                  <span class="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-extrabold flex-shrink-0">3</span>
                  <p class="leading-relaxed">ระบบมีการบันทึกเวลา จุดสแกน ผู้สแกน วิธีบันทึก และตรวจสอบย้อนหลังได้</p>
                </div>
              </div>
            </div>
          </div>
          <div class="p-4 bg-white border-t border-emerald-100">
            <button id="btn-ack-scanner-amanah" class="w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-lg shadow-emerald-200/60 active:scale-95 transition">
              ข้าพเจ้าอ่านและรับทราบแล้ว
            </button>
          </div>
        </div>
      </div>
      `}

      ${_?"":`
      <div id="scanner-location-modal" class="hidden fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-sm items-center justify-center px-4 py-6">
        <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden">
          <div class="bg-emerald-900 text-white px-5 py-4 text-center">
            <p class="text-[11px] font-bold tracking-[0.18em] uppercase text-emerald-100">เลือกจุดสแกน</p>
            <h3 class="text-lg font-extrabold leading-snug mt-1">กรุณายืนยันจุดที่กำลังปฏิบัติหน้าที่</h3>
          </div>
          <div class="p-4 space-y-3">
            <p class="text-xs text-gray-500 leading-relaxed text-center">
              ระบบจะบันทึกจุดนี้ไปพร้อมกับทุกการสแกนในรอบนี้ กรุณาเลือกให้ตรงกับสถานที่จริงก่อนเปิดกล้อง
            </p>
            <label for="scanner-location-modal-select" class="sr-only">เลือกสถานที่สแกน</label>
            <select id="scanner-location-modal-select" class="w-full min-h-14 appearance-auto rounded-2xl border-2 border-emerald-200 bg-white px-4 py-4 text-base font-bold text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-100">
              <option value="" selected>แตะเพื่อเลือกสถานที่</option>
              ${$}
            </select>
          </div>
          <div class="p-4 bg-gray-50 border-t border-gray-100">
            <button id="btn-confirm-scanner-location" disabled class="w-full py-3 rounded-2xl bg-gray-300 text-white text-sm font-extrabold shadow-sm cursor-not-allowed transition">
              ยืนยันจุดสแกนและเปิดระบบ
            </button>
          </div>
        </div>
      </div>
      `}

      <!-- Header with back button -->
      <div class="flex items-center gap-3 mb-5">
        <button id="scanner-btn-back" class="px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-500 hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          ← กลับ
        </button>
        <div class="min-w-0">
          <h2 class="font-extrabold text-gray-800 text-lg leading-tight">🕌 บันทึกเวลากิจกรรมละหมาด (สภานักเรียน)</h2>
          <p class="text-xs text-gray-400 mt-0.5">ผู้สแกน: ${e.full_name} · สัปดาห์ที่ ${y}</p>
        </div>
      </div>

      <div id="scanner-countdown-panel" class="${_?"bg-indigo-50 border-indigo-100 text-indigo-700":"bg-emerald-50 border-emerald-100 text-emerald-800"} rounded-3xl border-2 px-5 py-5 mb-5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 text-center sm:text-left shadow-md transition-colors">
        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider opacity-80">${_?"สิทธิ์คุณครู":N?"สิทธิ์ประธาน/รองประธาน":"สิทธิ์นักเรียนแกนนำ"}</p>
          <p id="scanner-window-label" class="text-sm font-bold mt-1">${_?"คุณครูเข้าใช้งานได้ตลอดเวลา":`ช่วงสแกน ${G.startLabel} - ${G.endLabel} น.`}</p>
        </div>
        <div class="min-w-[190px] rounded-2xl border border-white bg-white/90 px-6 py-3 text-center shadow-inner">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500">เวลาคงเหลือ</p>
          <p id="scanner-countdown" class="mt-1 font-mono text-5xl font-black leading-none tracking-wider ${_?"text-indigo-700":"text-emerald-700"} tabular-nums">${_?"∞":"--:--"}</p>
        </div>
      </div>

      <!-- Settings panel -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">ช่องทางสแกน</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-input-camera" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${b==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📷 ใช้กล้อง
              </button>
              <button id="opt-input-gun" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${b==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                🔌 ปืนยิงสแกน
              </button>
            </div>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">โหมดจอแสดงผล</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-device-single" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${m==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📱 เครื่องเดียว
              </button>
              <button id="opt-device-dual" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${m==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📡 แยกสองเครื่อง
              </button>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📍 จุดพื้นที่สแกนปัจจุบัน (Active Location)</label>
          <select id="opt-active-location" class="w-full text-xs font-bold bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500">
            ${d}
          </select>
        </div>

        ${e.gender==="หญิง"||e.teacher_code?`
        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📝 สถานะบันทึกเมื่อสแกน (Record Status)</label>
          <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
            <button id="opt-status-pray" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${z==="pray"?"bg-emerald-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}">
              🟢 ละหมาดปกติ
            </button>
            <button id="opt-status-usor" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${z==="usor"?"bg-purple-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}">
              🟣 บันทึกอูโซร
            </button>
          </div>
        </div>
        `:""}

        <!-- iPad Monitor Display Link -->
        <div id="dual-monitor-link-area" class="mt-3.5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-3 ${m==="dual"?"":"hidden"}">
          <div class="min-w-0">
            <h4 class="font-bold text-xs text-gray-700">📡 เปิดหน้าจอแสดงผลจอแยก</h4>
            <p class="text-[10px] text-gray-400 mt-0.5">เปิดลิงก์นี้บน iPad เครื่องที่ 2 เพื่อยืนยันตัวตนให้นักเรียนเห็น</p>
          </div>
          <button id="btn-open-monitor" class="px-3 py-1.5 bg-emerald-500 text-white font-bold text-xs rounded-lg hover:bg-emerald-600 shadow transition-all flex-shrink-0 active:scale-95">
            เปิดหน้าจอแยก ↗
          </button>
        </div>
      </div>

      <!-- Live Sync status panel -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4 flex items-center justify-between gap-4">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span id="sync-indicator" class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <h4 id="sync-title" class="font-bold text-xs text-gray-700">ซิงก์สำเร็จทั้งหมดแล้ว</h4>
          </div>
          <p id="sync-desc" class="text-[10px] text-gray-400 mt-0.5">พร้อมบันทึกประวัติละหมาด</p>
        </div>
        <button id="btn-manual-sync" class="px-3 py-1.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-lg hover:bg-gray-200 transition-all flex-shrink-0 active:scale-95">
          ซิงก์ตอนนี้
        </button>
      </div>

      <!-- Scanners Area -->
      <input id="scanner-gun-input" type="text" inputmode="none" autocomplete="off" aria-label="รับข้อมูลจากเครื่องยิง QR" class="pointer-events-none absolute h-px w-px opacity-0" />
      <div id="scanner-view-camera" class="relative overflow-hidden bg-slate-950 rounded-3xl w-full max-w-sm mx-auto aspect-square border border-slate-800 shadow-inner flex flex-col items-center justify-center p-0 mb-4 ${b==="camera"?"":"hidden"}">
        <div id="camera-reader" class="w-full h-full rounded-2xl overflow-hidden"></div>
        <video id="prayer-face-video" autoplay playsinline muted class="absolute inset-0 hidden h-full w-full object-cover"></video>
        <div id="prayer-face-overlays" class="pointer-events-none absolute inset-0 z-10 overflow-hidden"></div>
        <div id="prayer-face-match-result" class="pointer-events-none absolute right-3 top-[4.5rem] z-20 hidden max-h-[calc(100dvh-5.5rem)] w-[min(24rem,calc(100vw-2rem))] space-y-2 overflow-y-auto"></div>
        <div id="prayer-face-fullscreen-toolbar" class="pointer-events-none absolute inset-x-4 top-4 z-30 hidden flex items-start justify-between gap-3">
          <div id="prayer-face-fullscreen-status" class="rounded-xl bg-slate-950/75 px-4 py-3 text-sm font-bold text-white shadow-lg">กำลังเตรียมกล้อง…</div>
          <button type="button" id="prayer-face-fullscreen-exit" class="pointer-events-auto flex h-12 shrink-0 items-center gap-2 rounded-xl border border-white/30 bg-slate-950/80 px-4 text-sm font-extrabold text-white shadow-lg">× ปิดกล้อง</button>
        </div>
        
        <!-- Custom Square Viewfinder Overlay -->
        <div id="prayer-qr-overlay" class="absolute inset-0 pointer-events-none z-10 flex items-center justify-center overflow-hidden">
          <!-- Dark semi-transparent background -->
          <div class="absolute inset-0 bg-black/35"></div>
          <!-- Viewfinder Frame -->
          <div class="relative w-56 h-56 rounded-3xl border-2 border-white/20 bg-transparent shadow-[0_0_0_9999px_rgba(0,0,0,0.4)] flex items-center justify-center overflow-hidden">
            <!-- Neon Corner Brackets -->
            <div class="absolute top-0 left-0 w-6 h-6 border-t-[3.5px] border-l-[3.5px] border-emerald-400 rounded-tl-md"></div>
            <div class="absolute top-0 right-0 w-6 h-6 border-t-[3.5px] border-r-[3.5px] border-emerald-400 rounded-tr-md"></div>
            <div class="absolute bottom-0 left-0 w-6 h-6 border-b-[3.5px] border-l-[3.5px] border-emerald-400 rounded-bl-md"></div>
            <div class="absolute bottom-0 right-0 w-6 h-6 border-b-[3.5px] border-r-[3.5px] border-emerald-400 rounded-br-md"></div>
            <!-- Laser Sweeper Line -->
            <div class="w-full h-[2.5px] bg-emerald-400 opacity-90 absolute top-0 shadow-[0_0_8px_rgba(52,211,153,0.85)] animate-laser-move"></div>
          </div>
        </div>
      </div>

      <div id="prayer-face-camera-controls" class="mx-auto mb-4 w-full max-w-sm ${b==="camera"?"":"hidden"}">
        <label for="prayer-face-match-mode" class="mb-1.5 block text-[11px] font-bold text-gray-500">วิธีเทียบใบหน้า</label>
        <select id="prayer-face-match-mode" class="mb-2 min-h-10 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700">
          <option value="server-cache" ${_e==="server-cache"?"selected":""}>เทียบผ่านฐานข้อมูล · จำผลที่จับคู่แล้วชั่วคราว</option>
          <option value="local" ${_e==="local"?"selected":""}>ทดลองเทียบในเครื่อง · โหลดแม่แบบตอนเริ่มสแกน</option>
        </select>
        <p class="mb-2 text-[10px] leading-relaxed text-gray-400">โหมดในเครื่องโหลดเฉพาะเวกเตอร์แม่แบบผ่านสิทธิ์ผู้สแกน เก็บไว้ระหว่างเปิดกล้อง และล้างเมื่อหยุดสแกน</p>
        <div class="flex gap-2">
        <button type="button" id="prayer-face-start" class="min-h-11 flex-1 rounded-xl bg-indigo-600 px-3 py-2 text-sm font-bold text-white">สแกนด้วยใบหน้า</button>
        <button type="button" id="prayer-face-stop" class="hidden min-h-11 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-gray-700">กลับไปสแกน QR</button>
        </div>
      </div>

      <style>
        @keyframes laser-sweep {
          0% { top: 0%; opacity: 0.3; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0.3; }
        }
        .animate-laser-move {
          animation: laser-sweep 2.8s infinite ease-in-out;
        }
      </style>

      <div id="scanner-view-gun" class="border border-dashed border-gray-300 bg-white rounded-3xl py-12 px-6 text-center shadow-sm mb-4 transition-all relative ${b==="gun"?"":"hidden"}">
        <div class="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
          <span class="text-3xl animate-pulse">🔌</span>
        </div>
        <h3 class="font-bold text-sm text-gray-800">เชื่อมต่อเครื่องสแกน (Scanner Gun) เรียบร้อย</h3>
        <p class="text-xs text-gray-400 mt-1">นำปืนยิงสแกนเนอร์บาร์โค้ดสแกนที่ QR Code ของนักเรียนได้ทันที</p>
        <span class="inline-block mt-4 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-100">ระบบรักษาโฟกัสอัตโนมัติค้างไว้</span>
      </div>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4">
        <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">กรอกรหัสแทน QR Code</label>
        <div class="flex gap-2">
          <input id="scanner-manual-code-input" type="text" inputmode="numeric" autocomplete="off" placeholder="รหัสนักเรียน"
            class="flex-1 min-w-0 text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-emerald-300" />
          <button id="btn-submit-manual-scan" class="px-4 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition active:scale-95 flex-shrink-0">
            บันทึก
          </button>
        </div>
        <p class="text-[10px] text-gray-400 mt-1.5">ใช้เฉพาะกรณีสแกนไม่ติดหรือ QR Code หาย จำกัด ${(()=>{const j=parseInt(u.prayerManualEntryMonthlyLimit??"2",10);return Number.isFinite(j)?Math.max(0,j):2})()} ครั้ง/เดือน/คน</p>
      </div>

      <!-- Active Check-In Popup Overlay -->
      <div id="scanner-feedback-container" class="hidden my-4 relative z-30 transition-all duration-300"></div>

      <!-- Roster Lookup Status -->
      <div id="roster-status" class="px-4 py-2 bg-gray-100 rounded-xl text-center text-[10px] text-gray-400 mb-4 border border-gray-200/50">
        บัญชีรายชื่อสภานักเรียน: โหลดแล้ว ${x.length} คน
      </div>

      <!-- Today's Local Scans List -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
          <h3 class="font-bold text-gray-700 text-xs uppercase tracking-wider">ประวัติการสแกนในเครื่องวันนี้</h3>
          <span id="scan-count-badge" class="px-2 py-0.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-700 text-[10px] font-bold">0 คน</span>
        </div>
        <div id="scan-list" class="divide-y divide-gray-50 max-h-60 overflow-y-auto">
          <div class="text-center py-6 text-xs text-gray-400">ยังไม่มีประวัติสแกนวันนี้</div>
        </div>
      </div>
    `,f=document.getElementById("stu-content")||document.getElementById("main-content");f&&(f.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${V}</div>`),document.getElementById("scanner-btn-back").addEventListener("click",()=>{Se(),window._activePrayerScannerState&&(window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)),R&&R.classList.remove("hidden");const j=document.getElementById("sidebar"),ye=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(j&&j.classList.remove("hidden"),ye&&ye.classList.add("md:ml-64"),a){a();return}e.teacher_code?$t(async()=>{const{renderPrayerAdmin:Ae}=await import("./views-DdRJWauT.js").then(nt=>nt.N);return{renderPrayerAdmin:Ae}},__vite__mapDeps([10,5,0,1,2,3,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,9,6,29,30,31,32,33,34,35,36,37,38])).then(({renderPrayerAdmin:Ae})=>{Ae(e)}):window._stuNav("overview")}),document.getElementById("opt-input-camera").addEventListener("click",()=>{L("camera")}),document.getElementById("opt-input-gun").addEventListener("click",()=>{L("gun")}),(Ne=document.getElementById("prayer-face-start"))==null||Ne.addEventListener("click",qe),(Ke=document.getElementById("prayer-face-match-mode"))==null||Ke.addEventListener("change",j=>{const ye=j.currentTarget.value==="local"?"local":"server-cache";localStorage.setItem(Ct,ye)}),(tt=document.getElementById("prayer-face-stop"))==null||tt.addEventListener("click",()=>P()),(Je=document.getElementById("prayer-face-fullscreen-exit"))==null||Je.addEventListener("click",()=>P()),document.getElementById("opt-device-single").addEventListener("click",()=>{T("single")}),document.getElementById("opt-device-dual").addEventListener("click",()=>{T("dual")}),document.getElementById("btn-open-monitor").addEventListener("click",()=>{window.open("/pp5online/prayer-monitor.html","_blank")}),document.getElementById("btn-manual-sync").addEventListener("click",()=>{ge()});const B=document.getElementById("scanner-manual-code-input"),O=document.getElementById("btn-submit-manual-scan"),J=()=>{const j=B==null?void 0:B.value.trim();if(!j){F("กรุณากรอกรหัสนักเรียน","warning"),B==null||B.focus();return}B.value="",pe(j,{inputMethod:"manual"})};O==null||O.addEventListener("click",J),B==null||B.addEventListener("keydown",j=>{j.key==="Enter"&&(j.preventDefault(),J())});const H=document.getElementById("opt-active-location"),ae=document.getElementById("scanner-location-modal-select");let fe="";const Fe=j=>{const ye=document.getElementById("btn-confirm-scanner-location");ye&&(ye.disabled=!j,ye.className=j?"w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-lg shadow-emerald-200/60 active:scale-95 transition":"w-full py-3 rounded-2xl bg-gray-300 text-white text-sm font-extrabold shadow-sm cursor-not-allowed transition")},Ce=(j,{toast:ye=!1}={})=>{q.some(Ae=>Ae.id===j)&&(I=j,localStorage.setItem("prayer_scan_active_location",I),H&&(H.value=I),ye&&F("เปลี่ยนจุดสแกนปัจจุบันสำเร็จ","info"))};H==null||H.addEventListener("change",j=>{Ce(j.target.value,{toast:!0}),b==="gun"&&setTimeout(()=>{const ye=document.getElementById("scanner-gun-input");ye&&!ce&&ye.focus()},350)}),H==null||H.addEventListener("input",j=>{Ce(j.target.value)});const Ye=()=>{fe=(ae==null?void 0:ae.value)||"",fe&&Ce(fe),Fe(!!fe)};ae==null||ae.addEventListener("change",Ye),ae==null||ae.addEventListener("input",Ye),(e.gender==="หญิง"||e.teacher_code)&&(document.getElementById("opt-status-pray").addEventListener("click",()=>{U("pray")}),document.getElementById("opt-status-usor").addEventListener("click",()=>{U("usor")}));const at=()=>{if(!we){if(!_&&!bt(u,N)){ie();return}we=!0,Z(),se(),b==="camera"?$e():re()}},Xe=()=>{const j=document.getElementById("scanner-location-modal");if(!j){at();return}fe="",ae&&(ae.value=""),Fe(!1),j.classList.remove("hidden"),j.classList.add("flex")};(xe=document.getElementById("btn-confirm-scanner-location"))==null||xe.addEventListener("click",()=>{var j;if(!fe){F("กรุณาเลือกจุดสแกนก่อนเปิดระบบ","warning");return}Ce(fe),(j=document.getElementById("scanner-location-modal"))==null||j.remove(),at()}),Z();const ee=document.getElementById("scanner-amanah-modal");ee?(Q=document.getElementById("btn-ack-scanner-amanah"))==null||Q.addEventListener("click",()=>{ee.remove(),Xe()}):Xe()}function L(r){var y;r!==b&&(P({restartQR:!1}),b=r,localStorage.setItem("prayer_scan_input_mode",r),r==="camera"?(Ee(),document.getElementById("scanner-view-gun").classList.add("hidden"),document.getElementById("scanner-view-camera").classList.remove("hidden"),$e()):(Se(),document.getElementById("scanner-view-camera").classList.add("hidden"),document.getElementById("scanner-view-gun").classList.remove("hidden"),re()),document.getElementById("opt-input-camera").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-input-gun").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,(y=document.getElementById("prayer-face-camera-controls"))==null||y.classList.toggle("hidden",r!=="camera"))}function T(r){if(r===m)return;m=r,localStorage.setItem("prayer_scan_device_mode",r);const y=document.getElementById("dual-monitor-link-area");r==="dual"?y.classList.remove("hidden"):y.classList.add("hidden"),document.getElementById("opt-device-single").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-device-dual").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`}function U(r){if(r===z)return;z=r,localStorage.setItem("prayer_scan_record_status",r);const y=document.getElementById("opt-status-pray"),d=document.getElementById("opt-status-usor");y&&d&&(y.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="pray"?"bg-emerald-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`,d.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${r==="usor"?"bg-purple-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`),F(`เปลี่ยนโหมดบันทึกเป็น: ${r==="pray"?"ละหมาดปกติ":"อูโซร"}`,"info")}function se(){if(_)return;const r=document.getElementById("scanner-countdown"),y=document.getElementById("scanner-countdown-panel"),d=document.getElementById("scanner-time-warning-border");if(!r||!y||!d)return;const $=()=>{if(ce)return;const V=tr(u,N);r.textContent=ar(V);const f=V<=Xs;y.classList.toggle("bg-red-50",f),y.classList.toggle("border-red-200",f),y.classList.toggle("text-red-700",f),y.classList.toggle("bg-emerald-50",!f),y.classList.toggle("border-emerald-100",!f),y.classList.toggle("text-emerald-800",!f),r.classList.toggle("text-red-700",f),r.classList.toggle("text-emerald-700",!f),d.classList.toggle("hidden",!f),V<=0&&ie()};$(),window._activePrayerScannerState.countdownInterval=setInterval($,1e3)}async function $e(){if(!ce)try{await It("prayer_dhuhr","qr");let r=null,y=0;const d=await wa("camera-reader",$=>{$===r&&Date.now()-y<1800||(r=$,y=Date.now(),pe($))});window._activePrayerScannerState.html5Qrcode=d}catch(r){console.error("Camera open failed:",r),F("ไม่สามารถเปิดใช้งานกล้องได้: "+(r.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function Se(){window._activePrayerScannerState&&window._activePrayerScannerState.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}function Oe(){var $,V,f,B;const r=document.getElementById("scanner-view-camera");if(!r)return;S||(S=document.createComment("prayer-face-fullscreen-placeholder"),($=r.parentNode)==null||$.insertBefore(S,r),k=r.getAttribute("style"),A=document.body.style.overflow,h=((V=document.getElementById("scanner-result-popup"))==null?void 0:V.style.zIndex)||"",document.body.appendChild(r)),Object.assign(r.style,{position:"fixed",inset:"0",zIndex:"100",width:"100vw",height:"100dvh",maxWidth:"none",aspectRatio:"auto",margin:"0",borderRadius:"0",border:"0",padding:"0"}),document.body.style.overflow="hidden";const y=document.getElementById("scanner-result-popup");y&&(y.style.zIndex="120"),(f=document.getElementById("prayer-face-fullscreen-toolbar"))==null||f.classList.remove("hidden");const d=document.getElementById("prayer-face-match-result");d&&Object.assign(d.style,{top:"4.5rem",right:"1rem",bottom:"auto",left:"auto",width:"min(24rem, calc(100vw - 2rem))",maxHeight:"calc(100dvh - 5.5rem)"}),(B=document.getElementById("prayer-face-video"))==null||B.classList.replace("object-cover","object-contain")}function ze(){var $,V;const r=document.getElementById("scanner-view-camera");S&&r&&S.replaceWith(r),S=null,r&&(k==null?r.removeAttribute("style"):r.setAttribute("style",k)),k=null,document.body.style.overflow=A,A="";const y=document.getElementById("scanner-result-popup");y&&(y.style.zIndex=h),h="",($=document.getElementById("prayer-face-fullscreen-toolbar"))==null||$.classList.add("hidden");const d=document.getElementById("prayer-face-match-result");d&&d.removeAttribute("style"),(V=document.getElementById("prayer-face-video"))==null||V.classList.replace("object-contain","object-cover")}function me(r){const y=document.getElementById("prayer-face-fullscreen-status");y&&(y.textContent=r)}function Pe(r){for(const y of ne){if(r.has(y)){ue.delete(y);continue}const d=(ue.get(y)||0)+1;d>=2?(ne.delete(y),ue.delete(y),X.delete(y)):ue.set(y,d)}}function le(){const r=document.getElementById("prayer-face-match-result");if(!r)return;const y=document.getElementById("prayer-face-fullscreen-status"),d=[...je.values()].sort((f,B)=>f.recordedAt-B.recordedAt);if(!d.length){r.classList.add("hidden"),r.dataset.renderKey="",y&&(y.textContent=ne.size?"รายการยกเลิกแล้ว · ให้นักเรียนออกจากภาพก่อนสแกนต่อ":He&&We?"พบใบหน้า แต่ยังไม่พบแม่แบบที่ตรง · ตรวจสอบว่าลงทะเบียนคนนี้แล้ว":He?"กำลังยืนยันผลจับคู่ใบหน้า…":"กำลังค้นหาใบหน้าที่ลงทะเบียน…");return}r.classList.remove("hidden"),y&&(y.textContent=`บันทึกแล้ว ${d.length} คน · กด × ภายใน 3 วินาทีเพื่อยกเลิก`);const $=d.map(f=>`${f.student.id}:${f.recordedAt}`).join("|");if(r.dataset.renderKey===$)return;const V=new Map([...r.children].map(f=>[f.dataset.prayerFaceCard,f.getBoundingClientRect().top]));r.dataset.renderKey=$,r.innerHTML=d.map(f=>{const B=lt(f.student.full_name||"นักเรียน"),O=f.student.image_url?`<img src="${lt(f.student.image_url)}" alt="รูป${B}" class="h-14 w-14 shrink-0 rounded-xl border border-white/40 object-cover object-top">`:`<div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl font-extrabold text-emerald-800">${B.charAt(0)||"น"}</div>`;return`<div data-prayer-face-card="${f.student.id}" class="pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-emerald-700 p-2.5 text-white shadow-lg shadow-emerald-950/20">${O}<div class="min-w-0 flex-1"><p class="truncate text-sm font-extrabold">${B}</p><p class="mt-0.5 truncate text-[11px] text-emerald-50">${lt(f.student.student_code)} · ${Ze(f.student.main_room)}</p></div><span class="rounded-full bg-white/20 px-2 py-1 text-[10px] font-bold text-white">สำเร็จ</span><button type="button" data-prayer-face-undo="${lt(f.student.id)}" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/95 text-2xl font-bold leading-none text-rose-700 shadow-sm hover:bg-white disabled:opacity-60" aria-label="ยกเลิกการสแกน ${B}">×</button></div>`}).join("");for(const f of r.children){const B=V.get(f.dataset.prayerFaceCard);if(B==null)continue;const O=B-f.getBoundingClientRect().top;O&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&f.animate([{transform:`translateY(${O}px)`},{transform:"translateY(0)"}],{duration:180,easing:"cubic-bezier(.2,.8,.2,1)"})}r.querySelectorAll("[data-prayer-face-undo]").forEach(f=>f.addEventListener("click",async B=>{const O=B.currentTarget,J=Number(O.dataset.prayerFaceUndo),H=je.get(J);if(!H)return;clearTimeout(Le.get(J)),Le.delete(J),O.disabled=!0,O.textContent="…",await o(J,H.student.full_name)?(je.delete(J),ne.add(J),ue.delete(J)):Le.set(J,setTimeout(()=>Qe(J,H),3e3)),le()}))}function Qe(r,y){Le.delete(r),je.get(r)===y&&(je.delete(r),le())}function Ue(r,y,d){clearTimeout(Le.get(r));const $={student:y,similarity:d,recordedAt:Date.now()};je.set(r,$),Le.set(r,setTimeout(()=>Qe(r,$),3e3)),le()}async function qe(){var V,f,B,O;if(ce||b!=="camera")return;const r=++Be,y=document.getElementById("prayer-face-start"),d=document.getElementById("prayer-face-stop"),$=J=>{y&&(y.textContent=J);const H=document.getElementById("prayer-face-fullscreen-status");H&&(H.textContent=J)};y&&(y.disabled=!0,$("กำลังเตรียมโมเดลใบหน้า…"));try{await It("prayer_dhuhr","face"),Se(),Oe(),(V=document.getElementById("scanner-view-camera"))==null||V.classList.replace("aspect-square","aspect-[4/3]");const J=document.getElementById("prayer-face-video");J==null||J.classList.remove("hidden"),(f=document.getElementById("camera-reader"))==null||f.classList.add("hidden"),(B=document.getElementById("prayer-qr-overlay"))==null||B.classList.add("hidden"),window._activePrayerScannerState.faceStop=()=>P({restartQR:!1});const H=await Ms(J);if(r!==Be){Jt(J,H);return}if(Ie=H,me("กล้องเปิดแล้ว · กำลังเตรียมโมเดลตรวจจับใบหน้า…"),Ve=await Ns({onProgress:$}),r!==Be||(await Ds($),r!==Be))return;if(i=((O=document.getElementById("prayer-face-match-mode"))==null?void 0:O.value)==="local"?"local":"server-cache",oe.clear(),s=[],i==="local")try{if(s=await Ps(Ge,$),r!==Be){s=[];return}$(`โหลดแม่แบบใบหน้า ${s.length} คนแล้ว · กำลังเปิดกล้องสแกน`)}catch(ae){if(r!==Be)return;console.warn("Local face templates unavailable; using server matching:",ae),i="server-cache";const fe=document.getElementById("prayer-face-match-mode");fe&&(fe.value="server-cache"),localStorage.setItem(Ct,"server-cache"),F("โหลดแม่แบบในเครื่องไม่สำเร็จ · กลับไปใช้การเทียบผ่านฐานข้อมูล","warning")}re(),y&&y.classList.add("hidden"),d==null||d.classList.remove("hidden"),Me=setInterval(async()=>{var ae;if(!(De||!Ie||J.readyState<2)){De=!0;try{const fe=await As(Ve,J);if(!fe.length){He=!1,We=!1,yt(document.getElementById("prayer-face-overlays"),[],J),M.clear(),oe.clear();for(const ee of X)ne.has(ee)||X.delete(ee);Pe(new Set),le();return}const Fe=fe.map(ee=>ee.embedding);let Ce;if(i==="local")Ce=Rs(Fe,s);else{const ee=Fs(fe,[...oe.values()]),Ne=ee.map((xe,Q)=>xe.matched?-1:Q).filter(xe=>xe>=0),Ke=new Map;if(Ne.length){const{data:xe,error:Q}=await Ge.rpc("prayer_face_match_candidates",{p_embeddings:Ne.map(j=>Fe[j]),p_prayer_period:"dhuhr"});if(Q)throw Q;for(const j of xe??[]){const ye=Ne[Number(j.face_index)];ye!==void 0&&Ke.set(ye,{...j,face_index:ye})}}const tt=new Set(ee.filter(xe=>xe.matched).map(xe=>{var Q;return Number((Q=xe.student)==null?void 0:Q.id)})),Je=new Set;Ce=ee.map((xe,Q)=>{var Ae;let j=xe.matched?xe:Ke.get(Q)??{face_index:Q,matched:!1};const ye=Number((Ae=j.student)==null?void 0:Ae.id);return j.matched&&Number.isFinite(ye)&&(Je.has(ye)||!xe.matched&&tt.has(ye)?j={face_index:Q,matched:!1,similarity:j.similarity,reason:"ambiguous"}:Je.add(ye)),{...j,face_index:Q}})}He=!0,We=!Ce.some(ee=>ee.matched&&ee.student);const Ye=new Map((Ce??[]).map(ee=>[Number(ee.face_index),ee])),at=new Map((Ce??[]).filter(ee=>ee.matched&&ee.student).map(ee=>[Number(ee.face_index),ee]));yt(document.getElementById("prayer-face-overlays"),fe.map((ee,Ne)=>{var Ke;return{...ee,matchResult:Ye.get(Ne),student:(Ke=at.get(Ne))==null?void 0:Ke.student}}),J);const Xe=new Set;for(const ee of Ce??[]){if(!ee.matched||!ee.student)continue;const Ne=Number(ee.student.id);Xe.add(Ne);const Ke=M.get(Ne),tt=Ke?Ke.count+1:1;M.set(Ne,{student:ee.student,similarity:ee.similarity,count:tt,seenAt:Date.now()}),oe.set(Ne,{student:ee.student,embedding:Float32Array.from(Fe[ee.face_index]??[]),box:(ae=fe[ee.face_index])==null?void 0:ae.box}),tt>=2&&!X.has(Ne)&&!ne.has(Ne)&&(X.add(Ne),await pe(ee.student.student_code,{inputMethod:"face"})?Ue(Ne,ee.student,ee.similarity):me("รายการนี้บันทึกไม่ได้หรือสแกนไปแล้ว · ตรวจสอบสถานะก่อนลองใหม่"))}for(const[ee,Ne]of M)(!Xe.has(ee)||Date.now()-Ne.seenAt>=8e3)&&(M.delete(ee),ne.has(ee)||X.delete(ee));for(const ee of oe.keys())Xe.has(ee)||oe.delete(ee);Pe(Xe),le()}catch(fe){yt(document.getElementById("prayer-face-overlays"),[],J),me(fe.message||"ตรวจจับใบหน้าไม่สำเร็จ"),le()}finally{De=!1}}},1400),me("กล้องพร้อมแล้ว · หันหน้าเข้ากล้อง ระบบจะบันทึกอัตโนมัติเมื่อจับคู่ตรงกันต่อเนื่อง"),F("เปิดกล้องสแกนใบหน้าแล้ว","success")}catch(J){if(r!==Be)return;P({restartQR:!0}),y&&(y.classList.remove("hidden"),y.disabled=!1,y.textContent="ลองเปิดกล้องสแกนใบหน้าอีกครั้ง"),F(J.message||"เปิดกล้องสแกนใบหน้าไม่สำเร็จ","error")}}function P({restartQR:r=!0}={}){var d,$,V,f,B,O;Be+=1,Me&&clearInterval(Me),Me=null,Ee(),ze(),He=!1,We=!1,Jt(document.getElementById("prayer-face-video"),Ie),Ie=null,M.clear(),oe.clear(),s=[],i="server-cache",X.clear(),ne.clear(),ue.clear();for(const J of Le.values())clearTimeout(J);Le.clear(),je.clear(),yt(document.getElementById("prayer-face-overlays"),[],null),(d=document.getElementById("camera-reader"))==null||d.classList.remove("hidden"),($=document.getElementById("prayer-qr-overlay"))==null||$.classList.remove("hidden"),(V=document.getElementById("scanner-view-camera"))==null||V.classList.replace("aspect-[4/3]","aspect-square"),(f=document.getElementById("prayer-face-match-result"))==null||f.classList.add("hidden"),(B=document.getElementById("prayer-face-start"))==null||B.classList.remove("hidden");const y=document.getElementById("prayer-face-start");y&&(y.disabled=!1,y.textContent="สแกนด้วยใบหน้า"),(O=document.getElementById("prayer-face-stop"))==null||O.classList.add("hidden"),r&&b==="camera"&&!ce&&$e()}function re(){if(ce)return;const r=document.getElementById("scanner-gun-input");if(!r)return;if(r.dataset.prayerGunBound!=="true"){let d="";r.dataset.prayerGunBound="true",r.addEventListener("keydown",$=>{var V;if(ce){$.preventDefault();return}if($.key==="Enter"){$.preventDefault();const f=(d||r.value).trim();d="",r.value="",f&&pe(f);return}if($.code&&/^(?:Digit|Numpad)[0-9]$/.test($.code)){$.preventDefault(),d+=$.code.slice(-1);return}((V=$.key)==null?void 0:V.length)===1&&($.preventDefault(),d+=$.key)})}r.focus();const y=setInterval(()=>{const d=document.activeElement,$=d!==r&&((d==null?void 0:d.matches("select, input, textarea"))||(d==null?void 0:d.isContentEditable));d!==r&&!$&&document.getElementById("scanner-gun-input")&&r.focus()},1e3);window._activePrayerScannerState.focusInterval=y}function Ee(){window._activePrayerScannerState&&window._activePrayerScannerState.focusInterval&&(clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.focusInterval=null)}function ie(){var f,B;if(_||ce)return;ce=!0,(Ie||S)&&P({restartQR:!1}),Se(),Ee();const r=document.getElementById("scanner-result-popup");r==null||r.classList.add("hidden"),r==null||r.classList.remove("flex");const y=document.getElementById("scanner-expired-modal");y==null||y.classList.remove("hidden"),y==null||y.classList.add("flex");const d=document.getElementById("scanner-manual-code-input"),$=document.getElementById("btn-submit-manual-scan"),V=document.getElementById("scanner-gun-input");(f=document.getElementById("opt-input-camera"))==null||f.setAttribute("disabled","true"),(B=document.getElementById("opt-input-gun"))==null||B.setAttribute("disabled","true"),V&&(V.disabled=!0),d&&(d.disabled=!0),$&&($.disabled=!0)}async function pe(r,y={}){if(console.log("[Scanner] Raw scanned text:",r),!r)return!1;const d=["manual","face"].includes(y.inputMethod)?y.inputMethod:"qr";if(d==="qr")try{await It("prayer_dhuhr","qr")}catch(Q){return F(Q.message,"warning"),!1}if(ce)return!1;if(!_&&!bt(u,N))return ie(),!1;let $=String(r).trim(),V=!1;if($.startsWith("SQ:")){const Q=$.split(":");if(Q.length===3){const[,j,ye]=Q,Ae=parseInt(ye,10),nt=Math.floor(Date.now()/1e3),xt=nt-Ae,it=parseInt(u.studentQrExpirySeconds||"60",10);console.log(`[Scanner] Dynamic QR parsed - Code: ${j}, QR Time: ${Ae}, Now: ${nt}, Diff: ${xt}s, Allowed Expiry: ${it}s`),(isNaN(Ae)||xt>it||xt<-it)&&(V=!0),$=j.trim()}else return console.warn("[Scanner] Invalid SQ payload parts count:",Q.length),st("error"),be(null,r,"รูปแบบ QR Code ไม่ถูกต้อง"),!1}const f=x.find(Q=>String(Q.student_code).trim()===$);if(console.log("[Scanner] Lookup result for code:",$,f?f.full_name:"not found"),V){console.warn("[Scanner] QR Code has expired");const Q=parseInt(u.studentQrExpirySeconds||"60",10);return st("error",f==null?void 0:f.gender),be(f,$,`QR Code นี้หมดอายุแล้ว (เกิน ${Q} วินาที)`),!1}if(!f)return st("error"),be(null,$,"ไม่พบข้อมูลนักเรียนรหัสนี้"),!1;const B=Ys(f,I);if(B)return st("error",f.gender),be(f,$,B),!1;const O=rt(new Date),J=aa(c.main_room),H=aa(f.main_room),ae=!!J&&!!H&&J===H;if(!_&&ae&&er(f.gender,u))return st("error",f.gender),be(f,$,"ระบบป้องกันการบันทึกนักเรียนห้องเดียวกับผู้สแกนกำลังเปิดอยู่"),!1;const fe=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(fe.some(Q=>Q.student_id===f.id&&Q.check_date===O))return st("duplicate",f.gender),be(f,$,"เช็คชื่อซ้ำ! มีชื่อในคิวรอส่งขึ้นเซิร์ฟเวอร์แล้ว"),!1;if(window._syncedStudentIdsToday.has(f.id))return st("duplicate",f.gender),be(f,$,"เช็คชื่อซ้ำ! บันทึกข้อมูลวันนี้ไปแล้ว"),!1;if(d==="manual"){const Q=parseInt(u.prayerManualEntryMonthlyLimit??"2",10),j=Number.isFinite(Q)?Math.max(0,Q):2;if(j===0)return st("error",f.gender),be(f,$,"ระบบปิดการบันทึกด้วยการกรอกรหัสอยู่"),!1;const ye=fe.filter(Ae=>Ae.student_id!==f.id||Ae.input_method!=="manual"||!Ae.check_date?!1:String(Ae.check_date).slice(0,7)===O.slice(0,7)).length;try{if(await Oa(f.id,O)+ye>=j)return st("error",f.gender),be(f,$,`ใช้สิทธิ์กรอกรหัสครบ ${j} ครั้งในเดือนนี้แล้ว`),!1}catch(Ae){return console.warn("Manual prayer count check failed:",Ae),st("error",f.gender),be(f,$,"ตรวจสอบจำนวนครั้งกรอกรหัสไม่สำเร็จ กรุณาเช็กว่าได้รัน patch_prayer_scanner_safety.sql แล้ว"),!1}}if(ce||!_&&!bt(u,N))return ie(),!1;const Ce=At(O,u);let Ye=z,at="";Ye==="usor"&&f.gender==="ชาย"&&(Ye="pray",at=" (เปลี่ยนเป็นละหมาดเนื่องจากเป็นนักเรียนชาย)");const Xe=c.teacher_code?`${c.full_name} (ครู)`:`${c.full_name} (รหัส ${c.student_code||"—"})`,ee={student_id:f.id,main_room:f.main_room,check_date:O,status:Ye,week_number:Ce,location:I,full_name:f.full_name,student_code:f.student_code,scanned_by:Xe,input_method:d,scanner_code:c.teacher_code||c.student_code||null,scanner_name:c.full_name||null,scanner_room:c.main_room||null,scanner_gender:c.gender||null,same_room_flag:ae};fe.push(ee);const Ne=Number(c==null?void 0:c.id),Ke=fe.some(Q=>Number(Q.student_id)===Ne&&Q.check_date===O),tt=window._syncedStudentIdsToday.has(Ne);!_&&(c!=null&&c.can_scan_prayer)&&Ne&&Ne!==Number(f.id)&&!Ke&&!tt&&(fe.push({student_id:Ne,main_room:c.main_room,check_date:O,status:"pray",week_number:Ce,location:I,full_name:c.full_name,student_code:c.student_code,scanned_by:null,input_method:"qr",scanner_code:null,scanner_name:null,scanner_room:null,scanner_gender:null,same_room_flag:!1}),window._syncedStudentIdsToday.add(Ne)),localStorage.setItem("prayer_scan_queue",JSON.stringify(fe));let Je=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");return Je=Je.filter(Q=>Q.check_date===O),Je.some(Q=>Q.student_id===f.id)||(Je.unshift({student_id:f.id,full_name:f.full_name,student_code:f.student_code,main_room:f.main_room,check_date:O,status:Ye,input_method:d,same_room_flag:ae}),localStorage.setItem("prayer_scan_history_today",JSON.stringify(Je))),window._syncedStudentIdsToday.add(f.id),st("success",f.gender),w(),be(f,$,`บันทึกสำเร็จลงเครื่องแล้ว${d==="manual"?" (กรอกรหัส)":d==="face"?" (สแกนใบหน้า)":""}${at}`,!0,Ye),Z(),ge(),!0}function be(r,y,d,$=!1,V="pray"){var O,J;const f=document.getElementById("scanner-feedback-container");if(!f||ce)return;const B=document.getElementById("scanner-result-popup");if(b==="gun"&&r&&B){const H=String(d).includes("เช็คชื่อซ้ำ"),ae=$?"bg-emerald-100 text-emerald-800":H?"bg-amber-100 text-amber-900":"bg-rose-100 text-rose-900",fe=$?"border-emerald-400":H?"border-amber-300":"border-rose-300",Fe=$?"text-emerald-700":H?"text-amber-800":"text-rose-700",Ce=xe=>String(xe??"").replace(/[&<>"']/g,Q=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q]),Ye=Ce(r.full_name||"นักเรียน"),at=Ce(r.student_code||y||""),Xe=Ce(Ze(r.main_room)),ee=r.image_url?`<img src="${Ce(r.image_url)}" alt="รูป${Ye}" class="w-full h-full object-cover object-top" />`:`<div class="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-700 text-7xl font-extrabold">${Ye.charAt(0)||"น"}</div>`,Ne=rt(new Date),Ke=new Set(JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]").map(xe=>xe.student_id)),tt=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]").filter(xe=>xe.check_date===Ne&&xe.student_id!==r.id).slice(0,10),Je=tt.length?tt.map((xe,Q)=>{const j=x.find(ja=>ja.id===xe.student_id),ye=Ce(xe.full_name||(j==null?void 0:j.full_name)||"นักเรียน"),Ae=Ce(xe.student_code||(j==null?void 0:j.student_code)||""),nt=Ce(Ze(xe.main_room||(j==null?void 0:j.main_room))),xt=j!=null&&j.image_url?`<img src="${Ce(j.image_url)}" alt="" class="h-full w-full object-cover object-top" loading="lazy" />`:`<span class="text-lg font-extrabold text-emerald-700">${ye.charAt(0)||"น"}</span>`,it=Ke.has(xe.student_id),Ca=it?"รอซิงก์":xe.status==="usor"?"อูโซร":"สำเร็จ",Ia=it?"bg-amber-100 text-amber-800":xe.status==="usor"?"bg-purple-100 text-purple-800":"bg-emerald-100 text-emerald-800";return`<div class="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-3 py-2.5 text-left shadow-sm">
              <span class="w-7 flex-shrink-0 text-center font-mono text-xs font-bold text-slate-400">${Q+1}</span>
              <div class="h-12 w-10 flex-shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-emerald-50 flex items-center justify-center">${xt}</div>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-bold text-slate-800">${ye}</p>
                <p class="truncate text-[11px] text-slate-500">${Ae} · ${nt}</p>
              </div>
              <span class="flex-shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${Ia}">${Ca}</span>
              <button type="button" data-result-undo-history data-sid="${xe.student_id}" data-name="${Ce(xe.full_name||(j==null?void 0:j.full_name)||"นักเรียน")}" class="flex-shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-[11px] font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50" aria-label="ยกเลิกการสแกน ${ye}">ยกเลิก</button>
            </div>`}).join(""):'<div class="rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center text-sm text-slate-400">ยังไม่มีรายการสแกนก่อนหน้าในวันนี้</div>';B.innerHTML=`
        <div id="scanner-result-popup-card" class="relative flex h-[94vh] w-full flex-col ${he==="two"?"max-w-6xl":"max-w-xl"} overflow-hidden rounded-3xl bg-white p-4 pt-16 sm:p-6 sm:pt-16 text-center shadow-2xl border-4 ${fe}">
          <div class="absolute right-3 top-3 z-10 flex items-center gap-2">
            <div class="flex rounded-xl border border-slate-200 bg-slate-50 p-1" role="group" aria-label="รูปแบบการแสดงผล">
              <button type="button" data-result-columns="one" aria-pressed="${he==="one"}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${he==="one"?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}">1 คอลัมน์</button>
              <button type="button" data-result-columns="two" aria-pressed="${he==="two"}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${he==="two"?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}">2 คอลัมน์</button>
            </div>
            <button id="scanner-result-popup-close" type="button" aria-label="ปิดผลการสแกน" class="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-3xl font-bold leading-none text-gray-600 shadow hover:bg-gray-100 active:scale-95">×</button>
          </div>
          <div id="scanner-result-popup-grid" class="grid min-h-0 flex-1 ${he==="two"?"grid-cols-1 md:grid-cols-2":"grid-cols-1"} gap-4">
            <section class="flex min-h-0 flex-col items-center justify-center overflow-y-auto rounded-2xl bg-slate-50 p-3 sm:p-5">
              <p class="inline-flex items-center gap-2 rounded-full px-5 py-3 text-base sm:text-lg font-extrabold ${ae}">
                <span class="text-xl">${$?"✓":H?"↻":"!"}</span>${$?"สแกนสำเร็จ":H?"ตรวจพบการสแกนซ้ำ":"สแกนไม่ผ่าน"}
              </p>
              <div class="mx-auto mt-3 ${he==="two"?"h-[min(54vh,560px)] w-[min(38vw,440px)]":"h-[min(52vh,520px)] w-[min(72vw,360px)]"} max-w-full overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">${ee}</div>
              <h2 class="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-tight font-extrabold text-slate-900">${Ye}</h2>
              <p class="mt-2 text-xl sm:text-2xl font-bold text-slate-600">รหัส ${at} · ห้อง ${Xe}</p>
              <p class="mt-3 text-lg sm:text-xl font-bold ${Fe}">${Ce(d)}</p>
              ${$?`<button type="button" data-result-undo-current data-sid="${r.id}" data-name="${Ye}" class="mt-4 min-h-12 w-full max-w-sm rounded-xl border-2 border-rose-300 bg-rose-50 px-5 py-3 text-base font-extrabold text-rose-700 shadow-sm hover:bg-rose-100 active:scale-[.99]">✕ ยกเลิกการสแกนรายการนี้</button>`:""}
              <p class="mt-3 text-sm text-gray-400">ผลการสแกนจะแสดงค้างไว้จนกว่าจะสแกนรายการถัดไปหรือหมดเวลาสแกน</p>
            </section>
            <section id="scanner-result-popup-history" class="${he==="two"?"flex":"hidden"} min-h-0 flex-col rounded-2xl bg-slate-50 p-3 sm:p-4 text-left">
              <div class="mb-3 flex items-center justify-between gap-2">
                <h3 class="font-extrabold text-slate-800">รายการสแกนก่อนหน้า</h3>
                <span class="text-xs font-semibold text-slate-500">สูงสุด 10 รายการ · วันนี้</span>
              </div>
              <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">${Je}</div>
            </section>
          </div>
        </div>`,B.classList.remove("hidden"),B.classList.add("flex"),B.querySelectorAll("[data-result-columns]").forEach(xe=>{xe.addEventListener("click",()=>{he=xe.dataset.resultColumns==="one"?"one":"two",localStorage.setItem("prayer_scan_result_columns",he);const Q=B.querySelector("#scanner-result-popup-card"),j=B.querySelector("#scanner-result-popup-grid"),ye=B.querySelector("#scanner-result-popup-history");Q==null||Q.classList.toggle("max-w-6xl",he==="two"),Q==null||Q.classList.toggle("max-w-xl",he==="one"),j==null||j.classList.toggle("md:grid-cols-2",he==="two"),ye==null||ye.classList.toggle("hidden",he==="one"),ye==null||ye.classList.toggle("flex",he==="two"),B.querySelectorAll("[data-result-columns]").forEach(Ae=>{const nt=Ae.dataset.resultColumns===he;Ae.setAttribute("aria-pressed",String(nt)),Ae.className=`rounded-lg px-3 py-2 text-xs font-extrabold transition ${nt?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}`})})}),(O=B.querySelector("#scanner-result-popup-close"))==null||O.addEventListener("click",()=>{B.classList.add("hidden"),B.classList.remove("flex")}),(J=B.querySelector("[data-result-undo-current]"))==null||J.addEventListener("click",async xe=>{const Q=xe.currentTarget;if(Q.disabled=!0,Q.textContent="กำลังยกเลิก…",!await o(Number(Q.dataset.sid),Q.dataset.name||"นักเรียน")){Q.disabled=!1,Q.textContent="✕ ยกเลิกการสแกนรายการนี้";return}B.classList.add("hidden"),B.classList.remove("flex")}),B.querySelectorAll("[data-result-undo-history]").forEach(xe=>{xe.addEventListener("click",async Q=>{const j=Q.currentTarget;if(j.disabled=!0,j.textContent="กำลังยกเลิก…",!await o(Number(j.dataset.sid),j.dataset.name||"นักเรียน")){j.disabled=!1,j.textContent="ยกเลิก";return}be(r,y,d,$,V)})})}else!r&&B&&(B.classList.add("hidden"),B.classList.remove("flex"),B.innerHTML="");if(window._feedbackTimeout&&clearTimeout(window._feedbackTimeout),$&&r){const H=V==="usor",ae=r.image_url?`<img src="${r.image_url}" class="w-16 h-20 object-cover object-top rounded-xl border border-gray-200" />`:`<div class="w-16 h-20 rounded-xl ${H?"bg-purple-50 border-purple-100 text-purple-600":"bg-emerald-50 border-emerald-100 text-emerald-600"} font-bold text-2xl flex items-center justify-center">${r.full_name.charAt(0)}</div>`,fe=H?'<span class="inline-block px-2 py-0.5 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-[10px] font-bold">บันทึกอูโซรสำเร็จ</span>':'<span class="inline-block px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold">บันทึกผ่านสำเร็จ</span>';f.innerHTML=`
        <div class="bg-white/95 border ${H?"border-purple-200":"border-emerald-200"} rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          ${ae}
          <div class="flex-1 min-w-0">
            ${fe}
            <h4 class="font-extrabold text-gray-800 text-sm mt-1 truncate">${r.full_name}</h4>
            <p class="text-xs text-gray-500 truncate">รหัส ${r.student_code} · ห้อง ${Ze(r.main_room)}</p>
            <p class="text-[10px] text-gray-400 mt-1.5 font-mono">${d}</p>
          </div>
          <button id="btn-undo-scan" data-sid="${r.id}" data-name="${r.full_name}" class="px-2.5 py-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition-all text-xs font-bold active:scale-95 flex-shrink-0 flex items-center gap-0.5">
            ✕ ยกเลิก
          </button>
        </div>`,window._lastSuccessFeedbackHTML=f.innerHTML,ve(f)}else{const H=r?r.full_name:"ไม่พบข้อมูล",ae=r?`รหัส ${r.student_code} · ห้อง ${Ze(r.main_room)}`:`สแกนพบ: ${y}`;f.innerHTML=`
        <div class="bg-white/95 border border-red-200 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          <div class="w-16 h-20 rounded-xl bg-red-50 border border-red-100 text-red-500 font-bold text-2xl flex items-center justify-center">❌</div>
          <div class="flex-1 min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-[10px] font-bold">เกิดข้อผิดพลาด</span>
            <h4 class="font-bold text-gray-800 text-sm mt-1 truncate">${H}</h4>
            <p class="text-xs text-gray-500 truncate">${ae}</p>
            <p class="text-xs font-bold text-red-600 mt-1.5">${d}</p>
          </div>
        </div>`,f.classList.remove("hidden"),window._feedbackTimeout=setTimeout(()=>{window._lastSuccessFeedbackHTML?(f.innerHTML=window._lastSuccessFeedbackHTML,ve(f)):(f.innerHTML="",f.classList.add("hidden"))},3500);return}f.classList.remove("hidden")}function ve(r){const y=r.querySelector("#btn-undo-scan");y&&y.addEventListener("click",()=>{const d=parseInt(y.dataset.sid,10),$=y.dataset.name;o(d,$)})}async function o(r,y){const d=rt(new Date),$=Date.now();for(;te&&Date.now()-$<3e4;)await new Promise(O=>setTimeout(O,100));if(te)return F("รายการยังซิงก์อยู่ รอสักครู่แล้วกดยกเลิกอีกครั้ง","warning"),!1;let V=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");V=V.filter(O=>!(O.student_id===r&&O.check_date===d)),localStorage.setItem("prayer_scan_queue",JSON.stringify(V));let f=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");f=f.filter(O=>!(O.student_id===r&&O.check_date===d)),localStorage.setItem("prayer_scan_history_today",JSON.stringify(f)),window._syncedStudentIdsToday.delete(r),window._lastSuccessFeedbackHTML="";const B=document.getElementById("scanner-feedback-container");B&&(B.innerHTML="",B.classList.add("hidden")),Z(),F(`กำลังยกเลิกรายการของ ${y}...`,"info");try{const{error:O}=await Ge.from("prayer_records").delete().eq("student_id",r).eq("check_date",d).is("teacher_id",null);if(O)throw O;F(`ยกเลิกบันทึกของ ${y} สำเร็จ ✕`,"success")}catch(O){console.warn("Failed to delete from server (offline?):",O),F("ยกเลิกในเครื่องสำเร็จ (จะปรับปรุงบนเซิร์ฟเวอร์เมื่อออนไลน์)","warning")}return!0}function w(){const r=document.getElementById("scanner-flash");r&&(r.classList.remove("hidden","opacity-0"),r.classList.add("opacity-40"),setTimeout(()=>{r.classList.remove("opacity-40"),r.classList.add("opacity-0"),setTimeout(()=>r.classList.add("hidden"),150)},120))}function Z(r=!1){const y=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");let d=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");const $=rt(new Date);d=d.filter(H=>H.check_date===$);const V=document.getElementById("scan-count-badge");V&&(V.textContent=`${d.length} คน`);const f=document.getElementById("sync-indicator"),B=document.getElementById("sync-title"),O=document.getElementById("sync-desc");if(!f||!B||!O)return;r?(f.className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse",B.textContent="กำลังซิงก์ประวัติเวลากิจกรรม...",O.textContent=`กำลังส่งข้อมูล ${y.length} คนขึ้นเซิร์ฟเวอร์`):y.length>0?(f.className=`w-2.5 h-2.5 rounded-full ${de?"bg-rose-500":"bg-amber-500"}`,B.textContent=de?`ส่งไม่สำเร็จ ${y.length} รายการ`:navigator.onLine?`ค้างส่ง ${y.length} รายการ`:`ค้างส่ง ${y.length} รายการ (ไม่มีอินเทอร์เน็ต)`,O.textContent=de||(navigator.onLine?"เชื่อมต่อเครือข่ายแล้ว · กำลังรอส่งข้อมูลไปยังเซิร์ฟเวอร์":"ข้อมูลยังเก็บในเครื่องและจะลองส่งอีกครั้งเมื่อเชื่อมต่อได้")):(f.className="w-2.5 h-2.5 rounded-full bg-emerald-500",B.textContent="ซิงก์ข้อมูลทั้งหมดเรียบร้อยแล้ว",O.textContent="พร้อมบันทึกประวัติละหมาด");const J=document.getElementById("scan-list");J&&(d.length===0?J.innerHTML='<div class="text-center py-6 text-xs text-gray-400">ยังไม่มีประวัติสแกนวันนี้</div>':(J.innerHTML=d.map((H,ae)=>{const fe=y.some(Xe=>Xe.student_id===H.student_id),Fe=H.status==="usor",Ce=H.input_method==="manual"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-slate-50 text-slate-700 text-[10px] font-bold border border-slate-200">กรอกรหัส</span>':H.input_method==="face"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">สแกนใบหน้า</span>':"",Ye=H.same_room_flag?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">ห้องเดียวกัน</span>':"",at=fe?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100 animate-pulse">ออฟไลน์</span>':Fe?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-100">อูโซร 🟣</span>':'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">✓ สำเร็จ</span>';return`
            <div class="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
              <span class="text-gray-400 font-mono">${d.length-ae}</span>
              <div class="flex-1 min-w-0">
                <p class="font-bold text-gray-800 truncate">${H.full_name}</p>
                <p class="text-[10px] text-gray-400 truncate">รหัส ${H.student_code} · ห้อง ${Ze(H.main_room)}</p>
              </div>
              ${Ce}
              ${Ye}
              ${at}
              <button class="btn-cancel-scan-row px-2 py-1 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition text-[10px] font-bold"
                data-sid="${H.student_id}" data-name="${H.full_name}">
                ยกเลิก
              </button>
            </div>
          `}).join(""),J.querySelectorAll(".btn-cancel-scan-row").forEach(H=>{H.addEventListener("click",()=>{const ae=parseInt(H.dataset.sid,10),fe=H.dataset.name||"นักเรียน";o(ae,fe)})})))}async function ge(){if(te)return;const r=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(r.length){te=!0,Z(!0);try{const y=await da(r);localStorage.setItem("prayer_scan_queue",JSON.stringify([])),de=null,y!=null&&y.skippedCount?F(`ซิงก์สำเร็จ (ข้าม ${y.skippedCount} รายการที่ครูบันทึกไว้แล้ว)`,"warning"):F("ซิงก์บันทึกสแกนละหมาดสำเร็จ","success")}catch(y){de=(y==null?void 0:y.code)==="23514"?"เซิร์ฟเวอร์ปฏิเสธรูปแบบข้อมูลบางรายการ · ข้อมูลยังเก็บในเครื่อง":navigator.onLine?"เชื่อมต่ออินเทอร์เน็ตได้ แต่เซิร์ฟเวอร์ยังไม่รับข้อมูล":"ข้อมูลยังเก็บในเครื่องและจะลองส่งอีกครั้งเมื่อมีอินเทอร์เน็ต",console.warn("Sync failed, offline backup kept:",y)}finally{te=!1,Z()}}}const K=setInterval(()=>{ge()},8e3);window._activePrayerScannerState.syncInterval=K,v()}async function Gr(e){if(!(e!=null&&e.can_scan_prayer)){Te(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานหน้านี้</p>
      </div>`);return}Te(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);let t={},n=rt(new Date),a=[];const c=l=>{if(!l)return"—";const p=new Date(l);return`${String(p.getHours()).padStart(2,"0")}:${String(p.getMinutes()).padStart(2,"0")}`},u=(l,p)=>{const E=new Date(l+"T00:00:00");return E.setDate(E.getDate()+p),rt(E)};async function x(){try{a=await us(e.student_code,n)}catch(p){a=[],F("โหลดข้อมูลไม่สำเร็จ: "+Re(p),"error")}const l=document.getElementById("sh-search-input");g((l==null?void 0:l.value.trim())??"")}function g(l=""){var m,q;const p=document.getElementById("sh-list"),E=document.getElementById("sh-count");if(!p)return;E&&(E.textContent=`${a.length} คน`);const b=l?a.filter(C=>{var I;return String(((I=C.students)==null?void 0:I.student_code)??"").includes(l)}):a;if(l&&!b.length){p.innerHTML=`
        <div class="py-8 text-center">
          <p class="text-3xl mb-2">🔍</p>
          <p class="text-sm text-gray-500 mb-1">ไม่พบข้อมูลการสแกนของรหัส "<b>${W(l)}</b>" ในวันที่เลือก</p>
          <p class="text-xs text-gray-400 mb-4">ถ้าตรวจสอบแล้วว่านักเรียนคนนี้ละหมาดจริง บันทึกซ้ำได้เลย หรือถ้าไม่มั่นใจให้ส่งแอดมินตรวจสอบ</p>
          <div class="flex flex-col sm:flex-row gap-2 justify-center">
            <button id="sh-resave-btn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">✏️ บันทึกซ้ำ</button>
            <button id="sh-report-btn" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold transition">🚩 ไม่มั่นใจ ส่งแอดมิน</button>
          </div>
        </div>`,(m=document.getElementById("sh-resave-btn"))==null||m.addEventListener("click",()=>G(l)),(q=document.getElementById("sh-report-btn"))==null||q.addEventListener("click",()=>R(l));return}if(!b.length){p.innerHTML='<div class="py-10 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลการสแกนในวันที่เลือก</div>';return}p.innerHTML=b.map(C=>{const I=C.students??{},z=ft[C.status]??{label:"?",cls:"bg-gray-50 text-gray-400 border-gray-100",title:C.status??"—"};return`
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50/60 mb-1.5">
        <div class="w-9 h-9 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gray-500">
          ${I.image_url?`<img src="${I.image_url}" class="w-full h-full object-cover"/>`:W((I.full_name??"?").charAt(0))}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold text-gray-700 truncate">${W(I.full_name??"—")}</p>
          <p class="text-[11px] text-gray-400">รหัส ${W(I.student_code??"—")} · ${W(I.religion_room??I.main_room??"—")}</p>
        </div>
        <div class="text-right flex-shrink-0">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg border text-xs font-bold ${z.cls}" title="${W(z.title)}">${z.label}</span>
          <p class="text-[10px] text-gray-400 mt-0.5">${c(C.created_at)}</p>
        </div>
      </div>`}).join("")}async function _(){window._activePrayerScannerState={html5Qrcode:null};try{const l=await wa("sh-camera-reader",p=>{var m;let E=String(p).trim();E.startsWith("SQ:")&&(E=E.split(":")[1]??E),N(),(m=document.getElementById("sh-camera-wrap"))==null||m.classList.add("hidden");const b=document.getElementById("sh-search-input");b&&(b.value=E),g(E)});window._activePrayerScannerState.html5Qrcode=l}catch(l){F("ไม่สามารถเปิดกล้องได้: "+(l.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function N(){var l;(l=window._activePrayerScannerState)!=null&&l.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}async function G(l){var q;let p=null;try{p=await Nt(l)}catch{}if(!p){F("ไม่พบนักเรียนรหัสนี้ในระบบ","error");return}(q=document.getElementById("sh-resave-modal"))==null||q.remove();const E=document.createElement("div");E.id="sh-resave-modal",E.className="fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4";const b=Object.entries(ft);E.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5">
        <h4 class="font-bold text-gray-800 mb-1">✏️ บันทึกซ้ำ</h4>
        <p class="text-xs text-gray-500 mb-3">${W(p.full_name)} (รหัส ${W(p.student_code)})<br/>${W(p.religion_room??p.main_room??"—")} · วันที่ ${n}</p>
        <p class="text-xs font-medium text-gray-600 mb-1.5">สถานะ</p>
        <div class="grid grid-cols-2 gap-1.5 mb-4" id="sh-status-grid">
          ${b.map(([C,I],z)=>`
            <button class="sh-status-btn px-3 py-2 rounded-xl border text-xs font-bold transition ${z===0?"border-emerald-400 bg-emerald-50 text-emerald-700":"border-gray-200 text-gray-500"}" data-status="${C}">${I.title}</button>
          `).join("")}
        </div>
        <div class="flex gap-2">
          <button id="sh-resave-cancel" class="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-xs font-semibold">ยกเลิก</button>
          <button id="sh-resave-confirm" class="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(E);let m=b[0][0];E.querySelectorAll(".sh-status-btn").forEach(C=>{C.addEventListener("click",()=>{m=C.dataset.status,E.querySelectorAll(".sh-status-btn").forEach(I=>{I.classList.remove("border-emerald-400","bg-emerald-50","text-emerald-700"),I.classList.add("border-gray-200","text-gray-500")}),C.classList.remove("border-gray-200","text-gray-500"),C.classList.add("border-emerald-400","bg-emerald-50","text-emerald-700")})}),E.querySelector("#sh-resave-cancel").addEventListener("click",()=>E.remove()),E.querySelector("#sh-resave-confirm").addEventListener("click",async()=>{const C=E.querySelector("#sh-resave-confirm");C.disabled=!0,C.textContent="กำลังบันทึก...";try{const I={student_id:p.id,main_room:p.main_room,check_date:n,status:m,week_number:At(n,t),location:null,scanned_by:`${e.full_name} (รหัส ${e.student_code||"—"})`,input_method:"manual",scanner_code:e.student_code,scanner_name:e.full_name,scanner_room:e.main_room,scanner_gender:e.gender,same_room_flag:!1};await da([I]),F("บันทึกสำเร็จ ✅","success"),E.remove(),await x()}catch(I){F("บันทึกไม่สำเร็จ: "+Re(I),"error"),C.disabled=!1,C.textContent="บันทึก"}})}async function R(l){let p=null;try{p=await Nt(l)}catch{}const b=`[รายงานการสแกนละหมาด] ไม่พบข้อมูลการสแกนของ ${p?`${p.full_name} (รหัส ${p.student_code}) ห้องศาสนา ${p.religion_room??p.main_room??"—"}`:`รหัสนักเรียน ${l} (ไม่พบชื่อในระบบ)`} วันที่ ${n} — ${e.full_name} (รหัส ${e.student_code}) ไม่แน่ใจว่าตนเองสแกนไว้หรือไม่ รบกวนแอดมินช่วยตรวจสอบให้ด้วยครับ`;window._openFeedbackWidget?window._openFeedbackWidget(b):F("ไม่พบระบบ Feedback กรุณาติดต่อแอดมินโดยตรง","error")}async function D(){t=await dt().catch(()=>({})),Te(`
      <div class="flex items-center gap-2 mb-4">
        <button id="sh-back" class="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0">←</button>
        <div class="min-w-0">
          <h2 class="font-bold text-gray-800 text-base">🕌 ประวัติการสแกนของฉัน</h2>
          <p class="text-[11px] text-gray-400">ดูย้อนหลังว่าแต่ละวันสแกนให้ใครไว้บ้าง</p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4">
        <div class="flex items-center gap-2 mb-3">
          <button id="sh-prev-day" class="w-8 h-8 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 flex-shrink-0">‹</button>
          <input type="date" id="sh-date" value="${n}" class="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"/>
          <button id="sh-next-day" class="w-8 h-8 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50 flex-shrink-0">›</button>
        </div>
        <div class="flex gap-2">
          <input type="text" id="sh-search-input" placeholder="พิมพ์รหัสนักเรียนเพื่อค้นหา..." class="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"/>
          <button id="sh-camera-btn" class="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm flex-shrink-0">📷</button>
        </div>
        <div id="sh-camera-wrap" class="hidden mt-3">
          <div id="sh-camera-reader" class="rounded-xl overflow-hidden border border-gray-200"></div>
          <button id="sh-camera-close" class="mt-2 w-full py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 text-xs font-semibold">ปิดกล้อง</button>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">รายชื่อที่สแกน</h3>
          <span id="sh-count" class="text-[11px] text-gray-400">0 คน</span>
        </div>
        <div id="sh-list" class="p-3"></div>
      </div>
    `),document.getElementById("sh-back").addEventListener("click",()=>window._stuNav("overview")),document.getElementById("sh-date").addEventListener("change",async l=>{n=l.target.value,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-prev-day").addEventListener("click",async()=>{n=u(n,-1),document.getElementById("sh-date").value=n,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-next-day").addEventListener("click",async()=>{n=u(n,1),document.getElementById("sh-date").value=n,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-search-input").addEventListener("input",l=>{g(l.target.value.trim())}),document.getElementById("sh-camera-btn").addEventListener("click",()=>{const l=document.getElementById("sh-camera-wrap");l.classList.toggle("hidden"),l.classList.contains("hidden")?N():_()}),document.getElementById("sh-camera-close").addEventListener("click",()=>{var l;N(),(l=document.getElementById("sh-camera-wrap"))==null||l.classList.add("hidden")}),await x()}D()}export{zr as completeGoogleEmailLink,Or as openEmailLinkPrompt,Fr as renderExamRequestForm,nr as renderStudentAllAssignments,La as renderStudentLeaveRequests,sr as renderStudentMyScores,Rr as renderStudentOverview,Gr as renderStudentPrayerScanHistory,Qr as renderStudentPrayerScanner,Hr as renderStudentProfile,lr as renderStudentRequests,or as renderStudentSubjectDetail,Pt as renderStudentSubjects};
