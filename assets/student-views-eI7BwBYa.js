const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/api-DdbSr0mC.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/asr-prayer.js_v_10.22-DWtLsGBv.js","assets/ui-DDy-rXLQ.js","assets/prayer-camera.js_v_10.22-C9OVbV-d.js","assets/prayer-face-3HzUSpa4.js","assets/views-DkSxkEKQ.js","assets/leave-monitor.js_v_10.18-DCWWZaQ-.js","assets/leave-time-CrS9gT63.js","assets/teacher-views-D8OxtKyM.js","assets/academic-term-switcher-B4vUuDYk.js","assets/sync-al0pzcD1.js","assets/print-overlay-BVfxEd6n.js","assets/teacher-views-utils-BqPDL_Nb.js","assets/teacher-views-classes-BtIK8HbZ.js","assets/browser-JP79f-a9.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/pp5-doc-CvNmfEx2.js","assets/score-display-EKXBehKd.js","assets/storage-CuUjCgvI.js","assets/ai-prompt-gate-D6R7FVed.js","assets/teacher-views-grades-CadM90Du.js","assets/score-qr-scanner-Dxw0Ppq1.js","assets/teacher-views-attendance-D9E-9jqd.js","assets/confetti-loader-BAN5Lv-C.js","assets/workload-scheduler-C9WpzjbH.js","assets/import-DXD6wNsD.js","assets/theme-D09NJWAW.js","assets/version.js_v_10.22-Benbu87q.js","assets/anti-pull-refresh-BGrI1pMY.js","assets/feature-hub.js_v_10.22-CokRy_ZP.js","assets/sports-portals.js_v_10.22-EveWgncA.js","assets/sports-awards-admin-6oCPrlSb.js"])))=>i.map(i=>d[i]);
import{a as ls,_ as bt,g as $e}from"./ui-DDy-rXLQ.js";import{b as Qe,d9 as ds,dk as $t,dl as is,dm as cs,L as Pt,dn as ms}from"./api-DdbSr0mC.js";import{i as dt,g as St,c as us,b as ps,d as xs,f as it,r as bs}from"./score-display-EKXBehKd.js";import{c as Rt,d as gs,s as Ht,e as fs,f as lt,h as ys,i as hs,j as vs,k as ws,l as _s,m as $s,n as Ss,b as vt,o as ks,p as Es,q as Ot,r as Ls,u as zt,t as Ft,v as js,w as Is,x as qs,y as kt,z as Et,A as Cs,B as Lt,C as jt,D as gt,E as Ts,F as Bs,G as Ms,H as Ns,I as Ds,J as Qt,K as As,L as Ps,M as Rs,N as Hs,O as Gt,P as Os,Q as Vt,R as Wt,S as zs,T as Fs,U as Qs}from"./student-api-Byx3HUPH.js";import{getMyStudentLeaveRequests as Gs,submitStudentLeaveRequest as Vs}from"./student-leave-api-B0qYb5_V.js";import{o as Ws}from"./student-leave-proof-viewer-BjDYGLcU.js";import{submitStudentPasswordResetRequest as Ys}from"./student-password-reset-api-Ath5foA7.js";import{g as Us}from"./theme-D09NJWAW.js";import{i as Yt}from"./skill-groups-BY1NTbf4.js";import{_htmlEsc as Fe,_dateInputValue as Ut,_currentWeek as Js,applyReadingGradesFromConfig as Ks,_readingGrade as Xs,renderIconTile as ze}from"./teacher-views-utils-BqPDL_Nb.js";import{getQuizzesForStudentClass as Jt,getMyQuizFinalizations as Kt,getLatestQuizAttempt as Xt,rpcStartAttempt as Zt}from"./quiz-api-CRxCs99z.js";import{f as Zs}from"./leave-time-CrS9gT63.js";import{uploadAssignmentFile as ea}from"./storage-CuUjCgvI.js";import{A as ta}from"./version.js_v_10.22-Benbu87q.js";import{s as Ne}from"./supabase-BV-W2lsh.js";import{b as sa}from"./browser-JP79f-a9.js";import{g as aa,Q as ra,R as na}from"./regrade-menu-window-DuuFB9GJ.js";import{e as oa,o as It}from"./certificate-engine-Bn4Xdc-e.js";import{o as la,c as da,a as qt,r as ia}from"./academic-term-switcher-B4vUuDYk.js";import{o as ca}from"./student-council-qr-scanner.js_v_10.22-BI7qZO7o.js";import{g as ma,s as ua,a as pa,r as et,b as xa}from"./prayer-face-3HzUSpa4.js";import"./supabase-errors-BniCCodr.js";import"./assignment-annotations-api-Y9qfMpYa.js";import"./print-overlay-BVfxEd6n.js";import"./prayer-camera.js_v_10.22-C9OVbV-d.js";const ct=e=>String(e??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]);function es(e){if(!e)return"";if(e.image_review_error)return'<p class="text-xs text-amber-700 mt-2">เปิดผลตรวจแบบเขียนไม่สำเร็จ กรุณาโหลดหน้าใหม่เพื่อลองอีกครั้ง</p>';const s=e.image_reviews??[];return s.length?`<div class="mt-3 rounded-xl border border-indigo-100 bg-indigo-50 p-3"><p class="text-xs font-bold text-indigo-700 mb-2">✍️ งานที่ครูตรวจแล้ว</p>${s.map(r=>`<div class="mb-3 last:mb-0"><p class="text-xs text-indigo-700 mb-1">${new Date(r.source_submitted_at).getTime()===new Date(e.submitted_at).getTime()&&(e.file_urls??[]).some(i=>i.url===r.source_url)?"ผลตรวจงานรอบปัจจุบัน":"ผลตรวจงานรอบก่อน"} · ${ct(new Date(r.source_submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}))}</p><a href="${ct(r.image_url)}" target="_blank" rel="noopener" class="block"><img src="${ct(r.image_url)}" alt="งานที่ครูเขียนตรวจแล้ว" loading="lazy" class="max-h-64 w-full object-contain rounded-lg bg-white"><span class="block text-xs font-bold text-indigo-700 mt-1">เปิดดูฉบับตรวจ ↗</span></a></div>`).join("")}</div>`:""}const mt=e=>String(e??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]);async function ts(e){var U;(U=document.getElementById("my-certificates-modal"))==null||U.remove();const s=document.body.style.overflow;document.body.style.overflow="hidden";const r=document.createElement("div");r.id="my-certificates-modal",r.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade",r.innerHTML=`
    <div class="h-14 flex items-center gap-3 px-4 border-b border-gray-200 bg-white shadow-sm flex-shrink-0">
      <span class="text-xl">🎖️</span>
      <h2 class="text-sm font-bold text-gray-800 flex-1">เกียรติบัตรของฉัน</h2>
      <button type="button" data-mycert-close class="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 text-lg">✕</button>
    </div>
    <div id="my-certificates-body" class="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
      <p class="text-sm text-gray-400 text-center py-16">⏳ กำลังโหลด...</p>
    </div>`;const a=()=>{document.removeEventListener("keydown",i),document.body.style.overflow=s,r.remove()},i=n=>{n.key==="Escape"&&a()};document.addEventListener("keydown",i),document.body.appendChild(r),r.querySelector("[data-mycert-close]").addEventListener("click",a);const u=r.querySelector("#my-certificates-body"),x=[];(await oa(e.id).catch(()=>[])).forEach(n=>x.push({key:`central-${n.id}`,emoji:"🏅",title:n.title||"เกียรติบัตร",sub:new Date(n.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),onOpen:()=>It({layout:n.layout_snapshot,variables:{name:e.full_name,date:new Date(n.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),no:n.certificate_no,...n.variables},docTitle:n.title})}));const _=await Rt(e.main_room).catch(()=>null),O=_&&Number(_.head_student_id)===Number(e.id),X=_&&Number(_.vice_head_student_id)===Number(e.id),z=O?_==null?void 0:_.head_cert_url:X?_==null?void 0:_.vice_head_cert_url:null;z&&x.push({key:"classroom-leader",emoji:"👑",title:`เกียรติบัตรแต่งตั้ง${O?"หัวหน้าห้อง":"รองหัวหน้าห้อง"}`,sub:"ประจำชั้นปีการศึกษานี้",onOpen:()=>window.open(z,"_blank")});try{const{data:n}=await Ne.from("events").select("id, status").order("academic_year",{ascending:!1}).order("created_at",{ascending:!1}).limit(1).maybeSingle();if(n){const[p,k]=await Promise.all([Ne.rpc("get_my_sports_eligibility",{p_event:n.id}).then(f=>f.error?null:f.data).catch(()=>null),Ne.rpc("get_my_sports_certificates",{p_event:n.id}).then(f=>f.error?[]:f.data??[]).catch(()=>[])]);(Array.isArray(k)?k:[]).forEach(f=>{const D=f.certificate_kind==="outstanding";x.push({key:`sports-${f.certificate_kind||"medal"}-${f.id}`,emoji:D?"🏆":"🏅",title:f.title||`เกียรติบัตร${f.medal_label?` · ${f.medal_label}`:""}`,sub:D?`นักกีฬาดีเด่น · ${f.sport_name||"กีฬาสี"}`:`${f.sport_name||"รายการแข่งขัน"} · สี${f.color||""}`,onOpen:()=>It({layout:f.layout,variables:{name:e.full_name,date:new Date(f.awarded_at||Date.now()).toLocaleDateString("th-TH",{dateStyle:"long"}),no:f.certificate_no,...f.variables||{}},docTitle:f.title},ls)})}),p!=null&&p.eligible&&(p!=null&&p.certificate_url)&&x.push({key:"sports-color",emoji:"🎖️",title:"เกียรติบัตรกีฬาสี",sub:`ทีมสี${e.house_color??""}`,onOpen:()=>window.open(p.certificate_url,"_blank")})}}catch{}x.push({key:"azfutsal",emoji:"⚽",title:"เกียรติบัตรฟุตซอล AZFUTSALCUP",sub:"เปิดดูในระบบฟุตซอล (ถ้ามี)",onOpen:()=>la(e.student_code)}),u.innerHTML=x.length?`
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      ${x.map(n=>`
        <div data-key="${mt(n.key)}" class="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm ${n.onOpen?"cursor-pointer hover:shadow-md hover:border-amber-300 active:scale-[0.98] transition":""}">
          <div class="text-3xl mb-2">${n.emoji}</div>
          <p class="text-xs font-bold text-gray-800 leading-snug">${mt(n.title)}</p>
          <p class="text-[10px] text-gray-500 mt-1">${mt(n.sub||"")}</p>
          ${n.onOpen?'<p class="text-[10px] text-indigo-600 mt-2 font-bold">กดเพื่อเปิด / บันทึก PDF</p>':""}
        </div>`).join("")}
    </div>
  `:'<p class="text-sm text-gray-400 text-center py-16">ยังไม่มีเกียรติบัตร</p>',x.forEach(n=>{var p;n.onOpen&&((p=u.querySelector(`[data-key="${CSS.escape(n.key)}"]`))==null||p.addEventListener("click",n.onOpen))})}let tt;async function ba(){return window.Html5Qrcode?window.Html5Qrcode:(tt||(tt=new Promise((e,s)=>{const r=document.createElement("script");r.src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js",r.onload=()=>window.Html5Qrcode?e(window.Html5Qrcode):s(new Error("โหลดตัวอ่าน QR Code ไม่สำเร็จ")),r.onerror=()=>s(new Error("โหลดตัวอ่าน QR Code ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ต")),document.head.appendChild(r)}).catch(e=>{throw tt=null,e})),tt)}async function ss(e,s){const r=await ba(),a=new r(e);return await a.start({facingMode:"environment"},{fps:25,aspectRatio:1},s,()=>{}),a}const Ae=e=>(e??"").replace(/\/\d+/,"").trim(),Ke=e=>!e.mySubmission||e.mySubmission.status==="rejected",J=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function ge(e,s){if(s!==void 0&&s!==window._pp5StudentNavigationToken)return;const r=document.getElementById("stu-content")||document.getElementById("main-content");r&&(r.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${e}</div>`)}function V(e,s="info"){const r={success:"bg-emerald-500",error:"bg-red-500",warning:"bg-amber-500",info:"bg-indigo-500"},a=document.createElement("div");a.className=`fixed top-4 left-1/2 -translate-x-1/2 z-[999] px-4 py-2.5 rounded-xl text-white text-sm
                 font-medium shadow-lg ${r[s]??r.info} transition-all`,a.textContent=e,document.body.appendChild(a),setTimeout(()=>a.remove(),2800)}const ga={present:"ม",absent:"ข",late:"ส",sick:"ป",excused:"ก"},fa={present:"bg-emerald-50 text-emerald-700",absent:"bg-red-50 text-red-600",late:"bg-amber-50 text-amber-700",sick:"bg-blue-50 text-blue-600",excused:"bg-purple-50 text-purple-600"},Ye={pending:{label:"รอดำเนินการ",cls:"bg-amber-50 text-amber-700 border-amber-200"},approved:{label:"อนุมัติแล้ว",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},rejected:{label:"ปฏิเสธ",cls:"bg-red-50 text-red-600 border-red-200"}},ot=["อา","จ","อ","พ","พฤ","ศ","ส"],Xe={pray:{label:"/",score:2,cls:"bg-emerald-50 text-emerald-700 border-emerald-100",title:"ละหมาด"},absent:{label:"X",score:0,cls:"bg-red-50 text-red-600 border-red-100",title:"ขาดละหมาด"},usor:{label:"U",score:2,cls:"bg-purple-50 text-purple-600 border-purple-100",title:"อูโซร"},followed:{label:"-",score:1,cls:"bg-blue-50 text-blue-600 border-blue-100",title:"ติดตามแล้ว"},avoid:{label:"N",score:-1,cls:"bg-orange-50 text-orange-600 border-orange-100",title:"หลีกเลี่ยง"}},ut=[{id:"musolla_male",label:"มูซอลลาชาย",detail:"ม.1 - ม.5 ชาย",icon:"🕌",genders:["ชาย"]},{id:"masjid_kuwait",label:"มัสยิดคูเวต",detail:"ม.6, ปวช. ชาย",icon:"🕌",genders:["ชาย"]},{id:"musolla_female_1",label:"มูซอลลาหญิง 1",detail:"โรงอาหาร",icon:"🕌",genders:["หญิง"]},{id:"musolla_female_2",label:"มูซอลลาหญิง 2",detail:"อาคาร 5",icon:"🕌",genders:["หญิง"]}];function ya(e){if(e!=null&&e.teacher_code)return ut;const s=String((e==null?void 0:e.gender)||"").trim(),r=ut.filter(a=>a.genders.includes(s));return r.length?r:ut}function ha(e){const s=String((e==null?void 0:e.main_room)||"").replace(/\s+/g,"").trim();if(!s)return{grade:null,isVoc:!1};const r=s.match(/^ม\.?([1-6])/);return{grade:r?parseInt(r[1],10):null,isVoc:s.startsWith("ปวช")}}function va(e,s){if(String((e==null?void 0:e.gender)||"").trim()!=="ชาย")return"";const{grade:r,isVoc:a}=ha(e),i=s==="musolla_male",u=s==="masjid_kuwait";return!i&&!u?"":u&&!(r===6||a)?"นักเรียนชาย ม.1 - ม.5 ต้องสแกนที่มูซอลลาชาย ไม่สามารถบันทึกที่มัสยิดคูเวตได้":i&&!(r>=1&&r<=5)?"นักเรียนชาย ม.6 และ ปวช. ต้องสแกนที่มัสยิดคูเวต ไม่สามารถบันทึกที่มูซอลลาชายได้":""}function Ct(e){const r=(/^#[0-9a-f]{6}$/i.test(String(e??""))?e:"#059669").slice(1);return{r:parseInt(r.slice(0,2),16),g:parseInt(r.slice(2,4),16),b:parseInt(r.slice(4,6),16)}}function wa({r:e,g:s,b:r}){return"#"+[e,s,r].map(a=>Math.max(0,Math.min(255,Math.round(a))).toString(16).padStart(2,"0")).join("")}function st(e,s,r){const a=Ct(e),i=Ct(s);return wa({r:a.r+(i.r-a.r)*r,g:a.g+(i.g-a.g)*r,b:a.b+(i.b-a.b)*r})}function We(e){if(!e)return"—";const s=new Date(e);return`${s.getDate()}/${s.getMonth()+1}/${s.getFullYear()+543}`}function pt(e){if(!e)return"";const s=new Date(e),r=new Date;s.setHours(0,0,0,0),r.setHours(0,0,0,0);const a=Math.round((s-r)/864e5);return a>1?`อีก ${a} วัน`:a===1?"พรุ่งนี้":a===0?"วันนี้":a===-1?"เมื่อวาน":`ผ่านมาแล้ว ${Math.abs(a)} วัน`}function _a(e){var i,u,x;const s=((i=e.master_subjects)==null?void 0:i.subject_group)??"",r=e.skill_group??"";return(((x=(u=e.master_subjects)==null?void 0:u.teachers)==null?void 0:x.category)??"")==="ศาสนา"||s==="AGM"||s==="AGMVOC"?{bg:"bg-amber-50",border:"border-amber-200",text:"text-amber-800",tag:"bg-amber-100 text-amber-700",accent:"border-l-amber-400"}:s==="ACDMVOC"||r==="สามัญปวช"?{bg:"bg-purple-50",border:"border-purple-200",text:"text-purple-800",tag:"bg-purple-100 text-purple-700",accent:"border-l-purple-400"}:r==="ภาษา"?{bg:"bg-blue-50",border:"border-blue-200",text:"text-blue-800",tag:"bg-blue-100 text-blue-700",accent:"border-l-blue-400"}:Yt(r)?{bg:"bg-emerald-50",border:"border-emerald-200",text:"text-emerald-800",tag:"bg-emerald-100 text-emerald-700",accent:"border-l-emerald-400"}:r==="วิชาการ"?{bg:"bg-orange-50",border:"border-orange-200",text:"text-orange-800",tag:"bg-orange-100 text-orange-700",accent:"border-l-orange-400"}:{bg:"bg-gray-50",border:"border-gray-200",text:"text-gray-800",tag:"bg-gray-100 text-gray-600",accent:"border-l-gray-300"}}function $a(e,s={}){var _,O,X;const r=((_=e.master_subjects)==null?void 0:_.subject_group)??"",a=e.skill_group??"",i=((X=(O=e.master_subjects)==null?void 0:O.teachers)==null?void 0:X.category)??"",u=i==="ศาสนา"||r==="AGM"||r==="AGMVOC"?s.teacherReligionColor||"#b45309":r==="ACDMVOC"||a==="สามัญปวช"?s.teacherVocColor||"#7c3aed":a==="ภาษา"?s.teacherLanguageColor||"#2563eb":Yt(a)?s.teacherLifeColor||"#059669":a==="วิชาการ"?s.teacherAcademicColor||"#ea580c":s.teacherDefaultColor||"#059669",x=i==="ศาสนา"||r==="AGM"||r==="AGMVOC"?r==="AGMVOC"?"กลุ่มวิชาศาสนา ปวช":"กลุ่มวิชาศาสนา":r==="ACDMVOC"||a==="สามัญปวช"?"กลุ่มสามัญ ปวช":a?`กลุ่มทักษะ: ${a}`:"กลุ่มวิชาสามัญ",b=x.replace("กลุ่มทักษะ: ","");return{color:u,label:x,short:b,bg:st(u,"#ffffff",.9),badgeBg:st(u,"#ffffff",.86),border:st(u,"#ffffff",.35),text:st(u,"#000000",.35)}}function xt(e=0){const s=new Date,r=s.getDay(),a=new Date(s);a.setDate(s.getDate()-(r===0?6:r-1)),a.setDate(a.getDate()+e*7);const i=new Date(a);i.setDate(a.getDate()-1);const u={};u[0]=i;for(let x=1;x<=7;x++){const b=new Date(a);b.setDate(a.getDate()+x-1),u[x]=b}return u}function at(e){return`${e.getDate()}/${e.getMonth()+1}/${e.getFullYear()+543}`}const ft="12:20",Tt="12:50",Sa="13:05",ka=60;function Ge(e,s){const a=String(e||s||"").trim().match(/^(\d{1,2}):(\d{2})$/);if(!a)return Ge(s,ft);const i=Math.max(0,Math.min(23,parseInt(a[1],10))),u=Math.max(0,Math.min(59,parseInt(a[2],10)));return i*60+u}function rt(e){const s=(e%1440+1440)%1440;return`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`}function Ve(e){return String(e||"").split(/[\s,]+/).map(s=>s.trim()).filter(Boolean)}function Bt(e,s=!1){return e==null||e===""?s:["1","true","yes","on"].includes(String(e).trim().toLowerCase())}function Ea(e,s={}){return String(e||"").trim()==="หญิง"?Bt(s.prayerSameRoomGuardFemaleEnabled,!1):Bt(s.prayerSameRoomGuardMaleEnabled,!0)}function Mt(e){return String(e||"").replace(/\s+/g,"").trim()}function as(e,s={}){return e!=null&&e.student_code?Ve(s.prayerExtendedScannerStudents).includes(String(e.student_code).trim()):!1}function rs(e,s={}){if(!(e!=null&&e.student_code)||!e.can_scan_prayer)return!1;const r=String(e.student_code).trim(),a=Ve(s.prayerScannerSun),i=Ve(s.prayerScannerMon),u=Ve(s.prayerScannerTue),x=Ve(s.prayerScannerWed),b=Ve(s.prayerScannerThu);if(!(a.includes(r)||i.includes(r)||u.includes(r)||x.includes(r)||b.includes(r)))return!0;const O=new Date().getDay();return!!(O===0&&a.includes(r)||O===1&&i.includes(r)||O===2&&u.includes(r)||O===3&&x.includes(r)||O===4&&b.includes(r))}function wt(e={},s=!1){const a=["Sun","Mon","Tue","Wed","Thu"][new Date().getDay()],i=a?e[`prayerScan${a}StartTime`]:null,u=a?e[`prayerScan${a}EndTime`]:null;if(i&&u){const X=Ge(i,ft),z=Ge(u,Tt);return{start:X,end:z,startLabel:rt(X),endLabel:rt(z)}}const x=Ge(e.prayerScanStartTime,ft),b=Ge(e.prayerScanEndTime,Tt),_=Ge(e.prayerScanExtendedEndTime,Sa),O=s?_:b;return{start:x,end:O,startLabel:rt(x),endLabel:rt(O)}}function Je(e={},s=!1){const r=new Date,a=r.getHours(),i=r.getMinutes(),u=a*60+i,{start:x,end:b}=wt(e,s);return b<x?u>=x||u<=b:u>=x&&u<=b}function La(e={},s=!1){const r=new Date,a=r.getHours()*3600+r.getMinutes()*60+r.getSeconds(),{start:i,end:u}=wt(e,s),x=i*60;let b=u*60,_=a;return u<i&&_<x&&(_+=86400),u<i&&(b+=86400),Math.max(0,b-_)}function ja(e){const s=Math.floor(e/60),r=e%60;return`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function Re(e){var x,b;let s=e.getFullYear();const r=((x=window._pp5SystemCfg)==null?void 0:x.academicYear)||((b=window._pp5SystemCfg)==null?void 0:b.academic_year)||2569,a=parseInt(r)-543;(s>2030||s<2024)&&(s=a);const i=String(e.getMonth()+1).padStart(2,"0"),u=String(e.getDate()).padStart(2,"0");return`${s}-${i}-${u}`}function ns(e,s=[]){const r=s.map(x=>x.check_date).filter(Boolean).sort()[0],a=e||r||new Date().toISOString().slice(0,10),i=new Date(a);i.setHours(0,0,0,0);const u=i.getDay();return u&&i.setDate(i.getDate()-u),Array.from({length:20},(x,b)=>{const _=Array.from({length:5},(O,X)=>{const z=new Date(i);return z.setDate(i.getDate()+b*7+X),{date:z,ds:Re(z),day:ot[X]}});return{n:b+1,days:_}})}function Nt(e,s){const r=Object.fromEntries((s??[]).map(a=>[a.column_id,a.score]));return(e??[]).map(a=>({...a,score:r[a.id]??null}))}async function ur(e,s){var ce,te,we,se,fe,ye;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`,s);const[r,a,i,u,x,b,_,O,X,z]=await Promise.all([lt(e.id).catch(()=>[]),vt(e.id).catch(()=>[]),Qt(e.id).catch(()=>({linked:[],unlinked:[]})),As(e.id).catch(()=>[]),Ps(e.id).catch(g=>(console.error("[student GPA] โหลดเกรดเฉลี่ยไม่สำเร็จ",g),{samai:[],sasana:[],error:$e(g)})),Qe().catch(()=>({})),Rt(e.main_room).catch(()=>null),Ft(e.id).catch(()=>[]),(ce=window._pp5StudentAcademicTerms)!=null&&ce.length?Promise.resolve(window._pp5StudentAcademicTerms):Pt().catch(()=>[]),Ne.rpc("asr_prayer_my_access").then(({data:g,error:q})=>q?null:g).catch(()=>null)]);window._pp5AsrPrayerAccess=z;const U=da(X,b),n=qt({academic_year:Number(b.academicYear??b.academic_year??2568),semester:Number(b.semester??1)});let p=n;try{const g=localStorage.getItem(`pp5_student_score_term_${e==null?void 0:e.id}`);U.some(q=>qt(q)===g)&&(p=g)}catch{}const k=O.filter(Ke).sort((g,q)=>(g.due_at?new Date(g.due_at).getTime():1/0)-(q.due_at?new Date(q.due_at).getTime():1/0)),B=a.filter(g=>g.status==="pending"),f=a.slice(0,3),D=as(e,b),I=await Promise.all(r.map(g=>Jt(g.id,e.id).catch(()=>[]))),L=r.flatMap((g,q)=>(I[q]??[]).map(T=>({...T,_class:g}))),Y=await Kt(L.map(g=>g.id),e.id).catch(()=>new Set),le=L.filter(g=>{const q=g.attempts.some(pe=>pe.status==="in_progress"),T=g.status==="closed"&&g.makeupAccess&&Date.now()>=new Date(g.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(g.makeupAccess.closes_at).getTime();if(g.status!=="started"&&!(g.status==="closed"&&(T||q))||Y.has(g.id))return!1;const F=g.attempts.filter(pe=>pe.status==="submitted"||pe.status==="terminated_violation").length;return!(g.attempts.length&&g.attempts[g.attempts.length-1].status==="terminated_violation")&&F<g.max_attempts}),me=_&&Number(_.head_student_id)===Number(e.id),ue=_&&Number(_.vice_head_student_id)===Number(e.id),Se=(b.council_test_student_codes||"").split(/[\s,]+/).map(g=>g.trim()).filter(Boolean),ke=b.council_visible_to_all!=="false"||Se.includes(e.student_code);let Le=!1;try{const{data:g,error:q}=await Ne.rpc("get_terangganu_access");q||(Le=(g==null?void 0:g.visible)===!0&&(g==null?void 0:g.student_allowed)===!0)}catch{Le=!1}let je=0,Te={};try{const[g,q]=await Promise.all([aa(),Promise.resolve(Ne.from("regrade_subjects").select("id",{count:"exact",head:!0}).eq("student_id",e.id).eq("status","กำลังดำเนินการปรับแก้")).catch(()=>({count:0}))]);Te=g||{},je=Number(q==null?void 0:q.count)||0}catch{je=0}const Be=ra(Te,"student",{badge:je});let ve=!0;try{const{data:g}=await Ne.from("settings").select("value").eq("key","sports_visibility").maybeSingle();g!=null&&g.value&&(ve=g.value.enabled!==!1&&g.value.student_menu!==!1)}catch{ve=!0}let d=!1;try{const{data:g}=await Ne.from("azfutsal_players").select("id").eq("student_id",e.id).maybeSingle();d=!!g}catch{d=!1}let h=!1;try{const{data:g}=await Ne.from("attendance_delegates").select("id, classes!inner(attendance_delegate_enabled)").eq("student_id",e.id).eq("classes.attendance_delegate_enabled",!0).limit(1);h=!!(g!=null&&g.length)}catch{h=!1}const m=`<section class="mb-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-4 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h2 class="text-sm font-bold text-indigo-900">🗓️ ภาคเรียนที่กำลังดู</h2>
        <p class="mt-1 text-xs text-indigo-700">ข้อมูลการเรียน งาน และกิจกรรมในหน้าภาพรวมเป็นภาคเรียนปัจจุบัน หากเลือกย้อนหลัง ระบบจะเปิดหน้าคะแนนของเทอมนั้น</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
        <span>เลือกภาคเรียน</span>
        <select id="student-overview-term-switcher" aria-label="เลือกภาคเรียนจากหน้าภาพรวม"
          class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-200">
          ${ia(U,p,n)}
        </select>
      </label>
    </div>
  </section>`;ge(`
    ${m}
    <!-- Profile card -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6 mb-4 flex items-center gap-4 sm:gap-6">
      <div class="w-14 h-20 rounded-t-2xl rounded-b-lg overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-2xl font-bold shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover object-top"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <p class="font-bold text-gray-800 text-base truncate">${e.full_name}</p>
          ${me?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
              👑 หัวหน้าห้อง
            </span>
          `:""}
          ${ue?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
              🥈 รองหัวหน้าห้อง
            </span>
          `:""}
        </div>
        <p class="text-xs text-gray-400 mt-0.5 truncate">รหัส ${e.student_code} · ${Ae(e.main_room??"—")}</p>
      </div>
    </div>

    ${Be?`<div class="mb-4">${Be}</div>`:""}

    <!-- ระบบอื่น ๆ — กริดไอคอนแอปเลื่อนแนวนอนได้ถ้ามีมากกว่าที่จอแสดงพอดี (sportsVisible/councilVisible/
         terangganuVisible/can_scan_prayer ล้วนเปิด-ปิดแยกอิสระ รวมกันอาจเกิน 4 ช่องได้)
         — เกียรติบัตรแสดงเสมอ ส่วนที่เหลือ conditional เหมือนเดิมทุกประการ แค่เปลี่ยนรูปแบบจากแบนเนอร์
         เต็มแถว/แถบเมนูล่างถาวร (กีฬาสี) มาเป็นไอคอน -->
    <div class="mb-4">
      <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2 px-0.5">ระบบอื่น ๆ</p>
      ${[ve,d,ke,Le,e.can_scan_prayer,h,z==null?void 0:z.can_manage,z==null?void 0:z.can_view_all,((z==null?void 0:z.assignments)??[]).length>0].filter(Boolean).length+1>5?'<p class="text-[10px] text-gray-400 mb-1.5 px-0.5">👉 เลื่อนซ้าย-ขวาเพื่อดูระบบทั้งหมด</p>':""}
      <div class="flex gap-3 overflow-x-auto pb-1">
        ${ze({id:"btn-stu-my-certificates",emoji:"🎖️",label:"เกียรติบัตร<br>ของฉัน",from:"#FCE7A8",to:"#E3B657"},b.iconTileStyle)}
        ${ve?ze({emoji:"🏆",label:"กีฬาสี",from:"#FDD9B5",to:"#E8865C",onclick:"window._stuNav('sports')"},b.iconTileStyle):""}
        ${d?ze({emoji:"⚽",label:"ฟุตซอล",from:"#C6E6FA",to:"#4F9BD6",onclick:"window._stuNav('futsal')"},b.iconTileStyle):""}
        ${ke?ze({emoji:"🏛️",label:"สภา<br>นักเรียน",from:"#E2D3F5",to:"#9663D1",onclick:"window.location.href='council.html'"},b.iconTileStyle):""}
        ${Le?ze({emoji:"⚜️",label:"ค่าย<br>TERANGGANU",from:"#B7ECDB",to:"#3F9C7E",onclick:"window.location.href='terangganu.html'"},b.iconTileStyle):""}
        ${e.can_scan_prayer?ze({emoji:"🗂️",label:"ประวัติ<br>การสแกน",from:"#B7ECDB",to:"#5FBFA3",onclick:"window._stuNav('prayer_scan_history')"},b.iconTileStyle):""}
        ${z!=null&&z.can_manage||z!=null&&z.can_view_all||((z==null?void 0:z.assignments)??[]).length>0?ze({emoji:"🕌",label:"ละหมาด<br>อัซรี",from:"#CDEEDB",to:"#48A77E",onclick:"window._stuNav('asr_prayer')"},b.iconTileStyle):""}
        ${h?ze({id:"student-attendance-delegate-tile",emoji:"✅",label:"เช็คชื่อ<br>แทนครู",from:"#CDEBD6",to:"#4CA778",onclick:"window._stuNav('attendance_delegate')"},b.iconTileStyle):""}
      </div>
    </div>

    <!-- Scanner Access Banner — เร่งด่วน/ตามช่วงเวลาจริง จึงยังคงเป็นแบนเนอร์เด่นเหมือนเดิม ไม่ยุบเป็นไอคอน -->
    ${rs(e,b)&&Je(b,D)?`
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
    ${le.map(g=>{var T,F;const q=g.attempts.some(Z=>Z.status==="in_progress");return`
      <div class="relative overflow-hidden rounded-2xl border shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4"
        style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-color:rgba(99,102,241,.3)">
        <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">📝</div>
        <div class="min-w-0 z-10">
          <h4 class="font-bold text-sm sm:text-base">📝 ${q?"กำลังทำแบบทดสอบอยู่":"มีแบบทดสอบเปิดสอบอยู่ตอนนี้"}</h4>
          <p class="text-xs text-indigo-100 mt-1 truncate">${J(g.title)} · ${J(((F=(T=g._class)==null?void 0:T.master_subjects)==null?void 0:F.subject_name)??"")}</p>
        </div>
        <button onclick="window._stuStartQuiz('${g.id}')" class="relative z-10 px-4 py-2 bg-white text-indigo-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-indigo-50 active:scale-95 transition-all shadow flex-shrink-0">
          ${q?"ทำต่อ →":"เข้าสอบ →"}
        </button>
      </div>`}).join("")}

    <!-- Stats row — คลิกได้แล้ว ลิงก์ไปหน้าที่เกี่ยวข้องโดยตรง -->
    <div class="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
      <button type="button" onclick="window._stuNav('subjects')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-emerald-600">${r.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">รายวิชา</p>
      </button>
      <button type="button" onclick="window._stuNav('requests')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-amber-600">${B.length}</p>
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
        <p class="text-[10px] text-emerald-200 mt-0.5 relative">${r.length} วิชา</p>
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
      ${(()=>{const g=`stu_ann_seen_${e.id}`,q=new Set(JSON.parse(localStorage.getItem(g)??"[]")),T=u.filter(F=>!q.has(F.id)).length;return`<button id="btn-stu-anns"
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
    ${(()=>{const g=k.length>0,q=k[0],T=q!=null&&q.due_at?new Date(q.due_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):null;return`<button onclick="window._stuNav('assignments')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150 w-full mb-4 flex items-center gap-3"
        style="background:linear-gradient(135deg,${g?"#dc2626,#b91c1c":"#059669,#047857"})">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-2xl relative flex-shrink-0">📝</p>
        <div class="relative min-w-0 flex-1">
          <p class="font-bold text-sm text-white">ภาระงานของฉัน</p>
          <p class="text-[11px] ${g?"text-red-200":"text-emerald-200"} mt-0.5 truncate">${g?`ค้างอยู่ ${k.length} ชิ้น · ใกล้สุด: ${J(q.title)}${T?` (${T})`:""}`:"ไม่มีงานค้าง 🎉"}</p>
        </div>
        <p class="relative text-white text-lg flex-shrink-0">→</p>
      </button>`})()}

    <!-- รูทีนของวัน -->
    ${(()=>{const q=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"][new Date().getDay()],T=new Date,F=T.getHours()*3600+T.getMinutes()*60+T.getSeconds(),Z=re=>{if(!re)return null;const[he,o]=re.split(":").map(Number);return he*3600+o*60},pe=i.linked.map(({cls:re,sched:he,period:o})=>{var j,C;const $=re==null?void 0:re.master_subjects,A=Z(o==null?void 0:o.start_time),v=Z(o==null?void 0:o.end_time),S=A!=null&&v!=null&&F>=A&&F<v,c=v!=null&&F>=v,t=S?"🟢":c?"✅":"⬜",l=o?`${(j=o.start_time)==null?void 0:j.slice(0,5)}–${(C=o.end_time)==null?void 0:C.slice(0,5)}`:`คาบ ${he.period_no}`;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">${t}</span>
          <div class="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 text-xs font-bold text-emerald-700">${he.period_no}</div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${($==null?void 0:$.subject_name)??he.subject_name??"—"}</p>
            <p class="text-[11px] text-gray-400">${l} · ${(re==null?void 0:re.class_name)??""}</p>
          </div>
          ${S?'<span id="stu-period-countdown" class="text-xs font-bold text-emerald-600 tabular-nums flex-shrink-0">—</span>':""}
        </div>`}).join(""),oe=u.filter(re=>re.ann_type==="deadline"&&re.deadline_at&&new Date(re.deadline_at)>T).sort((re,he)=>new Date(re.deadline_at)-new Date(he.deadline_at)).slice(0,5),qe=re=>{const he=new Date(re)-T,o=Math.floor(he/6e4);if(o<60)return`<span class="text-red-600 font-bold text-[10px]">🔴 อีก ${o} น.</span>`;const $=Math.floor(o/60);return $<24?`<span class="text-orange-500 font-semibold text-[10px]">🟠 อีก ${$} ชม. ${o%60} น.</span>`:`<span class="text-amber-600 text-[10px]">📅 อีก ${Math.floor($/24)} วัน</span>`},Ce=oe.map(re=>{var o,$;const he=(o=re.cls)==null?void 0:o.master_subjects;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">⏰</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${re.title??""}</p>
            <p class="text-[10px] text-gray-400 truncate">${(he==null?void 0:he.subject_name)??""} · ${(($=re.cls)==null?void 0:$.class_name)??""}</p>
          </div>
          <div class="flex-shrink-0">${qe(re.deadline_at)}</div>
        </div>`}).join("");return`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md mb-4 overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0 flex-wrap">
            <span class="text-sm font-bold text-gray-700 whitespace-nowrap">📅 ${q}</span>
            <span class="text-xs font-medium text-gray-500 whitespace-nowrap bg-gray-100 px-2 py-0.5 rounded-full">${T.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"})}</span>
            <span id="stu-live-clock"
              class="text-sm font-mono font-bold tabular-nums whitespace-nowrap px-2 py-0.5 rounded-lg"
              style="background:var(--theme-primary-soft,#d1fae5);color:var(--theme-primary,#059669)"></span>
          </div>
          <button id="btn-stu-timetable" class="text-[10px] text-teal-600 font-semibold hover:text-teal-800 transition flex items-center gap-0.5 flex-shrink-0">📋 ตารางเรียน →</button>
        </div>
        ${pe?`
        <div class="px-3 py-1.5 bg-emerald-50 border-b border-emerald-100">
          <p class="text-[10px] font-semibold text-emerald-600 uppercase tracking-wide">🕐 คาบเรียน</p>
        </div>
        <div class="px-4">${pe}</div>`:'<div class="px-4"><p class="text-xs text-gray-400 text-center py-4">ไม่มีคาบเรียนวันนี้</p></div>'}
        ${Ce?`
        <div class="px-3 py-1.5 bg-amber-50 border-t border-amber-100 border-b border-amber-100">
          <p class="text-[10px] font-semibold text-amber-600 uppercase tracking-wide">⏰ กำหนดการ</p>
        </div>
        <div class="px-4">${Ce}</div>`:""}
      </div>`})()}


    <!-- Recent requests -->
    ${f.length>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📋 คำร้องล่าสุด</h3>
        <button onclick="window._stuNav('requests')" class="text-xs text-emerald-600 font-medium">ดูทั้งหมด →</button>
      </div>
      <div class="divide-y divide-gray-50">
        ${f.map(g=>{var F;const q=Ye[g.status]??Ye.pending,T=g.classes;return`<div class="px-4 py-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-semibold text-gray-800 truncate">${((F=T==null?void 0:T.master_subjects)==null?void 0:F.subject_name)??"—"}</p>
                <p class="text-[11px] text-gray-400 mt-0.5">${g.request_type} · ${We(g.requested_date)}</p>
              </div>
              <span class="flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${q.cls}">${q.label}</span>
            </div>
          </div>`}).join("")}
      </div>
    </div>`:`
    <div class="text-center py-8 text-gray-300">
      <p class="text-3xl mb-2">📭</p>
      <p class="text-sm">ยังไม่มีคำร้อง</p>
    </div>`}
  `,s),na();const E=document.getElementById("stu-live-clock");if(E){const g=()=>{const T=new Date;E.textContent=`${String(T.getHours()).padStart(2,"0")}:${String(T.getMinutes()).padStart(2,"0")}:${String(T.getSeconds()).padStart(2,"0")}`};g();const q=setInterval(()=>{if(!document.getElementById("stu-live-clock")){clearInterval(q);return}g()},1e3)}const P=(g,q)=>{const T=document.createElement("div");return T.className="stu-fullpop fixed inset-0 z-[400] bg-white flex flex-col",T.innerHTML=`
    <div class="flex items-center gap-3 px-4 py-4 border-b border-gray-100 flex-shrink-0">
      <button id="stu-popup-back" class="text-emerald-600 font-medium text-sm">← กลับ</button>
      <h3 class="font-bold text-gray-800 flex-1">${g}</h3>
    </div>
    <div class="flex-1 overflow-y-auto px-4 py-4">${q}</div>`,document.body.appendChild(T),T.querySelector("#stu-popup-back").addEventListener("click",()=>T.remove()),T},M=i.linked.find(({period:g})=>{if(!(g!=null&&g.start_time)||!(g!=null&&g.end_time))return!1;const q=new Date,T=q.getHours()*3600+q.getMinutes()*60+q.getSeconds(),[F,Z]=g.start_time.split(":").map(Number),[pe,oe]=g.end_time.split(":").map(Number);return T>=F*3600+Z*60&&T<pe*3600+oe*60});if(M){const g=(()=>{const[T,F]=M.period.end_time.split(":").map(Number);return T*3600+F*60})(),q=setInterval(()=>{const T=document.getElementById("stu-period-countdown");if(!T){clearInterval(q);return}const F=new Date().getHours()*3600+new Date().getMinutes()*60+new Date().getSeconds(),Z=Math.max(0,g-F);if(Z===0){T.textContent="หมดคาบ",clearInterval(q);return}const pe=Math.floor(Z/3600),oe=Math.floor(Z%3600/60),qe=Z%60;T.textContent=`${String(pe).padStart(2,"0")}:${String(oe).padStart(2,"0")}:${String(qe).padStart(2,"0")}`},1e3)}const w={general:{icon:"📢",label:"ประกาศ",bg:"bg-gray-50",border:"border-gray-200"},deadline:{icon:"⏰",label:"กำหนดส่งงาน/สอบ",bg:"bg-red-50",border:"border-red-200"},learning_doc:{icon:"📄",label:"เอกสารประกอบการเรียน",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{icon:"📝",label:"แบบฝึกเพิ่มเติม",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{icon:"📋",label:"แนวข้อสอบ",bg:"bg-amber-50",border:"border-amber-200"}},K=g=>{if(!g)return"";const q=new Date(g),F=Math.floor((q-new Date)/6e4),Z=q.toLocaleDateString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});if(F<0)return`<span class="text-red-500 text-xs font-bold">⛔ หมดเวลา · ${Z}</span>`;if(F<60)return`<span class="text-red-600 text-xs font-bold">🔴 อีก ${F} น. · ${Z}</span>`;const pe=Math.floor(F/60);return pe<24?`<span class="text-orange-500 text-xs font-semibold">🟠 อีก ${pe} ชม. ${F%60} น. · ${Z}</span>`:`<span class="text-amber-600 text-xs">📅 อีก ${Math.floor(pe/24)} วัน · ${Z}</span>`};(te=document.getElementById("btn-stu-my-certificates"))==null||te.addEventListener("click",()=>ts(e)),(we=document.getElementById("btn-stu-anns"))==null||we.addEventListener("click",()=>{const g=`stu_ann_seen_${e.id}`,q=new Set(JSON.parse(localStorage.getItem(g)??"[]"));u.forEach(Z=>q.add(Z.id)),localStorage.setItem(g,JSON.stringify([...q]));const T=document.querySelector("#btn-stu-anns span.absolute");T&&T.remove();const F=u.length?`<div class="space-y-3">${u.map(Z=>{var qe,Ce,re;const pe=w[Z.ann_type]??w.general,oe=(qe=Z.cls)==null?void 0:qe.master_subjects;return`<div class="rounded-2xl border ${pe.border} ${pe.bg} p-4">
        <div class="flex items-center gap-2 mb-1 flex-wrap">
          ${Z.priority>0?'<span class="text-[10px] font-bold text-amber-600">📌</span>':""}
          <span class="text-[10px] text-gray-500">${pe.icon} ${pe.label}</span>
          <span class="text-[10px] text-gray-400 ml-auto">${(oe==null?void 0:oe.subject_name)??""} · ${((Ce=Z.cls)==null?void 0:Ce.class_name)??""}</span>
        </div>
        <p class="text-sm font-semibold text-gray-800">${Z.title??""}</p>
        ${Z.body?`<p class="text-xs text-gray-500 mt-1">${Z.body}</p>`:""}
        ${Z.ann_type==="deadline"&&Z.deadline_at?`<div class="mt-2">${K(Z.deadline_at)}</div>`:""}
        ${Z.file_url?`<a href="${Z.file_url}" target="_blank" class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">📎 เปิดไฟล์ →</a>`:""}
        ${(re=Z.attachment_urls)!=null&&re.length?`<div class="flex flex-wrap gap-1.5 mt-2">${Z.attachment_urls.map(he=>`<a href="${J(he.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100">📎 ${J(he.name)}</a>`).join("")}</div>`:""}
      </div>`}).join("")}</div>`:'<p class="text-center text-gray-400 py-16 text-sm">ยังไม่มีประกาศ</p>';P("📢 ประกาศของฉัน",F)}),(se=document.getElementById("btn-stu-gpa"))==null||se.addEventListener("click",()=>{const g=S=>{const c=S.filter(j=>j.grade!=null);if(!c.length)return null;const t=c.reduce((j,C)=>j+(C.credit||1),0),l=c.reduce((j,C)=>j+C.grade*(C.credit||1),0);return t>0?(l/t).toFixed(2):null},q=S=>S==null?"text-gray-400":S>=3.5?"text-emerald-600":S>=3?"text-blue-500":S>=2?"text-amber-600":"text-red-500",T=S=>S>=3.5?"ดีเยี่ยม":S>=3?"ดี":S>=2?"พอใช้":S>=1?"ผ่าน":"ไม่ผ่าน",F=S=>S.loadError?'<span class="text-[10px] font-semibold text-red-500 whitespace-nowrap">⚠️ โหลดข้อมูลไม่ครบ</span>':S.grade==null&&S.totalCols>0?`<span class="text-[10px] font-semibold text-amber-500 whitespace-nowrap" title="ครูให้คะแนนแล้ว ${S.scoredCount}/${S.totalCols} ช่อง — วิชานี้ยังไม่ถูกนับเข้าเกรดเฉลี่ยจนกว่าจะครบ">⏳ ${S.scoredCount}/${S.totalCols} · ยังไม่นับเข้า GPA</span>`:null,Z=(S,c,t)=>{const j=S.filter(H=>H.grade!=null).reduce((H,N)=>H+(N.credit||1),0),C=parseFloat(c);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${t}" class="text-5xl font-extrabold ${c?q(C):"text-gray-300"} hover:opacity-70 transition">${c??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${c?q(C):"text-gray-400"}">${c?T(C):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${S.length?`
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
            ${S.map((H,N)=>`
            <tr class="border-b border-gray-50 hover:bg-gray-50 transition">
              <td class="px-4 py-2.5 text-gray-400">${N+1}</td>
              <td class="px-2 py-2.5 min-w-0">
                <p class="text-gray-400 font-mono text-[10px]">${H.subjectCode??""}</p>
                <p class="font-semibold text-gray-800 leading-tight">${H.subjectName}</p>
              </td>
              <td class="px-2 py-2.5 text-center text-gray-600">${H.credit}</td>
              <td class="px-2 py-2.5 text-center font-medium text-gray-700">${H.score!=null?H.score:F(H)??"—"}</td>
              <td class="px-2 py-2.5 text-center font-bold ${q(H.grade)}">${H.grade!=null?H.grade.toFixed(1):F(H)?"":"—"}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">${H.hasRetake?"✓":""}</td>
              <td class="px-2 py-2.5 text-center">
                <button class="gpa-pp5-btn px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold hover:bg-emerald-600 transition"
                  data-class-id="${H.classId}">→</button>
              </td>
            </tr>`).join("")}
            <!-- แถวรวม -->
            <tr class="border-t border-gray-200 bg-gray-50 font-semibold">
              <td colspan="2" class="px-4 py-2 text-xs text-gray-600 text-right">รวม</td>
              <td class="px-2 py-2 text-center text-gray-700">${j}</td>
              <td class="px-2 py-2 text-center text-gray-400">—</td>
              <td colspan="3"></td>
            </tr>
            <!-- แถว GPA -->
            <tr class="border-t-2 border-gray-300 bg-purple-50">
              <td colspan="2" class="px-4 py-2.5 text-xs font-bold text-gray-700 text-right">ผลการเรียนเฉลี่ยรายภาคเรียน</td>
              <td class="px-2 py-2.5 text-center text-xs text-gray-600">${j}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">—</td>
              <td class="px-2 py-2.5 text-center text-sm font-extrabold ${q(c?C:null)}">${c??"—"}</td>
              <td colspan="2"></td>
            </tr>
          </tbody>
        </table>
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},pe=(S,c,t)=>{const l=parseFloat(c);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${t}" class="text-5xl font-extrabold ${c?q(l):"text-gray-300"} hover:opacity-70 transition">${c??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${c?q(l):"text-gray-400"}">${c?T(l):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${S.length?`
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        ${S.map(j=>`
        <button class="gpa-pp5-btn text-left border border-gray-200 rounded-2xl p-3 hover:shadow-md transition bg-white" data-class-id="${j.classId}">
          <p class="text-[10px] text-gray-400 font-mono truncate">${j.subjectCode??""}</p>
          <p class="font-bold text-xs text-gray-800 leading-tight line-clamp-2 mt-0.5 min-h-[2rem]">${j.subjectName}</p>
          <div class="flex items-center justify-between mt-2 gap-1">
            <span class="text-[10px] text-gray-400 whitespace-nowrap">${j.credit} นก. ${j.hasRetake?"· แก้":""}</span>
            ${F(j)??`<span class="text-lg font-extrabold ${q(j.grade)}">${j.grade!=null?j.grade.toFixed(1):"—"}</span>`}
          </div>
        </button>`).join("")}
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},oe=g(x.samai),qe=g(x.sasana),Ce=S=>{const c=S==="samai"?x.samai:x.sasana,t=S==="samai"?oe:qe;return(localStorage.getItem("studentGpaView")==="card"?"card":"table")==="card"?pe(c,t,S):Z(c,t,S)},he=`
      ${x.error?`
      <div class="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
        <p class="font-bold">⚠️ โหลดข้อมูลเกรดเฉลี่ยได้ไม่ครบ</p>
        <p class="mt-1">${J(x.error)}</p>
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
      <div id="gpa-pop-samai">${Ce("samai")}</div>
      <div id="gpa-pop-sasana" class="hidden">${Ce("sasana")}</div>`,o=P("🎓 เกรดเฉลี่ยของฉัน",he),$=()=>{o.querySelectorAll(".gpa-pp5-btn").forEach(S=>{S.addEventListener("click",()=>{var t;const c=Number(S.dataset.classId);o.remove(),(t=window._stuOpenClass)==null||t.call(window,c)})}),["samai","sasana"].forEach(S=>{const c=o.querySelector(`#gpa-val-btn-${S}`);c&&c.addEventListener("click",()=>{const l=(S==="samai"?x.samai:x.sasana).filter(W=>W.grade!=null),j=l.reduce((W,ee)=>W+(ee.credit||1),0),C=l.reduce((W,ee)=>W+ee.grade*(ee.credit||1),0),H=j>0?(C/j).toFixed(2):"—",N=document.createElement("div");N.className="fixed inset-0 z-[500] flex items-center justify-center bg-black/40 p-6",N.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-xs w-full text-center">
            <p class="font-bold text-gray-800 mb-4">สูตรการคำนวณเกรดเฉลี่ย</p>
            <div class="text-sm text-gray-600 mb-3">
              <p class="font-mono text-base font-semibold text-purple-700">
                Σ(เกรด × หน่วยกิต) ÷ Σหน่วยกิต
              </p>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-sm font-mono">
              <p class="text-gray-700">${C.toFixed(2)} ÷ ${j}</p>
              <p class="text-purple-700 font-bold text-lg mt-1">= ${H}</p>
            </div>
            <p class="text-xs text-gray-400 mt-3">คิดเฉพาะวิชาที่ครูให้คะแนนครบทุกช่องแล้วเท่านั้น (${l.length} วิชา)</p>
            <button id="gpa-tip-close" class="mt-4 w-full py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold">ปิด</button>
          </div>`,document.body.appendChild(N),N.querySelector("#gpa-tip-close").addEventListener("click",()=>N.remove()),N.addEventListener("click",W=>{W.target===N&&N.remove()})})})},A=()=>{const S=localStorage.getItem("studentGpaView")==="card"?"card":"table";o.querySelector("#gpa-view-table").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${S==="table"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`,o.querySelector("#gpa-view-card").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${S==="card"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`};A(),$();const v=S=>{localStorage.setItem("studentGpaView",S==="card"?"card":"table"),o.querySelector("#gpa-pop-samai").innerHTML=Ce("samai"),o.querySelector("#gpa-pop-sasana").innerHTML=Ce("sasana"),A(),$()};o.querySelector("#gpa-view-table").addEventListener("click",()=>v("table")),o.querySelector("#gpa-view-card").addEventListener("click",()=>v("card")),o.querySelectorAll(".gpa-pop-tab").forEach(S=>{S.addEventListener("click",()=>{const c=S.dataset.tab;o.querySelector("#gpa-pop-samai").classList.toggle("hidden",c!=="samai"),o.querySelector("#gpa-pop-sasana").classList.toggle("hidden",c!=="sasana"),o.querySelectorAll(".gpa-pop-tab").forEach(t=>{t.className=`gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold ${t.dataset.tab===c?"bg-purple-600 text-white":"text-gray-500 border border-gray-200"}`})})})}),window._stuOpenClassFromTT=g=>{var q;document.querySelectorAll(".stu-fullpop").forEach(T=>T.remove()),window._stuFromTimetable=!0,(q=window._stuOpenClass)==null||q.call(window,g)},window._stuBackFromSubject=()=>{window._stuFromTimetable?(window._stuFromTimetable=!1,window._stuOpenTimetablePopup?(window._stuNav("overview"),setTimeout(()=>window._stuOpenTimetablePopup(),300)):window._stuNav("overview")):window._stuNav("subjects")};const ae=async()=>{const g=P("📅 ตารางเรียน",`<div class="flex justify-center py-10 text-gray-300">
      <svg class="animate-spin h-6 w-6 text-teal-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg></div>`),{slots:q,periods:T}=await Rs(e.id).catch(()=>({slots:[],periods:[]})),F=g.querySelector(".flex-1.overflow-y-auto");if(!F)return;const Z=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"],pe=["อา","จ","อ","พ","พฤ","ศ","ส"],oe=[0,1,2,3,4,5,6].filter(v=>q.some(S=>S.dow===v)),qe=new Date().getDay();let Ce="day",re=oe.includes(qe)?qe:oe[0]??0;const he={};q.forEach(v=>{he[`${v.dow}-${v.periodNo}`]=v});const o=v=>{var N,W,ee,xe;const S=new Date,c=S.getHours()*3600+S.getMinutes()*60+S.getSeconds(),t={};q.filter(y=>y.dow===v&&y.span>1).forEach(y=>{for(let R=1;R<y.span;R++)t[y.periodNo+R]=y.periodNo});const l=((W=(N=T.find(y=>y.period_no===5))==null?void 0:N.end_time)==null?void 0:W.slice(0,5))??"",j=((xe=(ee=T.find(y=>y.period_no===6))==null?void 0:ee.start_time)==null?void 0:xe.slice(0,5))??"",C=l&&j?`${l}–${j}`:"";let H="";return T.forEach(y=>{var Oe,Ze;y.period_no===6&&T.find(Ue=>Ue.period_no===5)&&(H+=`<tr>
            <td colspan="2" class="bg-emerald-50 text-center py-2.5 border-b border-emerald-100">
              <p class="text-[11px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี</p>
              ${C?`<p class="text-[10px] text-emerald-500 mt-0.5">${C}</p>`:""}
            </td></tr>`);const R=he[`${v}-${y.period_no}`],ne=(R==null?void 0:R.span)??1,be=ne>1?T.find(Ue=>Ue.period_no===y.period_no+ne-1)??y:y,[Ee,Me]=(y.start_time??"0:0").split(":").map(Number),[de,Q]=(be.end_time??"0:0").split(":").map(Number),G=c>=Ee*3600+Me*60&&c<de*3600+Q*60,ie=(Oe=R==null?void 0:R.cls)==null?void 0:Oe.master_subjects,_e=["AGM","AGMVOC"].includes((ie==null?void 0:ie.subject_group)??""),Ie=R?_e?"bg-amber-50":"bg-emerald-50":"",He=R?_e?"text-amber-800":"text-emerald-800":"text-gray-300",De=t[y.period_no]!=null;H+=`<tr>
          <td class="border-b border-gray-100 border-r border-gray-100 text-center py-2 px-1 bg-gray-50 align-middle" style="width:56px">
            <p class="text-xs font-bold ${G?"text-emerald-600":"text-gray-500"}">คาบ ${y.period_no}</p>
            <p class="text-[10px] text-gray-400">${((Ze=y.start_time)==null?void 0:Ze.slice(0,5))??""}</p>
          </td>
          ${De?"":`
          <td class="border-b border-gray-100 p-1.5" style="vertical-align:stretch"
              ${ne>1?`rowspan="${ne}"`:""}
              ${R?`onclick="window._stuOpenClassFromTT(${R.cls.id})"`:""}>
            ${R?`
              <div class="rounded-xl ${Ie} border-l-4 ${_e?"border-amber-400":"border-emerald-400"}
                px-3 py-2 shadow-sm hover:shadow-md transition cursor-pointer
                ${G?"ring-2 ring-emerald-400":""}"
                style="height:100%;min-height:${ne>1?ne*52:48}px;display:flex;flex-direction:column;justify-content:center">
                <p class="text-sm font-semibold ${He} leading-tight">${(ie==null?void 0:ie.subject_name)??"—"}</p>
                <p class="text-[10px] ${He} opacity-60 mt-0.5">${(ie==null?void 0:ie.subject_code)??""}</p>
                ${G?'<p id="tt-day-cd" class="text-[10px] font-bold text-emerald-600 tabular-nums mt-1">—</p>':""}
              </div>`:'<div class="h-10 flex items-center justify-center"><span class="text-xs text-gray-200">—</span></div>'}
          </td>`}
        </tr>`}),`<table class="w-full border-collapse">
        <tbody>${H}</tbody>
      </table>`},$=()=>{const v=`${Math.floor(100/(oe.length+1))}%`,S=`<th style="width:${v}" class="py-2 text-[9px] text-gray-400 font-medium text-center border-r border-gray-100">คาบ</th>`+oe.map(l=>`<th style="width:${v}" class="py-2 text-[9px] font-bold text-center border-r border-gray-100 last:border-0 ${l===qe?"text-teal-600":"text-gray-600"}">${pe[l]}</th>`).join(""),c={};oe.forEach(l=>{c[l]=new Set});let t="";return T.forEach((l,j)=>{var N,W,ee,xe;const C=new Date;C.getHours()*3600+C.getMinutes()*60+C.getSeconds();const H=oe.map(y=>{var He;if(c[y].has(l.period_no))return"";const R=he[`${y}-${l.period_no}`],ne=(R==null?void 0:R.span)??1,be=(He=R==null?void 0:R.cls)==null?void 0:He.master_subjects,Ee=["AGM","AGMVOC"].includes((be==null?void 0:be.subject_group)??""),Me=R?Ee?"bg-amber-50":"bg-emerald-50":"",de=R?Ee?"text-amber-700":"text-emerald-700":"text-gray-200",Q=ne>1?T.find(De=>De.period_no===l.period_no+ne-1)??l:l,[G,ie]=(l.start_time??"0:0").split(":").map(Number),[_e,Ie]=(Q.end_time??"0:0").split(":").map(Number);for(let De=1;De<ne;De++)c[y].add(l.period_no+De);return`<td style="width:${v};padding:2px" ${ne>1?`rowspan="${ne}"`:""}
            class="border-r border-gray-100 last:border-0 border-b border-gray-50 align-middle"
            ${R?`onclick="window._stuOpenClassFromTT(${R.cls.id})"`:""}>
            ${R?`
              <div class="rounded-lg ${Me} border-l-2 ${Ee?"border-amber-400":"border-emerald-400"}
                px-1 py-1 shadow-sm hover:shadow transition cursor-pointer text-center"
                style="min-height:${ne>1?ne*36:32}px;display:flex;flex-direction:column;justify-content:center">
                <p class="${de} text-[8px] font-semibold leading-tight line-clamp-3">${(be==null?void 0:be.subject_name)??""}</p>
              </div>`:'<div style="height:32px"></div>'}
          </td>`}).join("");if(t+=`<tr>
          <td style="width:${v}" class="border-r border-gray-100 border-b border-gray-50 text-center py-1 bg-gray-50">
            <p class="text-[9px] font-bold text-gray-500">${l.period_no}</p>
            <p class="text-[8px] text-gray-300">${((N=l.start_time)==null?void 0:N.slice(0,5))??""}</p>
          </td>${H}</tr>`,l.period_no===5&&T.find(y=>y.period_no===6)){const y=((W=l.end_time)==null?void 0:W.slice(0,5))??"",R=((xe=(ee=T.find(ne=>ne.period_no===6))==null?void 0:ee.start_time)==null?void 0:xe.slice(0,5))??"";t+=`<tr><td colspan="${oe.length+1}" class="bg-emerald-50 text-center py-1.5 border-b border-emerald-100">
            <p class="text-[9px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี${y&&R?` ${y}–${R}`:""}</p>
          </td></tr>`}}),`<div class="overflow-x-auto -mx-4">
        <table class="w-full border-collapse" style="min-width:100%">
          <thead><tr class="border-b-2 border-gray-200">${S}</tr></thead>
          <tbody>${t}</tbody>
        </table>
      </div>`},A=()=>{var S,c,t,l;const v=Ce==="week";if(F.innerHTML=`
      <!-- mode toggle -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex gap-1 bg-gray-100 rounded-xl p-1">
          <button id="tt-btn-day" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${v?"text-gray-500":"bg-white shadow text-teal-600"}">รายวัน</button>
          <button id="tt-btn-week" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${v?"bg-white shadow text-teal-600":"text-gray-500"}">ทั้งสัปดาห์</button>
        </div>
        ${v?"":`
        <div class="flex items-center gap-2">
          <button id="tt-prev" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">◀</button>
          <span class="text-sm font-semibold text-gray-700">${Z[re]}</span>
          <button id="tt-next" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">▶</button>
        </div>`}
      </div>
      ${v?$():o(re)}
      ${q.length?"":'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลตารางสอน — ครูต้องเชื่อมตารางสอนก่อน</p>'}`,(S=F.querySelector("#tt-btn-day"))==null||S.addEventListener("click",()=>{Ce="day",A()}),(c=F.querySelector("#tt-btn-week"))==null||c.addEventListener("click",()=>{Ce="week",A()}),(t=F.querySelector("#tt-prev"))==null||t.addEventListener("click",()=>{const j=oe.indexOf(re);re=oe[(j-1+oe.length)%oe.length],A()}),(l=F.querySelector("#tt-next"))==null||l.addEventListener("click",()=>{const j=oe.indexOf(re);re=oe[(j+1)%oe.length],A()}),!v&&F.querySelector("#tt-day-cd")){const C=T.find(H=>{if(!he[`${re}-${H.period_no}`]||!H.end_time)return!1;const W=new Date,ee=W.getHours()*3600+W.getMinutes()*60+W.getSeconds(),[xe,y]=H.end_time.split(":").map(Number),[R,ne]=(H.start_time??"0:0").split(":").map(Number);return ee>=R*3600+ne*60&&ee<xe*3600+y*60});if(C){const[H,N]=C.end_time.split(":").map(Number),W=H*3600+N*60,ee=setInterval(()=>{const xe=F.querySelector("#tt-day-cd");if(!xe){clearInterval(ee);return}const y=new Date,R=Math.max(0,W-y.getHours()*3600-y.getMinutes()*60-y.getSeconds()),ne=Math.floor(R/3600),be=Math.floor(R%3600/60),Ee=R%60;xe.textContent=`${String(ne).padStart(2,"0")}:${String(be).padStart(2,"0")}:${String(Ee).padStart(2,"0")}`,R===0&&clearInterval(ee)},1e3)}}};A()};(fe=document.getElementById("student-overview-term-switcher"))==null||fe.addEventListener("change",g=>{var T,F;const q=g.target.value;try{localStorage.setItem(`pp5_student_score_term_${e==null?void 0:e.id}`,q)}catch{}q===n?(T=window._stuNav)==null||T.call(window,"overview"):(F=window._stuNav)==null||F.call(window,"scores")}),window._stuOpenTimetablePopup=ae,(ye=document.getElementById("btn-stu-timetable"))==null||ye.addEventListener("click",ae),window._stuStartQuiz=async g=>{try{const q=await Xt(g,e.id).catch(()=>null);if(q&&q.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${q.id}`;return}const T=await Zt(g);window.location.href=`quiz-exam.html?attempt=${T.id}`}catch(q){V("เข้าสอบไม่สำเร็จ: "+$e(q),"error")}}}async function Ia(e,s="life",r=null){var M;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[a,i]=await Promise.all([Qe().catch(()=>({})),Pt().catch(()=>[])]);Ks(a);const u=Number(a.academicYear??a.academic_year),x=Number(a.semester),b=Array.isArray(i)&&i.length?i:[{academic_year:u,semester:x,start_date:a.semester_start,end_date:a.semester_end,is_current:!0}],_=w=>`${Number(w.academic_year)}:${Number(w.semester)}`,O=`${u}:${x}`,X=r?`${Number(r.academicYear)}:${Number(r.semester)}`:null,z=localStorage.getItem(`pp5_student_score_term_${e.id}`),U=[X,z,O].find(w=>w&&b.some(K=>_(K)===w))??O,n=b.find(w=>_(w)===U)??b[0],p=Number(n.academic_year),k=Number(n.semester),B={...a,semester_start:n.start_date??a.semester_start,semester_end:n.end_date??a.semester_end},[f,D,I]=await Promise.all([Ts(e.id,p,k).catch(w=>({columns:[],scores:[],error:w})),Bs(e.id,p,k).catch(w=>({columns:[],scores:[],error:w})),Ms(e.id,p,k,B.semester_start,B.semester_end).then(w=>({records:w,error:null})).catch(w=>({records:[],error:w}))]),L=I.records,Y=Nt(f.columns,f.scores),le=Nt(D.columns,D.scores),me=le.reduce((w,K)=>w+(parseFloat(K.score)||0),0),ue=le.reduce((w,K)=>w+(parseFloat(K.max_score)||0),0),Se=ue>0?Math.round(me/ue*1e3)/10:0,ke=me>0?Xs(Se):null,Le=Object.fromEntries((L??[]).map(w=>[w.check_date,w.status])),je=ns(B.semester_start,L??[]),Te=je.flatMap(w=>w.days),Be=Te.reduce((w,K)=>{var ae;return w+(((ae=Xe[Le[K.ds]])==null?void 0:ae.score)??0)},0),ve=Te.length*2,d=ve?Math.max(0,Math.round(Be/ve*100)/10):0,h=(w,K,ae,ce)=>`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-bold text-gray-800 text-sm">${K} ${w}</h3>
        <span class="text-[11px] text-gray-400">${ae.length} หัวข้อ</span>
      </div>
      ${ae.length?`<div class="divide-y divide-gray-50">
        ${ae.map(te=>`
          <div class="px-4 py-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-gray-700 truncate">${te.name}</p>
              <p class="text-[11px] text-gray-400">${te.sheet_col?`คอลัมน์ ${te.sheet_col} · `:""}เต็ม ${te.max_score??"—"}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <p class="text-lg font-bold ${ce}">${te.score??"—"}</p>
              <p class="text-[10px] text-gray-400">/ ${te.max_score??"—"}</p>
            </div>
          </div>`).join("")}
      </div>`:'<div class="py-8 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลคะแนน</div>'}
    </section>`,m=`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${I.error?'<div class="px-4 py-3 bg-amber-50 border-b border-amber-100 text-xs text-amber-800">โหลดคะแนนละหมาดไม่สำเร็จ กรุณากดรีเฟรชหรือลองใหม่อีกครั้ง</div>':""}
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 class="font-bold text-gray-800 text-sm">🕌 คะแนนละหมาด</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">20 สัปดาห์ · สัปดาห์ละ 5 วัน</p>
        </div>
        <div class="text-right">
          <p class="text-lg font-bold text-amber-600">${d}</p>
          <p class="text-[10px] text-gray-400">/ 10</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[520px] text-xs">
          <thead>
            <tr class="bg-gray-50 text-gray-500">
              <th class="px-2 py-2 text-left font-semibold">สัปดาห์</th>
              ${["อา","จ","อ","พ","พฤ"].map(w=>`<th class="px-2 py-2 text-center font-semibold">${w}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${je.map(w=>`<tr>
              <td class="px-2 py-2 font-semibold text-gray-600">สัปดาห์ ${w.n}</td>
              ${w.days.map(K=>{const ae=Le[K.ds],ce=Xe[ae];return`<td class="px-1 py-1 text-center">
                  <span title="${(ce==null?void 0:ce.title)??"ยังไม่บันทึก"}" class="inline-flex items-center justify-center w-8 h-8 rounded-lg border text-[11px] font-bold ${(ce==null?void 0:ce.cls)??"bg-gray-50 text-gray-300 border-gray-100"}">${(ce==null?void 0:ce.label)??"—"}</span>
                </td>`}).join("")}
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="px-4 py-3 border-t border-gray-50 flex flex-wrap gap-2 text-[10px] text-gray-400">
        ${Object.values(Xe).map(w=>`<span><b class="${w.cls.split(" ").find(K=>K.startsWith("text-"))??""}">${w.label}</b> ${w.title}</span>`).join("")}
      </div>
    </section>
  `,E={life:"คะแนนทักษะชีวิต",prayer:"คะแนนละหมาด",reading:"คะแนนอ่านคิดวิเคราะห์ฯ"}[s]??"คะแนนทักษะชีวิต",P={life:h("คะแนนทักษะชีวิต","🌱",Y,"text-emerald-600"),prayer:m,reading:`
      <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
        <div class="px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 class="font-bold text-gray-800 text-sm">📝 ผลประเมินการอ่าน</h3>
            <p class="text-[11px] text-gray-400 mt-0.5">คำนวณจากคะแนนอ่านคิดวิเคราะห์ฯ ทั้งหมด</p>
          </div>
          <div class="text-right flex-shrink-0">
            ${ke?`<span class="inline-flex px-3 py-1 rounded-full border text-sm font-bold ${ke.cls}">${ke.label}</span>`:'<span class="text-sm font-semibold text-gray-300">—</span>'}
            <p class="text-[11px] text-gray-400 mt-1">${me?`${Se} / 100`:"ยังไม่มีคะแนน"}</p>
          </div>
        </div>
        <div class="px-4 pb-4 grid grid-cols-2 gap-3 text-center">
          <div class="rounded-xl bg-sky-50 border border-sky-100 py-3">
            <p class="text-lg font-bold text-sky-700">${me||"—"}</p>
            <p class="text-[10px] text-sky-500">คะแนนรวม / ${ue||"—"}</p>
          </div>
          <div class="rounded-xl bg-indigo-50 border border-indigo-100 py-3">
            <p class="text-lg font-bold text-indigo-700">${me?Se:"—"}</p>
            <p class="text-[10px] text-indigo-500">คะแนนเทียบ 100</p>
          </div>
        </div>
      </section>
      ${h("คะแนนอ่านคิดวิเคราะห์ฯ","📖",le,"text-sky-600")}
    `}[s]??h("คะแนนทักษะชีวิต","🌱",Y,"text-emerald-600");ge(`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-1">
      <div>
        <h2 class="font-bold text-gray-800">📊 คะแนนของฉัน</h2>
        <p class="text-xs text-gray-400 mt-1">คะแนนประกอบรายภาคเรียน</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700">
        <span>ภาคเรียน</span>
        <select id="student-score-term" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700">
          ${b.slice().sort((w,K)=>_(w)===O?-1:_(K)===O?1:_(K).localeCompare(_(w),void 0,{numeric:!0})).map(w=>`<option value="${J(_(w))}" ${_(w)===U?"selected":""}>ภาค ${J(w.semester)}/${J(w.academic_year)}${_(w)===O?" (ปัจจุบัน)":" (ย้อนหลัง)"}</option>`).join("")}
        </select>
      </label>
    </div>
    <p class="text-xs text-gray-400 mb-2">ข้อมูลภาค ${k||"—"} / ${p||"—"} · ${U===O?"ภาคเรียนปัจจุบัน":"ข้อมูลย้อนหลัง"}</p>
    <p class="text-sm font-semibold text-gray-700 mb-4">${E}</p>
    ${P}
  `),(M=document.getElementById("student-score-term"))==null||M.addEventListener("change",w=>{const[K,ae]=String(w.target.value).split(":").map(Number);localStorage.setItem(`pp5_student_score_term_${e.id}`,`${K}:${ae}`),Ia(e,s,{academicYear:K,semester:ae})})}async function yt(e){var B;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[s,r,a]=await Promise.all([lt(e.id).catch(()=>[]),Us().catch(()=>({})),Ns(e.id).catch(()=>[])]),i=Object.fromEntries(a.filter(f=>f.status==="pending").map(f=>[f.class_id,f])),u=["อา","จ","อ","พ","พฤ","ศ","ส"],x=s.length?await Ds(s.map(f=>f.id)).catch(()=>({})):{},b=f=>{const D=x[f]??[];if(!D.length)return"";const I={};return D.forEach(L=>{const Y=L.day_of_week;I[Y]||(I[Y]=[]);const le=L.span_periods??1;for(let me=0;me<le;me++)I[Y].push((L.period_no??0)+me)}),Object.entries(I).sort(([L],[Y])=>Number(L)-Number(Y)).map(([L,Y])=>{const le=[...new Set(Y)].sort((ue,Se)=>ue-Se),me=le.length===1?`คาบ ${le[0]}`:`คาบ ${le[0]}–${le[le.length-1]}`;return`${u[Number(L)]??L} ${me}`}).join(" · ")};if(!s.length){ge(`<div class="text-center py-16 text-gray-300">
      <p class="text-4xl mb-3">📚</p>
      <p class="font-medium text-gray-500">ยังไม่มีรายวิชา</p>
      <p class="text-xs mt-1">ติดต่อครูเพื่อลงทะเบียนรายวิชา</p>
    </div>`);return}const _=f=>{var L,Y,le;if(f.subject_group_override)return f.subject_group_override==="sasana";const D=((L=f.master_subjects)==null?void 0:L.subject_group)??"";return(((le=(Y=f.master_subjects)==null?void 0:Y.teachers)==null?void 0:le.category)??"")==="ศาสนา"||D==="AGM"||D==="AGMVOC"},O=s.filter(f=>!_(f)),X=s.filter(f=>_(f)),U=(localStorage.getItem("studentSubjectsView")==="grid"?"grid":"list")==="grid",n=localStorage.getItem("studentSubjectsGroup")==="sasana"?"sasana":"samai";window._stuSetSubjectView=f=>{localStorage.setItem("studentSubjectsView",f==="grid"?"grid":"list"),yt(e)},window._stuSetSubjectGroup=f=>{localStorage.setItem("studentSubjectsGroup",f==="sasana"?"sasana":"samai"),yt(e)};const p=f=>{const D=f.master_subjects,I=D==null?void 0:D.teachers,L=$a(f,r);return U?`<button onclick="window._stuOpenClass(${f.id})"
        class="min-h-[132px] border border-l-4 rounded-2xl shadow-md p-2.5 text-left cursor-pointer hover:shadow-md transition overflow-hidden"
        style="background:${L.bg}; border-color:${L.border}; border-left-color:${L.color};">
        <div class="h-full flex flex-col">
          <div class="flex items-start justify-between gap-1">
            <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold max-w-full truncate"
              style="background:${L.badgeBg}; color:${L.text};">${L.short}</span>
          </div>
          <div class="mt-2 min-w-0">
            <p class="font-bold text-[12px] leading-tight line-clamp-2" style="color:${L.text};">${(D==null?void 0:D.subject_name)??"—"}</p>
            <p class="text-[10px] text-gray-400 mt-0.5 font-mono truncate">${(D==null?void 0:D.subject_code)??""}</p>
            <p class="text-[10px] text-gray-500 mt-1 truncate">${Ae(f.class_name)}</p>
            ${b(f.id)?`<p class="text-[9px] text-indigo-500 mt-0.5 font-medium truncate">🕐 ${b(f.id)}</p>`:'<p class="text-[9px] text-amber-500 mt-0.5 font-medium">⚠️ ยังไม่มีตารางสอน</p>'}
          </div>
          <div class="mt-auto pt-2 flex items-center gap-1.5 min-w-0">
            ${I!=null&&I.image_url?`<img src="${I.image_url}" class="w-5 h-5 rounded-full object-cover flex-shrink-0"/>`:`<div class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-600 font-medium flex-shrink-0">${((I==null?void 0:I.full_name)??"ค").charAt(0)}</div>`}
            <span class="text-[10px] text-gray-500 truncate">${(I==null?void 0:I.full_name)??"—"}</span>
          </div>
        </div>
      </button>`:`<div onclick="window._stuOpenClass(${f.id})"
      class="border border-l-4 rounded-2xl shadow-md p-4 cursor-pointer hover:shadow-md transition"
      style="background:${L.bg}; border-color:${L.border}; border-left-color:${L.color};">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <p class="font-bold text-sm leading-tight" style="color:${L.text};">${(D==null?void 0:D.subject_name)??"—"}</p>
          <p class="text-xs text-gray-400 mt-0.5 font-mono">${(D==null?void 0:D.subject_code)??""}</p>
          <p class="text-[11px] font-medium mt-1" style="color:${L.text};">${L.label}</p>
        </div>
        <div class="flex flex-col items-end gap-1 flex-shrink-0">
          <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold"
            style="background:${L.badgeBg}; color:${L.text};">${L.short}</span>
          <span class="text-[10px] text-gray-400">${(D==null?void 0:D.credit)??"—"} หน่วยกิต</span>
        </div>
      </div>
      ${b(f.id)?`<p class="text-[11px] text-indigo-500 font-medium mt-2">🕐 ${b(f.id)}</p>`:'<p class="text-[11px] text-amber-500 font-medium mt-2">⚠️ ครูยังไม่เชื่อมตารางสอน — โปรดแจ้งครูทราบ</p>'}
      <div class="flex items-center gap-3 mt-2 pt-2 border-t border-white/60">
        <div class="flex items-center gap-1.5">
          ${I!=null&&I.image_url?`<img src="${I.image_url}" class="w-6 h-6 rounded-full object-cover"/>`:`<div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600 font-medium">${((I==null?void 0:I.full_name)??"ค").charAt(0)}</div>`}
          <span class="text-xs text-gray-600">${(I==null?void 0:I.full_name)??"—"}</span>
        </div>
        <span class="ml-auto text-xs text-gray-400">${Ae(f.class_name)}</span>
      </div>
    </div>`},k=(f,D,I)=>I.length?`
      <div class="mb-5">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-base">${D}</span>
          <h3 class="font-bold text-gray-700 text-sm">${f}</h3>
          <span class="ml-1 text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">${I.length} วิชา</span>
        </div>
        <div class="${U?"grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3":"space-y-3 sm:grid sm:grid-cols-2 sm:gap-3"}">
          ${I.map(p).join("")}
        </div>
      </div>`:"";ge(`
    <div class="flex items-center justify-between gap-3 mb-3">
      <h2 class="font-bold text-gray-800">📚 รายวิชาของฉัน <span class="text-sm font-normal text-gray-400">(${s.length} วิชา)</span></h2>
      <div class="flex items-center bg-gray-100 rounded-xl p-1 flex-shrink-0">
        <button type="button" onclick="window._stuSetSubjectView('list')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${U?"text-gray-400":"bg-white text-emerald-600 shadow-sm"}">แถบ</button>
        <button type="button" onclick="window._stuSetSubjectView('grid')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${U?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}">กริด</button>
      </div>
    </div>
    <div class="flex gap-2 mb-2">
      <button type="button" onclick="window._stuSetSubjectGroup('samai')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${n==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">📖 สามัญ (${O.length})</button>
      <button type="button" onclick="window._stuSetSubjectGroup('sasana')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${n==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">🕌 ศาสนา (${X.length})</button>
    </div>
    <div class="flex justify-end mb-4">
      <button id="btn-manage-subject-groups" type="button" class="text-xs text-indigo-600 font-semibold hover:text-indigo-800">🔧 จัดการกลุ่มรายวิชา</button>
    </div>
    ${n==="samai"?k("วิชาสามัญ","📖",O):k("วิชาศาสนา","🕌",X)}
  `),(B=document.getElementById("btn-manage-subject-groups"))==null||B.addEventListener("click",()=>{qa(e,s,i,_)})}function qa(e,s,r,a){var O;(O=document.getElementById("subject-group-mgr"))==null||O.remove();const i=document.createElement("div");i.id="subject-group-mgr",i.className="fixed inset-0 z-[400] bg-white flex flex-col";const u=(X,z)=>{const U=X.master_subjects,n=r[X.id];return`
    <div class="flex items-center justify-between gap-3 border border-gray-100 rounded-xl p-3">
      <p class="font-semibold text-sm text-gray-800 truncate min-w-0">${(U==null?void 0:U.subject_name)??"—"}</p>
      ${n?'<span class="text-[11px] font-semibold text-amber-500 whitespace-nowrap flex-shrink-0">⏳ รอตรวจสอบ</span>':z?`<button class="sgm-move-btn text-[11px] font-semibold text-indigo-600 border border-indigo-200 rounded-lg px-2.5 py-1.5 hover:bg-indigo-50 whitespace-nowrap flex-shrink-0"
              data-class-id="${X.id}" data-requested="samai">ย้ายไป 📖 สามัญ</button>`:""}
    </div>`};let x="samai";const b=()=>{const X=s.filter(U=>(a(U)?"sasana":"samai")===x),z=i.querySelector("#sgm-list");z.innerHTML=X.length?X.map(U=>u(U,x==="sasana")).join(""):'<p class="text-center text-gray-400 text-sm py-8">ไม่มีวิชาในกลุ่มนี้</p>',z.querySelectorAll(".sgm-move-btn").forEach(U=>{U.addEventListener("click",async()=>{var k,B;const n=Number(U.dataset.classId),p=s.find(f=>f.id===n);if(confirm(`ขอย้ายวิชา "${((k=p==null?void 0:p.master_subjects)==null?void 0:k.subject_name)??""}" ไปกลุ่ม 📖 สามัญ?
(ต้องรอแอดมินตรวจสอบและอนุมัติก่อนจึงจะมีผลจริง)`)){U.disabled=!0,U.textContent="กำลังส่ง...";try{await zs(n,"samai"),ms({title:"🔀 มีคำขอย้ายกลุ่มวิชาใหม่",body:`นักเรียนขอย้ายวิชา "${((B=p==null?void 0:p.master_subjects)==null?void 0:B.subject_name)??""}" ไปกลุ่ม 📖 สามัญ — รอตรวจสอบ`,url:"dashboard.html"}).catch(()=>{}),V("ส่งคำขอแล้ว รอแอดมินตรวจสอบ","success"),i.remove(),yt(e)}catch(f){V("ส่งคำขอไม่สำเร็จ: "+$e(f),"error"),U.disabled=!1,U.textContent="ย้ายไป 📖 สามัญ"}}})})};i.innerHTML=`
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
    <div id="sgm-list" class="flex-1 overflow-y-auto px-4 py-3 space-y-2"></div>`,document.body.appendChild(i),i.querySelector("#sgm-back").addEventListener("click",()=>i.remove());const _=()=>{i.querySelector("#sgm-tab-samai").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,i.querySelector("#sgm-tab-samai").textContent=`📖 สามัญ (${s.filter(X=>!a(X)).length})`,i.querySelector("#sgm-tab-sasana").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,i.querySelector("#sgm-tab-sasana").textContent=`🕌 ศาสนา (${s.filter(X=>a(X)).length})`};i.querySelector("#sgm-tab-samai").addEventListener("click",()=>{x="samai",_(),b()}),i.querySelector("#sgm-tab-sasana").addEventListener("click",()=>{x="sasana",_(),b()}),_(),b()}async function Ca(e,s="samai"){ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const r=await Ft(e.id).catch(()=>[]),a=n=>{var B,f,D,I,L;const p=((f=(B=n._class)==null?void 0:B.master_subjects)==null?void 0:f.subject_group)??"";return(((L=(I=(D=n._class)==null?void 0:D.master_subjects)==null?void 0:I.teachers)==null?void 0:L.category)??"")==="ศาสนา"||p==="AGM"||p==="AGMVOC"},i=r.filter(n=>!a(n)),u=r.filter(n=>a(n)),x=n=>n?new Date(n).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",b=(n,p)=>n.due_at?new Date(p).getTime()>new Date(n.due_at).getTime():!1,_=n=>n.due_at?Date.now()>new Date(n.due_at).getTime():!1,O=n=>{var f,D;const p=n.mySubmission,k=p?b(n,p.submitted_at):!1,B=!p&&_(n);return`<div onclick="window._stuOpenClass(${n.class_id})"
      class="bg-white rounded-2xl border ${p?"border-emerald-100":B?"border-red-200":"border-gray-200"} shadow-sm p-3.5 cursor-pointer hover:shadow-md transition">
      <div class="flex items-start justify-between gap-2 mb-1">
        <p class="text-[10px] font-semibold text-gray-400 truncate">${J(((D=(f=n._class)==null?void 0:f.master_subjects)==null?void 0:D.subject_name)??"")}</p>
        ${p?`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${k?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${k?"⏰ ส่งช้า":"✅ ทำแล้ว"}</span>`:`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${B?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${B?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      <p class="font-semibold text-gray-800 text-sm">${J(n.title)}</p>
      <p class="text-xs text-gray-400 mt-1">📅 กำหนดส่ง: ${x(n.due_at)}</p>
      ${es(p)}
      ${p!=null&&p.teacher_feedback?`<p class="text-[11px] text-indigo-600 mt-1.5">💬 ${J(p.teacher_feedback)}</p>`:""}
    </div>`},X=n=>{if(!n.length)return'<div class="text-center py-14 text-gray-300"><p class="text-4xl mb-2">📭</p><p class="text-sm">ไม่มีงานในกลุ่มนี้</p></div>';const p=n.filter(Ke).sort((B,f)=>(B.due_at?new Date(B.due_at).getTime():1/0)-(f.due_at?new Date(f.due_at).getTime():1/0)),k=n.filter(B=>B.mySubmission&&B.mySubmission.status!=="rejected").sort((B,f)=>new Date(f.mySubmission.submitted_at).getTime()-new Date(B.mySubmission.submitted_at).getTime());return`
      <div class="mb-5">
        <p class="text-xs font-bold text-red-500 mb-2">🔴 ค้างอยู่ (${p.length})</p>
        ${p.length?`<div class="space-y-2.5">${p.map(O).join("")}</div>`:'<p class="text-xs text-gray-300">ไม่มีงานค้าง 🎉</p>'}
      </div>
      <div>
        <p class="text-xs font-bold text-emerald-600 mb-2">✅ ทำแล้ว (${k.length})</p>
        ${k.length?`<div class="space-y-2.5">${k.map(O).join("")}</div>`:'<p class="text-xs text-gray-300">ยังไม่มีงานที่ทำเสร็จ</p>'}
      </div>`},z=i.filter(Ke).length,U=u.filter(Ke).length;ge(`
    <div class="flex items-center justify-between gap-3 mb-4">
      <h2 class="font-bold text-gray-800">📝 ภาระงานของฉัน</h2>
    </div>
    <div class="flex gap-2 mb-4">
      <button data-grp="samai" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${s==="samai"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        📖 สามัญ ${z?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${s==="samai"?"bg-white/25":"bg-red-100 text-red-600"}">${z}</span>`:""}
      </button>
      <button data-grp="sasana" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${s==="sasana"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        🕌 ศาสนา ${U?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${s==="sasana"?"bg-white/25":"bg-red-100 text-red-600"}">${U}</span>`:""}
      </button>
    </div>
    <div id="stu-assign-content">${X(s==="sasana"?u:i)}</div>
  `),document.querySelectorAll(".stu-assign-tab").forEach(n=>{n.addEventListener("click",()=>Ca(e,n.dataset.grp))})}async function Ta(e,s,r="todo",a=null){ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const u=(await lt(e.id,a==null?void 0:a.academicYear,a==null?void 0:a.semester).catch(()=>[])).find(t=>t.id===s);if(!u){ge('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}const{getClassAnnouncements:x}=await bt(async()=>{const{getClassAnnouncements:t}=await import("./api-DdbSr0mC.js").then(l=>l.e$);return{getClassAnnouncements:t}},__vite__mapDeps([0,1,2,3])).catch(()=>({})),[{columns:b,scores:_},O,X,z,U,n,p]=await Promise.all([$s(e.id,s).catch(()=>({columns:[],scores:[]})),Ss(e.id,s).catch(()=>[]),vt(e.id).catch(()=>[]),x?x(s).catch(()=>[]):Promise.resolve([]),Jt(s,e.id).catch(()=>[]),ks(s,e.id).catch(()=>[]),Es(s).catch(()=>[])]),k=await Kt(U.map(t=>t.id),e.id).catch(()=>new Set),B=window._pp5SystemCfg??await Qe().catch(()=>({})),f=Js(B.semester_start),D=p.find(t=>f>=t.week_start&&f<=t.week_end),I=X.filter(t=>{var l;return((l=t.classes)==null?void 0:l.id)===s}),L=Object.fromEntries(_.map(t=>[t.assignment_id,t])),Y=u.master_subjects,le=Y==null?void 0:Y.teachers,me=await ds(s).catch(()=>(V("โหลดค่าปัดเลขร่วมไม่สำเร็จ","error"),null)),ue=t=>xs(b,t,l=>{var j,C;return((j=L[l])==null?void 0:j.final_score)??((C=L[l])==null?void 0:C.original_score)},L[t.id]),Se=b.filter(dt),ke=b.filter(t=>t.column_type==="derived"),Le=b.filter(t=>!St(t)&&!dt(t)&&!["override","derived"].includes(t.column_type)),je=b.filter(t=>St(t)&&!dt(t)&&!["override","derived"].includes(t.column_type)),Te=Le.reduce((t,l)=>t+(l.max_score||0),0),Be=je.reduce((t,l)=>t+(l.max_score||0),0),ve=Le.reduce((t,l)=>t+ue(l),0),d=je.reduce((t,l)=>t+ue(l),0),h=Se.reduce((t,l)=>t+ue(l),0),m=ke.reduce((t,l)=>t+ue(l),0),E=ke.reduce((t,l)=>t+Number(l.max_score||0),0),P=ve+d+m,M=us(me,P),w=Te+Be+E,K=w>0?M/w*100:0,ae=b.filter(ps),ce=ae.filter(t=>{const l=L[t.id];return t.column_type==="derived"||l&&(l.final_score!=null||l.original_score!=null)}),te=ae.length>0&&ce.length===ae.length,we=O.length,se=O.filter(t=>t.status==="present").length,fe=we>0?Math.round(se/we*100):null,ye=t=>t>=80?{label:"ดีเยี่ยม",cls:"bg-emerald-100 text-emerald-700"}:t>=65?{label:"ดี",cls:"bg-blue-100 text-blue-700"}:t>=50?{label:"พอใช้",cls:"bg-yellow-100 text-yellow-700"}:{label:"ปรับปรุง",cls:"bg-red-100 text-red-600"},g=t=>t>=80?4:t>=75?3.5:t>=70?3:t>=65?2.5:t>=60?2:t>=55?1.5:t>=50?1:0,q=te&&w>0?{...ye(K),point:g(K)}:null,T=t=>{const l=L[t.id],C=t.column_type==="derived"||l&&(l.final_score!=null||l.original_score!=null)?ue(t):null,H=C!=null&&t.max_score>0?Math.round(C/t.max_score*100):null,N=(l==null?void 0:l.retake_score)!=null;return`<tr class="border-b border-gray-100 last:border-0">
      <td class="py-2.5 px-3 text-xs text-gray-700 w-full">
        ${t.assignment_name}
        ${N?'<span class="ml-1 text-[10px] text-purple-500">(ปรับ)</span>':""}
      </td>
      <td class="py-2.5 px-3 text-center text-xs font-bold ${C!=null?"text-blue-600":"text-gray-300"} whitespace-nowrap">
        ${C!=null?it(me,bs(t),C,t.column_type==="derived"?2:1):"—"}
      </td>
      <td class="py-2.5 px-3 text-center text-xs text-gray-400 whitespace-nowrap">${t.max_score!=null?"/"+t.max_score:'<span class="text-amber-500 text-[10px]">โบนัส</span>'}</td>
      <td class="py-2.5 px-3 text-center text-xs ${C!=null?"text-gray-500":"text-gray-300"} whitespace-nowrap">
        ${t.max_score!=null?H!=null?H+"%":"—%":""}
      </td>
    </tr>`},F=(t,l,j,C,H)=>{if(!t.length)return"";const N=j>0?Math.round(l/j*100):0;return`
    <div class="mb-4">
      <div class="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100">
        <span class="text-sm">${H}</span>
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
            ${t.map(T).join("")}
            <tr class="${C}">
              <td class="py-2.5 px-3 text-xs font-bold text-gray-700">รวม</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-800">${it(me,t===Le?"mid_subtotal":t===je?"fin_subtotal":"bonus_subtotal",l)}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-500">/${j}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-600">${N}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`},Z=_a(u),pe=()=>`
    <div class="${Z.bg} ${Z.border} border border-l-4 ${Z.accent} rounded-2xl p-4 mb-4 flex items-start gap-3">
      <div class="w-12 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-xl font-bold border-2 border-white shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-bold ${Z.text} text-sm leading-tight">${(Y==null?void 0:Y.subject_name)??"—"}</p>
        <p class="text-[11px] text-gray-400 font-mono mt-0.5">${(Y==null?void 0:Y.subject_code)??""}</p>
        <p class="text-xs text-gray-500 mt-0.5">${e.full_name} · ${e.student_code}</p>
        <p class="text-[11px] text-gray-400 mt-0.5">${(le==null?void 0:le.full_name)??"—"} · ${Ae(u.class_name)}</p>
      </div>
      <div class="flex-shrink-0 text-right">
        <p class="text-2xl font-bold text-gray-800">${w>0?it(me,"total",P):"—"}</p>
        <p class="text-[10px] text-gray-400">/${w} คะแนน</p>
        ${h>0?`<p class="text-[10px] text-amber-500 font-medium">คะแนนพิเศษ ${h.toFixed(1).replace(/\.0$/,"")} (แยก ไม่บวกยอดรวม)</p>`:""}
        ${q?`<div class="mt-1 flex items-center justify-end gap-1.5"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-extrabold">เกรด ${q.point.toFixed(1)}</span><span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${q.cls}">${q.label}</span></div>`:w>0?`<span class="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">ยังไม่สรุปเกรด (${ce.length}/${ae.length} หัวข้อ)</span>`:""}
      </div>
    </div>`,oe=t=>{const l=Ye[t.status]??Ye.pending,j=t.class_score_columns,C=pt(t.requested_date);return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
      <div class="flex items-start justify-between gap-2 mb-2">
        <div class="min-w-0">
          <p class="font-semibold text-gray-800 text-sm truncate">${t.request_type}</p>
          ${j?`<p class="text-[11px] text-gray-400 mt-0.5">${j.assignment_name}</p>`:""}
        </div>
        <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${l.cls}">${l.label}</span>
      </div>
      <div class="space-y-1 text-xs text-gray-500">
        <p>📅 ${We(t.requested_date)}${t.requested_period_no?` · คาบ ${t.requested_period_no}`:""}${C?` · ${C}`:""}</p>
        ${t.reason?`<p>💬 ${t.reason}</p>`:""}
        ${t.teacher_comment?`<p class="${t.status==="approved"?"text-emerald-600":"text-red-500"}">👩‍🏫 ${t.teacher_comment}</p>`:""}
      </div>
      ${t.status==="pending"?`
        <button onclick="window._stuCancelRequest(${t.id}, ${s})"
          class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">✕ ยกเลิกคำร้อง</button>`:""}
    </div>`},qe=()=>{const t=[],l=n.filter(Ke);l.length>0&&t.push(`
        <button onclick="window._stuOpenClassTab(${s},'assignments')"
          class="w-full bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-center gap-3 text-left hover:border-indigo-300 transition">
          <span class="text-2xl flex-shrink-0">📚</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">งานที่ยังไม่ได้ส่ง</p>
            <p class="text-xs text-gray-400 mt-0.5">${l.length} งาน — แตะเพื่อดู/ส่งงาน</p>
          </div>
          <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">${l.length}</span>
        </button>`);const j=I.filter(y=>y.status==="pending");j.length>0&&j.forEach(y=>{const R=y.class_score_columns,ne=pt(y.requested_date);t.push(`
          <div class="bg-white rounded-2xl border border-amber-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">⏳</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${y.request_type} — รอครูอนุมัติ</p>
              ${R?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${R.assignment_name}</p>`:""}
              <p class="text-xs text-amber-600 mt-0.5">📅 ${We(y.requested_date)}${y.requested_period_no?` · คาบ ${y.requested_period_no}`:""}${ne?` · ${ne}`:""}</p>
            </div>
            <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอดำเนินการ</span>
          </div>`)});const C=I.filter(y=>y.status==="approved"&&y.exam_attended==null);C.length>0&&C.forEach(y=>{const R=y.class_score_columns,ne=pt(y.requested_date);t.push(`
          <div class="bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">✅</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${y.request_type} — อนุมัติแล้ว รอสอบ</p>
              ${R?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${R.assignment_name}</p>`:""}
              <p class="text-xs text-emerald-600 mt-0.5">📅 ${We(y.requested_date)}${y.requested_period_no?` · คาบ ${y.requested_period_no}`:""}${ne?` · ${ne}`:""}</p>
              ${y.teacher_comment?`<p class="text-xs text-gray-400 mt-0.5">💬 ${y.teacher_comment}</p>`:""}
            </div>
          </div>`)}),U.forEach(y=>{const R=y.attempts.filter(_e=>_e.status==="submitted"||_e.status==="terminated_violation").reduce((_e,Ie)=>Math.max(_e,Ie.score_pct??0),null),ne=y.attempts.length&&y.attempts[y.attempts.length-1].status==="terminated_violation"?y.attempts[y.attempts.length-1]:null,be=y.attempts.find(_e=>_e.status==="in_progress"),Ee=y.attempts.filter(_e=>_e.status==="submitted"||_e.status==="terminated_violation").length,Me=y.status==="closed"&&y.makeupAccess&&Date.now()>=new Date(y.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(y.makeupAccess.closes_at).getTime(),de=y.status==="closed"&&y.makeupAccess&&(Me||be),Q=y.status==="started"||de;let G="",ie="";y.status==="announced"?G='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอครูเริ่ม</span>':Q&&k.has(y.id)?G='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✅ ยืนยันคะแนนสุดท้ายแล้ว</span>':Q&&ne?G='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">🔒 ถูกล็อก — ติดต่อครูผู้สอน</span>':Q&&be?(G=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${de?"กำลังทำสอบชดเชย":"กำลังทำอยู่"}</span>`,ie=`<button onclick="window._stuStartQuiz('${y.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">ทำต่อ →</button>`):Q&&Ee>=y.max_attempts?G='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ทำครบจำนวนครั้งแล้ว</span>':Q?(G=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${de?"bg-teal-50 text-teal-700 border border-teal-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${de?"เปิดสอบชดเชย":"เปิดสอบอยู่"}</span>`,ie=`<button onclick="window._stuStartQuiz('${y.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">เข้าสอบ →</button>`):y.status==="closed"&&(G='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ปิดสอบแล้ว</span>'),t.push(`
        <div class="bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-start gap-3">
          <span class="text-2xl flex-shrink-0">📝</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">${J(y.title)}</p>
            <p class="text-xs text-gray-400 mt-0.5">${y.num_questions} ข้อ${y.time_limit_minutes?` · ${y.time_limit_minutes} นาที`:""} · ทำได้ ${Ee}/${y.max_attempts} ครั้ง</p>
            ${R!=null?`<p class="text-xs text-indigo-600 font-bold mt-0.5">คะแนนล่าสุด: ${R.toFixed(1)}%</p>`:""}
            <div class="mt-1">${G}</div>
            ${ie}
          </div>
        </div>`)});const H=[u.day1_date,u.day2_date,u.day3_date,u.day4_date,u.day5_date,u.day6_date].filter(Boolean),N=new Date;N.setHours(0,0,0,0);const W=H.map(y=>{const R=new Date(y);return R.setHours(0,0,0,0),R}).filter(y=>y>=N).sort((y,R)=>y-R);if(W.length>0){const y=W[0],R=Math.round((y-N)/864e5),ne=R===0?"🔴 วันนี้!":R===1?"🟡 พรุ่งนี้":`⏰ อีก ${R} วัน`,be=ot[y.getDay()]??"";t.push(`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 flex flex-col items-center justify-center flex-shrink-0">
            <span class="text-xs text-emerald-600 font-bold">${be}</span>
            <span class="text-lg font-extrabold text-emerald-700 leading-tight">${y.getDate()}</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">📅 วันเรียนถัดไป</p>
            <p class="text-xs text-gray-400 mt-0.5">${We(Ut(y))}</p>
          </div>
          <span class="text-xs font-bold ${R===0?"text-red-500":R===1?"text-amber-500":"text-emerald-600"}">${ne}</span>
        </div>`)}const ee={general:{label:"ประกาศ",icon:"📢",bg:"bg-gray-50",border:"border-gray-200"},deadline:{label:"กำหนดส่งงาน/สอบ",icon:"⏰",bg:"bg-red-50",border:"border-red-200"},learning_doc:{label:"เอกสารประกอบการเรียน",icon:"📄",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{label:"เอกสารแบบฝึกเพิ่มเติม",icon:"📝",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{label:"เอกสารแนวข้อสอบ",icon:"📋",bg:"bg-amber-50",border:"border-amber-200"}},xe=y=>{if(!y)return"";const R=new Date(y),be=R-new Date,Ee=Math.floor(be/6e4),Me=R.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"});if(be<0)return`<span class="text-red-500 font-bold text-xs">⛔ หมดเวลาแล้ว · ${Me}</span>`;if(Ee<60)return`<span class="text-red-600 font-bold text-xs">🔴 อีก ${Ee} นาที · ${Me}</span>`;const de=Math.floor(Ee/60);return de<24?`<span class="text-orange-500 font-semibold text-xs">🟠 อีก ${de} ชม. ${Ee%60} น. · ${Me}</span>`:`<span class="text-amber-600 font-semibold text-xs">📅 อีก ${Math.floor(de/24)} วัน · ${Me}</span>`};return z.length>0&&[...z].sort((y,R)=>(R.priority||0)-(y.priority||0)).forEach(y=>{const R=ee[y.ann_type]??ee.general,ne=y.ann_type==="deadline"&&y.deadline_at?xe(y.deadline_at):"";t.push(`
          <div class="rounded-2xl border ${R.border} ${R.bg} p-4">
            <div class="flex items-start gap-3">
              <span class="text-xl flex-shrink-0">${R.icon}</span>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1 flex-wrap">
                  ${y.priority>0?'<span class="text-[10px] font-bold text-amber-600">📌 ปักหมุด</span>':""}
                  <span class="text-[10px] text-gray-500">${R.label}</span>
                </div>
                <p class="text-sm font-semibold text-gray-800">${y.title??""}</p>
                ${y.body?`<p class="text-xs text-gray-500 mt-1">${y.body}</p>`:""}
                ${ne?`<div class="mt-2">${ne}</div>`:""}
                ${y.file_url?`<a href="${y.file_url}" target="_blank" rel="noopener"
                  class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">
                  📎 เปิดไฟล์แนบ →</a>`:""}
              </div>
            </div>
          </div>`)}),`
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-bold text-gray-800">✅ ภารกิจ / สิ่งที่ต้องทำ</h2>
      </div>
      ${t.length?`<div class="space-y-3">${t.join("")}</div>`:`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
          <p class="text-4xl mb-2">🎉</p>
          <p class="text-sm font-medium text-gray-500">ไม่มีรายการที่ต้องทำ</p>
          <p class="text-xs mt-1">ถ้าครูประกาศกำหนดสอบหรือแจ้งงานในรายวิชา ระบบจะแสดงพร้อมนับถอยหลังที่นี่</p>
        </div>`}`},Ce=()=>`
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-bold text-gray-800">📊 สรุปคะแนน</h2>
      ${w>0?`<span class="text-xs text-gray-400">${K.toFixed(0)}% รวม</span>`:""}
    </div>
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${b.length===0?'<p class="px-4 py-8 text-center text-xs text-gray-300">ยังไม่มีคะแนน</p>':`<div>
            ${F(Le,ve,Te,"bg-blue-50","📘 กลางภาค")}
            ${F(je,d,Be,"bg-purple-50","📙 ปลายภาค")}
            ${F(ke,m,E,"bg-indigo-50","🔢 คะแนนสูตร")}
            ${Se.length?F(Se,Se.reduce((t,l)=>t+ue(l),0),0,"bg-amber-50","⭐ คะแนนพิเศษ (ไม่รวมเกรด)"):""}
          </div>`}
    </div>
    ${we>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📅 การเข้าเรียน</h3>
        ${fe!==null?`<span class="text-xs text-gray-400">${se}/${we} คาบ · ${fe}%</span>`:""}
      </div>
      <div class="px-4 py-3 grid grid-cols-5 gap-1.5">
        ${O.map(t=>`
        <div class="flex flex-col items-center gap-0.5">
          <span class="text-[9px] text-gray-400">${t.session_number}</span>
          <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                       ${fa[t.status]??"bg-gray-50 text-gray-400"}">
            ${ga[t.status]??"?"}
          </span>
        </div>`).join("")}
      </div>
    </div>`:""}`,re=()=>`
    <button onclick="window._stuOpenRequest(${s})"
      class="w-full mb-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
             hover:bg-indigo-700 transition flex items-center justify-center gap-2">
      📝 ยื่นคำร้องสอบย้อนหลัง / ปรับคะแนน
    </button>
    <h2 class="font-bold text-gray-800 mb-3">ประวัติคำร้องในรายวิชานี้</h2>
    ${I.length?`<div class="space-y-3">${I.map(oe).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีคำร้องในรายวิชานี้</p>
      </div>`}`,he=t=>t?new Date(t).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",o=(t,l)=>t.due_at?new Date(l).getTime()>new Date(t.due_at).getTime():!1,$=t=>t.due_at?Date.now()>new Date(t.due_at).getTime():!1,A=t=>{var N,W;const l=t.mySubmission,j=(l==null?void 0:l.status)==="rejected",C=l?o(t,l.submitted_at):!1,H=!l&&$(t);return`<div class="bg-white rounded-2xl border ${j?"border-red-200":l?"border-emerald-100":H?"border-red-100":"border-gray-200"} shadow-sm p-4">
      <div class="flex items-start justify-between gap-2 mb-1.5">
        <p class="font-semibold text-gray-800 text-sm">${J(t.title)}</p>
        ${j?'<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">❌ ถูกตีกลับ ให้แก้ไข</span>':l?`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${C?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${C?"⏰ ส่งช้า":"✅ ส่งแล้ว"}</span>`:`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${H?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${H?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      ${t.description?`<p class="text-xs text-gray-500 mb-1.5">${J(t.description)}</p>`:""}
      <p class="text-xs text-gray-400 mb-2">📅 กำหนดส่ง: ${he(t.due_at)}</p>
      ${(N=t.attachment_urls)!=null&&N.length?`<div class="flex flex-wrap gap-1.5 mb-2">${t.attachment_urls.map(ee=>`<a href="${J(ee.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600">📎 ${J(ee.name)}</a>`).join("")}</div>`:""}
      ${(W=l==null?void 0:l.file_urls)!=null&&W.length?`<div class="border-t border-gray-50 pt-2 mt-1"><p class="text-[10px] text-gray-400 mb-1">ไฟล์ที่ส่ง (${new Date(l.submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})})</p>
        <div class="flex flex-wrap gap-1.5">${l.file_urls.map(ee=>`<a href="${J(ee.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700">📎 ${J(ee.name)}</a>`).join("")}</div></div>`:""}
      ${es(l)}
      ${l!=null&&l.teacher_feedback?j?`<div class="bg-red-50 border border-red-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-red-500 mb-0.5">❌ เหตุผลที่ถูกตีกลับ</p><p class="text-xs text-red-800">${J(l.teacher_feedback)}</p></div>`:`<div class="bg-indigo-50 border border-indigo-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-indigo-500 mb-0.5">💬 คอมเมนต์จากครู</p><p class="text-xs text-indigo-800">${J(l.teacher_feedback)}</p></div>`:""}
      <button class="stu-submit-assign-btn mt-3 w-full py-2 rounded-xl text-xs font-bold ${j?"bg-red-600 text-white hover:bg-red-700":l?"bg-gray-100 text-gray-600 hover:bg-gray-200":"bg-indigo-600 text-white hover:bg-indigo-700"}" data-aid="${t.id}">${j?"📤 ส่งแก้ไขใหม่":l?"📤 ส่งใหม่ (แทนที่ของเดิม)":"📤 ส่งงาน"}</button>
    </div>`},S=r==="scores"?Ce():r==="requests"?re():r==="assignments"?`
    <h2 class="font-bold text-gray-800 mb-3">📚 งานที่ได้รับมอบหมาย</h2>
    ${n.length?`<div class="space-y-3">${n.map(A).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีงานที่ได้รับมอบหมายในวิชานี้</p>
      </div>`}`:qe();ge(`
    <button onclick="window._stuBackFromSubject()" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← ${window._stuFromTimetable?"ตารางเรียน":"รายวิชาอื่น"}</button>
    ${pe()}
    ${D?`
    <div class="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 mb-4">
      <p class="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">📘 สัปดาห์นี้ — สัปดาห์ที่ ${f}</p>
      <p class="text-sm font-bold text-indigo-700 mt-0.5">${J(D.topic)}</p>
      ${D.description?`<p class="text-xs text-indigo-400 mt-0.5">${J(D.description)}</p>`:""}
    </div>`:""}
    ${S}
  `),window._stuCancelRequest=async(t,l=s)=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await Ot(t),V("ยกเลิกคำร้องแล้ว","success"),window._stuOpenClassTab(l,"requests")}catch(j){V("ยกเลิกไม่สำเร็จ: "+$e(j),"error")}},window._stuStartQuiz=async t=>{try{const l=await Xt(t,e.id).catch(()=>null);if(l&&l.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${l.id}`;return}const j=await Zt(t);window.location.href=`quiz-exam.html?attempt=${j.id}`}catch(l){V("เข้าสอบไม่สำเร็จ: "+$e(l),"error")}},document.querySelectorAll(".stu-submit-assign-btn").forEach(t=>{t.addEventListener("click",()=>{const l=n.find(j=>j.id===parseInt(t.dataset.aid,10));l&&c(l)})});function c(t){var j;(j=document.getElementById("stu-submit-modal"))==null||j.remove();const l=document.createElement("div");l.id="stu-submit-modal",l.className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4",l.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-3 animate-fade">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">📤 ส่งงาน — ${J(t.title)}</h3>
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
      </div>`,document.body.appendChild(l),l.addEventListener("click",C=>{C.target===l&&l.remove()}),l.querySelector("#ss-close").addEventListener("click",()=>l.remove()),l.querySelector("#ss-submit").addEventListener("click",async()=>{var N;const C=[...l.querySelector("#ss-files").files??[]];if(!C.length&&!t.mySubmission){V("เลือกไฟล์อย่างน้อย 1 ไฟล์ก่อนส่งนะ","warning");return}const H=l.querySelector("#ss-submit");H.disabled=!0,H.textContent="กำลังส่ง...";try{const W=[];for(const xe of C)W.push(await ea(xe,`class-${s}/student-${e.id}`));const ee=W.length?W:((N=t.mySubmission)==null?void 0:N.file_urls)??[];await Ls(t.id,e.id,ee,l.querySelector("#ss-note").value.trim()||null),V("ส่งงานสำเร็จ ✅","success"),l.remove(),Ta(e,s,"assignments")}catch(W){V("ส่งงานไม่สำเร็จ: "+$e(W),"error"),H.disabled=!1,H.textContent="ส่งงาน"}})}}async function Ba(e){ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const s=await vt(e.id).catch(()=>[]),r=`<button onclick="window._stuNav('subjects')"
    class="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
           hover:bg-indigo-700 transition mb-4">
    + ยื่นคำร้องใหม่ (เลือกรายวิชาก่อน)
  </button>`;if(!s.length){ge(`
      <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน</h2>
      ${r}
      <div class="text-center py-12 text-gray-300">
        <p class="text-4xl mb-3">📭</p>
        <p class="text-sm">ยังไม่มีคำร้อง</p>
      </div>`);return}ge(`
    <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน <span class="text-sm font-normal text-gray-400">(${s.length} รายการ)</span></h2>
    ${r}
    <div class="space-y-3">
      ${s.map(a=>{var b,_;const i=Ye[a.status]??Ye.pending,u=a.classes,x=a.class_score_columns;return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="min-w-0">
              <p class="font-semibold text-gray-800 text-sm truncate">${((b=u==null?void 0:u.master_subjects)==null?void 0:b.subject_name)??"—"}</p>
              <p class="text-[11px] text-gray-400 font-mono">${((_=u==null?void 0:u.master_subjects)==null?void 0:_.subject_code)??""}</p>
            </div>
            <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${i.cls}">${i.label}</span>
          </div>
          <div class="space-y-1 text-xs text-gray-500">
            <p>📋 ประเภท: <span class="text-gray-700 font-medium">${a.request_type}</span></p>
            ${x?`<p>📝 หัวข้อ: <span class="text-gray-700">${x.assignment_name}</span></p>`:""}
            <p>📅 วันที่ขอสอบ: <span class="text-gray-700">${We(a.requested_date)}</span>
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
  `),window._stuCancelRequest=async a=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await Ot(a),V("ยกเลิกคำร้องแล้ว","success"),Ba(e)}catch(i){V("ยกเลิกไม่สำเร็จ: "+$e(i),"error")}}}async function os(e){ge('<div class="text-center py-12 text-gray-400">กำลังโหลดข้อมูลแจ้งลา...</div>');let s;try{s=await Gs(e.id)}catch(b){ge(`<div class="rounded-2xl bg-white border border-red-100 p-5 text-sm text-red-600">โหลดรายการแจ้งลาไม่สำเร็จ: ${J($e(b))}</div>`);return}const r={pending:"รอครูที่ปรึกษาตรวจ",approved:"ครูตรวจแล้ว · บันทึกเช็คชื่อ",rejected:"ไม่ผ่านการตรวจ",expired:"หมดอายุ · กรุณาส่งใหม่"},a={pending:"bg-amber-50 text-amber-700 border-amber-200",approved:"bg-emerald-50 text-emerald-700 border-emerald-200",rejected:"bg-red-50 text-red-600 border-red-200",expired:"bg-gray-100 text-gray-600 border-gray-200"},i={excused:"ก · ลากิจ",sick:"ป · ลาป่วย"},u=b=>b?new Date(`${b}T00:00:00`).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"}):"—";ge(`<div class="max-w-2xl mx-auto space-y-4">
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
      ${s.length?s.map(b=>`<article class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${i[b.leave_type]??"ลา"}</p><p class="mt-1 text-xs text-gray-500">${u(b.start_date)}${b.end_date!==b.start_date?` – ${u(b.end_date)}`:""}</p></div>
          <span class="rounded-full border px-2.5 py-1 text-[11px] font-semibold ${a[b.status]??""}">${r[b.status]??b.status}</span>
        </div>
        ${b.reason?`<p class="mt-2 whitespace-pre-wrap text-xs text-gray-600">${J(b.reason)}</p>`:""}
        ${b.teacher_comment?`<p class="mt-2 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">หมายเหตุครู: ${J(b.teacher_comment)}</p>`:""}
        <div class="mt-3 flex items-center justify-between gap-2">
          <button type="button" class="student-leave-proof text-xs font-semibold text-indigo-600 hover:text-indigo-800" data-proof-path="${J(b.proof_path??"")}" ${b.proof_path?"":"disabled"}>${b.proof_path?"เปิดใบลาที่แนบ":"ไฟล์หลักฐานถูกลบแล้ว"}</button>
          ${b.status==="approved"?`<span class="text-[11px] text-emerald-700">บันทึกสถานะเช็คชื่อแล้ว ${Number(b.attendance_rows_count)||0} รายการ</span>`:""}
        </div>
      </article>`).join(""):'<div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-400">ยังไม่มีรายการแจ้งลา</div>'}
    </section>
  </div>`);const x=document.getElementById("student-leave-form");x==null||x.addEventListener("submit",async b=>{b.preventDefault();const _=new FormData(x),O=x.querySelector('[type="submit"]'),X=String(_.get("start_date")??""),z=String(_.get("end_date")??"");if(X>z){V("วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่มลา","warning");return}O.disabled=!0,O.textContent="กำลังส่ง...";try{await Vs(e,{leaveType:_.get("leave_type"),startDate:X,endDate:z,reason:_.get("reason"),file:_.get("proof")}),V("ส่งใบลาให้ครูที่ปรึกษาตรวจแล้ว","success"),await os(e)}catch(U){V(`ส่งใบลาไม่สำเร็จ: ${$e(U)}`,"error"),O.disabled=!1,O.textContent="ส่งใบลา"}}),document.querySelectorAll(".student-leave-proof").forEach(b=>b.addEventListener("click",async()=>{try{await Ws(b.dataset.proofPath)}catch(_){V(`เปิดหลักฐานไม่สำเร็จ: ${$e(_)}`,"error")}}))}async function pr(e,s){var ve,d,h;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[r,a]=await Promise.all([lt(e.id).catch(()=>[]),ys(e.id).catch(()=>0)]),i=r.find(m=>m.id===s);if(!i){ge('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}if(a>=2){ge(`
      <button onclick="window._stuOpenClassTab(${s},'requests')" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับ</button>
      <div class="bg-white rounded-2xl border border-red-100 shadow-sm p-6 text-center">
        <p class="text-4xl mb-3">🚫</p>
        <p class="font-bold text-red-700 text-base mb-2">ไม่สามารถยื่นคำร้องได้</p>
        <p class="text-sm text-gray-500">เนื่องจากผิดนัดสอบครบ <b class="text-red-600">2 ครั้ง</b> แล้ว</p>
        <p class="text-xs text-gray-400 mt-2">กรุณาติดต่อครูผู้สอนโดยตรง</p>
      </div>`);return}const u=a===1?`<div class="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-700 font-medium">
         ⚠️ คุณผิดนัดสอบมาแล้ว 1 ครั้ง — หากผิดนัดอีก 1 ครั้ง จะไม่สามารถยื่นคำร้องได้อีก
       </div>`:"",x=i.master_subjects,b=x==null?void 0:x.teacher_id,_=x==null?void 0:x.teachers,O=b?(_==null?void 0:_.full_name)??"ครูผู้สอน":"ครูผู้สอน",X=String(O||"ค").trim().charAt(0).toUpperCase()||"ค",z=(e==null?void 0:e.main_room)||(e==null?void 0:e.religion_room)||i.class_name||"—";let U=null;const[n,p,k]=await Promise.all([hs(s).catch(()=>[]),b?vs(b,s).catch(m=>(U=m,[])):Promise.resolve([]),ws().catch(()=>[])]),B=n.filter(m=>m.column_type!=="override"),f={};for(const m of p){f[`${m.day_of_week}_${m.period_no}`]=m;const E=m.span_periods??1;for(let P=1;P<E;P++)f[`${m.day_of_week}_${m.period_no+P}`]={...m,_secondary:!0}}const D=p.length>0;if(!D){ge(`
      <button onclick="window._stuOpenClassTab(${s}, 'requests')"
        class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับคำร้อง</button>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
        <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
        <p class="text-xs text-gray-400 mb-5">${(x==null?void 0:x.subject_name)??""} · ${Ae(i.class_name)}</p>

        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center">
          <p class="text-3xl mb-2">📅</p>
          <p class="text-sm font-bold text-amber-800">ยังไม่สามารถยื่นคำร้องได้</p>
          <p class="mt-2 text-xs leading-relaxed text-amber-700">
            ${b?U?`ระบบอ่านตารางครูไม่สำเร็จ: ${U.message??U}`:"ครูผู้สอนยังไม่ได้สร้างตารางสอนในระบบ จึงยังไม่สามารถเลือกคาบว่างสำหรับขอสอบได้":"รายวิชานี้ยังไม่ได้ผูกข้อมูลครูผู้สอนในระบบ จึงยังไม่สามารถเปิดตารางครูได้"}
          </p>
          <p class="mt-2 text-xs text-amber-600">
            ${b?"กรุณาติดต่อครูผู้สอนหรือผู้ดูแลระบบ":"กรุณาติดต่อผู้ดูแลให้ตรวจการผูกครูประจำรายวิชา"}
          </p>
        </div>
      </div>
    `);return}const I="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white",L=I+" cursor-pointer";let Y=null,le=0;const me=[{bg:"bg-emerald-100",text:"text-emerald-800"},{bg:"bg-indigo-100",text:"text-indigo-800"},{bg:"bg-amber-100",text:"text-amber-800"},{bg:"bg-rose-100",text:"text-rose-800"},{bg:"bg-cyan-100",text:"text-cyan-800"},{bg:"bg-violet-100",text:"text-violet-800"},{bg:"bg-lime-100",text:"text-lime-800"},{bg:"bg-orange-100",text:"text-orange-800"},{bg:"bg-pink-100",text:"text-pink-800"},{bg:"bg-teal-100",text:"text-teal-800"},{bg:"bg-green-100",text:"text-green-800"}],ue=(m,E,P=null)=>{const M=String(m??"").trim(),w=String(E??"").trim();return M&&w?`${M} — ${w}`:M||(P!=null?String(P):"")},Se=m=>{const E=me[m%me.length];return`${E.bg} ${E.text}`};let ke={};try{ke=JSON.parse(localStorage.getItem(`scheduleColors_${b??"x"}`)??"{}")}catch{}const Le={};let je=0;p.forEach(m=>{const E=ue(m.subject_name,m.class_name,m.subject_id);if(!E||Le[E]!=null)return;const P=ke[E]??ke[m.subject_id]??ke[m.subject_name],M=Number(P);Le[E]=Number.isFinite(M)?M:je++});const Te=(m=0)=>{const E=[0,1,2,3,4,5],P={0:"อาทิตย์",1:"จันทร์",2:"อังคาร",3:"พุธ",4:"พฤหัส",5:"ศุกร์"},M={0:"bg-red-50",1:"bg-yellow-50",2:"bg-pink-50",3:"bg-green-50",4:"bg-orange-50",5:"bg-purple-50"},w=xt(m),K=new Date;K.setHours(0,0,0,0);const ae=E.map(te=>{const we=w[te];return`<th class="border border-gray-100 px-3 py-2.5 text-center font-semibold text-gray-700 ${M[te]}">
        <p class="text-sm font-bold text-gray-700">${P[te]}</p>
        <p class="text-xs text-gray-400">${we.getDate()}/${we.getMonth()+1}</p>
      </th>`}).join(""),ce=k.map(te=>{var ye,g;const we=((ye=te.start_time)==null?void 0:ye.slice(0,5))??"",se=((g=te.end_time)==null?void 0:g.slice(0,5))??"",fe=E.map(q=>{const T=`${q}_${te.period_no}`,F=f[T];if(F!=null&&F._secondary)return"";const pe=w[q]<K;if(!F)return`<td class="border border-gray-100 p-0" style="height:1px">
            <button type="button"
              data-period="${te.period_no}" data-day="${q}" data-week-offset="${m}"
              ${pe?'disabled aria-disabled="true"':""}
              class="sched-period-btn group w-full h-full min-h-[52px] flex items-center justify-center
                     ${pe?"bg-gray-50 text-gray-300 cursor-not-allowed":"bg-white hover:bg-indigo-50/30 transition-colors cursor-pointer text-indigo-300"}">
              <span class="${pe?"opacity-100 text-[10px]":"opacity-0 group-hover:opacity-100 text-2xl"} transition">${pe?"ล็อก":"＋"}</span>
            </button>
          </td>`;const oe=F.span_periods??1,qe=ue(F.subject_name,F.class_name,F.subject_id),Ce=Le[qe]??0,re=Se(Ce);return`<td class="border border-gray-100 p-0" style="height:1px" ${oe>1?`rowspan="${oe}"`:""}>
          <div class="w-full h-full ${re} flex flex-col justify-center items-center
                      gap-0.5 px-2 py-2 text-center" style="min-height:52px">
            <p class="font-bold leading-tight text-xs break-words">${F.subject_name??"ไม่ว่าง"}</p>
            ${F.class_name?`<p class="text-[10px] opacity-80 leading-tight">${Ae(F.class_name)}</p>`:""}
            ${F.teacher_name?`<p class="text-[9px] opacity-55 leading-tight">${F.teacher_name}</p>`:""}
            ${oe>1?`<p class="text-[9px] opacity-40 mt-0.5">${oe} คาบ</p>`:""}
          </div>
        </td>`}).join("");return`<tr>
        <td class="border border-gray-100 px-3 py-2 text-center bg-gray-50 sticky left-0 z-10">
          <p class="font-bold text-gray-700">คาบ ${te.period_no}</p>
          <p class="text-[10px] text-gray-400">${we}–${se}</p>
        </td>
        ${fe}
      </tr>`}).join("");return`
    <div class="overflow-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
      <table class="w-full min-w-[760px] border-collapse text-xs">
        <thead>
          <tr class="bg-gray-50">
            <th class="border border-gray-100 px-3 py-2.5 text-center bg-gray-50 text-gray-500 sticky left-0 z-20 w-24 font-medium">คาบ / เวลา</th>
            ${ae}
          </tr>
        </thead>
        <tbody>${ce}</tbody>
      </table>
    </div>`},Be=m=>{const E=xt(m);return`${m===0?"สัปดาห์นี้":m===1?"สัปดาห์หน้า":`อีก ${m} สัปดาห์`} (${at(E[0])} - ${at(E[5])})`};if(ge(`
    <button onclick="window._stuOpenClass(${s})" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับรายวิชา</button>

    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
      <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
      <p class="text-xs text-gray-400 mb-3">${(x==null?void 0:x.subject_name)??""} · ${Ae(i.class_name)}</p>
      ${u}

      ${D?`
      <div id="schedule-first-gate" class="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <p class="text-sm font-bold text-emerald-800">เลือกคาบว่างของครูก่อน</p>
        <p class="mt-1 text-xs text-emerald-600">ระบบจะเปิดตารางสอนให้เลือกวันและคาบ แล้วค่อยกรอกข้อมูลคำร้องต่อ</p>
      </div>`:""}

      <form id="req-form" class="space-y-4 ${D?"hidden":""}">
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
          <select id="req-col" class="${L}" required>
            <option value="">— เลือกหัวข้อ —</option>
            ${B.map(m=>`<option value="${m.id}">${m.assignment_name} (${m.assignment_type} · เต็ม ${m.max_score})</option>`).join("")}
          </select>
        </div>

        <!-- Schedule grid / manual date -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">วันและคาบที่ขอสอบ <span class="text-red-400">*</span></label>
          ${D?`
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
              <input type="date" id="req-date" class="${I}"
                min="${Ut(new Date)}" required />
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1">คาบที่ขอสอบ</label>
              <select id="req-period-sel" class="${L}" required>
                <option value="">— เลือกคาบ —</option>
                ${k.map(m=>`<option value="${m.period_no}">คาบ ${m.period_no} (${m.start_time.slice(0,5)}–${m.end_time.slice(0,5)})</option>`).join("")}
              </select>
            </div>
          </div>
          `}
        </div>

        <!-- เหตุผล (แสดงเมื่อสอบย้อนหลัง) -->
        <div id="req-reason-wrap" class="hidden">
          <label class="block text-sm font-medium text-gray-700 mb-1.5">เหตุผลที่ขาดสอบ <span class="text-red-400">*</span></label>
          <textarea id="req-reason" rows="3" class="${I} resize-none"
            placeholder="ระบุเหตุผลที่ขาดสอบ..."></textarea>
        </div>

        <button type="submit" id="req-submit"
          class="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm
                 hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
          ยื่นคำร้อง
        </button>
      </form>
    </div>
    ${D?`
      <div id="teacher-schedule-modal" class="hidden fixed inset-0 z-[120] bg-black/50 p-4 items-center justify-center">
        <div class="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-5">
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex items-start gap-3 min-w-0">
              <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center overflow-hidden flex-shrink-0 font-bold shadow-sm">
                ${_!=null&&_.image_url?`<img src="${_.image_url}" class="w-full h-full object-cover" alt="รูปครูผู้สอน"/>`:`<span>${X}</span>`}
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-gray-800">เลือกคาบว่างของครู</h3>
                <p class="text-xs text-gray-500 mt-0.5 truncate">${O} · ${(x==null?void 0:x.subject_name)??""}</p>
                <p class="text-[11px] text-gray-400 mt-0.5 truncate">นักเรียน ${(e==null?void 0:e.full_name)??"—"} · รหัส ${(e==null?void 0:e.student_code)??"—"} · ห้อง ${z}</p>
              </div>
            </div>
            <button type="button" id="close-schedule-modal"
              class="w-9 h-9 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600">×</button>
          </div>
          <div class="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p class="text-[11px] text-emerald-600 font-medium">กรุณาเลือกคาบว่างก่อนกรอกคำร้อง · ช่องว่างที่ไม่ถูกล็อกเลือกได้</p>
            <select id="schedule-week-select"
              class="border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200">
              ${[0,1,2,3,4].map(m=>`<option value="${m}">${Be(m)}</option>`).join("")}
            </select>
          </div>
          <div id="schedule-grid-wrap">${Te(0)}</div>
          <p class="text-[11px] text-gray-400 mt-3">ระบบจะนำวันของสัปดาห์ที่เลือกและคาบที่เลือกไปเติมในคำร้องให้อัตโนมัติ</p>
        </div>
      </div>`:""}
  `),document.querySelectorAll('input[name="req_type"]').forEach(m=>{m.addEventListener("change",()=>{var M;const E=document.getElementById("req-reason-wrap"),P=m.value==="สอบย้อนหลัง";E.classList.toggle("hidden",!P),(M=document.getElementById("req-reason"))==null||M.toggleAttribute("required",P)})}),D){const m=document.getElementById("teacher-schedule-modal");(ve=document.getElementById("open-schedule-modal"))==null||ve.addEventListener("click",()=>{m==null||m.classList.remove("hidden"),m==null||m.classList.add("flex")}),(d=document.getElementById("close-schedule-modal"))==null||d.addEventListener("click",()=>{var P;if(!Y){(P=window._stuOpenClassTab)==null||P.call(window,s,"requests");return}m==null||m.classList.add("hidden"),m==null||m.classList.remove("flex")}),m==null||m.addEventListener("click",P=>{P.target===m&&Y&&(m.classList.add("hidden"),m.classList.remove("flex"))});const E=()=>{document.querySelectorAll(".sched-period-btn:not([disabled])").forEach(P=>{P.addEventListener("click",()=>{var fe,ye;const M=parseInt(P.dataset.period),w=parseInt(P.dataset.day),K=parseInt(P.dataset.weekOffset??le),ce=xt(K)[w];Y={period_no:M,day_of_week:w,date:ce,week_offset:K},document.getElementById("req-date").value=Re(ce),document.getElementById("req-period-hidden").value=M;const te=document.getElementById("period-summary"),we=document.getElementById("period-summary-text");te==null||te.classList.remove("hidden"),we&&(we.textContent=`คาบ ${M} วัน${ot[w]??""} ${at(ce)}`);const se=document.getElementById("schedule-picker-label");se&&(se.textContent=`เลือกคาบ ${M} วัน${ot[w]??""} ${at(ce)} แล้ว`),(fe=document.getElementById("schedule-first-gate"))==null||fe.classList.add("hidden"),(ye=document.getElementById("req-form"))==null||ye.classList.remove("hidden"),document.querySelectorAll(".sched-period-btn").forEach(g=>{g.classList.toggle("ring-2",g===P),g.classList.toggle("ring-emerald-500",g===P),g.classList.toggle("bg-emerald-200",g===P)}),m==null||m.classList.add("hidden"),m==null||m.classList.remove("flex")})})};E(),(h=document.getElementById("schedule-week-select"))==null||h.addEventListener("change",P=>{le=parseInt(P.target.value||"0");const M=document.getElementById("schedule-grid-wrap");M&&(M.innerHTML=Te(le)),E()}),setTimeout(()=>{m==null||m.classList.remove("hidden"),m==null||m.classList.add("flex")},80)}document.getElementById("req-form").addEventListener("submit",async m=>{var ce,te,we,se,fe;m.preventDefault();const E=document.getElementById("req-submit"),P=(ce=document.querySelector('input[name="req_type"]:checked'))==null?void 0:ce.value,M=document.getElementById("req-col").value,w=((te=document.getElementById("req-reason"))==null?void 0:te.value.trim())||null,K=(we=document.getElementById("req-date"))==null?void 0:we.value,ae=D?(se=document.getElementById("req-period-hidden"))==null?void 0:se.value:(fe=document.getElementById("req-period-sel"))==null?void 0:fe.value;if(!P||!M||!K||!ae){if(V("กรุณากรอกข้อมูลให้ครบ","warning"),D&&!ae){V("กรุณาเลือกคาบว่างจากตารางครู","warning");const ye=document.getElementById("teacher-schedule-modal");ye==null||ye.classList.remove("hidden"),ye==null||ye.classList.add("flex")}return}if(P==="สอบย้อนหลัง"&&!w){V("กรุณาระบุเหตุผล","warning");return}E.disabled=!0,E.textContent="กำลังยื่น...";try{await _s({student_id:e.id,class_id:s,assignment_id:parseInt(M),request_type:P,requested_date:K,requested_period_no:parseInt(ae),reason:P==="สอบย้อนหลัง"?w:null,status:"pending"}),V("ยื่นคำร้องสำเร็จ ✅","success"),window._stuOpenClassTab(s,"requests")}catch(ye){V("ยื่นไม่สำเร็จ: "+$e(ye),"error")}finally{E.disabled=!1,E.textContent="ยื่นคำร้อง"}})}async function xr(e,s,r){var le,me,ue,Se,ke,Le,je,Te,Be,ve;const a={mint:{name:"มิ้นต์",bg:"#ecfdf5",border:"#a7f3d0",ink:"#065f46",accent:"#10b981"},rose:{name:"ชมพู",bg:"#fff1f2",border:"#fecdd3",ink:"#9f1239",accent:"#e11d48"},ocean:{name:"ฟ้า",bg:"#eff6ff",border:"#bfdbfe",ink:"#1e40af",accent:"#3b82f6"},violet:{name:"ม่วง",bg:"#f5f3ff",border:"#ddd6fe",ink:"#5b21b6",accent:"#8b5cf6"},amber:{name:"ส้ม",bg:"#fffbeb",border:"#fde68a",ink:"#92400e",accent:"#f59e0b"},slate:{name:"เทา",bg:"#f8fafc",border:"#cbd5e1",ink:"#334155",accent:"#64748b"}};let i=js(e==null?void 0:e.profile_id),u=!1,x=a[i==null?void 0:i.theme_color]?i.theme_color:"mint",b=(i==null?void 0:i.profile_image_path)||null,_=e.image_url||null;const O=Is(e==null?void 0:e.profile_id)?Promise.resolve(null):qs().catch(()=>null),X=(async()=>{if(!(e!=null&&e.can_scan_prayer))return null;try{const{data:d,error:h}=await Ne.rpc("prayer_equipment_access");if(!(!h&&(d==null?void 0:d.can_borrow)===!0))return{enabled:!1};const{data:E,error:P}=await Ne.rpc("prayer_equipment_my_loans"),M=!P&&(E||[]).find(w=>["borrowed","return_pending"].includes(w.status));return{enabled:!0,action:(M==null?void 0:M.status)==="borrowed"?"คืนเครื่องสแกนละหมาด":(M==null?void 0:M.status)==="return_pending"?"ติดตามการคืนเครื่องสแกนละหมาด":"ยืมคืนเครื่องสแกนละหมาด",description:(M==null?void 0:M.status)==="borrowed"?"ถ่ายรูปอุปกรณ์เพื่อส่งคืนเครื่องสแกน":(M==null?void 0:M.status)==="return_pending"?"ส่งหลักฐานแล้ว รอผู้ดูแลยืนยันรับคืน":"สำหรับนักเรียนที่ได้รับสิทธิ์สแกนเท่านั้น"}}catch{return{enabled:!1}}})(),z=d=>_?`<img id="${d}" src="${Fe(_)}" alt="รูปโปรไฟล์ของฉัน" class="h-full w-full object-cover"/>`:`<span id="${d}" style="background:${a[x].accent}" class="flex h-full w-full items-center justify-center select-none text-3xl font-bold text-white">${Fe((e.full_name??"น").charAt(0))}</span>`,U=()=>`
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
      </div>`;ge(`
    <h2 class="font-bold text-gray-800 mb-4">👤 โปรไฟล์ของฉัน</h2>
    <div id="stu-profile-card" style="background:${a[x].bg};border-color:${a[x].border};color:${a[x].ink}" class="rounded-2xl border shadow-md p-4 mb-4 flex flex-col gap-4 relative overflow-hidden min-h-[15rem]">
      <div class="flex w-full items-center gap-4">
        <!-- Specular vertical frame with 3D shadow and sheen -->
        <div class="relative w-[84px] h-[112px] sm:w-24 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-gradient-to-b from-gray-100 to-gray-200 border-2 border-white shadow-[0_8px_16px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.7)] flex items-center justify-center">
          <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/35 pointer-events-none z-10"></div>
          <div class="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none z-20"></div>
          ${z("stu-profile-photo")}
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
          <div class="h-24 w-[72px] flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm">${z("stu-edit-profile-photo")}</div>
          <div class="min-w-0">
            <p class="break-words font-bold text-gray-900">${Fe(e.full_name||"")}</p>
            <p class="mt-1 text-sm text-gray-500">รหัส ${Fe(e.student_code||"—")}</p>
            <input id="stu-profile-photo-input" type="file" accept="image/jpeg,image/png,image/webp" class="hidden" aria-label="เลือกรูปโปรไฟล์ JPG, PNG หรือ WebP ขนาดไม่เกิน 5 MB" />
            <button id="stu-profile-photo-button" type="button" class="mt-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-300">เปลี่ยนรูปโปรไฟล์</button>
            <p class="mt-1 text-[11px] text-gray-500">JPG, PNG หรือ WebP · ไม่เกิน 5 MB</p>
          </div>
        </div>
        <div class="pt-4">
          <h4 class="mb-3 text-sm font-bold text-gray-800">เลือกธีมสีโปรไฟล์</h4>
          <div class="grid grid-cols-3 gap-2.5" role="group" aria-label="เลือกธีมสีโปรไฟล์">
            ${Object.entries(a).map(([d,h])=>`
              <button type="button" data-profile-theme="${d}" aria-pressed="${x===d}" aria-label="ธีม${h.name}" style="border-color:${x===d?h.accent:"#e5e7eb"}" class="relative min-w-0 rounded-xl border-2 bg-white p-2 text-left transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <span class="block rounded-lg border p-2" style="background:${h.bg};border-color:${h.border}">
                  <span class="block h-5 rounded-md" style="background:${h.accent}"></span>
                  <span class="mt-1.5 block h-2.5 rounded-md" style="background:${h.ink}"></span>
                </span>
                <span class="mt-1.5 block truncate text-xs font-semibold text-gray-800">${h.name}</span>
                <span data-theme-check class="${x===d?"":"hidden"} absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white" style="background:${h.accent}" aria-hidden="true">✓</span>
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

    ${U()}

    <button id="stu-logout-btn"
      class="w-full py-3.5 rounded-2xl bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold text-sm
             shadow-md shadow-red-200/60 transition flex items-center justify-center gap-2">
      🚪 ออกจากระบบ
    </button>

    <p class="text-center text-[10px] text-gray-300 mt-4 leading-relaxed">
      พัฒนาโดย <span class="text-gray-400 font-medium">KruHambalWaji</span><br/>
      ปพ.5 ออนไลน์ © 2026 v${ta}
    </p>
  `,r);const n=document.getElementById("stu-profile-edit-modal"),p=()=>r===void 0||r===window._pp5StudentNavigationToken,k=()=>{if(!p())return;const d=document.getElementById("stu-profile-card");if(!d)return;const h=a[x];d.style.background=h.bg,d.style.borderColor=h.border,d.style.color=h.ink;for(const m of["stu-profile-photo","stu-edit-profile-photo"]){const E=document.getElementById(m);E&&(_?E.outerHTML=z(m):E.tagName==="SPAN"&&(E.style.background=h.accent))}n==null||n.querySelectorAll("[data-profile-theme]").forEach(m=>{const E=m.dataset.profileTheme===x;m.setAttribute("aria-pressed",String(E)),m.style.borderColor=E?h.accent:"#e5e7eb";const P=m.querySelector("[data-theme-check]");P==null||P.classList.toggle("hidden",!E),E&&P&&(P.style.background=h.accent)})};b&&kt(e==null?void 0:e.profile_id,b).then(d=>{!d||!p()||b!==(i==null?void 0:i.profile_image_path)||(_=d,k())}).catch(()=>{}),O.then(async d=>{if(!(!d||u||!p())){if(i=d,x=a[d.theme_color]?d.theme_color:"mint",b=d.profile_image_path||null,_=d.profile_image_url||e.image_url||null,b){const h=await kt(e==null?void 0:e.profile_id,b).catch(()=>null);h&&p()?_=h:d.profile_image_url&&fetch(d.profile_image_url).then(m=>m.ok?m.blob():null).then(m=>{!m||!p()||u||b!==d.profile_image_path||Et(e==null?void 0:e.profile_id,d.profile_image_path,m).catch(()=>{})}).catch(()=>{})}k()}}).catch(()=>{}),X.then(d=>{var m;if(!(d!=null&&d.enabled)||!p())return;const h=document.getElementById("stu-prayer-equipment-slot");h&&(h.innerHTML=`<button id="btn-stu-prayer-equipment" type="button" class="flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left text-emerald-900 shadow-sm transition hover:bg-emerald-100 active:scale-[0.99]"><span class="flex min-w-0 items-center gap-3"><span class="text-2xl" aria-hidden="true">📦</span><span><span class="block text-sm font-bold">${d.action}</span><span class="mt-0.5 block text-xs text-emerald-800">${d.description}</span></span></span><span class="text-xl" aria-hidden="true">›</span></button>`,(m=h.querySelector("#btn-stu-prayer-equipment"))==null||m.addEventListener("click",()=>{var E;return(E=window._stuNav)==null?void 0:E.call(window,"prayer_equipment")}))}).catch(()=>{}),(le=document.getElementById("btn-stu-my-certificates-profile"))==null||le.addEventListener("click",()=>ts(e));const B=document.getElementById("btn-stu-edit-profile"),f=()=>{n==null||n.classList.add("hidden"),n==null||n.classList.remove("flex"),n==null||n.setAttribute("aria-hidden","true"),B==null||B.focus()};B==null||B.addEventListener("click",()=>{var d;n==null||n.classList.remove("hidden"),n==null||n.classList.add("flex"),n==null||n.setAttribute("aria-hidden","false"),(d=document.getElementById("btn-close-stu-profile-edit"))==null||d.focus()}),(me=document.getElementById("btn-close-stu-profile-edit"))==null||me.addEventListener("click",f),(ue=document.getElementById("btn-done-stu-profile-edit"))==null||ue.addEventListener("click",f),n==null||n.addEventListener("click",d=>{d.target===n&&f()}),n==null||n.addEventListener("keydown",d=>{d.key==="Escape"&&f()}),(Se=document.getElementById("stu-profile-photo-button"))==null||Se.addEventListener("click",()=>{var d;return(d=document.getElementById("stu-profile-photo-input"))==null?void 0:d.click()}),(ke=document.getElementById("stu-profile-photo-input"))==null||ke.addEventListener("change",async d=>{var P;const h=(P=d.currentTarget.files)==null?void 0:P[0];if(!h)return;const m=document.getElementById("stu-profile-photo-button"),E=b;m.disabled=!0,m.textContent="กำลังบันทึกรูป…";try{const M=await Cs(h);try{await Lt({profileImagePath:M})}catch(w){throw await jt(M).catch(()=>{}),w}b=M,_=URL.createObjectURL(h),Et(e==null?void 0:e.profile_id,M,h).catch(()=>{}),u=!0;for(const w of["stu-profile-photo","stu-edit-profile-photo"]){const K=document.getElementById(w);K&&(K.outerHTML=z(w))}E&&E!==M&&await jt(E).catch(()=>{}),V("เปลี่ยนรูปโปรไฟล์แล้ว","success")}catch(M){V(`เปลี่ยนรูปไม่สำเร็จ: ${$e(M)}`,"error")}finally{m.disabled=!1,m.textContent="เปลี่ยนรูปโปรไฟล์",d.currentTarget.value=""}}),document.querySelectorAll("[data-profile-theme]").forEach(d=>d.addEventListener("click",async()=>{const h=d.dataset.profileTheme;if(!a[h]||h===x)return;const m=x;d.disabled=!0;try{await Lt({themeColor:h}),u=!0,x=h;const E=document.getElementById("stu-profile-card");E.style.background=a[h].bg,E.style.borderColor=a[h].border,E.style.color=a[h].ink;for(const P of["stu-profile-photo","stu-edit-profile-photo"]){const M=document.getElementById(P);(M==null?void 0:M.tagName)==="SPAN"&&(M.style.background=a[h].accent)}n==null||n.querySelectorAll("[data-profile-theme]").forEach(P=>{const M=P.dataset.profileTheme===h;P.setAttribute("aria-pressed",String(M)),P.style.borderColor=M?a[h].accent:"#e5e7eb";const w=P.querySelector("[data-theme-check]");w==null||w.classList.toggle("hidden",!M),M&&w&&(w.style.background=a[h].accent)}),V(`เปลี่ยนธีมเป็น${a[h].name}แล้ว`,"success")}catch(E){x=m,V(`บันทึกสีไม่สำเร็จ: ${$e(E)}`,"error")}finally{d.disabled=!1}})),(Le=document.getElementById("btn-stu-attendance-checkin"))==null||Le.addEventListener("click",()=>ca(e)),(je=document.getElementById("btn-stu-leave-request"))==null||je.addEventListener("click",()=>os(e)),(Te=document.getElementById("btn-stu-contact-admin"))==null||Te.addEventListener("click",()=>{var d;(d=window._openFeedbackWidget)==null||d.call(window)}),(Be=document.getElementById("btn-stu-pw-reset"))==null||Be.addEventListener("click",()=>{D()});function D(){var h;(h=document.getElementById("pw-choice-modal"))==null||h.remove();const d=document.createElement("div");d.id="pw-choice-modal",d.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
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
      </div>`,document.body.appendChild(d),d.addEventListener("click",m=>{m.target===d&&d.remove()}),d.querySelector("#pwc-cancel").addEventListener("click",()=>d.remove()),d.querySelector("#pwc-self").addEventListener("click",()=>{d.remove(),L()}),d.querySelector("#pwc-admin").addEventListener("click",()=>{d.remove(),I(e)})}function I(d){var we;(we=document.getElementById("stu-password-reset-request-modal"))==null||we.remove();const h=document.createElement("div");h.id="stu-password-reset-request-modal",h.className="fixed inset-0 z-[500] overflow-y-auto bg-white sm:flex sm:items-center sm:justify-center sm:bg-black/60 sm:p-4",h.innerHTML=`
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
      </div>`,document.body.appendChild(h);let m="self",E=d;const P=h.querySelector("[data-request-code]"),M=h.querySelector("[data-request-preview]"),w=h.querySelector("[data-request-warning]"),K=h.querySelector("[data-request-result]"),ae=h.querySelector("[data-request-submit]"),ce=()=>{const se=E;if(!se){M.classList.add("hidden"),M.innerHTML="";return}const fe=se.image_url||se.photo_url;M.classList.remove("hidden"),M.innerHTML=`<div class="flex items-center gap-3">${fe?`<img src="${J(fe)}" alt="" class="h-16 w-14 rounded-xl border border-gray-200 object-cover">`:`<div class="grid h-16 w-14 place-items-center rounded-xl bg-indigo-50 font-bold text-indigo-600">${J((se.full_name||"?").charAt(0))}</div>`}<div><p class="font-bold text-gray-800">${J(se.full_name||"")}</p><p class="text-sm text-gray-500">${J(se.student_code||"")} · ${J(se.main_room||se.religion_room||"—")}</p></div></div>`},te=se=>{m=se,h.querySelectorAll("[data-request-kind]").forEach(fe=>{const ye=fe.dataset.requestKind===se;fe.className=`rounded-xl border px-3 py-3 text-sm font-semibold ${ye?"border-indigo-300 bg-indigo-50 text-indigo-700":"border-gray-200 text-gray-500"}`}),se==="self"?(E=d,P.value=d.student_code||"",P.readOnly=!0,w.textContent="ครูจะรีเซ็ตรหัสของคุณหลังตรวจสอบตัวตนต่อหน้า และจะแจ้งรหัสชั่วคราวให้คุณโดยตรง",h.querySelector("[data-request-search]").classList.add("hidden")):(E=null,P.value="",P.readOnly=!1,w.textContent="คุณต้องพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาด้วยตนเอง ครูจะยืนยันความยินยอมก่อนรีเซ็ต และจะบอกรหัสใหม่กับเพื่อนโดยตรง",h.querySelector("[data-request-search]").classList.remove("hidden")),K.classList.add("hidden"),ce()};h.querySelectorAll("[data-request-kind]").forEach(se=>se.addEventListener("click",()=>te(se.dataset.requestKind))),h.querySelector("[data-request-close]").addEventListener("click",()=>h.remove()),h.querySelector("[data-request-search]").addEventListener("click",async()=>{const se=P.value.trim();if(!se){V("กรุณากรอกรหัสนักเรียนของเพื่อน","warning");return}try{if(E=await gt(se),!E)throw new Error("ไม่พบนักเรียนรหัสนี้");ce()}catch(fe){V($e(fe)||"ค้นหานักเรียนไม่สำเร็จ","error")}}),ae.addEventListener("click",async()=>{if(!E||P.value.trim()!==String(E.student_code)){V(m==="friend"?"กรุณาค้นหาเพื่อนก่อนส่งคำขอ":"ตรวจสอบรหัสนักเรียนไม่สำเร็จ","warning");return}ae.disabled=!0,ae.textContent="กำลังส่งคำขอ...";try{await Ys(P.value,m),K.className="rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-800",K.textContent=m==="friend"?"ส่งคำขอแล้ว กรุณาพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและความยินยอม":"ส่งคำขอแล้ว กรุณามาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและรับรหัสชั่วคราว",K.classList.remove("hidden"),ae.textContent="ส่งคำขอแล้ว"}catch(se){V(`ส่งคำขอไม่สำเร็จ: ${$e(se)}`,"error"),ae.disabled=!1,ae.textContent="ส่งคำขอให้ครูที่ปรึกษา"}}),te("self")}function L(){var h;(h=document.getElementById("self-pw-modal"))==null||h.remove();const d=document.createElement("div");d.id="self-pw-modal",d.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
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
      </div>`,document.body.appendChild(d),d.addEventListener("click",m=>{m.target===d&&d.remove()}),d.querySelector("#self-pw-close").addEventListener("click",()=>d.remove()),d.querySelector("#btn-stu-save-pw").addEventListener("click",async()=>{const m=d.querySelector("#btn-stu-save-pw"),E=d.querySelector("#stu-new-pw").value,P=d.querySelector("#stu-new-pw-confirm").value,M=d.querySelector("#stu-pw-msg"),w=(K,ae)=>{M.className=`text-xs text-center py-2.5 rounded-xl ${ae?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,M.textContent=K,M.classList.remove("hidden")};if(!E||E.length<6){w("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",!0);return}if(E!==P){w("รหัสผ่านทั้งสองช่องไม่ตรงกัน",!0);return}m.disabled=!0,m.textContent="กำลังบันทึก...",M.classList.add("hidden");try{const{error:K}=await Ne.auth.updateUser({password:E});if(K)throw K;w("เปลี่ยนรหัสผ่านสำเร็จแล้ว ✅",!1),d.querySelector("#stu-new-pw").value="",d.querySelector("#stu-new-pw-confirm").value=""}catch(K){w("ไม่สำเร็จ: "+$e(K),!0)}finally{m.disabled=!1,m.textContent="บันทึกรหัสผ่านใหม่"}})}(ve=document.getElementById("stu-logout-btn"))==null||ve.addEventListener("click",()=>{var h;(h=document.getElementById("stu-logout-confirm"))==null||h.remove();const d=document.createElement("div");d.id="stu-logout-confirm",d.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",d.innerHTML=`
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
      </div>`,document.body.appendChild(d),d.querySelector("#stu-logout-cancel").addEventListener("click",()=>d.remove()),d.addEventListener("click",m=>{m.target===d&&d.remove()}),d.querySelector("#stu-logout-confirm-btn").addEventListener("click",s)}),document.getElementById("btn-show-my-leave").addEventListener("click",()=>{_t(e)});const Y=()=>{var h,m;(h=document.getElementById("qr-request-confirm"))==null||h.remove(),(m=document.getElementById("qr-request-existing"))==null||m.remove();const d=document.createElement("div");d.id="qr-request-existing",d.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <h3 class="text-base font-bold text-gray-800">คุณเคยแจ้งขอทำบัตรแล้ว</h3>
        <p class="text-sm text-gray-600 leading-relaxed">กรุณารอแอดมินดำเนินการ และติดตามข้อความตอบกลับในหน้าข้อความเพื่อมารับ QR Code</p>
        <div class="flex gap-2">
          <button id="qr-request-existing-close" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
          <button id="qr-request-existing-messages" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ไปที่ข้อความ</button>
        </div>
      </div>`,document.body.appendChild(d),d.addEventListener("click",E=>{E.target===d&&d.remove()}),d.querySelector("#qr-request-existing-close").addEventListener("click",()=>d.remove()),d.querySelector("#qr-request-existing-messages").addEventListener("click",()=>{var E;d.remove(),(E=window._openFeedbackWidget)==null||E.call(window,void 0,void 0,"history")})};document.getElementById("btn-request-qr-card").addEventListener("click",async()=>{var h;try{if(await $t(e.id)){Y();return}}catch(m){V("ตรวจสอบคำขอเดิมไม่สำเร็จ: "+$e(m),"error");return}(h=document.getElementById("qr-request-confirm"))==null||h.remove();const d=document.createElement("div");d.id="qr-request-confirm",d.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <p class="text-sm text-gray-700 leading-relaxed">ต้องการแจ้งขอทำบัตร QR Code ใหม่จริงๆ ใช่ไหม?<br><span class="text-xs text-gray-400">แอดมิน/ครูจะพิมพ์บัตรให้แล้วนัดให้มารับที่ห้องธุรการ</span></p>
        <div class="flex gap-2">
          <button id="qr-request-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="qr-request-ok" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ยืนยัน</button>
        </div>
      </div>`,document.body.appendChild(d),d.addEventListener("click",m=>{m.target===d&&d.remove()}),d.querySelector("#qr-request-cancel").addEventListener("click",()=>d.remove()),d.querySelector("#qr-request-ok").addEventListener("click",async()=>{const m=d.querySelector("#qr-request-ok");m.disabled=!0,m.textContent="กำลังส่ง...";try{if(await $t(e.id)){Y();return}await is({studentId:e.id,profileId:e.profile_id,senderName:e.full_name}),cs({title:"🎫 มีคำขอทำบัตร QR Code ใหม่",body:`${e.full_name||"นักเรียน"} (${e.student_code||""}) แจ้งขอทำบัตร QR Code`,url:"teacher.html?view=student-qr-print&tab=requests"}),d.remove(),V("แจ้งขอทำบัตรแล้ว รอแอดมิน/ครูดำเนินการนะครับ 🙏","success")}catch(E){if((E==null?void 0:E.code)==="23505"||String((E==null?void 0:E.message)??"").includes("QR_REISSUE_REQUEST_ALREADY_OPEN")){Y();return}m.disabled=!1,m.textContent="ยืนยัน",V("ส่งไม่สำเร็จ: "+$e(E),"error")}})}),document.getElementById("btn-show-my-qr").addEventListener("click",async()=>{var ye;const d=window._pp5SystemCfg??await Qe().catch(()=>({})),h=parseInt(d.studentQrDailyLimit||"3",10),m=parseInt(d.studentQrExpirySeconds||"60",10),E=`qr_generation_logs_${e.id}`,P=Re(new Date);let M=JSON.parse(localStorage.getItem(E)||"null");if((!M||M.date!==P)&&(M={date:P,count:0}),M.count>=h){V(`คุณสร้าง QR Code ครบโควต้า ${h} ครั้งของวันนี้แล้ว ⚠️`,"warning");return}M.count+=1,localStorage.setItem(E,JSON.stringify(M)),(ye=document.getElementById("student-qr-modal"))==null||ye.remove();const w=document.createElement("div");w.id="student-qr-modal",w.className="fixed inset-0 z-[300] bg-white flex flex-col items-center justify-center p-6 animate-fade",w.innerHTML=`
      <div class="text-center w-full max-w-sm">
        <div class="mb-5">
          <h3 class="text-2xl font-bold text-gray-800">🎫 QR Code ของฉัน</h3>
          <p class="text-sm font-semibold text-emerald-600 mt-1">${e.full_name}</p>
          <p class="text-xs text-gray-400 mt-0.5">รหัส: ${e.student_code} · ห้อง: ${Ae(e.main_room)}</p>
        </div>
        
        <div class="relative w-64 h-64 mx-auto mb-6 bg-gray-50 border border-gray-100 rounded-3xl flex items-center justify-center shadow-inner">
          <canvas id="student-qr-canvas" class="w-56 h-56 object-contain"></canvas>
        </div>

        <div class="mb-8 px-4">
          <div class="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mb-2.5">
            <div id="qr-timer-bar" class="bg-emerald-500 h-full w-full transition-all duration-1000 ease-linear"></div>
          </div>
          <p class="text-xs font-semibold text-gray-500">QR Code จะหมดอายุและปิดตัวลงใน <span id="qr-timer-sec" class="text-emerald-600 font-bold text-sm">${m}</span> วินาที</p>
          <p class="text-[10px] text-gray-400 mt-1">(สิทธิ์การสร้างวันนี้เหลือ: ${h-M.count} / ${h} ครั้ง)</p>
        </div>

        <button id="btn-close-qr" class="w-full py-3.5 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          ✕ ปิดหน้าจอ
        </button>
      </div>`,document.body.appendChild(w);const K=w.querySelector("#student-qr-canvas"),ae=Math.floor(Date.now()/1e3),ce=`SQ:${e.student_code}:${ae}`;try{await sa.toCanvas(K,ce,{width:220,margin:1.5,color:{dark:"#111827",light:"#FFFFFF"}})}catch(g){console.error("Failed to draw QR Code:",g),V("สร้าง QR Code ไม่สำเร็จ","error"),w.remove();return}let te=m;const we=w.querySelector("#qr-timer-bar"),se=w.querySelector("#qr-timer-sec"),fe=setInterval(()=>{te-=1,se&&(se.textContent=te),we&&(we.style.width=`${te/m*100}%`),te<=0&&(clearInterval(fe),w.remove(),V("QR Code หมดอายุและปิดตัวลงแล้ว ⏱","info"))},1e3);w.querySelector("#btn-close-qr").addEventListener("click",()=>{clearInterval(fe),w.remove()})})}const Ma={safe:{border:"border-emerald-400",badgeBg:"bg-emerald-50",badgeText:"text-emerald-700",label:"🟢 ปกติ"},warning:{border:"border-amber-400",badgeBg:"bg-amber-50",badgeText:"text-amber-700",label:"🟠 เสี่ยง"},danger:{border:"border-red-500",badgeBg:"bg-red-50",badgeText:"text-red-700",label:"🔴 โดนตัดสิทธิ์"}};function _t(e){var a;(a=document.getElementById("student-leave-modal"))==null||a.remove();const s=document.createElement("div");s.id="student-leave-modal",s.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 border-transparent transition-colors",s.innerHTML=`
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
  `,document.body.appendChild(s);const r=()=>{s._leaveTimer&&clearInterval(s._leaveTimer),s.remove()};s.querySelector("#btn-leave-modal-close").addEventListener("click",r),Da(e,s)}function Na(e,s){e.querySelectorAll(".leave-tab-btn").forEach(r=>{const a=r.dataset.leaveTab===s;r.className=`leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition ${a?"text-indigo-600 border-indigo-600":"text-gray-400 border-transparent hover:text-gray-600"}`})}async function Da(e,s){const r=s.querySelector("#student-leave-body");let a="permit";try{const[i,u,x]=await Promise.all([Gt(e.id),Os(e.id),Vt(e.id)]),b=u.filter(n=>n.status==="overdue").length,_=b>=3?"danger":b>=1?"warning":"safe",O=Ma[_],X=()=>{var k,B,f,D;let n="";const p=x.map(I=>{var Y,le,me;const L=((le=(Y=I.classes)==null?void 0:Y.master_subjects)==null?void 0:le.subject_name)||((me=I.classes)==null?void 0:me.class_name)||"ห้องเรียน";return`<div class="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-3">
          <div class="min-w-0"><p class="text-xs font-bold text-indigo-800">🕒 รอครูอนุมัติ · ${J(L)}</p>
            <p class="mt-1 text-[11px] text-indigo-600">คำขอจองโควต้าไว้แล้ว ระบบเรียงคิวตามเวลาที่ส่ง</p></div>
          <button type="button" data-cancel-pending-room-leave="${J(I.id)}" class="shrink-0 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100">ยกเลิกคิว</button>
        </div>`}).join("");if(i){const I=((B=(k=i.classes)==null?void 0:k.master_subjects)==null?void 0:B.subject_name)||((f=i.classes)==null?void 0:f.class_name)||"—";n=`
          <div id="student-leave-active-card" class="rounded-2xl border border-amber-200 bg-amber-50 p-4 transition-colors">
            <div class="flex items-center justify-between mb-1">
              <span id="student-leave-active-label" class="text-xs font-bold text-amber-700">🚪 กำลังออกนอกห้องอยู่</span>
              <span id="student-leave-active-timer" class="font-mono text-sm font-extrabold text-amber-700">--:--</span>
            </div>
            <p id="student-leave-active-detail" class="text-xs text-amber-800">${J(I)} · เหตุผล: ${J(i.reason)}</p>
            <p id="student-leave-active-teacher" class="text-[11px] text-amber-600 mt-1">ครูผู้อนุญาต: ${J(((D=i.teachers)==null?void 0:D.full_name)||"—")}</p>
          </div>
        `}return`
        <div class="rounded-2xl ${O.badgeBg} border ${O.border} px-4 py-3 flex items-center justify-between">
          <div>
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">สถานะปัจจุบัน</p>
            <p class="text-sm font-extrabold ${O.badgeText} mt-0.5">${O.label}</p>
          </div>
          <div class="text-right">
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">เลยเวลา/ไม่กลับ</p>
            <p class="text-sm font-extrabold ${O.badgeText} mt-0.5">${b}/3 ครั้ง</p>
          </div>
        </div>
        ${p}
        ${n}
        <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 leading-relaxed">
          ⚠️ <strong>ข้อควรระวัง:</strong> เมื่อได้รับอนุญาตออกนอกห้องแล้ว นักเรียนต้อง<strong>กลับเข้าห้องให้ทันเวลาที่กำหนดทุกครั้ง</strong>
          หากไม่กลับเข้าห้อง หรือกลับไม่ทันเวลา สะสมครบ <strong>3 ครั้ง</strong> จะถูก<strong>ระงับสิทธิ์การขออนุญาตออกนอกห้อง</strong>
          และระบบจะ<strong>หักคะแนนความประพฤติ</strong>ในระบบดูแลนักเรียน
        </div>
        <button type="button" id="btn-student-room-leave-request" ${i?"disabled":""}
          class="w-full rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-sm transition ${i?"bg-gray-300 cursor-not-allowed":"bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]"}">
          📝 ขออนุญาตออกจากห้อง
        </button>
      `},z=()=>`
        <div>
          <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ประวัติการขอออกนอกห้องทั้งหมด</p>
          <div class="rounded-2xl border border-gray-100 overflow-hidden">
            ${u.length?u.map(p=>{var I,L,Y;const k=((L=(I=p.classes)==null?void 0:I.master_subjects)==null?void 0:L.subject_name)||((Y=p.classes)==null?void 0:Y.class_name)||"—",B=p.status==="active"?"🚪 กำลังออก":p.status==="overdue"?"⛔ เลยเวลา":"✅ กลับแล้ว",f=p.status==="active"?"text-amber-600":p.status==="overdue"?"text-red-600":"text-emerald-600",D=new Date(p.created_at).toLocaleString("th-TH",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"});return`
              <div class="px-3 py-2.5 border-b border-gray-50 last:border-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-gray-700">${J(k)}</span>
                  <span class="text-[10px] font-bold ${f}">${B}</span>
                </div>
                <p class="text-[11px] text-gray-400 mt-0.5">${D} · ${J(p.reason)} · ${p.allowed_duration} นาที</p>
              </div>
            `}).join(""):'<p class="text-xs text-gray-400 text-center py-6">ยังไม่มีประวัติการขอออกนอกห้อง</p>'}
          </div>
        </div>
      `,U=()=>{var n;if(r.innerHTML=a==="permit"?X():z(),Na(s,a),s.className=`fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 transition-colors ${a==="permit"?O.border:"border-transparent"}`,a==="permit"&&i){const p=r.querySelector("#student-leave-active-card"),k=r.querySelector("#student-leave-active-label"),B=r.querySelector("#student-leave-active-timer"),f=r.querySelector("#student-leave-active-detail"),D=r.querySelector("#student-leave-active-teacher"),I=()=>{const L=Zs(i.created_at,i.allowed_duration);B&&(B.textContent=L.timerText),L.isOverdue&&p&&!p.classList.contains("bg-red-50")&&(p.classList.remove("border-amber-200","bg-amber-50"),p.classList.add("border-red-200","bg-red-50","animate-pulse"),k&&(k.textContent="⛔ เลยเวลา",k.classList.replace("text-amber-700","text-red-700")),B&&B.classList.replace("text-amber-700","text-red-700"),f&&f.classList.replace("text-amber-800","text-red-800"),D&&D.classList.replace("text-amber-600","text-red-600")),L.isBeyondLimit&&p&&p.classList.remove("animate-pulse")};I(),s._leaveTimer=setInterval(I,1e3)}(n=r.querySelector("#btn-student-room-leave-request"))==null||n.addEventListener("click",()=>{Aa(e,s)}),r.querySelectorAll("[data-cancel-pending-room-leave]").forEach(p=>p.addEventListener("click",async()=>{p.disabled=!0;try{await Wt(p.dataset.cancelPendingRoomLeave),V("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success"),s._leaveTimer&&clearInterval(s._leaveTimer),s.remove(),_t(e)}catch(k){p.disabled=!1,V($e(k)||"ยกเลิกคำขอไม่สำเร็จ","error")}}))};s.querySelectorAll(".leave-tab-btn").forEach(n=>{n.addEventListener("click",()=>{s._leaveTimer&&clearInterval(s._leaveTimer),a=n.dataset.leaveTab,U()})}),U()}catch(i){r.innerHTML=`<p class="text-xs text-red-500 text-center py-6">โหลดข้อมูลไม่สำเร็จ: ${J($e(i))}</p>`}}async function Aa(e,s){var i,u;(i=document.getElementById("student-room-leave-request-modal"))==null||i.remove();const r=document.createElement("div");r.id="student-room-leave-request-modal",r.className="fixed inset-0 z-[360] flex items-center justify-center bg-black/50 p-4",r.innerHTML=`
    <section class="max-h-[85dvh] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h3 class="font-bold text-gray-800">📝 ขออนุญาตออกจากห้อง</h3><p class="mt-1 text-xs text-gray-500">คำขอจะจองโควต้าไว้ตามลำดับที่ส่ง</p></div>
        <button type="button" data-room-leave-close class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
      </header>
      <div data-room-leave-classes class="max-h-[65dvh] space-y-3 overflow-y-auto p-4"><p class="py-6 text-center text-sm text-gray-400">กำลังตรวจสอบคาบเรียน...</p></div>
    </section>`,document.body.append(r),(u=r.querySelector("[data-room-leave-close]"))==null||u.addEventListener("click",()=>r.remove());const a=r.querySelector("[data-room-leave-classes]");try{const[{linked:x=[]},b,_,O]=await Promise.all([Qt(e.id),Vt(e.id),Gt(e.id),Qe().catch(()=>({}))]);if(_){a.innerHTML='<p class="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">ขณะนี้คุณได้รับอนุญาตให้ออกจากห้องอยู่แล้ว</p>';return}const X=new Date,z=X.getHours()*60+X.getMinutes(),U=x.filter(p=>{var I,L,Y,le,me;if(O.academicYear&&Number((I=p.cls)==null?void 0:I.academic_year)!==Number(O.academicYear)||O.semester&&Number((L=p.cls)==null?void 0:L.semester)!==Number(O.semester))return!1;const k=String(((Y=p.period)==null?void 0:Y.start_time)??"").slice(0,5).split(":").map(Number),B=String(((le=p.actualEndPeriod)==null?void 0:le.end_time)??((me=p.period)==null?void 0:me.end_time)??"").slice(0,5).split(":").map(Number);if(k.length!==2||B.length!==2||!k.every(Number.isFinite)||!B.every(Number.isFinite))return!1;const f=k[0]*60+k[1],D=B[0]*60+B[1];return z>=f&&z<D});if(!U.length){a.innerHTML='<p class="rounded-2xl bg-gray-50 p-4 text-center text-sm leading-relaxed text-gray-600">ไม่พบคาบเรียนที่กำลังสอนในขณะนี้ กรุณาส่งคำขอระหว่างคาบเรียนที่มีตารางสอนในระบบ</p>';return}const n=await Promise.all(U.map(async p=>{var me,ue;const k=p.cls;if(!(k!=null&&k.id))return"";const B=await Fs(k.id),f=b.find(Se=>Number(Se.class_id)===Number(k.id)),D=((me=k.master_subjects)==null?void 0:me.subject_name)||k.class_name||"ห้องเรียน",I=Number(B.pending)||0,L=Number(B.active)||0,Y=B.can_request===!0&&!f,le=f?"ยกเลิกคำขอที่รออยู่":Y?"ส่งคำขอและเข้าคิว":"โควต้าถูกจองครบแล้ว";return`<article class="rounded-2xl border border-gray-200 p-4">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${J(D)}</p><p class="mt-1 text-xs text-gray-500">คาบ ${J(((ue=p.sched)==null?void 0:ue.period_no)??"")} · ห้อง ${J(k.class_name??"—")}</p></div>
          <span class="whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">ออก ${L} · รอ ${I} / ${Number(B.max_active)||0}</span>
        </div>
        ${f?'<p class="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">คำขอของคุณอยู่ในคิวแล้ว ครูจะพิจารณาตามลำดับที่ส่ง</p>':""}
        <button type="button" data-room-leave-action data-class-id="${Number(k.id)}" data-request-id="${J((f==null?void 0:f.id)??"")}" ${!Y&&!f?"disabled":""}
          class="mt-3 w-full rounded-xl px-4 py-2.5 text-xs font-bold transition ${f?"border border-gray-200 bg-white text-gray-700 hover:bg-gray-50":Y?"bg-indigo-600 text-white hover:bg-indigo-700":"cursor-not-allowed bg-gray-100 text-gray-400"}">${le}</button>
      </article>`}));a.innerHTML=n.filter(Boolean).join("")||'<p class="text-center text-sm text-gray-500">ไม่พบข้อมูลห้องเรียนในคาบนี้</p>',a.querySelectorAll("[data-room-leave-action]").forEach(p=>p.addEventListener("click",async()=>{p.disabled=!0;try{p.dataset.requestId?(await Wt(p.dataset.requestId),V("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success")):(await Qs(Number(p.dataset.classId)),V("ส่งคำขอเข้าคิวแล้ว รอครูพิจารณา","success")),r.remove(),s._leaveTimer&&clearInterval(s._leaveTimer),s.remove(),_t(e)}catch(k){V($e(k)||"ดำเนินการไม่สำเร็จ กรุณาลองใหม่","error"),p.disabled=!1}}))}catch(x){a.innerHTML=`<p class="rounded-2xl bg-red-50 p-4 text-sm text-red-700">ตรวจสอบคิวไม่สำเร็จ: ${J($e(x))}</p>`}}const Pa="311508971789-1uqrf0e36knhlp2epsdfk34e12820ef8.apps.googleusercontent.com",Ra="https://isupghduywzqbmnjgtip.supabase.co/functions/v1/google-oauth-redirect";let nt=null;function Ha(){return nt||(nt=new Promise((e,s)=>{var a,i;if((i=(a=window.google)==null?void 0:a.accounts)!=null&&i.id){e();return}const r=document.createElement("script");r.src="https://accounts.google.com/gsi/client",r.async=!0,r.defer=!0,r.onload=()=>e(),r.onerror=()=>s(new Error("โหลดสคริปต์ Google ไม่สำเร็จ")),document.head.appendChild(r)}),nt)}function br(){var a;(a=document.getElementById("stu-email-link-modal"))==null||a.remove();const e=document.createElement("div");e.id="stu-email-link-modal",e.className="fixed inset-0 z-[210] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",e.innerHTML=`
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
    </div>`,document.body.appendChild(e);const s=(i,u)=>{const x=e.querySelector("#sel-msg");x.className=`text-xs text-center py-2.5 rounded-xl ${u?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,x.textContent=i,x.classList.remove("hidden")},r=async(i,u,x)=>{u&&(u.disabled=!0);try{await zt(i),s(`เชื่อมอีเมล ${i} สำเร็จแล้ว ✅`,!1),setTimeout(()=>e.remove(),1200)}catch(b){s("ไม่สำเร็จ: "+$e(b),!0),u&&(u.disabled=!1,u.textContent=x)}};Ha().then(()=>{window.google.accounts.id.initialize({client_id:Pa,ux_mode:"redirect",login_uri:Ra}),window.google.accounts.id.renderButton(e.querySelector("#sel-google-btn"),{type:"standard",theme:"outline",size:"large",text:"continue_with",width:300})}).catch(()=>{e.querySelector("#sel-google-status").textContent="ไม่สามารถโหลดปุ่ม Google ได้ในขณะนี้ — พิมพ์อีเมลด้านล่างแทนได้เลยครับ",e.querySelector("#sel-google-status").classList.remove("hidden")}),e.querySelector("#sel-later").addEventListener("click",()=>e.remove()),e.addEventListener("click",i=>{i.target===e&&e.remove()}),e.querySelector("#sel-save").addEventListener("click",async()=>{const i=e.querySelector("#sel-save"),u=e.querySelector("#sel-email").value.trim(),x=e.querySelector("#sel-email-confirm").value.trim();if(!u||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u)){s("กรุณากรอกอีเมลให้ถูกต้อง",!0);return}if(u!==x){s("อีเมลทั้งสองช่องไม่ตรงกัน",!0);return}i.textContent="กำลังบันทึก...",await r(u,i,"เชื่อมอีเมล")})}async function gr(e){try{await zt(e),V(`เชื่อมอีเมล ${e} สำเร็จแล้ว ✅`,"success")}catch(s){V("เชื่อมอีเมลไม่สำเร็จ: "+$e(s),"error")}}const Dt={success:{male:"prayer-scan-success.wav",female:"prayer-scan-success-female.wav"},error:{male:"prayer-scan-error.wav",female:"prayer-scan-error-female.wav"},duplicate:{male:"prayer-scan-duplicate.wav",female:"prayer-scan-duplicate-female.wav"}},At={};function Pe(e="success",s=null){try{const r=Dt[e]?e:"error",a=s==="หญิง"?"female":"male",i=`${r}_${a}`;let u=At[i];if(!u){const x="/pp5online/";u=new Audio(`${x}sounds/${Dt[r][a]}`),At[i]=u}u.currentTime=0,u.volume=1,u.play().catch(x=>console.warn("Play scan sound failed:",x))}catch(r){console.error("Play scan sound failed",r)}}function ht(e,s){const a=ns(s==null?void 0:s.semester_start,[]).find(i=>i.days.some(u=>u.ds===e));return a?a.n:1}async function fr(e,s={}){var re,he;if((s==null?void 0:s.prayerType)==="asr"){const{renderAsrPrayerView:o}=await bt(async()=>{const{renderAsrPrayerView:$}=await import("./asr-prayer.js_v_10.22-DWtLsGBv.js");return{renderAsrPrayerView:$}},__vite__mapDeps([4,1,5,6,7]));return o(document.getElementById("stu-content"),e,{onBack:()=>{var $;return($=window._stuNav)==null?void 0:$.call(window,"overview")}})}const{authorizedByCouncil:r=!1,onBack:a=null}=s,i=e;window._lastSuccessFeedbackHTML="",ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6 text-emerald-500" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[u,x]=await Promise.all([Qe().catch(()=>({})),gs().catch(()=>[])]);window._pp5SystemCfg=u;let b=!1;if(r)b=!0;else if(e.student_code)b=rs(e,u);else if(e.teacher_code){const o=(u.prayerScannerTeachers||"").split(/[\s,]+/).map(A=>A.trim()).filter(Boolean);let $=null;try{const A=await Ne.from("profiles").select("role").eq("id",e.profile_id).maybeSingle();$=(A==null?void 0:A.data)??null}catch{}b=o.includes(e.teacher_code)||e.staff_type==="แอดมิน"||e.position==="admin"||($==null?void 0:$.role)==="admin"}if(!b){ge(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานระบบสแกนนี้</p>
        <p class="text-xs mt-1">ติดต่อผู้ดูแลระบบเพื่อขอสิทธิ์ใช้งาน</p>
      </div>`);return}const _=!!e.teacher_code,O=!_&&as(e,u),X=wt(u,O);if(!_&&!Je(u,O)){ge(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <div class="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-100 text-3xl">
          🕌
        </div>
        <h3 class="font-extrabold text-gray-800 text-base mb-1">นอกช่วงเวลาบันทึกกิจกรรมละหมาด</h3>
        <p class="text-xs text-gray-500 leading-relaxed">
          ระบบสแกนเปิดให้บันทึกเวลาเฉพาะช่วงเวลา <b>${X.startLabel} น. ถึง ${X.endLabel} น.</b> เท่านั้น<br>
          (ยกเว้นคุณครูที่สามารถเข้าใช้งานได้ตลอดเวลา)
        </p>
        <button id="scanner-btn-back-restricted" class="mt-6 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl active:scale-95 transition-all shadow-sm">
          ← กลับหน้าหลัก
        </button>
      </div>`),(re=document.getElementById("scanner-btn-back-restricted"))==null||re.addEventListener("click",()=>{a?a():window._stuNav("overview")});return}const z=document.querySelector("nav.safe-area-bottom");z&&z.classList.add("hidden");const U=document.getElementById("sidebar"),n=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(U&&U.classList.add("hidden"),n&&n.classList.remove("md:ml-64"),window._activePrayerScannerState){try{window._activePrayerScannerState.faceStop&&window._activePrayerScannerState.faceStop(),window._activePrayerScannerState.html5Qrcode&&window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{})}catch{}window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)}window._activePrayerScannerState={html5Qrcode:null,focusInterval:null,syncInterval:null,countdownInterval:null,faceStop:null},window._syncedStudentIdsToday||(window._syncedStudentIdsToday=new Set);const p=Re(new Date);let k=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");k=k.filter(o=>o.check_date===p),localStorage.setItem("prayer_scan_history_today",JSON.stringify(k)),k.forEach(o=>window._syncedStudentIdsToday.add(o.student_id));let B=localStorage.getItem("prayer_scan_input_mode")||"camera",f=localStorage.getItem("prayer_scan_device_mode")||"single";const D=ya(e),I=localStorage.getItem("prayer_scan_active_location");let L=D.some(o=>o.id===I)?I:((he=D[0])==null?void 0:he.id)||"musolla_male",Y=localStorage.getItem("prayer_scan_record_status")||"pray",le=!1,me=!1,ue=!1,Se=null,ke=null,Le=null,je=!1,Te=!1,Be=!1;const ve=new Map,d=new Set;let h=localStorage.getItem("prayer_scan_result_columns")==="one"?"one":"two";const m="/pp5online/prayer-scanner-amanah.png";function E(){var be,Ee,Me,de;const o=Re(new Date),$=ht(o,u),A=D.map(Q=>`
      <option value="${Q.id}" ${L===Q.id?"selected":""}>${Q.icon} ${Q.label}${Q.detail?` (${Q.detail})`:""}</option>
    `).join(""),v=D.map(Q=>`
      <option value="${Q.id}">${Q.icon} ${Q.label}${Q.detail?` (${Q.detail})`:""}</option>
    `).join(""),S=`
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
            <img id="scanner-amanah-poster" src="${m}" alt="นาซีฮัทถึงนักเรียนแกนนำผู้รับผิดชอบการสแกนละหมาด"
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
              ${v}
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
          <p class="text-xs text-gray-400 mt-0.5">ผู้สแกน: ${e.full_name} · สัปดาห์ที่ ${$}</p>
        </div>
      </div>

      <div id="scanner-countdown-panel" class="${_?"bg-indigo-50 border-indigo-100 text-indigo-700":"bg-emerald-50 border-emerald-100 text-emerald-800"} rounded-3xl border-2 px-5 py-5 mb-5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 text-center sm:text-left shadow-md transition-colors">
        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider opacity-80">${_?"สิทธิ์คุณครู":O?"สิทธิ์ประธาน/รองประธาน":"สิทธิ์นักเรียนแกนนำ"}</p>
          <p id="scanner-window-label" class="text-sm font-bold mt-1">${_?"คุณครูเข้าใช้งานได้ตลอดเวลา":`ช่วงสแกน ${X.startLabel} - ${X.endLabel} น.`}</p>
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
              <button id="opt-input-camera" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${B==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📷 ใช้กล้อง
              </button>
              <button id="opt-input-gun" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${B==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                🔌 ปืนยิงสแกน
              </button>
            </div>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">โหมดจอแสดงผล</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-device-single" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${f==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📱 เครื่องเดียว
              </button>
              <button id="opt-device-dual" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${f==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📡 แยกสองเครื่อง
              </button>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📍 จุดพื้นที่สแกนปัจจุบัน (Active Location)</label>
          <select id="opt-active-location" class="w-full text-xs font-bold bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500">
            ${A}
          </select>
        </div>

        ${e.gender==="หญิง"||e.teacher_code?`
        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📝 สถานะบันทึกเมื่อสแกน (Record Status)</label>
          <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
            <button id="opt-status-pray" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${Y==="pray"?"bg-emerald-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}">
              🟢 ละหมาดปกติ
            </button>
            <button id="opt-status-usor" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${Y==="usor"?"bg-purple-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}">
              🟣 บันทึกอูโซร
            </button>
          </div>
        </div>
        `:""}

        <!-- iPad Monitor Display Link -->
        <div id="dual-monitor-link-area" class="mt-3.5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-3 ${f==="dual"?"":"hidden"}">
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
      <div id="scanner-view-camera" class="relative overflow-hidden bg-slate-950 rounded-3xl w-full max-w-sm mx-auto aspect-square border border-slate-800 shadow-inner flex flex-col items-center justify-center p-0 mb-4 ${B==="camera"?"":"hidden"}">
        <div id="camera-reader" class="w-full h-full rounded-2xl overflow-hidden"></div>
        <video id="prayer-face-video" autoplay playsinline muted class="absolute inset-0 hidden h-full w-full object-cover"></video>
        <div id="prayer-face-overlays" class="pointer-events-none absolute inset-0 z-10 overflow-hidden"></div>
        <div id="prayer-face-match-result" class="absolute inset-x-3 bottom-3 z-20 hidden max-h-[45%] overflow-auto rounded-xl bg-white/95 p-3 shadow-lg"></div>
        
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

      <div id="prayer-face-camera-controls" class="mx-auto mb-4 flex w-full max-w-sm gap-2 ${B==="camera"?"":"hidden"}">
        <button type="button" id="prayer-face-start" class="min-h-11 flex-1 rounded-xl bg-indigo-600 px-3 py-2 text-sm font-bold text-white">สแกนด้วยใบหน้า</button>
        <button type="button" id="prayer-face-stop" class="hidden min-h-11 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-bold text-gray-700">กลับไปสแกน QR</button>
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

      <div id="scanner-view-gun" class="border border-dashed border-gray-300 bg-white rounded-3xl py-12 px-6 text-center shadow-sm mb-4 transition-all relative ${B==="gun"?"":"hidden"}">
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
        <p class="text-[10px] text-gray-400 mt-1.5">ใช้เฉพาะกรณีสแกนไม่ติดหรือ QR Code หาย จำกัด ${(()=>{const Q=parseInt(u.prayerManualEntryMonthlyLimit??"2",10);return Number.isFinite(Q)?Math.max(0,Q):2})()} ครั้ง/เดือน/คน</p>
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
    `,c=document.getElementById("stu-content")||document.getElementById("main-content");c&&(c.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${S}</div>`),document.getElementById("scanner-btn-back").addEventListener("click",()=>{ce(),window._activePrayerScannerState&&(window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)),z&&z.classList.remove("hidden");const Q=document.getElementById("sidebar"),G=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(Q&&Q.classList.remove("hidden"),G&&G.classList.add("md:ml-64"),a){a();return}e.teacher_code?bt(async()=>{const{renderPrayerAdmin:ie}=await import("./views-DkSxkEKQ.js").then(_e=>_e.M);return{renderPrayerAdmin:ie}},__vite__mapDeps([8,5,0,1,2,3,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34])).then(({renderPrayerAdmin:ie})=>{ie(e)}):window._stuNav("overview")}),document.getElementById("opt-input-camera").addEventListener("click",()=>{P("camera")}),document.getElementById("opt-input-gun").addEventListener("click",()=>{P("gun")}),(be=document.getElementById("prayer-face-start"))==null||be.addEventListener("click",we),(Ee=document.getElementById("prayer-face-stop"))==null||Ee.addEventListener("click",()=>se()),document.getElementById("opt-device-single").addEventListener("click",()=>{M("single")}),document.getElementById("opt-device-dual").addEventListener("click",()=>{M("dual")}),document.getElementById("btn-open-monitor").addEventListener("click",()=>{window.open("/pp5online/prayer-monitor.html","_blank")}),document.getElementById("btn-manual-sync").addEventListener("click",()=>{qe()});const t=document.getElementById("scanner-manual-code-input"),l=document.getElementById("btn-submit-manual-scan"),j=()=>{const Q=t==null?void 0:t.value.trim();if(!Q){V("กรุณากรอกรหัสนักเรียน","warning"),t==null||t.focus();return}t.value="",q(Q,{inputMethod:"manual"})};l==null||l.addEventListener("click",j),t==null||t.addEventListener("keydown",Q=>{Q.key==="Enter"&&(Q.preventDefault(),j())});const C=document.getElementById("opt-active-location"),H=document.getElementById("scanner-location-modal-select");let N="";const W=Q=>{const G=document.getElementById("btn-confirm-scanner-location");G&&(G.disabled=!Q,G.className=Q?"w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-lg shadow-emerald-200/60 active:scale-95 transition":"w-full py-3 rounded-2xl bg-gray-300 text-white text-sm font-extrabold shadow-sm cursor-not-allowed transition")},ee=(Q,{toast:G=!1}={})=>{D.some(ie=>ie.id===Q)&&(L=Q,localStorage.setItem("prayer_scan_active_location",L),C&&(C.value=L),G&&V("เปลี่ยนจุดสแกนปัจจุบันสำเร็จ","info"))};C==null||C.addEventListener("change",Q=>{ee(Q.target.value,{toast:!0}),B==="gun"&&setTimeout(()=>{const G=document.getElementById("scanner-gun-input");G&&!ue&&G.focus()},350)}),C==null||C.addEventListener("input",Q=>{ee(Q.target.value)});const xe=()=>{N=(H==null?void 0:H.value)||"",N&&ee(N),W(!!N)};H==null||H.addEventListener("change",xe),H==null||H.addEventListener("input",xe),(e.gender==="หญิง"||e.teacher_code)&&(document.getElementById("opt-status-pray").addEventListener("click",()=>{w("pray")}),document.getElementById("opt-status-usor").addEventListener("click",()=>{w("usor")}));const y=()=>{if(!me){if(!_&&!Je(u,O)){g();return}me=!0,oe(),K(),B==="camera"?ae():fe()}},R=()=>{const Q=document.getElementById("scanner-location-modal");if(!Q){y();return}N="",H&&(H.value=""),W(!1),Q.classList.remove("hidden"),Q.classList.add("flex")};(Me=document.getElementById("btn-confirm-scanner-location"))==null||Me.addEventListener("click",()=>{var Q;if(!N){V("กรุณาเลือกจุดสแกนก่อนเปิดระบบ","warning");return}ee(N),(Q=document.getElementById("scanner-location-modal"))==null||Q.remove(),y()}),oe();const ne=document.getElementById("scanner-amanah-modal");ne?(de=document.getElementById("btn-ack-scanner-amanah"))==null||de.addEventListener("click",()=>{ne.remove(),R()}):R()}function P(o){var $;o!==B&&(se({restartQR:!1}),B=o,localStorage.setItem("prayer_scan_input_mode",o),o==="camera"?(ye(),document.getElementById("scanner-view-gun").classList.add("hidden"),document.getElementById("scanner-view-camera").classList.remove("hidden"),ae()):(ce(),document.getElementById("scanner-view-camera").classList.add("hidden"),document.getElementById("scanner-view-gun").classList.remove("hidden"),fe()),document.getElementById("opt-input-camera").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-input-gun").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,($=document.getElementById("prayer-face-camera-controls"))==null||$.classList.toggle("hidden",o!=="camera"))}function M(o){if(o===f)return;f=o,localStorage.setItem("prayer_scan_device_mode",o);const $=document.getElementById("dual-monitor-link-area");o==="dual"?$.classList.remove("hidden"):$.classList.add("hidden"),document.getElementById("opt-device-single").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-device-dual").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`}function w(o){if(o===Y)return;Y=o,localStorage.setItem("prayer_scan_record_status",o);const $=document.getElementById("opt-status-pray"),A=document.getElementById("opt-status-usor");$&&A&&($.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="pray"?"bg-emerald-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`,A.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="usor"?"bg-purple-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`),V(`เปลี่ยนโหมดบันทึกเป็น: ${o==="pray"?"ละหมาดปกติ":"อูโซร"}`,"info")}function K(){if(_)return;const o=document.getElementById("scanner-countdown"),$=document.getElementById("scanner-countdown-panel"),A=document.getElementById("scanner-time-warning-border");if(!o||!$||!A)return;const v=()=>{if(ue)return;const S=La(u,O);o.textContent=ja(S);const c=S<=ka;$.classList.toggle("bg-red-50",c),$.classList.toggle("border-red-200",c),$.classList.toggle("text-red-700",c),$.classList.toggle("bg-emerald-50",!c),$.classList.toggle("border-emerald-100",!c),$.classList.toggle("text-emerald-800",!c),o.classList.toggle("text-red-700",c),o.classList.toggle("text-emerald-700",!c),A.classList.toggle("hidden",!c),S<=0&&g()};v(),window._activePrayerScannerState.countdownInterval=setInterval(v,1e3)}async function ae(){if(!ue)try{let o=null,$=0;const A=await ss("camera-reader",v=>{v===o&&Date.now()-$<1800||(o=v,$=Date.now(),q(v))});window._activePrayerScannerState.html5Qrcode=A}catch(o){console.error("Camera open failed:",o),V("ไม่สามารถเปิดใช้งานกล้องได้: "+(o.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function ce(){window._activePrayerScannerState&&window._activePrayerScannerState.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}function te(){const o=document.getElementById("prayer-face-match-result");if(!o)return;o.classList.remove("hidden");const $=[...ve.values()].filter(v=>v.count>=2&&Date.now()-v.seenAt<8e3);if(!$.length){const v=Te&&Be?"กล้องตรวจพบใบหน้าแล้ว แต่ยังจับคู่แม่แบบไม่ได้ · ตรวจสอบว่าเลือกนักเรียนและลงทะเบียนใบหน้าคนเดียวกัน หรือใช้ QR Code":"หันหน้าเข้ากล้องให้เห็นชัด ระบบจะระบุรหัสเมื่อพบใบหน้าที่ตรง";o.innerHTML=`<p class="text-center text-xs font-semibold text-slate-700">${v}</p>`;return}o.innerHTML=`<p class="mb-1 text-xs font-bold text-slate-800">พบ ${$.length} คน · ตรวจสอบรายชื่อก่อนบันทึก</p><div class="max-h-32 space-y-1 overflow-auto">${$.map(v=>`<label class="flex items-center gap-2 rounded-lg bg-slate-50 px-2 py-1.5 text-xs"><input type="checkbox" data-prayer-face-student="${Fe(v.student.id)}" ${d.has(Number(v.student.id))?"checked":""}><span class="min-w-0 flex-1 truncate"><b>${Fe(v.student.student_code)}</b> · ${Fe(v.student.full_name)}</span><span class="shrink-0 text-[10px] text-slate-500">${Math.round(v.similarity*100)}%</span></label>`).join("")}</div><button type="button" data-prayer-face-confirm class="mt-2 min-h-10 w-full rounded-lg bg-emerald-700 px-3 py-2 text-sm font-bold text-white">ยืนยันบันทึก ${$.filter(v=>d.has(Number(v.student.id))).length} คน</button><p class="mt-1 text-center text-[10px] text-slate-600">กรุณาตรวจสอบว่ารหัสตรงกับนักเรียนที่อยู่หน้ากล้อง</p>`,o.querySelectorAll("[data-prayer-face-student]").forEach(v=>v.addEventListener("change",S=>{const c=Number(S.currentTarget.dataset.prayerFaceStudent);S.currentTarget.checked?d.add(c):d.delete(c),te()}));const A=o.querySelector("[data-prayer-face-confirm]");A.disabled=!$.some(v=>d.has(Number(v.student.id))),A.addEventListener("click",async v=>{const S=v.currentTarget;S.disabled=!0,S.textContent="กำลังบันทึก…",je=!0;try{for(const c of $.filter(t=>d.has(Number(t.student.id))))await q(c.student.student_code,{inputMethod:"face"}),d.delete(Number(c.student.id)),ve.delete(Number(c.student.id))}finally{je=!1,te()}})}async function we(){var A,v,S;if(ue||B!=="camera")return;const o=document.getElementById("prayer-face-start"),$=document.getElementById("prayer-face-stop");o&&(o.disabled=!0,o.textContent="กำลังเตรียมโมเดล…");try{ce(),Le=await ma();const c=document.getElementById("prayer-face-video");c==null||c.classList.remove("hidden"),(A=document.getElementById("camera-reader"))==null||A.classList.add("hidden"),(v=document.getElementById("prayer-qr-overlay"))==null||v.classList.add("hidden"),(S=document.getElementById("scanner-view-camera"))==null||S.classList.replace("aspect-square","aspect-[4/3]"),Se=await ua(c),fe(),window._activePrayerScannerState.faceStop=()=>se({restartQR:!1}),o&&o.classList.add("hidden"),$==null||$.classList.remove("hidden"),ke=setInterval(async()=>{if(!(je||!Se||c.readyState<2)){je=!0;try{const t=await pa(Le,c);if(!t.length){Te=!1,Be=!1,et(document.getElementById("prayer-face-overlays"),[],c),ve.clear(),d.clear(),te();return}const{data:l,error:j}=await Ne.rpc("prayer_face_match_candidates",{p_embeddings:t.map(N=>N.embedding),p_prayer_period:"dhuhr"});if(j)throw j;Te=!0,Be=!(l??[]).some(N=>N.matched&&N.student);const C=new Map((l??[]).filter(N=>N.matched&&N.student).map(N=>[Number(N.face_index),N]));et(document.getElementById("prayer-face-overlays"),t.map((N,W)=>{var ee;return{...N,student:(ee=C.get(W))==null?void 0:ee.student}}),c);const H=new Set;for(const N of l??[]){if(!N.matched||!N.student)continue;const W=Number(N.student.id);H.add(W);const ee=ve.get(W),xe=ee?ee.count+1:1;xe>=2?(ve.set(W,{student:N.student,similarity:N.similarity,count:xe,seenAt:Date.now()}),xe===2&&d.add(W)):ve.set(W,{student:N.student,similarity:N.similarity,count:xe,seenAt:Date.now()})}for(const[N,W]of ve)H.has(N)||(W.count=0),(Date.now()-W.seenAt>=8e3||W.count<2)&&(ve.delete(N),d.delete(N));te()}catch{et(document.getElementById("prayer-face-overlays"),[],c),te()}finally{je=!1}}},1400),V("เปิดกล้องสแกนใบหน้าแล้ว","success")}catch(c){se({restartQR:!0}),o&&(o.classList.remove("hidden"),o.disabled=!1,o.textContent="ลองเปิดกล้องสแกนใบหน้าอีกครั้ง"),V(c.message||"เปิดกล้องสแกนใบหน้าไม่สำเร็จ","error")}}function se({restartQR:o=!0}={}){var A,v,S,c,t,l;ke&&clearInterval(ke),ke=null,ye(),Te=!1,Be=!1,xa(document.getElementById("prayer-face-video"),Se),Se=null,ve.clear(),d.clear(),et(document.getElementById("prayer-face-overlays"),[],null),(A=document.getElementById("camera-reader"))==null||A.classList.remove("hidden"),(v=document.getElementById("prayer-qr-overlay"))==null||v.classList.remove("hidden"),(S=document.getElementById("scanner-view-camera"))==null||S.classList.replace("aspect-[4/3]","aspect-square"),(c=document.getElementById("prayer-face-match-result"))==null||c.classList.add("hidden"),(t=document.getElementById("prayer-face-start"))==null||t.classList.remove("hidden");const $=document.getElementById("prayer-face-start");$&&($.disabled=!1,$.textContent="สแกนด้วยใบหน้า"),(l=document.getElementById("prayer-face-stop"))==null||l.classList.add("hidden"),o&&B==="camera"&&!ue&&ae()}function fe(){if(ue)return;const o=document.getElementById("scanner-gun-input");if(!o)return;if(o.dataset.prayerGunBound!=="true"){let A="";o.dataset.prayerGunBound="true",o.addEventListener("keydown",v=>{var S;if(ue){v.preventDefault();return}if(v.key==="Enter"){v.preventDefault();const c=(A||o.value).trim();A="",o.value="",c&&q(c);return}if(v.code&&/^(?:Digit|Numpad)[0-9]$/.test(v.code)){v.preventDefault(),A+=v.code.slice(-1);return}((S=v.key)==null?void 0:S.length)===1&&(v.preventDefault(),A+=v.key)})}o.focus();const $=setInterval(()=>{const A=document.activeElement,v=A!==o&&((A==null?void 0:A.matches("select, input, textarea"))||(A==null?void 0:A.isContentEditable));A!==o&&!v&&document.getElementById("scanner-gun-input")&&o.focus()},1e3);window._activePrayerScannerState.focusInterval=$}function ye(){window._activePrayerScannerState&&window._activePrayerScannerState.focusInterval&&(clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.focusInterval=null)}function g(){var c,t;if(_||ue)return;ue=!0,ce(),ye();const o=document.getElementById("scanner-result-popup");o==null||o.classList.add("hidden"),o==null||o.classList.remove("flex");const $=document.getElementById("scanner-expired-modal");$==null||$.classList.remove("hidden"),$==null||$.classList.add("flex");const A=document.getElementById("scanner-manual-code-input"),v=document.getElementById("btn-submit-manual-scan"),S=document.getElementById("scanner-gun-input");(c=document.getElementById("opt-input-camera"))==null||c.setAttribute("disabled","true"),(t=document.getElementById("opt-input-gun"))==null||t.setAttribute("disabled","true"),S&&(S.disabled=!0),A&&(A.disabled=!0),v&&(v.disabled=!0)}async function q(o,$={}){if(console.log("[Scanner] Raw scanned text:",o),!o)return;const A=["manual","face"].includes($.inputMethod)?$.inputMethod:"qr";if(ue)return;if(!_&&!Je(u,O)){g();return}let v=String(o).trim(),S=!1;if(v.startsWith("SQ:")){const G=v.split(":");if(G.length===3){const[,ie,_e]=G,Ie=parseInt(_e,10),He=Math.floor(Date.now()/1e3),De=He-Ie,Oe=parseInt(u.studentQrExpirySeconds||"60",10);console.log(`[Scanner] Dynamic QR parsed - Code: ${ie}, QR Time: ${Ie}, Now: ${He}, Diff: ${De}s, Allowed Expiry: ${Oe}s`),(isNaN(Ie)||De>Oe||De<-Oe)&&(S=!0),v=ie.trim()}else{console.warn("[Scanner] Invalid SQ payload parts count:",G.length),Pe("error"),T(null,o,"รูปแบบ QR Code ไม่ถูกต้อง");return}}const c=x.find(G=>String(G.student_code).trim()===v);if(console.log("[Scanner] Lookup result for code:",v,c?c.full_name:"not found"),S){console.warn("[Scanner] QR Code has expired");const G=parseInt(u.studentQrExpirySeconds||"60",10);Pe("error",c==null?void 0:c.gender),T(c,v,`QR Code นี้หมดอายุแล้ว (เกิน ${G} วินาที)`);return}if(!c){Pe("error"),T(null,v,"ไม่พบข้อมูลนักเรียนรหัสนี้");return}const t=va(c,L);if(t){Pe("error",c.gender),T(c,v,t);return}const l=Re(new Date),j=Mt(i.main_room),C=Mt(c.main_room),H=!!j&&!!C&&j===C;if(!_&&H&&Ea(c.gender,u)){Pe("error",c.gender),T(c,v,"ระบบป้องกันการบันทึกนักเรียนห้องเดียวกับผู้สแกนกำลังเปิดอยู่");return}const N=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(N.some(G=>G.student_id===c.id&&G.check_date===l)){Pe("duplicate",c.gender),T(c,v,"เช็คชื่อซ้ำ! มีชื่อในคิวรอส่งขึ้นเซิร์ฟเวอร์แล้ว");return}if(window._syncedStudentIdsToday.has(c.id)){Pe("duplicate",c.gender),T(c,v,"เช็คชื่อซ้ำ! บันทึกข้อมูลวันนี้ไปแล้ว");return}if(A==="manual"){const G=parseInt(u.prayerManualEntryMonthlyLimit??"2",10),ie=Number.isFinite(G)?Math.max(0,G):2;if(ie===0){Pe("error",c.gender),T(c,v,"ระบบปิดการบันทึกด้วยการกรอกรหัสอยู่");return}const _e=N.filter(Ie=>Ie.student_id!==c.id||Ie.input_method!=="manual"||!Ie.check_date?!1:String(Ie.check_date).slice(0,7)===l.slice(0,7)).length;try{if(await fs(c.id,l)+_e>=ie){Pe("error",c.gender),T(c,v,`ใช้สิทธิ์กรอกรหัสครบ ${ie} ครั้งในเดือนนี้แล้ว`);return}}catch(Ie){console.warn("Manual prayer count check failed:",Ie),Pe("error",c.gender),T(c,v,"ตรวจสอบจำนวนครั้งกรอกรหัสไม่สำเร็จ กรุณาเช็กว่าได้รัน patch_prayer_scanner_safety.sql แล้ว");return}}if(ue||!_&&!Je(u,O)){g();return}const ee=ht(l,u);let xe=Y,y="";xe==="usor"&&c.gender==="ชาย"&&(xe="pray",y=" (เปลี่ยนเป็นละหมาดเนื่องจากเป็นนักเรียนชาย)");const R=i.teacher_code?`${i.full_name} (ครู)`:`${i.full_name} (รหัส ${i.student_code||"—"})`,ne={student_id:c.id,main_room:c.main_room,check_date:l,status:xe,week_number:ee,location:L,full_name:c.full_name,student_code:c.student_code,scanned_by:R,input_method:A,scanner_code:i.teacher_code||i.student_code||null,scanner_name:i.full_name||null,scanner_room:i.main_room||null,scanner_gender:i.gender||null,same_room_flag:H};N.push(ne);const be=Number(i==null?void 0:i.id),Ee=N.some(G=>Number(G.student_id)===be&&G.check_date===l),Me=window._syncedStudentIdsToday.has(be);!_&&(i!=null&&i.can_scan_prayer)&&be&&be!==Number(c.id)&&!Ee&&!Me&&(N.push({student_id:be,main_room:i.main_room,check_date:l,status:"pray",week_number:ee,location:L,full_name:i.full_name,student_code:i.student_code,scanned_by:null,input_method:"qr",scanner_code:null,scanner_name:null,scanner_room:null,scanner_gender:null,same_room_flag:!1}),window._syncedStudentIdsToday.add(be)),localStorage.setItem("prayer_scan_queue",JSON.stringify(N));let de=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");de=de.filter(G=>G.check_date===l),de.some(G=>G.student_id===c.id)||(de.unshift({student_id:c.id,full_name:c.full_name,student_code:c.student_code,main_room:c.main_room,check_date:l,status:xe,input_method:A,same_room_flag:H}),localStorage.setItem("prayer_scan_history_today",JSON.stringify(de))),window._syncedStudentIdsToday.add(c.id),Pe("success",c.gender),pe(),T(c,v,`บันทึกสำเร็จลงเครื่องแล้ว${A==="manual"?" (กรอกรหัส)":A==="face"?" (สแกนใบหน้า)":""}${y}`,!0,xe),oe(),qe()}function T(o,$,A,v=!1,S="pray"){var l;const c=document.getElementById("scanner-feedback-container");if(!c||ue)return;const t=document.getElementById("scanner-result-popup");if(B==="gun"&&o&&t){const j=String(A).includes("เช็คชื่อซ้ำ"),C=v?"bg-emerald-100 text-emerald-800":j?"bg-amber-100 text-amber-900":"bg-rose-100 text-rose-900",H=v?"border-emerald-400":j?"border-amber-300":"border-rose-300",N=v?"text-emerald-700":j?"text-amber-800":"text-rose-700",W=de=>String(de??"").replace(/[&<>"']/g,Q=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q]),ee=W(o.full_name||"นักเรียน"),xe=W(o.student_code||$||""),y=W(Ae(o.main_room)),R=o.image_url?`<img src="${W(o.image_url)}" alt="รูป${ee}" class="w-full h-full object-cover object-top" />`:`<div class="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-700 text-7xl font-extrabold">${ee.charAt(0)||"น"}</div>`,ne=Re(new Date),be=new Set(JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]").map(de=>de.student_id)),Ee=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]").filter(de=>de.check_date===ne&&de.student_id!==o.id).slice(0,10),Me=Ee.length?Ee.map((de,Q)=>{const G=x.find(Ue=>Ue.id===de.student_id),ie=W(de.full_name||(G==null?void 0:G.full_name)||"นักเรียน"),_e=W(de.student_code||(G==null?void 0:G.student_code)||""),Ie=W(Ae(de.main_room||(G==null?void 0:G.main_room))),He=G!=null&&G.image_url?`<img src="${W(G.image_url)}" alt="" class="h-full w-full object-cover object-top" loading="lazy" />`:`<span class="text-lg font-extrabold text-emerald-700">${ie.charAt(0)||"น"}</span>`,De=be.has(de.student_id),Oe=De?"รอซิงก์":de.status==="usor"?"อูโซร":"สำเร็จ",Ze=De?"bg-amber-100 text-amber-800":de.status==="usor"?"bg-purple-100 text-purple-800":"bg-emerald-100 text-emerald-800";return`<div class="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-3 py-2.5 text-left shadow-sm">
              <span class="w-7 flex-shrink-0 text-center font-mono text-xs font-bold text-slate-400">${Q+1}</span>
              <div class="h-12 w-10 flex-shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-emerald-50 flex items-center justify-center">${He}</div>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-bold text-slate-800">${ie}</p>
                <p class="truncate text-[11px] text-slate-500">${_e} · ${Ie}</p>
              </div>
              <span class="flex-shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${Ze}">${Oe}</span>
            </div>`}).join(""):'<div class="rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center text-sm text-slate-400">ยังไม่มีรายการสแกนก่อนหน้าในวันนี้</div>';t.innerHTML=`
        <div id="scanner-result-popup-card" class="relative flex h-[94vh] w-full flex-col ${h==="two"?"max-w-6xl":"max-w-xl"} overflow-hidden rounded-3xl bg-white p-4 pt-16 sm:p-6 sm:pt-16 text-center shadow-2xl border-4 ${H}">
          <div class="absolute right-3 top-3 z-10 flex items-center gap-2">
            <div class="flex rounded-xl border border-slate-200 bg-slate-50 p-1" role="group" aria-label="รูปแบบการแสดงผล">
              <button type="button" data-result-columns="one" aria-pressed="${h==="one"}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${h==="one"?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}">1 คอลัมน์</button>
              <button type="button" data-result-columns="two" aria-pressed="${h==="two"}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${h==="two"?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}">2 คอลัมน์</button>
            </div>
            <button id="scanner-result-popup-close" type="button" aria-label="ปิดผลการสแกน" class="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-3xl font-bold leading-none text-gray-600 shadow hover:bg-gray-100 active:scale-95">×</button>
          </div>
          <div id="scanner-result-popup-grid" class="grid min-h-0 flex-1 ${h==="two"?"grid-cols-1 md:grid-cols-2":"grid-cols-1"} gap-4">
            <section class="flex min-h-0 flex-col items-center justify-center overflow-y-auto rounded-2xl bg-slate-50 p-3 sm:p-5">
              <p class="inline-flex items-center gap-2 rounded-full px-5 py-3 text-base sm:text-lg font-extrabold ${C}">
                <span class="text-xl">${v?"✓":j?"↻":"!"}</span>${v?"สแกนสำเร็จ":j?"ตรวจพบการสแกนซ้ำ":"สแกนไม่ผ่าน"}
              </p>
              <div class="mx-auto mt-3 ${h==="two"?"h-[min(54vh,560px)] w-[min(38vw,440px)]":"h-[min(52vh,520px)] w-[min(72vw,360px)]"} max-w-full overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">${R}</div>
              <h2 class="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-tight font-extrabold text-slate-900">${ee}</h2>
              <p class="mt-2 text-xl sm:text-2xl font-bold text-slate-600">รหัส ${xe} · ห้อง ${y}</p>
              <p class="mt-3 text-lg sm:text-xl font-bold ${N}">${W(A)}</p>
              <p class="mt-3 text-sm text-gray-400">ผลการสแกนจะแสดงค้างไว้จนกว่าจะสแกนรายการถัดไปหรือหมดเวลาสแกน</p>
            </section>
            <section id="scanner-result-popup-history" class="${h==="two"?"flex":"hidden"} min-h-0 flex-col rounded-2xl bg-slate-50 p-3 sm:p-4 text-left">
              <div class="mb-3 flex items-center justify-between gap-2">
                <h3 class="font-extrabold text-slate-800">รายการสแกนก่อนหน้า</h3>
                <span class="text-xs font-semibold text-slate-500">สูงสุด 10 รายการ · วันนี้</span>
              </div>
              <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">${Me}</div>
            </section>
          </div>
        </div>`,t.classList.remove("hidden"),t.classList.add("flex"),t.querySelectorAll("[data-result-columns]").forEach(de=>{de.addEventListener("click",()=>{h=de.dataset.resultColumns==="one"?"one":"two",localStorage.setItem("prayer_scan_result_columns",h);const Q=t.querySelector("#scanner-result-popup-card"),G=t.querySelector("#scanner-result-popup-grid"),ie=t.querySelector("#scanner-result-popup-history");Q==null||Q.classList.toggle("max-w-6xl",h==="two"),Q==null||Q.classList.toggle("max-w-xl",h==="one"),G==null||G.classList.toggle("md:grid-cols-2",h==="two"),ie==null||ie.classList.toggle("hidden",h==="one"),ie==null||ie.classList.toggle("flex",h==="two"),t.querySelectorAll("[data-result-columns]").forEach(_e=>{const Ie=_e.dataset.resultColumns===h;_e.setAttribute("aria-pressed",String(Ie)),_e.className=`rounded-lg px-3 py-2 text-xs font-extrabold transition ${Ie?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}`})})}),(l=t.querySelector("#scanner-result-popup-close"))==null||l.addEventListener("click",()=>{t.classList.add("hidden"),t.classList.remove("flex")})}else!o&&t&&(t.classList.add("hidden"),t.classList.remove("flex"),t.innerHTML="");if(window._feedbackTimeout&&clearTimeout(window._feedbackTimeout),v&&o){const j=S==="usor",C=o.image_url?`<img src="${o.image_url}" class="w-16 h-20 object-cover object-top rounded-xl border border-gray-200" />`:`<div class="w-16 h-20 rounded-xl ${j?"bg-purple-50 border-purple-100 text-purple-600":"bg-emerald-50 border-emerald-100 text-emerald-600"} font-bold text-2xl flex items-center justify-center">${o.full_name.charAt(0)}</div>`,H=j?'<span class="inline-block px-2 py-0.5 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-[10px] font-bold">บันทึกอูโซรสำเร็จ</span>':'<span class="inline-block px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold">บันทึกผ่านสำเร็จ</span>';c.innerHTML=`
        <div class="bg-white/95 border ${j?"border-purple-200":"border-emerald-200"} rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          ${C}
          <div class="flex-1 min-w-0">
            ${H}
            <h4 class="font-extrabold text-gray-800 text-sm mt-1 truncate">${o.full_name}</h4>
            <p class="text-xs text-gray-500 truncate">รหัส ${o.student_code} · ห้อง ${Ae(o.main_room)}</p>
            <p class="text-[10px] text-gray-400 mt-1.5 font-mono">${A}</p>
          </div>
          <button id="btn-undo-scan" data-sid="${o.id}" data-name="${o.full_name}" class="px-2.5 py-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition-all text-xs font-bold active:scale-95 flex-shrink-0 flex items-center gap-0.5">
            ✕ ยกเลิก
          </button>
        </div>`,window._lastSuccessFeedbackHTML=c.innerHTML,F(c)}else{const j=o?o.full_name:"ไม่พบข้อมูล",C=o?`รหัส ${o.student_code} · ห้อง ${Ae(o.main_room)}`:`สแกนพบ: ${$}`;c.innerHTML=`
        <div class="bg-white/95 border border-red-200 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          <div class="w-16 h-20 rounded-xl bg-red-50 border border-red-100 text-red-500 font-bold text-2xl flex items-center justify-center">❌</div>
          <div class="flex-1 min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-[10px] font-bold">เกิดข้อผิดพลาด</span>
            <h4 class="font-bold text-gray-800 text-sm mt-1 truncate">${j}</h4>
            <p class="text-xs text-gray-500 truncate">${C}</p>
            <p class="text-xs font-bold text-red-600 mt-1.5">${A}</p>
          </div>
        </div>`,c.classList.remove("hidden"),window._feedbackTimeout=setTimeout(()=>{window._lastSuccessFeedbackHTML?(c.innerHTML=window._lastSuccessFeedbackHTML,F(c)):(c.innerHTML="",c.classList.add("hidden"))},3500);return}c.classList.remove("hidden")}function F(o){const $=o.querySelector("#btn-undo-scan");$&&$.addEventListener("click",()=>{const A=parseInt($.dataset.sid,10),v=$.dataset.name;Z(A,v)})}async function Z(o,$){const A=Re(new Date);let v=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");v=v.filter(t=>!(t.student_id===o&&t.check_date===A)),localStorage.setItem("prayer_scan_queue",JSON.stringify(v));let S=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");S=S.filter(t=>!(t.student_id===o&&t.check_date===A)),localStorage.setItem("prayer_scan_history_today",JSON.stringify(S)),window._syncedStudentIdsToday.delete(o),window._lastSuccessFeedbackHTML="";const c=document.getElementById("scanner-feedback-container");c&&(c.innerHTML="",c.classList.add("hidden")),oe(),V(`กำลังยกเลิกรายการของ ${$}...`,"info");try{const{error:t}=await Ne.from("prayer_records").delete().eq("student_id",o).eq("check_date",A).is("teacher_id",null);if(t)throw t;V(`ยกเลิกบันทึกของ ${$} สำเร็จ ✕`,"success")}catch(t){console.warn("Failed to delete from server (offline?):",t),V("ยกเลิกในเครื่องสำเร็จ (จะปรับปรุงบนเซิร์ฟเวอร์เมื่อออนไลน์)","warning")}}function pe(){const o=document.getElementById("scanner-flash");o&&(o.classList.remove("hidden","opacity-0"),o.classList.add("opacity-40"),setTimeout(()=>{o.classList.remove("opacity-40"),o.classList.add("opacity-0"),setTimeout(()=>o.classList.add("hidden"),150)},120))}function oe(o=!1){const $=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");let A=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");const v=Re(new Date);A=A.filter(C=>C.check_date===v);const S=document.getElementById("scan-count-badge");S&&(S.textContent=`${A.length} คน`);const c=document.getElementById("sync-indicator"),t=document.getElementById("sync-title"),l=document.getElementById("sync-desc");if(!c||!t||!l)return;o?(c.className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse",t.textContent="กำลังซิงก์ประวัติเวลากิจกรรม...",l.textContent=`กำลังส่งข้อมูล ${$.length} คนขึ้นเซิร์ฟเวอร์`):$.length>0?(c.className="w-2.5 h-2.5 rounded-full bg-amber-500",t.textContent=`ค้างส่ง ${$.length} รายการ (ออฟไลน์)`,l.textContent="ข้อมูลจัดเก็บในระบบออฟไลน์ชั่วคราว รอการเชื่อมต่ออินเทอร์เน็ต"):(c.className="w-2.5 h-2.5 rounded-full bg-emerald-500",t.textContent="ซิงก์ข้อมูลทั้งหมดเรียบร้อยแล้ว",l.textContent="พร้อมบันทึกประวัติละหมาด");const j=document.getElementById("scan-list");j&&(A.length===0?j.innerHTML='<div class="text-center py-6 text-xs text-gray-400">ยังไม่มีประวัติสแกนวันนี้</div>':(j.innerHTML=A.map((C,H)=>{const N=$.some(R=>R.student_id===C.student_id),W=C.status==="usor",ee=C.input_method==="manual"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-slate-50 text-slate-700 text-[10px] font-bold border border-slate-200">กรอกรหัส</span>':C.input_method==="face"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">สแกนใบหน้า</span>':"",xe=C.same_room_flag?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">ห้องเดียวกัน</span>':"",y=N?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100 animate-pulse">ออฟไลน์</span>':W?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-100">อูโซร 🟣</span>':'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">✓ สำเร็จ</span>';return`
            <div class="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
              <span class="text-gray-400 font-mono">${A.length-H}</span>
              <div class="flex-1 min-w-0">
                <p class="font-bold text-gray-800 truncate">${C.full_name}</p>
                <p class="text-[10px] text-gray-400 truncate">รหัส ${C.student_code} · ห้อง ${Ae(C.main_room)}</p>
              </div>
              ${ee}
              ${xe}
              ${y}
              <button class="btn-cancel-scan-row px-2 py-1 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition text-[10px] font-bold"
                data-sid="${C.student_id}" data-name="${C.full_name}">
                ยกเลิก
              </button>
            </div>
          `}).join(""),j.querySelectorAll(".btn-cancel-scan-row").forEach(C=>{C.addEventListener("click",()=>{const H=parseInt(C.dataset.sid,10),N=C.dataset.name||"นักเรียน";Z(H,N)})})))}async function qe(){if(le)return;const o=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(o.length){le=!0,oe(!0);try{const $=await Ht(o);localStorage.setItem("prayer_scan_queue",JSON.stringify([])),$!=null&&$.skippedCount?V(`ซิงก์สำเร็จ (ข้าม ${$.skippedCount} รายการที่ครูบันทึกไว้แล้ว)`,"warning"):V("ซิงก์บันทึกสแกนละหมาดสำเร็จ","success")}catch($){console.warn("Sync failed, offline backup kept:",$)}finally{le=!1,oe()}}}const Ce=setInterval(()=>{qe()},8e3);window._activePrayerScannerState.syncInterval=Ce,E()}async function yr(e){if(!(e!=null&&e.can_scan_prayer)){ge(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานหน้านี้</p>
      </div>`);return}ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);let s={},r=Re(new Date),a=[];const i=n=>{if(!n)return"—";const p=new Date(n);return`${String(p.getHours()).padStart(2,"0")}:${String(p.getMinutes()).padStart(2,"0")}`},u=(n,p)=>{const k=new Date(n+"T00:00:00");return k.setDate(k.getDate()+p),Re(k)};async function x(){try{a=await Hs(e.student_code,r)}catch(p){a=[],V("โหลดข้อมูลไม่สำเร็จ: "+$e(p),"error")}const n=document.getElementById("sh-search-input");b((n==null?void 0:n.value.trim())??"")}function b(n=""){var f,D;const p=document.getElementById("sh-list"),k=document.getElementById("sh-count");if(!p)return;k&&(k.textContent=`${a.length} คน`);const B=n?a.filter(I=>{var L;return String(((L=I.students)==null?void 0:L.student_code)??"").includes(n)}):a;if(n&&!B.length){p.innerHTML=`
        <div class="py-8 text-center">
          <p class="text-3xl mb-2">🔍</p>
          <p class="text-sm text-gray-500 mb-1">ไม่พบข้อมูลการสแกนของรหัส "<b>${J(n)}</b>" ในวันที่เลือก</p>
          <p class="text-xs text-gray-400 mb-4">ถ้าตรวจสอบแล้วว่านักเรียนคนนี้ละหมาดจริง บันทึกซ้ำได้เลย หรือถ้าไม่มั่นใจให้ส่งแอดมินตรวจสอบ</p>
          <div class="flex flex-col sm:flex-row gap-2 justify-center">
            <button id="sh-resave-btn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">✏️ บันทึกซ้ำ</button>
            <button id="sh-report-btn" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold transition">🚩 ไม่มั่นใจ ส่งแอดมิน</button>
          </div>
        </div>`,(f=document.getElementById("sh-resave-btn"))==null||f.addEventListener("click",()=>X(n)),(D=document.getElementById("sh-report-btn"))==null||D.addEventListener("click",()=>z(n));return}if(!B.length){p.innerHTML='<div class="py-10 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลการสแกนในวันที่เลือก</div>';return}p.innerHTML=B.map(I=>{const L=I.students??{},Y=Xe[I.status]??{label:"?",cls:"bg-gray-50 text-gray-400 border-gray-100",title:I.status??"—"};return`
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50/60 mb-1.5">
        <div class="w-9 h-9 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gray-500">
          ${L.image_url?`<img src="${L.image_url}" class="w-full h-full object-cover"/>`:J((L.full_name??"?").charAt(0))}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold text-gray-700 truncate">${J(L.full_name??"—")}</p>
          <p class="text-[11px] text-gray-400">รหัส ${J(L.student_code??"—")} · ${J(L.religion_room??L.main_room??"—")}</p>
        </div>
        <div class="text-right flex-shrink-0">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg border text-xs font-bold ${Y.cls}" title="${J(Y.title)}">${Y.label}</span>
          <p class="text-[10px] text-gray-400 mt-0.5">${i(I.created_at)}</p>
        </div>
      </div>`}).join("")}async function _(){window._activePrayerScannerState={html5Qrcode:null};try{const n=await ss("sh-camera-reader",p=>{var f;let k=String(p).trim();k.startsWith("SQ:")&&(k=k.split(":")[1]??k),O(),(f=document.getElementById("sh-camera-wrap"))==null||f.classList.add("hidden");const B=document.getElementById("sh-search-input");B&&(B.value=k),b(k)});window._activePrayerScannerState.html5Qrcode=n}catch(n){V("ไม่สามารถเปิดกล้องได้: "+(n.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function O(){var n;(n=window._activePrayerScannerState)!=null&&n.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}async function X(n){var D;let p=null;try{p=await gt(n)}catch{}if(!p){V("ไม่พบนักเรียนรหัสนี้ในระบบ","error");return}(D=document.getElementById("sh-resave-modal"))==null||D.remove();const k=document.createElement("div");k.id="sh-resave-modal",k.className="fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4";const B=Object.entries(Xe);k.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5">
        <h4 class="font-bold text-gray-800 mb-1">✏️ บันทึกซ้ำ</h4>
        <p class="text-xs text-gray-500 mb-3">${J(p.full_name)} (รหัส ${J(p.student_code)})<br/>${J(p.religion_room??p.main_room??"—")} · วันที่ ${r}</p>
        <p class="text-xs font-medium text-gray-600 mb-1.5">สถานะ</p>
        <div class="grid grid-cols-2 gap-1.5 mb-4" id="sh-status-grid">
          ${B.map(([I,L],Y)=>`
            <button class="sh-status-btn px-3 py-2 rounded-xl border text-xs font-bold transition ${Y===0?"border-emerald-400 bg-emerald-50 text-emerald-700":"border-gray-200 text-gray-500"}" data-status="${I}">${L.title}</button>
          `).join("")}
        </div>
        <div class="flex gap-2">
          <button id="sh-resave-cancel" class="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-xs font-semibold">ยกเลิก</button>
          <button id="sh-resave-confirm" class="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(k);let f=B[0][0];k.querySelectorAll(".sh-status-btn").forEach(I=>{I.addEventListener("click",()=>{f=I.dataset.status,k.querySelectorAll(".sh-status-btn").forEach(L=>{L.classList.remove("border-emerald-400","bg-emerald-50","text-emerald-700"),L.classList.add("border-gray-200","text-gray-500")}),I.classList.remove("border-gray-200","text-gray-500"),I.classList.add("border-emerald-400","bg-emerald-50","text-emerald-700")})}),k.querySelector("#sh-resave-cancel").addEventListener("click",()=>k.remove()),k.querySelector("#sh-resave-confirm").addEventListener("click",async()=>{const I=k.querySelector("#sh-resave-confirm");I.disabled=!0,I.textContent="กำลังบันทึก...";try{const L={student_id:p.id,main_room:p.main_room,check_date:r,status:f,week_number:ht(r,s),location:null,scanned_by:`${e.full_name} (รหัส ${e.student_code||"—"})`,input_method:"manual",scanner_code:e.student_code,scanner_name:e.full_name,scanner_room:e.main_room,scanner_gender:e.gender,same_room_flag:!1};await Ht([L]),V("บันทึกสำเร็จ ✅","success"),k.remove(),await x()}catch(L){V("บันทึกไม่สำเร็จ: "+$e(L),"error"),I.disabled=!1,I.textContent="บันทึก"}})}async function z(n){let p=null;try{p=await gt(n)}catch{}const B=`[รายงานการสแกนละหมาด] ไม่พบข้อมูลการสแกนของ ${p?`${p.full_name} (รหัส ${p.student_code}) ห้องศาสนา ${p.religion_room??p.main_room??"—"}`:`รหัสนักเรียน ${n} (ไม่พบชื่อในระบบ)`} วันที่ ${r} — ${e.full_name} (รหัส ${e.student_code}) ไม่แน่ใจว่าตนเองสแกนไว้หรือไม่ รบกวนแอดมินช่วยตรวจสอบให้ด้วยครับ`;window._openFeedbackWidget?window._openFeedbackWidget(B):V("ไม่พบระบบ Feedback กรุณาติดต่อแอดมินโดยตรง","error")}async function U(){s=await Qe().catch(()=>({})),ge(`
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
          <input type="date" id="sh-date" value="${r}" class="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-emerald-400"/>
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
    `),document.getElementById("sh-back").addEventListener("click",()=>window._stuNav("overview")),document.getElementById("sh-date").addEventListener("change",async n=>{r=n.target.value,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-prev-day").addEventListener("click",async()=>{r=u(r,-1),document.getElementById("sh-date").value=r,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-next-day").addEventListener("click",async()=>{r=u(r,1),document.getElementById("sh-date").value=r,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-search-input").addEventListener("input",n=>{b(n.target.value.trim())}),document.getElementById("sh-camera-btn").addEventListener("click",()=>{const n=document.getElementById("sh-camera-wrap");n.classList.toggle("hidden"),n.classList.contains("hidden")?O():_()}),document.getElementById("sh-camera-close").addEventListener("click",()=>{var n;O(),(n=document.getElementById("sh-camera-wrap"))==null||n.classList.add("hidden")}),await x()}U()}export{gr as completeGoogleEmailLink,br as openEmailLinkPrompt,pr as renderExamRequestForm,Ca as renderStudentAllAssignments,os as renderStudentLeaveRequests,Ia as renderStudentMyScores,ur as renderStudentOverview,yr as renderStudentPrayerScanHistory,fr as renderStudentPrayerScanner,xr as renderStudentProfile,Ba as renderStudentRequests,Ta as renderStudentSubjectDetail,yt as renderStudentSubjects};
