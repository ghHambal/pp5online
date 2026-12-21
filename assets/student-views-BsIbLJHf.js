const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/api-BBfYwJPH.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/prayer-face-enrollment-flow-DiqCZVPS.js","assets/ui-D2xtpMx_.js","assets/prayer-face-DVBpGE1n.js","assets/asr-prayer.js_v_10.22-Dc2wGmqy.js","assets/prayer-face.js_v_10.22-BmSEMyIq.js","assets/scan-methods-_XCMfEFx.js","assets/views-BhfWRJae.js","assets/leave-monitor.js_v_10.18-CasKKJI4.js","assets/leave-time-CrS9gT63.js","assets/teacher-views-3VWK3xzn.js","assets/academic-term-switcher-ZxlugAbI.js","assets/sync-ByqWYfrC.js","assets/print-overlay-BVfxEd6n.js","assets/teacher-views-utils-7AywJzCq.js","assets/teacher-views-classes-BGZRRISW.js","assets/browser-JP79f-a9.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/pp5-doc-HVJNSqyY.js","assets/score-display-EKXBehKd.js","assets/storage-CuUjCgvI.js","assets/ai-prompt-gate-D6R7FVed.js","assets/teacher-views-grades-BStgurOF.js","assets/score-qr-scanner-B13ApNTg.js","assets/student-face-scan-BWOquq1n.js","assets/teacher-views-attendance-C5wosPQQ.js","assets/confetti-loader-BAN5Lv-C.js","assets/workload-scheduler-C9WpzjbH.js","assets/import-z9h8UgPt.js","assets/theme-D09NJWAW.js","assets/anti-pull-refresh-BGrI1pMY.js","assets/feature-hub.js_v_10.22-CFUm90yv.js","assets/sports-portals.js_v_10.22-BrMwtrlO.js","assets/sports-awards-admin-6oCPrlSb.js","assets/feature-hub.js_v_10.22-19BdD4sy.js"])))=>i.map(i=>d[i]);
import{a as Ca,_ as $t,g as Te,A as qa}from"./ui-D2xtpMx_.js";import{b as dt,d9 as Ba,dk as Ot,dl as Ta,dm as Ma,L as ra,dn as Na}from"./api-BBfYwJPH.js";import{i as Et,g as zt,c as Da,b as Aa,d as Pa,f as Lt,r as Ra}from"./score-display-EKXBehKd.js";import{c as na,d as Fa,s as oa,e as Ha,f as kt,h as Oa,i as za,j as Ga,k as Qa,l as Va,m as Wa,n as Ya,b as Rt,o as Ua,p as Ka,q as la,r as Ja,u as da,t as ia,v as Xa,w as Za,x as es,y as Gt,z as Qt,A as ts,B as Vt,C as Wt,D as Nt,E as as,F as ss,G as rs,H as ns,I as os,J as ca,K as ls,L as ds,M as is,N as cs,O as ma,P as ms,Q as ua,R as pa,S as us,T as ps,U as xs}from"./student-api-C7Fv412H.js";import{getMyStudentLeaveRequests as bs,submitStudentLeaveRequest as gs}from"./student-leave-api-B0soX194.js";import{o as fs}from"./student-leave-proof-viewer-CLeWY8s4.js";import{submitStudentPasswordResetRequest as ys}from"./student-password-reset-api-Ath5foA7.js";import{g as hs}from"./theme-D09NJWAW.js";import{i as xa}from"./skill-groups-BY1NTbf4.js";import{_htmlEsc as lt,_dateInputValue as ba,_currentWeek as vs,applyReadingGradesFromConfig as ws,_readingGrade as _s,renderIconTile as ot}from"./teacher-views-utils-7AywJzCq.js";import{getQuizzesForStudentClass as ga,getMyQuizFinalizations as fa,getLatestQuizAttempt as ya,rpcStartAttempt as ha}from"./quiz-api-D0bxCbKl.js";import{f as $s}from"./leave-time-CrS9gT63.js";import{uploadAssignmentFile as Ss}from"./storage-CuUjCgvI.js";import{s as Ue}from"./supabase-BV-W2lsh.js";import{b as ks}from"./browser-JP79f-a9.js";import{g as Es,Q as Ls,R as Is}from"./regrade-menu-window-DuuFB9GJ.js";import{e as js,o as Yt}from"./certificate-engine-Bn4Xdc-e.js";import{o as Cs,c as qs,a as Ut,r as Bs}from"./academic-term-switcher-ZxlugAbI.js";import{P as It,s as Ts,a as Kt,g as Ms,p as Ns,l as Ds,b as As,r as yt,m as Ps,c as Rs,d as va}from"./prayer-face.js_v_10.22-BmSEMyIq.js";import{o as Fs}from"./student-council-qr-scanner.js_v_10.22-DvOhEYli.js";import{a as jt}from"./scan-methods-_XCMfEFx.js";import"./supabase-errors-BniCCodr.js";import"./assignment-annotations-api-Y9qfMpYa.js";import"./print-overlay-BVfxEd6n.js";const Ct=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function wa(e){if(!e)return"";if(e.image_review_error)return'<p class="text-xs text-amber-700 mt-2">เปิดผลตรวจแบบเขียนไม่สำเร็จ กรุณาโหลดหน้าใหม่เพื่อลองอีกครั้ง</p>';const t=e.image_reviews??[];return t.length?`<div class="mt-3 rounded-xl border border-indigo-100 bg-indigo-50 p-3"><p class="text-xs font-bold text-indigo-700 mb-2">✍️ งานที่ครูตรวจแล้ว</p>${t.map(n=>`<div class="mb-3 last:mb-0"><p class="text-xs text-indigo-700 mb-1">${new Date(n.source_submitted_at).getTime()===new Date(e.submitted_at).getTime()&&(e.file_urls??[]).some(i=>i.url===n.source_url)?"ผลตรวจงานรอบปัจจุบัน":"ผลตรวจงานรอบก่อน"} · ${Ct(new Date(n.source_submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}))}</p><a href="${Ct(n.image_url)}" target="_blank" rel="noopener" class="block"><img src="${Ct(n.image_url)}" alt="งานที่ครูเขียนตรวจแล้ว" loading="lazy" class="max-h-64 w-full object-contain rounded-lg bg-white"><span class="block text-xs font-bold text-indigo-700 mt-1">เปิดดูฉบับตรวจ ↗</span></a></div>`).join("")}</div>`:""}const qt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);async function _a(e){var W;(W=document.getElementById("my-certificates-modal"))==null||W.remove();const t=document.body.style.overflow;document.body.style.overflow="hidden";const n=document.createElement("div");n.id="my-certificates-modal",n.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade",n.innerHTML=`
    <div class="h-14 flex items-center gap-3 px-4 border-b border-gray-200 bg-white shadow-sm flex-shrink-0">
      <span class="text-xl">🎖️</span>
      <h2 class="text-sm font-bold text-gray-800 flex-1">เกียรติบัตรของฉัน</h2>
      <button type="button" data-mycert-close class="h-9 w-9 inline-flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-500 text-lg">✕</button>
    </div>
    <div id="my-certificates-body" class="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
      <p class="text-sm text-gray-400 text-center py-16">⏳ กำลังโหลด...</p>
    </div>`;const a=()=>{document.removeEventListener("keydown",i),document.body.style.overflow=t,n.remove()},i=o=>{o.key==="Escape"&&a()};document.addEventListener("keydown",i),document.body.appendChild(n),n.querySelector("[data-mycert-close]").addEventListener("click",a);const m=n.querySelector("#my-certificates-body"),x=[];(await js(e.id).catch(()=>[])).forEach(o=>x.push({key:`central-${o.id}`,emoji:"🏅",title:o.title||"เกียรติบัตร",sub:new Date(o.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),onOpen:()=>Yt({layout:o.layout_snapshot,variables:{name:e.full_name,date:new Date(o.issued_at).toLocaleDateString("th-TH",{dateStyle:"long"}),no:o.certificate_no,...o.variables},docTitle:o.title})}));const $=await na(e.main_room).catch(()=>null),D=$&&Number($.head_student_id)===Number(e.id),Z=$&&Number($.vice_head_student_id)===Number(e.id),F=D?$==null?void 0:$.head_cert_url:Z?$==null?void 0:$.vice_head_cert_url:null;F&&x.push({key:"classroom-leader",emoji:"👑",title:`เกียรติบัตรแต่งตั้ง${D?"หัวหน้าห้อง":"รองหัวหน้าห้อง"}`,sub:"ประจำชั้นปีการศึกษานี้",onOpen:()=>window.open(F,"_blank")});try{const{data:o}=await Ue.from("events").select("id, status").order("academic_year",{ascending:!1}).order("created_at",{ascending:!1}).limit(1).maybeSingle();if(o){const[p,S]=await Promise.all([Ue.rpc("get_my_sports_eligibility",{p_event:o.id}).then(h=>h.error?null:h.data).catch(()=>null),Ue.rpc("get_my_sports_certificates",{p_event:o.id}).then(h=>h.error?[]:h.data??[]).catch(()=>[])]);(Array.isArray(S)?S:[]).forEach(h=>{const B=h.certificate_kind==="outstanding";x.push({key:`sports-${h.certificate_kind||"medal"}-${h.id}`,emoji:B?"🏆":"🏅",title:h.title||`เกียรติบัตร${h.medal_label?` · ${h.medal_label}`:""}`,sub:B?`นักกีฬาดีเด่น · ${h.sport_name||"กีฬาสี"}`:`${h.sport_name||"รายการแข่งขัน"} · สี${h.color||""}`,onOpen:()=>Yt({layout:h.layout,variables:{name:e.full_name,date:new Date(h.awarded_at||Date.now()).toLocaleDateString("th-TH",{dateStyle:"long"}),no:h.certificate_no,...h.variables||{}},docTitle:h.title},Ca)})}),p!=null&&p.eligible&&(p!=null&&p.certificate_url)&&x.push({key:"sports-color",emoji:"🎖️",title:"เกียรติบัตรกีฬาสี",sub:`ทีมสี${e.house_color??""}`,onOpen:()=>window.open(p.certificate_url,"_blank")})}}catch{}x.push({key:"azfutsal",emoji:"⚽",title:"เกียรติบัตรฟุตซอล AZFUTSALCUP",sub:"เปิดดูในระบบฟุตซอล (ถ้ามี)",onOpen:()=>Cs(e.student_code)}),m.innerHTML=x.length?`
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      ${x.map(o=>`
        <div data-key="${qt(o.key)}" class="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm ${o.onOpen?"cursor-pointer hover:shadow-md hover:border-amber-300 active:scale-[0.98] transition":""}">
          <div class="text-3xl mb-2">${o.emoji}</div>
          <p class="text-xs font-bold text-gray-800 leading-snug">${qt(o.title)}</p>
          <p class="text-[10px] text-gray-500 mt-1">${qt(o.sub||"")}</p>
          ${o.onOpen?'<p class="text-[10px] text-indigo-600 mt-2 font-bold">กดเพื่อเปิด / บันทึก PDF</p>':""}
        </div>`).join("")}
    </div>
  `:'<p class="text-sm text-gray-400 text-center py-16">ยังไม่มีเกียรติบัตร</p>',x.forEach(o=>{var p;o.onOpen&&((p=m.querySelector(`[data-key="${CSS.escape(o.key)}"]`))==null||p.addEventListener("click",o.onOpen))})}const Xe=e=>(e??"").replace(/\/\d+/,"").trim(),gt=e=>!e.mySubmission||e.mySubmission.status==="rejected",U=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Ee(e,t){if(t!==void 0&&t!==window._pp5StudentNavigationToken)return;const n=document.getElementById("stu-content")||document.getElementById("main-content");n&&(n.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${e}</div>`)}function O(e,t="info"){const n={success:"bg-emerald-500",error:"bg-red-500",warning:"bg-amber-500",info:"bg-indigo-500"},a=document.createElement("div");a.className=`fixed top-4 left-1/2 -translate-x-1/2 z-[999] px-4 py-2.5 rounded-xl text-white text-sm
                 font-medium shadow-lg ${n[t]??n.info} transition-all`,a.textContent=e,document.body.appendChild(a),setTimeout(()=>a.remove(),2800)}const Hs={present:"ม",absent:"ข",late:"ส",sick:"ป",excused:"ก"},Os={present:"bg-emerald-50 text-emerald-700",absent:"bg-red-50 text-red-600",late:"bg-amber-50 text-amber-700",sick:"bg-blue-50 text-blue-600",excused:"bg-purple-50 text-purple-600"},pt={pending:{label:"รอดำเนินการ",cls:"bg-amber-50 text-amber-700 border-amber-200"},approved:{label:"อนุมัติแล้ว",cls:"bg-emerald-50 text-emerald-700 border-emerald-200"},rejected:{label:"ปฏิเสธ",cls:"bg-red-50 text-red-600 border-red-200"}},St=["อา","จ","อ","พ","พฤ","ศ","ส"],ft={pray:{label:"/",score:2,cls:"bg-emerald-50 text-emerald-700 border-emerald-100",title:"ละหมาด"},absent:{label:"X",score:0,cls:"bg-red-50 text-red-600 border-red-100",title:"ขาดละหมาด"},usor:{label:"U",score:2,cls:"bg-purple-50 text-purple-600 border-purple-100",title:"อูโซร"},followed:{label:"-",score:1,cls:"bg-blue-50 text-blue-600 border-blue-100",title:"ติดตามแล้ว"},avoid:{label:"N",score:-1,cls:"bg-orange-50 text-orange-600 border-orange-100",title:"หลีกเลี่ยง"}},Bt=[{id:"musolla_male",label:"มูซอลลาชาย",detail:"ม.1 - ม.5 ชาย",icon:"🕌",genders:["ชาย"]},{id:"masjid_kuwait",label:"มัสยิดคูเวต",detail:"ม.6, ปวช. ชาย",icon:"🕌",genders:["ชาย"]},{id:"musolla_female_1",label:"มูซอลลาหญิง 1",detail:"โรงอาหาร",icon:"🕌",genders:["หญิง"]},{id:"musolla_female_2",label:"มูซอลลาหญิง 2",detail:"อาคาร 5",icon:"🕌",genders:["หญิง"]}];function zs(e){if(e!=null&&e.teacher_code)return Bt;const t=String((e==null?void 0:e.gender)||"").trim(),n=Bt.filter(a=>a.genders.includes(t));return n.length?n:Bt}function Gs(e){const t=String((e==null?void 0:e.main_room)||"").replace(/\s+/g,"").trim();if(!t)return{grade:null,isVoc:!1};const n=t.match(/^ม\.?([1-6])/);return{grade:n?parseInt(n[1],10):null,isVoc:t.startsWith("ปวช")}}function Qs(e,t){if(String((e==null?void 0:e.gender)||"").trim()!=="ชาย")return"";const{grade:n,isVoc:a}=Gs(e),i=t==="musolla_male",m=t==="masjid_kuwait";return!i&&!m?"":m&&!(n===6||a)?"นักเรียนชาย ม.1 - ม.5 ต้องสแกนที่มูซอลลาชาย ไม่สามารถบันทึกที่มัสยิดคูเวตได้":i&&!(n>=1&&n<=5)?"นักเรียนชาย ม.6 และ ปวช. ต้องสแกนที่มัสยิดคูเวต ไม่สามารถบันทึกที่มูซอลลาชายได้":""}function Jt(e){const n=(/^#[0-9a-f]{6}$/i.test(String(e??""))?e:"#059669").slice(1);return{r:parseInt(n.slice(0,2),16),g:parseInt(n.slice(2,4),16),b:parseInt(n.slice(4,6),16)}}function Vs({r:e,g:t,b:n}){return"#"+[e,t,n].map(a=>Math.max(0,Math.min(255,Math.round(a))).toString(16).padStart(2,"0")).join("")}function ht(e,t,n){const a=Jt(e),i=Jt(t);return Vs({r:a.r+(i.r-a.r)*n,g:a.g+(i.g-a.g)*n,b:a.b+(i.b-a.b)*n})}function ut(e){if(!e)return"—";const t=new Date(e);return`${t.getDate()}/${t.getMonth()+1}/${t.getFullYear()+543}`}function Tt(e){if(!e)return"";const t=new Date(e),n=new Date;t.setHours(0,0,0,0),n.setHours(0,0,0,0);const a=Math.round((t-n)/864e5);return a>1?`อีก ${a} วัน`:a===1?"พรุ่งนี้":a===0?"วันนี้":a===-1?"เมื่อวาน":`ผ่านมาแล้ว ${Math.abs(a)} วัน`}function Ws(e){var i,m,x;const t=((i=e.master_subjects)==null?void 0:i.subject_group)??"",n=e.skill_group??"";return(((x=(m=e.master_subjects)==null?void 0:m.teachers)==null?void 0:x.category)??"")==="ศาสนา"||t==="AGM"||t==="AGMVOC"?{bg:"bg-amber-50",border:"border-amber-200",text:"text-amber-800",tag:"bg-amber-100 text-amber-700",accent:"border-l-amber-400"}:t==="ACDMVOC"||n==="สามัญปวช"?{bg:"bg-purple-50",border:"border-purple-200",text:"text-purple-800",tag:"bg-purple-100 text-purple-700",accent:"border-l-purple-400"}:n==="ภาษา"?{bg:"bg-blue-50",border:"border-blue-200",text:"text-blue-800",tag:"bg-blue-100 text-blue-700",accent:"border-l-blue-400"}:xa(n)?{bg:"bg-emerald-50",border:"border-emerald-200",text:"text-emerald-800",tag:"bg-emerald-100 text-emerald-700",accent:"border-l-emerald-400"}:n==="วิชาการ"?{bg:"bg-orange-50",border:"border-orange-200",text:"text-orange-800",tag:"bg-orange-100 text-orange-700",accent:"border-l-orange-400"}:{bg:"bg-gray-50",border:"border-gray-200",text:"text-gray-800",tag:"bg-gray-100 text-gray-600",accent:"border-l-gray-300"}}function Ys(e,t={}){var $,D,Z;const n=(($=e.master_subjects)==null?void 0:$.subject_group)??"",a=e.skill_group??"",i=((Z=(D=e.master_subjects)==null?void 0:D.teachers)==null?void 0:Z.category)??"",m=i==="ศาสนา"||n==="AGM"||n==="AGMVOC"?t.teacherReligionColor||"#b45309":n==="ACDMVOC"||a==="สามัญปวช"?t.teacherVocColor||"#7c3aed":a==="ภาษา"?t.teacherLanguageColor||"#2563eb":xa(a)?t.teacherLifeColor||"#059669":a==="วิชาการ"?t.teacherAcademicColor||"#ea580c":t.teacherDefaultColor||"#059669",x=i==="ศาสนา"||n==="AGM"||n==="AGMVOC"?n==="AGMVOC"?"กลุ่มวิชาศาสนา ปวช":"กลุ่มวิชาศาสนา":n==="ACDMVOC"||a==="สามัญปวช"?"กลุ่มสามัญ ปวช":a?`กลุ่มทักษะ: ${a}`:"กลุ่มวิชาสามัญ",b=x.replace("กลุ่มทักษะ: ","");return{color:m,label:x,short:b,bg:ht(m,"#ffffff",.9),badgeBg:ht(m,"#ffffff",.86),border:ht(m,"#ffffff",.35),text:ht(m,"#000000",.35)}}function Mt(e=0){const t=new Date,n=t.getDay(),a=new Date(t);a.setDate(t.getDate()-(n===0?6:n-1)),a.setDate(a.getDate()+e*7);const i=new Date(a);i.setDate(a.getDate()-1);const m={};m[0]=i;for(let x=1;x<=7;x++){const b=new Date(a);b.setDate(a.getDate()+x-1),m[x]=b}return m}function vt(e){return`${e.getDate()}/${e.getMonth()+1}/${e.getFullYear()+543}`}const Dt="12:20",Xt="12:50",Us="13:05",Ks=60;function ct(e,t){const a=String(e||t||"").trim().match(/^(\d{1,2}):(\d{2})$/);if(!a)return ct(t,Dt);const i=Math.max(0,Math.min(23,parseInt(a[1],10))),m=Math.max(0,Math.min(59,parseInt(a[2],10)));return i*60+m}function wt(e){const t=(e%1440+1440)%1440;return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function mt(e){return String(e||"").split(/[\s,]+/).map(t=>t.trim()).filter(Boolean)}function Zt(e,t=!1){return e==null||e===""?t:["1","true","yes","on"].includes(String(e).trim().toLowerCase())}function Js(e,t={}){return String(e||"").trim()==="หญิง"?Zt(t.prayerSameRoomGuardFemaleEnabled,!1):Zt(t.prayerSameRoomGuardMaleEnabled,!0)}function ea(e){return String(e||"").replace(/\s+/g,"").trim()}function $a(e,t={}){return e!=null&&e.student_code?mt(t.prayerExtendedScannerStudents).includes(String(e.student_code).trim()):!1}function Sa(e,t={}){if(!(e!=null&&e.student_code)||!e.can_scan_prayer)return!1;const n=String(e.student_code).trim(),a=mt(t.prayerScannerSun),i=mt(t.prayerScannerMon),m=mt(t.prayerScannerTue),x=mt(t.prayerScannerWed),b=mt(t.prayerScannerThu);if(!(a.includes(n)||i.includes(n)||m.includes(n)||x.includes(n)||b.includes(n)))return!0;const D=new Date().getDay();return!!(D===0&&a.includes(n)||D===1&&i.includes(n)||D===2&&m.includes(n)||D===3&&x.includes(n)||D===4&&b.includes(n))}function Ft(e={},t=!1){const a=["Sun","Mon","Tue","Wed","Thu"][new Date().getDay()],i=a?e[`prayerScan${a}StartTime`]:null,m=a?e[`prayerScan${a}EndTime`]:null;if(i&&m){const Z=ct(i,Dt),F=ct(m,Xt);return{start:Z,end:F,startLabel:wt(Z),endLabel:wt(F)}}const x=ct(e.prayerScanStartTime,Dt),b=ct(e.prayerScanEndTime,Xt),$=ct(e.prayerScanExtendedEndTime,Us),D=t?$:b;return{start:x,end:D,startLabel:wt(x),endLabel:wt(D)}}function bt(e={},t=!1){const n=new Date,a=n.getHours(),i=n.getMinutes(),m=a*60+i,{start:x,end:b}=Ft(e,t);return b<x?m>=x||m<=b:m>=x&&m<=b}function Xs(e={},t=!1){const n=new Date,a=n.getHours()*3600+n.getMinutes()*60+n.getSeconds(),{start:i,end:m}=Ft(e,t),x=i*60;let b=m*60,$=a;return m<i&&$<x&&($+=86400),m<i&&(b+=86400),Math.max(0,b-$)}function Zs(e){const t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function rt(e){var x,b;let t=e.getFullYear();const n=((x=window._pp5SystemCfg)==null?void 0:x.academicYear)||((b=window._pp5SystemCfg)==null?void 0:b.academic_year)||2569,a=parseInt(n)-543;(t>2030||t<2024)&&(t=a);const i=String(e.getMonth()+1).padStart(2,"0"),m=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${m}`}function ka(e,t=[]){const n=t.map(x=>x.check_date).filter(Boolean).sort()[0],a=e||n||new Date().toISOString().slice(0,10),i=new Date(a);i.setHours(0,0,0,0);const m=i.getDay();return m&&i.setDate(i.getDate()-m),Array.from({length:20},(x,b)=>{const $=Array.from({length:5},(D,Z)=>{const F=new Date(i);return F.setDate(i.getDate()+b*7+Z),{date:F,ds:rt(F),day:St[Z]}});return{n:b+1,days:$}})}function ta(e,t){const n=Object.fromEntries((t??[]).map(a=>[a.column_id,a.score]));return(e??[]).map(a=>({...a,score:n[a.id]??null}))}async function Dr(e,t){var re,me,ye,Ie,oe,_e;Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`,t);const[n,a,i,m,x,b,$,D,Z,F]=await Promise.all([kt(e.id).catch(()=>[]),Rt(e.id).catch(()=>[]),ca(e.id).catch(()=>({linked:[],unlinked:[]})),ls(e.id).catch(()=>[]),ds(e.id).catch(c=>(console.error("[student GPA] โหลดเกรดเฉลี่ยไม่สำเร็จ",c),{samai:[],sasana:[],error:Te(c)})),dt().catch(()=>({})),na(e.main_room).catch(()=>null),ia(e.id).catch(()=>[]),(re=window._pp5StudentAcademicTerms)!=null&&re.length?Promise.resolve(window._pp5StudentAcademicTerms):ra().catch(()=>[]),Ue.rpc("asr_prayer_my_access").then(({data:c,error:C})=>C?null:c).catch(()=>null)]);window._pp5AsrPrayerAccess=F;const W=qs(Z,b),o=Ut({academic_year:Number(b.academicYear??b.academic_year??2568),semester:Number(b.semester??1)});let p=o;try{const c=localStorage.getItem(`pp5_student_score_term_${e==null?void 0:e.id}`);W.some(C=>Ut(C)===c)&&(p=c)}catch{}const S=D.filter(gt).sort((c,C)=>(c.due_at?new Date(c.due_at).getTime():1/0)-(C.due_at?new Date(C.due_at).getTime():1/0)),q=a.filter(c=>c.status==="pending"),h=a.slice(0,3),B=$a(e,b),j=await Promise.all(n.map(c=>ga(c.id,e.id).catch(()=>[]))),I=n.flatMap((c,C)=>(j[C]??[]).map(M=>({...M,_class:c}))),G=await fa(I.map(c=>c.id),e.id).catch(()=>new Set),ie=I.filter(c=>{const C=c.attempts.some(he=>he.status==="in_progress"),M=c.status==="closed"&&c.makeupAccess&&Date.now()>=new Date(c.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(c.makeupAccess.closes_at).getTime();if(c.status!=="started"&&!(c.status==="closed"&&(M||C))||G.has(c.id))return!1;const H=c.attempts.filter(he=>he.status==="submitted"||he.status==="terminated_violation").length;return!(c.attempts.length&&c.attempts[c.attempts.length-1].status==="terminated_violation")&&H<c.max_attempts}),pe=$&&Number($.head_student_id)===Number(e.id),qe=$&&Number($.vice_head_student_id)===Number(e.id),Se=(b.council_test_student_codes||"").split(/[\s,]+/).map(c=>c.trim()).filter(Boolean),Me=b.council_visible_to_all!=="false"||Se.includes(e.student_code);let Ne=!1;try{const{data:c,error:C}=await Ue.rpc("get_terangganu_access");C||(Ne=(c==null?void 0:c.visible)===!0&&(c==null?void 0:c.student_allowed)===!0)}catch{Ne=!1}let Ge=0,Qe={};try{const[c,C]=await Promise.all([Es(),Promise.resolve(Ue.from("regrade_subjects").select("id",{count:"exact",head:!0}).eq("student_id",e.id).eq("status","กำลังดำเนินการปรับแก้")).catch(()=>({count:0}))]);Qe=c||{},Ge=Number(C==null?void 0:C.count)||0}catch{Ge=0}const Pe=Ls(Qe,"student",{badge:Ge});let Ae=!0;try{const{data:c}=await Ue.from("settings").select("value").eq("key","sports_visibility").maybeSingle();c!=null&&c.value&&(Ae=c.value.enabled!==!1&&c.value.student_menu!==!1)}catch{Ae=!0}let Fe=!1;try{const{data:c}=await Ue.from("azfutsal_players").select("id").eq("student_id",e.id).maybeSingle();Fe=!!c}catch{Fe=!1}let d=!1;try{const{data:c}=await Ue.from("attendance_delegates").select("id, classes!inner(attendance_delegate_enabled)").eq("student_id",e.id).eq("classes.attendance_delegate_enabled",!0).limit(1);d=!!(c!=null&&c.length)}catch{d=!1}const s=`<section class="mb-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-4 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="min-w-0">
        <h2 class="text-sm font-bold text-indigo-900">🗓️ ภาคเรียนที่กำลังดู</h2>
        <p class="mt-1 text-xs text-indigo-700">ข้อมูลการเรียน งาน และกิจกรรมในหน้าภาพรวมเป็นภาคเรียนปัจจุบัน หากเลือกย้อนหลัง ระบบจะเปิดหน้าคะแนนของเทอมนั้น</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
        <span>เลือกภาคเรียน</span>
        <select id="student-overview-term-switcher" aria-label="เลือกภาคเรียนจากหน้าภาพรวม"
          class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-200">
          ${Bs(W,p,o)}
        </select>
      </label>
    </div>
  </section>`;Ee(`
    ${s}
    <!-- Profile card -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 sm:p-6 mb-4 flex items-center gap-4 sm:gap-6">
      <div class="w-14 h-20 rounded-t-2xl rounded-b-lg overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-2xl font-bold shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover object-top"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <p class="font-bold text-gray-800 text-base truncate">${e.full_name}</p>
          ${pe?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
              👑 หัวหน้าห้อง
            </span>
          `:""}
          ${qe?`
            <span class="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
              🥈 รองหัวหน้าห้อง
            </span>
          `:""}
        </div>
        <p class="text-xs text-gray-400 mt-0.5 truncate">รหัส ${e.student_code} · ${Xe(e.main_room??"—")}</p>
      </div>
    </div>

    ${Pe?`<div class="mb-4">${Pe}</div>`:""}

    <!-- ระบบอื่น ๆ — กริดไอคอนแอปเลื่อนแนวนอนได้ถ้ามีมากกว่าที่จอแสดงพอดี (sportsVisible/councilVisible/
         terangganuVisible/can_scan_prayer ล้วนเปิด-ปิดแยกอิสระ รวมกันอาจเกิน 4 ช่องได้)
         — เกียรติบัตรแสดงเสมอ ส่วนที่เหลือ conditional เหมือนเดิมทุกประการ แค่เปลี่ยนรูปแบบจากแบนเนอร์
         เต็มแถว/แถบเมนูล่างถาวร (กีฬาสี) มาเป็นไอคอน -->
    <div class="mb-4">
      <p class="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2 px-0.5">ระบบอื่น ๆ</p>
      ${[Ae,Fe,Me,Ne,e.can_scan_prayer,d,F==null?void 0:F.can_manage,F==null?void 0:F.can_view_all,((F==null?void 0:F.assignments)??[]).length>0].filter(Boolean).length+1>5?'<p class="text-[10px] text-gray-400 mb-1.5 px-0.5">👉 เลื่อนซ้าย-ขวาเพื่อดูระบบทั้งหมด</p>':""}
      <div class="flex gap-3 overflow-x-auto pb-1">
        ${ot({id:"btn-stu-my-certificates",emoji:"🎖️",label:"เกียรติบัตร<br>ของฉัน",from:"#FCE7A8",to:"#E3B657"},b.iconTileStyle)}
        ${Ae?ot({emoji:"🏆",label:"กีฬาสี",from:"#FDD9B5",to:"#E8865C",onclick:"window._stuNav('sports')"},b.iconTileStyle):""}
        ${Fe?ot({emoji:"⚽",label:"ฟุตซอล",from:"#C6E6FA",to:"#4F9BD6",onclick:"window._stuNav('futsal')"},b.iconTileStyle):""}
        ${Me?ot({emoji:"🏛️",label:"สภา<br>นักเรียน",from:"#E2D3F5",to:"#9663D1",onclick:"window.location.href='council.html'"},b.iconTileStyle):""}
        ${Ne?ot({emoji:"⚜️",label:"ค่าย<br>TERANGGANU",from:"#B7ECDB",to:"#3F9C7E",onclick:"window.location.href='terangganu.html'"},b.iconTileStyle):""}
        ${e.can_scan_prayer?ot({emoji:"🗂️",label:"ประวัติ<br>การสแกน",from:"#B7ECDB",to:"#5FBFA3",onclick:"window._stuNav('prayer_scan_history')"},b.iconTileStyle):""}
        ${F!=null&&F.can_manage||F!=null&&F.can_view_all||((F==null?void 0:F.assignments)??[]).length>0?ot({emoji:"🕌",label:"ละหมาด<br>อัซรี",from:"#CDEEDB",to:"#48A77E",onclick:"window._stuNav('asr_prayer')"},b.iconTileStyle):""}
        ${d?ot({id:"student-attendance-delegate-tile",emoji:"✅",label:"เช็คชื่อ<br>แทนครู",from:"#CDEBD6",to:"#4CA778",onclick:"window._stuNav('attendance_delegate')"},b.iconTileStyle):""}
      </div>
    </div>

    <!-- Scanner Access Banner — เร่งด่วน/ตามช่วงเวลาจริง จึงยังคงเป็นแบนเนอร์เด่นเหมือนเดิม ไม่ยุบเป็นไอคอน -->
    ${Sa(e,b)&&bt(b,B)?`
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
    ${ie.map(c=>{var M,H;const C=c.attempts.some(ne=>ne.status==="in_progress");return`
      <div class="relative overflow-hidden rounded-2xl border shadow-md p-4 sm:p-5 mb-4 text-white flex items-center justify-between gap-4"
        style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-color:rgba(99,102,241,.3)">
        <div class="absolute -right-6 -bottom-6 text-7xl opacity-10 select-none">📝</div>
        <div class="min-w-0 z-10">
          <h4 class="font-bold text-sm sm:text-base">📝 ${C?"กำลังทำแบบทดสอบอยู่":"มีแบบทดสอบเปิดสอบอยู่ตอนนี้"}</h4>
          <p class="text-xs text-indigo-100 mt-1 truncate">${U(c.title)} · ${U(((H=(M=c._class)==null?void 0:M.master_subjects)==null?void 0:H.subject_name)??"")}</p>
        </div>
        <button onclick="window._stuStartQuiz('${c.id}')" class="relative z-10 px-4 py-2 bg-white text-indigo-700 font-bold text-xs sm:text-sm rounded-xl hover:bg-indigo-50 active:scale-95 transition-all shadow flex-shrink-0">
          ${C?"ทำต่อ →":"เข้าสอบ →"}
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
      ${(()=>{const c=`stu_ann_seen_${e.id}`,C=new Set(JSON.parse(localStorage.getItem(c)??"[]")),M=m.filter(H=>!C.has(H.id)).length;return`<button id="btn-stu-anns"
          class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150"
          style="background:linear-gradient(135deg,#d97706,#b45309)">
          <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
          <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
          <p class="text-xl mb-2 relative">📢</p>
          <p class="font-bold text-sm text-white relative">ประกาศของฉัน</p>
          <p class="text-[10px] text-amber-200 mt-0.5 relative">${m.length} รายการ</p>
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
    ${(()=>{const c=S.length>0,C=S[0],M=C!=null&&C.due_at?new Date(C.due_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):null;return`<button onclick="window._stuNav('assignments')"
        class="relative overflow-hidden rounded-2xl p-4 text-left shadow-lg hover:shadow-xl active:scale-95 transition-all duration-150 w-full mb-4 flex items-center gap-3"
        style="background:linear-gradient(135deg,${c?"#dc2626,#b91c1c":"#059669,#047857"})">
        <div class="absolute inset-0 bg-white opacity-[0.07] rounded-2xl"></div>
        <div class="absolute top-0 left-0 right-0 h-px bg-white opacity-30 rounded-t-2xl"></div>
        <p class="text-2xl relative flex-shrink-0">📝</p>
        <div class="relative min-w-0 flex-1">
          <p class="font-bold text-sm text-white">ภาระงานของฉัน</p>
          <p class="text-[11px] ${c?"text-red-200":"text-emerald-200"} mt-0.5 truncate">${c?`ค้างอยู่ ${S.length} ชิ้น · ใกล้สุด: ${U(C.title)}${M?` (${M})`:""}`:"ไม่มีงานค้าง 🎉"}</p>
        </div>
        <p class="relative text-white text-lg flex-shrink-0">→</p>
      </button>`})()}

    <!-- รูทีนของวัน -->
    ${(()=>{const C=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"][new Date().getDay()],M=new Date,H=M.getHours()*3600+M.getMinutes()*60+M.getSeconds(),ne=ue=>{if(!ue)return null;const[je,de]=ue.split(":").map(Number);return je*3600+de*60},he=i.linked.map(({cls:ue,sched:je,period:de})=>{var P,V;const Oe=ue==null?void 0:ue.master_subjects,ze=ne(de==null?void 0:de.start_time),ke=ne(de==null?void 0:de.end_time),z=ze!=null&&ke!=null&&H>=ze&&H<ke,le=ke!=null&&H>=ke,r=z?"🟢":le?"✅":"⬜",u=de?`${(P=de.start_time)==null?void 0:P.slice(0,5)}–${(V=de.end_time)==null?void 0:V.slice(0,5)}`:`คาบ ${je.period_no}`;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">${r}</span>
          <div class="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 text-xs font-bold text-emerald-700">${je.period_no}</div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${(Oe==null?void 0:Oe.subject_name)??je.subject_name??"—"}</p>
            <p class="text-[11px] text-gray-400">${u} · ${(ue==null?void 0:ue.class_name)??""}</p>
          </div>
          ${z?'<span id="stu-period-countdown" class="text-xs font-bold text-emerald-600 tabular-nums flex-shrink-0">—</span>':""}
        </div>`}).join(""),fe=m.filter(ue=>ue.ann_type==="deadline"&&ue.deadline_at&&new Date(ue.deadline_at)>M).sort((ue,je)=>new Date(ue.deadline_at)-new Date(je.deadline_at)).slice(0,5),He=ue=>{const je=new Date(ue)-M,de=Math.floor(je/6e4);if(de<60)return`<span class="text-red-600 font-bold text-[10px]">🔴 อีก ${de} น.</span>`;const Oe=Math.floor(de/60);return Oe<24?`<span class="text-orange-500 font-semibold text-[10px]">🟠 อีก ${Oe} ชม. ${de%60} น.</span>`:`<span class="text-amber-600 text-[10px]">📅 อีก ${Math.floor(Oe/24)} วัน</span>`},De=fe.map(ue=>{var de,Oe;const je=(de=ue.cls)==null?void 0:de.master_subjects;return`<div class="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
          <span class="text-base flex-shrink-0">⏰</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${ue.title??""}</p>
            <p class="text-[10px] text-gray-400 truncate">${(je==null?void 0:je.subject_name)??""} · ${((Oe=ue.cls)==null?void 0:Oe.class_name)??""}</p>
          </div>
          <div class="flex-shrink-0">${He(ue.deadline_at)}</div>
        </div>`}).join("");return`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md mb-4 overflow-hidden">
        <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0 flex-wrap">
            <span class="text-sm font-bold text-gray-700 whitespace-nowrap">📅 ${C}</span>
            <span class="text-xs font-medium text-gray-500 whitespace-nowrap bg-gray-100 px-2 py-0.5 rounded-full">${M.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"})}</span>
            <span id="stu-live-clock"
              class="text-sm font-mono font-bold tabular-nums whitespace-nowrap px-2 py-0.5 rounded-lg"
              style="background:var(--theme-primary-soft,#d1fae5);color:var(--theme-primary,#059669)"></span>
          </div>
          <button id="btn-stu-timetable" class="text-[10px] text-teal-600 font-semibold hover:text-teal-800 transition flex items-center gap-0.5 flex-shrink-0">📋 ตารางเรียน →</button>
        </div>
        ${he?`
        <div class="px-3 py-1.5 bg-emerald-50 border-b border-emerald-100">
          <p class="text-[10px] font-semibold text-emerald-600 uppercase tracking-wide">🕐 คาบเรียน</p>
        </div>
        <div class="px-4">${he}</div>`:'<div class="px-4"><p class="text-xs text-gray-400 text-center py-4">ไม่มีคาบเรียนวันนี้</p></div>'}
        ${De?`
        <div class="px-3 py-1.5 bg-amber-50 border-t border-amber-100 border-b border-amber-100">
          <p class="text-[10px] font-semibold text-amber-600 uppercase tracking-wide">⏰ กำหนดการ</p>
        </div>
        <div class="px-4">${De}</div>`:""}
      </div>`})()}


    <!-- Recent requests -->
    ${h.length>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📋 คำร้องล่าสุด</h3>
        <button onclick="window._stuNav('requests')" class="text-xs text-emerald-600 font-medium">ดูทั้งหมด →</button>
      </div>
      <div class="divide-y divide-gray-50">
        ${h.map(c=>{var H;const C=pt[c.status]??pt.pending,M=c.classes;return`<div class="px-4 py-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <p class="text-xs font-semibold text-gray-800 truncate">${((H=M==null?void 0:M.master_subjects)==null?void 0:H.subject_name)??"—"}</p>
                <p class="text-[11px] text-gray-400 mt-0.5">${c.request_type} · ${ut(c.requested_date)}</p>
              </div>
              <span class="flex-shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full border ${C.cls}">${C.label}</span>
            </div>
          </div>`}).join("")}
      </div>
    </div>`:`
    <div class="text-center py-8 text-gray-300">
      <p class="text-3xl mb-2">📭</p>
      <p class="text-sm">ยังไม่มีคำร้อง</p>
    </div>`}
  `,t),Is();const w=document.getElementById("stu-live-clock");if(w){const c=()=>{const M=new Date;w.textContent=`${String(M.getHours()).padStart(2,"0")}:${String(M.getMinutes()).padStart(2,"0")}:${String(M.getSeconds()).padStart(2,"0")}`};c();const C=setInterval(()=>{if(!document.getElementById("stu-live-clock")){clearInterval(C);return}c()},1e3)}const _=(c,C)=>{const M=document.createElement("div");return M.className="stu-fullpop fixed inset-0 z-[400] bg-white flex flex-col",M.innerHTML=`
    <div class="flex items-center gap-3 px-4 py-4 border-b border-gray-100 flex-shrink-0">
      <button id="stu-popup-back" class="text-emerald-600 font-medium text-sm">← กลับ</button>
      <h3 class="font-bold text-gray-800 flex-1">${c}</h3>
    </div>
    <div class="flex-1 overflow-y-auto px-4 py-4">${C}</div>`,document.body.appendChild(M),M.querySelector("#stu-popup-back").addEventListener("click",()=>M.remove()),M},R=i.linked.find(({period:c})=>{if(!(c!=null&&c.start_time)||!(c!=null&&c.end_time))return!1;const C=new Date,M=C.getHours()*3600+C.getMinutes()*60+C.getSeconds(),[H,ne]=c.start_time.split(":").map(Number),[he,fe]=c.end_time.split(":").map(Number);return M>=H*3600+ne*60&&M<he*3600+fe*60});if(R){const c=(()=>{const[M,H]=R.period.end_time.split(":").map(Number);return M*3600+H*60})(),C=setInterval(()=>{const M=document.getElementById("stu-period-countdown");if(!M){clearInterval(C);return}const H=new Date().getHours()*3600+new Date().getMinutes()*60+new Date().getSeconds(),ne=Math.max(0,c-H);if(ne===0){M.textContent="หมดคาบ",clearInterval(C);return}const he=Math.floor(ne/3600),fe=Math.floor(ne%3600/60),He=ne%60;M.textContent=`${String(he).padStart(2,"0")}:${String(fe).padStart(2,"0")}:${String(He).padStart(2,"0")}`},1e3)}const f={general:{icon:"📢",label:"ประกาศ",bg:"bg-gray-50",border:"border-gray-200"},deadline:{icon:"⏰",label:"กำหนดส่งงาน/สอบ",bg:"bg-red-50",border:"border-red-200"},learning_doc:{icon:"📄",label:"เอกสารประกอบการเรียน",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{icon:"📝",label:"แบบฝึกเพิ่มเติม",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{icon:"📋",label:"แนวข้อสอบ",bg:"bg-amber-50",border:"border-amber-200"}},T=c=>{if(!c)return"";const C=new Date(c),H=Math.floor((C-new Date)/6e4),ne=C.toLocaleDateString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});if(H<0)return`<span class="text-red-500 text-xs font-bold">⛔ หมดเวลา · ${ne}</span>`;if(H<60)return`<span class="text-red-600 text-xs font-bold">🔴 อีก ${H} น. · ${ne}</span>`;const he=Math.floor(H/60);return he<24?`<span class="text-orange-500 text-xs font-semibold">🟠 อีก ${he} ชม. ${H%60} น. · ${ne}</span>`:`<span class="text-amber-600 text-xs">📅 อีก ${Math.floor(he/24)} วัน · ${ne}</span>`};(me=document.getElementById("btn-stu-my-certificates"))==null||me.addEventListener("click",()=>_a(e)),(ye=document.getElementById("btn-stu-anns"))==null||ye.addEventListener("click",()=>{const c=`stu_ann_seen_${e.id}`,C=new Set(JSON.parse(localStorage.getItem(c)??"[]"));m.forEach(ne=>C.add(ne.id)),localStorage.setItem(c,JSON.stringify([...C]));const M=document.querySelector("#btn-stu-anns span.absolute");M&&M.remove();const H=m.length?`<div class="space-y-3">${m.map(ne=>{var He,De,ue;const he=f[ne.ann_type]??f.general,fe=(He=ne.cls)==null?void 0:He.master_subjects;return`<div class="rounded-2xl border ${he.border} ${he.bg} p-4">
        <div class="flex items-center gap-2 mb-1 flex-wrap">
          ${ne.priority>0?'<span class="text-[10px] font-bold text-amber-600">📌</span>':""}
          <span class="text-[10px] text-gray-500">${he.icon} ${he.label}</span>
          <span class="text-[10px] text-gray-400 ml-auto">${(fe==null?void 0:fe.subject_name)??""} · ${((De=ne.cls)==null?void 0:De.class_name)??""}</span>
        </div>
        <p class="text-sm font-semibold text-gray-800">${ne.title??""}</p>
        ${ne.body?`<p class="text-xs text-gray-500 mt-1">${ne.body}</p>`:""}
        ${ne.ann_type==="deadline"&&ne.deadline_at?`<div class="mt-2">${T(ne.deadline_at)}</div>`:""}
        ${ne.file_url?`<a href="${ne.file_url}" target="_blank" class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">📎 เปิดไฟล์ →</a>`:""}
        ${(ue=ne.attachment_urls)!=null&&ue.length?`<div class="flex flex-wrap gap-1.5 mt-2">${ne.attachment_urls.map(je=>`<a href="${U(je.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100">📎 ${U(je.name)}</a>`).join("")}</div>`:""}
      </div>`}).join("")}</div>`:'<p class="text-center text-gray-400 py-16 text-sm">ยังไม่มีประกาศ</p>';_("📢 ประกาศของฉัน",H)}),(Ie=document.getElementById("btn-stu-gpa"))==null||Ie.addEventListener("click",()=>{const c=z=>{const le=z.filter(P=>P.grade!=null);if(!le.length)return null;const r=le.reduce((P,V)=>P+(V.credit||1),0),u=le.reduce((P,V)=>P+V.grade*(V.credit||1),0);return r>0?(u/r).toFixed(2):null},C=z=>z==null?"text-gray-400":z>=3.5?"text-emerald-600":z>=3?"text-blue-500":z>=2?"text-amber-600":"text-red-500",M=z=>z>=3.5?"ดีเยี่ยม":z>=3?"ดี":z>=2?"พอใช้":z>=1?"ผ่าน":"ไม่ผ่าน",H=z=>z.loadError?'<span class="text-[10px] font-semibold text-red-500 whitespace-nowrap">⚠️ โหลดข้อมูลไม่ครบ</span>':z.grade==null&&z.totalCols>0?`<span class="text-[10px] font-semibold text-amber-500 whitespace-nowrap" title="ครูให้คะแนนแล้ว ${z.scoredCount}/${z.totalCols} ช่อง — วิชานี้ยังไม่ถูกนับเข้าเกรดเฉลี่ยจนกว่าจะครบ">⏳ ${z.scoredCount}/${z.totalCols} · ยังไม่นับเข้า GPA</span>`:null,ne=(z,le,r)=>{const P=z.filter(X=>X.grade!=null).reduce((X,se)=>X+(se.credit||1),0),V=parseFloat(le);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${r}" class="text-5xl font-extrabold ${le?C(V):"text-gray-300"} hover:opacity-70 transition">${le??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${le?C(V):"text-gray-400"}">${le?M(V):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${z.length?`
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
            ${z.map((X,se)=>`
            <tr class="border-b border-gray-50 hover:bg-gray-50 transition">
              <td class="px-4 py-2.5 text-gray-400">${se+1}</td>
              <td class="px-2 py-2.5 min-w-0">
                <p class="text-gray-400 font-mono text-[10px]">${X.subjectCode??""}</p>
                <p class="font-semibold text-gray-800 leading-tight">${X.subjectName}</p>
              </td>
              <td class="px-2 py-2.5 text-center text-gray-600">${X.credit}</td>
              <td class="px-2 py-2.5 text-center font-medium text-gray-700">${X.score!=null?X.score:H(X)??"—"}</td>
              <td class="px-2 py-2.5 text-center font-bold ${C(X.grade)}">${X.grade!=null?X.grade.toFixed(1):H(X)?"":"—"}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">${X.hasRetake?"✓":""}</td>
              <td class="px-2 py-2.5 text-center">
                <button class="gpa-pp5-btn px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[10px] font-bold hover:bg-emerald-600 transition"
                  data-class-id="${X.classId}">→</button>
              </td>
            </tr>`).join("")}
            <!-- แถวรวม -->
            <tr class="border-t border-gray-200 bg-gray-50 font-semibold">
              <td colspan="2" class="px-4 py-2 text-xs text-gray-600 text-right">รวม</td>
              <td class="px-2 py-2 text-center text-gray-700">${P}</td>
              <td class="px-2 py-2 text-center text-gray-400">—</td>
              <td colspan="3"></td>
            </tr>
            <!-- แถว GPA -->
            <tr class="border-t-2 border-gray-300 bg-purple-50">
              <td colspan="2" class="px-4 py-2.5 text-xs font-bold text-gray-700 text-right">ผลการเรียนเฉลี่ยรายภาคเรียน</td>
              <td class="px-2 py-2.5 text-center text-xs text-gray-600">${P}</td>
              <td class="px-2 py-2.5 text-center text-gray-400">—</td>
              <td class="px-2 py-2.5 text-center text-sm font-extrabold ${C(le?V:null)}">${le??"—"}</td>
              <td colspan="2"></td>
            </tr>
          </tbody>
        </table>
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},he=(z,le,r)=>{const u=parseFloat(le);return`
      <div class="flex items-end justify-end gap-3 mb-4">
        <button id="gpa-val-btn-${r}" class="text-5xl font-extrabold ${le?C(u):"text-gray-300"} hover:opacity-70 transition">${le??"—"}</button>
        <div class="mb-1.5">
          <p class="text-base font-semibold ${le?C(u):"text-gray-400"}">${le?M(u):"—"}</p>
          <p class="text-xs text-gray-400">เต็ม 4.0</p>
        </div>
      </div>
      ${z.length?`
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        ${z.map(P=>`
        <button class="gpa-pp5-btn text-left border border-gray-200 rounded-2xl p-3 hover:shadow-md transition bg-white" data-class-id="${P.classId}">
          <p class="text-[10px] text-gray-400 font-mono truncate">${P.subjectCode??""}</p>
          <p class="font-bold text-xs text-gray-800 leading-tight line-clamp-2 mt-0.5 min-h-[2rem]">${P.subjectName}</p>
          <div class="flex items-center justify-between mt-2 gap-1">
            <span class="text-[10px] text-gray-400 whitespace-nowrap">${P.credit} นก. ${P.hasRetake?"· แก้":""}</span>
            ${H(P)??`<span class="text-lg font-extrabold ${C(P.grade)}">${P.grade!=null?P.grade.toFixed(1):"—"}</span>`}
          </div>
        </button>`).join("")}
      </div>`:'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลคะแนน</p>'}`},fe=c(x.samai),He=c(x.sasana),De=z=>{const le=z==="samai"?x.samai:x.sasana,r=z==="samai"?fe:He;return(localStorage.getItem("studentGpaView")==="card"?"card":"table")==="card"?he(le,r,z):ne(le,r,z)},je=`
      ${x.error?`
      <div class="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
        <p class="font-bold">⚠️ โหลดข้อมูลเกรดเฉลี่ยได้ไม่ครบ</p>
        <p class="mt-1">${U(x.error)}</p>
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
      <div id="gpa-pop-samai">${De("samai")}</div>
      <div id="gpa-pop-sasana" class="hidden">${De("sasana")}</div>`,de=_("🎓 เกรดเฉลี่ยของฉัน",je),Oe=()=>{de.querySelectorAll(".gpa-pp5-btn").forEach(z=>{z.addEventListener("click",()=>{var r;const le=Number(z.dataset.classId);de.remove(),(r=window._stuOpenClass)==null||r.call(window,le)})}),["samai","sasana"].forEach(z=>{const le=de.querySelector(`#gpa-val-btn-${z}`);le&&le.addEventListener("click",()=>{const u=(z==="samai"?x.samai:x.sasana).filter(ve=>ve.grade!=null),P=u.reduce((ve,$e)=>ve+($e.credit||1),0),V=u.reduce((ve,$e)=>ve+$e.grade*($e.credit||1),0),X=P>0?(V/P).toFixed(2):"—",se=document.createElement("div");se.className="fixed inset-0 z-[500] flex items-center justify-center bg-black/40 p-6",se.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl p-6 max-w-xs w-full text-center">
            <p class="font-bold text-gray-800 mb-4">สูตรการคำนวณเกรดเฉลี่ย</p>
            <div class="text-sm text-gray-600 mb-3">
              <p class="font-mono text-base font-semibold text-purple-700">
                Σ(เกรด × หน่วยกิต) ÷ Σหน่วยกิต
              </p>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-sm font-mono">
              <p class="text-gray-700">${V.toFixed(2)} ÷ ${P}</p>
              <p class="text-purple-700 font-bold text-lg mt-1">= ${X}</p>
            </div>
            <p class="text-xs text-gray-400 mt-3">คิดเฉพาะวิชาที่ครูให้คะแนนครบทุกช่องแล้วเท่านั้น (${u.length} วิชา)</p>
            <button id="gpa-tip-close" class="mt-4 w-full py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold">ปิด</button>
          </div>`,document.body.appendChild(se),se.querySelector("#gpa-tip-close").addEventListener("click",()=>se.remove()),se.addEventListener("click",ve=>{ve.target===se&&se.remove()})})})},ze=()=>{const z=localStorage.getItem("studentGpaView")==="card"?"card":"table";de.querySelector("#gpa-view-table").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${z==="table"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`,de.querySelector("#gpa-view-card").className=`px-2.5 py-2 rounded-lg text-xs font-semibold transition ${z==="card"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`};ze(),Oe();const ke=z=>{localStorage.setItem("studentGpaView",z==="card"?"card":"table"),de.querySelector("#gpa-pop-samai").innerHTML=De("samai"),de.querySelector("#gpa-pop-sasana").innerHTML=De("sasana"),ze(),Oe()};de.querySelector("#gpa-view-table").addEventListener("click",()=>ke("table")),de.querySelector("#gpa-view-card").addEventListener("click",()=>ke("card")),de.querySelectorAll(".gpa-pop-tab").forEach(z=>{z.addEventListener("click",()=>{const le=z.dataset.tab;de.querySelector("#gpa-pop-samai").classList.toggle("hidden",le!=="samai"),de.querySelector("#gpa-pop-sasana").classList.toggle("hidden",le!=="sasana"),de.querySelectorAll(".gpa-pop-tab").forEach(r=>{r.className=`gpa-pop-tab flex-1 py-2 rounded-xl text-sm font-semibold ${r.dataset.tab===le?"bg-purple-600 text-white":"text-gray-500 border border-gray-200"}`})})})}),window._stuOpenClassFromTT=c=>{var C;document.querySelectorAll(".stu-fullpop").forEach(M=>M.remove()),window._stuFromTimetable=!0,(C=window._stuOpenClass)==null||C.call(window,c)},window._stuBackFromSubject=()=>{window._stuFromTimetable?(window._stuFromTimetable=!1,window._stuOpenTimetablePopup?(window._stuNav("overview"),setTimeout(()=>window._stuOpenTimetablePopup(),300)):window._stuNav("overview")):window._stuNav("subjects")};const ee=async()=>{const c=_("📅 ตารางเรียน",`<div class="flex justify-center py-10 text-gray-300">
      <svg class="animate-spin h-6 w-6 text-teal-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg></div>`),{slots:C,periods:M}=await is(e.id).catch(()=>({slots:[],periods:[]})),H=c.querySelector(".flex-1.overflow-y-auto");if(!H)return;const ne=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"],he=["อา","จ","อ","พ","พฤ","ศ","ส"],fe=[0,1,2,3,4,5,6].filter(ke=>C.some(z=>z.dow===ke)),He=new Date().getDay();let De="day",ue=fe.includes(He)?He:fe[0]??0;const je={};C.forEach(ke=>{je[`${ke.dow}-${ke.periodNo}`]=ke});const de=ke=>{var se,ve,$e,Ye;const z=new Date,le=z.getHours()*3600+z.getMinutes()*60+z.getSeconds(),r={};C.filter(v=>v.dow===ke&&v.span>1).forEach(v=>{for(let A=1;A<v.span;A++)r[v.periodNo+A]=v.periodNo});const u=((ve=(se=M.find(v=>v.period_no===5))==null?void 0:se.end_time)==null?void 0:ve.slice(0,5))??"",P=((Ye=($e=M.find(v=>v.period_no===6))==null?void 0:$e.start_time)==null?void 0:Ye.slice(0,5))??"",V=u&&P?`${u}–${P}`:"";let X="";return M.forEach(v=>{var J,we;v.period_no===6&&M.find(be=>be.period_no===5)&&(X+=`<tr>
            <td colspan="2" class="bg-emerald-50 text-center py-2.5 border-b border-emerald-100">
              <p class="text-[11px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี</p>
              ${V?`<p class="text-[10px] text-emerald-500 mt-0.5">${V}</p>`:""}
            </td></tr>`);const A=je[`${ke}-${v.period_no}`],ge=(A==null?void 0:A.span)??1,Re=ge>1?M.find(be=>be.period_no===v.period_no+ge-1)??v:v,[Ve,l]=(v.start_time??"0:0").split(":").map(Number),[y,k]=(Re.end_time??"0:0").split(":").map(Number),E=le>=Ve*3600+l*60&&le<y*3600+k*60,K=(J=A==null?void 0:A.cls)==null?void 0:J.master_subjects,g=["AGM","AGMVOC"].includes((K==null?void 0:K.subject_group)??""),N=A?g?"bg-amber-50":"bg-emerald-50":"",Y=A?g?"text-amber-800":"text-emerald-800":"text-gray-300",te=r[v.period_no]!=null;X+=`<tr>
          <td class="border-b border-gray-100 border-r border-gray-100 text-center py-2 px-1 bg-gray-50 align-middle" style="width:56px">
            <p class="text-xs font-bold ${E?"text-emerald-600":"text-gray-500"}">คาบ ${v.period_no}</p>
            <p class="text-[10px] text-gray-400">${((we=v.start_time)==null?void 0:we.slice(0,5))??""}</p>
          </td>
          ${te?"":`
          <td class="border-b border-gray-100 p-1.5" style="vertical-align:stretch"
              ${ge>1?`rowspan="${ge}"`:""}
              ${A?`onclick="window._stuOpenClassFromTT(${A.cls.id})"`:""}>
            ${A?`
              <div class="rounded-xl ${N} border-l-4 ${g?"border-amber-400":"border-emerald-400"}
                px-3 py-2 shadow-sm hover:shadow-md transition cursor-pointer
                ${E?"ring-2 ring-emerald-400":""}"
                style="height:100%;min-height:${ge>1?ge*52:48}px;display:flex;flex-direction:column;justify-content:center">
                <p class="text-sm font-semibold ${Y} leading-tight">${(K==null?void 0:K.subject_name)??"—"}</p>
                <p class="text-[10px] ${Y} opacity-60 mt-0.5">${(K==null?void 0:K.subject_code)??""}</p>
                ${E?'<p id="tt-day-cd" class="text-[10px] font-bold text-emerald-600 tabular-nums mt-1">—</p>':""}
              </div>`:'<div class="h-10 flex items-center justify-center"><span class="text-xs text-gray-200">—</span></div>'}
          </td>`}
        </tr>`}),`<table class="w-full border-collapse">
        <tbody>${X}</tbody>
      </table>`},Oe=()=>{const ke=`${Math.floor(100/(fe.length+1))}%`,z=`<th style="width:${ke}" class="py-2 text-[9px] text-gray-400 font-medium text-center border-r border-gray-100">คาบ</th>`+fe.map(u=>`<th style="width:${ke}" class="py-2 text-[9px] font-bold text-center border-r border-gray-100 last:border-0 ${u===He?"text-teal-600":"text-gray-600"}">${he[u]}</th>`).join(""),le={};fe.forEach(u=>{le[u]=new Set});let r="";return M.forEach((u,P)=>{var se,ve,$e,Ye;const V=new Date;V.getHours()*3600+V.getMinutes()*60+V.getSeconds();const X=fe.map(v=>{var Y;if(le[v].has(u.period_no))return"";const A=je[`${v}-${u.period_no}`],ge=(A==null?void 0:A.span)??1,Re=(Y=A==null?void 0:A.cls)==null?void 0:Y.master_subjects,Ve=["AGM","AGMVOC"].includes((Re==null?void 0:Re.subject_group)??""),l=A?Ve?"bg-amber-50":"bg-emerald-50":"",y=A?Ve?"text-amber-700":"text-emerald-700":"text-gray-200",k=ge>1?M.find(te=>te.period_no===u.period_no+ge-1)??u:u,[E,K]=(u.start_time??"0:0").split(":").map(Number),[g,N]=(k.end_time??"0:0").split(":").map(Number);for(let te=1;te<ge;te++)le[v].add(u.period_no+te);return`<td style="width:${ke};padding:2px" ${ge>1?`rowspan="${ge}"`:""}
            class="border-r border-gray-100 last:border-0 border-b border-gray-50 align-middle"
            ${A?`onclick="window._stuOpenClassFromTT(${A.cls.id})"`:""}>
            ${A?`
              <div class="rounded-lg ${l} border-l-2 ${Ve?"border-amber-400":"border-emerald-400"}
                px-1 py-1 shadow-sm hover:shadow transition cursor-pointer text-center"
                style="min-height:${ge>1?ge*36:32}px;display:flex;flex-direction:column;justify-content:center">
                <p class="${y} text-[8px] font-semibold leading-tight line-clamp-3">${(Re==null?void 0:Re.subject_name)??""}</p>
              </div>`:'<div style="height:32px"></div>'}
          </td>`}).join("");if(r+=`<tr>
          <td style="width:${ke}" class="border-r border-gray-100 border-b border-gray-50 text-center py-1 bg-gray-50">
            <p class="text-[9px] font-bold text-gray-500">${u.period_no}</p>
            <p class="text-[8px] text-gray-300">${((se=u.start_time)==null?void 0:se.slice(0,5))??""}</p>
          </td>${X}</tr>`,u.period_no===5&&M.find(v=>v.period_no===6)){const v=((ve=u.end_time)==null?void 0:ve.slice(0,5))??"",A=((Ye=($e=M.find(ge=>ge.period_no===6))==null?void 0:$e.start_time)==null?void 0:Ye.slice(0,5))??"";r+=`<tr><td colspan="${fe.length+1}" class="bg-emerald-50 text-center py-1.5 border-b border-emerald-100">
            <p class="text-[9px] font-semibold text-emerald-700">🕌 พักเที่ยง / รับประทานอาหาร / ละหมาดซุฮรี${v&&A?` ${v}–${A}`:""}</p>
          </td></tr>`}}),`<div class="overflow-x-auto -mx-4">
        <table class="w-full border-collapse" style="min-width:100%">
          <thead><tr class="border-b-2 border-gray-200">${z}</tr></thead>
          <tbody>${r}</tbody>
        </table>
      </div>`},ze=()=>{var z,le,r,u;const ke=De==="week";if(H.innerHTML=`
      <!-- mode toggle -->
      <div class="flex items-center justify-between mb-4">
        <div class="flex gap-1 bg-gray-100 rounded-xl p-1">
          <button id="tt-btn-day" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${ke?"text-gray-500":"bg-white shadow text-teal-600"}">รายวัน</button>
          <button id="tt-btn-week" class="tt-mode-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ${ke?"bg-white shadow text-teal-600":"text-gray-500"}">ทั้งสัปดาห์</button>
        </div>
        ${ke?"":`
        <div class="flex items-center gap-2">
          <button id="tt-prev" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">◀</button>
          <span class="text-sm font-semibold text-gray-700">${ne[ue]}</span>
          <button id="tt-next" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm">▶</button>
        </div>`}
      </div>
      ${ke?Oe():de(ue)}
      ${C.length?"":'<p class="text-xs text-gray-400 text-center py-8">ยังไม่มีข้อมูลตารางสอน — ครูต้องเชื่อมตารางสอนก่อน</p>'}`,(z=H.querySelector("#tt-btn-day"))==null||z.addEventListener("click",()=>{De="day",ze()}),(le=H.querySelector("#tt-btn-week"))==null||le.addEventListener("click",()=>{De="week",ze()}),(r=H.querySelector("#tt-prev"))==null||r.addEventListener("click",()=>{const P=fe.indexOf(ue);ue=fe[(P-1+fe.length)%fe.length],ze()}),(u=H.querySelector("#tt-next"))==null||u.addEventListener("click",()=>{const P=fe.indexOf(ue);ue=fe[(P+1)%fe.length],ze()}),!ke&&H.querySelector("#tt-day-cd")){const V=M.find(X=>{if(!je[`${ue}-${X.period_no}`]||!X.end_time)return!1;const ve=new Date,$e=ve.getHours()*3600+ve.getMinutes()*60+ve.getSeconds(),[Ye,v]=X.end_time.split(":").map(Number),[A,ge]=(X.start_time??"0:0").split(":").map(Number);return $e>=A*3600+ge*60&&$e<Ye*3600+v*60});if(V){const[X,se]=V.end_time.split(":").map(Number),ve=X*3600+se*60,$e=setInterval(()=>{const Ye=H.querySelector("#tt-day-cd");if(!Ye){clearInterval($e);return}const v=new Date,A=Math.max(0,ve-v.getHours()*3600-v.getMinutes()*60-v.getSeconds()),ge=Math.floor(A/3600),Re=Math.floor(A%3600/60),Ve=A%60;Ye.textContent=`${String(ge).padStart(2,"0")}:${String(Re).padStart(2,"0")}:${String(Ve).padStart(2,"0")}`,A===0&&clearInterval($e)},1e3)}}};ze()};(oe=document.getElementById("student-overview-term-switcher"))==null||oe.addEventListener("change",c=>{var M,H;const C=c.target.value;try{localStorage.setItem(`pp5_student_score_term_${e==null?void 0:e.id}`,C)}catch{}C===o?(M=window._stuNav)==null||M.call(window,"overview"):(H=window._stuNav)==null||H.call(window,"scores")}),window._stuOpenTimetablePopup=ee,(_e=document.getElementById("btn-stu-timetable"))==null||_e.addEventListener("click",ee),window._stuStartQuiz=async c=>{try{const C=await ya(c,e.id).catch(()=>null);if(C&&C.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${C.id}`;return}const M=await ha(c);window.location.href=`quiz-exam.html?attempt=${M.id}`}catch(C){O("เข้าสอบไม่สำเร็จ: "+Te(C),"error")}}}async function er(e,t="life",n=null){var R;Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[a,i]=await Promise.all([dt().catch(()=>({})),ra().catch(()=>[])]);ws(a);const m=Number(a.academicYear??a.academic_year),x=Number(a.semester),b=Array.isArray(i)&&i.length?i:[{academic_year:m,semester:x,start_date:a.semester_start,end_date:a.semester_end,is_current:!0}],$=f=>`${Number(f.academic_year)}:${Number(f.semester)}`,D=`${m}:${x}`,Z=n?`${Number(n.academicYear)}:${Number(n.semester)}`:null,F=localStorage.getItem(`pp5_student_score_term_${e.id}`),W=[Z,F,D].find(f=>f&&b.some(T=>$(T)===f))??D,o=b.find(f=>$(f)===W)??b[0],p=Number(o.academic_year),S=Number(o.semester),q={...a,semester_start:o.start_date??a.semester_start,semester_end:o.end_date??a.semester_end},[h,B,j]=await Promise.all([as(e.id,p,S).catch(f=>({columns:[],scores:[],error:f})),ss(e.id,p,S).catch(f=>({columns:[],scores:[],error:f})),rs(e.id,p,S,q.semester_start,q.semester_end).then(f=>({records:f,error:null})).catch(f=>({records:[],error:f}))]),I=j.records,G=ta(h.columns,h.scores),ie=ta(B.columns,B.scores),pe=ie.reduce((f,T)=>f+(parseFloat(T.score)||0),0),qe=ie.reduce((f,T)=>f+(parseFloat(T.max_score)||0),0),Se=qe>0?Math.round(pe/qe*1e3)/10:0,Me=pe>0?_s(Se):null,Ne=Object.fromEntries((I??[]).map(f=>[f.check_date,f.status])),Ge=ka(q.semester_start,I??[]),Qe=Ge.flatMap(f=>f.days),Pe=Qe.reduce((f,T)=>{var ee;return f+(((ee=ft[Ne[T.ds]])==null?void 0:ee.score)??0)},0),Ae=Qe.length*2,Fe=Ae?Math.max(0,Math.round(Pe/Ae*100)/10):0,d=(f,T,ee,re)=>`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-bold text-gray-800 text-sm">${T} ${f}</h3>
        <span class="text-[11px] text-gray-400">${ee.length} หัวข้อ</span>
      </div>
      ${ee.length?`<div class="divide-y divide-gray-50">
        ${ee.map(me=>`
          <div class="px-4 py-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-gray-700 truncate">${me.name}</p>
              <p class="text-[11px] text-gray-400">${me.sheet_col?`คอลัมน์ ${me.sheet_col} · `:""}เต็ม ${me.max_score??"—"}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <p class="text-lg font-bold ${re}">${me.score??"—"}</p>
              <p class="text-[10px] text-gray-400">/ ${me.max_score??"—"}</p>
            </div>
          </div>`).join("")}
      </div>`:'<div class="py-8 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลคะแนน</div>'}
    </section>`,s=`
    <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${j.error?'<div class="px-4 py-3 bg-amber-50 border-b border-amber-100 text-xs text-amber-800">โหลดคะแนนละหมาดไม่สำเร็จ กรุณากดรีเฟรชหรือลองใหม่อีกครั้ง</div>':""}
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <div>
          <h3 class="font-bold text-gray-800 text-sm">🕌 คะแนนละหมาด</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">20 สัปดาห์ · สัปดาห์ละ 5 วัน</p>
        </div>
        <div class="text-right">
          <p class="text-lg font-bold text-amber-600">${Fe}</p>
          <p class="text-[10px] text-gray-400">/ 10</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[520px] text-xs">
          <thead>
            <tr class="bg-gray-50 text-gray-500">
              <th class="px-2 py-2 text-left font-semibold">สัปดาห์</th>
              ${["อา","จ","อ","พ","พฤ"].map(f=>`<th class="px-2 py-2 text-center font-semibold">${f}</th>`).join("")}
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${Ge.map(f=>`<tr>
              <td class="px-2 py-2 font-semibold text-gray-600">สัปดาห์ ${f.n}</td>
              ${f.days.map(T=>{const ee=Ne[T.ds],re=ft[ee];return`<td class="px-1 py-1 text-center">
                  <span title="${(re==null?void 0:re.title)??"ยังไม่บันทึก"}" class="inline-flex items-center justify-center w-8 h-8 rounded-lg border text-[11px] font-bold ${(re==null?void 0:re.cls)??"bg-gray-50 text-gray-300 border-gray-100"}">${(re==null?void 0:re.label)??"—"}</span>
                </td>`}).join("")}
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="px-4 py-3 border-t border-gray-50 flex flex-wrap gap-2 text-[10px] text-gray-400">
        ${Object.values(ft).map(f=>`<span><b class="${f.cls.split(" ").find(T=>T.startsWith("text-"))??""}">${f.label}</b> ${f.title}</span>`).join("")}
      </div>
    </section>
  `,w={life:"คะแนนทักษะชีวิต",prayer:"คะแนนละหมาด",reading:"คะแนนอ่านคิดวิเคราะห์ฯ"}[t]??"คะแนนทักษะชีวิต",_={life:d("คะแนนทักษะชีวิต","🌱",G,"text-emerald-600"),prayer:s,reading:`
      <section class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
        <div class="px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h3 class="font-bold text-gray-800 text-sm">📝 ผลประเมินการอ่าน</h3>
            <p class="text-[11px] text-gray-400 mt-0.5">คำนวณจากคะแนนอ่านคิดวิเคราะห์ฯ ทั้งหมด</p>
          </div>
          <div class="text-right flex-shrink-0">
            ${Me?`<span class="inline-flex px-3 py-1 rounded-full border text-sm font-bold ${Me.cls}">${Me.label}</span>`:'<span class="text-sm font-semibold text-gray-300">—</span>'}
            <p class="text-[11px] text-gray-400 mt-1">${pe?`${Se} / 100`:"ยังไม่มีคะแนน"}</p>
          </div>
        </div>
        <div class="px-4 pb-4 grid grid-cols-2 gap-3 text-center">
          <div class="rounded-xl bg-sky-50 border border-sky-100 py-3">
            <p class="text-lg font-bold text-sky-700">${pe||"—"}</p>
            <p class="text-[10px] text-sky-500">คะแนนรวม / ${qe||"—"}</p>
          </div>
          <div class="rounded-xl bg-indigo-50 border border-indigo-100 py-3">
            <p class="text-lg font-bold text-indigo-700">${pe?Se:"—"}</p>
            <p class="text-[10px] text-indigo-500">คะแนนเทียบ 100</p>
          </div>
        </div>
      </section>
      ${d("คะแนนอ่านคิดวิเคราะห์ฯ","📖",ie,"text-sky-600")}
    `}[t]??d("คะแนนทักษะชีวิต","🌱",G,"text-emerald-600");Ee(`
    <div class="flex flex-wrap items-center justify-between gap-3 mb-1">
      <div>
        <h2 class="font-bold text-gray-800">📊 คะแนนของฉัน</h2>
        <p class="text-xs text-gray-400 mt-1">คะแนนประกอบรายภาคเรียน</p>
      </div>
      <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700">
        <span>ภาคเรียน</span>
        <select id="student-score-term" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700">
          ${b.slice().sort((f,T)=>$(f)===D?-1:$(T)===D?1:$(T).localeCompare($(f),void 0,{numeric:!0})).map(f=>`<option value="${U($(f))}" ${$(f)===W?"selected":""}>ภาค ${U(f.semester)}/${U(f.academic_year)}${$(f)===D?" (ปัจจุบัน)":" (ย้อนหลัง)"}</option>`).join("")}
        </select>
      </label>
    </div>
    <p class="text-xs text-gray-400 mb-2">ข้อมูลภาค ${S||"—"} / ${p||"—"} · ${W===D?"ภาคเรียนปัจจุบัน":"ข้อมูลย้อนหลัง"}</p>
    <p class="text-sm font-semibold text-gray-700 mb-4">${w}</p>
    ${_}
  `),(R=document.getElementById("student-score-term"))==null||R.addEventListener("change",f=>{const[T,ee]=String(f.target.value).split(":").map(Number);localStorage.setItem(`pp5_student_score_term_${e.id}`,`${T}:${ee}`),er(e,t,{academicYear:T,semester:ee})})}async function At(e){var q;Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[t,n,a]=await Promise.all([kt(e.id).catch(()=>[]),hs().catch(()=>({})),ns(e.id).catch(()=>[])]),i=Object.fromEntries(a.filter(h=>h.status==="pending").map(h=>[h.class_id,h])),m=["อา","จ","อ","พ","พฤ","ศ","ส"],x=t.length?await os(t.map(h=>h.id)).catch(()=>({})):{},b=h=>{const B=x[h]??[];if(!B.length)return"";const j={};return B.forEach(I=>{const G=I.day_of_week;j[G]||(j[G]=[]);const ie=I.span_periods??1;for(let pe=0;pe<ie;pe++)j[G].push((I.period_no??0)+pe)}),Object.entries(j).sort(([I],[G])=>Number(I)-Number(G)).map(([I,G])=>{const ie=[...new Set(G)].sort((qe,Se)=>qe-Se),pe=ie.length===1?`คาบ ${ie[0]}`:`คาบ ${ie[0]}–${ie[ie.length-1]}`;return`${m[Number(I)]??I} ${pe}`}).join(" · ")};if(!t.length){Ee(`<div class="text-center py-16 text-gray-300">
      <p class="text-4xl mb-3">📚</p>
      <p class="font-medium text-gray-500">ยังไม่มีรายวิชา</p>
      <p class="text-xs mt-1">ติดต่อครูเพื่อลงทะเบียนรายวิชา</p>
    </div>`);return}const $=h=>{var I,G,ie;if(h.subject_group_override)return h.subject_group_override==="sasana";const B=((I=h.master_subjects)==null?void 0:I.subject_group)??"";return(((ie=(G=h.master_subjects)==null?void 0:G.teachers)==null?void 0:ie.category)??"")==="ศาสนา"||B==="AGM"||B==="AGMVOC"},D=t.filter(h=>!$(h)),Z=t.filter(h=>$(h)),W=(localStorage.getItem("studentSubjectsView")==="grid"?"grid":"list")==="grid",o=localStorage.getItem("studentSubjectsGroup")==="sasana"?"sasana":"samai";window._stuSetSubjectView=h=>{localStorage.setItem("studentSubjectsView",h==="grid"?"grid":"list"),At(e)},window._stuSetSubjectGroup=h=>{localStorage.setItem("studentSubjectsGroup",h==="sasana"?"sasana":"samai"),At(e)};const p=h=>{const B=h.master_subjects,j=B==null?void 0:B.teachers,I=Ys(h,n);return W?`<button onclick="window._stuOpenClass(${h.id})"
        class="min-h-[132px] border border-l-4 rounded-2xl shadow-md p-2.5 text-left cursor-pointer hover:shadow-md transition overflow-hidden"
        style="background:${I.bg}; border-color:${I.border}; border-left-color:${I.color};">
        <div class="h-full flex flex-col">
          <div class="flex items-start justify-between gap-1">
            <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold max-w-full truncate"
              style="background:${I.badgeBg}; color:${I.text};">${I.short}</span>
          </div>
          <div class="mt-2 min-w-0">
            <p class="font-bold text-[12px] leading-tight line-clamp-2" style="color:${I.text};">${(B==null?void 0:B.subject_name)??"—"}</p>
            <p class="text-[10px] text-gray-400 mt-0.5 font-mono truncate">${(B==null?void 0:B.subject_code)??""}</p>
            <p class="text-[10px] text-gray-500 mt-1 truncate">${Xe(h.class_name)}</p>
            ${b(h.id)?`<p class="text-[9px] text-indigo-500 mt-0.5 font-medium truncate">🕐 ${b(h.id)}</p>`:'<p class="text-[9px] text-amber-500 mt-0.5 font-medium">⚠️ ยังไม่มีตารางสอน</p>'}
          </div>
          <div class="mt-auto pt-2 flex items-center gap-1.5 min-w-0">
            ${j!=null&&j.image_url?`<img src="${j.image_url}" class="w-5 h-5 rounded-full object-cover flex-shrink-0"/>`:`<div class="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-600 font-medium flex-shrink-0">${((j==null?void 0:j.full_name)??"ค").charAt(0)}</div>`}
            <span class="text-[10px] text-gray-500 truncate">${(j==null?void 0:j.full_name)??"—"}</span>
          </div>
        </div>
      </button>`:`<div onclick="window._stuOpenClass(${h.id})"
      class="border border-l-4 rounded-2xl shadow-md p-4 cursor-pointer hover:shadow-md transition"
      style="background:${I.bg}; border-color:${I.border}; border-left-color:${I.color};">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <p class="font-bold text-sm leading-tight" style="color:${I.text};">${(B==null?void 0:B.subject_name)??"—"}</p>
          <p class="text-xs text-gray-400 mt-0.5 font-mono">${(B==null?void 0:B.subject_code)??""}</p>
          <p class="text-[11px] font-medium mt-1" style="color:${I.text};">${I.label}</p>
        </div>
        <div class="flex flex-col items-end gap-1 flex-shrink-0">
          <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold"
            style="background:${I.badgeBg}; color:${I.text};">${I.short}</span>
          <span class="text-[10px] text-gray-400">${(B==null?void 0:B.credit)??"—"} หน่วยกิต</span>
        </div>
      </div>
      ${b(h.id)?`<p class="text-[11px] text-indigo-500 font-medium mt-2">🕐 ${b(h.id)}</p>`:'<p class="text-[11px] text-amber-500 font-medium mt-2">⚠️ ครูยังไม่เชื่อมตารางสอน — โปรดแจ้งครูทราบ</p>'}
      <div class="flex items-center gap-3 mt-2 pt-2 border-t border-white/60">
        <div class="flex items-center gap-1.5">
          ${j!=null&&j.image_url?`<img src="${j.image_url}" class="w-6 h-6 rounded-full object-cover"/>`:`<div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-600 font-medium">${((j==null?void 0:j.full_name)??"ค").charAt(0)}</div>`}
          <span class="text-xs text-gray-600">${(j==null?void 0:j.full_name)??"—"}</span>
        </div>
        <span class="ml-auto text-xs text-gray-400">${Xe(h.class_name)}</span>
      </div>
    </div>`},S=(h,B,j)=>j.length?`
      <div class="mb-5">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-base">${B}</span>
          <h3 class="font-bold text-gray-700 text-sm">${h}</h3>
          <span class="ml-1 text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">${j.length} วิชา</span>
        </div>
        <div class="${W?"grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3":"space-y-3 sm:grid sm:grid-cols-2 sm:gap-3"}">
          ${j.map(p).join("")}
        </div>
      </div>`:"";Ee(`
    <div class="flex items-center justify-between gap-3 mb-3">
      <h2 class="font-bold text-gray-800">📚 รายวิชาของฉัน <span class="text-sm font-normal text-gray-400">(${t.length} วิชา)</span></h2>
      <div class="flex items-center bg-gray-100 rounded-xl p-1 flex-shrink-0">
        <button type="button" onclick="window._stuSetSubjectView('list')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${W?"text-gray-400":"bg-white text-emerald-600 shadow-sm"}">แถบ</button>
        <button type="button" onclick="window._stuSetSubjectView('grid')"
          class="px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${W?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}">กริด</button>
      </div>
    </div>
    <div class="flex gap-2 mb-2">
      <button type="button" onclick="window._stuSetSubjectGroup('samai')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${o==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">📖 สามัญ (${D.length})</button>
      <button type="button" onclick="window._stuSetSubjectGroup('sasana')"
        class="flex-1 py-2 rounded-xl text-sm font-semibold transition ${o==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}">🕌 ศาสนา (${Z.length})</button>
    </div>
    <div class="flex justify-end mb-4">
      <button id="btn-manage-subject-groups" type="button" class="text-xs text-indigo-600 font-semibold hover:text-indigo-800">🔧 จัดการกลุ่มรายวิชา</button>
    </div>
    ${o==="samai"?S("วิชาสามัญ","📖",D):S("วิชาศาสนา","🕌",Z)}
  `),(q=document.getElementById("btn-manage-subject-groups"))==null||q.addEventListener("click",()=>{tr(e,t,i,$)})}function tr(e,t,n,a){var D;(D=document.getElementById("subject-group-mgr"))==null||D.remove();const i=document.createElement("div");i.id="subject-group-mgr",i.className="fixed inset-0 z-[400] bg-white flex flex-col";const m=(Z,F)=>{const W=Z.master_subjects,o=n[Z.id];return`
    <div class="flex items-center justify-between gap-3 border border-gray-100 rounded-xl p-3">
      <p class="font-semibold text-sm text-gray-800 truncate min-w-0">${(W==null?void 0:W.subject_name)??"—"}</p>
      ${o?'<span class="text-[11px] font-semibold text-amber-500 whitespace-nowrap flex-shrink-0">⏳ รอตรวจสอบ</span>':F?`<button class="sgm-move-btn text-[11px] font-semibold text-indigo-600 border border-indigo-200 rounded-lg px-2.5 py-1.5 hover:bg-indigo-50 whitespace-nowrap flex-shrink-0"
              data-class-id="${Z.id}" data-requested="samai">ย้ายไป 📖 สามัญ</button>`:""}
    </div>`};let x="samai";const b=()=>{const Z=t.filter(W=>(a(W)?"sasana":"samai")===x),F=i.querySelector("#sgm-list");F.innerHTML=Z.length?Z.map(W=>m(W,x==="sasana")).join(""):'<p class="text-center text-gray-400 text-sm py-8">ไม่มีวิชาในกลุ่มนี้</p>',F.querySelectorAll(".sgm-move-btn").forEach(W=>{W.addEventListener("click",async()=>{var S,q;const o=Number(W.dataset.classId),p=t.find(h=>h.id===o);if(confirm(`ขอย้ายวิชา "${((S=p==null?void 0:p.master_subjects)==null?void 0:S.subject_name)??""}" ไปกลุ่ม 📖 สามัญ?
(ต้องรอแอดมินตรวจสอบและอนุมัติก่อนจึงจะมีผลจริง)`)){W.disabled=!0,W.textContent="กำลังส่ง...";try{await us(o,"samai"),Na({title:"🔀 มีคำขอย้ายกลุ่มวิชาใหม่",body:`นักเรียนขอย้ายวิชา "${((q=p==null?void 0:p.master_subjects)==null?void 0:q.subject_name)??""}" ไปกลุ่ม 📖 สามัญ — รอตรวจสอบ`,url:"dashboard.html"}).catch(()=>{}),O("ส่งคำขอแล้ว รอแอดมินตรวจสอบ","success"),i.remove(),At(e)}catch(h){O("ส่งคำขอไม่สำเร็จ: "+Te(h),"error"),W.disabled=!1,W.textContent="ย้ายไป 📖 สามัญ"}}})})};i.innerHTML=`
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
    <div id="sgm-list" class="flex-1 overflow-y-auto px-4 py-3 space-y-2"></div>`,document.body.appendChild(i),i.querySelector("#sgm-back").addEventListener("click",()=>i.remove());const $=()=>{i.querySelector("#sgm-tab-samai").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="samai"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,i.querySelector("#sgm-tab-samai").textContent=`📖 สามัญ (${t.filter(Z=>!a(Z)).length})`,i.querySelector("#sgm-tab-sasana").className=`sgm-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${x==="sasana"?"bg-emerald-600 text-white":"bg-gray-100 text-gray-500"}`,i.querySelector("#sgm-tab-sasana").textContent=`🕌 ศาสนา (${t.filter(Z=>a(Z)).length})`};i.querySelector("#sgm-tab-samai").addEventListener("click",()=>{x="samai",$(),b()}),i.querySelector("#sgm-tab-sasana").addEventListener("click",()=>{x="sasana",$(),b()}),$(),b()}async function ar(e,t="samai"){Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const n=await ia(e.id).catch(()=>[]),a=o=>{var q,h,B,j,I;const p=((h=(q=o._class)==null?void 0:q.master_subjects)==null?void 0:h.subject_group)??"";return(((I=(j=(B=o._class)==null?void 0:B.master_subjects)==null?void 0:j.teachers)==null?void 0:I.category)??"")==="ศาสนา"||p==="AGM"||p==="AGMVOC"},i=n.filter(o=>!a(o)),m=n.filter(o=>a(o)),x=o=>o?new Date(o).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",b=(o,p)=>o.due_at?new Date(p).getTime()>new Date(o.due_at).getTime():!1,$=o=>o.due_at?Date.now()>new Date(o.due_at).getTime():!1,D=o=>{var h,B;const p=o.mySubmission,S=p?b(o,p.submitted_at):!1,q=!p&&$(o);return`<div onclick="window._stuOpenClass(${o.class_id})"
      class="bg-white rounded-2xl border ${p?"border-emerald-100":q?"border-red-200":"border-gray-200"} shadow-sm p-3.5 cursor-pointer hover:shadow-md transition">
      <div class="flex items-start justify-between gap-2 mb-1">
        <p class="text-[10px] font-semibold text-gray-400 truncate">${U(((B=(h=o._class)==null?void 0:h.master_subjects)==null?void 0:B.subject_name)??"")}</p>
        ${p?`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${S?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${S?"⏰ ส่งช้า":"✅ ทำแล้ว"}</span>`:`<span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full ${q?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${q?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      <p class="font-semibold text-gray-800 text-sm">${U(o.title)}</p>
      <p class="text-xs text-gray-400 mt-1">📅 กำหนดส่ง: ${x(o.due_at)}</p>
      ${wa(p)}
      ${p!=null&&p.teacher_feedback?`<p class="text-[11px] text-indigo-600 mt-1.5">💬 ${U(p.teacher_feedback)}</p>`:""}
    </div>`},Z=o=>{if(!o.length)return'<div class="text-center py-14 text-gray-300"><p class="text-4xl mb-2">📭</p><p class="text-sm">ไม่มีงานในกลุ่มนี้</p></div>';const p=o.filter(gt).sort((q,h)=>(q.due_at?new Date(q.due_at).getTime():1/0)-(h.due_at?new Date(h.due_at).getTime():1/0)),S=o.filter(q=>q.mySubmission&&q.mySubmission.status!=="rejected").sort((q,h)=>new Date(h.mySubmission.submitted_at).getTime()-new Date(q.mySubmission.submitted_at).getTime());return`
      <div class="mb-5">
        <p class="text-xs font-bold text-red-500 mb-2">🔴 ค้างอยู่ (${p.length})</p>
        ${p.length?`<div class="space-y-2.5">${p.map(D).join("")}</div>`:'<p class="text-xs text-gray-300">ไม่มีงานค้าง 🎉</p>'}
      </div>
      <div>
        <p class="text-xs font-bold text-emerald-600 mb-2">✅ ทำแล้ว (${S.length})</p>
        ${S.length?`<div class="space-y-2.5">${S.map(D).join("")}</div>`:'<p class="text-xs text-gray-300">ยังไม่มีงานที่ทำเสร็จ</p>'}
      </div>`},F=i.filter(gt).length,W=m.filter(gt).length;Ee(`
    <div class="flex items-center justify-between gap-3 mb-4">
      <h2 class="font-bold text-gray-800">📝 ภาระงานของฉัน</h2>
    </div>
    <div class="flex gap-2 mb-4">
      <button data-grp="samai" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${t==="samai"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        📖 สามัญ ${F?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${t==="samai"?"bg-white/25":"bg-red-100 text-red-600"}">${F}</span>`:""}
      </button>
      <button data-grp="sasana" class="stu-assign-tab flex-1 py-2.5 rounded-xl text-sm font-semibold transition ${t==="sasana"?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}">
        🕌 ศาสนา ${W?`<span class="ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${t==="sasana"?"bg-white/25":"bg-red-100 text-red-600"}">${W}</span>`:""}
      </button>
    </div>
    <div id="stu-assign-content">${Z(t==="sasana"?m:i)}</div>
  `),document.querySelectorAll(".stu-assign-tab").forEach(o=>{o.addEventListener("click",()=>ar(e,o.dataset.grp))})}async function sr(e,t,n="todo",a=null){Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const m=(await kt(e.id,a==null?void 0:a.academicYear,a==null?void 0:a.semester).catch(()=>[])).find(r=>r.id===t);if(!m){Ee('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}const{getClassAnnouncements:x}=await $t(async()=>{const{getClassAnnouncements:r}=await import("./api-BBfYwJPH.js").then(u=>u.e$);return{getClassAnnouncements:r}},__vite__mapDeps([0,1,2,3])).catch(()=>({})),[{columns:b,scores:$},D,Z,F,W,o,p]=await Promise.all([Wa(e.id,t).catch(()=>({columns:[],scores:[]})),Ya(e.id,t).catch(()=>[]),Rt(e.id).catch(()=>[]),x?x(t).catch(()=>[]):Promise.resolve([]),ga(t,e.id).catch(()=>[]),Ua(t,e.id).catch(()=>[]),Ka(t).catch(()=>[])]),S=await fa(W.map(r=>r.id),e.id).catch(()=>new Set),q=window._pp5SystemCfg??await dt().catch(()=>({})),h=vs(q.semester_start),B=p.find(r=>h>=r.week_start&&h<=r.week_end),j=Z.filter(r=>{var u;return((u=r.classes)==null?void 0:u.id)===t}),I=Object.fromEntries($.map(r=>[r.assignment_id,r])),G=m.master_subjects,ie=G==null?void 0:G.teachers,pe=await Ba(t).catch(()=>(O("โหลดค่าปัดเลขร่วมไม่สำเร็จ","error"),null)),qe=r=>Pa(b,r,u=>{var P,V;return((P=I[u])==null?void 0:P.final_score)??((V=I[u])==null?void 0:V.original_score)},I[r.id]),Se=b.filter(Et),Me=b.filter(r=>r.column_type==="derived"),Ne=b.filter(r=>!zt(r)&&!Et(r)&&!["override","derived"].includes(r.column_type)),Ge=b.filter(r=>zt(r)&&!Et(r)&&!["override","derived"].includes(r.column_type)),Qe=Ne.reduce((r,u)=>r+(u.max_score||0),0),Pe=Ge.reduce((r,u)=>r+(u.max_score||0),0),Ae=Ne.reduce((r,u)=>r+qe(u),0),Fe=Ge.reduce((r,u)=>r+qe(u),0),d=Se.reduce((r,u)=>r+qe(u),0),s=Me.reduce((r,u)=>r+qe(u),0),w=Me.reduce((r,u)=>r+Number(u.max_score||0),0),_=Ae+Fe+s,R=Da(pe,_),f=Qe+Pe+w,T=f>0?R/f*100:0,ee=b.filter(Aa),re=ee.filter(r=>{const u=I[r.id];return r.column_type==="derived"||u&&(u.final_score!=null||u.original_score!=null)}),me=ee.length>0&&re.length===ee.length,ye=D.length,Ie=D.filter(r=>r.status==="present").length,oe=ye>0?Math.round(Ie/ye*100):null,_e=r=>r>=80?{label:"ดีเยี่ยม",cls:"bg-emerald-100 text-emerald-700"}:r>=65?{label:"ดี",cls:"bg-blue-100 text-blue-700"}:r>=50?{label:"พอใช้",cls:"bg-yellow-100 text-yellow-700"}:{label:"ปรับปรุง",cls:"bg-red-100 text-red-600"},c=r=>r>=80?4:r>=75?3.5:r>=70?3:r>=65?2.5:r>=60?2:r>=55?1.5:r>=50?1:0,C=me&&f>0?{..._e(T),point:c(T)}:null,M=r=>{const u=I[r.id],V=r.column_type==="derived"||u&&(u.final_score!=null||u.original_score!=null)?qe(r):null,X=V!=null&&r.max_score>0?Math.round(V/r.max_score*100):null,se=(u==null?void 0:u.retake_score)!=null;return`<tr class="border-b border-gray-100 last:border-0">
      <td class="py-2.5 px-3 text-xs text-gray-700 w-full">
        ${r.assignment_name}
        ${se?'<span class="ml-1 text-[10px] text-purple-500">(ปรับ)</span>':""}
      </td>
      <td class="py-2.5 px-3 text-center text-xs font-bold ${V!=null?"text-blue-600":"text-gray-300"} whitespace-nowrap">
        ${V!=null?Lt(pe,Ra(r),V,r.column_type==="derived"?2:1):"—"}
      </td>
      <td class="py-2.5 px-3 text-center text-xs text-gray-400 whitespace-nowrap">${r.max_score!=null?"/"+r.max_score:'<span class="text-amber-500 text-[10px]">โบนัส</span>'}</td>
      <td class="py-2.5 px-3 text-center text-xs ${V!=null?"text-gray-500":"text-gray-300"} whitespace-nowrap">
        ${r.max_score!=null?X!=null?X+"%":"—%":""}
      </td>
    </tr>`},H=(r,u,P,V,X)=>{if(!r.length)return"";const se=P>0?Math.round(u/P*100):0;return`
    <div class="mb-4">
      <div class="flex items-center gap-2 px-4 py-2.5 border-b border-gray-100">
        <span class="text-sm">${X}</span>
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
            ${r.map(M).join("")}
            <tr class="${V}">
              <td class="py-2.5 px-3 text-xs font-bold text-gray-700">รวม</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-800">${Lt(pe,r===Ne?"mid_subtotal":r===Ge?"fin_subtotal":"bonus_subtotal",u)}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-500">/${P}</td>
              <td class="py-2.5 px-3 text-center text-xs font-bold text-gray-600">${se}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>`},ne=Ws(m),he=()=>`
    <div class="${ne.bg} ${ne.border} border border-l-4 ${ne.accent} rounded-2xl p-4 mb-4 flex items-start gap-3">
      <div class="w-12 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-tr from-emerald-400 to-teal-400
                  flex items-center justify-center text-white text-xl font-bold border-2 border-white shadow">
        ${e.image_url?`<img src="${e.image_url}" class="w-full h-full object-cover"/>`:(e.full_name??"น").charAt(0)}
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-bold ${ne.text} text-sm leading-tight">${(G==null?void 0:G.subject_name)??"—"}</p>
        <p class="text-[11px] text-gray-400 font-mono mt-0.5">${(G==null?void 0:G.subject_code)??""}</p>
        <p class="text-xs text-gray-500 mt-0.5">${e.full_name} · ${e.student_code}</p>
        <p class="text-[11px] text-gray-400 mt-0.5">${(ie==null?void 0:ie.full_name)??"—"} · ${Xe(m.class_name)}</p>
      </div>
      <div class="flex-shrink-0 text-right">
        <p class="text-2xl font-bold text-gray-800">${f>0?Lt(pe,"total",_):"—"}</p>
        <p class="text-[10px] text-gray-400">/${f} คะแนน</p>
        ${d>0?`<p class="text-[10px] text-amber-500 font-medium">คะแนนพิเศษ ${d.toFixed(1).replace(/\.0$/,"")} (แยก ไม่บวกยอดรวม)</p>`:""}
        ${C?`<div class="mt-1 flex items-center justify-end gap-1.5"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-extrabold">เกรด ${C.point.toFixed(1)}</span><span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${C.cls}">${C.label}</span></div>`:f>0?`<span class="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">ยังไม่สรุปเกรด (${re.length}/${ee.length} หัวข้อ)</span>`:""}
      </div>
    </div>`,fe=r=>{const u=pt[r.status]??pt.pending,P=r.class_score_columns,V=Tt(r.requested_date);return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
      <div class="flex items-start justify-between gap-2 mb-2">
        <div class="min-w-0">
          <p class="font-semibold text-gray-800 text-sm truncate">${r.request_type}</p>
          ${P?`<p class="text-[11px] text-gray-400 mt-0.5">${P.assignment_name}</p>`:""}
        </div>
        <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${u.cls}">${u.label}</span>
      </div>
      <div class="space-y-1 text-xs text-gray-500">
        <p>📅 ${ut(r.requested_date)}${r.requested_period_no?` · คาบ ${r.requested_period_no}`:""}${V?` · ${V}`:""}</p>
        ${r.reason?`<p>💬 ${r.reason}</p>`:""}
        ${r.teacher_comment?`<p class="${r.status==="approved"?"text-emerald-600":"text-red-500"}">👩‍🏫 ${r.teacher_comment}</p>`:""}
      </div>
      ${r.status==="pending"?`
        <button onclick="window._stuCancelRequest(${r.id}, ${t})"
          class="mt-3 text-xs text-red-400 hover:text-red-600 font-medium">✕ ยกเลิกคำร้อง</button>`:""}
    </div>`},He=()=>{const r=[],u=o.filter(gt);u.length>0&&r.push(`
        <button onclick="window._stuOpenClassTab(${t},'assignments')"
          class="w-full bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-center gap-3 text-left hover:border-indigo-300 transition">
          <span class="text-2xl flex-shrink-0">📚</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">งานที่ยังไม่ได้ส่ง</p>
            <p class="text-xs text-gray-400 mt-0.5">${u.length} งาน — แตะเพื่อดู/ส่งงาน</p>
          </div>
          <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">${u.length}</span>
        </button>`);const P=j.filter(v=>v.status==="pending");P.length>0&&P.forEach(v=>{const A=v.class_score_columns,ge=Tt(v.requested_date);r.push(`
          <div class="bg-white rounded-2xl border border-amber-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">⏳</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${v.request_type} — รอครูอนุมัติ</p>
              ${A?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${A.assignment_name}</p>`:""}
              <p class="text-xs text-amber-600 mt-0.5">📅 ${ut(v.requested_date)}${v.requested_period_no?` · คาบ ${v.requested_period_no}`:""}${ge?` · ${ge}`:""}</p>
            </div>
            <span class="flex-shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอดำเนินการ</span>
          </div>`)});const V=j.filter(v=>v.status==="approved"&&v.exam_attended==null);V.length>0&&V.forEach(v=>{const A=v.class_score_columns,ge=Tt(v.requested_date);r.push(`
          <div class="bg-white rounded-2xl border border-emerald-100 shadow-sm p-4 flex items-start gap-3">
            <span class="text-2xl flex-shrink-0">✅</span>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${v.request_type} — อนุมัติแล้ว รอสอบ</p>
              ${A?`<p class="text-xs text-gray-500 mt-0.5">หัวข้อ: ${A.assignment_name}</p>`:""}
              <p class="text-xs text-emerald-600 mt-0.5">📅 ${ut(v.requested_date)}${v.requested_period_no?` · คาบ ${v.requested_period_no}`:""}${ge?` · ${ge}`:""}</p>
              ${v.teacher_comment?`<p class="text-xs text-gray-400 mt-0.5">💬 ${v.teacher_comment}</p>`:""}
            </div>
          </div>`)}),W.forEach(v=>{const A=v.attempts.filter(g=>g.status==="submitted"||g.status==="terminated_violation").reduce((g,N)=>Math.max(g,N.score_pct??0),null),ge=v.attempts.length&&v.attempts[v.attempts.length-1].status==="terminated_violation"?v.attempts[v.attempts.length-1]:null,Re=v.attempts.find(g=>g.status==="in_progress"),Ve=v.attempts.filter(g=>g.status==="submitted"||g.status==="terminated_violation").length,l=v.status==="closed"&&v.makeupAccess&&Date.now()>=new Date(v.makeupAccess.opened_at).getTime()&&Date.now()<=new Date(v.makeupAccess.closes_at).getTime(),y=v.status==="closed"&&v.makeupAccess&&(l||Re),k=v.status==="started"||y;let E="",K="";v.status==="announced"?E='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">รอครูเริ่ม</span>':k&&S.has(v.id)?E='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✅ ยืนยันคะแนนสุดท้ายแล้ว</span>':k&&ge?E='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">🔒 ถูกล็อก — ติดต่อครูผู้สอน</span>':k&&Re?(E=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${y?"กำลังทำสอบชดเชย":"กำลังทำอยู่"}</span>`,K=`<button onclick="window._stuStartQuiz('${v.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">ทำต่อ →</button>`):k&&Ve>=v.max_attempts?E='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ทำครบจำนวนครั้งแล้ว</span>':k?(E=`<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full ${y?"bg-teal-50 text-teal-700 border border-teal-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${y?"เปิดสอบชดเชย":"เปิดสอบอยู่"}</span>`,K=`<button onclick="window._stuStartQuiz('${v.id}')" class="mt-2 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">เข้าสอบ →</button>`):v.status==="closed"&&(E='<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ปิดสอบแล้ว</span>'),r.push(`
        <div class="bg-white rounded-2xl border border-indigo-100 shadow-sm p-4 flex items-start gap-3">
          <span class="text-2xl flex-shrink-0">📝</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">${U(v.title)}</p>
            <p class="text-xs text-gray-400 mt-0.5">${v.num_questions} ข้อ${v.time_limit_minutes?` · ${v.time_limit_minutes} นาที`:""} · ทำได้ ${Ve}/${v.max_attempts} ครั้ง</p>
            ${A!=null?`<p class="text-xs text-indigo-600 font-bold mt-0.5">คะแนนล่าสุด: ${A.toFixed(1)}%</p>`:""}
            <div class="mt-1">${E}</div>
            ${K}
          </div>
        </div>`)});const X=[m.day1_date,m.day2_date,m.day3_date,m.day4_date,m.day5_date,m.day6_date].filter(Boolean),se=new Date;se.setHours(0,0,0,0);const ve=X.map(v=>{const A=new Date(v);return A.setHours(0,0,0,0),A}).filter(v=>v>=se).sort((v,A)=>v-A);if(ve.length>0){const v=ve[0],A=Math.round((v-se)/864e5),ge=A===0?"🔴 วันนี้!":A===1?"🟡 พรุ่งนี้":`⏰ อีก ${A} วัน`,Re=St[v.getDay()]??"";r.push(`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 flex items-center gap-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 flex flex-col items-center justify-center flex-shrink-0">
            <span class="text-xs text-emerald-600 font-bold">${Re}</span>
            <span class="text-lg font-extrabold text-emerald-700 leading-tight">${v.getDate()}</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800">📅 วันเรียนถัดไป</p>
            <p class="text-xs text-gray-400 mt-0.5">${ut(ba(v))}</p>
          </div>
          <span class="text-xs font-bold ${A===0?"text-red-500":A===1?"text-amber-500":"text-emerald-600"}">${ge}</span>
        </div>`)}const $e={general:{label:"ประกาศ",icon:"📢",bg:"bg-gray-50",border:"border-gray-200"},deadline:{label:"กำหนดส่งงาน/สอบ",icon:"⏰",bg:"bg-red-50",border:"border-red-200"},learning_doc:{label:"เอกสารประกอบการเรียน",icon:"📄",bg:"bg-blue-50",border:"border-blue-200"},exercise_doc:{label:"เอกสารแบบฝึกเพิ่มเติม",icon:"📝",bg:"bg-emerald-50",border:"border-emerald-200"},exam_prep:{label:"เอกสารแนวข้อสอบ",icon:"📋",bg:"bg-amber-50",border:"border-amber-200"}},Ye=v=>{if(!v)return"";const A=new Date(v),Re=A-new Date,Ve=Math.floor(Re/6e4),l=A.toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"});if(Re<0)return`<span class="text-red-500 font-bold text-xs">⛔ หมดเวลาแล้ว · ${l}</span>`;if(Ve<60)return`<span class="text-red-600 font-bold text-xs">🔴 อีก ${Ve} นาที · ${l}</span>`;const y=Math.floor(Ve/60);return y<24?`<span class="text-orange-500 font-semibold text-xs">🟠 อีก ${y} ชม. ${Ve%60} น. · ${l}</span>`:`<span class="text-amber-600 font-semibold text-xs">📅 อีก ${Math.floor(y/24)} วัน · ${l}</span>`};return F.length>0&&[...F].sort((v,A)=>(A.priority||0)-(v.priority||0)).forEach(v=>{const A=$e[v.ann_type]??$e.general,ge=v.ann_type==="deadline"&&v.deadline_at?Ye(v.deadline_at):"";r.push(`
          <div class="rounded-2xl border ${A.border} ${A.bg} p-4">
            <div class="flex items-start gap-3">
              <span class="text-xl flex-shrink-0">${A.icon}</span>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1 flex-wrap">
                  ${v.priority>0?'<span class="text-[10px] font-bold text-amber-600">📌 ปักหมุด</span>':""}
                  <span class="text-[10px] text-gray-500">${A.label}</span>
                </div>
                <p class="text-sm font-semibold text-gray-800">${v.title??""}</p>
                ${v.body?`<p class="text-xs text-gray-500 mt-1">${v.body}</p>`:""}
                ${ge?`<div class="mt-2">${ge}</div>`:""}
                ${v.file_url?`<a href="${v.file_url}" target="_blank" rel="noopener"
                  class="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:underline font-medium">
                  📎 เปิดไฟล์แนบ →</a>`:""}
              </div>
            </div>
          </div>`)}),`
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-bold text-gray-800">✅ ภารกิจ / สิ่งที่ต้องทำ</h2>
      </div>
      ${r.length?`<div class="space-y-3">${r.join("")}</div>`:`
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
          <p class="text-4xl mb-2">🎉</p>
          <p class="text-sm font-medium text-gray-500">ไม่มีรายการที่ต้องทำ</p>
          <p class="text-xs mt-1">ถ้าครูประกาศกำหนดสอบหรือแจ้งงานในรายวิชา ระบบจะแสดงพร้อมนับถอยหลังที่นี่</p>
        </div>`}`},De=()=>`
    <div class="flex items-center justify-between mb-3">
      <h2 class="font-bold text-gray-800">📊 สรุปคะแนน</h2>
      ${f>0?`<span class="text-xs text-gray-400">${T.toFixed(0)}% รวม</span>`:""}
    </div>
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-4">
      ${b.length===0?'<p class="px-4 py-8 text-center text-xs text-gray-300">ยังไม่มีคะแนน</p>':`<div>
            ${H(Ne,Ae,Qe,"bg-blue-50","📘 กลางภาค")}
            ${H(Ge,Fe,Pe,"bg-purple-50","📙 ปลายภาค")}
            ${H(Me,s,w,"bg-indigo-50","🔢 คะแนนสูตร")}
            ${Se.length?H(Se,Se.reduce((r,u)=>r+qe(u),0),0,"bg-amber-50","⭐ คะแนนพิเศษ (ไม่รวมเกรด)"):""}
          </div>`}
    </div>
    ${ye>0?`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
      <div class="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
        <h3 class="font-semibold text-gray-700 text-sm">📅 การเข้าเรียน</h3>
        ${oe!==null?`<span class="text-xs text-gray-400">${Ie}/${ye} คาบ · ${oe}%</span>`:""}
      </div>
      <div class="px-4 py-3 grid grid-cols-5 gap-1.5">
        ${D.map(r=>`
        <div class="flex flex-col items-center gap-0.5">
          <span class="text-[9px] text-gray-400">${r.session_number}</span>
          <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                       ${Os[r.status]??"bg-gray-50 text-gray-400"}">
            ${Hs[r.status]??"?"}
          </span>
        </div>`).join("")}
      </div>
    </div>`:""}`,ue=()=>`
    <button onclick="window._stuOpenRequest(${t})"
      class="w-full mb-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
             hover:bg-indigo-700 transition flex items-center justify-center gap-2">
      📝 ยื่นคำร้องสอบย้อนหลัง / ปรับคะแนน
    </button>
    <h2 class="font-bold text-gray-800 mb-3">ประวัติคำร้องในรายวิชานี้</h2>
    ${j.length?`<div class="space-y-3">${j.map(fe).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีคำร้องในรายวิชานี้</p>
      </div>`}`,je=r=>r?new Date(r).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"ไม่กำหนดส่ง",de=(r,u)=>r.due_at?new Date(u).getTime()>new Date(r.due_at).getTime():!1,Oe=r=>r.due_at?Date.now()>new Date(r.due_at).getTime():!1,ze=r=>{var se,ve;const u=r.mySubmission,P=(u==null?void 0:u.status)==="rejected",V=u?de(r,u.submitted_at):!1,X=!u&&Oe(r);return`<div class="bg-white rounded-2xl border ${P?"border-red-200":u?"border-emerald-100":X?"border-red-100":"border-gray-200"} shadow-sm p-4">
      <div class="flex items-start justify-between gap-2 mb-1.5">
        <p class="font-semibold text-gray-800 text-sm">${U(r.title)}</p>
        ${P?'<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">❌ ถูกตีกลับ ให้แก้ไข</span>':u?`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${V?"bg-amber-50 text-amber-700 border border-amber-200":"bg-emerald-50 text-emerald-700 border border-emerald-200"}">${V?"⏰ ส่งช้า":"✅ ส่งแล้ว"}</span>`:`<span class="flex-shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${X?"bg-red-50 text-red-700 border border-red-200":"bg-gray-50 text-gray-500 border border-gray-200"}">${X?"เลยกำหนดส่ง":"ยังไม่ส่ง"}</span>`}
      </div>
      ${r.description?`<p class="text-xs text-gray-500 mb-1.5">${U(r.description)}</p>`:""}
      <p class="text-xs text-gray-400 mb-2">📅 กำหนดส่ง: ${je(r.due_at)}</p>
      ${(se=r.attachment_urls)!=null&&se.length?`<div class="flex flex-wrap gap-1.5 mb-2">${r.attachment_urls.map($e=>`<a href="${U($e.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600">📎 ${U($e.name)}</a>`).join("")}</div>`:""}
      ${(ve=u==null?void 0:u.file_urls)!=null&&ve.length?`<div class="border-t border-gray-50 pt-2 mt-1"><p class="text-[10px] text-gray-400 mb-1">ไฟล์ที่ส่ง (${new Date(u.submitted_at).toLocaleString("th-TH",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})})</p>
        <div class="flex flex-wrap gap-1.5">${u.file_urls.map($e=>`<a href="${U($e.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700">📎 ${U($e.name)}</a>`).join("")}</div></div>`:""}
      ${wa(u)}
      ${u!=null&&u.teacher_feedback?P?`<div class="bg-red-50 border border-red-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-red-500 mb-0.5">❌ เหตุผลที่ถูกตีกลับ</p><p class="text-xs text-red-800">${U(u.teacher_feedback)}</p></div>`:`<div class="bg-indigo-50 border border-indigo-100 rounded-xl p-2.5 mt-2"><p class="text-[10px] font-bold text-indigo-500 mb-0.5">💬 คอมเมนต์จากครู</p><p class="text-xs text-indigo-800">${U(u.teacher_feedback)}</p></div>`:""}
      <button class="stu-submit-assign-btn mt-3 w-full py-2 rounded-xl text-xs font-bold ${P?"bg-red-600 text-white hover:bg-red-700":u?"bg-gray-100 text-gray-600 hover:bg-gray-200":"bg-indigo-600 text-white hover:bg-indigo-700"}" data-aid="${r.id}">${P?"📤 ส่งแก้ไขใหม่":u?"📤 ส่งใหม่ (แทนที่ของเดิม)":"📤 ส่งงาน"}</button>
    </div>`},z=n==="scores"?De():n==="requests"?ue():n==="assignments"?`
    <h2 class="font-bold text-gray-800 mb-3">📚 งานที่ได้รับมอบหมาย</h2>
    ${o.length?`<div class="space-y-3">${o.map(ze).join("")}</div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-8 text-center text-gray-300">
        <p class="text-4xl mb-2">📭</p>
        <p class="text-sm">ยังไม่มีงานที่ได้รับมอบหมายในวิชานี้</p>
      </div>`}`:He();Ee(`
    <button onclick="window._stuBackFromSubject()" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← ${window._stuFromTimetable?"ตารางเรียน":"รายวิชาอื่น"}</button>
    ${he()}
    ${B?`
    <div class="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 mb-4">
      <p class="text-[10px] font-bold text-indigo-500 uppercase tracking-wide">📘 สัปดาห์นี้ — สัปดาห์ที่ ${h}</p>
      <p class="text-sm font-bold text-indigo-700 mt-0.5">${U(B.topic)}</p>
      ${B.description?`<p class="text-xs text-indigo-400 mt-0.5">${U(B.description)}</p>`:""}
    </div>`:""}
    ${z}
  `),window._stuCancelRequest=async(r,u=t)=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await la(r),O("ยกเลิกคำร้องแล้ว","success"),window._stuOpenClassTab(u,"requests")}catch(P){O("ยกเลิกไม่สำเร็จ: "+Te(P),"error")}},window._stuStartQuiz=async r=>{try{const u=await ya(r,e.id).catch(()=>null);if(u&&u.status!=="in_progress"){window.location.href=`quiz-exam.html?attempt=${u.id}`;return}const P=await ha(r);window.location.href=`quiz-exam.html?attempt=${P.id}`}catch(u){O("เข้าสอบไม่สำเร็จ: "+Te(u),"error")}},document.querySelectorAll(".stu-submit-assign-btn").forEach(r=>{r.addEventListener("click",()=>{const u=o.find(P=>P.id===parseInt(r.dataset.aid,10));u&&le(u)})});function le(r){var P;(P=document.getElementById("stu-submit-modal"))==null||P.remove();const u=document.createElement("div");u.id="stu-submit-modal",u.className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4",u.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-3 animate-fade">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">📤 ส่งงาน — ${U(r.title)}</h3>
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
      </div>`,document.body.appendChild(u),u.addEventListener("click",V=>{V.target===u&&u.remove()}),u.querySelector("#ss-close").addEventListener("click",()=>u.remove()),u.querySelector("#ss-submit").addEventListener("click",async()=>{var se;const V=[...u.querySelector("#ss-files").files??[]];if(!V.length&&!r.mySubmission){O("เลือกไฟล์อย่างน้อย 1 ไฟล์ก่อนส่งนะ","warning");return}const X=u.querySelector("#ss-submit");X.disabled=!0,X.textContent="กำลังส่ง...";try{const ve=[];for(const Ye of V)ve.push(await Ss(Ye,`class-${t}/student-${e.id}`));const $e=ve.length?ve:((se=r.mySubmission)==null?void 0:se.file_urls)??[];await Ja(r.id,e.id,$e,u.querySelector("#ss-note").value.trim()||null),O("ส่งงานสำเร็จ ✅","success"),u.remove(),sr(e,t,"assignments")}catch(ve){O("ส่งงานไม่สำเร็จ: "+Te(ve),"error"),X.disabled=!1,X.textContent="ส่งงาน"}})}}async function rr(e){Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const t=await Rt(e.id).catch(()=>[]),n=`<button onclick="window._stuNav('subjects')"
    class="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm
           hover:bg-indigo-700 transition mb-4">
    + ยื่นคำร้องใหม่ (เลือกรายวิชาก่อน)
  </button>`;if(!t.length){Ee(`
      <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน</h2>
      ${n}
      <div class="text-center py-12 text-gray-300">
        <p class="text-4xl mb-3">📭</p>
        <p class="text-sm">ยังไม่มีคำร้อง</p>
      </div>`);return}Ee(`
    <h2 class="font-bold text-gray-800 mb-4">📝 คำร้องของฉัน <span class="text-sm font-normal text-gray-400">(${t.length} รายการ)</span></h2>
    ${n}
    <div class="space-y-3">
      ${t.map(a=>{var b,$;const i=pt[a.status]??pt.pending,m=a.classes,x=a.class_score_columns;return`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="min-w-0">
              <p class="font-semibold text-gray-800 text-sm truncate">${((b=m==null?void 0:m.master_subjects)==null?void 0:b.subject_name)??"—"}</p>
              <p class="text-[11px] text-gray-400 font-mono">${(($=m==null?void 0:m.master_subjects)==null?void 0:$.subject_code)??""}</p>
            </div>
            <span class="flex-shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border ${i.cls}">${i.label}</span>
          </div>
          <div class="space-y-1 text-xs text-gray-500">
            <p>📋 ประเภท: <span class="text-gray-700 font-medium">${a.request_type}</span></p>
            ${x?`<p>📝 หัวข้อ: <span class="text-gray-700">${x.assignment_name}</span></p>`:""}
            <p>📅 วันที่ขอสอบ: <span class="text-gray-700">${ut(a.requested_date)}</span>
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
  `),window._stuCancelRequest=async a=>{if(confirm("ยืนยันยกเลิกคำร้องนี้?"))try{await la(a),O("ยกเลิกคำร้องแล้ว","success"),rr(e)}catch(i){O("ยกเลิกไม่สำเร็จ: "+Te(i),"error")}}}async function Ea(e){Ee('<div class="text-center py-12 text-gray-400">กำลังโหลดข้อมูลแจ้งลา...</div>');let t;try{t=await bs(e.id)}catch(b){Ee(`<div class="rounded-2xl bg-white border border-red-100 p-5 text-sm text-red-600">โหลดรายการแจ้งลาไม่สำเร็จ: ${U(Te(b))}</div>`);return}const n={pending:"รอครูที่ปรึกษาตรวจ",approved:"ครูตรวจแล้ว · บันทึกเช็คชื่อ",rejected:"ไม่ผ่านการตรวจ",expired:"หมดอายุ · กรุณาส่งใหม่"},a={pending:"bg-amber-50 text-amber-700 border-amber-200",approved:"bg-emerald-50 text-emerald-700 border-emerald-200",rejected:"bg-red-50 text-red-600 border-red-200",expired:"bg-gray-100 text-gray-600 border-gray-200"},i={excused:"ก · ลากิจ",sick:"ป · ลาป่วย"},m=b=>b?new Date(`${b}T00:00:00`).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"}):"—";Ee(`<div class="max-w-2xl mx-auto space-y-4">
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
          <div><p class="font-bold text-gray-800">${i[b.leave_type]??"ลา"}</p><p class="mt-1 text-xs text-gray-500">${m(b.start_date)}${b.end_date!==b.start_date?` – ${m(b.end_date)}`:""}</p></div>
          <span class="rounded-full border px-2.5 py-1 text-[11px] font-semibold ${a[b.status]??""}">${n[b.status]??b.status}</span>
        </div>
        ${b.reason?`<p class="mt-2 whitespace-pre-wrap text-xs text-gray-600">${U(b.reason)}</p>`:""}
        ${b.teacher_comment?`<p class="mt-2 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">หมายเหตุครู: ${U(b.teacher_comment)}</p>`:""}
        <div class="mt-3 flex items-center justify-between gap-2">
          <button type="button" class="student-leave-proof text-xs font-semibold text-indigo-600 hover:text-indigo-800" data-proof-path="${U(b.proof_path??"")}" ${b.proof_path?"":"disabled"}>${b.proof_path?"เปิดใบลาที่แนบ":"ไฟล์หลักฐานถูกลบแล้ว"}</button>
          ${b.status==="approved"?`<span class="text-[11px] text-emerald-700">บันทึกสถานะเช็คชื่อแล้ว ${Number(b.attendance_rows_count)||0} รายการ</span>`:""}
        </div>
      </article>`).join(""):'<div class="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-400">ยังไม่มีรายการแจ้งลา</div>'}
    </section>
  </div>`);const x=document.getElementById("student-leave-form");x==null||x.addEventListener("submit",async b=>{b.preventDefault();const $=new FormData(x),D=x.querySelector('[type="submit"]'),Z=String($.get("start_date")??""),F=String($.get("end_date")??"");if(Z>F){O("วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่มลา","warning");return}D.disabled=!0,D.textContent="กำลังส่ง...";try{await gs(e,{leaveType:$.get("leave_type"),startDate:Z,endDate:F,reason:$.get("reason"),file:$.get("proof")}),O("ส่งใบลาให้ครูที่ปรึกษาตรวจแล้ว","success"),await Ea(e)}catch(W){O(`ส่งใบลาไม่สำเร็จ: ${Te(W)}`,"error"),D.disabled=!1,D.textContent="ส่งใบลา"}}),document.querySelectorAll(".student-leave-proof").forEach(b=>b.addEventListener("click",async()=>{try{await fs(b.dataset.proofPath)}catch($){O(`เปิดหลักฐานไม่สำเร็จ: ${Te($)}`,"error")}}))}async function Ar(e,t){var Ae,Fe,d;Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[n,a]=await Promise.all([kt(e.id).catch(()=>[]),Oa(e.id).catch(()=>0)]),i=n.find(s=>s.id===t);if(!i){Ee('<p class="text-center py-10 text-gray-400">ไม่พบรายวิชา</p>');return}if(a>=2){Ee(`
      <button onclick="window._stuOpenClassTab(${t},'requests')" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับ</button>
      <div class="bg-white rounded-2xl border border-red-100 shadow-sm p-6 text-center">
        <p class="text-4xl mb-3">🚫</p>
        <p class="font-bold text-red-700 text-base mb-2">ไม่สามารถยื่นคำร้องได้</p>
        <p class="text-sm text-gray-500">เนื่องจากผิดนัดสอบครบ <b class="text-red-600">2 ครั้ง</b> แล้ว</p>
        <p class="text-xs text-gray-400 mt-2">กรุณาติดต่อครูผู้สอนโดยตรง</p>
      </div>`);return}const m=a===1?`<div class="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-xs text-amber-700 font-medium">
         ⚠️ คุณผิดนัดสอบมาแล้ว 1 ครั้ง — หากผิดนัดอีก 1 ครั้ง จะไม่สามารถยื่นคำร้องได้อีก
       </div>`:"",x=i.master_subjects,b=x==null?void 0:x.teacher_id,$=x==null?void 0:x.teachers,D=b?($==null?void 0:$.full_name)??"ครูผู้สอน":"ครูผู้สอน",Z=String(D||"ค").trim().charAt(0).toUpperCase()||"ค",F=(e==null?void 0:e.main_room)||(e==null?void 0:e.religion_room)||i.class_name||"—";let W=null;const[o,p,S]=await Promise.all([za(t).catch(()=>[]),b?Ga(b,t).catch(s=>(W=s,[])):Promise.resolve([]),Qa().catch(()=>[])]),q=o.filter(s=>s.column_type!=="override"),h={};for(const s of p){h[`${s.day_of_week}_${s.period_no}`]=s;const w=s.span_periods??1;for(let _=1;_<w;_++)h[`${s.day_of_week}_${s.period_no+_}`]={...s,_secondary:!0}}const B=p.length>0;if(!B){Ee(`
      <button onclick="window._stuOpenClassTab(${t}, 'requests')"
        class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับคำร้อง</button>

      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
        <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
        <p class="text-xs text-gray-400 mb-5">${(x==null?void 0:x.subject_name)??""} · ${Xe(i.class_name)}</p>

        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center">
          <p class="text-3xl mb-2">📅</p>
          <p class="text-sm font-bold text-amber-800">ยังไม่สามารถยื่นคำร้องได้</p>
          <p class="mt-2 text-xs leading-relaxed text-amber-700">
            ${b?W?`ระบบอ่านตารางครูไม่สำเร็จ: ${W.message??W}`:"ครูผู้สอนยังไม่ได้สร้างตารางสอนในระบบ จึงยังไม่สามารถเลือกคาบว่างสำหรับขอสอบได้":"รายวิชานี้ยังไม่ได้ผูกข้อมูลครูผู้สอนในระบบ จึงยังไม่สามารถเปิดตารางครูได้"}
          </p>
          <p class="mt-2 text-xs text-amber-600">
            ${b?"กรุณาติดต่อครูผู้สอนหรือผู้ดูแลระบบ":"กรุณาติดต่อผู้ดูแลให้ตรวจการผูกครูประจำรายวิชา"}
          </p>
        </div>
      </div>
    `);return}const j="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white",I=j+" cursor-pointer";let G=null,ie=0;const pe=[{bg:"bg-emerald-100",text:"text-emerald-800"},{bg:"bg-indigo-100",text:"text-indigo-800"},{bg:"bg-amber-100",text:"text-amber-800"},{bg:"bg-rose-100",text:"text-rose-800"},{bg:"bg-cyan-100",text:"text-cyan-800"},{bg:"bg-violet-100",text:"text-violet-800"},{bg:"bg-lime-100",text:"text-lime-800"},{bg:"bg-orange-100",text:"text-orange-800"},{bg:"bg-pink-100",text:"text-pink-800"},{bg:"bg-teal-100",text:"text-teal-800"},{bg:"bg-green-100",text:"text-green-800"}],qe=(s,w,_=null)=>{const R=String(s??"").trim(),f=String(w??"").trim();return R&&f?`${R} — ${f}`:R||(_!=null?String(_):"")},Se=s=>{const w=pe[s%pe.length];return`${w.bg} ${w.text}`};let Me={};try{Me=JSON.parse(localStorage.getItem(`scheduleColors_${b??"x"}`)??"{}")}catch{}const Ne={};let Ge=0;p.forEach(s=>{const w=qe(s.subject_name,s.class_name,s.subject_id);if(!w||Ne[w]!=null)return;const _=Me[w]??Me[s.subject_id]??Me[s.subject_name],R=Number(_);Ne[w]=Number.isFinite(R)?R:Ge++});const Qe=(s=0)=>{const w=[0,1,2,3,4,5],_={0:"อาทิตย์",1:"จันทร์",2:"อังคาร",3:"พุธ",4:"พฤหัส",5:"ศุกร์"},R={0:"bg-red-50",1:"bg-yellow-50",2:"bg-pink-50",3:"bg-green-50",4:"bg-orange-50",5:"bg-purple-50"},f=Mt(s),T=new Date;T.setHours(0,0,0,0);const ee=w.map(me=>{const ye=f[me];return`<th class="border border-gray-100 px-3 py-2.5 text-center font-semibold text-gray-700 ${R[me]}">
        <p class="text-sm font-bold text-gray-700">${_[me]}</p>
        <p class="text-xs text-gray-400">${ye.getDate()}/${ye.getMonth()+1}</p>
      </th>`}).join(""),re=S.map(me=>{var _e,c;const ye=((_e=me.start_time)==null?void 0:_e.slice(0,5))??"",Ie=((c=me.end_time)==null?void 0:c.slice(0,5))??"",oe=w.map(C=>{const M=`${C}_${me.period_no}`,H=h[M];if(H!=null&&H._secondary)return"";const he=f[C]<T;if(!H)return`<td class="border border-gray-100 p-0" style="height:1px">
            <button type="button"
              data-period="${me.period_no}" data-day="${C}" data-week-offset="${s}"
              ${he?'disabled aria-disabled="true"':""}
              class="sched-period-btn group w-full h-full min-h-[52px] flex items-center justify-center
                     ${he?"bg-gray-50 text-gray-300 cursor-not-allowed":"bg-white hover:bg-indigo-50/30 transition-colors cursor-pointer text-indigo-300"}">
              <span class="${he?"opacity-100 text-[10px]":"opacity-0 group-hover:opacity-100 text-2xl"} transition">${he?"ล็อก":"＋"}</span>
            </button>
          </td>`;const fe=H.span_periods??1,He=qe(H.subject_name,H.class_name,H.subject_id),De=Ne[He]??0,ue=Se(De);return`<td class="border border-gray-100 p-0" style="height:1px" ${fe>1?`rowspan="${fe}"`:""}>
          <div class="w-full h-full ${ue} flex flex-col justify-center items-center
                      gap-0.5 px-2 py-2 text-center" style="min-height:52px">
            <p class="font-bold leading-tight text-xs break-words">${H.subject_name??"ไม่ว่าง"}</p>
            ${H.class_name?`<p class="text-[10px] opacity-80 leading-tight">${Xe(H.class_name)}</p>`:""}
            ${H.teacher_name?`<p class="text-[9px] opacity-55 leading-tight">${H.teacher_name}</p>`:""}
            ${fe>1?`<p class="text-[9px] opacity-40 mt-0.5">${fe} คาบ</p>`:""}
          </div>
        </td>`}).join("");return`<tr>
        <td class="border border-gray-100 px-3 py-2 text-center bg-gray-50 sticky left-0 z-10">
          <p class="font-bold text-gray-700">คาบ ${me.period_no}</p>
          <p class="text-[10px] text-gray-400">${ye}–${Ie}</p>
        </td>
        ${oe}
      </tr>`}).join("");return`
    <div class="overflow-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
      <table class="w-full min-w-[760px] border-collapse text-xs">
        <thead>
          <tr class="bg-gray-50">
            <th class="border border-gray-100 px-3 py-2.5 text-center bg-gray-50 text-gray-500 sticky left-0 z-20 w-24 font-medium">คาบ / เวลา</th>
            ${ee}
          </tr>
        </thead>
        <tbody>${re}</tbody>
      </table>
    </div>`},Pe=s=>{const w=Mt(s);return`${s===0?"สัปดาห์นี้":s===1?"สัปดาห์หน้า":`อีก ${s} สัปดาห์`} (${vt(w[0])} - ${vt(w[5])})`};if(Ee(`
    <button onclick="window._stuOpenClass(${t})" class="text-xs text-gray-400 hover:text-emerald-600 mb-3 flex items-center gap-1">← กลับรายวิชา</button>

    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5">
      <h2 class="font-bold text-gray-800 mb-1">📝 ยื่นคำร้อง</h2>
      <p class="text-xs text-gray-400 mb-3">${(x==null?void 0:x.subject_name)??""} · ${Xe(i.class_name)}</p>
      ${m}

      ${B?`
      <div id="schedule-first-gate" class="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
        <p class="text-sm font-bold text-emerald-800">เลือกคาบว่างของครูก่อน</p>
        <p class="mt-1 text-xs text-emerald-600">ระบบจะเปิดตารางสอนให้เลือกวันและคาบ แล้วค่อยกรอกข้อมูลคำร้องต่อ</p>
      </div>`:""}

      <form id="req-form" class="space-y-4 ${B?"hidden":""}">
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
            ${q.map(s=>`<option value="${s.id}">${s.assignment_name} (${s.assignment_type} · เต็ม ${s.max_score})</option>`).join("")}
          </select>
        </div>

        <!-- Schedule grid / manual date -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">วันและคาบที่ขอสอบ <span class="text-red-400">*</span></label>
          ${B?`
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
              <input type="date" id="req-date" class="${j}"
                min="${ba(new Date)}" required />
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1">คาบที่ขอสอบ</label>
              <select id="req-period-sel" class="${I}" required>
                <option value="">— เลือกคาบ —</option>
                ${S.map(s=>`<option value="${s.period_no}">คาบ ${s.period_no} (${s.start_time.slice(0,5)}–${s.end_time.slice(0,5)})</option>`).join("")}
              </select>
            </div>
          </div>
          `}
        </div>

        <!-- เหตุผล (แสดงเมื่อสอบย้อนหลัง) -->
        <div id="req-reason-wrap" class="hidden">
          <label class="block text-sm font-medium text-gray-700 mb-1.5">เหตุผลที่ขาดสอบ <span class="text-red-400">*</span></label>
          <textarea id="req-reason" rows="3" class="${j} resize-none"
            placeholder="ระบุเหตุผลที่ขาดสอบ..."></textarea>
        </div>

        <button type="submit" id="req-submit"
          class="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm
                 hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed">
          ยื่นคำร้อง
        </button>
      </form>
    </div>
    ${B?`
      <div id="teacher-schedule-modal" class="hidden fixed inset-0 z-[120] bg-black/50 p-4 items-center justify-center">
        <div class="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl p-5">
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="flex items-start gap-3 min-w-0">
              <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center overflow-hidden flex-shrink-0 font-bold shadow-sm">
                ${$!=null&&$.image_url?`<img src="${$.image_url}" class="w-full h-full object-cover" alt="รูปครูผู้สอน"/>`:`<span>${Z}</span>`}
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-gray-800">เลือกคาบว่างของครู</h3>
                <p class="text-xs text-gray-500 mt-0.5 truncate">${D} · ${(x==null?void 0:x.subject_name)??""}</p>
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
              ${[0,1,2,3,4].map(s=>`<option value="${s}">${Pe(s)}</option>`).join("")}
            </select>
          </div>
          <div id="schedule-grid-wrap">${Qe(0)}</div>
          <p class="text-[11px] text-gray-400 mt-3">ระบบจะนำวันของสัปดาห์ที่เลือกและคาบที่เลือกไปเติมในคำร้องให้อัตโนมัติ</p>
        </div>
      </div>`:""}
  `),document.querySelectorAll('input[name="req_type"]').forEach(s=>{s.addEventListener("change",()=>{var R;const w=document.getElementById("req-reason-wrap"),_=s.value==="สอบย้อนหลัง";w.classList.toggle("hidden",!_),(R=document.getElementById("req-reason"))==null||R.toggleAttribute("required",_)})}),B){const s=document.getElementById("teacher-schedule-modal");(Ae=document.getElementById("open-schedule-modal"))==null||Ae.addEventListener("click",()=>{s==null||s.classList.remove("hidden"),s==null||s.classList.add("flex")}),(Fe=document.getElementById("close-schedule-modal"))==null||Fe.addEventListener("click",()=>{var _;if(!G){(_=window._stuOpenClassTab)==null||_.call(window,t,"requests");return}s==null||s.classList.add("hidden"),s==null||s.classList.remove("flex")}),s==null||s.addEventListener("click",_=>{_.target===s&&G&&(s.classList.add("hidden"),s.classList.remove("flex"))});const w=()=>{document.querySelectorAll(".sched-period-btn:not([disabled])").forEach(_=>{_.addEventListener("click",()=>{var oe,_e;const R=parseInt(_.dataset.period),f=parseInt(_.dataset.day),T=parseInt(_.dataset.weekOffset??ie),re=Mt(T)[f];G={period_no:R,day_of_week:f,date:re,week_offset:T},document.getElementById("req-date").value=rt(re),document.getElementById("req-period-hidden").value=R;const me=document.getElementById("period-summary"),ye=document.getElementById("period-summary-text");me==null||me.classList.remove("hidden"),ye&&(ye.textContent=`คาบ ${R} วัน${St[f]??""} ${vt(re)}`);const Ie=document.getElementById("schedule-picker-label");Ie&&(Ie.textContent=`เลือกคาบ ${R} วัน${St[f]??""} ${vt(re)} แล้ว`),(oe=document.getElementById("schedule-first-gate"))==null||oe.classList.add("hidden"),(_e=document.getElementById("req-form"))==null||_e.classList.remove("hidden"),document.querySelectorAll(".sched-period-btn").forEach(c=>{c.classList.toggle("ring-2",c===_),c.classList.toggle("ring-emerald-500",c===_),c.classList.toggle("bg-emerald-200",c===_)}),s==null||s.classList.add("hidden"),s==null||s.classList.remove("flex")})})};w(),(d=document.getElementById("schedule-week-select"))==null||d.addEventListener("change",_=>{ie=parseInt(_.target.value||"0");const R=document.getElementById("schedule-grid-wrap");R&&(R.innerHTML=Qe(ie)),w()}),setTimeout(()=>{s==null||s.classList.remove("hidden"),s==null||s.classList.add("flex")},80)}document.getElementById("req-form").addEventListener("submit",async s=>{var re,me,ye,Ie,oe;s.preventDefault();const w=document.getElementById("req-submit"),_=(re=document.querySelector('input[name="req_type"]:checked'))==null?void 0:re.value,R=document.getElementById("req-col").value,f=((me=document.getElementById("req-reason"))==null?void 0:me.value.trim())||null,T=(ye=document.getElementById("req-date"))==null?void 0:ye.value,ee=B?(Ie=document.getElementById("req-period-hidden"))==null?void 0:Ie.value:(oe=document.getElementById("req-period-sel"))==null?void 0:oe.value;if(!_||!R||!T||!ee){if(O("กรุณากรอกข้อมูลให้ครบ","warning"),B&&!ee){O("กรุณาเลือกคาบว่างจากตารางครู","warning");const _e=document.getElementById("teacher-schedule-modal");_e==null||_e.classList.remove("hidden"),_e==null||_e.classList.add("flex")}return}if(_==="สอบย้อนหลัง"&&!f){O("กรุณาระบุเหตุผล","warning");return}w.disabled=!0,w.textContent="กำลังยื่น...";try{await Va({student_id:e.id,class_id:t,assignment_id:parseInt(R),request_type:_,requested_date:T,requested_period_no:parseInt(ee),reason:_==="สอบย้อนหลัง"?f:null,status:"pending"}),O("ยื่นคำร้องสำเร็จ ✅","success"),window._stuOpenClassTab(t,"requests")}catch(_e){O("ยื่นไม่สำเร็จ: "+Te(_e),"error")}finally{w.disabled=!1,w.textContent="ยื่นคำร้อง"}})}async function Pr(e,t,n){var ie,pe,qe,Se,Me,Ne,Ge,Qe,Pe,Ae,Fe;const a={mint:{name:"มิ้นต์",bg:"#ecfdf5",border:"#a7f3d0",ink:"#065f46",accent:"#10b981"},rose:{name:"ชมพู",bg:"#fff1f2",border:"#fecdd3",ink:"#9f1239",accent:"#e11d48"},ocean:{name:"ฟ้า",bg:"#eff6ff",border:"#bfdbfe",ink:"#1e40af",accent:"#3b82f6"},violet:{name:"ม่วง",bg:"#f5f3ff",border:"#ddd6fe",ink:"#5b21b6",accent:"#8b5cf6"},amber:{name:"ส้ม",bg:"#fffbeb",border:"#fde68a",ink:"#92400e",accent:"#f59e0b"},slate:{name:"เทา",bg:"#f8fafc",border:"#cbd5e1",ink:"#334155",accent:"#64748b"}};let i=Xa(e==null?void 0:e.profile_id),m=!1,x=a[i==null?void 0:i.theme_color]?i.theme_color:"mint",b=(i==null?void 0:i.profile_image_path)||null,$=e.image_url||null;const D=Za(e==null?void 0:e.profile_id)?Promise.resolve(null):es().catch(()=>null),Z=(async()=>{if(!(e!=null&&e.can_scan_prayer))return null;try{const{data:d,error:s}=await Ue.rpc("prayer_equipment_access");if(!(!s&&(d==null?void 0:d.can_borrow)===!0))return{enabled:!1};const{data:_,error:R}=await Ue.rpc("prayer_equipment_my_loans"),f=!R&&(_||[]).find(T=>["borrowed","return_pending"].includes(T.status));return{enabled:!0,action:(f==null?void 0:f.status)==="borrowed"?"คืนเครื่องสแกนละหมาด":(f==null?void 0:f.status)==="return_pending"?"ติดตามการคืนเครื่องสแกนละหมาด":"ยืมคืนเครื่องสแกนละหมาด",description:(f==null?void 0:f.status)==="borrowed"?"ถ่ายรูปอุปกรณ์เพื่อส่งคืนเครื่องสแกน":(f==null?void 0:f.status)==="return_pending"?"ส่งหลักฐานแล้ว รอผู้ดูแลยืนยันรับคืน":"สำหรับนักเรียนที่ได้รับสิทธิ์สแกนเท่านั้น"}}catch{return{enabled:!1}}})(),F=d=>$?`<img id="${d}" src="${lt($)}" alt="รูปโปรไฟล์ของฉัน" class="h-full w-full object-cover"/>`:`<span id="${d}" style="background:${a[x].accent}" class="flex h-full w-full items-center justify-center select-none text-3xl font-bold text-white">${lt((e.full_name??"น").charAt(0))}</span>`,W=()=>`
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
      </div>`;Ee(`
    <h2 class="font-bold text-gray-800 mb-4">👤 โปรไฟล์ของฉัน</h2>
    <div id="stu-profile-card" style="background:${a[x].bg};border-color:${a[x].border};color:${a[x].ink}" class="rounded-2xl border shadow-md p-4 mb-4 flex flex-col gap-4 relative overflow-hidden min-h-[15rem]">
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
          <div class="h-24 w-[72px] flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm">${F("stu-edit-profile-photo")}</div>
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
            ${Object.entries(a).map(([d,s])=>`
              <button type="button" data-profile-theme="${d}" aria-pressed="${x===d}" aria-label="ธีม${s.name}" style="border-color:${x===d?s.accent:"#e5e7eb"}" class="relative min-w-0 rounded-xl border-2 bg-white p-2 text-left transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-400">
                <span class="block rounded-lg border p-2" style="background:${s.bg};border-color:${s.border}">
                  <span class="block h-5 rounded-md" style="background:${s.accent}"></span>
                  <span class="mt-1.5 block h-2.5 rounded-md" style="background:${s.ink}"></span>
                </span>
                <span class="mt-1.5 block truncate text-xs font-semibold text-gray-800">${s.name}</span>
                <span data-theme-check class="${x===d?"":"hidden"} absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold text-white" style="background:${s.accent}" aria-hidden="true">✓</span>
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

    ${W()}

    <button id="stu-logout-btn"
      class="w-full py-3.5 rounded-2xl bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold text-sm
             shadow-md shadow-red-200/60 transition flex items-center justify-center gap-2">
      🚪 ออกจากระบบ
    </button>

    <p class="text-center text-[10px] text-gray-300 mt-4 leading-relaxed">
      พัฒนาโดย <span class="text-gray-400 font-medium">KruHambalWaji</span><br/>
      ปพ.5 ออนไลน์ © 2026 v${qa}
    </p>
  `,n);const o=document.getElementById("stu-profile-edit-modal"),p=()=>n===void 0||n===window._pp5StudentNavigationToken,S=()=>{if(!p())return;const d=document.getElementById("stu-profile-card");if(!d)return;const s=a[x];d.style.background=s.bg,d.style.borderColor=s.border,d.style.color=s.ink;for(const w of["stu-profile-photo","stu-edit-profile-photo"]){const _=document.getElementById(w);_&&($?_.outerHTML=F(w):_.tagName==="SPAN"&&(_.style.background=s.accent))}o==null||o.querySelectorAll("[data-profile-theme]").forEach(w=>{const _=w.dataset.profileTheme===x;w.setAttribute("aria-pressed",String(_)),w.style.borderColor=_?s.accent:"#e5e7eb";const R=w.querySelector("[data-theme-check]");R==null||R.classList.toggle("hidden",!_),_&&R&&(R.style.background=s.accent)})};b&&Gt(e==null?void 0:e.profile_id,b).then(d=>{!d||!p()||b!==(i==null?void 0:i.profile_image_path)||($=d,S())}).catch(()=>{}),D.then(async d=>{if(!(!d||m||!p())){if(i=d,x=a[d.theme_color]?d.theme_color:"mint",b=d.profile_image_path||null,$=d.profile_image_url||e.image_url||null,b){const s=await Gt(e==null?void 0:e.profile_id,b).catch(()=>null);s&&p()?$=s:d.profile_image_url&&fetch(d.profile_image_url).then(w=>w.ok?w.blob():null).then(w=>{!w||!p()||m||b!==d.profile_image_path||Qt(e==null?void 0:e.profile_id,d.profile_image_path,w).catch(()=>{})}).catch(()=>{})}S()}}).catch(()=>{}),Z.then(d=>{var w;if(!(d!=null&&d.enabled)||!p())return;const s=document.getElementById("stu-prayer-equipment-slot");s&&(s.innerHTML=`<button id="btn-stu-prayer-equipment" type="button" class="flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left text-emerald-900 shadow-sm transition hover:bg-emerald-100 active:scale-[0.99]"><span class="flex min-w-0 items-center gap-3"><span class="text-2xl" aria-hidden="true">📦</span><span><span class="block text-sm font-bold">${d.action}</span><span class="mt-0.5 block text-xs text-emerald-800">${d.description}</span></span></span><span class="text-xl" aria-hidden="true">›</span></button>`,(w=s.querySelector("#btn-stu-prayer-equipment"))==null||w.addEventListener("click",()=>{var _;return(_=window._stuNav)==null?void 0:_.call(window,"prayer_equipment")}))}).catch(()=>{}),(ie=document.getElementById("btn-stu-my-certificates-profile"))==null||ie.addEventListener("click",()=>_a(e)),(pe=document.getElementById("btn-stu-face-enrollment"))==null||pe.addEventListener("click",async d=>{const s=d.currentTarget;s.disabled=!0;try{const{openPrayerFaceEnrollmentFlow:w}=await $t(async()=>{const{openPrayerFaceEnrollmentFlow:_}=await import("./prayer-face-enrollment-flow-DiqCZVPS.js");return{openPrayerFaceEnrollmentFlow:_}},__vite__mapDeps([4,1,5,6]));await w(e,{source:"student_profile"})}catch(w){O(w.message||"เปิดหน้าลงทะเบียนใบหน้าไม่สำเร็จ","error")}finally{p()&&(s.disabled=!1)}});const q=document.getElementById("btn-stu-edit-profile"),h=()=>{o==null||o.classList.add("hidden"),o==null||o.classList.remove("flex"),o==null||o.setAttribute("aria-hidden","true"),q==null||q.focus()};q==null||q.addEventListener("click",()=>{var d;o==null||o.classList.remove("hidden"),o==null||o.classList.add("flex"),o==null||o.setAttribute("aria-hidden","false"),(d=document.getElementById("btn-close-stu-profile-edit"))==null||d.focus()}),(qe=document.getElementById("btn-close-stu-profile-edit"))==null||qe.addEventListener("click",h),(Se=document.getElementById("btn-done-stu-profile-edit"))==null||Se.addEventListener("click",h),o==null||o.addEventListener("click",d=>{d.target===o&&h()}),o==null||o.addEventListener("keydown",d=>{d.key==="Escape"&&h()}),(Me=document.getElementById("stu-profile-photo-button"))==null||Me.addEventListener("click",()=>{var d;return(d=document.getElementById("stu-profile-photo-input"))==null?void 0:d.click()}),(Ne=document.getElementById("stu-profile-photo-input"))==null||Ne.addEventListener("change",async d=>{var R;const s=(R=d.currentTarget.files)==null?void 0:R[0];if(!s)return;const w=document.getElementById("stu-profile-photo-button"),_=b;w.disabled=!0,w.textContent="กำลังบันทึกรูป…";try{const f=await ts(s);try{await Vt({profileImagePath:f})}catch(T){throw await Wt(f).catch(()=>{}),T}b=f,$=URL.createObjectURL(s),Qt(e==null?void 0:e.profile_id,f,s).catch(()=>{}),m=!0;for(const T of["stu-profile-photo","stu-edit-profile-photo"]){const ee=document.getElementById(T);ee&&(ee.outerHTML=F(T))}_&&_!==f&&await Wt(_).catch(()=>{}),O("เปลี่ยนรูปโปรไฟล์แล้ว","success")}catch(f){O(`เปลี่ยนรูปไม่สำเร็จ: ${Te(f)}`,"error")}finally{w.disabled=!1,w.textContent="เปลี่ยนรูปโปรไฟล์",d.currentTarget.value=""}}),document.querySelectorAll("[data-profile-theme]").forEach(d=>d.addEventListener("click",async()=>{const s=d.dataset.profileTheme;if(!a[s]||s===x)return;const w=x;d.disabled=!0;try{await Vt({themeColor:s}),m=!0,x=s;const _=document.getElementById("stu-profile-card");_.style.background=a[s].bg,_.style.borderColor=a[s].border,_.style.color=a[s].ink;for(const R of["stu-profile-photo","stu-edit-profile-photo"]){const f=document.getElementById(R);(f==null?void 0:f.tagName)==="SPAN"&&(f.style.background=a[s].accent)}o==null||o.querySelectorAll("[data-profile-theme]").forEach(R=>{const f=R.dataset.profileTheme===s;R.setAttribute("aria-pressed",String(f)),R.style.borderColor=f?a[s].accent:"#e5e7eb";const T=R.querySelector("[data-theme-check]");T==null||T.classList.toggle("hidden",!f),f&&T&&(T.style.background=a[s].accent)}),O(`เปลี่ยนธีมเป็น${a[s].name}แล้ว`,"success")}catch(_){x=w,O(`บันทึกสีไม่สำเร็จ: ${Te(_)}`,"error")}finally{d.disabled=!1}})),(Ge=document.getElementById("btn-stu-attendance-checkin"))==null||Ge.addEventListener("click",()=>Fs(e)),(Qe=document.getElementById("btn-stu-leave-request"))==null||Qe.addEventListener("click",()=>Ea(e)),(Pe=document.getElementById("btn-stu-contact-admin"))==null||Pe.addEventListener("click",()=>{var d;(d=window._openFeedbackWidget)==null||d.call(window)}),(Ae=document.getElementById("btn-stu-pw-reset"))==null||Ae.addEventListener("click",()=>{B()});function B(){var s;(s=document.getElementById("pw-choice-modal"))==null||s.remove();const d=document.createElement("div");d.id="pw-choice-modal",d.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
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
      </div>`,document.body.appendChild(d),d.addEventListener("click",w=>{w.target===d&&d.remove()}),d.querySelector("#pwc-cancel").addEventListener("click",()=>d.remove()),d.querySelector("#pwc-self").addEventListener("click",()=>{d.remove(),I()}),d.querySelector("#pwc-admin").addEventListener("click",()=>{d.remove(),j(e)})}function j(d){var Ie;(Ie=document.getElementById("stu-password-reset-request-modal"))==null||Ie.remove();const s=document.createElement("div");s.id="stu-password-reset-request-modal",s.className="fixed inset-0 z-[500] overflow-y-auto bg-white sm:flex sm:items-center sm:justify-center sm:bg-black/60 sm:p-4",s.innerHTML=`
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
      </div>`,document.body.appendChild(s);let w="self",_=d;const R=s.querySelector("[data-request-code]"),f=s.querySelector("[data-request-preview]"),T=s.querySelector("[data-request-warning]"),ee=s.querySelector("[data-request-result]"),re=s.querySelector("[data-request-submit]"),me=()=>{const oe=_;if(!oe){f.classList.add("hidden"),f.innerHTML="";return}const _e=oe.image_url||oe.photo_url;f.classList.remove("hidden"),f.innerHTML=`<div class="flex items-center gap-3">${_e?`<img src="${U(_e)}" alt="" class="h-16 w-14 rounded-xl border border-gray-200 object-cover">`:`<div class="grid h-16 w-14 place-items-center rounded-xl bg-indigo-50 font-bold text-indigo-600">${U((oe.full_name||"?").charAt(0))}</div>`}<div><p class="font-bold text-gray-800">${U(oe.full_name||"")}</p><p class="text-sm text-gray-500">${U(oe.student_code||"")} · ${U(oe.main_room||oe.religion_room||"—")}</p></div></div>`},ye=oe=>{w=oe,s.querySelectorAll("[data-request-kind]").forEach(_e=>{const c=_e.dataset.requestKind===oe;_e.className=`rounded-xl border px-3 py-3 text-sm font-semibold ${c?"border-indigo-300 bg-indigo-50 text-indigo-700":"border-gray-200 text-gray-500"}`}),oe==="self"?(_=d,R.value=d.student_code||"",R.readOnly=!0,T.textContent="ครูจะรีเซ็ตรหัสของคุณหลังตรวจสอบตัวตนต่อหน้า และจะแจ้งรหัสชั่วคราวให้คุณโดยตรง",s.querySelector("[data-request-search]").classList.add("hidden")):(_=null,R.value="",R.readOnly=!1,T.textContent="คุณต้องพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาด้วยตนเอง ครูจะยืนยันความยินยอมก่อนรีเซ็ต และจะบอกรหัสใหม่กับเพื่อนโดยตรง",s.querySelector("[data-request-search]").classList.remove("hidden")),ee.classList.add("hidden"),me()};s.querySelectorAll("[data-request-kind]").forEach(oe=>oe.addEventListener("click",()=>ye(oe.dataset.requestKind))),s.querySelector("[data-request-close]").addEventListener("click",()=>s.remove()),s.querySelector("[data-request-search]").addEventListener("click",async()=>{const oe=R.value.trim();if(!oe){O("กรุณากรอกรหัสนักเรียนของเพื่อน","warning");return}try{if(_=await Nt(oe),!_)throw new Error("ไม่พบนักเรียนรหัสนี้");me()}catch(_e){O(Te(_e)||"ค้นหานักเรียนไม่สำเร็จ","error")}}),re.addEventListener("click",async()=>{if(!_||R.value.trim()!==String(_.student_code)){O(w==="friend"?"กรุณาค้นหาเพื่อนก่อนส่งคำขอ":"ตรวจสอบรหัสนักเรียนไม่สำเร็จ","warning");return}re.disabled=!0,re.textContent="กำลังส่งคำขอ...";try{await ys(R.value,w),ee.className="rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-800",ee.textContent=w==="friend"?"ส่งคำขอแล้ว กรุณาพาเพื่อนเจ้าของบัญชีมาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและความยินยอม":"ส่งคำขอแล้ว กรุณามาพบครูที่ปรึกษาเพื่อยืนยันตัวตนและรับรหัสชั่วคราว",ee.classList.remove("hidden"),re.textContent="ส่งคำขอแล้ว"}catch(oe){O(`ส่งคำขอไม่สำเร็จ: ${Te(oe)}`,"error"),re.disabled=!1,re.textContent="ส่งคำขอให้ครูที่ปรึกษา"}}),ye("self")}function I(){var s;(s=document.getElementById("self-pw-modal"))==null||s.remove();const d=document.createElement("div");d.id="self-pw-modal",d.className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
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
      </div>`,document.body.appendChild(d),d.addEventListener("click",w=>{w.target===d&&d.remove()}),d.querySelector("#self-pw-close").addEventListener("click",()=>d.remove()),d.querySelector("#btn-stu-save-pw").addEventListener("click",async()=>{const w=d.querySelector("#btn-stu-save-pw"),_=d.querySelector("#stu-new-pw").value,R=d.querySelector("#stu-new-pw-confirm").value,f=d.querySelector("#stu-pw-msg"),T=(ee,re)=>{f.className=`text-xs text-center py-2.5 rounded-xl ${re?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,f.textContent=ee,f.classList.remove("hidden")};if(!_||_.length<6){T("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",!0);return}if(_!==R){T("รหัสผ่านทั้งสองช่องไม่ตรงกัน",!0);return}w.disabled=!0,w.textContent="กำลังบันทึก...",f.classList.add("hidden");try{const{error:ee}=await Ue.auth.updateUser({password:_});if(ee)throw ee;T("เปลี่ยนรหัสผ่านสำเร็จแล้ว ✅",!1),d.querySelector("#stu-new-pw").value="",d.querySelector("#stu-new-pw-confirm").value=""}catch(ee){T("ไม่สำเร็จ: "+Te(ee),!0)}finally{w.disabled=!1,w.textContent="บันทึกรหัสผ่านใหม่"}})}(Fe=document.getElementById("stu-logout-btn"))==null||Fe.addEventListener("click",()=>{var s;(s=document.getElementById("stu-logout-confirm"))==null||s.remove();const d=document.createElement("div");d.id="stu-logout-confirm",d.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",d.innerHTML=`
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
      </div>`,document.body.appendChild(d),d.querySelector("#stu-logout-cancel").addEventListener("click",()=>d.remove()),d.addEventListener("click",w=>{w.target===d&&d.remove()}),d.querySelector("#stu-logout-confirm-btn").addEventListener("click",t)}),document.getElementById("btn-show-my-leave").addEventListener("click",()=>{Ht(e)});const G=()=>{var s,w;(s=document.getElementById("qr-request-confirm"))==null||s.remove(),(w=document.getElementById("qr-request-existing"))==null||w.remove();const d=document.createElement("div");d.id="qr-request-existing",d.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <h3 class="text-base font-bold text-gray-800">คุณเคยแจ้งขอทำบัตรแล้ว</h3>
        <p class="text-sm text-gray-600 leading-relaxed">กรุณารอแอดมินดำเนินการ และติดตามข้อความตอบกลับในหน้าข้อความเพื่อมารับ QR Code</p>
        <div class="flex gap-2">
          <button id="qr-request-existing-close" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
          <button id="qr-request-existing-messages" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ไปที่ข้อความ</button>
        </div>
      </div>`,document.body.appendChild(d),d.addEventListener("click",_=>{_.target===d&&d.remove()}),d.querySelector("#qr-request-existing-close").addEventListener("click",()=>d.remove()),d.querySelector("#qr-request-existing-messages").addEventListener("click",()=>{var _;d.remove(),(_=window._openFeedbackWidget)==null||_.call(window,void 0,void 0,"history")})};document.getElementById("btn-request-qr-card").addEventListener("click",async()=>{var s;try{if(await Ot(e.id)){G();return}}catch(w){O("ตรวจสอบคำขอเดิมไม่สำเร็จ: "+Te(w),"error");return}(s=document.getElementById("qr-request-confirm"))==null||s.remove();const d=document.createElement("div");d.id="qr-request-confirm",d.className="fixed inset-0 z-[210] flex items-center justify-center p-4 bg-black/50",d.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 text-center space-y-4 animate-fade">
        <div class="text-4xl">🎫</div>
        <p class="text-sm text-gray-700 leading-relaxed">ต้องการแจ้งขอทำบัตร QR Code ใหม่จริงๆ ใช่ไหม?<br><span class="text-xs text-gray-400">แอดมิน/ครูจะพิมพ์บัตรให้แล้วนัดให้มารับที่ห้องธุรการ</span></p>
        <div class="flex gap-2">
          <button id="qr-request-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="qr-request-ok" class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold bg-pink-600 hover:bg-pink-700">ยืนยัน</button>
        </div>
      </div>`,document.body.appendChild(d),d.addEventListener("click",w=>{w.target===d&&d.remove()}),d.querySelector("#qr-request-cancel").addEventListener("click",()=>d.remove()),d.querySelector("#qr-request-ok").addEventListener("click",async()=>{const w=d.querySelector("#qr-request-ok");w.disabled=!0,w.textContent="กำลังส่ง...";try{if(await Ot(e.id)){G();return}await Ta({studentId:e.id,profileId:e.profile_id,senderName:e.full_name}),Ma({title:"🎫 มีคำขอทำบัตร QR Code ใหม่",body:`${e.full_name||"นักเรียน"} (${e.student_code||""}) แจ้งขอทำบัตร QR Code`,url:"teacher.html?view=student-qr-print&tab=requests"}),d.remove(),O("แจ้งขอทำบัตรแล้ว รอแอดมิน/ครูดำเนินการนะครับ 🙏","success")}catch(_){if((_==null?void 0:_.code)==="23505"||String((_==null?void 0:_.message)??"").includes("QR_REISSUE_REQUEST_ALREADY_OPEN")){G();return}w.disabled=!1,w.textContent="ยืนยัน",O("ส่งไม่สำเร็จ: "+Te(_),"error")}})}),document.getElementById("btn-show-my-qr").addEventListener("click",async()=>{var c;const d=window._pp5SystemCfg??await dt().catch(()=>({})),s=parseInt(d.studentQrDailyLimit||"3",10),w=parseInt(d.studentQrExpirySeconds||"60",10),_=`qr_generation_logs_${e.id}`,R=rt(new Date);let f=JSON.parse(localStorage.getItem(_)||"null");if((!f||f.date!==R)&&(f={date:R,count:0}),f.count>=s){O(`คุณสร้าง QR Code ครบโควต้า ${s} ครั้งของวันนี้แล้ว ⚠️`,"warning");return}f.count+=1,localStorage.setItem(_,JSON.stringify(f)),(c=document.getElementById("student-qr-modal"))==null||c.remove();const T=document.createElement("div");T.id="student-qr-modal",T.className="fixed inset-0 z-[300] bg-white flex flex-col items-center justify-center p-6 animate-fade",T.innerHTML=`
      <div class="text-center w-full max-w-sm">
        <div class="mb-5">
          <h3 class="text-2xl font-bold text-gray-800">🎫 QR Code ของฉัน</h3>
          <p class="text-sm font-semibold text-emerald-600 mt-1">${e.full_name}</p>
          <p class="text-xs text-gray-400 mt-0.5">รหัส: ${e.student_code} · ห้อง: ${Xe(e.main_room)}</p>
        </div>
        
        <div class="relative w-64 h-64 mx-auto mb-6 bg-gray-50 border border-gray-100 rounded-3xl flex items-center justify-center shadow-inner">
          <canvas id="student-qr-canvas" class="w-56 h-56 object-contain"></canvas>
        </div>

        <div class="mb-8 px-4">
          <div class="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden mb-2.5">
            <div id="qr-timer-bar" class="bg-emerald-500 h-full w-full transition-all duration-1000 ease-linear"></div>
          </div>
          <p class="text-xs font-semibold text-gray-500">QR Code จะหมดอายุและปิดตัวลงใน <span id="qr-timer-sec" class="text-emerald-600 font-bold text-sm">${w}</span> วินาที</p>
          <p class="text-[10px] text-gray-400 mt-1">(สิทธิ์การสร้างวันนี้เหลือ: ${s-f.count} / ${s} ครั้ง)</p>
        </div>

        <button id="btn-close-qr" class="w-full py-3.5 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          ✕ ปิดหน้าจอ
        </button>
      </div>`,document.body.appendChild(T);const ee=T.querySelector("#student-qr-canvas"),re=Math.floor(Date.now()/1e3),me=`SQ:${e.student_code}:${re}`;try{await ks.toCanvas(ee,me,{width:220,margin:1.5,color:{dark:"#111827",light:"#FFFFFF"}})}catch(C){console.error("Failed to draw QR Code:",C),O("สร้าง QR Code ไม่สำเร็จ","error"),T.remove();return}let ye=w;const Ie=T.querySelector("#qr-timer-bar"),oe=T.querySelector("#qr-timer-sec"),_e=setInterval(()=>{ye-=1,oe&&(oe.textContent=ye),Ie&&(Ie.style.width=`${ye/w*100}%`),ye<=0&&(clearInterval(_e),T.remove(),O("QR Code หมดอายุและปิดตัวลงแล้ว ⏱","info"))},1e3);T.querySelector("#btn-close-qr").addEventListener("click",()=>{clearInterval(_e),T.remove()})})}const nr={safe:{border:"border-emerald-400",badgeBg:"bg-emerald-50",badgeText:"text-emerald-700",label:"🟢 ปกติ"},warning:{border:"border-amber-400",badgeBg:"bg-amber-50",badgeText:"text-amber-700",label:"🟠 เสี่ยง"},danger:{border:"border-red-500",badgeBg:"bg-red-50",badgeText:"text-red-700",label:"🔴 โดนตัดสิทธิ์"}};function Ht(e){var a;(a=document.getElementById("student-leave-modal"))==null||a.remove();const t=document.createElement("div");t.id="student-leave-modal",t.className="fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 border-transparent transition-colors",t.innerHTML=`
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
  `,document.body.appendChild(t);const n=()=>{t._leaveTimer&&clearInterval(t._leaveTimer),t.remove()};t.querySelector("#btn-leave-modal-close").addEventListener("click",n),lr(e,t)}function or(e,t){e.querySelectorAll(".leave-tab-btn").forEach(n=>{const a=n.dataset.leaveTab===t;n.className=`leave-tab-btn flex-1 py-3 text-sm font-bold border-b-2 transition ${a?"text-indigo-600 border-indigo-600":"text-gray-400 border-transparent hover:text-gray-600"}`})}async function lr(e,t){const n=t.querySelector("#student-leave-body");let a="permit";try{const[i,m,x]=await Promise.all([ma(e.id),ms(e.id),ua(e.id)]),b=m.filter(o=>o.status==="overdue").length,$=b>=3?"danger":b>=1?"warning":"safe",D=nr[$],Z=()=>{var S,q,h,B;let o="";const p=x.map(j=>{var G,ie,pe;const I=((ie=(G=j.classes)==null?void 0:G.master_subjects)==null?void 0:ie.subject_name)||((pe=j.classes)==null?void 0:pe.class_name)||"ห้องเรียน";return`<div class="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-3">
          <div class="min-w-0"><p class="text-xs font-bold text-indigo-800">🕒 รอครูอนุมัติ · ${U(I)}</p>
            <p class="mt-1 text-[11px] text-indigo-600">คำขอจองโควต้าไว้แล้ว ระบบเรียงคิวตามเวลาที่ส่ง</p></div>
          <button type="button" data-cancel-pending-room-leave="${U(j.id)}" class="shrink-0 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100">ยกเลิกคิว</button>
        </div>`}).join("");if(i){const j=((q=(S=i.classes)==null?void 0:S.master_subjects)==null?void 0:q.subject_name)||((h=i.classes)==null?void 0:h.class_name)||"—";o=`
          <div id="student-leave-active-card" class="rounded-2xl border border-amber-200 bg-amber-50 p-4 transition-colors">
            <div class="flex items-center justify-between mb-1">
              <span id="student-leave-active-label" class="text-xs font-bold text-amber-700">🚪 กำลังออกนอกห้องอยู่</span>
              <span id="student-leave-active-timer" class="font-mono text-sm font-extrabold text-amber-700">--:--</span>
            </div>
            <p id="student-leave-active-detail" class="text-xs text-amber-800">${U(j)} · เหตุผล: ${U(i.reason)}</p>
            <p id="student-leave-active-teacher" class="text-[11px] text-amber-600 mt-1">ครูผู้อนุญาต: ${U(((B=i.teachers)==null?void 0:B.full_name)||"—")}</p>
          </div>
        `}return`
        <div class="rounded-2xl ${D.badgeBg} border ${D.border} px-4 py-3 flex items-center justify-between">
          <div>
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">สถานะปัจจุบัน</p>
            <p class="text-sm font-extrabold ${D.badgeText} mt-0.5">${D.label}</p>
          </div>
          <div class="text-right">
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">เลยเวลา/ไม่กลับ</p>
            <p class="text-sm font-extrabold ${D.badgeText} mt-0.5">${b}/3 ครั้ง</p>
          </div>
        </div>
        ${p}
        ${o}
        <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 leading-relaxed">
          ⚠️ <strong>ข้อควรระวัง:</strong> เมื่อได้รับอนุญาตออกนอกห้องแล้ว นักเรียนต้อง<strong>กลับเข้าห้องให้ทันเวลาที่กำหนดทุกครั้ง</strong>
          หากไม่กลับเข้าห้อง หรือกลับไม่ทันเวลา สะสมครบ <strong>3 ครั้ง</strong> จะถูก<strong>ระงับสิทธิ์การขออนุญาตออกนอกห้อง</strong>
          และระบบจะ<strong>หักคะแนนความประพฤติ</strong>ในระบบดูแลนักเรียน
        </div>
        <button type="button" id="btn-student-room-leave-request" ${i?"disabled":""}
          class="w-full rounded-2xl px-4 py-3 text-sm font-bold text-white shadow-sm transition ${i?"bg-gray-300 cursor-not-allowed":"bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]"}">
          📝 ขออนุญาตออกจากห้อง
        </button>
      `},F=()=>`
        <div>
          <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ประวัติการขอออกนอกห้องทั้งหมด</p>
          <div class="rounded-2xl border border-gray-100 overflow-hidden">
            ${m.length?m.map(p=>{var j,I,G;const S=((I=(j=p.classes)==null?void 0:j.master_subjects)==null?void 0:I.subject_name)||((G=p.classes)==null?void 0:G.class_name)||"—",q=p.status==="active"?"🚪 กำลังออก":p.status==="overdue"?"⛔ เลยเวลา":"✅ กลับแล้ว",h=p.status==="active"?"text-amber-600":p.status==="overdue"?"text-red-600":"text-emerald-600",B=new Date(p.created_at).toLocaleString("th-TH",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"});return`
              <div class="px-3 py-2.5 border-b border-gray-50 last:border-0">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-gray-700">${U(S)}</span>
                  <span class="text-[10px] font-bold ${h}">${q}</span>
                </div>
                <p class="text-[11px] text-gray-400 mt-0.5">${B} · ${U(p.reason)} · ${p.allowed_duration} นาที</p>
              </div>
            `}).join(""):'<p class="text-xs text-gray-400 text-center py-6">ยังไม่มีประวัติการขอออกนอกห้อง</p>'}
          </div>
        </div>
      `,W=()=>{var o;if(n.innerHTML=a==="permit"?Z():F(),or(t,a),t.className=`fixed inset-0 z-[300] bg-white flex flex-col animate-fade border-8 transition-colors ${a==="permit"?D.border:"border-transparent"}`,a==="permit"&&i){const p=n.querySelector("#student-leave-active-card"),S=n.querySelector("#student-leave-active-label"),q=n.querySelector("#student-leave-active-timer"),h=n.querySelector("#student-leave-active-detail"),B=n.querySelector("#student-leave-active-teacher"),j=()=>{const I=$s(i.created_at,i.allowed_duration);q&&(q.textContent=I.timerText),I.isOverdue&&p&&!p.classList.contains("bg-red-50")&&(p.classList.remove("border-amber-200","bg-amber-50"),p.classList.add("border-red-200","bg-red-50","animate-pulse"),S&&(S.textContent="⛔ เลยเวลา",S.classList.replace("text-amber-700","text-red-700")),q&&q.classList.replace("text-amber-700","text-red-700"),h&&h.classList.replace("text-amber-800","text-red-800"),B&&B.classList.replace("text-amber-600","text-red-600")),I.isBeyondLimit&&p&&p.classList.remove("animate-pulse")};j(),t._leaveTimer=setInterval(j,1e3)}(o=n.querySelector("#btn-student-room-leave-request"))==null||o.addEventListener("click",()=>{dr(e,t)}),n.querySelectorAll("[data-cancel-pending-room-leave]").forEach(p=>p.addEventListener("click",async()=>{p.disabled=!0;try{await pa(p.dataset.cancelPendingRoomLeave),O("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success"),t._leaveTimer&&clearInterval(t._leaveTimer),t.remove(),Ht(e)}catch(S){p.disabled=!1,O(Te(S)||"ยกเลิกคำขอไม่สำเร็จ","error")}}))};t.querySelectorAll(".leave-tab-btn").forEach(o=>{o.addEventListener("click",()=>{t._leaveTimer&&clearInterval(t._leaveTimer),a=o.dataset.leaveTab,W()})}),W()}catch(i){n.innerHTML=`<p class="text-xs text-red-500 text-center py-6">โหลดข้อมูลไม่สำเร็จ: ${U(Te(i))}</p>`}}async function dr(e,t){var i,m;(i=document.getElementById("student-room-leave-request-modal"))==null||i.remove();const n=document.createElement("div");n.id="student-room-leave-request-modal",n.className="fixed inset-0 z-[360] flex items-center justify-center bg-black/50 p-4",n.innerHTML=`
    <section class="max-h-[85dvh] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
      <header class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div><h3 class="font-bold text-gray-800">📝 ขออนุญาตออกจากห้อง</h3><p class="mt-1 text-xs text-gray-500">คำขอจะจองโควต้าไว้ตามลำดับที่ส่ง</p></div>
        <button type="button" data-room-leave-close class="rounded-full px-3 py-2 text-2xl leading-none text-gray-400">×</button>
      </header>
      <div data-room-leave-classes class="max-h-[65dvh] space-y-3 overflow-y-auto p-4"><p class="py-6 text-center text-sm text-gray-400">กำลังตรวจสอบคาบเรียน...</p></div>
    </section>`,document.body.append(n),(m=n.querySelector("[data-room-leave-close]"))==null||m.addEventListener("click",()=>n.remove());const a=n.querySelector("[data-room-leave-classes]");try{const[{linked:x=[]},b,$,D]=await Promise.all([ca(e.id),ua(e.id),ma(e.id),dt().catch(()=>({}))]);if($){a.innerHTML='<p class="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">ขณะนี้คุณได้รับอนุญาตให้ออกจากห้องอยู่แล้ว</p>';return}const Z=new Date,F=Z.getHours()*60+Z.getMinutes(),W=x.filter(p=>{var j,I,G,ie,pe;if(D.academicYear&&Number((j=p.cls)==null?void 0:j.academic_year)!==Number(D.academicYear)||D.semester&&Number((I=p.cls)==null?void 0:I.semester)!==Number(D.semester))return!1;const S=String(((G=p.period)==null?void 0:G.start_time)??"").slice(0,5).split(":").map(Number),q=String(((ie=p.actualEndPeriod)==null?void 0:ie.end_time)??((pe=p.period)==null?void 0:pe.end_time)??"").slice(0,5).split(":").map(Number);if(S.length!==2||q.length!==2||!S.every(Number.isFinite)||!q.every(Number.isFinite))return!1;const h=S[0]*60+S[1],B=q[0]*60+q[1];return F>=h&&F<B});if(!W.length){a.innerHTML='<p class="rounded-2xl bg-gray-50 p-4 text-center text-sm leading-relaxed text-gray-600">ไม่พบคาบเรียนที่กำลังสอนในขณะนี้ กรุณาส่งคำขอระหว่างคาบเรียนที่มีตารางสอนในระบบ</p>';return}const o=await Promise.all(W.map(async p=>{var pe,qe;const S=p.cls;if(!(S!=null&&S.id))return"";const q=await ps(S.id),h=b.find(Se=>Number(Se.class_id)===Number(S.id)),B=((pe=S.master_subjects)==null?void 0:pe.subject_name)||S.class_name||"ห้องเรียน",j=Number(q.pending)||0,I=Number(q.active)||0,G=q.can_request===!0&&!h,ie=h?"ยกเลิกคำขอที่รออยู่":G?"ส่งคำขอและเข้าคิว":"โควต้าถูกจองครบแล้ว";return`<article class="rounded-2xl border border-gray-200 p-4">
        <div class="flex items-start justify-between gap-3">
          <div><p class="font-bold text-gray-800">${U(B)}</p><p class="mt-1 text-xs text-gray-500">คาบ ${U(((qe=p.sched)==null?void 0:qe.period_no)??"")} · ห้อง ${U(S.class_name??"—")}</p></div>
          <span class="whitespace-nowrap rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">ออก ${I} · รอ ${j} / ${Number(q.max_active)||0}</span>
        </div>
        ${h?'<p class="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">คำขอของคุณอยู่ในคิวแล้ว ครูจะพิจารณาตามลำดับที่ส่ง</p>':""}
        <button type="button" data-room-leave-action data-class-id="${Number(S.id)}" data-request-id="${U((h==null?void 0:h.id)??"")}" ${!G&&!h?"disabled":""}
          class="mt-3 w-full rounded-xl px-4 py-2.5 text-xs font-bold transition ${h?"border border-gray-200 bg-white text-gray-700 hover:bg-gray-50":G?"bg-indigo-600 text-white hover:bg-indigo-700":"cursor-not-allowed bg-gray-100 text-gray-400"}">${ie}</button>
      </article>`}));a.innerHTML=o.filter(Boolean).join("")||'<p class="text-center text-sm text-gray-500">ไม่พบข้อมูลห้องเรียนในคาบนี้</p>',a.querySelectorAll("[data-room-leave-action]").forEach(p=>p.addEventListener("click",async()=>{p.disabled=!0;try{p.dataset.requestId?(await pa(p.dataset.requestId),O("ยกเลิกคำขอแล้ว คืนโควต้าให้คิวเรียบร้อย","success")):(await xs(Number(p.dataset.classId)),O("ส่งคำขอเข้าคิวแล้ว รอครูพิจารณา","success")),n.remove(),t._leaveTimer&&clearInterval(t._leaveTimer),t.remove(),Ht(e)}catch(S){O(Te(S)||"ดำเนินการไม่สำเร็จ กรุณาลองใหม่","error"),p.disabled=!1}}))}catch(x){a.innerHTML=`<p class="rounded-2xl bg-red-50 p-4 text-sm text-red-700">ตรวจสอบคิวไม่สำเร็จ: ${U(Te(x))}</p>`}}const ir="311508971789-1uqrf0e36knhlp2epsdfk34e12820ef8.apps.googleusercontent.com",cr="https://isupghduywzqbmnjgtip.supabase.co/functions/v1/google-oauth-redirect";let _t=null;function mr(){return _t||(_t=new Promise((e,t)=>{var a,i;if((i=(a=window.google)==null?void 0:a.accounts)!=null&&i.id){e();return}const n=document.createElement("script");n.src="https://accounts.google.com/gsi/client",n.async=!0,n.defer=!0,n.onload=()=>e(),n.onerror=()=>t(new Error("โหลดสคริปต์ Google ไม่สำเร็จ")),document.head.appendChild(n)}),_t)}function Rr(){var a;(a=document.getElementById("stu-email-link-modal"))==null||a.remove();const e=document.createElement("div");e.id="stu-email-link-modal",e.className="fixed inset-0 z-[210] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6",e.innerHTML=`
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
    </div>`,document.body.appendChild(e);const t=(i,m)=>{const x=e.querySelector("#sel-msg");x.className=`text-xs text-center py-2.5 rounded-xl ${m?"bg-red-50 text-red-600":"bg-emerald-50 text-emerald-700"}`,x.textContent=i,x.classList.remove("hidden")},n=async(i,m,x)=>{m&&(m.disabled=!0);try{await da(i),t(`เชื่อมอีเมล ${i} สำเร็จแล้ว ✅`,!1),setTimeout(()=>e.remove(),1200)}catch(b){t("ไม่สำเร็จ: "+Te(b),!0),m&&(m.disabled=!1,m.textContent=x)}};mr().then(()=>{window.google.accounts.id.initialize({client_id:ir,ux_mode:"redirect",login_uri:cr}),window.google.accounts.id.renderButton(e.querySelector("#sel-google-btn"),{type:"standard",theme:"outline",size:"large",text:"continue_with",width:300})}).catch(()=>{e.querySelector("#sel-google-status").textContent="ไม่สามารถโหลดปุ่ม Google ได้ในขณะนี้ — พิมพ์อีเมลด้านล่างแทนได้เลยครับ",e.querySelector("#sel-google-status").classList.remove("hidden")}),e.querySelector("#sel-later").addEventListener("click",()=>e.remove()),e.addEventListener("click",i=>{i.target===e&&e.remove()}),e.querySelector("#sel-save").addEventListener("click",async()=>{const i=e.querySelector("#sel-save"),m=e.querySelector("#sel-email").value.trim(),x=e.querySelector("#sel-email-confirm").value.trim();if(!m||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){t("กรุณากรอกอีเมลให้ถูกต้อง",!0);return}if(m!==x){t("อีเมลทั้งสองช่องไม่ตรงกัน",!0);return}i.textContent="กำลังบันทึก...",await n(m,i,"เชื่อมอีเมล")})}async function Fr(e){try{await da(e),O(`เชื่อมอีเมล ${e} สำเร็จแล้ว ✅`,"success")}catch(t){O("เชื่อมอีเมลไม่สำเร็จ: "+Te(t),"error")}}const aa={success:{male:"prayer-scan-success.wav",female:"prayer-scan-success-female.wav"},error:{male:"prayer-scan-error.wav",female:"prayer-scan-error-female.wav"},duplicate:{male:"prayer-scan-duplicate.wav",female:"prayer-scan-duplicate-female.wav"}},sa={};function st(e="success",t=null){try{const n=aa[e]?e:"error",a=t==="หญิง"?"female":"male",i=`${n}_${a}`;let m=sa[i];if(!m){const x="/pp5online/";m=new Audio(`${x}sounds/${aa[n][a]}`),sa[i]=m}m.currentTime=0,m.volume=1,m.play().catch(x=>console.warn("Play scan sound failed:",x))}catch(n){console.error("Play scan sound failed",n)}}function Pt(e,t){const a=ka(t==null?void 0:t.semester_start,[]).find(i=>i.days.some(m=>m.ds===e));return a?a.n:1}async function Hr(e,t={}){var Re,Ve;if((t==null?void 0:t.prayerType)==="asr"){const{renderAsrPrayerView:l}=await $t(async()=>{const{renderAsrPrayerView:y}=await import("./asr-prayer.js_v_10.22-Dc2wGmqy.js");return{renderAsrPrayerView:y}},__vite__mapDeps([7,1,5,8,9,0,2,3]));return l(document.getElementById("stu-content"),e,{onBack:()=>{var y;return(y=window._stuNav)==null?void 0:y.call(window,"overview")}})}const{authorizedByCouncil:n=!1,onBack:a=null}=t,i=e;window._lastSuccessFeedbackHTML="",Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6 text-emerald-500" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const[m,x]=await Promise.all([dt().catch(()=>({})),Fa().catch(()=>[])]);window._pp5SystemCfg=m;let b=!1;if(n)b=!0;else if(e.student_code)b=Sa(e,m);else if(e.teacher_code){const l=(m.prayerScannerTeachers||"").split(/[\s,]+/).map(k=>k.trim()).filter(Boolean);let y=null;try{const k=await Ue.from("profiles").select("role").eq("id",e.profile_id).maybeSingle();y=(k==null?void 0:k.data)??null}catch{}b=l.includes(e.teacher_code)||e.staff_type==="แอดมิน"||e.position==="admin"||(y==null?void 0:y.role)==="admin"}if(!b){Ee(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานระบบสแกนนี้</p>
        <p class="text-xs mt-1">ติดต่อผู้ดูแลระบบเพื่อขอสิทธิ์ใช้งาน</p>
      </div>`);return}const $=!!e.teacher_code,D=!$&&$a(e,m),Z=Ft(m,D);if(!$&&!bt(m,D)){Ee(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <div class="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-100 text-3xl">
          🕌
        </div>
        <h3 class="font-extrabold text-gray-800 text-base mb-1">นอกช่วงเวลาบันทึกกิจกรรมละหมาด</h3>
        <p class="text-xs text-gray-500 leading-relaxed">
          ระบบสแกนเปิดให้บันทึกเวลาเฉพาะช่วงเวลา <b>${Z.startLabel} น. ถึง ${Z.endLabel} น.</b> เท่านั้น<br>
          (ยกเว้นคุณครูที่สามารถเข้าใช้งานได้ตลอดเวลา)
        </p>
        <button id="scanner-btn-back-restricted" class="mt-6 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs rounded-xl active:scale-95 transition-all shadow-sm">
          ← กลับหน้าหลัก
        </button>
      </div>`),(Re=document.getElementById("scanner-btn-back-restricted"))==null||Re.addEventListener("click",()=>{a?a():window._stuNav("overview")});return}const F=document.querySelector("nav.safe-area-bottom");F&&F.classList.add("hidden");const W=document.getElementById("sidebar"),o=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(W&&W.classList.add("hidden"),o&&o.classList.remove("md:ml-64"),window._activePrayerScannerState){try{window._activePrayerScannerState.faceStop&&window._activePrayerScannerState.faceStop(),window._activePrayerScannerState.html5Qrcode&&window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{})}catch{}window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)}window._activePrayerScannerState={html5Qrcode:null,focusInterval:null,syncInterval:null,countdownInterval:null,faceStop:null},window._syncedStudentIdsToday||(window._syncedStudentIdsToday=new Set);const p=rt(new Date);let S=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");S=S.filter(l=>l.check_date===p),localStorage.setItem("prayer_scan_history_today",JSON.stringify(S)),S.forEach(l=>window._syncedStudentIdsToday.add(l.student_id));let q=localStorage.getItem("prayer_scan_input_mode")||"camera",h=localStorage.getItem("prayer_scan_device_mode")||"single";const B=zs(e),j=localStorage.getItem("prayer_scan_active_location");let I=B.some(l=>l.id===j)?j:((Ve=B[0])==null?void 0:Ve.id)||"musolla_male",G=localStorage.getItem("prayer_scan_record_status")||"pray",ie=!1,pe=null,qe=!1,Se=!1,Me=null,Ne=null,Ge=null,Qe=!1,Pe=0,Ae=!1,Fe=!1,d="server-cache",s=[],w=null,_=null,R="",f="";const T=new Map,ee=new Set,re=new Set,me=new Map,ye=new Map,Ie=new Map,oe=new Map,_e=localStorage.getItem(It)==="local"?"local":"server-cache";let c=localStorage.getItem("prayer_scan_result_columns")==="one"?"one":"two";const C="/pp5online/prayer-scanner-amanah.png";function M(){var Le,Ke,et,Je,ce,Q;const l=rt(new Date),y=Pt(l,m),k=B.map(L=>`
      <option value="${L.id}" ${I===L.id?"selected":""}>${L.icon} ${L.label}${L.detail?` (${L.detail})`:""}</option>
    `).join(""),E=B.map(L=>`
      <option value="${L.id}">${L.icon} ${L.label}${L.detail?` (${L.detail})`:""}</option>
    `).join(""),K=`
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
            <img id="scanner-amanah-poster" src="${C}" alt="นาซีฮัทถึงนักเรียนแกนนำผู้รับผิดชอบการสแกนละหมาด"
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
              ${E}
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

      <div id="scanner-countdown-panel" class="${$?"bg-indigo-50 border-indigo-100 text-indigo-700":"bg-emerald-50 border-emerald-100 text-emerald-800"} rounded-3xl border-2 px-5 py-5 mb-5 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 text-center sm:text-left shadow-md transition-colors">
        <div class="min-w-0">
          <p class="text-xs font-extrabold uppercase tracking-wider opacity-80">${$?"สิทธิ์คุณครู":D?"สิทธิ์ประธาน/รองประธาน":"สิทธิ์นักเรียนแกนนำ"}</p>
          <p id="scanner-window-label" class="text-sm font-bold mt-1">${$?"คุณครูเข้าใช้งานได้ตลอดเวลา":`ช่วงสแกน ${Z.startLabel} - ${Z.endLabel} น.`}</p>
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
              <button id="opt-input-camera" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${q==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📷 ใช้กล้อง
              </button>
              <button id="opt-input-gun" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${q==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                🔌 ปืนยิงสแกน
              </button>
            </div>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">โหมดจอแสดงผล</label>
            <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
              <button id="opt-device-single" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${h==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📱 เครื่องเดียว
              </button>
              <button id="opt-device-dual" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${h==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}">
                📡 แยกสองเครื่อง
              </button>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📍 จุดพื้นที่สแกนปัจจุบัน (Active Location)</label>
          <select id="opt-active-location" class="w-full text-xs font-bold bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500">
            ${k}
          </select>
        </div>

        ${e.gender==="หญิง"||e.teacher_code?`
        <div class="border-t border-gray-100 pt-3 mb-3">
          <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">📝 สถานะบันทึกเมื่อสแกน (Record Status)</label>
          <div class="flex rounded-xl bg-gray-100 p-0.5 border border-gray-200/50">
            <button id="opt-status-pray" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${G==="pray"?"bg-emerald-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}">
              🟢 ละหมาดปกติ
            </button>
            <button id="opt-status-usor" class="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${G==="usor"?"bg-purple-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}">
              🟣 บันทึกอูโซร
            </button>
          </div>
        </div>
        `:""}

        <!-- iPad Monitor Display Link -->
        <div id="dual-monitor-link-area" class="mt-3.5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-3 ${h==="dual"?"":"hidden"}">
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
      <div id="scanner-view-camera" class="relative overflow-hidden bg-slate-950 rounded-3xl w-full max-w-sm mx-auto aspect-square border border-slate-800 shadow-inner flex flex-col items-center justify-center p-0 mb-4 ${q==="camera"?"":"hidden"}">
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

      <div id="prayer-face-camera-controls" class="mx-auto mb-4 w-full max-w-sm ${q==="camera"?"":"hidden"}">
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

      <div id="scanner-view-gun" class="border border-dashed border-gray-300 bg-white rounded-3xl py-12 px-6 text-center shadow-sm mb-4 transition-all relative ${q==="gun"?"":"hidden"}">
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
        <p class="text-[10px] text-gray-400 mt-1.5">ใช้เฉพาะกรณีสแกนไม่ติดหรือ QR Code หาย จำกัด ${(()=>{const L=parseInt(m.prayerManualEntryMonthlyLimit??"2",10);return Number.isFinite(L)?Math.max(0,L):2})()} ครั้ง/เดือน/คน</p>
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
    `,g=document.getElementById("stu-content")||document.getElementById("main-content");g&&(g.innerHTML=`<div class="w-full max-w-2xl mx-auto px-4 sm:px-6 py-4 pb-6 animate-fade">${K}</div>`),document.getElementById("scanner-btn-back").addEventListener("click",()=>{De(),window._activePrayerScannerState&&(window._activePrayerScannerState.focusInterval&&clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.syncInterval&&clearInterval(window._activePrayerScannerState.syncInterval),window._activePrayerScannerState.countdownInterval&&clearInterval(window._activePrayerScannerState.countdownInterval)),F&&F.classList.remove("hidden");const L=document.getElementById("sidebar"),xe=document.querySelector(".md\\:ml-64")||document.querySelector("body > div.md\\:ml-64");if(L&&L.classList.remove("hidden"),xe&&xe.classList.add("md:ml-64"),a){a();return}e.teacher_code?$t(async()=>{const{renderPrayerAdmin:Be}=await import("./views-BhfWRJae.js").then(nt=>nt.M);return{renderPrayerAdmin:Be}},__vite__mapDeps([10,5,0,1,2,3,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,9,6,28,29,30,31,32,33,34,35,36,37])).then(({renderPrayerAdmin:Be})=>{Be(e)}):window._stuNav("overview")}),document.getElementById("opt-input-camera").addEventListener("click",()=>{H("camera")}),document.getElementById("opt-input-gun").addEventListener("click",()=>{H("gun")}),(Le=document.getElementById("prayer-face-start"))==null||Le.addEventListener("click",le),(Ke=document.getElementById("prayer-face-match-mode"))==null||Ke.addEventListener("change",L=>{const xe=L.currentTarget.value==="local"?"local":"server-cache";localStorage.setItem(It,xe)}),(et=document.getElementById("prayer-face-stop"))==null||et.addEventListener("click",()=>r()),(Je=document.getElementById("prayer-face-fullscreen-exit"))==null||Je.addEventListener("click",()=>r()),document.getElementById("opt-device-single").addEventListener("click",()=>{ne("single")}),document.getElementById("opt-device-dual").addEventListener("click",()=>{ne("dual")}),document.getElementById("btn-open-monitor").addEventListener("click",()=>{window.open("/pp5online/prayer-monitor.html","_blank")}),document.getElementById("btn-manual-sync").addEventListener("click",()=>{A()});const N=document.getElementById("scanner-manual-code-input"),Y=document.getElementById("btn-submit-manual-scan"),te=()=>{const L=N==null?void 0:N.value.trim();if(!L){O("กรุณากรอกรหัสนักเรียน","warning"),N==null||N.focus();return}N.value="",X(L,{inputMethod:"manual"})};Y==null||Y.addEventListener("click",te),N==null||N.addEventListener("keydown",L=>{L.key==="Enter"&&(L.preventDefault(),te())});const J=document.getElementById("opt-active-location"),we=document.getElementById("scanner-location-modal-select");let be="";const tt=L=>{const xe=document.getElementById("btn-confirm-scanner-location");xe&&(xe.disabled=!L,xe.className=L?"w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-lg shadow-emerald-200/60 active:scale-95 transition":"w-full py-3 rounded-2xl bg-gray-300 text-white text-sm font-extrabold shadow-sm cursor-not-allowed transition")},Ce=(L,{toast:xe=!1}={})=>{B.some(Be=>Be.id===L)&&(I=L,localStorage.setItem("prayer_scan_active_location",I),J&&(J.value=I),xe&&O("เปลี่ยนจุดสแกนปัจจุบันสำเร็จ","info"))};J==null||J.addEventListener("change",L=>{Ce(L.target.value,{toast:!0}),q==="gun"&&setTimeout(()=>{const xe=document.getElementById("scanner-gun-input");xe&&!Se&&xe.focus()},350)}),J==null||J.addEventListener("input",L=>{Ce(L.target.value)});const We=()=>{be=(we==null?void 0:we.value)||"",be&&Ce(be),tt(!!be)};we==null||we.addEventListener("change",We),we==null||we.addEventListener("input",We),(e.gender==="หญิง"||e.teacher_code)&&(document.getElementById("opt-status-pray").addEventListener("click",()=>{he("pray")}),document.getElementById("opt-status-usor").addEventListener("click",()=>{he("usor")}));const at=()=>{if(!qe){if(!$&&!bt(m,D)){V();return}qe=!0,v(),fe(),q==="camera"?He():u()}},Ze=()=>{const L=document.getElementById("scanner-location-modal");if(!L){at();return}be="",we&&(we.value=""),tt(!1),L.classList.remove("hidden"),L.classList.add("flex")};(ce=document.getElementById("btn-confirm-scanner-location"))==null||ce.addEventListener("click",()=>{var L;if(!be){O("กรุณาเลือกจุดสแกนก่อนเปิดระบบ","warning");return}Ce(be),(L=document.getElementById("scanner-location-modal"))==null||L.remove(),at()}),v();const ae=document.getElementById("scanner-amanah-modal");ae?(Q=document.getElementById("btn-ack-scanner-amanah"))==null||Q.addEventListener("click",()=>{ae.remove(),Ze()}):Ze()}function H(l){var y;l!==q&&(r({restartQR:!1}),q=l,localStorage.setItem("prayer_scan_input_mode",l),l==="camera"?(P(),document.getElementById("scanner-view-gun").classList.add("hidden"),document.getElementById("scanner-view-camera").classList.remove("hidden"),He()):(De(),document.getElementById("scanner-view-camera").classList.add("hidden"),document.getElementById("scanner-view-gun").classList.remove("hidden"),u()),document.getElementById("opt-input-camera").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${l==="camera"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-input-gun").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${l==="gun"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,(y=document.getElementById("prayer-face-camera-controls"))==null||y.classList.toggle("hidden",l!=="camera"))}function ne(l){if(l===h)return;h=l,localStorage.setItem("prayer_scan_device_mode",l);const y=document.getElementById("dual-monitor-link-area");l==="dual"?y.classList.remove("hidden"):y.classList.add("hidden"),document.getElementById("opt-device-single").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${l==="single"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`,document.getElementById("opt-device-dual").className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${l==="dual"?"bg-white text-emerald-700 shadow-sm":"text-gray-500"}`}function he(l){if(l===G)return;G=l,localStorage.setItem("prayer_scan_record_status",l);const y=document.getElementById("opt-status-pray"),k=document.getElementById("opt-status-usor");y&&k&&(y.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${l==="pray"?"bg-emerald-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`,k.className=`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${l==="usor"?"bg-purple-600 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`),O(`เปลี่ยนโหมดบันทึกเป็น: ${l==="pray"?"ละหมาดปกติ":"อูโซร"}`,"info")}function fe(){if($)return;const l=document.getElementById("scanner-countdown"),y=document.getElementById("scanner-countdown-panel"),k=document.getElementById("scanner-time-warning-border");if(!l||!y||!k)return;const E=()=>{if(Se)return;const K=Xs(m,D);l.textContent=Zs(K);const g=K<=Ks;y.classList.toggle("bg-red-50",g),y.classList.toggle("border-red-200",g),y.classList.toggle("text-red-700",g),y.classList.toggle("bg-emerald-50",!g),y.classList.toggle("border-emerald-100",!g),y.classList.toggle("text-emerald-800",!g),l.classList.toggle("text-red-700",g),l.classList.toggle("text-emerald-700",!g),k.classList.toggle("hidden",!g),K<=0&&V()};E(),window._activePrayerScannerState.countdownInterval=setInterval(E,1e3)}async function He(){if(!Se)try{await jt("prayer_dhuhr","qr");let l=null,y=0;const k=await va("camera-reader",E=>{E===l&&Date.now()-y<1800||(l=E,y=Date.now(),X(E))});window._activePrayerScannerState.html5Qrcode=k}catch(l){console.error("Camera open failed:",l),O("ไม่สามารถเปิดใช้งานกล้องได้: "+(l.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function De(){window._activePrayerScannerState&&window._activePrayerScannerState.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}function ue(){var E,K,g,N;const l=document.getElementById("scanner-view-camera");if(!l)return;w||(w=document.createComment("prayer-face-fullscreen-placeholder"),(E=l.parentNode)==null||E.insertBefore(w,l),_=l.getAttribute("style"),R=document.body.style.overflow,f=((K=document.getElementById("scanner-result-popup"))==null?void 0:K.style.zIndex)||"",document.body.appendChild(l)),Object.assign(l.style,{position:"fixed",inset:"0",zIndex:"100",width:"100vw",height:"100dvh",maxWidth:"none",aspectRatio:"auto",margin:"0",borderRadius:"0",border:"0",padding:"0"}),document.body.style.overflow="hidden";const y=document.getElementById("scanner-result-popup");y&&(y.style.zIndex="120"),(g=document.getElementById("prayer-face-fullscreen-toolbar"))==null||g.classList.remove("hidden");const k=document.getElementById("prayer-face-match-result");k&&Object.assign(k.style,{top:"4.5rem",right:"1rem",bottom:"auto",left:"auto",width:"min(24rem, calc(100vw - 2rem))",maxHeight:"calc(100dvh - 5.5rem)"}),(N=document.getElementById("prayer-face-video"))==null||N.classList.replace("object-cover","object-contain")}function je(){var E,K;const l=document.getElementById("scanner-view-camera");w&&l&&w.replaceWith(l),w=null,l&&(_==null?l.removeAttribute("style"):l.setAttribute("style",_)),_=null,document.body.style.overflow=R,R="";const y=document.getElementById("scanner-result-popup");y&&(y.style.zIndex=f),f="",(E=document.getElementById("prayer-face-fullscreen-toolbar"))==null||E.classList.add("hidden");const k=document.getElementById("prayer-face-match-result");k&&k.removeAttribute("style"),(K=document.getElementById("prayer-face-video"))==null||K.classList.replace("object-contain","object-cover")}function de(l){const y=document.getElementById("prayer-face-fullscreen-status");y&&(y.textContent=l)}function Oe(l){for(const y of re){if(l.has(y)){me.delete(y);continue}const k=(me.get(y)||0)+1;k>=2?(re.delete(y),me.delete(y),ee.delete(y)):me.set(y,k)}}function ze(){const l=document.getElementById("prayer-face-match-result");if(!l)return;const y=document.getElementById("prayer-face-fullscreen-status"),k=[...ye.values()].sort((g,N)=>g.recordedAt-N.recordedAt);if(!k.length){l.classList.add("hidden"),l.dataset.renderKey="",y&&(y.textContent=re.size?"รายการยกเลิกแล้ว · ให้นักเรียนออกจากภาพก่อนสแกนต่อ":Ae&&Fe?"พบใบหน้า แต่ยังไม่พบแม่แบบที่ตรง · ตรวจสอบว่าลงทะเบียนคนนี้แล้ว":Ae?"กำลังยืนยันผลจับคู่ใบหน้า…":"กำลังค้นหาใบหน้าที่ลงทะเบียน…");return}l.classList.remove("hidden"),y&&(y.textContent=`บันทึกแล้ว ${k.length} คน · กด × ภายใน 3 วินาทีเพื่อยกเลิก`);const E=k.map(g=>`${g.student.id}:${g.recordedAt}`).join("|");if(l.dataset.renderKey===E)return;const K=new Map([...l.children].map(g=>[g.dataset.prayerFaceCard,g.getBoundingClientRect().top]));l.dataset.renderKey=E,l.innerHTML=k.map(g=>{const N=lt(g.student.full_name||"นักเรียน"),Y=g.student.image_url?`<img src="${lt(g.student.image_url)}" alt="รูป${N}" class="h-14 w-14 shrink-0 rounded-xl border border-white/40 object-cover object-top">`:`<div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl font-extrabold text-emerald-800">${N.charAt(0)||"น"}</div>`;return`<div data-prayer-face-card="${g.student.id}" class="pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-emerald-700 p-2.5 text-white shadow-lg shadow-emerald-950/20">${Y}<div class="min-w-0 flex-1"><p class="truncate text-sm font-extrabold">${N}</p><p class="mt-0.5 truncate text-[11px] text-emerald-50">${lt(g.student.student_code)} · ${Xe(g.student.main_room)}</p></div><span class="rounded-full bg-white/20 px-2 py-1 text-[10px] font-bold text-white">สำเร็จ</span><button type="button" data-prayer-face-undo="${lt(g.student.id)}" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/95 text-2xl font-bold leading-none text-rose-700 shadow-sm hover:bg-white disabled:opacity-60" aria-label="ยกเลิกการสแกน ${N}">×</button></div>`}).join("");for(const g of l.children){const N=K.get(g.dataset.prayerFaceCard);if(N==null)continue;const Y=N-g.getBoundingClientRect().top;Y&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&g.animate([{transform:`translateY(${Y}px)`},{transform:"translateY(0)"}],{duration:180,easing:"cubic-bezier(.2,.8,.2,1)"})}l.querySelectorAll("[data-prayer-face-undo]").forEach(g=>g.addEventListener("click",async N=>{const Y=N.currentTarget,te=Number(Y.dataset.prayerFaceUndo),J=ye.get(te);if(!J)return;clearTimeout(Ie.get(te)),Ie.delete(te),Y.disabled=!0,Y.textContent="…",await $e(te,J.student.full_name)?(ye.delete(te),re.add(te),me.delete(te)):Ie.set(te,setTimeout(()=>ke(te,J),3e3)),ze()}))}function ke(l,y){Ie.delete(l),ye.get(l)===y&&(ye.delete(l),ze())}function z(l,y,k){clearTimeout(Ie.get(l));const E={student:y,similarity:k,recordedAt:Date.now()};ye.set(l,E),Ie.set(l,setTimeout(()=>ke(l,E),3e3)),ze()}async function le(){var K,g,N,Y;if(Se||q!=="camera")return;const l=++Pe,y=document.getElementById("prayer-face-start"),k=document.getElementById("prayer-face-stop"),E=te=>{y&&(y.textContent=te);const J=document.getElementById("prayer-face-fullscreen-status");J&&(J.textContent=te)};y&&(y.disabled=!0,E("กำลังเตรียมโมเดลใบหน้า…"));try{await jt("prayer_dhuhr","face"),De(),ue(),(K=document.getElementById("scanner-view-camera"))==null||K.classList.replace("aspect-square","aspect-[4/3]");const te=document.getElementById("prayer-face-video");te==null||te.classList.remove("hidden"),(g=document.getElementById("camera-reader"))==null||g.classList.add("hidden"),(N=document.getElementById("prayer-qr-overlay"))==null||N.classList.add("hidden"),window._activePrayerScannerState.faceStop=()=>r({restartQR:!1});const J=await Ts(te);if(l!==Pe){Kt(te,J);return}if(Me=J,de("กล้องเปิดแล้ว · กำลังเตรียมโมเดลตรวจจับใบหน้า…"),Ge=await Ms({onProgress:E}),l!==Pe||(await Ns(E),l!==Pe))return;if(d=((Y=document.getElementById("prayer-face-match-mode"))==null?void 0:Y.value)==="local"?"local":"server-cache",oe.clear(),s=[],d==="local")try{if(s=await Ds(Ue,E),l!==Pe){s=[];return}E(`โหลดแม่แบบใบหน้า ${s.length} คนแล้ว · กำลังเปิดกล้องสแกน`)}catch(we){if(l!==Pe)return;console.warn("Local face templates unavailable; using server matching:",we),d="server-cache";const be=document.getElementById("prayer-face-match-mode");be&&(be.value="server-cache"),localStorage.setItem(It,"server-cache"),O("โหลดแม่แบบในเครื่องไม่สำเร็จ · กลับไปใช้การเทียบผ่านฐานข้อมูล","warning")}u(),y&&y.classList.add("hidden"),k==null||k.classList.remove("hidden"),Ne=setInterval(async()=>{var we;if(!(Qe||!Me||te.readyState<2)){Qe=!0;try{const be=await As(Ge,te);if(!be.length){Ae=!1,Fe=!1,yt(document.getElementById("prayer-face-overlays"),[],te),T.clear(),oe.clear();for(const ae of ee)re.has(ae)||ee.delete(ae);Oe(new Set),ze();return}const tt=be.map(ae=>ae.embedding);let Ce;if(d==="local")Ce=Ps(tt,s);else{const ae=Rs(be,[...oe.values()]),Le=ae.map((ce,Q)=>ce.matched?-1:Q).filter(ce=>ce>=0),Ke=new Map;if(Le.length){const{data:ce,error:Q}=await Ue.rpc("prayer_face_match_candidates",{p_embeddings:Le.map(L=>tt[L]),p_prayer_period:"dhuhr"});if(Q)throw Q;for(const L of ce??[]){const xe=Le[Number(L.face_index)];xe!==void 0&&Ke.set(xe,{...L,face_index:xe})}}const et=new Set(ae.filter(ce=>ce.matched).map(ce=>{var Q;return Number((Q=ce.student)==null?void 0:Q.id)})),Je=new Set;Ce=ae.map((ce,Q)=>{var Be;let L=ce.matched?ce:Ke.get(Q)??{face_index:Q,matched:!1};const xe=Number((Be=L.student)==null?void 0:Be.id);return L.matched&&Number.isFinite(xe)&&(Je.has(xe)||!ce.matched&&et.has(xe)?L={face_index:Q,matched:!1,similarity:L.similarity,reason:"ambiguous"}:Je.add(xe)),{...L,face_index:Q}})}Ae=!0,Fe=!Ce.some(ae=>ae.matched&&ae.student);const We=new Map((Ce??[]).map(ae=>[Number(ae.face_index),ae])),at=new Map((Ce??[]).filter(ae=>ae.matched&&ae.student).map(ae=>[Number(ae.face_index),ae]));yt(document.getElementById("prayer-face-overlays"),be.map((ae,Le)=>{var Ke;return{...ae,matchResult:We.get(Le),student:(Ke=at.get(Le))==null?void 0:Ke.student}}),te);const Ze=new Set;for(const ae of Ce??[]){if(!ae.matched||!ae.student)continue;const Le=Number(ae.student.id);Ze.add(Le);const Ke=T.get(Le),et=Ke?Ke.count+1:1;T.set(Le,{student:ae.student,similarity:ae.similarity,count:et,seenAt:Date.now()}),oe.set(Le,{student:ae.student,embedding:Float32Array.from(tt[ae.face_index]??[]),box:(we=be[ae.face_index])==null?void 0:we.box}),et>=2&&!ee.has(Le)&&!re.has(Le)&&(ee.add(Le),await X(ae.student.student_code,{inputMethod:"face"})?z(Le,ae.student,ae.similarity):de("รายการนี้บันทึกไม่ได้หรือสแกนไปแล้ว · ตรวจสอบสถานะก่อนลองใหม่"))}for(const[ae,Le]of T)(!Ze.has(ae)||Date.now()-Le.seenAt>=8e3)&&(T.delete(ae),re.has(ae)||ee.delete(ae));for(const ae of oe.keys())Ze.has(ae)||oe.delete(ae);Oe(Ze),ze()}catch(be){yt(document.getElementById("prayer-face-overlays"),[],te),de(be.message||"ตรวจจับใบหน้าไม่สำเร็จ"),ze()}finally{Qe=!1}}},1400),de("กล้องพร้อมแล้ว · หันหน้าเข้ากล้อง ระบบจะบันทึกอัตโนมัติเมื่อจับคู่ตรงกันต่อเนื่อง"),O("เปิดกล้องสแกนใบหน้าแล้ว","success")}catch(te){if(l!==Pe)return;r({restartQR:!0}),y&&(y.classList.remove("hidden"),y.disabled=!1,y.textContent="ลองเปิดกล้องสแกนใบหน้าอีกครั้ง"),O(te.message||"เปิดกล้องสแกนใบหน้าไม่สำเร็จ","error")}}function r({restartQR:l=!0}={}){var k,E,K,g,N,Y;Pe+=1,Ne&&clearInterval(Ne),Ne=null,P(),je(),Ae=!1,Fe=!1,Kt(document.getElementById("prayer-face-video"),Me),Me=null,T.clear(),oe.clear(),s=[],d="server-cache",ee.clear(),re.clear(),me.clear();for(const te of Ie.values())clearTimeout(te);Ie.clear(),ye.clear(),yt(document.getElementById("prayer-face-overlays"),[],null),(k=document.getElementById("camera-reader"))==null||k.classList.remove("hidden"),(E=document.getElementById("prayer-qr-overlay"))==null||E.classList.remove("hidden"),(K=document.getElementById("scanner-view-camera"))==null||K.classList.replace("aspect-[4/3]","aspect-square"),(g=document.getElementById("prayer-face-match-result"))==null||g.classList.add("hidden"),(N=document.getElementById("prayer-face-start"))==null||N.classList.remove("hidden");const y=document.getElementById("prayer-face-start");y&&(y.disabled=!1,y.textContent="สแกนด้วยใบหน้า"),(Y=document.getElementById("prayer-face-stop"))==null||Y.classList.add("hidden"),l&&q==="camera"&&!Se&&He()}function u(){if(Se)return;const l=document.getElementById("scanner-gun-input");if(!l)return;if(l.dataset.prayerGunBound!=="true"){let k="";l.dataset.prayerGunBound="true",l.addEventListener("keydown",E=>{var K;if(Se){E.preventDefault();return}if(E.key==="Enter"){E.preventDefault();const g=(k||l.value).trim();k="",l.value="",g&&X(g);return}if(E.code&&/^(?:Digit|Numpad)[0-9]$/.test(E.code)){E.preventDefault(),k+=E.code.slice(-1);return}((K=E.key)==null?void 0:K.length)===1&&(E.preventDefault(),k+=E.key)})}l.focus();const y=setInterval(()=>{const k=document.activeElement,E=k!==l&&((k==null?void 0:k.matches("select, input, textarea"))||(k==null?void 0:k.isContentEditable));k!==l&&!E&&document.getElementById("scanner-gun-input")&&l.focus()},1e3);window._activePrayerScannerState.focusInterval=y}function P(){window._activePrayerScannerState&&window._activePrayerScannerState.focusInterval&&(clearInterval(window._activePrayerScannerState.focusInterval),window._activePrayerScannerState.focusInterval=null)}function V(){var g,N;if($||Se)return;Se=!0,(Me||w)&&r({restartQR:!1}),De(),P();const l=document.getElementById("scanner-result-popup");l==null||l.classList.add("hidden"),l==null||l.classList.remove("flex");const y=document.getElementById("scanner-expired-modal");y==null||y.classList.remove("hidden"),y==null||y.classList.add("flex");const k=document.getElementById("scanner-manual-code-input"),E=document.getElementById("btn-submit-manual-scan"),K=document.getElementById("scanner-gun-input");(g=document.getElementById("opt-input-camera"))==null||g.setAttribute("disabled","true"),(N=document.getElementById("opt-input-gun"))==null||N.setAttribute("disabled","true"),K&&(K.disabled=!0),k&&(k.disabled=!0),E&&(E.disabled=!0)}async function X(l,y={}){if(console.log("[Scanner] Raw scanned text:",l),!l)return!1;const k=["manual","face"].includes(y.inputMethod)?y.inputMethod:"qr";if(k==="qr")try{await jt("prayer_dhuhr","qr")}catch(Q){return O(Q.message,"warning"),!1}if(Se)return!1;if(!$&&!bt(m,D))return V(),!1;let E=String(l).trim(),K=!1;if(E.startsWith("SQ:")){const Q=E.split(":");if(Q.length===3){const[,L,xe]=Q,Be=parseInt(xe,10),nt=Math.floor(Date.now()/1e3),xt=nt-Be,it=parseInt(m.studentQrExpirySeconds||"60",10);console.log(`[Scanner] Dynamic QR parsed - Code: ${L}, QR Time: ${Be}, Now: ${nt}, Diff: ${xt}s, Allowed Expiry: ${it}s`),(isNaN(Be)||xt>it||xt<-it)&&(K=!0),E=L.trim()}else return console.warn("[Scanner] Invalid SQ payload parts count:",Q.length),st("error"),se(null,l,"รูปแบบ QR Code ไม่ถูกต้อง"),!1}const g=x.find(Q=>String(Q.student_code).trim()===E);if(console.log("[Scanner] Lookup result for code:",E,g?g.full_name:"not found"),K){console.warn("[Scanner] QR Code has expired");const Q=parseInt(m.studentQrExpirySeconds||"60",10);return st("error",g==null?void 0:g.gender),se(g,E,`QR Code นี้หมดอายุแล้ว (เกิน ${Q} วินาที)`),!1}if(!g)return st("error"),se(null,E,"ไม่พบข้อมูลนักเรียนรหัสนี้"),!1;const N=Qs(g,I);if(N)return st("error",g.gender),se(g,E,N),!1;const Y=rt(new Date),te=ea(i.main_room),J=ea(g.main_room),we=!!te&&!!J&&te===J;if(!$&&we&&Js(g.gender,m))return st("error",g.gender),se(g,E,"ระบบป้องกันการบันทึกนักเรียนห้องเดียวกับผู้สแกนกำลังเปิดอยู่"),!1;const be=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(be.some(Q=>Q.student_id===g.id&&Q.check_date===Y))return st("duplicate",g.gender),se(g,E,"เช็คชื่อซ้ำ! มีชื่อในคิวรอส่งขึ้นเซิร์ฟเวอร์แล้ว"),!1;if(window._syncedStudentIdsToday.has(g.id))return st("duplicate",g.gender),se(g,E,"เช็คชื่อซ้ำ! บันทึกข้อมูลวันนี้ไปแล้ว"),!1;if(k==="manual"){const Q=parseInt(m.prayerManualEntryMonthlyLimit??"2",10),L=Number.isFinite(Q)?Math.max(0,Q):2;if(L===0)return st("error",g.gender),se(g,E,"ระบบปิดการบันทึกด้วยการกรอกรหัสอยู่"),!1;const xe=be.filter(Be=>Be.student_id!==g.id||Be.input_method!=="manual"||!Be.check_date?!1:String(Be.check_date).slice(0,7)===Y.slice(0,7)).length;try{if(await Ha(g.id,Y)+xe>=L)return st("error",g.gender),se(g,E,`ใช้สิทธิ์กรอกรหัสครบ ${L} ครั้งในเดือนนี้แล้ว`),!1}catch(Be){return console.warn("Manual prayer count check failed:",Be),st("error",g.gender),se(g,E,"ตรวจสอบจำนวนครั้งกรอกรหัสไม่สำเร็จ กรุณาเช็กว่าได้รัน patch_prayer_scanner_safety.sql แล้ว"),!1}}if(Se||!$&&!bt(m,D))return V(),!1;const Ce=Pt(Y,m);let We=G,at="";We==="usor"&&g.gender==="ชาย"&&(We="pray",at=" (เปลี่ยนเป็นละหมาดเนื่องจากเป็นนักเรียนชาย)");const Ze=i.teacher_code?`${i.full_name} (ครู)`:`${i.full_name} (รหัส ${i.student_code||"—"})`,ae={student_id:g.id,main_room:g.main_room,check_date:Y,status:We,week_number:Ce,location:I,full_name:g.full_name,student_code:g.student_code,scanned_by:Ze,input_method:k,scanner_code:i.teacher_code||i.student_code||null,scanner_name:i.full_name||null,scanner_room:i.main_room||null,scanner_gender:i.gender||null,same_room_flag:we};be.push(ae);const Le=Number(i==null?void 0:i.id),Ke=be.some(Q=>Number(Q.student_id)===Le&&Q.check_date===Y),et=window._syncedStudentIdsToday.has(Le);!$&&(i!=null&&i.can_scan_prayer)&&Le&&Le!==Number(g.id)&&!Ke&&!et&&(be.push({student_id:Le,main_room:i.main_room,check_date:Y,status:"pray",week_number:Ce,location:I,full_name:i.full_name,student_code:i.student_code,scanned_by:null,input_method:"qr",scanner_code:null,scanner_name:null,scanner_room:null,scanner_gender:null,same_room_flag:!1}),window._syncedStudentIdsToday.add(Le)),localStorage.setItem("prayer_scan_queue",JSON.stringify(be));let Je=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");return Je=Je.filter(Q=>Q.check_date===Y),Je.some(Q=>Q.student_id===g.id)||(Je.unshift({student_id:g.id,full_name:g.full_name,student_code:g.student_code,main_room:g.main_room,check_date:Y,status:We,input_method:k,same_room_flag:we}),localStorage.setItem("prayer_scan_history_today",JSON.stringify(Je))),window._syncedStudentIdsToday.add(g.id),st("success",g.gender),Ye(),se(g,E,`บันทึกสำเร็จลงเครื่องแล้ว${k==="manual"?" (กรอกรหัส)":k==="face"?" (สแกนใบหน้า)":""}${at}`,!0,We),v(),A(),!0}function se(l,y,k,E=!1,K="pray"){var Y,te;const g=document.getElementById("scanner-feedback-container");if(!g||Se)return;const N=document.getElementById("scanner-result-popup");if(q==="gun"&&l&&N){const J=String(k).includes("เช็คชื่อซ้ำ"),we=E?"bg-emerald-100 text-emerald-800":J?"bg-amber-100 text-amber-900":"bg-rose-100 text-rose-900",be=E?"border-emerald-400":J?"border-amber-300":"border-rose-300",tt=E?"text-emerald-700":J?"text-amber-800":"text-rose-700",Ce=ce=>String(ce??"").replace(/[&<>"']/g,Q=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[Q]),We=Ce(l.full_name||"นักเรียน"),at=Ce(l.student_code||y||""),Ze=Ce(Xe(l.main_room)),ae=l.image_url?`<img src="${Ce(l.image_url)}" alt="รูป${We}" class="w-full h-full object-cover object-top" />`:`<div class="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-700 text-7xl font-extrabold">${We.charAt(0)||"น"}</div>`,Le=rt(new Date),Ke=new Set(JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]").map(ce=>ce.student_id)),et=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]").filter(ce=>ce.check_date===Le&&ce.student_id!==l.id).slice(0,10),Je=et.length?et.map((ce,Q)=>{const L=x.find(ja=>ja.id===ce.student_id),xe=Ce(ce.full_name||(L==null?void 0:L.full_name)||"นักเรียน"),Be=Ce(ce.student_code||(L==null?void 0:L.student_code)||""),nt=Ce(Xe(ce.main_room||(L==null?void 0:L.main_room))),xt=L!=null&&L.image_url?`<img src="${Ce(L.image_url)}" alt="" class="h-full w-full object-cover object-top" loading="lazy" />`:`<span class="text-lg font-extrabold text-emerald-700">${xe.charAt(0)||"น"}</span>`,it=Ke.has(ce.student_id),La=it?"รอซิงก์":ce.status==="usor"?"อูโซร":"สำเร็จ",Ia=it?"bg-amber-100 text-amber-800":ce.status==="usor"?"bg-purple-100 text-purple-800":"bg-emerald-100 text-emerald-800";return`<div class="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-3 py-2.5 text-left shadow-sm">
              <span class="w-7 flex-shrink-0 text-center font-mono text-xs font-bold text-slate-400">${Q+1}</span>
              <div class="h-12 w-10 flex-shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-emerald-50 flex items-center justify-center">${xt}</div>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-bold text-slate-800">${xe}</p>
                <p class="truncate text-[11px] text-slate-500">${Be} · ${nt}</p>
              </div>
              <span class="flex-shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${Ia}">${La}</span>
              <button type="button" data-result-undo-history data-sid="${ce.student_id}" data-name="${Ce(ce.full_name||(L==null?void 0:L.full_name)||"นักเรียน")}" class="flex-shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-[11px] font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50" aria-label="ยกเลิกการสแกน ${xe}">ยกเลิก</button>
            </div>`}).join(""):'<div class="rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center text-sm text-slate-400">ยังไม่มีรายการสแกนก่อนหน้าในวันนี้</div>';N.innerHTML=`
        <div id="scanner-result-popup-card" class="relative flex h-[94vh] w-full flex-col ${c==="two"?"max-w-6xl":"max-w-xl"} overflow-hidden rounded-3xl bg-white p-4 pt-16 sm:p-6 sm:pt-16 text-center shadow-2xl border-4 ${be}">
          <div class="absolute right-3 top-3 z-10 flex items-center gap-2">
            <div class="flex rounded-xl border border-slate-200 bg-slate-50 p-1" role="group" aria-label="รูปแบบการแสดงผล">
              <button type="button" data-result-columns="one" aria-pressed="${c==="one"}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${c==="one"?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}">1 คอลัมน์</button>
              <button type="button" data-result-columns="two" aria-pressed="${c==="two"}" class="rounded-lg px-3 py-2 text-xs font-extrabold transition ${c==="two"?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}">2 คอลัมน์</button>
            </div>
            <button id="scanner-result-popup-close" type="button" aria-label="ปิดผลการสแกน" class="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-3xl font-bold leading-none text-gray-600 shadow hover:bg-gray-100 active:scale-95">×</button>
          </div>
          <div id="scanner-result-popup-grid" class="grid min-h-0 flex-1 ${c==="two"?"grid-cols-1 md:grid-cols-2":"grid-cols-1"} gap-4">
            <section class="flex min-h-0 flex-col items-center justify-center overflow-y-auto rounded-2xl bg-slate-50 p-3 sm:p-5">
              <p class="inline-flex items-center gap-2 rounded-full px-5 py-3 text-base sm:text-lg font-extrabold ${we}">
                <span class="text-xl">${E?"✓":J?"↻":"!"}</span>${E?"สแกนสำเร็จ":J?"ตรวจพบการสแกนซ้ำ":"สแกนไม่ผ่าน"}
              </p>
              <div class="mx-auto mt-3 ${c==="two"?"h-[min(54vh,560px)] w-[min(38vw,440px)]":"h-[min(52vh,520px)] w-[min(72vw,360px)]"} max-w-full overflow-hidden rounded-3xl border-4 border-white bg-white shadow-lg">${ae}</div>
              <h2 class="mt-4 text-3xl sm:text-4xl lg:text-5xl leading-tight font-extrabold text-slate-900">${We}</h2>
              <p class="mt-2 text-xl sm:text-2xl font-bold text-slate-600">รหัส ${at} · ห้อง ${Ze}</p>
              <p class="mt-3 text-lg sm:text-xl font-bold ${tt}">${Ce(k)}</p>
              ${E?`<button type="button" data-result-undo-current data-sid="${l.id}" data-name="${We}" class="mt-4 min-h-12 w-full max-w-sm rounded-xl border-2 border-rose-300 bg-rose-50 px-5 py-3 text-base font-extrabold text-rose-700 shadow-sm hover:bg-rose-100 active:scale-[.99]">✕ ยกเลิกการสแกนรายการนี้</button>`:""}
              <p class="mt-3 text-sm text-gray-400">ผลการสแกนจะแสดงค้างไว้จนกว่าจะสแกนรายการถัดไปหรือหมดเวลาสแกน</p>
            </section>
            <section id="scanner-result-popup-history" class="${c==="two"?"flex":"hidden"} min-h-0 flex-col rounded-2xl bg-slate-50 p-3 sm:p-4 text-left">
              <div class="mb-3 flex items-center justify-between gap-2">
                <h3 class="font-extrabold text-slate-800">รายการสแกนก่อนหน้า</h3>
                <span class="text-xs font-semibold text-slate-500">สูงสุด 10 รายการ · วันนี้</span>
              </div>
              <div class="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">${Je}</div>
            </section>
          </div>
        </div>`,N.classList.remove("hidden"),N.classList.add("flex"),N.querySelectorAll("[data-result-columns]").forEach(ce=>{ce.addEventListener("click",()=>{c=ce.dataset.resultColumns==="one"?"one":"two",localStorage.setItem("prayer_scan_result_columns",c);const Q=N.querySelector("#scanner-result-popup-card"),L=N.querySelector("#scanner-result-popup-grid"),xe=N.querySelector("#scanner-result-popup-history");Q==null||Q.classList.toggle("max-w-6xl",c==="two"),Q==null||Q.classList.toggle("max-w-xl",c==="one"),L==null||L.classList.toggle("md:grid-cols-2",c==="two"),xe==null||xe.classList.toggle("hidden",c==="one"),xe==null||xe.classList.toggle("flex",c==="two"),N.querySelectorAll("[data-result-columns]").forEach(Be=>{const nt=Be.dataset.resultColumns===c;Be.setAttribute("aria-pressed",String(nt)),Be.className=`rounded-lg px-3 py-2 text-xs font-extrabold transition ${nt?"bg-emerald-600 text-white shadow":"text-slate-600 hover:bg-white"}`})})}),(Y=N.querySelector("#scanner-result-popup-close"))==null||Y.addEventListener("click",()=>{N.classList.add("hidden"),N.classList.remove("flex")}),(te=N.querySelector("[data-result-undo-current]"))==null||te.addEventListener("click",async ce=>{const Q=ce.currentTarget;if(Q.disabled=!0,Q.textContent="กำลังยกเลิก…",!await $e(Number(Q.dataset.sid),Q.dataset.name||"นักเรียน")){Q.disabled=!1,Q.textContent="✕ ยกเลิกการสแกนรายการนี้";return}N.classList.add("hidden"),N.classList.remove("flex")}),N.querySelectorAll("[data-result-undo-history]").forEach(ce=>{ce.addEventListener("click",async Q=>{const L=Q.currentTarget;if(L.disabled=!0,L.textContent="กำลังยกเลิก…",!await $e(Number(L.dataset.sid),L.dataset.name||"นักเรียน")){L.disabled=!1,L.textContent="ยกเลิก";return}se(l,y,k,E,K)})})}else!l&&N&&(N.classList.add("hidden"),N.classList.remove("flex"),N.innerHTML="");if(window._feedbackTimeout&&clearTimeout(window._feedbackTimeout),E&&l){const J=K==="usor",we=l.image_url?`<img src="${l.image_url}" class="w-16 h-20 object-cover object-top rounded-xl border border-gray-200" />`:`<div class="w-16 h-20 rounded-xl ${J?"bg-purple-50 border-purple-100 text-purple-600":"bg-emerald-50 border-emerald-100 text-emerald-600"} font-bold text-2xl flex items-center justify-center">${l.full_name.charAt(0)}</div>`,be=J?'<span class="inline-block px-2 py-0.5 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-[10px] font-bold">บันทึกอูโซรสำเร็จ</span>':'<span class="inline-block px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold">บันทึกผ่านสำเร็จ</span>';g.innerHTML=`
        <div class="bg-white/95 border ${J?"border-purple-200":"border-emerald-200"} rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          ${we}
          <div class="flex-1 min-w-0">
            ${be}
            <h4 class="font-extrabold text-gray-800 text-sm mt-1 truncate">${l.full_name}</h4>
            <p class="text-xs text-gray-500 truncate">รหัส ${l.student_code} · ห้อง ${Xe(l.main_room)}</p>
            <p class="text-[10px] text-gray-400 mt-1.5 font-mono">${k}</p>
          </div>
          <button id="btn-undo-scan" data-sid="${l.id}" data-name="${l.full_name}" class="px-2.5 py-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition-all text-xs font-bold active:scale-95 flex-shrink-0 flex items-center gap-0.5">
            ✕ ยกเลิก
          </button>
        </div>`,window._lastSuccessFeedbackHTML=g.innerHTML,ve(g)}else{const J=l?l.full_name:"ไม่พบข้อมูล",we=l?`รหัส ${l.student_code} · ห้อง ${Xe(l.main_room)}`:`สแกนพบ: ${y}`;g.innerHTML=`
        <div class="bg-white/95 border border-red-200 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-slide-up">
          <div class="w-16 h-20 rounded-xl bg-red-50 border border-red-100 text-red-500 font-bold text-2xl flex items-center justify-center">❌</div>
          <div class="flex-1 min-w-0">
            <span class="inline-block px-2 py-0.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-[10px] font-bold">เกิดข้อผิดพลาด</span>
            <h4 class="font-bold text-gray-800 text-sm mt-1 truncate">${J}</h4>
            <p class="text-xs text-gray-500 truncate">${we}</p>
            <p class="text-xs font-bold text-red-600 mt-1.5">${k}</p>
          </div>
        </div>`,g.classList.remove("hidden"),window._feedbackTimeout=setTimeout(()=>{window._lastSuccessFeedbackHTML?(g.innerHTML=window._lastSuccessFeedbackHTML,ve(g)):(g.innerHTML="",g.classList.add("hidden"))},3500);return}g.classList.remove("hidden")}function ve(l){const y=l.querySelector("#btn-undo-scan");y&&y.addEventListener("click",()=>{const k=parseInt(y.dataset.sid,10),E=y.dataset.name;$e(k,E)})}async function $e(l,y){const k=rt(new Date),E=Date.now();for(;ie&&Date.now()-E<3e4;)await new Promise(Y=>setTimeout(Y,100));if(ie)return O("รายการยังซิงก์อยู่ รอสักครู่แล้วกดยกเลิกอีกครั้ง","warning"),!1;let K=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");K=K.filter(Y=>!(Y.student_id===l&&Y.check_date===k)),localStorage.setItem("prayer_scan_queue",JSON.stringify(K));let g=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");g=g.filter(Y=>!(Y.student_id===l&&Y.check_date===k)),localStorage.setItem("prayer_scan_history_today",JSON.stringify(g)),window._syncedStudentIdsToday.delete(l),window._lastSuccessFeedbackHTML="";const N=document.getElementById("scanner-feedback-container");N&&(N.innerHTML="",N.classList.add("hidden")),v(),O(`กำลังยกเลิกรายการของ ${y}...`,"info");try{const{error:Y}=await Ue.from("prayer_records").delete().eq("student_id",l).eq("check_date",k).is("teacher_id",null);if(Y)throw Y;O(`ยกเลิกบันทึกของ ${y} สำเร็จ ✕`,"success")}catch(Y){console.warn("Failed to delete from server (offline?):",Y),O("ยกเลิกในเครื่องสำเร็จ (จะปรับปรุงบนเซิร์ฟเวอร์เมื่อออนไลน์)","warning")}return!0}function Ye(){const l=document.getElementById("scanner-flash");l&&(l.classList.remove("hidden","opacity-0"),l.classList.add("opacity-40"),setTimeout(()=>{l.classList.remove("opacity-40"),l.classList.add("opacity-0"),setTimeout(()=>l.classList.add("hidden"),150)},120))}function v(l=!1){const y=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");let k=JSON.parse(localStorage.getItem("prayer_scan_history_today")||"[]");const E=rt(new Date);k=k.filter(J=>J.check_date===E);const K=document.getElementById("scan-count-badge");K&&(K.textContent=`${k.length} คน`);const g=document.getElementById("sync-indicator"),N=document.getElementById("sync-title"),Y=document.getElementById("sync-desc");if(!g||!N||!Y)return;l?(g.className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse",N.textContent="กำลังซิงก์ประวัติเวลากิจกรรม...",Y.textContent=`กำลังส่งข้อมูล ${y.length} คนขึ้นเซิร์ฟเวอร์`):y.length>0?(g.className=`w-2.5 h-2.5 rounded-full ${pe?"bg-rose-500":"bg-amber-500"}`,N.textContent=pe?`ส่งไม่สำเร็จ ${y.length} รายการ`:navigator.onLine?`ค้างส่ง ${y.length} รายการ`:`ค้างส่ง ${y.length} รายการ (ไม่มีอินเทอร์เน็ต)`,Y.textContent=pe||(navigator.onLine?"เชื่อมต่อเครือข่ายแล้ว · กำลังรอส่งข้อมูลไปยังเซิร์ฟเวอร์":"ข้อมูลยังเก็บในเครื่องและจะลองส่งอีกครั้งเมื่อเชื่อมต่อได้")):(g.className="w-2.5 h-2.5 rounded-full bg-emerald-500",N.textContent="ซิงก์ข้อมูลทั้งหมดเรียบร้อยแล้ว",Y.textContent="พร้อมบันทึกประวัติละหมาด");const te=document.getElementById("scan-list");te&&(k.length===0?te.innerHTML='<div class="text-center py-6 text-xs text-gray-400">ยังไม่มีประวัติสแกนวันนี้</div>':(te.innerHTML=k.map((J,we)=>{const be=y.some(Ze=>Ze.student_id===J.student_id),tt=J.status==="usor",Ce=J.input_method==="manual"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-slate-50 text-slate-700 text-[10px] font-bold border border-slate-200">กรอกรหัส</span>':J.input_method==="face"?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-200">สแกนใบหน้า</span>':"",We=J.same_room_flag?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">ห้องเดียวกัน</span>':"",at=be?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100 animate-pulse">ออฟไลน์</span>':tt?'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-bold border border-purple-100">อูโซร 🟣</span>':'<span class="flex-shrink-0 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">✓ สำเร็จ</span>';return`
            <div class="px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
              <span class="text-gray-400 font-mono">${k.length-we}</span>
              <div class="flex-1 min-w-0">
                <p class="font-bold text-gray-800 truncate">${J.full_name}</p>
                <p class="text-[10px] text-gray-400 truncate">รหัส ${J.student_code} · ห้อง ${Xe(J.main_room)}</p>
              </div>
              ${Ce}
              ${We}
              ${at}
              <button class="btn-cancel-scan-row px-2 py-1 rounded-lg bg-red-50 text-red-600 border border-red-100 hover:bg-red-500 hover:text-white transition text-[10px] font-bold"
                data-sid="${J.student_id}" data-name="${J.full_name}">
                ยกเลิก
              </button>
            </div>
          `}).join(""),te.querySelectorAll(".btn-cancel-scan-row").forEach(J=>{J.addEventListener("click",()=>{const we=parseInt(J.dataset.sid,10),be=J.dataset.name||"นักเรียน";$e(we,be)})})))}async function A(){if(ie)return;const l=JSON.parse(localStorage.getItem("prayer_scan_queue")||"[]");if(l.length){ie=!0,v(!0);try{const y=await oa(l);localStorage.setItem("prayer_scan_queue",JSON.stringify([])),pe=null,y!=null&&y.skippedCount?O(`ซิงก์สำเร็จ (ข้าม ${y.skippedCount} รายการที่ครูบันทึกไว้แล้ว)`,"warning"):O("ซิงก์บันทึกสแกนละหมาดสำเร็จ","success")}catch(y){pe=(y==null?void 0:y.code)==="23514"?"เซิร์ฟเวอร์ปฏิเสธรูปแบบข้อมูลบางรายการ · ข้อมูลยังเก็บในเครื่อง":navigator.onLine?"เชื่อมต่ออินเทอร์เน็ตได้ แต่เซิร์ฟเวอร์ยังไม่รับข้อมูล":"ข้อมูลยังเก็บในเครื่องและจะลองส่งอีกครั้งเมื่อมีอินเทอร์เน็ต",console.warn("Sync failed, offline backup kept:",y)}finally{ie=!1,v()}}}const ge=setInterval(()=>{A()},8e3);window._activePrayerScannerState.syncInterval=ge,M()}async function Or(e){if(!(e!=null&&e.can_scan_prayer)){Ee(`
      <div class="max-w-lg mx-auto px-4 py-16 text-center text-gray-400">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium text-gray-600">ขออภัย คุณไม่มีสิทธิ์เข้าใช้งานหน้านี้</p>
      </div>`);return}Ee(`<div class="flex justify-center py-10 text-gray-300">
    <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);let t={},n=rt(new Date),a=[];const i=o=>{if(!o)return"—";const p=new Date(o);return`${String(p.getHours()).padStart(2,"0")}:${String(p.getMinutes()).padStart(2,"0")}`},m=(o,p)=>{const S=new Date(o+"T00:00:00");return S.setDate(S.getDate()+p),rt(S)};async function x(){try{a=await cs(e.student_code,n)}catch(p){a=[],O("โหลดข้อมูลไม่สำเร็จ: "+Te(p),"error")}const o=document.getElementById("sh-search-input");b((o==null?void 0:o.value.trim())??"")}function b(o=""){var h,B;const p=document.getElementById("sh-list"),S=document.getElementById("sh-count");if(!p)return;S&&(S.textContent=`${a.length} คน`);const q=o?a.filter(j=>{var I;return String(((I=j.students)==null?void 0:I.student_code)??"").includes(o)}):a;if(o&&!q.length){p.innerHTML=`
        <div class="py-8 text-center">
          <p class="text-3xl mb-2">🔍</p>
          <p class="text-sm text-gray-500 mb-1">ไม่พบข้อมูลการสแกนของรหัส "<b>${U(o)}</b>" ในวันที่เลือก</p>
          <p class="text-xs text-gray-400 mb-4">ถ้าตรวจสอบแล้วว่านักเรียนคนนี้ละหมาดจริง บันทึกซ้ำได้เลย หรือถ้าไม่มั่นใจให้ส่งแอดมินตรวจสอบ</p>
          <div class="flex flex-col sm:flex-row gap-2 justify-center">
            <button id="sh-resave-btn" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">✏️ บันทึกซ้ำ</button>
            <button id="sh-report-btn" class="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-bold transition">🚩 ไม่มั่นใจ ส่งแอดมิน</button>
          </div>
        </div>`,(h=document.getElementById("sh-resave-btn"))==null||h.addEventListener("click",()=>Z(o)),(B=document.getElementById("sh-report-btn"))==null||B.addEventListener("click",()=>F(o));return}if(!q.length){p.innerHTML='<div class="py-10 text-center text-gray-300 text-sm">ยังไม่มีข้อมูลการสแกนในวันที่เลือก</div>';return}p.innerHTML=q.map(j=>{const I=j.students??{},G=ft[j.status]??{label:"?",cls:"bg-gray-50 text-gray-400 border-gray-100",title:j.status??"—"};return`
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50/60 mb-1.5">
        <div class="w-9 h-9 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gray-500">
          ${I.image_url?`<img src="${I.image_url}" class="w-full h-full object-cover"/>`:U((I.full_name??"?").charAt(0))}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold text-gray-700 truncate">${U(I.full_name??"—")}</p>
          <p class="text-[11px] text-gray-400">รหัส ${U(I.student_code??"—")} · ${U(I.religion_room??I.main_room??"—")}</p>
        </div>
        <div class="text-right flex-shrink-0">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg border text-xs font-bold ${G.cls}" title="${U(G.title)}">${G.label}</span>
          <p class="text-[10px] text-gray-400 mt-0.5">${i(j.created_at)}</p>
        </div>
      </div>`}).join("")}async function $(){window._activePrayerScannerState={html5Qrcode:null};try{const o=await va("sh-camera-reader",p=>{var h;let S=String(p).trim();S.startsWith("SQ:")&&(S=S.split(":")[1]??S),D(),(h=document.getElementById("sh-camera-wrap"))==null||h.classList.add("hidden");const q=document.getElementById("sh-search-input");q&&(q.value=S),b(S)});window._activePrayerScannerState.html5Qrcode=o}catch(o){O("ไม่สามารถเปิดกล้องได้: "+(o.message||"ไม่มีสิทธิ์เข้าถึง"),"error")}}function D(){var o;(o=window._activePrayerScannerState)!=null&&o.html5Qrcode&&(window._activePrayerScannerState.html5Qrcode.stop().catch(()=>{}),window._activePrayerScannerState.html5Qrcode=null)}async function Z(o){var B;let p=null;try{p=await Nt(o)}catch{}if(!p){O("ไม่พบนักเรียนรหัสนี้ในระบบ","error");return}(B=document.getElementById("sh-resave-modal"))==null||B.remove();const S=document.createElement("div");S.id="sh-resave-modal",S.className="fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4";const q=Object.entries(ft);S.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5">
        <h4 class="font-bold text-gray-800 mb-1">✏️ บันทึกซ้ำ</h4>
        <p class="text-xs text-gray-500 mb-3">${U(p.full_name)} (รหัส ${U(p.student_code)})<br/>${U(p.religion_room??p.main_room??"—")} · วันที่ ${n}</p>
        <p class="text-xs font-medium text-gray-600 mb-1.5">สถานะ</p>
        <div class="grid grid-cols-2 gap-1.5 mb-4" id="sh-status-grid">
          ${q.map(([j,I],G)=>`
            <button class="sh-status-btn px-3 py-2 rounded-xl border text-xs font-bold transition ${G===0?"border-emerald-400 bg-emerald-50 text-emerald-700":"border-gray-200 text-gray-500"}" data-status="${j}">${I.title}</button>
          `).join("")}
        </div>
        <div class="flex gap-2">
          <button id="sh-resave-cancel" class="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-xs font-semibold">ยกเลิก</button>
          <button id="sh-resave-confirm" class="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(S);let h=q[0][0];S.querySelectorAll(".sh-status-btn").forEach(j=>{j.addEventListener("click",()=>{h=j.dataset.status,S.querySelectorAll(".sh-status-btn").forEach(I=>{I.classList.remove("border-emerald-400","bg-emerald-50","text-emerald-700"),I.classList.add("border-gray-200","text-gray-500")}),j.classList.remove("border-gray-200","text-gray-500"),j.classList.add("border-emerald-400","bg-emerald-50","text-emerald-700")})}),S.querySelector("#sh-resave-cancel").addEventListener("click",()=>S.remove()),S.querySelector("#sh-resave-confirm").addEventListener("click",async()=>{const j=S.querySelector("#sh-resave-confirm");j.disabled=!0,j.textContent="กำลังบันทึก...";try{const I={student_id:p.id,main_room:p.main_room,check_date:n,status:h,week_number:Pt(n,t),location:null,scanned_by:`${e.full_name} (รหัส ${e.student_code||"—"})`,input_method:"manual",scanner_code:e.student_code,scanner_name:e.full_name,scanner_room:e.main_room,scanner_gender:e.gender,same_room_flag:!1};await oa([I]),O("บันทึกสำเร็จ ✅","success"),S.remove(),await x()}catch(I){O("บันทึกไม่สำเร็จ: "+Te(I),"error"),j.disabled=!1,j.textContent="บันทึก"}})}async function F(o){let p=null;try{p=await Nt(o)}catch{}const q=`[รายงานการสแกนละหมาด] ไม่พบข้อมูลการสแกนของ ${p?`${p.full_name} (รหัส ${p.student_code}) ห้องศาสนา ${p.religion_room??p.main_room??"—"}`:`รหัสนักเรียน ${o} (ไม่พบชื่อในระบบ)`} วันที่ ${n} — ${e.full_name} (รหัส ${e.student_code}) ไม่แน่ใจว่าตนเองสแกนไว้หรือไม่ รบกวนแอดมินช่วยตรวจสอบให้ด้วยครับ`;window._openFeedbackWidget?window._openFeedbackWidget(q):O("ไม่พบระบบ Feedback กรุณาติดต่อแอดมินโดยตรง","error")}async function W(){t=await dt().catch(()=>({})),Ee(`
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
    `),document.getElementById("sh-back").addEventListener("click",()=>window._stuNav("overview")),document.getElementById("sh-date").addEventListener("change",async o=>{n=o.target.value,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-prev-day").addEventListener("click",async()=>{n=m(n,-1),document.getElementById("sh-date").value=n,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-next-day").addEventListener("click",async()=>{n=m(n,1),document.getElementById("sh-date").value=n,document.getElementById("sh-search-input").value="",await x()}),document.getElementById("sh-search-input").addEventListener("input",o=>{b(o.target.value.trim())}),document.getElementById("sh-camera-btn").addEventListener("click",()=>{const o=document.getElementById("sh-camera-wrap");o.classList.toggle("hidden"),o.classList.contains("hidden")?D():$()}),document.getElementById("sh-camera-close").addEventListener("click",()=>{var o;D(),(o=document.getElementById("sh-camera-wrap"))==null||o.classList.add("hidden")}),await x()}W()}export{Fr as completeGoogleEmailLink,Rr as openEmailLinkPrompt,Ar as renderExamRequestForm,ar as renderStudentAllAssignments,Ea as renderStudentLeaveRequests,er as renderStudentMyScores,Dr as renderStudentOverview,Or as renderStudentPrayerScanHistory,Hr as renderStudentPrayerScanner,Pr as renderStudentProfile,rr as renderStudentRequests,sr as renderStudentSubjectDetail,At as renderStudentSubjects};
