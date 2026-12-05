const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/api-XrgLst9f.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/asr-prayer.js_v_10.22-Ca00mDt0.js","assets/ui-CIkrNtSE.js","assets/prayer-face-BiKz-ZED.js","assets/views-BO2_GROB.js","assets/leave-monitor.js_v_10.18-BMUyXQhb.js","assets/leave-time-CrS9gT63.js","assets/teacher-views-BHOEsc9M.js","assets/academic-term-switcher-CJfVX9Qy.js","assets/sync-D9RX0k9t.js","assets/print-overlay-BVfxEd6n.js","assets/teacher-views-utils-DqHWUHyh.js","assets/teacher-views-classes-BGkJaCSZ.js","assets/browser-JP79f-a9.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/pp5-doc-CORlqxt6.js","assets/score-display-EKXBehKd.js","assets/storage-CuUjCgvI.js","assets/ai-prompt-gate-D6R7FVed.js","assets/teacher-views-grades-C1akQXYs.js","assets/score-qr-scanner-yEFRJSuO.js","assets/teacher-views-attendance-CwTBXZqc.js","assets/confetti-loader-BAN5Lv-C.js","assets/workload-scheduler-C9WpzjbH.js","assets/import-CcEx-Jp9.js","assets/theme-D09NJWAW.js","assets/anti-pull-refresh-BGrI1pMY.js","assets/feature-hub.js_v_10.22-RVolFhbV.js","assets/sports-portals.js_v_10.22-BMdCNPoE.js","assets/sports-awards-admin-6oCPrlSb.js"])))=>i.map(i=>d[i]);
import{a as ls,_ as bt,g as we,A as ds}from"./ui-CIkrNtSE.js";import{b as Qe,d9 as is,dk as St,dl as cs,dm as ms,L as Rt,dn as us}from"./api-XrgLst9f.js";import{i as dt,g as kt,c as ps,b as xs,d as bs,f as it,r as gs}from"./score-display-EKXBehKd.js";import{c as Ht,d as fs,s as Ot,e as ys,f as lt,h as hs,i as vs,j as ws,k as _s,l as $s,m as Ss,n as ks,b as vt,o as Es,p as Ls,q as zt,r as js,u as Ft,t as Qt,v as Cs,w as qs,x as Is,y as Et,z as Lt,A as Ts,B as jt,C as Ct,D as gt,E as Bs,F as Ms,G as Ns,H as Ds,I as As,J as Gt,K as Ps,L as Rs,M as Hs,N as Os,O as Vt,P as zs,Q as Wt,R as Yt,S as Fs,T as Qs,U as Gs}from"./student-api-Qtlwq3Cf.js";import{getMyStudentLeaveRequests as Vs,submitStudentLeaveRequest as Ws}from"./student-leave-api-C10inejB.js";import{o as Ys}from"./student-leave-proof-viewer-weBccFaa.js";import{submitStudentPasswordResetRequest as Us}from"./student-password-reset-api-Ath5foA7.js";import{g as Js}from"./theme-D09NJWAW.js";import{i as Ut}from"./skill-groups-BY1NTbf4.js";import{_htmlEsc as Fe,_dateInputValue as Jt,_currentWeek as Ks,applyReadingGradesFromConfig as Xs,_readingGrade as Zs,renderIconTile as ze}from"./teacher-views-utils-DqHWUHyh.js";import{g as Kt,a as Xt,b as Zt,r as es}from"./quiz-api-MXSuDZbX.js";import{f as ea}from"./leave-time-CrS9gT63.js";import{uploadAssignmentFile as ta}from"./storage-CuUjCgvI.js";import{s as Be}from"./supabase-BV-W2lsh.js";import{b as sa}from"./browser-JP79f-a9.js";import{g as aa,Q as ra,R as na}from"./regrade-menu-window-DuuFB9GJ.js";import{e as oa,o as qt}from"./certificate-engine-Bn4Xdc-e.js";import{o as la,c as da,a as It,r as ia}from"./academic-term-switcher-CJfVX9Qy.js";import{g as ca,s as ma,a as ua,r as et,b as pa}from"./prayer-face-BiKz-ZED.js";import"./supabase-errors-BniCCodr.js";import"./assignment-annotations-api-Y9qfMpYa.js";import"./print-overlay-BVfxEd6n.js";const ct=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function ts(e){if(!e)return"";if(e.image_review_error)return'<p class="text-xs text-amber-700 mt-2">เปิดผลตรวจแบบเขียนไม่สำเร็จ กรุณาโหลดหน้าใหม่เพื่อลองอีกครั้ง</p>';const t=e.image_reviews??[];return t.length?`<div class="mt-3 rounded-xl border border-indigo-100 bg-indigo-50 p-3"><p class="text-xs font-bold text-indigo-700 mb-2">✍️ งานที่ครูตรวจแล้ว</p>${t.map(n=>`<div class="mb-3 last:mb-0"><p class="text-xs text-indigo-700 mb-1">${new Date(n.source_submitted_at).getTime()===new Date(e.submitted_at).getTime()&&(e.file_urls??[]).some(d=>d.url===n.source_url)?"ผลตรวจงานรอบปัจจุบัน":"ผลตรวจงานรอบก่อน"} · ${ct(new Date(n.source_submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}))}</p><a href="${ct(n.image_url)}" target="_blank" rel="noopener" class="block"><img src="${ct(n.image_url)}" alt="งานที่ครูเขียนตรวจแล้ว" loading="lazy" class="max-h-64 w-full object-contain rounded-lg bg-white"><span class="block text-xs font-bold text-indigo-700 mt-1">เปิดดูฉบับตรวจ ↗</span></a></div>`).join("")}</div>`:""}const mt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);async function ss(e){var U;(U=document.getElementById("my-certificates-modal"))==null||U.remove();const t=document.body.style.overflow;document.body.style.overflow="hidden";const n=document.createElement("div");n.id="my-certificates-modal",n.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade",n.innerHTML=`
    <div class="h-14 flex items-center gap-3 px-4 border-b border-gray-200 bg-white shadow-sm flex-shrink-0">
      <span class="text-xl">🎖️</span>
      <h2 class="text-sm font-bold text-gray-800 flex-1">เกียรติบัตรของฉัน</h2>
      <button type="button" data-mycert-close class="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 text-lg">✕</button>
    </div>
    <div id="my-certificates-body" class="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
      <p class="text-sm text-gray-400 text-center py-16">⏳ กำลังโหลด...</p>
    </div>`;const r=()=>{document.removeEventListener("keydown",d),document.body.style.overflow=t,n.remove()},d=a=>{a.key==="Escape"&&r()};document.addEventListener("keydown",d),document.body.appendChild(n),n.querySelector("[data-mycert-close]").addEventListener("click",r);const p=n.querySelector("#my-certificates-body"),x=[];(await oa(e.id).catch(()=>[])).forEach(a=>x.push({key:`central-${a.id}`,emoji:"🏅",title:a.title||"เกียรติบัตร",sub:new Date(a.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),onOpen:()=>qt({layout:a.layout_snapshot,variables:{name:e.full_name,date:new Date(a.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),no:a.certificate_no,...a.variables},docTitle:a.title})}));const $=await Ht(e.main_room).catch(()=>null),O=$&&Number($.head_student_id)===Number(e.id),K=$&&Number($.vice_head_student_id)===Number(e.id),F=O?$==null?void 0:$.head_cert_url:K?$==null?void 0:$.vice_head_cert_url:null;F&&x.push({key:"classroom-leader",emoji:"👑",title:`เกียรติบัตรแต่งตั้ง${O?"หัวหน้าห้อง":"รองหัวหน้าห้อง"}`,sub:"ประจำชั้นปีการศึกษานี้",onOpen:()=>window.open(F,"_blank")});try{const{data:a}=await Be.from("events").select("id, status").order("academic_year",{ascending:!1}).order("created_at",{ascending:!1}).limit(1).maybeSingle();if(a){const[c,_]=await Promise.all([Be.rpc("get_my_sports_eligibility",{p_event:a.id}).then(g=>g.error?null:g.data).catch(()=>null),Be.rpc("get_my_sports_certificates",{p_event:a.id}).then(g=>g.error?[]:g.data??[]).catch(()=>[])]);(Array.isArray(_)?_:[]).forEach(g=>{const q=g.certificate_kind==="outstanding";x.push({key:`sports-${g.certificate_kind||"medal"}-${g.id}`,emoji:q?"🏆":"🏅",title:g.title||`เกียรติบัตร${g.medal_label?` · ${g.medal_label}`:""}`,sub:q?`นักกีฬาดีเด่น · ${g.sport_name||"กีฬาสี"}`:`${g.sport_name||"รายการแข่งขัน"} · สี${g.color||""}`,onOpen:()=>qt({layout:g.layout,variables:{name:e.full_name,date:new Date(g.awarded_at||Date.now()).toLocaleDateString("th-TH",{dateStyle:"long"}),no:g.certificate_no,...g.variables||{}},docTitle:g.title},ls)})}),c!=null&&c.eligible&&(c!=null&&c.certificate_url)&&x.push({key:"sports-color",emoji:"🎖️",title:"เกียรติบัตรกีฬาสี",sub:`ทีมสี${e.house_color??""}`,onOpen:()=>window.open(c.certificate_url,"_blank")})}}catch{}x.push({key:"azfutsal",emoji:"⚽",title:"เกียรติบัตรฟุตซอล AZFUTSALCUP",sub:"เปิดดูในระบบฟุตซอล (ถ้ามี)",onOpen:()=>la(e.student_code)}),p.innerHTML=x.length?`
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      ${x.map(a=>`
        <div data-key="${mt(a.key)}" class="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm ${a.onOpen?"cursor-pointer hover:shadow-md hover:border-amber-300 active:scale-[0.98] transition":""}">
          <div class="text-3xl mb-2">${a.emoji}</div>
          <p class="text-xs font-bold text-gray-800 leading-snug">${mt(a.title)}</p>
          <p class="text-[10px] text-gray-500 mt-1">${mt(a.sub||"")}</p>
          ${a.onOpen?'<p class="text-[10px] text-indigo-600 mt-2 font-bold">กดเพื่อเปิด / บันทึก PDF</p>':""}
        </div>`).join("")}
    </div>
  `:'<p class="text-sm text-gray-400 text-center py-16">ยังไม่มีเกียรติบัตร</p>',x.forEach(a=>{var c;a.onOpen&&((c=p.querySelector(`[data-key="${CSS.escape(a.key)}"]`))==null||c.addEventListener("click",a.onOpen))})}let tt;async function xa(){return window.Html5Qrcode?window.Html5Qrcode:(tt||(tt=new Promise((e,t)=>{const n=document.createElement("script");n.src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js",n.onload=()=>window.Html5Qrcode?e(window.Html5Qrcode):t(new Error("โหลดตัวอ่าน QR Code ไม่สำเร็จ")),n.onerror=()=>t(new Error("โหลดตัวอ่าน QR Code ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ต")),document.head.appendChild(n)}).catch(e=>{throw tt=null,e})),tt)}async function wt(e,t){const n=await xa(),r=new n(e);return await r.start({facingMode:"environment"},{fps:25,aspectRatio:1},t,()=>{}),r}const Ae=e=>(e??"").replace(/\/\d+/,"").trim(),Ke=e=>!e.mySubmission||e.mySubmission.status==="rejected",J=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function ge(e,t){if(t!==void 0&&t!==window._pp5StudentNavigationToken)return;const n=document.getElementById("stu-content")||document.getElementById("main-content");n&&(n.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${e}</div>`)}function W(e,t="info"){const n={success:"bg-emerald-500",error:"bg-red-500",warning:"bg-amber-500",info:"bg-indigo-500"},r=document.createElement("div");r.className=`fixed top-4 left-1/2 -translate-x-1/2 z-[999] px-4 py-2.5 rounded-xl text-white text-sm
                 font-medium shadow-lg ${n[t]??n.info} transition-all`,r.textContent=e,document.body.appendChild(r),setTimeout(()=>r.remove(),2800)}const ba={present:"ม",absent:"ข",late:"ส",sick:"ป",excused:"ก"},ga={present:"bg-emerald-50 text-emerald-700",absent:"bg-red-50 text-red-600",late:"bg-amber-50 text-amber-700",sick:"bg-blue-50 text-blue-600",excused:"bg-purple-50 text-purple-600"},Ye={pending:{label:"รอดำเนินการ",cls:"bg-amber-50 text-amber-700 border-amber-200"},approved:{label:"อนุมัติแล้ว",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},rejected:{label:"ปฏิเสธ",cls:"bg-red-50 text-red-600 border-red-200"}},ot=["อา","จ","อ","พ","พฤ","ศ","ส"],Xe={pray:{label:"/",score:2,cls:"bg-emerald-50 text-emerald-700 border-emerald-100",title:"ละหมาด"},absent:{label:"X",score:0,cls:"bg-red-50 text-red-600 border-red-100",title:"ขาดละหมาด"},usor:{label:"U",score:2,cls:"bg-purple-50 text-purple-600 border-purple-100",title:"อูโซร"},followed:{label:"-",score:1,cls:"bg-blue-50 text-blue-600 border-blue-100",title:"ติดตามแล้ว"},avoid:{label:"N",score:-1,cls:"bg-orange-50 text-orange-600 border-orange-100",title:"หลีกเลี่ยง"}},ut=[{id:"musolla_male",label:"มูซอลลาชาย",detail:"ม.1 - ม.5 ชาย",icon:"🕌",genders:["ชาย"]},{id:"masjid_kuwait",label:"มัสยิดคูเวต",detail:"ม.6, ปวช. ชาย",icon:"🕌",genders:["ชาย"]},{id:"musolla_female_1",label:"มูซอลลาหญิง 1",detail:"โรงอาหาร",icon:"🕌",genders:["หญิง"]},{id:"musolla_female_2",label:"มูซอลลาหญิง 2",detail:"อาคาร 5",icon:"🕌",genders:["หญิง"]}];function fa(e){if(e!=null&&e.teacher_code)return ut;const t=String((e==null?void 0:e.gender)||"").trim(),n=ut.filter(r=>r.genders.includes(t));return n.length?n:ut}function ya(e){const t=String((e==null?void 0:e.main_room)||"").replace(/\s+/g,"").trim();if(!t)return{grade:null,isVoc:!1};const n=t.match(/^ม\.?([1-6])/);return{grade:n?parseInt(n[1],10):null,isVoc:t.startsWith("ปวช")}}function ha(e,t){if(String((e==null?void 0:e.gender)||"").trim()!=="ชาย")return"";const{grade:n,isVoc:r}=ya(e),d=t==="musolla_male",p=t==="masjid_kuwait";return!d&&!p?"":p&&!(n===6||r)?"นักเรียนชาย ม.1 - ม.5 ต้องสแกนที่มูซอลลาชาย ไม่สามารถบันทึกที่มัสยิดคูเวตได้":d&&!(n>=1&&n<=5)?"นักเรียนชาย ม.6 และ ปวช. ต้องสแกนที่มัสยิดคูเวต ไม่สามารถบันทึกที่มูซอลลาชายได้":""}function Tt(e){const n=(/^#[0-9a-f]{6}$/i.test(String(e??""))?e:"#059669").slice(1);return{r:parseInt(n.slice(0,2),16),g:parseInt(n.slice(2,4),16),b:parseInt(n.slice(4,6),16)}}function va({r:e,g:t,b:n}){return"#"+[e,t,n].map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join("")}function st(e,t,n){const r=Tt(e),d=Tt(t);return va({r:r.r+(d.r-r.r)*n,g:r.g+(d.g-r.g)*n,b:r.b+(d.b-r.b)*n})}function We(e){if(!e)return"—";const t=new Date(e);return`${t.getDate()}/${t.getMonth()+1}/${t.getFullYear()+543}`}function pt(e){if(!e)return"";const t=new Date(e),n=new Date;t.setHours(0,0,0,0),n.setHours(0,0,0,0);const r=Math.round((t-n)/864e5);return r>1?`อีก ${r} วัน`:r===1?"พรุ่งนี้":r===0?"วันนี้":r===-1?"เมื่อวาน":`ผ่านมาแล้ว ${Math.abs(r)} วัน`}function wa(e){var d,p,x;const t=((d=e.master_subjects)==null?void 0:d.subject_group)??"",n=e.skill_group??"";return(((x=(p=e.master_subjects)==null?void 0:p.teachers)==null?void 0:x.category)??"")==="ศาสนา"||t==="AGM"||t==="AGMVOC"?{bg:"bg-amber-50",border:"border-amber-200",text:"text-amber-800",tag:"bg-amber-100 text-amber-700",accent:"border-l-amber-400"}:t==="ACDMVOC"||n==="สามัญปวช"?{bg:"bg-purple-50",border:"border-purple-200",text:"text-purple-800",tag:"bg-purple-100 text-purple-700",accent:"border-l-purple-400"}:n==="ภาษา"?{bg:"bg-blue-50",border:"border-blue-200",text:"text-blue-800",tag:"bg-blue-100 text-blue-700",accent:"border-l-blue-400"}:Ut(n)?{bg:"bg-emerald-50",border:"border-emerald-200",text:"text-emerald-800",tag:"bg-emerald-100 text-emerald-700",accent:"border-l-emerald-400"}:n==="วิชาการ"?{bg:"bg-orange-50",border:"border-orange-200",text:"text-orange-800",tag:"bg-orange-100 text-orange-700",accent:"border-l-orange-400"}:{bg:"bg-gray-50",border:"border-gray-200",text:"text-gray-800",tag:"bg-gray-100 text-gray-600",accent:"border-l-gray-300"}}function _a(e,t={}){var $,O,K;const n=(($=e.master_subjects)==null?void 0:$.subject_group)??"",r=e.skill_group??"",d=((K=(O=e.master_subjects)==null?void 0:O.teachers)==null?void 0:K.category)??"",p=d==="ศาสนา"||n==="AGM"||n==="AGMVOC"?t.teacherReligionColor||"#b45309":n==="ACDMVOC"||r==="สามัญปวช"?t.teacherVocColor||"#7c3aed":r==="ภาษา"?t.teacherLanguageColor||"#2563eb":Ut(r)?t.teacherLifeColor||"#059669":r==="วิชาการ"?t.teacherAcademicColor||"#ea580c":t.teacherDefaultColor||"#059669",x=d==="ศาสนา"||n==="AGM"||n==="AGMVOC"?n==="AGMVOC"?"กลุ่มวิชาศาสนา ปวช":"กลุ่มวิชาศาสนา":n==="ACDMVOC"||r==="สามัญปวช"?"กลุ่มสามัญ ปวช":r?`กลุ่มทักษะ: ${r}`:"กลุ่มวิชาสามัญ",b=x.replace("กลุ่มทักษะ: ","");return{color:p,label:x,short:b,bg:st(p,"#ffffff",.9),badgeBg:st(p,"#ffffff",.86),border:st(p,"#ffffff",.35),text:st(p,"#000000",.35)}}function xt(e=0){const t=new Date,n=t.getDay(),r=new Date(t);r.setDate(t.getDate()-(n===0?6:n-1)),r.setDate(r.getDate()+e*7);const d=new Date(r);d.setDate(r.getDate()-1);const p={};p[0]=d;for(let x=1;x<=7;x++){const b=new Date(r);b.setDate(r.getDate()+x-1),p[x]=b}return p}function at(e){return`${e.getDate()}/${e.getMonth()+1}/${e.getFullYear()+543}`}const ft="12:20",Bt="12:50",$a="13:05",Sa=60;function Ge(e,t){const r=String(e||t||"").trim().match(/^(\d{1,2}):(\d{2})$/);if(!r)return Ge(t,ft);const d=Math.max(0,Math.min(23,parseInt(r[1],10))),p=Math.max(0,Math.min(59,parseInt(r[2],10)));return d*60+p}function rt(e){const t=(e%1440+1440)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function Ve(e){return String(e||"").split(/[\s,]+/).map(t=>t.trim()).filter(Boolean)}function Mt(e,t=!1){return e==null||e===""?t:["1","true","yes","on"].includes(String(e).trim().toLowerCase())}function ka(e,t={}){return String(e||"").trim()==="หญิง"?Mt(t.prayerSameRoomGuardFemaleEnabled,!1):Mt(t.prayerSameRoomGuardMaleEnabled,!0)}function Nt(e){return String(e||"").replace(/\s+/g,"").trim()}function as(e,t={}){return e!=null&&e.student_code?Ve(t.prayerExtendedScannerStudents).includes(String(e.student_code).trim()):!1}function rs(e,t={}){if(!(e!=null&&e.student_code)||!e.can_scan_prayer)return!1;const n=String(e.student_code).trim(),r=Ve(t.prayerScannerSun),d=Ve(t.prayerScannerMon),p=Ve(t.prayerScannerTue),x=Ve(t.prayerScannerWed),b=Ve(t.prayerScannerThu);if(!(r.includes(n)||d.includes(n)||p.includes(n)||x.includes(n)||b.includes(n)))return!0;const O=new Date().getDay();return!!(O===0&&r.includes(n)||O===1&&d.includes(n)||O===2&&p.includes(n)||O===3&&x.includes(n)||O===4&&b.includes(n))}function _t(e={},t=!1){const r=["Sun","Mon","Tue","Wed","Thu"][new Date().getDay()],d=r?e[`prayerScan${r}StartTime`]:null,p=r?e[`prayerScan${r}EndTime`]:null;if(d&&p){const K=Ge(d,ft),F=Ge(p,Bt);return{start:K,end:F,startLabel:rt(K),endLabel:rt(F)}}const x=Ge(e.prayerScanStartTime,ft),b=Ge(e.prayerScanEndTime,Bt),$=Ge(e.prayerScanExtendedEndTime,$a),O=t?$:b;return{start:x,end:O,startLabel:rt(x),endLabel:rt(O)}}function Je(e={},t=!1){const n=new Date,r=n.getHours(),d=n.getMinutes(),p=r*60+d,{start:x,end:b}=_t(e,t);return b<x?p>=x||p<=b:p>=x&&p<=b}function Ea(e={},t=!1){const n=new Date,r=n.getHours()*3600+n.getMinutes()*60+n.getSeconds(),{start:d,end:p}=_t(e,t),x=d*60;let b=p*60,$=r;return p<d&&$<x&&($+=86400),p<d&&(b+=86400),Math.max(0,b-$)}function La(e){const t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Re(e){var x,b;let t=e.getFullYear();const n=((x=window._pp5SystemCfg)==null?void 0:x.academicYear)||((b=window._pp5SystemCfg)==null?void 0:b.academic_year)||2569,r=parseInt(n)-543;(t>2030||t<2024)&&(t=r);const d=String(e.getMonth()+1).padStart(2,"0"),p=String(e.getDate()).padStart(2,"0");return`${t}-${d}-${p}`}function ns(e,t=[]){const n=t.map(x=>x.check_date).filter(Boolean).sort()[0],r=e||n||new Date().toISOString().slice(0,10),d=new Date(r);d.setHours(0,0,0,0);const p=d.getDay();return p&&d.setDate(d.getDate()-p),Array.from({length:20},(x,b)=>{const $=Array.from({length:5},(O,K)=>{const F=new Date(d);return F.setDate(d.getDate()+b*7+K),{date:F,ds:Re(F),day:ot[K]}});return{n:b+1,days:$}})}function Dt(e,t){const n=Object.fromEntries((t??[]).map(r=>[r.column_id,r.score]));return(e??[]).map(r=>({...r,score:n[r.id]??null}))}async function ir(e,t){var ue,ae,ke,re,ye,he;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`,t);const[n,r,d,p,x,b,$,O,K,F]=await Promise.all([lt(e.id).catch(()=>[]),vt(e.id).catch(()=>[]),Gt(e.id).catch(()=>({linked:[],unlinked:[]})),Ps(e.id).catch(()=>[]),Rs(e.id).catch(f=>(console.error("[student GPA] โหลดเกรดเฉลี่ยไม่สำเร็จ",f),{samai:[],sasana:[],error:we(f)})),Qe().catch(()=>({})),Ht(e.main_room).catch(()=>null),Qt(e.id).catch(()=>[]),(ue=window._pp5StudentAcademicTerms)!=null&&ue.length?Promise.resolve(window._pp5StudentAcademicTerms):Rt().catch(()=>[]),Be.rpc("asr_prayer_my_access").then(({data:f,error:T})=>T?null:f).catch(()=>null)]);window._pp5AsrPrayerAccess=F;const U=da(K,b),a=It({academic_year:Number(b.academicYear??b.academic_year??2568),semester:Number(b.semester??1)});let c=a;try{const f=localStorage.getItem(`pp5_student_score_term_${e==null?void 0:e.id}`);U.some(T=>It(T)===f)&&(c=f)}catch{}const _=O.filter(Ke).sort((f,T)=>(f.due_at?new Date(f.due_at).getTime():1/0)-(T.due_at?new Date(T.due_at).getTime():1/0)),C=r.filter(f=>f.status==="pending"),g=r.slice(0,3),q=as(e,b),E=await Promise.all(n.map(f=>Kt(f.id,e.id).catch(()=>[]))),L=n.flatMap((f,T)=>(E[T]??[]).map(M=>({...M,_class:f}))),z=await Xt(L.map(f=>f.id),e.id).catch(()=>new Set),Z=L.filter(f=>{const T=f.attempts.some(pe=>pe.status==="in_progress"),M=f.status==="closed"&&f.makeupAccess&&Date.now()>=new Date(f.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(f.makeupAccess.closes_at).getTime();if(f.status!=="started"&&!(f.status==="closed"&&(M||T))||z.has(f.id))return!1;const Q=f.attempts.filter(pe=>pe.status==="submitted"||pe.status==="terminated_violation").length;return!(f.attempts.length&&f.attempts[f.attempts.length-1].status==="terminated_violation")&&Q<f.max_attempts}),se=$&&Number($.head_student_id)===Number(e.id),ie=$&&Number($.vice_head_student_id)===Number(e.id),_e=(b.council_test_student_codes||"").split(/[\s,]+/).map(f=>f.trim()).filter(Boolean),fe=b.council_visible_to_all!=="false"||_e.includes(e.student_code);let $e=!1;try{const{data:f,error:T}=await Be.rpc("get_terangganu_access");T||($e=(f==null?void 0:f.visible)===!0&&(f==null?void 0:f.student_allowed)===!0)}catch{$e=!1}let je=0,Te={};try{const[f,T]=await Promise.all([aa(),Promise.resolve(Be.from("regrade_subjects").select("id",{count:"exact",head:!0}).eq("student_id",e.id).eq("status","กำลังดำเนินการปรับแก้")).catch(()=>({count:0}))]);Te=f||{},je=Number(T==null?void 0:T.count)||0}catch{je=0}const Me=ra(Te,"student",{badge:je});let Se=!0;try{const{data:f}=await Be.from("settings").select("value").eq("key","sports_visibility").maybeSingle();f!=null&&f.value&&(Se=f.value.enabled!==!1&&f.value.student_menu!==!1)}catch{Se=!0}let i=!1;try{const{data:f}=await Be.from("azfutsal_players").select("id").eq("student_id",e.id).maybeSingle();i=!!f}catch{i=!1}let h=!1;try{const{data:f}=await Be.from("attendance_delegates").select("id, classes!inner(attendance_delegate_enabled)").eq("student_id",e.id).eq("classes.attendance_delegate_enabled",!0).limit(1);h=!!(f!=null&&f.length)}catch{h=!1}const u=`<section class="mb-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-4 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h2 class="text-sm font-bold text-indigo-900">🗓️ ภาคเรียนที่กำลังดู</h2>
        <p class="mt-1 text-xs text-indigo-700">ข้อมูลการเรียน งาน และกิจกรรมในหน้าภาพรวมเป็นภาคเรียนปัจจุบัน หากเลือกย้อนหลัง ระบบจะเปิดหน้าคะแนนของเทอมนั้น</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
        <span>เลือกภาคเรียน</span>
        <select id="student-overview-term-switcher" aria-label="เลือกภาคเรียนจากหน้าภาพรวม"
          class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-200">
          ${ia(U,c,a)}
        </select>
      </label>
    </div>
  </section>`;ge(`
    ${u}
    <!-- Profile card -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6 mb-4 flex items-center gap-4 sm:gap-6">
      <div class="w-14 h-20 rounded-t-2xl rounded-b-lg overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-2xl font-bold shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover object-top"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <p class="font-bold text-gray-800 text-base truncate">${e.full_name}</p>
          ${se?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
              👑 หัวหน้าห้อง
            </span>
          `:""}
          ${ie?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
              🥈 รองหัวหน้าห้อง
            </span>
          `:""}
        </div>
        <p class="text-xs text-gray-400 mt-0.5 truncate">รหัส ${e.student_code} · ${Ae(e.main_room??"—")}</p>
      </div>
    </div>

    ${Me?`<div class="mb-4">${Me}</div>`:""}

    <!-- ระบบอื่น ๆ — กริดไอคอนแอปเลื่อนแนวนอนได้ถ้ามีมากกว่าที่จอแสดงพอดี (sportsVisible/councilVisible/
         terangganuVisible/can_scan_prayer ล้วนเปิด-ปิดแยกอิสระ รวมกันอาจเกิน 4 ช่องได้)
         — เกียรติบัตรแสดงเสมอ ส่วนที่เหลือ conditional เหมือนเดิมทุกประการ แค่เปลี่ยนรูปแบบจากแบนเนอร์
         เต็มแถว/แถบเมนูล่างถาวร (กีฬาสี) มาเป็นไอคอน -->
    <div class="mb-4">
      <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2 px-0.5">ระบบอื่น ๆ</p>
      ${[Se,i,fe,$e,e.can_scan_prayer,h,F==null?void 0:F.can_manage,F==null?void 0:F.can_view_all,((F==null?void 0:F.assignments)??[]).length>0].filter(Boolean).length+1>5?'<p class="text-[10px] text-gray-400 mb-1.5 px-0.5">👉 เลื่อนซ้าย-ขวาเพื่อดูระบบทั้งหมด</p>':""}
      <div class="flex gap-3 overflow-x-auto pb-1">
        ${ze({id:"btn-stu-my-certificates",emoji:"🎖️",label:"เกียรติบัตร<br>ของฉัน",from:"#FCE7A8",to:"#E3B657"},b.iconTileStyle)}
        ${Se?ze({emoji:"🏆",label:"กีฬาสี",from:"#FDD9B5",to:"#E8865C",onclick:"window._stuNav('sports')"},b.iconTileStyle):""}
        ${i?ze({emoji:"⚽",label:"ฟุตซอล",from:"#C6E6FA",to:"#4F9BD6",onclick:"window._stuNav('futsal')"},b.iconTileStyle):""}
        ${fe?ze({emoji:"🏛️",label:"สภา<br>นักเรียน",from:"#E2D3F5",to:"#9663D1",onclick:"window.location.href='council.html'"},b.iconTileStyle):""}
        ${$e?ze({emoji:"⚜️",label:"ค่าย<br>TERANGGANU",from:"#B7ECDB",to:"#3F9C7E",onclick:"window.location.href='terangganu.html'"},b.iconTileStyle):""}
        ${e.can_scan_prayer?ze({emoji:"🗂️",label:"ประวัติ<br>การสแกน",from:"#B7ECDB",to:"#5FBFA3",onclick:"window._stuNav('prayer_scan_history')"},b.iconTileStyle):""}
        ${F!=null&&F.can_manage||F!=null&&F.can_view_all||((F==null?void 0:F.assignments)??[]).length>0?ze({emoji:"🕌",label:"ละหมาด<br>อัซรี",from:"#CDEEDB",to:"#48A77E",onclick:"window._stuNav('asr_prayer')"},b.iconTileStyle):""}
        ${h?ze({id:"student-attendance-delegate-tile",emoji:"✅",label:"เช็คชื่อ<br>แทนครู",from:"#CDEBD6",to:"#4CA778",onclick:"window._stuNav('attendance_delegate')"},b.iconTileStyle):""}
      </div>
    </div>

    <!-- Scanner Access Banner — เร่งด่วน/ตามช่วงเวลาจริง จึงยังคงเป็นแบนเนอร์เด่นเหมือนเดิม ไม่ยุบเป็นไอคอน -->
    ${rs(e,b)&&Je(b,q)?`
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
    ${Z.map(f=>{var M,Q;const T=f.attempts.some(ee=>ee.status==="in_progress");return`
      <div class="relative overflow-hidden rounded-2xl border shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4"
        style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-color:rgba(99,102,241,.3)">
        <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">📝</div>
        <div class="min-w-0 z-10">
          <h4 class="font-bold text-sm sm:text-base">📝 ${T?"กำลังทำแบบทดสอบอยู่":"มีแบบทดสอบเปิดสอบอยู่ตอนนี้"}</h4>
          <p class="text-xs text-indigo-100 mt-1 truncate">${J(f.title)} · ${J(((Q=(M=f._class)==null?void 0:M.master_subjects)==null?void 0:Q.subject_name)??"")}</p>
        </div>
        <button onclick="window._stuStartQuiz('${f.id}')" class="relative z-10 px-4 py-2 bg-white text-indigo-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-indigo-50 active:scale-95 transition-all shadow flex-shrink-0">
          ${T?"ทำต่อ →":"เข้าสอบ →"}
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
        <p class="text-xl sm:text-3xl font-bold text-amber-600">${C.length}</p>
        <p class="text-[9px] sm:text-xs text-gray-400 mt-0.5 leading-tight">คำร้อง<br>รอดำเนินการ</p>
      </button>
      <button type="button" onclick="window._stuNav('requests')" class="bg-white rounded-xl border border-gray-200 shadow-md p-2.5 sm:p-4 text-center relative active:scale-95 transition-transform">
        <span class="absolute top-1.5 right-2 text-gray-300 text-xs">›</span>
        <p class="text-xl sm:text-3xl font-bold text-blue-600">${r.length}</p>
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
      ${(()=>{const f=`stu_ann_seen_${e.id}`,T=new Set(JSON.parse(localStorage.getItem(f)??"[]")),M=p.filter(Q=>!T.has(Q.id)).length;return`<button id="btn-stu-anns"
          class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
          style="background:linear-gradient(135deg,#d97706,#b45309)">
          <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
          <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
          <p class="text-xl mb-2 relative">📢</p>
          <p class="font-bold text-sm text-white relative">ประกาศของฉัน</p>
          <p class="text-[10px] text-amber-200 mt-0.5 relative">${p.length} รายการ</p>
          ${M>0?`<span class="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-md">${M}</span>`:""}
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
    ${(()=>{const f=_.length>0,T=_[0],M=T!=null&&T.due_at?new Date(T.due_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):null;return`<button onclick="window._stuNav('assignments')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150 w-full mb-4 flex items-center gap-3"
        style="background:linear-gradient(135deg,${f?"#dc2626,#b91c1c":"#059669,#047857"})">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-2xl relative flex-shrink-0">📝</p>
        <div class="relative min-w-0 flex-1">
          <p class="font-bold text-sm text-white">ภาระงานของฉัน</p>
          <p class="text-[11px] ${f?"text-red-200":"text-emerald-200"} mt-0.5 truncate">${f?`ค้างอยู่ ${_.length} ชิ้น · ใกล้สุด: ${J(T.title)}${M?` (${M})`:""}`:"ไม่มีงานค้าง 🎉"}</p>
        </div>
        <p class="relative text-white text-lg flex-shrink-0">→</p>
      </button>`})()}

    <!-- รูทีนของวัน -->
    ${(()=>{const T=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"][new Date().getDay()],M=new Date,Q=M.getHours()*3600+M.getMinutes()*60+M.getSeconds(),ee=oe=>{if(!oe)return null;const[ve,o]=oe.split(":").map(Number);return ve*3600+o*60},pe=d.linked.map(({cls:oe,sched:ve,period:o})=>{var I,B;const S=oe==null?void 0:oe.master_subjects,A=ee(o==null?void 0:o.start_time),v=ee(o==null?void 0:o.end_time),k=A!=null&&v!=null&&Q>=A&&Q<v,m=v!=null&&Q>=v,s=k?"🟢":m?"✅":"⬜",l=o?`${(I=o.start_time)==null?void 0:I.slice(0,5)}–${(B=o.end_time)==null?void 0:B.slice(0,5)}`:`คาบ ${ve.period_no}`;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">${s}</span>
          <div class="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 text-xs font-bold text-emerald-700">${ve.period_no}</div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${(S==null?void 0:S.subject_name)??ve.subject_name??"—"}</p>
            <p class="text-[11px] text-gray-400">${l} · ${(oe==null?void 0:oe.class_name)??""}</p>
          </div>
          ${k?'<span id="stu-period-countdown" class="text-xs font-bold text-emerald-600 tabular-nums flex-shrink-0">—</span>':""}
        </div>`}).join(""),de=p.filter(oe=>oe.ann_type==="deadline"&&oe.deadline_at&&new Date(oe.deadline_at)>M).sort((oe,ve)=>new Date(oe.deadline_at)-new Date(ve.deadline_at)).slice(0,5),qe=oe=>{const ve=new Date(oe)-M,o=Math.floor(ve/6e4);if(o<60)return`<span class="text-red-600 font-bold text-[10px]">🔴 อีก ${o} น.</span>`;const S=Math.floor(o/60);return S<24?`<span class="text-orange-500 font-semibold text-[10px]">🟠 อีก ${S} ชม. ${o%60} น.</span>`:`<span class="text-amber-600 text-[10px]">📅 อีก ${Math.floor(S/24)} วัน</span>`},Ie=de.map(oe=>{var o,S;const ve=(o=oe.cls)==null?void 0:o.master_subjects;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">⏰</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${oe.title??""}</p>
            <p class="text-[10px] text-gray-400 truncate">${(ve==null?void 0:ve.subject_name)??""} · ${((S=oe.cls)==null?void 0:S.class_name)??""}</p>
          </div>
          <div class="flex-shrink-0">${qe(oe.deadline_at)}</div>
        </div>`}).join("");return`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md mb-4 overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0 flex-wrap">
            <span class="text-sm font-bold text-gray-700 whitespace-nowrap">📅 ${T}</span>
            <span class="text-xs font-medium text-gray-500 whitespace-nowrap bg-gray-100 px-2 py-0.5 rounded-full">${M.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"})}</span>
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
        ${Ie?`
        <div class="px-3 py-1.5 bg-amber-50 border-t border-amber-100 border-b border-amber-100">
          <p class="text-[10px] font-semibold text-amber-600 uppercase tracking-wide">⏰ กำหนดการ</p>
        </div>
        <div class="px-4">${Ie}</div>`:""}
      </div>`})()}


    <!-- Recent requests -->
    ${g.length>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📋 คำร้องล่าสุด</h3>
        <button onclick="window._stuNav('requests')" class="text-xs text-emerald-600 font-medium">ดูทั้งหมด →</button>
      </div>
      <div class="divide-y divide-gray-50">
        ${g.map(f=>{var Q;const T=Ye[f.status]??Ye.pending,M=f.classes;return`<div class="px-4 py-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-semibold text-gray-800 truncate">${((Q=M==null?void 0:M.master_subjects)==null?void 0:Q.subject_name)??"—"}</p>
                <p class="text-[11px] text-gray-400 mt-0.5">${f.request_type} · ${We(f.requested_date)}</p>
              </div>
              <span class="flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${T.cls}">${T.label}</span>
            </div>
          </div>`}).join("")}
      </div>
    </div>`:`
    <div class="text-center py-8 text-gray-300">
      <p class="text-3xl mb-2">📭</p>
      <p class="text-sm">ยังไม่มีคำร้อง</p>
    </div>`}
  `,t),na();const j=document.getElementById("stu-live-clock");if(j){const f=()=>{const M=new Date;j.textContent=`${String(M.getHours()).padStart(2,"0")}:${String(M.getMinutes()).padStart(2,"0")}:${String(M.getSeconds()).padStart(2,"0")}`};f();const T=setInterval(()=>{if(!document.getElementById("stu-live-clock")){clearInterval(T);return}f()},1e3)}const P=(f,T)=>{const M=document.createElement("div");return M.className="stu-fullpop fixed inset-0 z-[400] bg-white flex flex-col",M.innerHTML=`
    <div class="flex items-center gap-3 px-4 py-4 border-b border-gray-100 flex-shrink-0">
      <button id="stu-popup-back" class="text-emerald-600 font-medium text-sm">← กลับ</button>
      <h3 class="font-bold text-gray-800 flex-1">${f}</h3>
    </div>
    <div class="flex-1 overflow-y-auto px-4 py-4">${T}</div>`,document.body.appendChild(M),M.querySelector("#stu-popup-back").addEventListener("click",()=>M.remove()),M},N=d.linked.find(({period:f})=>{if(!(f!=null&&f.start_time)||!(f!=null&&f.end_time))return!1;const T=new Date,M=T.getHours()*3600+T.getMinutes()*60+T.getSeconds(),[Q,ee]=f.start_time.split(":").map(Number),[pe,de]=f.end_time.split(":").map(Number);return M>=Q*3600+ee*60&&M<pe*3600+de*60});if(N){const f=(()=>{const[M,Q]=N.period.end_time.split(":").map(Number);return M*3600+Q*60})(),T=setInterval(()=>{const M=document.getElementById("stu-period-countdown");if(!M){clearInterval(T);return}const Q=new Date().getHours()*3600+new Date().getMinutes()*60+new Date().getSeconds(),ee=Math.max(0,f-Q);if(ee===0){M.textContent="หมดคาบ",clearInterval(T);return}const pe=Math.floor(ee/3600),de=Math.floor(ee%3600/60),qe=ee%60;M.textContent=`${String(pe).padStart(2,"0")}:${String(de).padStart(2,"0")}:${String(qe).padStart(2,"0")}`},1e3)}const w={general:{icon:"📢",label:"ประกาศ",bg:"bg-gray-50",border:"border-gray-200"},deadline:{icon:"⏰",label:"กำหนดส่งงาน/สอบ",bg:"bg-red-50",border:"border-red-200"},learning_doc:{icon:"📄",label:"เอกสารประกอบการเรียน",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{icon:"📝",label:"แบบฝึกเพิ่มเติม",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{icon:"📋",label:"แนวข้อสอบ",bg:"bg-amber-50",border:"border-amber-200"}},X=f=>{if(!f)return"";const T=new Date(f),Q=Math.floor((T-new Date)/6e4),ee=T.toLocaleDateString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});if(Q<0)return`<span class="text-red-500 text-xs font-bold">⛔ หมดเวลา · ${ee}</span>`;if(Q<60)return`<span class="text-red-600 text-xs font-bold">🔴 อีก ${Q} น. · ${ee}</span>`;const pe=Math.floor(Q/60);return pe<24?`<span class="text-orange-500 text-xs font-semibold">🟠 อีก ${pe} ชม. ${Q%60} น. · ${ee}</span>`:`<span class="text-amber-600 text-xs">📅 อีก ${Math.floor(pe/24)} วัน · ${ee}</span>`};(ae=document.getElementById("btn-stu-my-certificates"))==null||ae.addEventListener("click",()=>ss(e)),(ke=document.getElementById("btn-stu-anns"))==null||ke.addEventListener("click",()=>{const f=`stu_ann_seen_${e.id}`,T=new Set(JSON.parse(localStorage.getItem(f)??"[]"));p.forEach(ee=>T.add(ee.id)),localStorage.setItem(f,JSON.stringify([...T]));const M=document.querySelector("#btn-stu-anns span.absolute");M&&M.remove();const Q=p.length?`<div class="space-y-3">${p.map(ee=>{var qe,Ie,oe;const pe=w[ee.ann_type]??w.general,de=(qe=ee.cls)==null?void 0:qe.master_subjects;return`<div class="rounded-2xl border ${pe.border} ${pe.bg} p-4">
        <div class="flex items-center gap-2 mb-1 flex-wrap">
          ${ee.priority>0?'<span class="text-[10px] font-bold text-amber-600">📌</span>':""}
          <span class="text-[10px] text-gray-500">${pe.icon} ${pe.label}</span>
          <span class="text-[10px] text-gray-400 ml-auto">${(de==null?void 0:de.subject_name)??""} · ${((Ie=ee.cls)==null?void 0:Ie.class_name)??""}</span>
        </div>
        <p class="text-sm font-semibold text-gray-800">${ee.title??""}</p>
        ${ee.body?`<p class="text-xs text-gray-500 mt-1">${ee.body}</p>`:""}
        ${ee.ann_type==="deadline"&&ee.deadline_at?`<div class="mt-2">${X(ee.deadline_at)}</div>`:""}
        ${ee.file_url?`<a href="${ee.file_url}" target="_blank" class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">📎 เปิดไฟล์ →</a>`:""}
        ${(oe=ee.attachment_urls)!=null&&oe.length?`<div class="flex flex-wrap gap-1.5 mt-2">${ee.attachment_urls.map(ve=>`<a href="${J(ve.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100">📎 ${J(ve.name)}</a>`).join("")}</div>`:""}
      </div>`}).join("")}</div>`:'<p class="text-center text-gray-400 py-16 text-sm">ยังไม่มีประกาศ</p>';P("📢 ประกาศของฉัน",Q)}),(re=document.getElementById("btn-stu-gpa"))==null||re.addEventListener("click",()=>{const f=k=>{const m=k.filter(I=>I.grade!=null);if(!m.length)return null;const s=m.reduce((I,B)=>I+(B.credit||1),0),l=m.reduce((I,B)=>I+B.grade*(B.credit||1),0);return s>0?(l/s).toFixed(2):null},T=k=>k==null?"text-gray-400":k>=3.5?"text-emerald-600":k>=3?"text-blue-500":k>=2?"text-amber-600":"text-red-500",M=k=>k>=3.5?"ดีเยี่ยม":k>=3?"ดี":k>=2?"พอใช้":k>=1?"ผ่าน":"ไม่ผ่าน",Q=k=>k.loadError?'<span class="text-[10px] font-semibold text-red-500 whitespace-nowrap">⚠️ โหลดข้อมูลไม่ครบ</span>':k.grade==null&&k.totalCols>0?`<span class="text-[10px] font-semibold text-amber-500 whitespace-nowrap" title="ครูให้คะแนนแล้ว ${k.scoredCount}/${k.totalCols} ช่อง — วิชานี้ยังไม่ถูกนับเข้าเกรดเฉลี่ยจนกว่าจะครบ">⏳ ${k.scoredCount}/${k.totalCols} · ยังไม่นับเข้า GPA</span>`:null,ee=(k,m,s)=>{const I=k.filter(H=>H.grade!=null).reduce((H,D)=>H+(D.credit||1),0),B=parseFloat(m);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${s}" class="text-5xl font-extrabold ${m?T(B):"text-gray-300"} hover:opacity-70 transition">${m??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${m?T(B):"text-gray-400"}">${m?M(B):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${k.length?`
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
            ${k.map((H,D)=>`
            <tr class="border-b border-gray-50 hover:bg-gray-50 transition">
              <td class="px-4 py-2.5 text-gray-400">${D+1}</td>
              <td class="px-2 py-2.5 min-w-0">
                <p class="text-gray-400 font-mono text-[10px]">${H.subjectCode??""}</p>
                <p class="font-semibold text-gray-800 leading-tight">${H.subjectName}</p>
              </td>
              <td class="px-2 py-2.5 text-center text-gray-600">${H.credit}</td>
              <td class="px-2 py-2.5 text-center font-medium text-gray-700">${H.score!=null?H.score:Q(H)??"—"}</td>
              <td class="px-2 py-2.5 text-center font-bold ${T(H.grade)}">${H.grade!=null?H.grade.toFixed(1):Q(H)?"":"—"}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">${H.hasRetake?"✓":""}</td>
              <td class="px-2 py-2.5 text-center">
                <button class="gpa-pp5-btn px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold hover:bg-emerald-600 transition"
                  data-class-id="${H.classId}">→</button>
              </td>
            </tr>`).join("")}
            <!-- แถวรวม -->
            <tr class="border-t border-gray-200 bg-gray-50 font-semibold">
              <td colspan="2" class="px-4 py-2 text-xs text-gray-600 text-right">รวม</td>
              <td class="px-2 py-2 text-center text-gray-700">${I}</td>
              <td class="px-2 py-2 text-center text-gray-400">—</td>
              <td colspan="3"></td>
            </tr>
            <!-- แถว GPA -->
            <tr class="border-t-2 border-gray-300 bg-purple-50">
              <td colspan="2" class="px-4 py-2.5 text-xs font-bold text-gray-700 text-right">ผลการเรียนเฉลี่ยรายภาคเรียน</td>
              <td class="px-2 py-2.5 text-center text-xs text-gray-600">${I}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">—</td>
              <td class="px-2 py-2.5 text-center text-sm font-extrabold ${T(m?B:null)}">${m??"—"}</td>
              <td colspan="2"></td>
            </tr>
          </tbody>
        </table>
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},pe=(k,m,s)=>{const l=parseFloat(m);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${s}" class="text-5xl font-extrabold ${m?T(l):"text-gray-300"} hover:opacity-70 transition">${m??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${m?T(l):"text-gray-400"}">${m?M(l):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${k.length?`
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        ${k.map(I=>`
        <button class="gpa-pp5-btn text-left border border-gray-200 rounded-2xl p-3 hover:shadow-md transition bg-white" data-class-id="${I.classId}">
          <p class="text-[10px] text-gray-400 font-mono truncate">${I.subjectCode??""}</p>
          <p class="font-bold text-xs text-gray-800 leading-tight line-clamp-2 mt-0.5 min-h-[2rem]">${I.subjectName}</p>
          <div class="flex items-center justify-between mt-2 gap-1">
            <span class="text-[10px] text-gray-400 whitespace-nowrap">${I.credit} นก. ${I.hasRetake?"· แก้":""}</span>
            ${Q(I)??`<span class="text-lg font-extrabold ${T(I.grade)}">${I.grade!=null?I.grade.toFixed(1):"—"}</span>`}
          </div>
        </button>`).join("")}
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},de=f(x.samai),qe=f(x.sasana),Ie=k=>{const m=k==="samai"?x.samai:x.sasana,s=k==="samai"?de:qe;return(localStorage.getItem("studentGpaView")==="card"?"card":"table")==="card"?pe(m,s,k):ee(m,s,k)},ve=`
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
      <div id="gpa-pop-samai">${Ie("samai")}</div>
      <div id="gpa-pop-sasana" class="hidden">${Ie("sasana")}</div>`,o=P("🎓 เกรดเฉลี่ยของฉัน",ve),S=()=>{o.querySelectorAll(".gpa-pp5-btn").forEach(k=>{k.addEventListener("click",()=>{var s;const m=Number(k.dataset.classId);o.remove(),(s=window._stuOpenClass)==null||s.call(window,m)})}),["samai","sasana"].forEach(k=>{const m=o.querySelector(`#gpa-val-btn-${k}`);m&&m.addEventListener("click",()=>{const l=(k==="samai"?x.samai:x.sasana).filter(Y=>Y.grade!=null),I=l.reduce((Y,te)=>Y+(te.credit||1),0),B=l.reduce((Y,te)=>Y+te.grade*(te.credit||1),0),H=I>0?(B/I).toFixed(2):"—",D=document.createElement("div");D.className="fixed inset-0 z-[500] flex items-center justify-center bg-black/40 p-6",D.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-xs w-full text-center">
            <p class="font-bold text-gray-800 mb-4">สูตรการคำนวณเกรดเฉลี่ย</p>
            <div class="text-sm text-gray-600 mb-3">
              <p class="font-mono text-base font-semibold text-purple-700">
                Σ(เกรด × หน่วยกิต) ÷ Σหน่วยกิต
              </p>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-sm font-mono">
              <p class="text-gray-700">${B.toFixed(2)} ÷ ${I}</p>
              <p class="text-purple-700 font-bold text-lg mt-1">= ${H}</p>
            </div>
            <p class="text-xs text-gray-400 mt-3">คิดเฉพาะวิชาที่ครูให้คะแนนครบทุกช่องแล้วเท่านั้น (${l.length} วิชา)</p>
            <button id="gpa-tip-close" class="mt-4 w-full py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold">ปิด</button>
          </div>`,document.body.appendChild(D),D.querySelector("#gpa-tip-close").addEventListener("click",()=>D.remove()),D.addEventListener("click",Y=>{Y.target===D&&D.remove()})})})},A=()=>{const k=localStorage.getItem("studentGpaView")==="card"?"card":"table";o.querySelector("#gpa-view-table").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${k==="table"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`,o.querySelector("#gpa-view-card").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${k==="card"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`};A(),S();const v=k=>{localStorage.setItem("studentGpaView",k==="card"?"card":"table"),o.querySelector("#gpa-pop-samai").innerHTML=Ie("samai"),o.querySelector("#gpa-pop-sasana").innerHTML=Ie("sasana"),A(),S()};o.querySelector("#gpa-view-table").addEventListener("click",()=>v("table")),o.querySelector("#gpa-view-card").addEventListener("click",()=>v("card")),o.querySelectorAll(".gpa-pop-tab").forEach(k=>{k.addEventListener("click",()=>{const m=k.dataset.tab;o.querySelector("#gpa-pop-samai").classList.toggle("hidden",m!=="samai"),o.querySelector("#gpa-pop-sasana").classList.toggle("hidden",m!=="sasana"),o.querySelectorAll(".gpa-pop-tab").forEach(s=>{s.className=`gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold ${s.dataset.tab===m?"bg-purple-600 text-white":"text-gray-500 border border-gray-200"}`})})})}),window._stuOpenClassFromTT=f=>{var T;document.querySelectorAll(".stu-fullpop").forEach(M=>M.remove()),window._stuFromTimetable=!0,(T=window._stuOpenClass)==null||T.call(window,f)},window._stuBackFromSubject=()=>{window._stuFromTimetable?(window._stuFromTimetable=!1,window._stuOpenTimetablePopup?(window._stuNav("overview"),setTimeout(()=>window._stuOpenTimetablePopup(),300)):window._stuNav("overview")):window._stuNav("subjects")};const ne=async()=>{const f=P("📅 ตารางเรียน",`<div class="flex justify-center py-10 text-gray-300">
      <svg class="animate-spin h-6 w-6 text-teal-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg></div>`),{slots:T,periods:M}=await Hs(e.id).catch(()=>({slots:[],periods:[]})),Q=f.querySelector(".flex-1.overflow-y-auto");if(!Q)return;const ee=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"],pe=["อา","จ","อ","พ","พฤ","ศ","ส"],de=[0,1,2,3,4,5,6].filter(v=>T.some(k=>k.dow===v)),qe=new Date().getDay();let Ie="day",oe=de.includes(qe)?qe:de[0]??0;const ve={};T.forEach(v=>{ve[`${v.dow}-${v.periodNo}`]=v});const o=v=>{var D,Y,te,xe;const k=new Date,m=k.getHours()*3600+k.getMinutes()*60+k.getSeconds(),s={};T.filter(y=>y.dow===v&&y.span>1).forEach(y=>{for(let R=1;R<y.span;R++)s[y.periodNo+R]=y.periodNo});const l=((Y=(D=M.find(y=>y.period_no===5))==null?void 0:D.end_time)==null?void 0:Y.slice(0,5))??"",I=((xe=(te=M.find(y=>y.period_no===6))==null?void 0:te.start_time)==null?void 0:xe.slice(0,5))??"",B=l&&I?`${l}–${I}`:"";let H="";return M.forEach(y=>{var Oe,Ze;y.period_no===6&&M.find(Ue=>Ue.period_no===5)&&(H+=`<tr>
            <td colspan="2" class="bg-emerald-50 text-center py-2.5 border-b border-emerald-100">
              <p class="text-[11px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี</p>
              ${B?`<p class="text-[10px] text-emerald-500 mt-0.5">${B}</p>`:""}
            </td></tr>`);const R=ve[`${v}-${y.period_no}`],le=(R==null?void 0:R.span)??1,be=le>1?M.find(Ue=>Ue.period_no===y.period_no+le-1)??y:y,[Le,Ne]=(y.start_time??"0:0").split(":").map(Number),[ce,G]=(be.end_time??"0:0").split(":").map(Number),V=m>=Le*3600+Ne*60&&m<ce*3600+G*60,me=(Oe=R==null?void 0:R.cls)==null?void 0:Oe.master_subjects,Ee=["AGM","AGMVOC"].includes((me==null?void 0:me.subject_group)??""),Ce=R?Ee?"bg-amber-50":"bg-emerald-50":"",He=R?Ee?"text-amber-800":"text-emerald-800":"text-gray-300",De=s[y.period_no]!=null;H+=`<tr>
          <td class="border-b border-gray-100 border-r border-gray-100 text-center py-2 px-1 bg-gray-50 align-middle" style="width:56px">
            <p class="text-xs font-bold ${V?"text-emerald-600":"text-gray-500"}">คาบ ${y.period_no}</p>
            <p class="text-[10px] text-gray-400">${((Ze=y.start_time)==null?void 0:Ze.slice(0,5))??""}</p>
          </td>
          ${De?"":`
          <td class="border-b border-gray-100 p-1.5" style="vertical-align:stretch"
              ${le>1?`rowspan="${le}"`:""}
              ${R?`onclick="window._stuOpenClassFromTT(${R.cls.id})"`:""}>
            ${R?`
              <div class="rounded-xl ${Ce} border-l-4 ${Ee?"border-amber-400":"border-emerald-400"}
                px-3 py-2 shadow-sm hover:shadow-md transition cursor-pointer
                ${V?"ring-2 ring-emerald-400":""}"
                style="height:100%;min-height:${le>1?le*52:48}px;display:flex;flex-direction:column;justify-content:center">
                <p class="text-sm font-semibold ${He} leading-tight">${(me==null?void 0:me.subject_name)??"—"}</p>
                <p class="text-[10px] ${He} opacity-60 mt-0.5">${(me==null?void 0:me.subject_code)??""}</p>
                ${V?'<p id="tt-day-cd" class="text-[10px] font-bold text-emerald-600 tabular-nums mt-1">—</p>':""}
              </div>`:'<div class="h-10 flex items-center justify-center"><span class="text-xs text-gray-200">—</span></div>'}
          </td>`}
        </tr>`}),`<table class="w-full border-collapse">
        <tbody>${H}</tbody>
      </table>`},S=()=>{const v=`${Math.floor(100/(de.length+1))}%`,k=`<th style="width:${v}" class="py-2 text-[9px] text-gray-400 font-medium text-center border-r border-gray-100">คาบ</th>`+de.map(l=>`<th style="width:${v}" class="py-2 text-[9px] font-bold text-center border-r border-gray-100 last:border-0 ${l===qe?"text-teal-600":"text-gray-600"}">${pe[l]}</th>`).join(""),m={};de.forEach(l=>{m[l]=new Set});let s="";return M.forEach((l,I)=>{var D,Y,te,xe;const B=new Date;B.getHours()*3600+B.getMinutes()*60+B.getSeconds();const H=de.map(y=>{var He;if(m[y].has(l.period_no))return"";const R=ve[`${y}-${l.period_no}`],le=(R==null?void 0:R.span)??1,be=(He=R==null?void 0:R.cls)==null?void 0:He.master_subjects,Le=["AGM","AGMVOC"].includes((be==null?void 0:be.subject_group)??""),Ne=R?Le?"bg-amber-50":"bg-emerald-50":"",ce=R?Le?"text-amber-700":"text-emerald-700":"text-gray-200",G=le>1?M.find(De=>De.period_no===l.period_no+le-1)??l:l,[V,me]=(l.start_time??"0:0").split(":").map(Number),[Ee,Ce]=(G.end_time??"0:0").split(":").map(Number);for(let De=1;De<le;De++)m[y].add(l.period_no+De);return`<td style="width:${v};padding:2px" ${le>1?`rowspan="${le}"`:""}
            class="border-r border-gray-100 last:border-0 border-b border-gray-50 align-middle"
            ${R?`onclick="window._stuOpenClassFromTT(${R.cls.id})"`:""}>
            ${R?`
              <div class="rounded-lg ${Ne} border-l-2 ${Le?"border-amber-400":"border-emerald-400"}
                px-1 py-1 shadow-sm hover:shadow transition cursor-pointer text-center"
                style="min-height:${le>1?le*36:32}px;display:flex;flex-direction:column;justify-content:center">
                <p class="${ce} text-[8px] font-semibold leading-tight line-clamp-3">${(be==null?void 0:be.subject_name)??""}</p>
              </div>`:'<div style="height:32px"></div>'}
          </td>`}).join("");if(s+=`<tr>
          <td style="width:${v}" class="border-r border-gray-100 border-b border-gray-50 text-center py-1 bg-gray-50">
            <p class="text-[9px] font-bold text-gray-500">${l.period_no}</p>
            <p class="text-[8px] text-gray-300">${((D=l.start_time)==null?void 0:D.slice(0,5))??""}</p>
          </td>${H}</tr>`,l.period_no===5&&M.find(y=>y.period_no===6)){const y=((Y=l.end_time)==null?void 0:Y.slice(0,5))??"",R=((xe=(te=M.find(le=>le.period_no===6))==null?void 0:te.start_time)==null?void 0:xe.slice(0,5))??"";s+=`<tr><td colspan="${de.length+1}" class="bg-emerald-50 text-center py-1.5 border-b border-emerald-100">
            <p class="text-[9px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี${y&&R?` ${y}–${R}`:""}</p>
          </td></tr>`}}),`<div class="overflow-x-auto -mx-4">
        <table class="w-full border-collapse" style="min-width:100%">
          <thead><tr class="border-b-2 border-gray-200">${k}</tr></thead>
          <tbody>${s}</tbody>
        </table>
      </div>`},A=()=>{var k,m,s,l;const v=Ie==="week";if(Q.innerHTML=`
      <!-- mode toggle -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex gap-1 bg-gray-100 rounded-xl p-1">
          <button id="tt-btn-day" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${v?"text-gray-500":"bg-white shadow text-teal-600"}">รายวัน</button>
          <button id="tt-btn-week" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${v?"bg-white shadow text-teal-600":"text-gray-500"}">ทั้งสัปดาห์</button>
        </div>
        ${v?"":`
        <div class="flex items-center gap-2">
          <button id="tt-prev" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">◀</button>
          <span class="text-sm font-semibold text-gray-700">${ee[oe]}</span>
          <button id="tt-next" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">▶</button>
        </div>`}
      </div>
      ${v?S():o(oe)}
      ${T.length?"":'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลตารางสอน — ครูต้องเชื่อมตารางสอนก่อน</p>'}`,(k=Q.querySelector("#tt-btn-day"))==null||k.addEventListener("click",()=>{Ie="day",A()}),(m=Q.querySelector("#tt-btn-week"))==null||m.addEventListener("click",()=>{Ie="week",A()}),(s=Q.querySelector("#tt-prev"))==null||s.addEventListener("click",()=>{const I=de.indexOf(oe);oe=de[(I-1+de.length)%de.length],A()}),(l=Q.querySelector("#tt-next"))==null||l.addEventListener("click",()=>{const I=de.indexOf(oe);oe=de[(I+1)%de.length],A()}),!v&&Q.querySelector("#tt-day-cd")){const B=M.find(H=>{if(!ve[`${oe}-${H.period_no}`]||!H.end_time)return!1;const Y=new Date,te=Y.getHours()*3600+Y.getMinutes()*60+Y.getSeconds(),[xe,y]=H.end_time.split(":").map(Number),[R,le]=(H.start_time??"0:0").split(":").map(Number);return te>=R*3600+le*60&&te<xe*3600+y*60});if(B){const[H,D]=B.end_time.split(":").map(Number),Y=H*3600+D*60,te=setInterval(()=>{const xe=Q.querySelector("#tt-day-cd");if(!xe){clearInterval(te);return}const y=new Date,R=Math.max(0,Y-y.getHours()*3600-y.getMinutes()*60-y.getSeconds()),le=Math.floor(R/3600),be=Math.floor(R%3600/60),Le=R%60;xe.textContent=`${String(le).padStart(2,"0")}:${String(be).padStart(2,"0")}:${String(Le).padStart(2,"0")}`,R===0&&clearInterval(te)},1e3)}}};A()};(ye=document.getElementById("student-overview-term-switcher"))==null||ye.addEventListener("change",f=>{var M,Q;const T=f.target.value;try{localStorage.setItem(`pp5_student_score_term_${e==null?void 0:e.id}`,T)}catch{}T===a?(M=window._stuNav)==null||M.call(window,"overview"):(Q=window._stuNav)==null||Q.call(window,"scores")}),window._stuOpenTimetablePopup=ne,(he=document.getElementById("btn-stu-timetable"))==null||he.addEventListener("click",ne),window._stuStartQuiz=async f=>{try{const T=await Zt(f,e.id).catch(()=>null);if(T&&T.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${T.id}`;return}const M=await es(f);window.location.href=`quiz-exam.html?attempt=${M.id}`}catch(T){W("เข้าสอบไม่สำเร็จ: "+we(T),"error")}}}async function ja(e,t="life",n=null){var N;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[r,d]=await Promise.all([Qe().catch(()=>({})),Rt().catch(()=>[])]);Xs(r);const p=Number(r.academicYear??r.academic_year),x=Number(r.semester),b=Array.isArray(d)&&d.length?d:[{academic_year:p,semester:x,start_date:r.semester_start,end_date:r.semester_end,is_current:!0}],$=w=>`${Number(w.academic_year)}:${Number(w.semester)}`,O=`${p}:${x}`,K=n?`${Number(n.academicYear)}:${Number(n.semester)}`:null,F=localStorage.getItem(`pp5_student_score_term_${e.id}`),U=[K,F,O].find(w=>w&&b.some(X=>$(X)===w))??O,a=b.find(w=>$(w)===U)??b[0],c=Number(a.academic_year),_=Number(a.semester),C={...r,semester_start:a.start_date??r.semester_start,semester_end:a.end_date??r.semester_end},[g,q,E]=await Promise.all([Bs(e.id,c,_).catch(w=>({columns:[],scores:[],error:w})),Ms(e.id,c,_).catch(w=>({columns:[],scores:[],error:w})),Ns(e.id,c,_,C.semester_start,C.semester_end).then(w=>({records:w,error:null})).catch(w=>({records:[],error:w}))]),L=E.records,z=Dt(g.columns,g.scores),Z=Dt(q.columns,q.scores),se=Z.reduce((w,X)=>w+(parseFloat(X.score)||0),0),ie=Z.reduce((w,X)=>w+(parseFloat(X.max_score)||0),0),_e=ie>0?Math.round(se/ie*1e3)/10:0,fe=se>0?Zs(_e):null,$e=Object.fromEntries((L??[]).map(w=>[w.check_date,w.status])),je=ns(C.semester_start,L??[]),Te=je.flatMap(w=>w.days),Me=Te.reduce((w,X)=>{var ne;return w+(((ne=Xe[$e[X.ds]])==null?void 0:ne.score)??0)},0),Se=Te.length*2,i=Se?Math.max(0,Math.round(Me/Se*100)/10):0,h=(w,X,ne,ue)=>`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-bold text-gray-800 text-sm">${X} ${w}</h3>
        <span class="text-[11px] text-gray-400">${ne.length} หัวข้อ</span>
      </div>
      ${ne.length?`<div class="divide-y divide-gray-50">
        ${ne.map(ae=>`
          <div class="px-4 py-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-gray-700 truncate">${ae.name}</p>
              <p class="text-[11px] text-gray-400">${ae.sheet_col?`คอลัมน์ ${ae.sheet_col} · `:""}เต็ม ${ae.max_score??"—"}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <p class="text-lg font-bold ${ue}">${ae.score??"—"}</p>
              <p class="text-[10px] text-gray-400">/ ${ae.max_score??"—"}</p>
            </div>
          </div>`).join("")}
      </div>`:'<div class="py-8 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลคะแนน</div>'}
    </section>`,u=`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${E.error?'<div class="px-4 py-3 bg-amber-50 border-b border-amber-100 text-xs text-amber-800">โหลดคะแนนละหมาดไม่สำเร็จ กรุณากดรีเฟรชหรือลองใหม่อีกครั้ง</div>':""}
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 class="font-bold text-gray-800 text-sm">🕌 คะแนนละหมาด</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">20 สัปดาห์ · สัปดาห์ละ 5 วัน</p>
        </div>
        <div class="text-right">
          <p class="text-lg font-bold text-amber-600">${i}</p>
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
              ${w.days.map(X=>{const ne=$e[X.ds],ue=Xe[ne];return`<td class="px-1 py-1 text-center">
                  <span title="${(ue==null?void 0:ue.title)??"ยังไม่บันทึก"}" class="inline-flex items-center justify-center w-8 h-8 rounded-lg border text-[11px] font-bold ${(ue==null?void 0:ue.cls)??"bg-gray-50 text-gray-300 border-gray-100"}">${(ue==null?void 0:ue.label)??"—"}</span>
                </td>`}).join("")}
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="px-4 py-3 border-t border-gray-50 flex flex-wrap gap-2 text-[10px] text-gray-400">
        ${Object.values(Xe).map(w=>`<span><b class="${w.cls.split(" ").find(X=>X.startsWith("text-"))??""}">${w.label}</b> ${w.title}</span>`).join("")}
      </div>
    </section>
  `,j={life:"คะแนนทักษะชีวิต",prayer:"คะแนนละหมาด",reading:"คะแนนอ่านคิดวิเคราะห์ฯ"}[t]??"คะแนนทักษะชีวิต",P={life:h("คะแนนทักษะชีวิต","🌱",z,"text-emerald-600"),prayer:u,reading:`
      <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
        <div class="px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 class="font-bold text-gray-800 text-sm">📝 ผลประเมินการอ่าน</h3>
            <p class="text-[11px] text-gray-400 mt-0.5">คำนวณจากคะแนนอ่านคิดวิเคราะห์ฯ ทั้งหมด</p>
          </div>
          <div class="text-right flex-shrink-0">
            ${fe?`<span class="inline-flex px-3 py-1 rounded-full border text-sm font-bold ${fe.cls}">${fe.label}</span>`:'<span class="text-sm font-semibold text-gray-300">—</span>'}
            <p class="text-[11px] text-gray-400 mt-1">${se?`${_e} / 100`:"ยังไม่มีคะแนน"}</p>
          </div>
        </div>
        <div class="px-4 pb-4 grid grid-cols-2 gap-3 text-center">
          <div class="rounded-xl bg-sky-50 border border-sky-100 py-3">
            <p class="text-lg font-bold text-sky-700">${se||"—"}</p>
            <p class="text-[10px] text-sky-500">คะแนนรวม / ${ie||"—"}</p>
          </div>
          <div class="rounded-xl bg-indigo-50 border border-indigo-100 py-3">
            <p class="text-lg font-bold text-indigo-700">${se?_e:"—"}</p>
            <p class="text-[10px] text-indigo-500">คะแนนเทียบ 100</p>
          </div>
        </div>
      </section>
      ${h("คะแนนอ่านคิดวิเคราะห์ฯ","📖",Z,"text-sky-600")}
    `}[t]??h("คะแนนทักษะชีวิต","🌱",z,"text-emerald-600");ge(`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-1">
      <div>
        <h2 class="font-bold text-gray-800">📊 คะแนนของฉัน</h2>
        <p class="text-xs text-gray-400 mt-1">คะแนนประกอบรายภาคเรียน</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700">
        <span>ภาคเรียน</span>
        <select id="student-score-term" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700">
          ${b.slice().sort((w,X)=>$(w)===O?-1:$(X)===O?1:$(X).localeCompare($(w),void 0,{numeric:!0})).map(w=>`<option value="${J($(w))}" ${$(w)===U?"selected":""}>ภาค ${J(w.semester)}/${J(w.academic_year)}${$(w)===O?" (ปัจจุบัน)":" (ย้อนหลัง)"}</option>`).join("")}
        </select>
      </label>
    </div>
    <p class="text-xs text-gray-400 mb-2">ข้อมูลภาค ${_||"—"} / ${c||"—"} · ${U===O?"ภาคเรียนปัจจุบัน":"ข้อมูลย้อนหลัง"}</p>
    <p class="text-sm font-semibold text-gray-700 mb-4">${j}</p>
    ${P}
  `),(N=document.getElementById("student-score-term"))==null||N.addEventListener("change",w=>{const[X,ne]=String(w.target.value).split(":").map(Number);localStorage.setItem(`pp5_student_score_term_${e.id}`,`${X}:${ne}`),ja(e,t,{academicYear:X,semester:ne})})}async function yt(e){var C;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[t,n,r]=await Promise.all([lt(e.id).catch(()=>[]),Js().catch(()=>({})),Ds(e.id).catch(()=>[])]),d=Object.fromEntries(r.filter(g=>g.status==="pending").map(g=>[g.class_id,g])),p=["อา","จ","อ","พ","พฤ","ศ","ส"],x=t.length?await As(t.map(g=>g.id)).catch(()=>({})):{},b=g=>{const q=x[g]??[];if(!q.length)return"";const E={};return q.forEach(L=>{const z=L.day_of_week;E[z]||(E[z]=[]);const Z=L.span_periods??1;for(let se=0;se<Z;se++)E[z].push((L.period_no??0)+se)}),Object.entries(E).sort(([L],[z])=>Number(L)-Number(z)).map(([L,z])=>{const Z=[...new Set(z)].sort((ie,_e)=>ie-_e),se=Z.length===1?`คาบ ${Z[0]}`:`คาบ ${Z[0]}–${Z[Z.length-1]}`;return`${p[Number(L)]??L} ${se}`}).join(" · ")};if(!t.length){ge(`<div class="text-center py-16 text-gray-300">
      <p class="text-4xl mb-3">📚</p>
      <p class="font-medium text-gray-500">ยังไม่มีรายวิชา</p>
      <p class="text-xs mt-1">ติดต่อครูเพื่อลงทะเบียนรายวิชา</p>
    </div>`);return}const $=g=>{var L,z,Z;if(g.subject_group_override)return g.subject_group_override==="sasana";const q=((L=g.master_subjects)==null?void 0:L.subject_group)??"";return(((Z=(z=g.master_subjects)==null?void 0:z.teachers)==null?void 0:Z.category)??"")==="ศาสนา"||q==="AGM"||q==="AGMVOC"},O=t.filter(g=>!$(g)),K=t.filter(g=>$(g)),U=(localStorage.getItem("studentSubjectsView")==="grid"?"grid":"list")==="grid",a=localStorage.getItem("studentSubjectsGroup")==="sasana"?"sasana":"samai";window._stuSetSubjectView=g=>{localStorage.setItem("studentSubjectsView",g==="grid"?"grid":"list"),yt(e)},window._stuSetSubjectGroup=g=>{localStorage.setItem("studentSubjectsGroup",g==="sasana"?"sasana":"samai"),yt(e)};const c=g=>{const q=g.master_subjects,E=q==null?void 0:q.teachers,L=_a(g,n);return U?`<button onclick="window._stuOpenClass(${g.id})"
        class="min-h-[132px] border border-l-4 rounded-2xl shadow-md p-2.5 text-left cursor-pointer hover:shadow-md transition overflow-hidden"
        style="background:${L.bg}; border-color:${L.border}; border-left-color:${L.color};">
        <div class="h-full flex flex-col">
          <div class="flex items-start justify-between gap-1">
            <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold max-w-full truncate"
              style="background:${L.badgeBg}; color:${L.text};">${L.short}</span>
          </div>
          <div class="mt-2 min-w-0">
            <p class="font-bold text-[12px] leading-tight line-clamp-2" style="color:${L.text};">${(q==null?void 0:q.subject_name)??"—"}</p>
            <p class="text-[10px] text-gray-400 mt-0.5 font-mono truncate">${(q==null?void 0:q.subject_code)??""}</p>
            <p class="text-[10px] text-gray-500 mt-1 truncate">${Ae(g.class_name)}</p>
            ${b(g.id)?`<p class="text-[9px] text-indigo-500 mt-0.5 font-medium truncate">🕐 ${b(g.id)}</p>`:'<p class="text-[9px] text-amber-500 mt-0.5 font-medium">⚠️ ยังไม่มีตารางสอน</p>'}
          </div>
          <div class="mt-auto pt-2 flex items-center gap-1.5 min-w-0">
            ${E!=null&&E.image_url?`<img src="${E.image_url}" class="w-5 h-5 rounded-full object-cover flex-shrink-0"/>`:`<div class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-600 font-medium flex-shrink-0">${((E==null?void 0:E.full_name)??"ค").charAt(0)}</div>`}
            <span class="text-[10px] text-gray-500 truncate">${(E==null?void 0:E.full_name)??"—"}</span>
          </div>
        </div>
      </button>`:`<div onclick="window._stuOpenClass(${g.id})"
      class="border border-l-4 rounded-2xl shadow-md p-4 cursor-pointer hover:shadow-md transition"
      style="background:${L.bg}; border-color:${L.border}; border-left-color:${L.color};">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <p class="font-bold text-sm leading-tight" style="color:${L.text};">${(q==null?void 0:q.subject_name)??"—"}</p>
          <p class="text-xs text-gray-400 mt-0.5 font-mono">${(q==null?void 0:q.subject_code)??""}</p>
          <p class="text-[11px] font-medium mt-1" style="color:${L.text};">${L.label}</p>
        </div>
        <div class="flex flex-col items-end gap-1 flex-shrink-0">
          <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold"
            style="background:${L.badgeBg}; color:${L.text};">${L.short}</span>
          <span class="text-[10px] text-gray-400">${(q==null?void 0:q.credit)??"—"} หน่วยกิต</span>
        </div>
      </div>
      ${b(g.id)?`<p class="text-[11px] text-indigo-500 font-medium mt-2">🕐 ${b(g.id)}</p>`:'<p class="text-[11px] text-amber-500 font-medium mt-2">⚠️ ครูยังไม่เชื่อมตารางสอน — โปรดแจ้งครูทราบ</p>'}
      <div class="flex items-center gap-3 mt-2 pt-2 border-t border-white/60">
        <div class="flex items-center gap-1.5">
          ${E!=null&&E.image_url?`<img src="${E.image_url}" class="w-6 h-6 rounded-full object-cover"/>`:`<div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600 font-medium">${((E==null?void 0:E.full_name)??"ค").charAt(0)}</div>`}
          <span class="text-xs text-gray-600">${(E==null?void 0:E.full_name)??"—"}</span>
        </div>
        <span class="ml-auto text-xs text-gray-400">${Ae(g.class_name)}</span>
      </div>
    </div>`},_=(g,q,E)=>E.length?`
      <div class="mb-5">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-base">${q}</span>
          <h3 class="font-bold text-gray-700 text-sm">${g}</h3>
          <span class="ml-1 text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">${E.length} วิชา</span>
        </div>
        <div class="${U?"grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3":"space-y-3 sm:grid sm:grid-cols-2 sm:gap-3"}">
          ${E.map(c).join("")}
        </div>
      </div>`:"";ge(`
    <div class="flex items-center justify-between gap-3 mb-3">
      <h2 class="font-bold text-gray-800">📚 รายวิชาของฉัน <span class="text-sm font-normal text-gray-400">(${t.length} วิชา)</span></h2>
      <div class="flex items-center bg-gray-100 rounded-xl p-1 flex-shrink-0">
        <button type="button" onclick="window._stuSetSubjectView('list')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${U?"text-gray-400":"bg-white text-emerald-600 shadow-sm"}">แถบ</button>
        <button type="button" onclick="window._stuSetSubjectView('grid')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${U?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}">กริด</button>
      </div>
    </div>
    <div class="flex gap-2 mb-2">
      <button type="button" onclick="window._stuSetSubjectGroup('samai')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${a==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">📖 สามัญ (${O.length})</button>
      <button type="button" onclick="window._stuSetSubjectGroup('sasana')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${a==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">🕌 ศาสนา (${K.length})</button>
    </div>
    <div class="flex justify-end mb-4">
      <button id="btn-manage-subject-groups" type="button" class="text-xs text-indigo-600 font-semibold hover:text-indigo-800">🔧 จัดการกลุ่มรายวิชา</button>
    </div>
    ${a==="samai"?_("วิชาสามัญ","📖",O):_("วิชาศาสนา","🕌",K)}
  `),(C=document.getElementById("btn-manage-subject-groups"))==null||C.addEventListener("click",()=>{Ca(e,t,d,$)})}function Ca(e,t,n,r){var O;(O=document.getElementById("subject-group-mgr"))==null||O.remove();const d=document.createElement("div");d.id="subject-group-mgr",d.className="fixed inset-0 z-[400] bg-white flex flex-col";const p=(K,F)=>{const U=K.master_subjects,a=n[K.id];return`
    <div class="flex items-center justify-between gap-3 border border-gray-100 rounded-xl p-3">
      <p class="font-semibold text-sm text-gray-800 truncate min-w-0">${(U==null?void 0:U.subject_name)??"—"}</p>
      ${a?'<span class="text-[11px] font-semibold text-amber-500 whitespace-nowrap flex-shrink-0">⏳ รอตรวจสอบ</span>':F?`<button class="sgm-move-btn text-[11px] font-semibold text-indigo-600 border border-indigo-200 rounded-lg px-2.5 py-1.5 hover:bg-indigo-50 whitespace-nowrap flex-shrink-0"
              data-class-id="${K.id}" data-requested="samai">ย้ายไป 📖 สามัญ</button>`:""}
    </div>`};let x="samai";const b=()=>{const K=t.filter(U=>(r(U)?"sasana":"samai")===x),F=d.querySelector("#sgm-list");F.innerHTML=K.length?K.map(U=>p(U,x==="sasana")).join(""):'<p class="text-center text-gray-400 text-sm py-8">ไม่มีวิชาในกลุ่มนี้</p>',F.querySelectorAll(".sgm-move-btn").forEach(U=>{U.addEventListener("click",async()=>{var _,C;const a=Number(U.dataset.classId),c=t.find(g=>g.id===a);if(confirm(`ขอย้ายวิชา "${((_=c==null?void 0:c.master_subjects)==null?void 0:_.subject_name)??""}" ไปกลุ่ม 📖 สามัญ?
(ต้องรอแอดมินตรวจสอบและอนุมัติก่อนจึงจะมีผลจริง)`)){U.disabled=!0,U.textContent="กำลังส่ง...";try{await Fs(a,"samai"),us({title:"🔀 มีคำขอย้ายกลุ่มวิชาใหม่",body:`นักเรียนขอย้ายวิชา "${((C=c==null?void 0:c.master_subjects)==null?void 0:C.subject_name)??""}" ไปกลุ่ม 📖 สามัญ — รอตรวจสอบ`,url:"dashboard.html"}).catch(()=>{}),W("ส่งคำขอแล้ว รอแอดมินตรวจสอบ","success"),d.remove(),yt(e)}catch(g){W("ส่งคำขอไม่สำเร็จ: "+we(g),"error"),U.disabled=!1,U.textContent="ย้ายไป 📖 สามัญ"}}})})};d.innerHTML=`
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
    <div id="sgm-list" class="flex-1 overflow-y-auto px-4 py-3 space-y-2"></div>`,document.body.appendChild(d),d.querySelector("#sgm-back").addEventListener("click",()=>d.remove());const $=()=>{d.querySelector("#sgm-tab-samai").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,d.querySelector("#sgm-tab-samai").textContent=`📖 สามัญ (${t.filter(K=>!r(K)).length})`,d.querySelector("#sgm-tab-sasana").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,d.querySelector("#sgm-tab-sasana").textContent=`🕌 ศาสนา (${t.filter(K=>r(K)).length})`};d.querySelector("#sgm-tab-samai").addEventListener("click",()=>{x="samai",$(),b()}),d.querySelector("#sgm-tab-sasana").addEventListener("click",()=>{x="sasana",$(),b()}),$(),b()}async function qa(e,t="samai"){ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const n=await Qt(e.id).catch(()=>[]),r=a=>{var C,g,q,E,L;const c=((g=(C=a._class)==null?void 0:C.master_subjects)==null?void 0:g.subject_group)??"";return(((L=(E=(q=a._class)==null?void 0:q.master_subjects)==null?void 0:E.teachers)==null?void 0:L.category)??"")==="ศาสนา"||c==="AGM"||c==="AGMVOC"},d=n.filter(a=>!r(a)),p=n.filter(a=>r(a)),x=a=>a?new Date(a).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",b=(a,c)=>a.due_at?new Date(c).getTime()>new Date(a.due_at).getTime():!1,$=a=>a.due_at?Date.now()>new Date(a.due_at).getTime():!1,O=a=>{var g,q;const c=a.mySubmission,_=c?b(a,c.submitted_at):!1,C=!c&&$(a);return`<div onclick="window._stuOpenClass(${a.class_id})"
      class="bg-white rounded-2xl border ${c?"border-emerald-100":C?"border-red-200":"border-gray-200"} shadow-sm p-3.5 cursor-pointer hover:shadow-md transition">
      <div class="flex items-start justify-between gap-2 mb-1">
        <p class="text-[10px] font-semibold text-gray-400 truncate">${J(((q=(g=a._class)==null?void 0:g.master_subjects)==null?void 0:q.subject_name)??"")}</p>
        ${c?`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${_?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${_?"⏰ ส่งช้า":"✅ ทำแล้ว"}</span>`:`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${C?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${C?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      <p class="font-semibold text-gray-800 text-sm">${J(a.title)}</p>
      <p class="text-xs text-gray-400 mt-1">📅 กำหนดส่ง: ${x(a.due_at)}</p>
      ${ts(c)}
      ${c!=null&&c.teacher_feedback?`<p class="text-[11px] text-indigo-600 mt-1.5">💬 ${J(c.teacher_feedback)}</p>`:""}
    </div>`},K=a=>{if(!a.length)return'<div class="text-center py-14 text-gray-300"><p class="text-4xl mb-2">📭</p><p class="text-sm">ไม่มีงานในกลุ่มนี้</p></div>';const c=a.filter(Ke).sort((C,g)=>(C.due_at?new Date(C.due_at).getTime():1/0)-(g.due_at?new Date(g.due_at).getTime():1/0)),_=a.filter(C=>C.mySubmission&&C.mySubmission.status!=="rejected").sort((C,g)=>new Date(g.mySubmission.submitted_at).getTime()-new Date(C.mySubmission.submitted_at).getTime());return`
      <div class="mb-5">
        <p class="text-xs font-bold text-red-500 mb-2">🔴 ค้างอยู่ (${c.length})</p>
        ${c.length?`<div class="space-y-2.5">${c.map(O).join("")}</div>`:'<p class="text-xs text-gray-300">ไม่มีงานค้าง 🎉</p>'}
      </div>
      <div>
        <p class="text-xs font-bold text-emerald-600 mb-2">✅ ทำแล้ว (${_.length})</p>
        ${_.length?`<div class="space-y-2.5">${_.map(O).join("")}</div>`:'<p class="text-xs text-gray-300">ยังไม่มีงานที่ทำเสร็จ</p>'}
      </div>`},F=d.filter(Ke).length,U=p.filter(Ke).length;ge(`
    <div class="flex items-center justify-between gap-3 mb-4">
      <h2 class="font-bold text-gray-800">📝 ภาระงานของฉัน</h2>
    </div>
    <div class="flex gap-2 mb-4">
      <button data-grp="samai" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${t==="samai"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        📖 สามัญ ${F?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${t==="samai"?"bg-white/25":"bg-red-100 text-red-600"}">${F}</span>`:""}
      </button>
      <button data-grp="sasana" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${t==="sasana"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        🕌 ศาสนา ${U?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${t==="sasana"?"bg-white/25":"bg-red-100 text-red-600"}">${U}</span>`:""}
      </button>
    </div>
    <div id="stu-assign-content">${K(t==="sasana"?p:d)}</div>
  `),document.querySelectorAll(".stu-assign-tab").forEach(a=>{a.addEventListener("click",()=>qa(e,a.dataset.grp))})}async function Ia(e,t,n="todo",r=null){ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const p=(await lt(e.id,r==null?void 0:r.academicYear,r==null?void 0:r.semester).catch(()=>[])).find(s=>s.id===t);if(!p){ge('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}const{getClassAnnouncements:x}=await bt(async()=>{const{getClassAnnouncements:s}=await import("./api-XrgLst9f.js").then(l=>l.eE);return{getClassAnnouncements:s}},__vite__mapDeps([0,1,2,3])).catch(()=>({})),[{columns:b,scores:$},O,K,F,U,a,c]=await Promise.all([Ss(e.id,t).catch(()=>({columns:[],scores:[]})),ks(e.id,t).catch(()=>[]),vt(e.id).catch(()=>[]),x?x(t).catch(()=>[]):Promise.resolve([]),Kt(t,e.id).catch(()=>[]),Es(t,e.id).catch(()=>[]),Ls(t).catch(()=>[])]),_=await Xt(U.map(s=>s.id),e.id).catch(()=>new Set),C=window._pp5SystemCfg??await Qe().catch(()=>({})),g=Ks(C.semester_start),q=c.find(s=>g>=s.week_start&&g<=s.week_end),E=K.filter(s=>{var l;return((l=s.classes)==null?void 0:l.id)===t}),L=Object.fromEntries($.map(s=>[s.assignment_id,s])),z=p.master_subjects,Z=z==null?void 0:z.teachers,se=await is(t).catch(()=>(W("โหลดค่าปัดเลขร่วมไม่สำเร็จ","error"),null)),ie=s=>bs(b,s,l=>{var I,B;return((I=L[l])==null?void 0:I.final_score)??((B=L[l])==null?void 0:B.original_score)},L[s.id]),_e=b.filter(dt),fe=b.filter(s=>s.column_type==="derived"),$e=b.filter(s=>!kt(s)&&!dt(s)&&!["override","derived"].includes(s.column_type)),je=b.filter(s=>kt(s)&&!dt(s)&&!["override","derived"].includes(s.column_type)),Te=$e.reduce((s,l)=>s+(l.max_score||0),0),Me=je.reduce((s,l)=>s+(l.max_score||0),0),Se=$e.reduce((s,l)=>s+ie(l),0),i=je.reduce((s,l)=>s+ie(l),0),h=_e.reduce((s,l)=>s+ie(l),0),u=fe.reduce((s,l)=>s+ie(l),0),j=fe.reduce((s,l)=>s+Number(l.max_score||0),0),P=Se+i+u,N=ps(se,P),w=Te+Me+j,X=w>0?N/w*100:0,ne=b.filter(xs),ue=ne.filter(s=>{const l=L[s.id];return s.column_type==="derived"||l&&(l.final_score!=null||l.original_score!=null)}),ae=ne.length>0&&ue.length===ne.length,ke=O.length,re=O.filter(s=>s.status==="present").length,ye=ke>0?Math.round(re/ke*100):null,he=s=>s>=80?{label:"ดีเยี่ยม",cls:"bg-emerald-100 text-emerald-700"}:s>=65?{label:"ดี",cls:"bg-blue-100 text-blue-700"}:s>=50?{label:"พอใช้",cls:"bg-yellow-100 text-yellow-700"}:{label:"ปรับปรุง",cls:"bg-red-100 text-red-600"},f=s=>s>=80?4:s>=75?3.5:s>=70?3:s>=65?2.5:s>=60?2:s>=55?1.5:s>=50?1:0,T=ae&&w>0?{...he(X),point:f(X)}:null,M=s=>{const l=L[s.id],B=s.column_type==="derived"||l&&(l.final_score!=null||l.original_score!=null)?ie(s):null,H=B!=null&&s.max_score>0?Math.round(B/s.max_score*100):null,D=(l==null?void 0:l.retake_score)!=null;return`<tr class="border-b border-gray-100 last:border-0">
      <td class="py-2.5 px-3 text-xs text-gray-700 w-full">
        ${s.assignment_name}
        ${D?'<span class="ml-1 text-[10px] text-purple-500">(ปรับ)</span>':""}
      </td>
      <td class="py-2.5 px-3 text-center text-xs font-bold ${B!=null?"text-blue-600":"text-gray-300"} whitespace-nowrap">
        ${B!=null?it(se,gs(s),B,s.column_type==="derived"?2:1):"—"}
      </td>
      <td class="py-2.5 px-3 text-center text-xs text-gray-400 whitespace-nowrap">${s.max_score!=null?"/"+s.max_score:'<span class="text-amber-500 text-[10px]">โบนัส</span>'}</td>
      <td class="py-2.5 px-3 text-center text-xs ${B!=null?"text-gray-500":"text-gray-300"} whitespace-nowrap">
        ${s.max_score!=null?H!=null?H+"%":"—%":""}
      </td>
    </tr>`},Q=(s,l,I,B,H)=>{if(!s.length)return"";const D=I>0?Math.round(l/I*100):0;return`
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
            ${s.map(M).join("")}
            <tr class="${B}">
              <td class="py-2.5 px-3 text-xs font-bold text-gray-700">รวม</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-800">${it(se,s===$e?"mid_subtotal":s===je?"fin_subtotal":"bonus_subtotal",l)}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-500">/${I}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-600">${D}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`},ee=wa(p),pe=()=>`
    <div class="${ee.bg} ${ee.border} border border-l-4 ${ee.accent} rounded-2xl p-4 mb-4 flex items-start gap-3">
      <div class="w-12 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-xl font-bold border-2 border-white shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-bold ${ee.text} text-sm leading-tight">${(z==null?void 0:z.subject_name)??"—"}</p>
        <p class="text-[11px] text-gray-400 font-mono mt-0.5">${(z==null?void 0:z.subject_code)??""}</p>
        <p class="text-xs text-gray-500 mt-0.5">${e.full_name} · ${e.student_code}</p>
        <p class="text-[11px] text-gray-400 mt-0.5">${(Z==null?void 0:Z.full_name)??"—"} · ${Ae(p.class_name)}</p>
      </div>
      <div class="flex-shrink-0 text-right">
        <p class="text-2xl font-bold text-gray-800">${w>0?it(se,"total",P):"—"}</p>
        <p class="text-[10px] text-gray-400">/${w} คะแนน</p>
        ${h>0?`<p class="text-[10px] text-amber-500 font-medium">คะแนนพิเศษ ${h.toFixed(1).replace(/\.0$/,"")} (แยก ไม่บวกยอดรวม)</p>`:""}
        ${T?`<div class="mt-1 flex items-center justify-end gap-1.5"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-extrabold">เกรด ${T.point.toFixed(1)}</span><span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${T.cls}">${T.label}</span></div>`:w>0?`<span class="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">ยังไม่สรุปเกรด (${ue.length}/${ne.length} หัวข้อ)</span>`:""}
      </div>
    </div>`,de=s=>{const l=Ye[s.status]??Ye.pending,I=s.class_score_columns,B=pt(s.requested_date);return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
      <div class="flex items-start justify-between gap-2 mb-2">
        <div class="min-w-0">
          <p class="font-semibold text-gray-800 text-sm truncate">${s.request_type}</p>
          ${I?`<p class="text-[11px] text-gray-400 mt-0.5">${I.assignment_name}</p>`:""}
        </div>
        <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${l.cls}">${l.label}</span>
      </div>
      <div class="space-y-1 text-xs text-gray-500">
        <p>📅 ${We(s.requested_date)}${s.requested_period_no?` · คาบ ${s.requested_period_no}`:""}${B?` · ${B}`:""}</p>
        ${s.reason?`<p>💬 ${s.reason}</p>`:""}
        ${s.teacher_comment?`<p class="${s.status==="approved"?"text-emerald-600":"text-red-500"}">👩‍🏫 ${s.teacher_comment}</p>`:""}
      </div>
      ${s.status==="pending"?`
        <button onclick="window._stuCancelRequest(${s.id}, ${t})"
          class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">✕ ยกเลิกคำร้อง</button>`:""}
    </div>`},qe=()=>{const s=[],l=a.filter(Ke);l.length>0&&s.push(`
        <button onclick="window._stuOpenClassTab(${t},'assignments')"
          class="w-full bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-center gap-3 text-left hover:border-indigo-300 transition">
          <span class="text-2xl flex-shrink-0">📚</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">งานที่ยังไม่ได้ส่ง</p>
            <p class="text-xs text-gray-400 mt-0.5">${l.length} งาน — แตะเพื่อดู/ส่งงาน</p>
          </div>
          <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">${l.length}</span>
        </button>`);const I=E.filter(y=>y.status==="pending");I.length>0&&I.forEach(y=>{const R=y.class_score_columns,le=pt(y.requested_date);s.push(`
          <div class="bg-white rounded-2xl border border-amber-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">⏳</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${y.request_type} — รอครูอนุมัติ</p>
              ${R?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${R.assignment_name}</p>`:""}
              <p class="text-xs text-amber-600 mt-0.5">📅 ${We(y.requested_date)}${y.requested_period_no?` · คาบ ${y.requested_period_no}`:""}${le?` · ${le}`:""}</p>
            </div>
            <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอดำเนินการ</span>
          </div>`)});const B=E.filter(y=>y.status==="approved"&&y.exam_attended==null);B.length>0&&B.forEach(y=>{const R=y.class_score_columns,le=pt(y.requested_date);s.push(`
          <div class="bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">✅</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${y.request_type} — อนุมัติแล้ว รอสอบ</p>
              ${R?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${R.assignment_name}</p>`:""}
              <p class="text-xs text-emerald-600 mt-0.5">📅 ${We(y.requested_date)}${y.requested_period_no?` · คาบ ${y.requested_period_no}`:""}${le?` · ${le}`:""}</p>
              ${y.teacher_comment?`<p class="text-xs text-gray-400 mt-0.5">💬 ${y.teacher_comment}</p>`:""}
            </div>
          </div>`)}),U.forEach(y=>{const R=y.attempts.filter(Ee=>Ee.status==="submitted"||Ee.status==="terminated_violation").reduce((Ee,Ce)=>Math.max(Ee,Ce.score_pct??0),null),le=y.attempts.length&&y.attempts[y.attempts.length-1].status==="terminated_violation"?y.attempts[y.attempts.length-1]:null,be=y.attempts.find(Ee=>Ee.status==="in_progress"),Le=y.attempts.filter(Ee=>Ee.status==="submitted"||Ee.status==="terminated_violation").length,Ne=y.status==="closed"&&y.makeupAccess&&Date.now()>=new Date(y.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(y.makeupAccess.closes_at).getTime(),ce=y.status==="closed"&&y.makeupAccess&&(Ne||be),G=y.status==="started"||ce;let V="",me="";y.status==="announced"?V='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอครูเริ่ม</span>':G&&_.has(y.id)?V='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✅ ยืนยันคะแนนสุดท้ายแล้ว</span>':G&&le?V='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">🔒 ถูกล็อก — ติดต่อครูผู้สอน</span>':G&&be?(V=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${ce?"กำลังทำสอบชดเชย":"กำลังทำอยู่"}</span>`,me=`<button onclick="window._stuStartQuiz('${y.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">ทำต่อ →</button>`):G&&Le>=y.max_attempts?V='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ทำครบจำนวนครั้งแล้ว</span>':G?(V=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${ce?"bg-teal-50 text-teal-700 border border-teal-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${ce?"เปิดสอบชดเชย":"เปิดสอบอยู่"}</span>`,me=`<button onclick="window._stuStartQuiz('${y.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">เข้าสอบ →</button>`):y.status==="closed"&&(V='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ปิดสอบแล้ว</span>'),s.push(`
        <div class="bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-start gap-3">
          <span class="text-2xl flex-shrink-0">📝</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">${J(y.title)}</p>
            <p class="text-xs text-gray-400 mt-0.5">${y.num_questions} ข้อ${y.time_limit_minutes?` · ${y.time_limit_minutes} นาที`:""} · ทำได้ ${Le}/${y.max_attempts} ครั้ง</p>
            ${R!=null?`<p class="text-xs text-indigo-600 font-bold mt-0.5">คะแนนล่าสุด: ${R.toFixed(1)}%</p>`:""}
            <div class="mt-1">${V}</div>
            ${me}
          </div>
        </div>`)});const H=[p.day1_date,p.day2_date,p.day3_date,p.day4_date,p.day5_date,p.day6_date].filter(Boolean),D=new Date;D.setHours(0,0,0,0);const Y=H.map(y=>{const R=new Date(y);return R.setHours(0,0,0,0),R}).filter(y=>y>=D).sort((y,R)=>y-R);if(Y.length>0){const y=Y[0],R=Math.round((y-D)/864e5),le=R===0?"🔴 วันนี้!":R===1?"🟡 พรุ่งนี้":`⏰ อีก ${R} วัน`,be=ot[y.getDay()]??"";s.push(`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 flex flex-col items-center justify-center flex-shrink-0">
            <span class="text-xs text-emerald-600 font-bold">${be}</span>
            <span class="text-lg font-extrabold text-emerald-700 leading-tight">${y.getDate()}</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">📅 วันเรียนถัดไป</p>
            <p class="text-xs text-gray-400 mt-0.5">${We(Jt(y))}</p>
          </div>
          <span class="text-xs font-bold ${R===0?"text-red-500":R===1?"text-amber-500":"text-emerald-600"}">${le}</span>
        </div>`)}const te={general:{label:"ประกาศ",icon:"📢",bg:"bg-gray-50",border:"border-gray-200"},deadline:{label:"กำหนดส่งงาน/สอบ",icon:"⏰",bg:"bg-red-50",border:"border-red-200"},learning_doc:{label:"เอกสารประกอบการเรียน",icon:"📄",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{label:"เอกสารแบบฝึกเพิ่มเติม",icon:"📝",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{label:"เอกสารแนวข้อสอบ",icon:"📋",bg:"bg-amber-50",border:"border-amber-200"}},xe=y=>{if(!y)return"";const R=new Date(y),be=R-new Date,Le=Math.floor(be/6e4),Ne=R.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"});if(be<0)return`<span class="text-red-500 font-bold text-xs">⛔ หมดเวลาแล้ว · ${Ne}</span>`;if(Le<60)return`<span class="text-red-600 font-bold text-xs">🔴 อีก ${Le} นาที · ${Ne}</span>`;const ce=Math.floor(Le/60);return ce<24?`<span class="text-orange-500 font-semibold text-xs">🟠 อีก ${ce} ชม. ${Le%60} น. · ${Ne}</span>`:`<span class="text-amber-600 font-semibold text-xs">📅 อีก ${Math.floor(ce/24)} วัน · ${Ne}</span>`};return F.length>0&&[...F].sort((y,R)=>(R.priority||0)-(y.priority||0)).forEach(y=>{const R=te[y.ann_type]??te.general,le=y.ann_type==="deadline"&&y.deadline_at?xe(y.deadline_at):"";s.push(`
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
                ${le?`<div class="mt-2">${le}</div>`:""}
                ${y.file_url?`<a href="${y.file_url}" target="_blank" rel="noopener"
                  class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">
                  📎 เปิดไฟล์แนบ →</a>`:""}
              </div>
            </div>
          </div>`)}),`
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-bold text-gray-800">✅ ภารกิจ / สิ่งที่ต้องทำ</h2>
      </div>
      ${s.length?`<div class="space-y-3">${s.join("")}</div>`:`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
          <p class="text-4xl mb-2">🎉</p>
          <p class="text-sm font-medium text-gray-500">ไม่มีรายการที่ต้องทำ</p>
          <p class="text-xs mt-1">ถ้าครูประกาศกำหนดสอบหรือแจ้งงานในรายวิชา ระบบจะแสดงพร้อมนับถอยหลังที่นี่</p>
        </div>`}`},Ie=()=>`
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-bold text-gray-800">📊 สรุปคะแนน</h2>
      ${w>0?`<span class="text-xs text-gray-400">${X.toFixed(0)}% รวม</span>`:""}
    </div>
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${b.length===0?'<p class="px-4 py-8 text-center text-xs text-gray-300">ยังไม่มีคะแนน</p>':`<div>
            ${Q($e,Se,Te,"bg-blue-50","📘 กลางภาค")}
            ${Q(je,i,Me,"bg-purple-50","📙 ปลายภาค")}
            ${Q(fe,u,j,"bg-indigo-50","🔢 คะแนนสูตร")}
            ${_e.length?Q(_e,_e.reduce((s,l)=>s+ie(l),0),0,"bg-amber-50","⭐ คะแนนพิเศษ (ไม่รวมเกรด)"):""}
          </div>`}
    </div>
    ${ke>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📅 การเข้าเรียน</h3>
        ${ye!==null?`<span class="text-xs text-gray-400">${re}/${ke} คาบ · ${ye}%</span>`:""}
      </div>
      <div class="px-4 py-3 grid grid-cols-5 gap-1.5">
        ${O.map(s=>`
        <div class="flex flex-col items-center gap-0.5">
          <span class="text-[9px] text-gray-400">${s.session_number}</span>
          <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                       ${ga[s.status]??"bg-gray-50 text-gray-400"}">
            ${ba[s.status]??"?"}
          </span>
        </div>`).join("")}
      </div>
    </div>`:""}`,oe=()=>`
    <button onclick="window._stuOpenRequest(${t})"
      class="w-full mb-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
             hover:bg-indigo-700 transition flex items-center justify-center gap-2">
      📝 ยื่นคำร้องสอบย้อนหลัง / ปรับคะแนน
    </button>
    <h2 class="font-bold text-gray-800 mb-3">ประวัติคำร้องในรายวิชานี้</h2>
    ${E.length?`<div class="space-y-3">${E.map(de).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีคำร้องในรายวิชานี้</p>
      </div>`}`,ve=s=>s?new Date(s).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",o=(s,l)=>s.due_at?new Date(l).getTime()>new Date(s.due_at).getTime():!1,S=s=>s.due_at?Date.now()>new Date(s.due_at).getTime():!1,A=s=>{var D,Y;const l=s.mySubmission,I=(l==null?void 0:l.status)==="rejected",B=l?o(s,l.submitted_at):!1,H=!l&&S(s);return`<div class="bg-white rounded-2xl border ${I?"border-red-200":l?"border-emerald-100":H?"border-red-100":"border-gray-200"} shadow-sm p-4">
      <div class="flex items-start justify-between gap-2 mb-1.5">
        <p class="font-semibold text-gray-800 text-sm">${J(s.title)}</p>
        ${I?'<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">❌ ถูกตีกลับ ให้แก้ไข</span>':l?`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${B?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${B?"⏰ ส่งช้า":"✅ ส่งแล้ว"}</span>`:`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${H?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${H?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      ${s.description?`<p class="text-xs text-gray-500 mb-1.5">${J(s.description)}</p>`:""}
      <p class="text-xs text-gray-400 mb-2">📅 กำหนดส่ง: ${ve(s.due_at)}</p>
      ${(D=s.attachment_urls)!=null&&D.length?`<div class="flex flex-wrap gap-1.5 mb-2">${s.attachment_urls.map(te=>`<a href="${J(te.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600">📎 ${J(te.name)}</a>`).join("")}</div>`:""}
      ${(Y=l==null?void 0:l.file_urls)!=null&&Y.length?`<div class="border-t border-gray-50 pt-2 mt-1"><p class="text-[10px] text-gray-400 mb-1">ไฟล์ที่ส่ง (${new Date(l.submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})})</p>
        <div class="flex flex-wrap gap-1.5">${l.file_urls.map(te=>`<a href="${J(te.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700">📎 ${J(te.name)}</a>`).join("")}</div></div>`:""}
      ${ts(l)}
      ${l!=null&&l.teacher_feedback?I?`<div class="bg-red-50 border border-red-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-red-500 mb-0.5">❌ เหตุผลที่ถูกตีกลับ</p><p class="text-xs text-red-800">${J(l.teacher_feedback)}</p></div>`:`<div class="bg-indigo-50 border border-indigo-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-indigo-500 mb-0.5">💬 คอมเมนต์จากครู</p><p class="text-xs text-indigo-800">${J(l.teacher_feedback)}</p></div>`:""}
      <button class="stu-submit-assign-btn mt-3 w-full py-2 rounded-xl text-xs font-bold ${I?"bg-red-600 text-white hover:bg-red-700":l?"bg-gray-100 text-gray-600 hover:bg-gray-200":"bg-indigo-600 text-white hover:bg-indigo-700"}" data-aid="${s.id}">${I?"📤 ส่งแก้ไขใหม่":l?"📤 ส่งใหม่ (แทนที่ของเดิม)":"📤 ส่งงาน"}</button>
    </div>`},k=n==="scores"?Ie():n==="requests"?oe():n==="assignments"?`
    <h2 class="font-bold text-gray-800 mb-3">📚 งานที่ได้รับมอบหมาย</h2>
    ${a.length?`<div class="space-y-3">${a.map(A).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีงานที่ได้รับมอบหมายในวิชานี้</p>
      </div>`}`:qe();ge(`
    <button onclick="window._stuBackFromSubject()" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← ${window._stuFromTimetable?"ตารางเรียน":"รายวิชาอื่น"}</button>
    ${pe()}
    ${q?`
    <div class="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 mb-4">
      <p class="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">📘 สัปดาห์นี้ — สัปดาห์ที่ ${g}</p>
      <p class="text-sm font-bold text-indigo-700 mt-0.5">${J(q.topic)}</p>
      ${q.description?`<p class="text-xs text-indigo-400 mt-0.5">${J(q.description)}</p>`:""}
    </div>`:""}
    ${k}
  `),window._stuCancelRequest=async(s,l=t)=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await zt(s),W("ยกเลิกคำร้องแล้ว","success"),window._stuOpenClassTab(l,"requests")}catch(I){W("ยกเลิกไม่สำเร็จ: "+we(I),"error")}},window._stuStartQuiz=async s=>{try{const l=await Zt(s,e.id).catch(()=>null);if(l&&l.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${l.id}`;return}const I=await es(s);window.location.href=`quiz-exam.html?attempt=${I.id}`}catch(l){W("เข้าสอบไม่สำเร็จ: "+we(l),"error")}},document.querySelectorAll(".stu-submit-assign-btn").forEach(s=>{s.addEventListener("click",()=>{const l=a.find(I=>I.id===parseInt(s.dataset.aid,10));l&&m(l)})});function m(s){var I;(I=document.getElementById("stu-submit-modal"))==null||I.remove();const l=document.createElement("div");l.id="stu-submit-modal",l.className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4",l.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-3 animate-fade">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">📤 ส่งงาน — ${J(s.title)}</h3>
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
      </div>`,document.body.appendChild(l),l.addEventListener("click",B=>{B.target===l&&l.remove()}),l.querySelector("#ss-close").addEventListener("click",()=>l.remove()),l.querySelector("#ss-submit").addEventListener("click",async()=>{var D;const B=[...l.querySelector("#ss-files").files??[]];if(!B.length&&!s.mySubmission){W("เลือกไฟล์อย่างน้อย 1 ไฟล์ก่อนส่งนะ","warning");return}const H=l.querySelector("#ss-submit");H.disabled=!0,H.textContent="กำลังส่ง...";try{const Y=[];for(const xe of B)Y.push(await ta(xe,`class-${t}/student-${e.id}`));const te=Y.length?Y:((D=s.mySubmission)==null?void 0:D.file_urls)??[];await js(s.id,e.id,te,l.querySelector("#ss-note").value.trim()||null),W("ส่งงานสำเร็จ ✅","success"),l.remove(),Ia(e,t,"assignments")}catch(Y){W("ส่งงานไม่สำเร็จ: "+we(Y),"error"),H.disabled=!1,H.textContent="ส่งงาน"}})}}async function Ta(e){ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const t=await vt(e.id).catch(()=>[]),n=`<button onclick="window._stuNav('subjects')"
    class="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
           hover:bg-indigo-700 transition mb-4">
    + ยื่นคำร้องใหม่ (เลือกรายวิชาก่อน)
  </button>`;if(!t.length){ge(`
      <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน</h2>
      ${n}
      <div class="text-center py-12 text-gray-300">
        <p class="text-4xl mb-3">📭</p>
        <p class="text-sm">ยังไม่มีคำร้อง</p>
      </div>`);return}ge(`
    <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน <span class="text-sm font-normal text-gray-400">(${t.length} รายการ)</span></h2>
    ${n}
    <div class="space-y-3">
      ${t.map(r=>{var b,$;const d=Ye[r.status]??Ye.pending,p=r.classes,x=r.class_score_columns;return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="min-w-0">
              <p class="font-semibold text-gray-800 text-sm truncate">${((b=p==null?void 0:p.master_subjects)==null?void 0:b.subject_name)??"—"}</p>
              <p class="text-[11px] text-gray-400 font-mono">${(($=p==null?void 0:p.master_subjects)==null?void 0:$.subject_code)??""}</p>
            </div>
            <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${d.cls}">${d.label}</span>
          </div>
          <div class="space-y-1 text-xs text-gray-500">
            <p>📋 ประเภท: <span class="text-gray-700 font-medium">${r.request_type}</span></p>
            ${x?`<p>📝 หัวข้อ: <span class="text-gray-700">${x.assignment_name}</span></p>`:""}
            <p>📅 วันที่ขอสอบ: <span class="text-gray-700">${We(r.requested_date)}</span>
              ${r.requested_period_no?` คาบ ${r.requested_period_no}`:""}</p>
            ${r.reason?`<p>💬 เหตุผล: <span class="text-gray-600">${r.reason}</span></p>`:""}
            ${r.teacher_comment?`<p class="${r.status==="approved"?"text-emerald-600":"text-red-500"}">
              👩‍🏫 ครู: ${r.teacher_comment}</p>`:""}
          </div>
          ${r.status==="pending"?`
          <button onclick="window._stuCancelRequest(${r.id})"
            class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">
            ✕ ยกเลิกคำร้อง
          </button>`:""}
        </div>`}).join("")}
    </div>
  `),window._stuCancelRequest=async r=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await zt(r),W("ยกเลิกคำร้องแล้ว","success"),Ta(e)}catch(d){W("ยกเลิกไม่สำเร็จ: "+we(d),"error")}}}async function os(e){ge('<div class="text-center py-12 text-gray-400">กำลังโหลดข้อมูลแจ้งลา...</div>');let t;try{t=await Vs(e.id)}catch(b){ge(`<div class="rounded-2xl bg-white border border-red-100 p-5 text-sm text-red-600">โหลดรายการแจ้งลาไม่สำเร็จ: ${J(we(b))}</div>`);return}const n={pending:"รอครูที่ปรึกษาตรวจ",approved:"ครูตรวจแล้ว · บันทึกเช็คชื่อ",rejected:"ไม่ผ่านการตรวจ",expired:"หมดอายุ · กรุณาส่งใหม่"},r={pending:"bg-amber-50 text-amber-700 border-amber-200",approved:"bg-emerald-50 text-emerald-700 border-emerald-200",rejected:"bg-red-50 text-red-600 border-red-200",expired:"bg-gray-100 text-gray-600 border-gray-200"},d={excused:"ก · ลากิจ",sick:"ป · ลาป่วย"},p=b=>b?new Date(`${b}T00:00:00`).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"}):"—";ge(`<div class="max-w-2xl mx-auto space-y-4">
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
      ${t.length?t.map(b=>`<article class="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${d[b.leave_type]??"ลา"}</p><p class="mt-1 text-xs text-gray-500">${p(b.start_date)}${b.end_date!==b.start_date?` – ${p(b.end_date)}`:""}</p></div>
          <span class="rounded-full border px-2.5 py-1 text-[11px] font-semibold ${r[b.status]??""}">${n[b.status]??b.status}</span>
        </div>
        ${b.reason?`<p class="mt-2 whitespace-pre-wrap text-xs text-gray-600">${J(b.reason)}</p>`:""}
        ${b.teacher_comment?`<p class="mt-2 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">หมายเหตุครู: ${J(b.teacher_comment)}</p>`:""}
        <div class="mt-3 flex items-center justify-between gap-2">
          <button type="button" class="student-leave-proof text-xs font-semibold text-indigo-600 hover:text-indigo-800" data-proof-path="${J(b.proof_path??"")}" ${b.proof_path?"":"disabled"}>${b.proof_path?"เปิดใบลาที่แนบ":"ไฟล์หลักฐานถูกลบแล้ว"}</button>
          ${b.status==="approved"?`<span class="text-[11px] text-emerald-700">บันทึกสถานะเช็คชื่อแล้ว ${Number(b.attendance_rows_count)||0} รายการ</span>`:""}
        </div>
      </article>`).join(""):'<div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-400">ยังไม่มีรายการแจ้งลา</div>'}
    </section>
  </div>`);const x=document.getElementById("student-leave-form");x==null||x.addEventListener("submit",async b=>{b.preventDefault();const $=new FormData(x),O=x.querySelector('[type="submit"]'),K=String($.get("start_date")??""),F=String($.get("end_date")??"");if(K>F){W("วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่มลา","warning");return}O.disabled=!0,O.textContent="กำลังส่ง...";try{await Ws(e,{leaveType:$.get("leave_type"),startDate:K,endDate:F,reason:$.get("reason"),file:$.get("proof")}),W("ส่งใบลาให้ครูที่ปรึกษาตรวจแล้ว","success"),await os(e)}catch(U){W(`ส่งใบลาไม่สำเร็จ: ${we(U)}`,"error"),O.disabled=!1,O.textContent="ส่งใบลา"}}),document.querySelectorAll(".student-leave-proof").forEach(b=>b.addEventListener("click",async()=>{try{await Ys(b.dataset.proofPath)}catch($){W(`เปิดหลักฐานไม่สำเร็จ: ${we($)}`,"error")}}))}async function cr(e,t){var Se,i,h;ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[n,r]=await Promise.all([lt(e.id).catch(()=>[]),hs(e.id).catch(()=>0)]),d=n.find(u=>u.id===t);if(!d){ge('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}if(r>=2){ge(`
      <button onclick="window._stuOpenClassTab(${t},'requests')" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับ</button>
      <div class="bg-white rounded-2xl border border-red-100 shadow-sm p-6 text-center">
        <p class="text-4xl mb-3">🚫</p>
        <p class="font-bold text-red-700 text-base mb-2">ไม่สามารถยื่นคำร้องได้</p>
        <p class="text-sm text-gray-500">เนื่องจากผิดนัดสอบครบ <b class="text-red-600">2 ครั้ง</b> แล้ว</p>
        <p class="text-xs text-gray-400 mt-2">กรุณาติดต่อครูผู้สอนโดยตรง</p>
      </div>`);return}const p=r===1?`<div class="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-700 font-medium">
         ⚠️ คุณผิดนัดสอบมาแล้ว 1 ครั้ง — หากผิดนัดอีก 1 ครั้ง จะไม่สามารถยื่นคำร้องได้อีก
       </div>`:"",x=d.master_subjects,b=x==null?void 0:x.teacher_id,$=x==null?void 0:x.teachers,O=b?($==null?void 0:$.full_name)??"ครูผู้สอน":"ครูผู้สอน",K=String(O||"ค").trim().charAt(0).toUpperCase()||"ค",F=(e==null?void 0:e.main_room)||(e==null?void 0:e.religion_room)||d.class_name||"—";let U=null;const[a,c,_]=await Promise.all([vs(t).catch(()=>[]),b?ws(b,t).catch(u=>(U=u,[])):Promise.resolve([]),_s().catch(()=>[])]),C=a.filter(u=>u.column_type!=="override"),g={};for(const u of c){g[`${u.day_of_week}_${u.period_no}`]=u;const j=u.span_periods??1;for(let P=1;P<j;P++)g[`${u.day_of_week}_${u.period_no+P}`]={...u,_secondary:!0}}const q=c.length>0;if(!q){ge(`
      <button onclick="window._stuOpenClassTab(${t}, 'requests')"
        class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับคำร้อง</button>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
        <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
        <p class="text-xs text-gray-400 mb-5">${(x==null?void 0:x.subject_name)??""} · ${Ae(d.class_name)}</p>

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
    `);return}const E="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white",L=E+" cursor-pointer";let z=null,Z=0;const se=[{bg:"bg-emerald-100",text:"text-emerald-800"},{bg:"bg-indigo-100",text:"text-indigo-800"},{bg:"bg-amber-100",text:"text-amber-800"},{bg:"bg-rose-100",text:"text-rose-800"},{bg:"bg-cyan-100",text:"text-cyan-800"},{bg:"bg-violet-100",text:"text-violet-800"},{bg:"bg-lime-100",text:"text-lime-800"},{bg:"bg-orange-100",text:"text-orange-800"},{bg:"bg-pink-100",text:"text-pink-800"},{bg:"bg-teal-100",text:"text-teal-800"},{bg:"bg-green-100",text:"text-green-800"}],ie=(u,j,P=null)=>{const N=String(u??"").trim(),w=String(j??"").trim();return N&&w?`${N} — ${w}`:N||(P!=null?String(P):"")},_e=u=>{const j=se[u%se.length];return`${j.bg} ${j.text}`};let fe={};try{fe=JSON.parse(localStorage.getItem(`scheduleColors_${b??"x"}`)??"{}")}catch{}const $e={};let je=0;c.forEach(u=>{const j=ie(u.subject_name,u.class_name,u.subject_id);if(!j||$e[j]!=null)return;const P=fe[j]??fe[u.subject_id]??fe[u.subject_name],N=Number(P);$e[j]=Number.isFinite(N)?N:je++});const Te=(u=0)=>{const j=[0,1,2,3,4,5],P={0:"อาทิตย์",1:"จันทร์",2:"อังคาร",3:"พุธ",4:"พฤหัส",5:"ศุกร์"},N={0:"bg-red-50",1:"bg-yellow-50",2:"bg-pink-50",3:"bg-green-50",4:"bg-orange-50",5:"bg-purple-50"},w=xt(u),X=new Date;X.setHours(0,0,0,0);const ne=j.map(ae=>{const ke=w[ae];return`<th class="border border-gray-100 px-3 py-2.5 text-center font-semibold text-gray-700 ${N[ae]}">
        <p class="text-sm font-bold text-gray-700">${P[ae]}</p>
        <p class="text-xs text-gray-400">${ke.getDate()}/${ke.getMonth()+1}</p>
      </th>`}).join(""),ue=_.map(ae=>{var he,f;const ke=((he=ae.start_time)==null?void 0:he.slice(0,5))??"",re=((f=ae.end_time)==null?void 0:f.slice(0,5))??"",ye=j.map(T=>{const M=`${T}_${ae.period_no}`,Q=g[M];if(Q!=null&&Q._secondary)return"";const pe=w[T]<X;if(!Q)return`<td class="border border-gray-100 p-0" style="height:1px">
            <button type="button"
              data-period="${ae.period_no}" data-day="${T}" data-week-offset="${u}"
              ${pe?'disabled aria-disabled="true"':""}
              class="sched-period-btn group w-full h-full min-h-[52px] flex items-center justify-center
                     ${pe?"bg-gray-50 text-gray-300 cursor-not-allowed":"bg-white hover:bg-indigo-50/30 transition-colors cursor-pointer text-indigo-300"}">
              <span class="${pe?"opacity-100 text-[10px]":"opacity-0 group-hover:opacity-100 text-2xl"} transition">${pe?"ล็อก":"＋"}</span>
            </button>
          </td>`;const de=Q.span_periods??1,qe=ie(Q.subject_name,Q.class_name,Q.subject_id),Ie=$e[qe]??0,oe=_e(Ie);return`<td class="border border-gray-100 p-0" style="height:1px" ${de>1?`rowspan="${de}"`:""}>
          <div class="w-full h-full ${oe} flex flex-col justify-center items-center
                      gap-0.5 px-2 py-2 text-center" style="min-height:52px">
            <p class="font-bold leading-tight text-xs break-words">${Q.subject_name??"ไม่ว่าง"}</p>
            ${Q.class_name?`<p class="text-[10px] opacity-80 leading-tight">${Ae(Q.class_name)}</p>`:""}
            ${Q.teacher_name?`<p class="text-[9px] opacity-55 leading-tight">${Q.teacher_name}</p>`:""}
            ${de>1?`<p class="text-[9px] opacity-40 mt-0.5">${de} คาบ</p>`:""}
          </div>
        </td>`}).join("");return`<tr>
        <td class="border border-gray-100 px-3 py-2 text-center bg-gray-50 sticky left-0 z-10">
          <p class="font-bold text-gray-700">คาบ ${ae.period_no}</p>
          <p class="text-[10px] text-gray-400">${ke}–${re}</p>
        </td>
        ${ye}
      </tr>`}).join("");return`
    <div class="overflow-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
      <table class="w-full min-w-[760px] border-collapse text-xs">
        <thead>
          <tr class="bg-gray-50">
            <th class="border border-gray-100 px-3 py-2.5 text-center bg-gray-50 text-gray-500 sticky left-0 z-20 w-24 font-medium">คาบ / เวลา</th>
            ${ne}
          </tr>
        </thead>
        <tbody>${ue}</tbody>
      </table>
    </div>`},Me=u=>{const j=xt(u);return`${u===0?"สัปดาห์นี้":u===1?"สัปดาห์หน้า":`อีก ${u} สัปดาห์`} (${at(j[0])} - ${at(j[5])})`};if(ge(`
    <button onclick="window._stuOpenClass(${t})" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับรายวิชา</button>

    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
      <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
      <p class="text-xs text-gray-400 mb-3">${(x==null?void 0:x.subject_name)??""} · ${Ae(d.class_name)}</p>
      ${p}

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
          <select id="req-col" class="${L}" required>
            <option value="">— เลือกหัวข้อ —</option>
            ${C.map(u=>`<option value="${u.id}">${u.assignment_name} (${u.assignment_type} · เต็ม ${u.max_score})</option>`).join("")}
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
              <input type="date" id="req-date" class="${E}"
                min="${Jt(new Date)}" required />
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1">คาบที่ขอสอบ</label>
              <select id="req-period-sel" class="${L}" required>
                <option value="">— เลือกคาบ —</option>
                ${_.map(u=>`<option value="${u.period_no}">คาบ ${u.period_no} (${u.start_time.slice(0,5)}–${u.end_time.slice(0,5)})</option>`).join("")}
              </select>
            </div>
          </div>
          `}
        </div>

        <!-- เหตุผล (แสดงเมื่อสอบย้อนหลัง) -->
        <div id="req-reason-wrap" class="hidden">
          <label class="block text-sm font-medium text-gray-700 mb-1.5">เหตุผลที่ขาดสอบ <span class="text-red-400">*</span></label>
          <textarea id="req-reason" rows="3" class="${E} resize-none"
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
                ${$!=null&&$.image_url?`<img src="${$.image_url}" class="w-full h-full object-cover" alt="รูปครูผู้สอน"/>`:`<span>${K}</span>`}
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-gray-800">เลือกคาบว่างของครู</h3>
                <p class="text-xs text-gray-500 mt-0.5 truncate">${O} · ${(x==null?void 0:x.subject_name)??""}</p>
                <p class="text-[11px] text-gray-400 mt-0.5 truncate">นักเรียน ${(e==null?void 0:e.full_name)??"—"} · รหัส ${(e==null?void 0:e.student_code)??"—"} · ห้อง ${F}</p>
              </div>
            </div>
            <button type="button" id="close-schedule-modal"
              class="w-9 h-9 rounded-full bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600">×</button>
          </div>
          <div class="mb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p class="text-[11px] text-emerald-600 font-medium">กรุณาเลือกคาบว่างก่อนกรอกคำร้อง · ช่องว่างที่ไม่ถูกล็อกเลือกได้</p>
            <select id="schedule-week-select"
              class="border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200">
              ${[0,1,2,3,4].map(u=>`<option value="${u}">${Me(u)}</option>`).join("")}
            </select>
          </div>
          <div id="schedule-grid-wrap">${Te(0)}</div>
          <p class="text-[11px] text-gray-400 mt-3">ระบบจะนำวันของสัปดาห์ที่เลือกและคาบที่เลือกไปเติมในคำร้องให้อัตโนมัติ</p>
        </div>
      </div>`:""}
  `),document.querySelectorAll('input[name="req_type"]').forEach(u=>{u.addEventListener("change",()=>{var N;const j=document.getElementById("req-reason-wrap"),P=u.value==="สอบย้อนหลัง";j.classList.toggle("hidden",!P),(N=document.getElementById("req-reason"))==null||N.toggleAttribute("required",P)})}),q){const u=document.getElementById("teacher-schedule-modal");(Se=document.getElementById("open-schedule-modal"))==null||Se.addEventListener("click",()=>{u==null||u.classList.remove("hidden"),u==null||u.classList.add("flex")}),(i=document.getElementById("close-schedule-modal"))==null||i.addEventListener("click",()=>{var P;if(!z){(P=window._stuOpenClassTab)==null||P.call(window,t,"requests");return}u==null||u.classList.add("hidden"),u==null||u.classList.remove("flex")}),u==null||u.addEventListener("click",P=>{P.target===u&&z&&(u.classList.add("hidden"),u.classList.remove("flex"))});const j=()=>{document.querySelectorAll(".sched-period-btn:not([disabled])").forEach(P=>{P.addEventListener("click",()=>{var ye,he;const N=parseInt(P.dataset.period),w=parseInt(P.dataset.day),X=parseInt(P.dataset.weekOffset??Z),ue=xt(X)[w];z={period_no:N,day_of_week:w,date:ue,week_offset:X},document.getElementById("req-date").value=Re(ue),document.getElementById("req-period-hidden").value=N;const ae=document.getElementById("period-summary"),ke=document.getElementById("period-summary-text");ae==null||ae.classList.remove("hidden"),ke&&(ke.textContent=`คาบ ${N} วัน${ot[w]??""} ${at(ue)}`);const re=document.getElementById("schedule-picker-label");re&&(re.textContent=`เลือกคาบ ${N} วัน${ot[w]??""} ${at(ue)} แล้ว`),(ye=document.getElementById("schedule-first-gate"))==null||ye.classList.add("hidden"),(he=document.getElementById("req-form"))==null||he.classList.remove("hidden"),document.querySelectorAll(".sched-period-btn").forEach(f=>{f.classList.toggle("ring-2",f===P),f.classList.toggle("ring-emerald-500",f===P),f.classList.toggle("bg-emerald-200",f===P)}),u==null||u.classList.add("hidden"),u==null||u.classList.remove("flex")})})};j(),(h=document.getElementById("schedule-week-select"))==null||h.addEventListener("change",P=>{Z=parseInt(P.target.value||"0");const N=document.getElementById("schedule-grid-wrap");N&&(N.innerHTML=Te(Z)),j()}),setTimeout(()=>{u==null||u.classList.remove("hidden"),u==null||u.classList.add("flex")},80)}document.getElementById("req-form").addEventListener("submit",async u=>{var ue,ae,ke,re,ye;u.preventDefault();const j=document.getElementById("req-submit"),P=(ue=document.querySelector('input[name="req_type"]:checked'))==null?void 0:ue.value,N=document.getElementById("req-col").value,w=((ae=document.getElementById("req-reason"))==null?void 0:ae.value.trim())||null,X=(ke=document.getElementById("req-date"))==null?void 0:ke.value,ne=q?(re=document.getElementById("req-period-hidden"))==null?void 0:re.value:(ye=document.getElementById("req-period-sel"))==null?void 0:ye.value;if(!P||!N||!X||!ne){if(W("กรุณากรอกข้อมูลให้ครบ","warning"),q&&!ne){W("กรุณาเลือกคาบว่างจากตารางครู","warning");const he=document.getElementById("teacher-schedule-modal");he==null||he.classList.remove("hidden"),he==null||he.classList.add("flex")}return}if(P==="สอบย้อนหลัง"&&!w){W("กรุณาระบุเหตุผล","warning");return}j.disabled=!0,j.textContent="กำลังยื่น...";try{await $s({student_id:e.id,class_id:t,assignment_id:parseInt(N),request_type:P,requested_date:X,requested_period_no:parseInt(ne),reason:P==="สอบย้อนหลัง"?w:null,status:"pending"}),W("ยื่นคำร้องสำเร็จ ✅","success"),window._stuOpenClassTab(t,"requests")}catch(he){W("ยื่นไม่สำเร็จ: "+we(he),"error")}finally{j.disabled=!1,j.textContent="ยื่นคำร้อง"}})}async function mr(e,t,n){var Z,se,ie,_e,fe,$e,je,Te,Me,Se;const r={mint:{name:"มิ้นต์",bg:"#ecfdf5",border:"#a7f3d0",ink:"#065f46",accent:"#10b981"},rose:{name:"ชมพู",bg:"#fff1f2",border:"#fecdd3",ink:"#9f1239",accent:"#e11d48"},ocean:{name:"ฟ้า",bg:"#eff6ff",border:"#bfdbfe",ink:"#1e40af",accent:"#3b82f6"},violet:{name:"ม่วง",bg:"#f5f3ff",border:"#ddd6fe",ink:"#5b21b6",accent:"#8b5cf6"},amber:{name:"ส้ม",bg:"#fffbeb",border:"#fde68a",ink:"#92400e",accent:"#f59e0b"},slate:{name:"เทา",bg:"#f8fafc",border:"#cbd5e1",ink:"#334155",accent:"#64748b"}};let d=Cs(e==null?void 0:e.profile_id),p=!1,x=r[d==null?void 0:d.theme_color]?d.theme_color:"mint",b=(d==null?void 0:d.profile_image_path)||null,$=e.image_url||null;const O=qs(e==null?void 0:e.profile_id)?Promise.resolve(null):Is().catch(()=>null),K=(async()=>{if(!(e!=null&&e.can_scan_prayer))return null;try{const{data:i,error:h}=await Be.rpc("prayer_equipment_access");if(!(!h&&(i==null?void 0:i.can_borrow)===!0))return{enabled:!1};const{data:j,error:P}=await Be.rpc("prayer_equipment_my_loans"),N=!P&&(j||[]).find(w=>["borrowed","return_pending"].includes(w.status));return{enabled:!0,action:(N==null?void 0:N.status)==="borrowed"?"คืนเครื่องสแกนละหมาด":(N==null?void 0:N.status)==="return_pending"?"ติดตามการคืนเครื่องสแกนละหมาด":"ยืมคืนเครื่องสแกนละหมาด",description:(N==null?void 0:N.status)==="borrowed"?"ถ่ายรูปอุปกรณ์เพื่อส่งคืนเครื่องสแกน":(N==null?void 0:N.status)==="return_pending"?"ส่งหลักฐานแล้ว รอผู้ดูแลยืนยันรับคืน":"สำหรับนักเรียนที่ได้รับสิทธิ์สแกนเท่านั้น"}}catch{return{enabled:!1}}})(),F=i=>$?`<img id="${i}" src="${Fe($)}" alt="รูปโปรไฟล์ของฉัน" class="h-full w-full object-cover"/>`:`<span id="${i}" style="background:${r[x].accent}" class="flex h-full w-full items-center justify-center select-none text-3xl font-bold text-white">${Fe((e.full_name??"น").charAt(0))}</span>`,U=()=>`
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
    <div id="stu-profile-card" style="background:${r[x].bg};border-color:${r[x].border};color:${r[x].ink}" class="rounded-2xl border shadow-md p-4 mb-4 flex flex-col gap-4 relative overflow-hidden min-h-[15rem]">
      <div class="flex w-full items-center gap-4">
        <!-- Specular vertical frame with 3D shadow and sheen -->
        <div class="relative w-[84px] h-[112px] sm:w-24 sm:h-32 rounded-2xl overflow-hidden flex-shrink-0 bg-gradient-to-b from-gray-100 to-gray-200 border-2 border-white shadow-[0_8px_16px_rgba(0,0,0,0.12),inset_0_1px_2px_rgba(255,255,255,0.7)] flex items-center justify-center">
          <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/35 pointer-events-none z-10"></div>
          <div class="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none z-20"></div>
          ${F("stu-profile-photo")}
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
          <div class="h-24 w-[72px] flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm">${F("stu-edit-profile-photo")}</div>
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
            ${Object.entries(r).map(([i,h])=>`
              <button type="button" data-profile-theme="${i}" aria-pressed="${x===i}" aria-label="ธีม${h.name}" style="border-color:${x===i?h.accent:"#e5e7eb"}" class="relative min-w-0 rounded-xl border-2 bg-white p-2 text-left transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <span class="block rounded-lg border p-2" style="background:${h.bg};border-color:${h.border}">
                  <span class="block h-5 rounded-md" style="background:${h.accent}"></span>
                  <span class="mt-1.5 block h-2.5 rounded-md" style="background:${h.ink}"></span>
                </span>
                <span class="mt-1.5 block truncate text-xs font-semibold text-gray-800">${h.name}</span>
                <span data-theme-check class="${x===i?"":"hidden"} absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white" style="background:${h.accent}" aria-hidden="true">✓</span>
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
      ปพ.5 ออนไลน์ © 2026 v${ds}
    </p>
  `,n);const a=document.getElementById("stu-profile-edit-modal"),c=()=>n===void 0||n===window._pp5StudentNavigationToken,_=()=>{if(!c())return;const i=document.getElementById("stu-profile-card");if(!i)return;const h=r[x];i.style.background=h.bg,i.style.borderColor=h.border,i.style.color=h.ink;for(const u of["stu-profile-photo","stu-edit-profile-photo"]){const j=document.getElementById(u);j&&($?j.outerHTML=F(u):j.tagName==="SPAN"&&(j.style.background=h.accent))}a==null||a.querySelectorAll("[data-profile-theme]").forEach(u=>{const j=u.dataset.profileTheme===x;u.setAttribute("aria-pressed",String(j)),u.style.borderColor=j?h.accent:"#e5e7eb";const P=u.querySelector("[data-theme-check]");P==null||P.classList.toggle("hidden",!j),j&&P&&(P.style.background=h.accent)})};b&&Et(e==null?void 0:e.profile_id,b).then(i=>{!i||!c()||b!==(d==null?void 0:d.profile_image_path)||($=i,_())}).catch(()=>{}),O.then(async i=>{if(!(!i||p||!c())){if(d=i,x=r[i.theme_color]?i.theme_color:"mint",b=i.profile_image_path||null,$=i.profile_image_url||e.image_url||null,b){const h=await Et(e==null?void 0:e.profile_id,b).catch(()=>null);h&&c()?$=h:i.profile_image_url&&fetch(i.profile_image_url).then(u=>u.ok?u.blob():null).then(u=>{!u||!c()||p||b!==i.profile_image_path||Lt(e==null?void 0:e.profile_id,i.profile_image_path,u).catch(()=>{})}).catch(()=>{})}_()}}).catch(()=>{}),K.then(i=>{var u;if(!(i!=null&&i.enabled)||!c())return;const h=document.getElementById("stu-prayer-equipment-slot");h&&(h.innerHTML=`<button id="btn-stu-prayer-equipment" type="button" class="flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left text-emerald-900 shadow-sm transition hover:bg-emerald-100 active:scale-[0.99]"><span class="flex min-w-0 items-center gap-3"><span class="text-2xl" aria-hidden="true">📦</span><span><span class="block text-sm font-bold">${i.action}</span><span class="mt-0.5 block text-xs text-emerald-800">${i.description}</span></span></span><span class="text-xl" aria-hidden="true">›</span></button>`,(u=h.querySelector("#btn-stu-prayer-equipment"))==null||u.addEventListener("click",()=>{var j;return(j=window._stuNav)==null?void 0:j.call(window,"prayer_equipment")}))}).catch(()=>{}),(Z=document.getElementById("btn-stu-my-certificates-profile"))==null||Z.addEventListener("click",()=>ss(e));const C=document.getElementById("btn-stu-edit-profile"),g=()=>{a==null||a.classList.add("hidden"),a==null||a.classList.remove("flex"),a==null||a.setAttribute("aria-hidden","true"),C==null||C.focus()};C==null||C.addEventListener("click",()=>{var i;a==null||a.classList.remove("hidden"),a==null||a.classList.add("flex"),a==null||a.setAttribute("aria-hidden","false"),(i=document.getElementById("btn-close-stu-profile-edit"))==null||i.focus()}),(se=document.getElementById("btn-close-stu-profile-edit"))==null||se.addEventListener("click",g),(ie=document.getElementById("btn-done-stu-profile-edit"))==null||ie.addEventListener("click",g),a==null||a.addEventListener("click",i=>{i.target===a&&g()}),a==null||a.addEventListener("keydown",i=>{i.key==="Escape"&&g()}),(_e=document.getElementById("stu-profile-photo-button"))==null||_e.addEventListener("click",()=>{var i;return(i=document.getElementById("stu-profile-photo-input"))==null?void 0:i.click()}),(fe=document.getElementById("stu-profile-photo-input"))==null||fe.addEventListener("change",async i=>{var P;const h=(P=i.currentTarget.files)==null?void 0:P[0];if(!h)return;const u=document.getElementById("stu-profile-photo-button"),j=b;u.disabled=!0,u.textContent="กำลังบันทึกรูป…";try{const N=await Ts(h);try{await jt({profileImagePath:N})}catch(w){throw await Ct(N).catch(()=>{}),w}b=N,$=URL.createObjectURL(h),Lt(e==null?void 0:e.profile_id,N,h).catch(()=>{}),p=!0;for(const w of["stu-profile-photo","stu-edit-profile-photo"]){const X=document.getElementById(w);X&&(X.outerHTML=F(w))}j&&j!==N&&await Ct(j).catch(()=>{}),W("เปลี่ยนรูปโปรไฟล์แล้ว","success")}catch(N){W(`เปลี่ยนรูปไม่สำเร็จ: ${we(N)}`,"error")}finally{u.disabled=!1,u.textContent="เปลี่ยนรูปโปรไฟล์",i.currentTarget.value=""}}),document.querySelectorAll("[data-profile-theme]").forEach(i=>i.addEventListener("click",async()=>{const h=i.dataset.profileTheme;if(!r[h]||h===x)return;const u=x;i.disabled=!0;try{await jt({themeColor:h}),p=!0,x=h;const j=document.getElementById("stu-profile-card");j.style.background=r[h].bg,j.style.borderColor=r[h].border,j.style.color=r[h].ink;for(const P of["stu-profile-photo","stu-edit-profile-photo"]){const N=document.getElementById(P);(N==null?void 0:N.tagName)==="SPAN"&&(N.style.background=r[h].accent)}a==null||a.querySelectorAll("[data-profile-theme]").forEach(P=>{const N=P.dataset.profileTheme===h;P.setAttribute("aria-pressed",String(N)),P.style.borderColor=N?r[h].accent:"#e5e7eb";const w=P.querySelector("[data-theme-check]");w==null||w.classList.toggle("hidden",!N),N&&w&&(w.style.background=r[h].accent)}),W(`เปลี่ยนธีมเป็น${r[h].name}แล้ว`,"success")}catch(j){x=u,W(`บันทึกสีไม่สำเร็จ: ${we(j)}`,"error")}finally{i.disabled=!1}})),($e=document.getElementById("btn-stu-attendance-checkin"))==null||$e.addEventListener("click",()=>Ba(e)),(je=document.getElementById("btn-stu-leave-request"))==null||je.addEventListener("click",()=>os(e)),(Te=document.getElementById("btn-stu-contact-admin"))==null||Te.addEventListener("click",()=>{var i;(i=window._openFeedbackWidget)==null||i.call(window)}),(Me=document.getElementById("btn-stu-pw-reset"))==null||Me.addEventListener("click",()=>{q()});function q(){var h;(h=document.getElementById("pw-choice-modal"))==null||h.remove();const i=document.createElement("div");i.id="pw-choice-modal",i.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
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
      </div>`,document.body.appendChild(i),i.addEventListener("click",u=>{u.target===i&&i.remove()}),i.querySelector("#pwc-cancel").addEventListener("click",()=>i.remove()),i.querySelector("#pwc-self").addEventListener("click",()=>{i.remove(),L()}),i.querySelector("#pwc-admin").addEventListener("click",()=>{i.remove(),E(e)})}function E(i){var ke;(ke=document.getElementById("stu-password-reset-request-modal"))==null||ke.remove();const h=document.createElement("div");h.id="stu-password-reset-request-modal",h.className="fixed inset-0 z-[500] overflow-y-auto bg-white sm:flex sm:items-center sm:justify-center sm:bg-black/60 sm:p-4",h.innerHTML=`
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
      </div>`,document.body.appendChild(h);let u="self",j=i;const P=h.querySelector("[data-request-code]"),N=h.querySelector("[data-request-preview]"),w=h.querySelector("[data-request-warning]"),X=h.querySelector("[data-request-result]"),ne=h.querySelector("[data-request-submit]"),ue=()=>{const re=j;if(!re){N.classList.add("hidden"),N.innerHTML="";return}const ye=re.image_url||re.photo_url;N.classList.remove("hidden"),N.innerHTML=`<div class="flex items-center gap-3">${ye?`<img src="${J(ye)}" alt="" class="h-16 w-14 rounded-xl border border-gray-200 object-cover">`:`<div class="grid h-16 w-14 place-items-center rounded-xl bg-indigo-50 font-bold text-indigo-600">${J((re.full_name||"?").charAt(0))}</div>`}<div><p class="font-bold text-gray-800">${J(re.full_name||"")}</p><p class="text-sm text-gray-500">${J(re.student_code||"")} · ${J(re.main_room||re.religion_room||"—")}</p></div></div>`},ae=re=>{u=re,h.querySelectorAll("[data-request-kind]").forEach(ye=>{const he=ye.dataset.requestKind===re;ye.className=`rounded-xl border px-3 py-3 text-sm font-semibold ${he?"border-indigo-300 bg-indigo-50 text-indigo-700":"border-gray-200 text-gray-500"}`}),re==="self"?(j=i,P.value=i.student_code||"",P.readOnly=!0,w.textContent="ครูจะรีเซ็ตรหัสของคุณหลังตรวจสอบตัวตนต่อหน้า และจะแจ้งรหัสชั่วคราวให้คุณโดยตรง",h.querySelector("[data-request-search]").classList.add("hidden")):(j=null,P.value="",P.readOnly=!1,w.textContent="คุณต้องพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาด้วยตนเอง ครูจะยืนยันความยินยอมก่อนรีเซ็ต และจะบอกรหัสใหม่กับเพื่อนโดยตรง",h.querySelector("[data-request-search]").classList.remove("hidden")),X.classList.add("hidden"),ue()};h.querySelectorAll("[data-request-kind]").forEach(re=>re.addEventListener("click",()=>ae(re.dataset.requestKind))),h.querySelector("[data-request-close]").addEventListener("click",()=>h.remove()),h.querySelector("[data-request-search]").addEventListener("click",async()=>{const re=P.value.trim();if(!re){W("กรุณากรอกรหัสนักเรียนของเพื่อน","warning");return}try{if(j=await gt(re),!j)throw new Error("ไม่พบนักเรียนรหัสนี้");ue()}catch(ye){W(we(ye)||"ค้นหานักเรียนไม่สำเร็จ","error")}}),ne.addEventListener("click",async()=>{if(!j||P.value.trim()!==String(j.student_code)){W(u==="friend"?"กรุณาค้นหาเพื่อนก่อนส่งคำขอ":"ตรวจสอบรหัสนักเรียนไม่สำเร็จ","warning");return}ne.disabled=!0,ne.textContent="กำลังส่งคำขอ...";try{await Us(P.value,u),X.className="rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-800",X.textContent=u==="friend"?"ส่งคำขอแล้ว กรุณาพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและความยินยอม":"ส่งคำขอแล้ว กรุณามาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและรับรหัสชั่วคราว",X.classList.remove("hidden"),ne.textContent="ส่งคำขอแล้ว"}catch(re){W(`ส่งคำขอไม่สำเร็จ: ${we(re)}`,"error"),ne.disabled=!1,ne.textContent="ส่งคำขอให้ครูที่ปรึกษา"}}),ae("self")}function L(){var h;(h=document.getElementById("self-pw-modal"))==null||h.remove();const i=document.createElement("div");i.id="self-pw-modal",i.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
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
      </div>`,document.body.appendChild(i),i.addEventListener("click",u=>{u.target===i&&i.remove()}),i.querySelector("#self-pw-close").addEventListener("click",()=>i.remove()),i.querySelector("#btn-stu-save-pw").addEventListener("click",async()=>{const u=i.querySelector("#btn-stu-save-pw"),j=i.querySelector("#stu-new-pw").value,P=i.querySelector("#stu-new-pw-confirm").value,N=i.querySelector("#stu-pw-msg"),w=(X,ne)=>{N.className=`text-xs text-center py-2.5 rounded-xl ${ne?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,N.textContent=X,N.classList.remove("hidden")};if(!j||j.length<6){w("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",!0);return}if(j!==P){w("รหัสผ่านทั้งสองช่องไม่ตรงกัน",!0);return}u.disabled=!0,u.textContent="กำลังบันทึก...",N.classList.add("hidden");try{const{error:X}=await Be.auth.updateUser({password:j});if(X)throw X;w("เปลี่ยนรหัสผ่านสำเร็จแล้ว ✅",!1),i.querySelector("#stu-new-pw").value="",i.querySelector("#stu-new-pw-confirm").value=""}catch(X){w("ไม่สำเร็จ: "+we(X),!0)}finally{u.disabled=!1,u.textContent="บันทึกรหัสผ่านใหม่"}})}(Se=document.getElementById("stu-logout-btn"))==null||Se.addEventListener("click",()=>{var h;(h=document.getElementById("stu-logout-confirm"))==null||h.remove();const i=document.createElement("div");i.id="stu-logout-confirm",i.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",i.innerHTML=`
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
      </div>`,document.body.appendChild(i),i.querySelector("#stu-logout-cancel").addEventListener("click",()=>i.remove()),i.addEventListener("click",u=>{u.target===i&&i.remove()}),i.querySelector("#stu-logout-confirm-btn").addEventListener("click",t)}),document.getElementById("btn-show-my-leave").addEventListener("click",()=>{$t(e)});const z=()=>{var h,u;(h=document.getElementById("qr-request-confirm"))==null||h.remove(),(u=document.getElementById("qr-request-existing"))==null||u.remove();const i=document.createElement("div");i.id="qr-request-existing",i.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <h3 class="text-base font-bold text-gray-800">คุณเคยแจ้งขอทำบัตรแล้ว</h3>
        <p class="text-sm text-gray-600 leading-relaxed">กรุณารอแอดมินดำเนินการ และติดตามข้อความตอบกลับในหน้าข้อความเพื่อมารับ QR Code</p>
        <div class="flex gap-2">
          <button id="qr-request-existing-close" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
          <button id="qr-request-existing-messages" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ไปที่ข้อความ</button>
        </div>
      </div>`,document.body.appendChild(i),i.addEventListener("click",j=>{j.target===i&&i.remove()}),i.querySelector("#qr-request-existing-close").addEventListener("click",()=>i.remove()),i.querySelector("#qr-request-existing-messages").addEventListener("click",()=>{var j;i.remove(),(j=window._openFeedbackWidget)==null||j.call(window,void 0,void 0,"history")})};document.getElementById("btn-request-qr-card").addEventListener("click",async()=>{var h;try{if(await St(e.id)){z();return}}catch(u){W("ตรวจสอบคำขอเดิมไม่สำเร็จ: "+we(u),"error");return}(h=document.getElementById("qr-request-confirm"))==null||h.remove();const i=document.createElement("div");i.id="qr-request-confirm",i.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",i.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <p class="text-sm text-gray-700 leading-relaxed">ต้องการแจ้งขอทำบัตร QR Code ใหม่จริงๆ ใช่ไหม?<br><span class="text-xs text-gray-400">แอดมิน/ครูจะพิมพ์บัตรให้แล้วนัดให้มารับที่ห้องธุรการ</span></p>
        <div class="flex gap-2">
          <button id="qr-request-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="qr-request-ok" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ยืนยัน</button>
        </div>
      </div>`,document.body.appendChild(i),i.addEventListener("click",u=>{u.target===i&&i.remove()}),i.querySelector("#qr-request-cancel").addEventListener("click",()=>i.remove()),i.querySelector("#qr-request-ok").addEventListener("click",async()=>{const u=i.querySelector("#qr-request-ok");u.disabled=!0,u.textContent="กำลังส่ง...";try{if(await St(e.id)){z();return}await cs({studentId:e.id,profileId:e.profile_id,senderName:e.full_name}),ms({title:"🎫 มีคำขอทำบัตร QR Code ใหม่",body:`${e.full_name||"นักเรียน"} (${e.student_code||""}) แจ้งขอทำบัตร QR Code`,url:"teacher.html?view=student-qr-print&tab=requests"}),i.remove(),W("แจ้งขอทำบัตรแล้ว รอแอดมิน/ครูดำเนินการนะครับ 🙏","success")}catch(j){if((j==null?void 0:j.code)==="23505"||String((j==null?void 0:j.message)??"").includes("QR_REISSUE_REQUEST_ALREADY_OPEN")){z();return}u.disabled=!1,u.textContent="ยืนยัน",W("ส่งไม่สำเร็จ: "+we(j),"error")}})}),document.getElementById("btn-show-my-qr").addEventListener("click",async()=>{var he;const i=window._pp5SystemCfg??await Qe().catch(()=>({})),h=parseInt(i.studentQrDailyLimit||"3",10),u=parseInt(i.studentQrExpirySeconds||"60",10),j=`qr_generation_logs_${e.id}`,P=Re(new Date);let N=JSON.parse(localStorage.getItem(j)||"null");if((!N||N.date!==P)&&(N={date:P,count:0}),N.count>=h){W(`คุณสร้าง QR Code ครบโควต้า ${h} ครั้งของวันนี้แล้ว ⚠️`,"warning");return}N.count+=1,localStorage.setItem(j,JSON.stringify(N)),(he=document.getElementById("student-qr-modal"))==null||he.remove();const w=document.createElement("div");w.id="student-qr-modal",w.className="fixed inset-0 z-[300] bg-white flex flex-col items-center justify-center p-6 animate-fade",w.innerHTML=`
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
          <p class="text-xs font-semibold text-gray-500">QR Code จะหมดอายุและปิดตัวลงใน <span id="qr-timer-sec" class="text-emerald-600 font-bold text-sm">${u}</span> วินาที</p>
          <p class="text-[10px] text-gray-400 mt-1">(สิทธิ์การสร้างวันนี้เหลือ: ${h-N.count} / ${h} ครั้ง)</p>
        </div>

        <button id="btn-close-qr" class="w-full py-3.5 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          ✕ ปิดหน้าจอ
        </button>
      </div>`,document.body.appendChild(w);const X=w.querySelector("#student-qr-canvas"),ne=Math.floor(Date.now()/1e3),ue=`SQ:${e.student_code}:${ne}`;try{await sa.toCanvas(X,ue,{width:220,margin:1.5,color:{dark:"#111827",light:"#FFFFFF"}})}catch(f){console.error("Failed to draw QR Code:",f),W("สร้าง QR Code ไม่สำเร็จ","error"),w.remove();return}let ae=u;const ke=w.querySelector("#qr-timer-bar"),re=w.querySelector("#qr-timer-sec"),ye=setInterval(()=>{ae-=1,re&&(re.textContent=ae),ke&&(ke.style.width=`${ae/u*100}%`),ae<=0&&(clearInterval(ye),w.remove(),W("QR Code หมดอายุและปิดตัวลงแล้ว ⏱","info"))},1e3);w.querySelector("#btn-close-qr").addEventListener("click",()=>{clearInterval(ye),w.remove()})})}async function Ba(e){var F,U;(F=document.getElementById("student-attendance-checkin-modal"))==null||F.remove();const t=document.createElement("div");t.id="student-attendance-checkin-modal",t.className="fixed inset-0 z-[320] flex items-center justify-center bg-slate-950/75 p-4",t.innerHTML=`
    <section class="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
      <header class="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
        <div class="min-w-0 text-left"><h3 class="text-base font-extrabold text-gray-900">สแกน QR เช็กชื่อ</h3>
          <p data-student-name class="mt-1 truncate text-sm text-gray-600"></p></div>
        <button type="button" data-close class="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-2xl text-gray-500 hover:bg-gray-100" aria-label="ปิด">×</button>
      </header>
      <div data-scan-stage class="p-5 text-center">
        <div id="student-attendance-camera" class="mx-auto min-h-64 w-full overflow-hidden rounded-2xl bg-gray-950"></div>
        <p data-message role="status" aria-live="polite" class="mt-3 text-sm font-semibold text-gray-700">กำลังขอเปิดกล้อง...</p>
        <button type="button" data-retry class="mt-3 hidden min-h-11 w-full rounded-xl bg-emerald-700 px-4 text-sm font-bold text-white hover:bg-emerald-800">ลองเปิดกล้องอีกครั้ง</button>
        <button type="button" data-close class="mt-3 min-h-11 w-full rounded-xl border border-gray-200 px-4 text-sm font-bold text-gray-700 hover:bg-gray-50">ปิดกล้อง</button>
      </div>
      <div data-result role="status" aria-live="assertive" class="hidden p-6 text-center">
        <div data-result-icon class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-5xl font-black text-emerald-800">✓</div>
        <h4 data-result-title class="mt-4 text-2xl font-extrabold text-emerald-900">เช็กชื่อสำเร็จ</h4>
        <p data-result-message class="mt-2 text-sm leading-relaxed text-gray-700"></p>
        <p data-result-detail class="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"></p>
        <button type="button" data-close class="mt-5 min-h-12 w-full rounded-xl bg-emerald-700 px-4 text-sm font-extrabold text-white hover:bg-emerald-800">เรียบร้อย · กลับหน้าโปรไฟล์</button>
      </div>
    </div>`,document.body.appendChild(t);const n=t.querySelector("[data-student-name]");n&&(n.textContent=(e==null?void 0:e.full_name)||"สแกน QR ที่ครูแสดง");let r=null,d=!1,p=!1;const x=a=>{var c;if(a){try{Promise.resolve(a.stop()).catch(()=>{})}catch{}try{(c=a.clear)==null||c.call(a)}catch{}}},b=()=>{if(p)return;p=!0;const a=r;r=null,t.remove(),x(a)};t.querySelectorAll("[data-close]").forEach(a=>a.addEventListener("click",b)),t.addEventListener("click",a=>{a.target===t&&b()});const $=a=>{const c=t.querySelector("[data-scan-stage]"),_=t.querySelector("[data-result]"),C=t.querySelector("[data-result-icon]"),g=t.querySelector("[data-result-title]"),q=t.querySelector("[data-result-message]"),E=t.querySelector("[data-result-detail]"),L=(a==null?void 0:a.status)==="status_preserved",z=(a==null?void 0:a.status)==="already_checked_in",Z=(a==null?void 0:a.duty_type)&&["assembly","dhuhr","asr"].includes(a.duty_type),se=!!(a!=null&&a.activity_id);if(c&&c.classList.add("hidden"),_&&_.classList.remove("hidden"),L?(C.className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 text-5xl font-black text-amber-800",C.textContent="✓",g.className="mt-4 text-2xl font-extrabold text-amber-900",g.textContent=Z?"รับการเช็คอินแล้ว":se?"รับการเช็คชื่อกิจกรรมแล้ว":"รับการสแกนแล้ว",q.textContent=Z?`ระบบคงสถานะเวรเดิมที่ผู้ดูแลบันทึกไว้ (${a.attendance_status||"มีสถานะแล้ว"})`:se?"ระบบบันทึกการเข้าร่วมกิจกรรมนี้ไว้แล้ว":"ระบบคงสถานะเช็กชื่อเดิมที่ครูกำหนดไว้ ไม่ได้เปลี่ยนเป็น “มาเรียน”",E.className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900"):(g.textContent=Z?z?"เช็คอินเวรแล้ว":"เช็คอินเวรสำเร็จ":se?z?"เช็คชื่อกิจกรรมแล้ว":"เช็คชื่อกิจกรรมสำเร็จ":z?"เช็กชื่อเรียบร้อยแล้ว":"เช็กชื่อสำเร็จ",q.textContent=Z?z?"ระบบบันทึกการปฏิบัติงานของคุณไว้แล้ว":"ระบบบันทึกสถานะมาปฏิบัติงานของคุณเรียบร้อยแล้ว":se?z?"ระบบบันทึกการเข้าร่วมกิจกรรมของคุณไว้แล้ว":"ระบบบันทึกการเข้าร่วมกิจกรรมของคุณเรียบร้อยแล้ว":z?"ระบบบันทึกชื่อของคุณไว้แล้ว":"ระบบบันทึกสถานะมาเรียนของคุณเรียบร้อยแล้ว",E.className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"),Z){const fe={assembly:"กิจกรรมเข้าแถว",dhuhr:"เวรช่วงละหมาดดุฮรี",asr:"เวรช่วงละหมาดอัศรี"},$e=a.duty_date?new Date(`${a.duty_date}T00:00:00`):null;E.textContent=[fe[a.duty_type],$e&&!Number.isNaN($e.getTime())?$e.toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"}):""].filter(Boolean).join(" · ");return}if(se){const fe=a.activity_date?new Date(`${a.activity_date}T00:00:00`):null;E.textContent=[a.activity_title,fe&&!Number.isNaN(fe.getTime())?fe.toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"}):""].filter(Boolean).join(" · ");return}const ie=Array.isArray(a==null?void 0:a.session_numbers)?a.session_numbers.length:0,_e=String((a==null?void 0:a.class_name)??"").trim();E.textContent=[_e,ie?`บันทึก ${ie} คาบ`:"บันทึกการเช็กชื่อแล้ว"].filter(Boolean).join(" · ")},O=async a=>{var L;if(d||p)return;const c=String(a??"").trim(),_=c.match(/^PP5ATT:([0-9a-f-]{36})$/i),C=c.match(/^PP5CDUTY:([0-9a-f-]{36})$/i),g=c.match(/^PP5CACT:([0-9a-f-]{36})$/i),q=t.querySelector("[data-message]");if(!_&&!C&&!g){q&&(q.textContent="QR นี้ไม่ใช่ QR เช็กชื่อหรือเช็คอินเวร/กิจกรรมของ ปพ.5 กรุณาสแกน QR ที่ผู้ดูแลแสดง");return}d=!0,q&&(q.textContent="สแกนแล้ว · กำลังบันทึกการเช็คอิน...");const E=r;r=null,x(E);try{const{data:z,error:Z}=g?await Be.rpc("submit_council_activity_qr_checkin",{p_token:g[1]}):C?await Be.rpc("submit_council_daily_duty_qr_checkin",{p_token:C[1]}):await Be.rpc("submit_attendance_qr_checkin",{p_token:_[1]});if(Z)throw Z;p||$(z)}catch(z){if(d=!1,p)return;q&&(q.textContent="เช็กชื่อไม่สำเร็จ: "+we(z)),(L=t.querySelector("[data-retry]"))==null||L.classList.remove("hidden")}},K=async()=>{if(p||d)return;const a=t.querySelector("[data-message]"),c=t.querySelector("[data-retry]");a&&(a.textContent="กำลังขอเปิดกล้อง..."),c==null||c.classList.add("hidden");try{const _=await wt("student-attendance-camera",O);p||d?x(_):(r=_,a&&(a.textContent="เปิดกล้องแล้ว · เล็งไปที่ QR เช็กชื่อ เวร หรือกิจกรรมที่ผู้ดูแลแสดง"))}catch(_){if(p)return;a&&(a.textContent="เปิดกล้องไม่สำเร็จ: "+we(_)),c==null||c.classList.remove("hidden")}};(U=t.querySelector("[data-retry]"))==null||U.addEventListener("click",K),await K()}const Ma={safe:{border:"border-emerald-400",badgeBg:"bg-emerald-50",badgeText:"text-emerald-700",label:"🟢 ปกติ"},warning:{border:"border-amber-400",badgeBg:"bg-amber-50",badgeText:"text-amber-700",label:"🟠 เสี่ยง"},danger:{border:"border-red-500",badgeBg:"bg-red-50",badgeText:"text-red-700",label:"🔴 โดนตัดสิทธิ์"}};function $t(e){var r;(r=document.getElementById("student-leave-modal"))==null||r.remove();const t=document.createElement("div");t.id="student-leave-modal",t.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 border-transparent transition-colors",t.innerHTML=`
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
  `,document.body.appendChild(t);const n=()=>{t._leaveTimer&&clearInterval(t._leaveTimer),t.remove()};t.querySelector("#btn-leave-modal-close").addEventListener("click",n),Da(e,t)}function Na(e,t){e.querySelectorAll(".leave-tab-btn").forEach(n=>{const r=n.dataset.leaveTab===t;n.className=`leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition ${r?"text-indigo-600 border-indigo-600":"text-gray-400 border-transparent hover:text-gray-600"}`})}async function Da(e,t){const n=t.querySelector("#student-leave-body");let r="permit";try{const[d,p,x]=await Promise.all([Vt(e.id),zs(e.id),Wt(e.id)]),b=p.filter(a=>a.status==="overdue").length,$=b>=3?"danger":b>=1?"warning":"safe",O=Ma[$],K=()=>{var _,C,g,q;let a="";const c=x.map(E=>{var z,Z,se;const L=((Z=(z=E.classes)==null?void 0:z.master_subjects)==null?void 0:Z.subject_name)||((se=E.classes)==null?void 0:se.class_name)||"ห้องเรียน";return`<div class="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-3">
          <div class="min-w-0"><p class="text-xs font-bold text-indigo-800">🕒 รอครูอนุมัติ · ${J(L)}</p>
            <p class="mt-1 text-[11px] text-indigo-600">คำขอจองโควต้าไว้แล้ว ระบบเรียงคิวตามเวลาที่ส่ง</p></div>
          <button type="button" data-cancel-pending-room-leave="${J(E.id)}" class="shrink-0 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100">ยกเลิกคิว</button>
        </div>`}).join("");if(d){const E=((C=(_=d.classes)==null?void 0:_.master_subjects)==null?void 0:C.subject_name)||((g=d.classes)==null?void 0:g.class_name)||"—";a=`
          <div id="student-leave-active-card" class="rounded-2xl border border-amber-200 bg-amber-50 p-4 transition-colors">
            <div class="flex items-center justify-between mb-1">
              <span id="student-leave-active-label" class="text-xs font-bold text-amber-700">🚪 กำลังออกนอกห้องอยู่</span>
              <span id="student-leave-active-timer" class="font-mono text-sm font-extrabold text-amber-700">--:--</span>
            </div>
            <p id="student-leave-active-detail" class="text-xs text-amber-800">${J(E)} · เหตุผล: ${J(d.reason)}</p>
            <p id="student-leave-active-teacher" class="text-[11px] text-amber-600 mt-1">ครูผู้อนุญาต: ${J(((q=d.teachers)==null?void 0:q.full_name)||"—")}</p>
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
        ${c}
        ${a}
        <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 leading-relaxed">
          ⚠️ <strong>ข้อควรระวัง:</strong> เมื่อได้รับอนุญาตออกนอกห้องแล้ว นักเรียนต้อง<strong>กลับเข้าห้องให้ทันเวลาที่กำหนดทุกครั้ง</strong>
          หากไม่กลับเข้าห้อง หรือกลับไม่ทันเวลา สะสมครบ <strong>3 ครั้ง</strong> จะถูก<strong>ระงับสิทธิ์การขออนุญาตออกนอกห้อง</strong>
          และระบบจะ<strong>หักคะแนนความประพฤติ</strong>ในระบบดูแลนักเรียน
        </div>
        <button type="button" id="btn-student-room-leave-request" ${d?"disabled":""}
          class="w-full rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-sm transition ${d?"bg-gray-300 cursor-not-allowed":"bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]"}">
          📝 ขออนุญาตออกจากห้อง
        </button>
      `},F=()=>`
        <div>
          <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ประวัติการขอออกนอกห้องทั้งหมด</p>
          <div class="rounded-2xl border border-gray-100 overflow-hidden">
            ${p.length?p.map(c=>{var E,L,z;const _=((L=(E=c.classes)==null?void 0:E.master_subjects)==null?void 0:L.subject_name)||((z=c.classes)==null?void 0:z.class_name)||"—",C=c.status==="active"?"🚪 กำลังออก":c.status==="overdue"?"⛔ เลยเวลา":"✅ กลับแล้ว",g=c.status==="active"?"text-amber-600":c.status==="overdue"?"text-red-600":"text-emerald-600",q=new Date(c.created_at).toLocaleString("th-TH",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"});return`
              <div class="px-3 py-2.5 border-b border-gray-50 last:border-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-gray-700">${J(_)}</span>
                  <span class="text-[10px] font-bold ${g}">${C}</span>
                </div>
                <p class="text-[11px] text-gray-400 mt-0.5">${q} · ${J(c.reason)} · ${c.allowed_duration} นาที</p>
              </div>
            `}).join(""):'<p class="text-xs text-gray-400 text-center py-6">ยังไม่มีประวัติการขอออกนอกห้อง</p>'}
          </div>
        </div>
      `,U=()=>{var a;if(n.innerHTML=r==="permit"?K():F(),Na(t,r),t.className=`fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 transition-colors ${r==="permit"?O.border:"border-transparent"}`,r==="permit"&&d){const c=n.querySelector("#student-leave-active-card"),_=n.querySelector("#student-leave-active-label"),C=n.querySelector("#student-leave-active-timer"),g=n.querySelector("#student-leave-active-detail"),q=n.querySelector("#student-leave-active-teacher"),E=()=>{const L=ea(d.created_at,d.allowed_duration);C&&(C.textContent=L.timerText),L.isOverdue&&c&&!c.classList.contains("bg-red-50")&&(c.classList.remove("border-amber-200","bg-amber-50"),c.classList.add("border-red-200","bg-red-50","animate-pulse"),_&&(_.textContent="⛔ เลยเวลา",_.classList.replace("text-amber-700","text-red-700")),C&&C.classList.replace("text-amber-700","text-red-700"),g&&g.classList.replace("text-amber-800","text-red-800"),q&&q.classList.replace("text-amber-600","text-red-600")),L.isBeyondLimit&&c&&c.classList.remove("animate-pulse")};E(),t._leaveTimer=setInterval(E,1e3)}(a=n.querySelector("#btn-student-room-leave-request"))==null||a.addEventListener("click",()=>{Aa(e,t)}),n.querySelectorAll("[data-cancel-pending-room-leave]").forEach(c=>c.addEventListener("click",async()=>{c.disabled=!0;try{await Yt(c.dataset.cancelPendingRoomLeave),W("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success"),t._leaveTimer&&clearInterval(t._leaveTimer),t.remove(),$t(e)}catch(_){c.disabled=!1,W(we(_)||"ยกเลิกคำขอไม่สำเร็จ","error")}}))};t.querySelectorAll(".leave-tab-btn").forEach(a=>{a.addEventListener("click",()=>{t._leaveTimer&&clearInterval(t._leaveTimer),r=a.dataset.leaveTab,U()})}),U()}catch(d){n.innerHTML=`<p class="text-xs text-red-500 text-center py-6">โหลดข้อมูลไม่สำเร็จ: ${J(we(d))}</p>`}}async function Aa(e,t){var d,p;(d=document.getElementById("student-room-leave-request-modal"))==null||d.remove();const n=document.createElement("div");n.id="student-room-leave-request-modal",n.className="fixed inset-0 z-[360] flex items-center justify-center bg-black/50 p-4",n.innerHTML=`
    <section class="max-h-[85dvh] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h3 class="font-bold text-gray-800">📝 ขออนุญาตออกจากห้อง</h3><p class="mt-1 text-xs text-gray-500">คำขอจะจองโควต้าไว้ตามลำดับที่ส่ง</p></div>
        <button type="button" data-room-leave-close class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
      </header>
      <div data-room-leave-classes class="max-h-[65dvh] space-y-3 overflow-y-auto p-4"><p class="py-6 text-center text-sm text-gray-400">กำลังตรวจสอบคาบเรียน...</p></div>
    </section>`,document.body.append(n),(p=n.querySelector("[data-room-leave-close]"))==null||p.addEventListener("click",()=>n.remove());const r=n.querySelector("[data-room-leave-classes]");try{const[{linked:x=[]},b,$,O]=await Promise.all([Gt(e.id),Wt(e.id),Vt(e.id),Qe().catch(()=>({}))]);if($){r.innerHTML='<p class="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">ขณะนี้คุณได้รับอนุญาตให้ออกจากห้องอยู่แล้ว</p>';return}const K=new Date,F=K.getHours()*60+K.getMinutes(),U=x.filter(c=>{var E,L,z,Z,se;if(O.academicYear&&Number((E=c.cls)==null?void 0:E.academic_year)!==Number(O.academicYear)||O.semester&&Number((L=c.cls)==null?void 0:L.semester)!==Number(O.semester))return!1;const _=String(((z=c.period)==null?void 0:z.start_time)??"").slice(0,5).split(":").map(Number),C=String(((Z=c.actualEndPeriod)==null?void 0:Z.end_time)??((se=c.period)==null?void 0:se.end_time)??"").slice(0,5).split(":").map(Number);if(_.length!==2||C.length!==2||!_.every(Number.isFinite)||!C.every(Number.isFinite))return!1;const g=_[0]*60+_[1],q=C[0]*60+C[1];return F>=g&&F<q});if(!U.length){r.innerHTML='<p class="rounded-2xl bg-gray-50 p-4 text-center text-sm leading-relaxed text-gray-600">ไม่พบคาบเรียนที่กำลังสอนในขณะนี้ กรุณาส่งคำขอระหว่างคาบเรียนที่มีตารางสอนในระบบ</p>';return}const a=await Promise.all(U.map(async c=>{var se,ie;const _=c.cls;if(!(_!=null&&_.id))return"";const C=await Qs(_.id),g=b.find(_e=>Number(_e.class_id)===Number(_.id)),q=((se=_.master_subjects)==null?void 0:se.subject_name)||_.class_name||"ห้องเรียน",E=Number(C.pending)||0,L=Number(C.active)||0,z=C.can_request===!0&&!g,Z=g?"ยกเลิกคำขอที่รออยู่":z?"ส่งคำขอและเข้าคิว":"โควต้าถูกจองครบแล้ว";return`<article class="rounded-2xl border border-gray-200 p-4">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${J(q)}</p><p class="mt-1 text-xs text-gray-500">คาบ ${J(((ie=c.sched)==null?void 0:ie.period_no)??"")} · ห้อง ${J(_.class_name??"—")}</p></div>
          <span class="whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">ออก ${L} · รอ ${E} / ${Number(C.max_active)||0}</span>
        </div>
        ${g?'<p class="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">คำขอของคุณอยู่ในคิวแล้ว ครูจะพิจารณาตามลำดับที่ส่ง</p>':""}
        <button type="button" data-room-leave-action data-class-id="${Number(_.id)}" data-request-id="${J((g==null?void 0:g.id)??"")}" ${!z&&!g?"disabled":""}
          class="mt-3 w-full rounded-xl px-4 py-2.5 text-xs font-bold transition ${g?"border border-gray-200 bg-white text-gray-700 hover:bg-gray-50":z?"bg-indigo-600 text-white hover:bg-indigo-700":"cursor-not-allowed bg-gray-100 text-gray-400"}">${Z}</button>
      </article>`}));r.innerHTML=a.filter(Boolean).join("")||'<p class="text-center text-sm text-gray-500">ไม่พบข้อมูลห้องเรียนในคาบนี้</p>',r.querySelectorAll("[data-room-leave-action]").forEach(c=>c.addEventListener("click",async()=>{c.disabled=!0;try{c.dataset.requestId?(await Yt(c.dataset.requestId),W("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success")):(await Gs(Number(c.dataset.classId)),W("ส่งคำขอเข้าคิวแล้ว รอครูพิจารณา","success")),n.remove(),t._leaveTimer&&clearInterval(t._leaveTimer),t.remove(),$t(e)}catch(_){W(we(_)||"ดำเนินการไม่สำเร็จ กรุณาลองใหม่","error"),c.disabled=!1}}))}catch(x){r.innerHTML=`<p class="rounded-2xl bg-red-50 p-4 text-sm text-red-700">ตรวจสอบคิวไม่สำเร็จ: ${J(we(x))}</p>`}}const Pa="311508971789-1uqrf0e36knhlp2epsdfk34e12820ef8.apps.googleusercontent.com",Ra="https://isupghduywzqbmnjgtip.supabase.co/functions/v1/google-oauth-redirect";let nt=null;function Ha(){return nt||(nt=new Promise((e,t)=>{var r,d;if((d=(r=window.google)==null?void 0:r.accounts)!=null&&d.id){e();return}const n=document.createElement("script");n.src="https://accounts.google.com/gsi/client",n.async=!0,n.defer=!0,n.onload=()=>e(),n.onerror=()=>t(new Error("โหลดสคริปต์ Google ไม่สำเร็จ")),document.head.appendChild(n)}),nt)}function ur(){var r;(r=document.getElementById("stu-email-link-modal"))==null||r.remove();const e=document.createElement("div");e.id="stu-email-link-modal",e.className="fixed inset-0 z-[210] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",e.innerHTML=`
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
    </div>`,document.body.appendChild(e);const t=(d,p)=>{const x=e.querySelector("#sel-msg");x.className=`text-xs text-center py-2.5 rounded-xl ${p?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,x.textContent=d,x.classList.remove("hidden")},n=async(d,p,x)=>{p&&(p.disabled=!0);try{await Ft(d),t(`เชื่อมอีเมล ${d} สำเร็จแล้ว ✅`,!1),setTimeout(()=>e.remove(),1200)}catch(b){t("ไม่สำเร็จ: "+we(b),!0),p&&(p.disabled=!1,p.textContent=x)}};Ha().then(()=>{window.google.accounts.id.initialize({client_id:Pa,ux_mode:"redirect",login_uri:Ra}),window.google.accounts.id.renderButton(e.querySelector("#sel-google-btn"),{type:"standard",theme:"outline",size:"large",text:"continue_with",width:300})}).catch(()=>{e.querySelector("#sel-google-status").textContent="ไม่สามารถโหลดปุ่ม Google ได้ในขณะนี้ — พิมพ์อีเมลด้านล่างแทนได้เลยครับ",e.querySelector("#sel-google-status").classList.remove("hidden")}),e.querySelector("#sel-later").addEventListener("click",()=>e.remove()),e.addEventListener("click",d=>{d.target===e&&e.remove()}),e.querySelector("#sel-save").addEventListener("click",async()=>{const d=e.querySelector("#sel-save"),p=e.querySelector("#sel-email").value.trim(),x=e.querySelector("#sel-email-confirm").value.trim();if(!p||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p)){t("กรุณากรอกอีเมลให้ถูกต้อง",!0);return}if(p!==x){t("อีเมลทั้งสองช่องไม่ตรงกัน",!0);return}d.textContent="กำลังบันทึก...",await n(p,d,"เชื่อมอีเมล")})}async function pr(e){try{await Ft(e),W(`เชื่อมอีเมล ${e} สำเร็จแล้ว ✅`,"success")}catch(t){W("เชื่อมอีเมลไม่สำเร็จ: "+we(t),"error")}}const At={success:{male:"prayer-scan-success.wav",female:"prayer-scan-success-female.wav"},error:{male:"prayer-scan-error.wav",female:"prayer-scan-error-female.wav"},duplicate:{male:"prayer-scan-duplicate.wav",female:"prayer-scan-duplicate-female.wav"}},Pt={};function Pe(e="success",t=null){try{const n=At[e]?e:"error",r=t==="หญิง"?"female":"male",d=`${n}_${r}`;let p=Pt[d];if(!p){const x="/pp5online/";p=new Audio(`${x}sounds/${At[n][r]}`),Pt[d]=p}p.currentTime=0,p.volume=1,p.play().catch(x=>console.warn("Play scan sound failed:",x))}catch(n){console.error("Play scan sound failed",n)}}function ht(e,t){const r=ns(t==null?void 0:t.semester_start,[]).find(d=>d.days.some(p=>p.ds===e));return r?r.n:1}async function xr(e,t={}){var oe,ve;if((t==null?void 0:t.prayerType)==="asr"){const{renderAsrPrayerView:o}=await bt(async()=>{const{renderAsrPrayerView:S}=await import("./asr-prayer.js_v_10.22-Ca00mDt0.js");return{renderAsrPrayerView:S}},__vite__mapDeps([4,1,5,6]));return o(document.getElementById("stu-content"),e,{onBack:()=>{var S;return(S=window._stuNav)==null?void 0:S.call(window,"overview")}})}const{authorizedByCouncil:n=!1,onBack:r=null}=t,d=e;window._lastSuccessFeedbackHTML="",ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6 text-emerald-500" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[p,x]=await Promise.all([Qe().catch(()=>({})),fs().catch(()=>[])]);window._pp5SystemCfg=p;let b=!1;if(n)b=!0;else if(e.student_code)b=rs(e,p);else if(e.teacher_code){const o=(p.prayerScannerTeachers||"").split(/[\s,]+/).map(A=>A.trim()).filter(Boolean);let S=null;try{const A=await Be.from("profiles").select("role").eq("id",e.profile_id).maybeSingle();S=(A==null?void 0:A.data)??null}catch{}b=o.includes(e.teacher_code)||e.staff_type==="แอดมิน"||e.position==="admin"||(S==null?void 0:S.role)==="admin"}if(!b){ge(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานระบบสแกนนี้</p>
        <p class="text-xs mt-1">ติดต่อผู้ดูแลระบบเพื่อขอสิทธิ์ใช้งาน</p>
      </div>`);return}const $=!!e.teacher_code,O=!$&&as(e,p),K=_t(p,O);if(!$&&!Je(p,O)){ge(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <div class="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-100 text-3xl">
          🕌
        </div>
        <h3 class="font-extrabold text-gray-800 text-base mb-1">นอกช่วงเวลาบันทึกกิจกรรมละหมาด</h3>
        <p class="text-xs text-gray-500 leading-relaxed">
          ระบบสแกนเปิดให้บันทึกเวลาเฉพาะช่วงเวลา <b>${K.startLabel} น. ถึง ${K.endLabel} น.</b> เท่านั้น<br>
          (ยกเว้นคุณครูที่สามารถเข้าใช้งานได้ตลอดเวลา)
        </p>
        <button id="scanner-btn-back-restricted" class="mt-6 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl active:scale-95 transition-all shadow-sm">
          ← กลับหน้าหลัก
        </button>
      </div>`),(oe=document.getElementById("scanner-btn-back-restricted"))==null||oe.addEventListener("click",()=>{r?r():window._stuNav("overview")});return}const F=document.querySelector("nav.safe-area-bottom");F&&F.classList.add("hidden");const U=document.getElementById("sidebar"),a=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(U&&U.classList.add("hidden"),a&&a.classList.remove("md:ml-64"),window._activePrayerScannerState){try{window._activePrayerScannerState.faceStop&&window._activePrayerScannerState.faceStop(),window._activePrayerScannerState.html5Qrcode&&window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{})}catch{}window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)}window._activePrayerScannerState={html5Qrcode:null,focusInterval:null,syncInterval:null,countdownInterval:null,faceStop:null},window._syncedStudentIdsToday||(window._syncedStudentIdsToday=new Set);const c=Re(new Date);let _=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");_=_.filter(o=>o.check_date===c),localStorage.setItem("prayer_scan_history_today",JSON.stringify(_)),_.forEach(o=>window._syncedStudentIdsToday.add(o.student_id));let C=localStorage.getItem("prayer_scan_input_mode")||"camera",g=localStorage.getItem("prayer_scan_device_mode")||"single";const q=fa(e),E=localStorage.getItem("prayer_scan_active_location");let L=q.some(o=>o.id===E)?E:((ve=q[0])==null?void 0:ve.id)||"musolla_male",z=localStorage.getItem("prayer_scan_record_status")||"pray",Z=!1,se=!1,ie=!1,_e=null,fe=null,$e=null,je=!1,Te=!1,Me=!1;const Se=new Map,i=new Set;let h=localStorage.getItem("prayer_scan_result_columns")==="one"?"one":"two";const u="/pp5online/prayer-scanner-amanah.png";function j(){var be,Le,Ne,ce;const o=Re(new Date),S=ht(o,p),A=q.map(G=>`
      <option value="${G.id}" ${L===G.id?"selected":""}>${G.icon} ${G.label}${G.detail?` (${G.detail})`:""}</option>
    `).join(""),v=q.map(G=>`
      <option value="${G.id}">${G.icon} ${G.label}${G.detail?` (${G.detail})`:""}</option>
    `).join(""),k=`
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

      ${$?"":`
      <div id="scanner-amanah-modal" class="fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center px-4 py-6">
        <div class="w-full max-w-3xl max-h-[92vh] overflow-hidden bg-white rounded-3xl shadow-2xl border border-emerald-100 flex flex-col">
          <div class="flex-1 overflow-y-auto bg-emerald-950/5">
            <img id="scanner-amanah-poster" src="${u}" alt="นาซีฮัทถึงนักเรียนแกนนำผู้รับผิดชอบการสแกนละหมาด"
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

      ${$?"":`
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
          <p class="text-xs text-gray-400 mt-0.5">ผู้สแกน: ${e.full_name} · สัปดาห์ที่ ${S}</p>
        </div>
      </div>

      <div id="scanner-countdown-panel" class="${$?"bg-indigo-50 border-indigo-100 text-indigo-700":"bg-emerald-50 border-emerald-100 text-emerald-800"} rounded-3xl border-2 px-5 py-5 mb-5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 text-center sm:text-left shadow-md transition-colors">
        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider opacity-80">${$?"สิทธิ์คุณครู":O?"สิทธิ์ประธาน/รองประธาน":"สิทธิ์นักเรียนแกนนำ"}</p>
          <p id="scanner-window-label" class="text-sm font-bold mt-1">${$?"คุณครูเข้าใช้งานได้ตลอดเวลา":`ช่วงสแกน ${K.startLabel} - ${K.endLabel} น.`}</p>
        </div>
        <div class="min-w-[190px] rounded-2xl border border-white bg-white/90 px-6 py-3 text-center shadow-inner">
          <p class="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500">เวลาคงเหลือ</p>
          <p id="scanner-countdown" class="mt-1 font-mono text-5xl font-black leading-none tracking-wider ${$?"text-indigo-700":"text-emerald-700"} tabular-nums">${$?"∞":"--:--"}</p>
        </div>
      </div>

      <!-- Settings panel -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">ช่องทางสแกน</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-input-camera" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${C==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📷 ใช้กล้อง
              </button>
              <button id="opt-input-gun" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${C==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                🔌 ปืนยิงสแกน
              </button>
            </div>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">โหมดจอแสดงผล</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-device-single" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${g==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📱 เครื่องเดียว
              </button>
              <button id="opt-device-dual" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${g==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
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
        <div id="dual-monitor-link-area" class="mt-3.5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-3 ${g==="dual"?"":"hidden"}">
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
      <div id="scanner-view-camera" class="relative overflow-hidden bg-slate-950 rounded-3xl w-full max-w-sm mx-auto aspect-square border border-slate-800 shadow-inner flex flex-col items-center justify-center p-0 mb-4 ${C==="camera"?"":"hidden"}">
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

      <div id="prayer-face-camera-controls" class="mx-auto mb-4 flex w-full max-w-sm gap-2 ${C==="camera"?"":"hidden"}">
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

      <div id="scanner-view-gun" class="border border-dashed border-gray-300 bg-white rounded-3xl py-12 px-6 text-center shadow-sm mb-4 transition-all relative ${C==="gun"?"":"hidden"}">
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
        <p class="text-[10px] text-gray-400 mt-1.5">ใช้เฉพาะกรณีสแกนไม่ติดหรือ QR Code หาย จำกัด ${(()=>{const G=parseInt(p.prayerManualEntryMonthlyLimit??"2",10);return Number.isFinite(G)?Math.max(0,G):2})()} ครั้ง/เดือน/คน</p>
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
    `,m=document.getElementById("stu-content")||document.getElementById("main-content");m&&(m.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${k}</div>`),document.getElementById("scanner-btn-back").addEventListener("click",()=>{ue(),window._activePrayerScannerState&&(window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)),F&&F.classList.remove("hidden");const G=document.getElementById("sidebar"),V=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(G&&G.classList.remove("hidden"),V&&V.classList.add("md:ml-64"),r){r();return}e.teacher_code?bt(async()=>{const{renderPrayerAdmin:me}=await import("./views-BO2_GROB.js").then(Ee=>Ee.M);return{renderPrayerAdmin:me}},__vite__mapDeps([7,5,0,1,2,3,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32])).then(({renderPrayerAdmin:me})=>{me(e)}):window._stuNav("overview")}),document.getElementById("opt-input-camera").addEventListener("click",()=>{P("camera")}),document.getElementById("opt-input-gun").addEventListener("click",()=>{P("gun")}),(be=document.getElementById("prayer-face-start"))==null||be.addEventListener("click",ke),(Le=document.getElementById("prayer-face-stop"))==null||Le.addEventListener("click",()=>re()),document.getElementById("opt-device-single").addEventListener("click",()=>{N("single")}),document.getElementById("opt-device-dual").addEventListener("click",()=>{N("dual")}),document.getElementById("btn-open-monitor").addEventListener("click",()=>{window.open("/pp5online/prayer-monitor.html","_blank")}),document.getElementById("btn-manual-sync").addEventListener("click",()=>{qe()});const s=document.getElementById("scanner-manual-code-input"),l=document.getElementById("btn-submit-manual-scan"),I=()=>{const G=s==null?void 0:s.value.trim();if(!G){W("กรุณากรอกรหัสนักเรียน","warning"),s==null||s.focus();return}s.value="",T(G,{inputMethod:"manual"})};l==null||l.addEventListener("click",I),s==null||s.addEventListener("keydown",G=>{G.key==="Enter"&&(G.preventDefault(),I())});const B=document.getElementById("opt-active-location"),H=document.getElementById("scanner-location-modal-select");let D="";const Y=G=>{const V=document.getElementById("btn-confirm-scanner-location");V&&(V.disabled=!G,V.className=G?"w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-lg shadow-emerald-200/60 active:scale-95 transition":"w-full py-3 rounded-2xl bg-gray-300 text-white text-sm font-extrabold shadow-sm cursor-not-allowed transition")},te=(G,{toast:V=!1}={})=>{q.some(me=>me.id===G)&&(L=G,localStorage.setItem("prayer_scan_active_location",L),B&&(B.value=L),V&&W("เปลี่ยนจุดสแกนปัจจุบันสำเร็จ","info"))};B==null||B.addEventListener("change",G=>{te(G.target.value,{toast:!0}),C==="gun"&&setTimeout(()=>{const V=document.getElementById("scanner-gun-input");V&&!ie&&V.focus()},350)}),B==null||B.addEventListener("input",G=>{te(G.target.value)});const xe=()=>{D=(H==null?void 0:H.value)||"",D&&te(D),Y(!!D)};H==null||H.addEventListener("change",xe),H==null||H.addEventListener("input",xe),(e.gender==="หญิง"||e.teacher_code)&&(document.getElementById("opt-status-pray").addEventListener("click",()=>{w("pray")}),document.getElementById("opt-status-usor").addEventListener("click",()=>{w("usor")}));const y=()=>{if(!se){if(!$&&!Je(p,O)){f();return}se=!0,de(),X(),C==="camera"?ne():ye()}},R=()=>{const G=document.getElementById("scanner-location-modal");if(!G){y();return}D="",H&&(H.value=""),Y(!1),G.classList.remove("hidden"),G.classList.add("flex")};(Ne=document.getElementById("btn-confirm-scanner-location"))==null||Ne.addEventListener("click",()=>{var G;if(!D){W("กรุณาเลือกจุดสแกนก่อนเปิดระบบ","warning");return}te(D),(G=document.getElementById("scanner-location-modal"))==null||G.remove(),y()}),de();const le=document.getElementById("scanner-amanah-modal");le?(ce=document.getElementById("btn-ack-scanner-amanah"))==null||ce.addEventListener("click",()=>{le.remove(),R()}):R()}function P(o){var S;o!==C&&(re({restartQR:!1}),C=o,localStorage.setItem("prayer_scan_input_mode",o),o==="camera"?(he(),document.getElementById("scanner-view-gun").classList.add("hidden"),document.getElementById("scanner-view-camera").classList.remove("hidden"),ne()):(ue(),document.getElementById("scanner-view-camera").classList.add("hidden"),document.getElementById("scanner-view-gun").classList.remove("hidden"),ye()),document.getElementById("opt-input-camera").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-input-gun").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,(S=document.getElementById("prayer-face-camera-controls"))==null||S.classList.toggle("hidden",o!=="camera"))}function N(o){if(o===g)return;g=o,localStorage.setItem("prayer_scan_device_mode",o);const S=document.getElementById("dual-monitor-link-area");o==="dual"?S.classList.remove("hidden"):S.classList.add("hidden"),document.getElementById("opt-device-single").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-device-dual").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`}function w(o){if(o===z)return;z=o,localStorage.setItem("prayer_scan_record_status",o);const S=document.getElementById("opt-status-pray"),A=document.getElementById("opt-status-usor");S&&A&&(S.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="pray"?"bg-emerald-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`,A.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${o==="usor"?"bg-purple-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`),W(`เปลี่ยนโหมดบันทึกเป็น: ${o==="pray"?"ละหมาดปกติ":"อูโซร"}`,"info")}function X(){if($)return;const o=document.getElementById("scanner-countdown"),S=document.getElementById("scanner-countdown-panel"),A=document.getElementById("scanner-time-warning-border");if(!o||!S||!A)return;const v=()=>{if(ie)return;const k=Ea(p,O);o.textContent=La(k);const m=k<=Sa;S.classList.toggle("bg-red-50",m),S.classList.toggle("border-red-200",m),S.classList.toggle("text-red-700",m),S.classList.toggle("bg-emerald-50",!m),S.classList.toggle("border-emerald-100",!m),S.classList.toggle("text-emerald-800",!m),o.classList.toggle("text-red-700",m),o.classList.toggle("text-emerald-700",!m),A.classList.toggle("hidden",!m),k<=0&&f()};v(),window._activePrayerScannerState.countdownInterval=setInterval(v,1e3)}async function ne(){if(!ie)try{let o=null,S=0;const A=await wt("camera-reader",v=>{v===o&&Date.now()-S<1800||(o=v,S=Date.now(),T(v))});window._activePrayerScannerState.html5Qrcode=A}catch(o){console.error("Camera open failed:",o),W("ไม่สามารถเปิดใช้งานกล้องได้: "+(o.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function ue(){window._activePrayerScannerState&&window._activePrayerScannerState.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}function ae(){const o=document.getElementById("prayer-face-match-result");if(!o)return;o.classList.remove("hidden");const S=[...Se.values()].filter(v=>v.count>=2&&Date.now()-v.seenAt<8e3);if(!S.length){const v=Te&&Me?"กล้องตรวจพบใบหน้าแล้ว แต่ยังจับคู่แม่แบบไม่ได้ · ตรวจสอบว่าเลือกนักเรียนและลงทะเบียนใบหน้าคนเดียวกัน หรือใช้ QR Code":"หันหน้าเข้ากล้องให้เห็นชัด ระบบจะระบุรหัสเมื่อพบใบหน้าที่ตรง";o.innerHTML=`<p class="text-center text-xs font-semibold text-slate-700">${v}</p>`;return}o.innerHTML=`<p class="mb-1 text-xs font-bold text-slate-800">พบ ${S.length} คน · ตรวจสอบรายชื่อก่อนบันทึก</p><div class="max-h-32 space-y-1 overflow-auto">${S.map(v=>`<label class="flex items-center gap-2 rounded-lg bg-slate-50 px-2 py-1.5 text-xs"><input type="checkbox" data-prayer-face-student="${Fe(v.student.id)}" ${i.has(Number(v.student.id))?"checked":""}><span class="min-w-0 flex-1 truncate"><b>${Fe(v.student.student_code)}</b> · ${Fe(v.student.full_name)}</span><span class="shrink-0 text-[10px] text-slate-500">${Math.round(v.similarity*100)}%</span></label>`).join("")}</div><button type="button" data-prayer-face-confirm class="mt-2 min-h-10 w-full rounded-lg bg-emerald-700 px-3 py-2 text-sm font-bold text-white">ยืนยันบันทึก ${S.filter(v=>i.has(Number(v.student.id))).length} คน</button><p class="mt-1 text-center text-[10px] text-slate-600">กรุณาตรวจสอบว่ารหัสตรงกับนักเรียนที่อยู่หน้ากล้อง</p>`,o.querySelectorAll("[data-prayer-face-student]").forEach(v=>v.addEventListener("change",k=>{const m=Number(k.currentTarget.dataset.prayerFaceStudent);k.currentTarget.checked?i.add(m):i.delete(m),ae()}));const A=o.querySelector("[data-prayer-face-confirm]");A.disabled=!S.some(v=>i.has(Number(v.student.id))),A.addEventListener("click",async v=>{const k=v.currentTarget;k.disabled=!0,k.textContent="กำลังบันทึก…",je=!0;try{for(const m of S.filter(s=>i.has(Number(s.student.id))))await T(m.student.student_code,{inputMethod:"face"}),i.delete(Number(m.student.id)),Se.delete(Number(m.student.id))}finally{je=!1,ae()}})}async function ke(){var A,v,k;if(ie||C!=="camera")return;const o=document.getElementById("prayer-face-start"),S=document.getElementById("prayer-face-stop");o&&(o.disabled=!0,o.textContent="กำลังเตรียมโมเดล…");try{ue(),$e=await ca();const m=document.getElementById("prayer-face-video");m==null||m.classList.remove("hidden"),(A=document.getElementById("camera-reader"))==null||A.classList.add("hidden"),(v=document.getElementById("prayer-qr-overlay"))==null||v.classList.add("hidden"),(k=document.getElementById("scanner-view-camera"))==null||k.classList.replace("aspect-square","aspect-[4/3]"),_e=await ma(m),ye(),window._activePrayerScannerState.faceStop=()=>re({restartQR:!1}),o&&o.classList.add("hidden"),S==null||S.classList.remove("hidden"),fe=setInterval(async()=>{if(!(je||!_e||m.readyState<2)){je=!0;try{const s=await ua($e,m);if(!s.length){Te=!1,Me=!1,et(document.getElementById("prayer-face-overlays"),[],m),Se.clear(),i.clear(),ae();return}const{data:l,error:I}=await Be.rpc("prayer_face_match_candidates",{p_embeddings:s.map(D=>D.embedding),p_prayer_period:"dhuhr"});if(I)throw I;Te=!0,Me=!(l??[]).some(D=>D.matched&&D.student);const B=new Map((l??[]).filter(D=>D.matched&&D.student).map(D=>[Number(D.face_index),D]));et(document.getElementById("prayer-face-overlays"),s.map((D,Y)=>{var te;return{...D,student:(te=B.get(Y))==null?void 0:te.student}}),m);const H=new Set;for(const D of l??[]){if(!D.matched||!D.student)continue;const Y=Number(D.student.id);H.add(Y);const te=Se.get(Y),xe=te?te.count+1:1;xe>=2?(Se.set(Y,{student:D.student,similarity:D.similarity,count:xe,seenAt:Date.now()}),xe===2&&i.add(Y)):Se.set(Y,{student:D.student,similarity:D.similarity,count:xe,seenAt:Date.now()})}for(const[D,Y]of Se)H.has(D)||(Y.count=0),(Date.now()-Y.seenAt>=8e3||Y.count<2)&&(Se.delete(D),i.delete(D));ae()}catch{et(document.getElementById("prayer-face-overlays"),[],m),ae()}finally{je=!1}}},1400),W("เปิดกล้องสแกนใบหน้าแล้ว","success")}catch(m){re({restartQR:!0}),o&&(o.classList.remove("hidden"),o.disabled=!1,o.textContent="ลองเปิดกล้องสแกนใบหน้าอีกครั้ง"),W(m.message||"เปิดกล้องสแกนใบหน้าไม่สำเร็จ","error")}}function re({restartQR:o=!0}={}){var A,v,k,m,s,l;fe&&clearInterval(fe),fe=null,he(),Te=!1,Me=!1,pa(document.getElementById("prayer-face-video"),_e),_e=null,Se.clear(),i.clear(),et(document.getElementById("prayer-face-overlays"),[],null),(A=document.getElementById("camera-reader"))==null||A.classList.remove("hidden"),(v=document.getElementById("prayer-qr-overlay"))==null||v.classList.remove("hidden"),(k=document.getElementById("scanner-view-camera"))==null||k.classList.replace("aspect-[4/3]","aspect-square"),(m=document.getElementById("prayer-face-match-result"))==null||m.classList.add("hidden"),(s=document.getElementById("prayer-face-start"))==null||s.classList.remove("hidden");const S=document.getElementById("prayer-face-start");S&&(S.disabled=!1,S.textContent="สแกนด้วยใบหน้า"),(l=document.getElementById("prayer-face-stop"))==null||l.classList.add("hidden"),o&&C==="camera"&&!ie&&ne()}function ye(){if(ie)return;const o=document.getElementById("scanner-gun-input");if(!o)return;if(o.dataset.prayerGunBound!=="true"){let A="";o.dataset.prayerGunBound="true",o.addEventListener("keydown",v=>{var k;if(ie){v.preventDefault();return}if(v.key==="Enter"){v.preventDefault();const m=(A||o.value).trim();A="",o.value="",m&&T(m);return}if(v.code&&/^(?:Digit|Numpad)[0-9]$/.test(v.code)){v.preventDefault(),A+=v.code.slice(-1);return}((k=v.key)==null?void 0:k.length)===1&&(v.preventDefault(),A+=v.key)})}o.focus();const S=setInterval(()=>{const A=document.activeElement,v=A!==o&&((A==null?void 0:A.matches("select, input, textarea"))||(A==null?void 0:A.isContentEditable));A!==o&&!v&&document.getElementById("scanner-gun-input")&&o.focus()},1e3);window._activePrayerScannerState.focusInterval=S}function he(){window._activePrayerScannerState&&window._activePrayerScannerState.focusInterval&&(clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.focusInterval=null)}function f(){var m,s;if($||ie)return;ie=!0,ue(),he();const o=document.getElementById("scanner-result-popup");o==null||o.classList.add("hidden"),o==null||o.classList.remove("flex");const S=document.getElementById("scanner-expired-modal");S==null||S.classList.remove("hidden"),S==null||S.classList.add("flex");const A=document.getElementById("scanner-manual-code-input"),v=document.getElementById("btn-submit-manual-scan"),k=document.getElementById("scanner-gun-input");(m=document.getElementById("opt-input-camera"))==null||m.setAttribute("disabled","true"),(s=document.getElementById("opt-input-gun"))==null||s.setAttribute("disabled","true"),k&&(k.disabled=!0),A&&(A.disabled=!0),v&&(v.disabled=!0)}async function T(o,S={}){if(console.log("[Scanner] Raw scanned text:",o),!o)return;const A=["manual","face"].includes(S.inputMethod)?S.inputMethod:"qr";if(ie)return;if(!$&&!Je(p,O)){f();return}let v=String(o).trim(),k=!1;if(v.startsWith("SQ:")){const V=v.split(":");if(V.length===3){const[,me,Ee]=V,Ce=parseInt(Ee,10),He=Math.floor(Date.now()/1e3),De=He-Ce,Oe=parseInt(p.studentQrExpirySeconds||"60",10);console.log(`[Scanner] Dynamic QR parsed - Code: ${me}, QR Time: ${Ce}, Now: ${He}, Diff: ${De}s, Allowed Expiry: ${Oe}s`),(isNaN(Ce)||De>Oe||De<-Oe)&&(k=!0),v=me.trim()}else{console.warn("[Scanner] Invalid SQ payload parts count:",V.length),Pe("error"),M(null,o,"รูปแบบ QR Code ไม่ถูกต้อง");return}}const m=x.find(V=>String(V.student_code).trim()===v);if(console.log("[Scanner] Lookup result for code:",v,m?m.full_name:"not found"),k){console.warn("[Scanner] QR Code has expired");const V=parseInt(p.studentQrExpirySeconds||"60",10);Pe("error",m==null?void 0:m.gender),M(m,v,`QR Code นี้หมดอายุแล้ว (เกิน ${V} วินาที)`);return}if(!m){Pe("error"),M(null,v,"ไม่พบข้อมูลนักเรียนรหัสนี้");return}const s=ha(m,L);if(s){Pe("error",m.gender),M(m,v,s);return}const l=Re(new Date),I=Nt(d.main_room),B=Nt(m.main_room),H=!!I&&!!B&&I===B;if(!$&&H&&ka(m.gender,p)){Pe("error",m.gender),M(m,v,"ระบบป้องกันการบันทึกนักเรียนห้องเดียวกับผู้สแกนกำลังเปิดอยู่");return}const D=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(D.some(V=>V.student_id===m.id&&V.check_date===l)){Pe("duplicate",m.gender),M(m,v,"เช็คชื่อซ้ำ! มีชื่อในคิวรอส่งขึ้นเซิร์ฟเวอร์แล้ว");return}if(window._syncedStudentIdsToday.has(m.id)){Pe("duplicate",m.gender),M(m,v,"เช็คชื่อซ้ำ! บันทึกข้อมูลวันนี้ไปแล้ว");return}if(A==="manual"){const V=parseInt(p.prayerManualEntryMonthlyLimit??"2",10),me=Number.isFinite(V)?Math.max(0,V):2;if(me===0){Pe("error",m.gender),M(m,v,"ระบบปิดการบันทึกด้วยการกรอกรหัสอยู่");return}const Ee=D.filter(Ce=>Ce.student_id!==m.id||Ce.input_method!=="manual"||!Ce.check_date?!1:String(Ce.check_date).slice(0,7)===l.slice(0,7)).length;try{if(await ys(m.id,l)+Ee>=me){Pe("error",m.gender),M(m,v,`ใช้สิทธิ์กรอกรหัสครบ ${me} ครั้งในเดือนนี้แล้ว`);return}}catch(Ce){console.warn("Manual prayer count check failed:",Ce),Pe("error",m.gender),M(m,v,"ตรวจสอบจำนวนครั้งกรอกรหัสไม่สำเร็จ กรุณาเช็กว่าได้รัน patch_prayer_scanner_safety.sql แล้ว");return}}if(ie||!$&&!Je(p,O)){f();return}const te=ht(l,p);let xe=z,y="";xe==="usor"&&m.gender==="ชาย"&&(xe="pray",y=" (เปลี่ยนเป็นละหมาดเนื่องจากเป็นนักเรียนชาย)");const R=d.teacher_code?`${d.full_name} (ครู)`:`${d.full_name} (รหัส ${d.student_code||"—"})`,le={student_id:m.id,main_room:m.main_room,check_date:l,status:xe,week_number:te,location:L,full_name:m.full_name,student_code:m.student_code,scanned_by:R,input_method:A,scanner_code:d.teacher_code||d.student_code||null,scanner_name:d.full_name||null,scanner_room:d.main_room||null,scanner_gender:d.gender||null,same_room_flag:H};D.push(le);const be=Number(d==null?void 0:d.id),Le=D.some(V=>Number(V.student_id)===be&&V.check_date===l),Ne=window._syncedStudentIdsToday.has(be);!$&&(d!=null&&d.can_scan_prayer)&&be&&be!==Number(m.id)&&!Le&&!Ne&&(D.push({student_id:be,main_room:d.main_room,check_date:l,status:"pray",week_number:te,location:L,full_name:d.full_name,student_code:d.student_code,scanned_by:null,input_method:"qr",scanner_code:null,scanner_name:null,scanner_room:null,scanner_gender:null,same_room_flag:!1}),window._syncedStudentIdsToday.add(be)),localStorage.setItem("prayer_scan_queue",JSON.stringify(D));let ce=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");ce=ce.filter(V=>V.check_date===l),ce.some(V=>V.student_id===m.id)||(ce.unshift({student_id:m.id,full_name:m.full_name,student_code:m.student_code,main_room:m.main_room,check_date:l,status:xe,input_method:A,same_room_flag:H}),localStorage.setItem("prayer_scan_history_today",JSON.stringify(ce))),window._syncedStudentIdsToday.add(m.id),Pe("success",m.gender),pe(),M(m,v,`บันทึกสำเร็จลงเครื่องแล้ว${A==="manual"?" (กรอกรหัส)":A==="face"?" (สแกนใบหน้า)":""}${y}`,!0,xe),de(),qe()}function M(o,S,A,v=!1,k="pray"){var l;const m=document.getElementById("scanner-feedback-container");if(!m||ie)return;const s=document.getElementById("scanner-result-popup");if(C==="gun"&&o&&s){const I=String(A).includes("เช็คชื่อซ้ำ"),B=v?"bg-emerald-100 text-emerald-800":I?"bg-amber-100 text-amber-900":"bg-rose-100 text-rose-900",H=v?"border-emerald-400":I?"border-amber-300":"border-rose-300",D=v?"text-emerald-700":I?"text-amber-800":"text-rose-700",Y=ce=>String(ce??"").replace(/[&<>"']/g,G=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[G]),te=Y(o.full_name||"นักเรียน"),xe=Y(o.student_code||S||""),y=Y(Ae(o.main_room)),R=o.image_url?`<img src="${Y(o.image_url)}" alt="รูป${te}" class="w-full h-full object-cover object-top" />`:`<div class="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-700 text-7xl font-extrabold">${te.charAt(0)||"น"}</div>`,le=Re(new Date),be=new Set(JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]").map(ce=>ce.student_id)),Le=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]").filter(ce=>ce.check_date===le&&ce.student_id!==o.id).slice(0,10),Ne=Le.length?Le.map((ce,G)=>{const V=x.find(Ue=>Ue.id===ce.student_id),me=Y(ce.full_name||(V==null?void 0:V.full_name)||"นักเรียน"),Ee=Y(ce.student_code||(V==null?void 0:V.student_code)||""),Ce=Y(Ae(ce.main_room||(V==null?void 0:V.main_room))),He=V!=null&&V.image_url?`<img src="${Y(V.image_url)}" alt="" class="h-full w-full object-cover object-top" loading="lazy" />`:`<span class="text-lg font-extrabold text-emerald-700">${me.charAt(0)||"น"}</span>`,De=be.has(ce.student_id),Oe=De?"รอซิงก์":ce.status==="usor"?"อูโซร":"สำเร็จ",Ze=De?"bg-amber-100 text-amber-800":ce.status==="usor"?"bg-purple-100 text-purple-800":"bg-emerald-100 text-emerald-800";return`<div class="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-3 py-2.5 text-left shadow-sm">
              <span class="w-7 flex-shrink-0 text-center font-mono text-xs font-bold text-slate-400">${G+1}</span>
              <div class="h-12 w-10 flex-shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-emerald-50 flex items-center justify-center">${He}</div>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-bold text-slate-800">${me}</p>
                <p class="truncate text-[11px] text-slate-500">${Ee} · ${Ce}</p>
              </div>
              <span class="flex-shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${Ze}">${Oe}</span>
            </div>`}).join(""):'<div class="rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center text-sm text-slate-400">ยังไม่มีรายการสแกนก่อนหน้าในวันนี้</div>';s.innerHTML=`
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
              <p class="inline-flex items-center gap-2 rounded-full px-5 py-3 text-base sm:text-lg font-extrabold ${B}">
                <span class="text-xl">${v?"✓":I?"↻":"!"}</span>${v?"สแกนสำเร็จ":I?"ตรวจพบการสแกนซ้ำ":"สแกนไม่ผ่าน"}
              </p>
              <div class="mx-auto mt-3 ${h==="two"?"h-[min(54vh,560px)] w-[min(38vw,440px)]":"h-[min(52vh,520px)] w-[min(72vw,360px)]"} max-w-full overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">${R}</div>
              <h2 class="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-tight font-extrabold text-slate-900">${te}</h2>
              <p class="mt-2 text-xl sm:text-2xl font-bold text-slate-600">รหัส ${xe} · ห้อง ${y}</p>
              <p class="mt-3 text-lg sm:text-xl font-bold ${D}">${Y(A)}</p>
              <p class="mt-3 text-sm text-gray-400">ผลการสแกนจะแสดงค้างไว้จนกว่าจะสแกนรายการถัดไปหรือหมดเวลาสแกน</p>
            </section>
            <section id="scanner-result-popup-history" class="${h==="two"?"flex":"hidden"} min-h-0 flex-col rounded-2xl bg-slate-50 p-3 sm:p-4 text-left">
              <div class="mb-3 flex items-center justify-between gap-2">
                <h3 class="font-extrabold text-slate-800">รายการสแกนก่อนหน้า</h3>
                <span class="text-xs font-semibold text-slate-500">สูงสุด 10 รายการ · วันนี้</span>
              </div>
              <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">${Ne}</div>
            </section>
          </div>
        </div>`,s.classList.remove("hidden"),s.classList.add("flex"),s.querySelectorAll("[data-result-columns]").forEach(ce=>{ce.addEventListener("click",()=>{h=ce.dataset.resultColumns==="one"?"one":"two",localStorage.setItem("prayer_scan_result_columns",h);const G=s.querySelector("#scanner-result-popup-card"),V=s.querySelector("#scanner-result-popup-grid"),me=s.querySelector("#scanner-result-popup-history");G==null||G.classList.toggle("max-w-6xl",h==="two"),G==null||G.classList.toggle("max-w-xl",h==="one"),V==null||V.classList.toggle("md:grid-cols-2",h==="two"),me==null||me.classList.toggle("hidden",h==="one"),me==null||me.classList.toggle("flex",h==="two"),s.querySelectorAll("[data-result-columns]").forEach(Ee=>{const Ce=Ee.dataset.resultColumns===h;Ee.setAttribute("aria-pressed",String(Ce)),Ee.className=`rounded-lg px-3 py-2 text-xs font-extrabold transition ${Ce?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}`})})}),(l=s.querySelector("#scanner-result-popup-close"))==null||l.addEventListener("click",()=>{s.classList.add("hidden"),s.classList.remove("flex")})}else!o&&s&&(s.classList.add("hidden"),s.classList.remove("flex"),s.innerHTML="");if(window._feedbackTimeout&&clearTimeout(window._feedbackTimeout),v&&o){const I=k==="usor",B=o.image_url?`<img src="${o.image_url}" class="w-16 h-20 object-cover object-top rounded-xl border border-gray-200" />`:`<div class="w-16 h-20 rounded-xl ${I?"bg-purple-50 border-purple-100 text-purple-600":"bg-emerald-50 border-emerald-100 text-emerald-600"} font-bold text-2xl flex items-center justify-center">${o.full_name.charAt(0)}</div>`,H=I?'<span class="inline-block px-2 py-0.5 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-[10px] font-bold">บันทึกอูโซรสำเร็จ</span>':'<span class="inline-block px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold">บันทึกผ่านสำเร็จ</span>';m.innerHTML=`
        <div class="bg-white/95 border ${I?"border-purple-200":"border-emerald-200"} rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          ${B}
          <div class="flex-1 min-w-0">
            ${H}
            <h4 class="font-extrabold text-gray-800 text-sm mt-1 truncate">${o.full_name}</h4>
            <p class="text-xs text-gray-500 truncate">รหัส ${o.student_code} · ห้อง ${Ae(o.main_room)}</p>
            <p class="text-[10px] text-gray-400 mt-1.5 font-mono">${A}</p>
          </div>
          <button id="btn-undo-scan" data-sid="${o.id}" data-name="${o.full_name}" class="px-2.5 py-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition-all text-xs font-bold active:scale-95 flex-shrink-0 flex items-center gap-0.5">
            ✕ ยกเลิก
          </button>
        </div>`,window._lastSuccessFeedbackHTML=m.innerHTML,Q(m)}else{const I=o?o.full_name:"ไม่พบข้อมูล",B=o?`รหัส ${o.student_code} · ห้อง ${Ae(o.main_room)}`:`สแกนพบ: ${S}`;m.innerHTML=`
        <div class="bg-white/95 border border-red-200 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          <div class="w-16 h-20 rounded-xl bg-red-50 border border-red-100 text-red-500 font-bold text-2xl flex items-center justify-center">❌</div>
          <div class="flex-1 min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-[10px] font-bold">เกิดข้อผิดพลาด</span>
            <h4 class="font-bold text-gray-800 text-sm mt-1 truncate">${I}</h4>
            <p class="text-xs text-gray-500 truncate">${B}</p>
            <p class="text-xs font-bold text-red-600 mt-1.5">${A}</p>
          </div>
        </div>`,m.classList.remove("hidden"),window._feedbackTimeout=setTimeout(()=>{window._lastSuccessFeedbackHTML?(m.innerHTML=window._lastSuccessFeedbackHTML,Q(m)):(m.innerHTML="",m.classList.add("hidden"))},3500);return}m.classList.remove("hidden")}function Q(o){const S=o.querySelector("#btn-undo-scan");S&&S.addEventListener("click",()=>{const A=parseInt(S.dataset.sid,10),v=S.dataset.name;ee(A,v)})}async function ee(o,S){const A=Re(new Date);let v=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");v=v.filter(s=>!(s.student_id===o&&s.check_date===A)),localStorage.setItem("prayer_scan_queue",JSON.stringify(v));let k=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");k=k.filter(s=>!(s.student_id===o&&s.check_date===A)),localStorage.setItem("prayer_scan_history_today",JSON.stringify(k)),window._syncedStudentIdsToday.delete(o),window._lastSuccessFeedbackHTML="";const m=document.getElementById("scanner-feedback-container");m&&(m.innerHTML="",m.classList.add("hidden")),de(),W(`กำลังยกเลิกรายการของ ${S}...`,"info");try{const{error:s}=await Be.from("prayer_records").delete().eq("student_id",o).eq("check_date",A).is("teacher_id",null);if(s)throw s;W(`ยกเลิกบันทึกของ ${S} สำเร็จ ✕`,"success")}catch(s){console.warn("Failed to delete from server (offline?):",s),W("ยกเลิกในเครื่องสำเร็จ (จะปรับปรุงบนเซิร์ฟเวอร์เมื่อออนไลน์)","warning")}}function pe(){const o=document.getElementById("scanner-flash");o&&(o.classList.remove("hidden","opacity-0"),o.classList.add("opacity-40"),setTimeout(()=>{o.classList.remove("opacity-40"),o.classList.add("opacity-0"),setTimeout(()=>o.classList.add("hidden"),150)},120))}function de(o=!1){const S=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");let A=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");const v=Re(new Date);A=A.filter(B=>B.check_date===v);const k=document.getElementById("scan-count-badge");k&&(k.textContent=`${A.length} คน`);const m=document.getElementById("sync-indicator"),s=document.getElementById("sync-title"),l=document.getElementById("sync-desc");if(!m||!s||!l)return;o?(m.className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse",s.textContent="กำลังซิงก์ประวัติเวลากิจกรรม...",l.textContent=`กำลังส่งข้อมูล ${S.length} คนขึ้นเซิร์ฟเวอร์`):S.length>0?(m.className="w-2.5 h-2.5 rounded-full bg-amber-500",s.textContent=`ค้างส่ง ${S.length} รายการ (ออฟไลน์)`,l.textContent="ข้อมูลจัดเก็บในระบบออฟไลน์ชั่วคราว รอการเชื่อมต่ออินเทอร์เน็ต"):(m.className="w-2.5 h-2.5 rounded-full bg-emerald-500",s.textContent="ซิงก์ข้อมูลทั้งหมดเรียบร้อยแล้ว",l.textContent="พร้อมบันทึกประวัติละหมาด");const I=document.getElementById("scan-list");I&&(A.length===0?I.innerHTML='<div class="text-center py-6 text-xs text-gray-400">ยังไม่มีประวัติสแกนวันนี้</div>':(I.innerHTML=A.map((B,H)=>{const D=S.some(R=>R.student_id===B.student_id),Y=B.status==="usor",te=B.input_method==="manual"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-slate-50 text-slate-700 text-[10px] font-bold border border-slate-200">กรอกรหัส</span>':B.input_method==="face"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">สแกนใบหน้า</span>':"",xe=B.same_room_flag?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">ห้องเดียวกัน</span>':"",y=D?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100 animate-pulse">ออฟไลน์</span>':Y?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-100">อูโซร 🟣</span>':'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">✓ สำเร็จ</span>';return`
            <div class="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
              <span class="text-gray-400 font-mono">${A.length-H}</span>
              <div class="flex-1 min-w-0">
                <p class="font-bold text-gray-800 truncate">${B.full_name}</p>
                <p class="text-[10px] text-gray-400 truncate">รหัส ${B.student_code} · ห้อง ${Ae(B.main_room)}</p>
              </div>
              ${te}
              ${xe}
              ${y}
              <button class="btn-cancel-scan-row px-2 py-1 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition text-[10px] font-bold"
                data-sid="${B.student_id}" data-name="${B.full_name}">
                ยกเลิก
              </button>
            </div>
          `}).join(""),I.querySelectorAll(".btn-cancel-scan-row").forEach(B=>{B.addEventListener("click",()=>{const H=parseInt(B.dataset.sid,10),D=B.dataset.name||"นักเรียน";ee(H,D)})})))}async function qe(){if(Z)return;const o=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(o.length){Z=!0,de(!0);try{const S=await Ot(o);localStorage.setItem("prayer_scan_queue",JSON.stringify([])),S!=null&&S.skippedCount?W(`ซิงก์สำเร็จ (ข้าม ${S.skippedCount} รายการที่ครูบันทึกไว้แล้ว)`,"warning"):W("ซิงก์บันทึกสแกนละหมาดสำเร็จ","success")}catch(S){console.warn("Sync failed, offline backup kept:",S)}finally{Z=!1,de()}}}const Ie=setInterval(()=>{qe()},8e3);window._activePrayerScannerState.syncInterval=Ie,j()}async function br(e){if(!(e!=null&&e.can_scan_prayer)){ge(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานหน้านี้</p>
      </div>`);return}ge(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);let t={},n=Re(new Date),r=[];const d=a=>{if(!a)return"—";const c=new Date(a);return`${String(c.getHours()).padStart(2,"0")}:${String(c.getMinutes()).padStart(2,"0")}`},p=(a,c)=>{const _=new Date(a+"T00:00:00");return _.setDate(_.getDate()+c),Re(_)};async function x(){try{r=await Os(e.student_code,n)}catch(c){r=[],W("โหลดข้อมูลไม่สำเร็จ: "+we(c),"error")}const a=document.getElementById("sh-search-input");b((a==null?void 0:a.value.trim())??"")}function b(a=""){var g,q;const c=document.getElementById("sh-list"),_=document.getElementById("sh-count");if(!c)return;_&&(_.textContent=`${r.length} คน`);const C=a?r.filter(E=>{var L;return String(((L=E.students)==null?void 0:L.student_code)??"").includes(a)}):r;if(a&&!C.length){c.innerHTML=`
        <div class="py-8 text-center">
          <p class="text-3xl mb-2">🔍</p>
          <p class="text-sm text-gray-500 mb-1">ไม่พบข้อมูลการสแกนของรหัส "<b>${J(a)}</b>" ในวันที่เลือก</p>
          <p class="text-xs text-gray-400 mb-4">ถ้าตรวจสอบแล้วว่านักเรียนคนนี้ละหมาดจริง บันทึกซ้ำได้เลย หรือถ้าไม่มั่นใจให้ส่งแอดมินตรวจสอบ</p>
          <div class="flex flex-col sm:flex-row gap-2 justify-center">
            <button id="sh-resave-btn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">✏️ บันทึกซ้ำ</button>
            <button id="sh-report-btn" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold transition">🚩 ไม่มั่นใจ ส่งแอดมิน</button>
          </div>
        </div>`,(g=document.getElementById("sh-resave-btn"))==null||g.addEventListener("click",()=>K(a)),(q=document.getElementById("sh-report-btn"))==null||q.addEventListener("click",()=>F(a));return}if(!C.length){c.innerHTML='<div class="py-10 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลการสแกนในวันที่เลือก</div>';return}c.innerHTML=C.map(E=>{const L=E.students??{},z=Xe[E.status]??{label:"?",cls:"bg-gray-50 text-gray-400 border-gray-100",title:E.status??"—"};return`
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50/60 mb-1.5">
        <div class="w-9 h-9 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gray-500">
          ${L.image_url?`<img src="${L.image_url}" class="w-full h-full object-cover"/>`:J((L.full_name??"?").charAt(0))}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold text-gray-700 truncate">${J(L.full_name??"—")}</p>
          <p class="text-[11px] text-gray-400">รหัส ${J(L.student_code??"—")} · ${J(L.religion_room??L.main_room??"—")}</p>
        </div>
        <div class="text-right flex-shrink-0">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg border text-xs font-bold ${z.cls}" title="${J(z.title)}">${z.label}</span>
          <p class="text-[10px] text-gray-400 mt-0.5">${d(E.created_at)}</p>
        </div>
      </div>`}).join("")}async function $(){window._activePrayerScannerState={html5Qrcode:null};try{const a=await wt("sh-camera-reader",c=>{var g;let _=String(c).trim();_.startsWith("SQ:")&&(_=_.split(":")[1]??_),O(),(g=document.getElementById("sh-camera-wrap"))==null||g.classList.add("hidden");const C=document.getElementById("sh-search-input");C&&(C.value=_),b(_)});window._activePrayerScannerState.html5Qrcode=a}catch(a){W("ไม่สามารถเปิดกล้องได้: "+(a.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function O(){var a;(a=window._activePrayerScannerState)!=null&&a.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}async function K(a){var q;let c=null;try{c=await gt(a)}catch{}if(!c){W("ไม่พบนักเรียนรหัสนี้ในระบบ","error");return}(q=document.getElementById("sh-resave-modal"))==null||q.remove();const _=document.createElement("div");_.id="sh-resave-modal",_.className="fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4";const C=Object.entries(Xe);_.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5">
        <h4 class="font-bold text-gray-800 mb-1">✏️ บันทึกซ้ำ</h4>
        <p class="text-xs text-gray-500 mb-3">${J(c.full_name)} (รหัส ${J(c.student_code)})<br/>${J(c.religion_room??c.main_room??"—")} · วันที่ ${n}</p>
        <p class="text-xs font-medium text-gray-600 mb-1.5">สถานะ</p>
        <div class="grid grid-cols-2 gap-1.5 mb-4" id="sh-status-grid">
          ${C.map(([E,L],z)=>`
            <button class="sh-status-btn px-3 py-2 rounded-xl border text-xs font-bold transition ${z===0?"border-emerald-400 bg-emerald-50 text-emerald-700":"border-gray-200 text-gray-500"}" data-status="${E}">${L.title}</button>
          `).join("")}
        </div>
        <div class="flex gap-2">
          <button id="sh-resave-cancel" class="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-xs font-semibold">ยกเลิก</button>
          <button id="sh-resave-confirm" class="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(_);let g=C[0][0];_.querySelectorAll(".sh-status-btn").forEach(E=>{E.addEventListener("click",()=>{g=E.dataset.status,_.querySelectorAll(".sh-status-btn").forEach(L=>{L.classList.remove("border-emerald-400","bg-emerald-50","text-emerald-700"),L.classList.add("border-gray-200","text-gray-500")}),E.classList.remove("border-gray-200","text-gray-500"),E.classList.add("border-emerald-400","bg-emerald-50","text-emerald-700")})}),_.querySelector("#sh-resave-cancel").addEventListener("click",()=>_.remove()),_.querySelector("#sh-resave-confirm").addEventListener("click",async()=>{const E=_.querySelector("#sh-resave-confirm");E.disabled=!0,E.textContent="กำลังบันทึก...";try{const L={student_id:c.id,main_room:c.main_room,check_date:n,status:g,week_number:ht(n,t),location:null,scanned_by:`${e.full_name} (รหัส ${e.student_code||"—"})`,input_method:"manual",scanner_code:e.student_code,scanner_name:e.full_name,scanner_room:e.main_room,scanner_gender:e.gender,same_room_flag:!1};await Ot([L]),W("บันทึกสำเร็จ ✅","success"),_.remove(),await x()}catch(L){W("บันทึกไม่สำเร็จ: "+we(L),"error"),E.disabled=!1,E.textContent="บันทึก"}})}async function F(a){let c=null;try{c=await gt(a)}catch{}const C=`[รายงานการสแกนละหมาด] ไม่พบข้อมูลการสแกนของ ${c?`${c.full_name} (รหัส ${c.student_code}) ห้องศาสนา ${c.religion_room??c.main_room??"—"}`:`รหัสนักเรียน ${a} (ไม่พบชื่อในระบบ)`} วันที่ ${n} — ${e.full_name} (รหัส ${e.student_code}) ไม่แน่ใจว่าตนเองสแกนไว้หรือไม่ รบกวนแอดมินช่วยตรวจสอบให้ด้วยครับ`;window._openFeedbackWidget?window._openFeedbackWidget(C):W("ไม่พบระบบ Feedback กรุณาติดต่อแอดมินโดยตรง","error")}async function U(){t=await Qe().catch(()=>({})),ge(`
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
    `),document.getElementById("sh-back").addEventListener("click",()=>window._stuNav("overview")),document.getElementById("sh-date").addEventListener("change",async a=>{n=a.target.value,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-prev-day").addEventListener("click",async()=>{n=p(n,-1),document.getElementById("sh-date").value=n,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-next-day").addEventListener("click",async()=>{n=p(n,1),document.getElementById("sh-date").value=n,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-search-input").addEventListener("input",a=>{b(a.target.value.trim())}),document.getElementById("sh-camera-btn").addEventListener("click",()=>{const a=document.getElementById("sh-camera-wrap");a.classList.toggle("hidden"),a.classList.contains("hidden")?O():$()}),document.getElementById("sh-camera-close").addEventListener("click",()=>{var a;O(),(a=document.getElementById("sh-camera-wrap"))==null||a.classList.add("hidden")}),await x()}U()}export{pr as completeGoogleEmailLink,ur as openEmailLinkPrompt,cr as renderExamRequestForm,qa as renderStudentAllAssignments,os as renderStudentLeaveRequests,ja as renderStudentMyScores,ir as renderStudentOverview,br as renderStudentPrayerScanHistory,xr as renderStudentPrayerScanner,mr as renderStudentProfile,Ta as renderStudentRequests,Ia as renderStudentSubjectDetail,yt as renderStudentSubjects};
