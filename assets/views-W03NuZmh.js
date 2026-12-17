const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/api-BBfYwJPH.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/admin-student-requests-J57GJzmI.js","assets/ui-Ck_7cEHY.js","assets/student-leave-api-DGLy4YVJ.js","assets/student-api-BY0ezGUh.js","assets/assignment-annotations-api-Y9qfMpYa.js","assets/teacher-views-utils-D371uHs7.js","assets/score-display-EKXBehKd.js","assets/student-password-reset-api-Ath5foA7.js","assets/admin-subject-management-B7q0PMw9.js","assets/ai-prompt-gate-D6R7FVed.js","assets/admin-schedule-management-wmufuHtt.js","assets/teacher-views-classes-BK-CPozP.js","assets/browser-JP79f-a9.js","assets/sync-PUnMrPGf.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/pp5-doc-L9HuJTfC.js","assets/print-overlay-BVfxEd6n.js","assets/storage-CuUjCgvI.js","assets/teacher-views-grades-nsiSq-DQ.js","assets/score-qr-scanner-D7ha-yaB.js","assets/student-face-scan-d-o0IDVm.js","assets/scan-methods-_XCMfEFx.js","assets/prayer-face-PNORpe1F.js","assets/teacher-views-attendance-rJA4-S8O.js","assets/leave-time-CrS9gT63.js","assets/confetti-loader-BAN5Lv-C.js","assets/admin-schedule-import-B840QcCh.js","assets/scan-method-hub-BA1GOyDo.js","assets/tutorial-DzbLUigp.js","assets/teacher-views-donor-chat-CbYR1tVH.js","assets/donation-utils-DtZioNqn.js","assets/teacher-views-certificates-ayq6_LAe.js","assets/certificate-engine-Bn4Xdc-e.js","assets/certificate-editor-Cyk6Lrxd.js","assets/prayer-equipment.js_v_10.22-D667vvkl.js","assets/asr-prayer.js_v_10.22-zKnefDfL.js","assets/prayer-face.js_v_10.22-BFVCxYYM.js","assets/prayer-face-enrollment.js_v_10.22-C0CLb8K1.js","assets/student-views-DzziZEup.js","assets/student-leave-proof-viewer-BdOt_F2J.js","assets/theme-D09NJWAW.js","assets/quiz-api-Cylz2PgU.js","assets/academic-term-switcher-BQ15ZzKS.js","assets/student-council-qr-scanner.js_v_10.22-DvOhEYli.js","assets/supervisor-BZA2k5nF.js"])))=>i.map(i=>d[i]);
import{a as S,g as pe,_ as he,A as Rn,d as Ra,i as Hn,s as ms,b as vt,j as Sa,k as gs,l as La}from"./ui-Ck_7cEHY.js";import{ag as On,X as ut,b as je,W as ze,ah as Pn,S as xs,T as bs,U as st,V as zn,e as Yt,i as Fn,Y as Un,Z as Vn,u as Gn,_ as Wn,$ as Yn,a0 as Kn,a1 as Jn,ai as ys,aj as Kt,ak as fs,al as Ha,am as Mt,an as Qn,ao as Zn,ap as Xn,aq as er,ar as tr,as as ar,L as Bt,at as sr,au as nr,av as rr,aw as hs,ax as or,ay as lr,az as gt,aA as Oa,r as dr,aB as ir,aC as cr,aD as ur,aE as pr,aF as mr,aG as gr,aH as xr,aI as br,aJ as ke,aK as yr,aL as fr,aM as hr,aN as $t,aO as vr,aP as wr,d as _r,aQ as sa,aR as na,aS as $r,aT as kr,aU as Er,aV as Sr,aW as Lr,aX as Pa,aY as Ir,aZ as Cr,a_ as Br,a$ as Tr,b0 as za,b1 as jr,b2 as Ar,b3 as Mr,b4 as Fa,b5 as qr,b6 as Tt,b7 as ra,b8 as Nr,b9 as xa,ba as Dr,bb as Rr,bc as Hr,bd as Or,be as Pr,bf as zr,bg as Fr,bh as Ur,bi as Vr,bj as Ua,bk as qt,bl as Gr,bm as Wr,bn as Yr,bo as Kr,bp as Jr,bq as Qr,br as Zr,bs as Xr,bt as eo,bu as to,bv as ao,bw as so,bx as Va,by as no,bz as ro,bA as vs,bB as ws,bC as oo,bD as _s,bE as lo,bF as io,bG as co,bH as uo,bI as po}from"./api-BBfYwJPH.js";import{r as mo}from"./leave-monitor.js_v_10.18-CyKY63yJ.js";import{renderCourseForm as go}from"./teacher-views-ClyNI9W1.js";import{s as be}from"./supabase-BV-W2lsh.js";import{c as $s}from"./ai-prompt-gate-D6R7FVed.js";import{n as Ga,d as xo,s as bo,a as yo,W as fo}from"./workload-scheduler-C9WpzjbH.js";import{i as ho,a as vo,p as wo,b as _o}from"./import-iRiKyhbr.js";import{uploadTeacherPhoto as $o,uploadDeptAsset as Wa,uploadStickerPng as Ya,uploadSystemAsset as ko,uploadAnnouncementImage as ks,compressImage as Eo}from"./storage-CuUjCgvI.js";import{a as Es}from"./theme-D09NJWAW.js";import{o as Ss}from"./print-overlay-BVfxEd6n.js";import{COPY_TEMPLATE_CONFIG as So,previewStudentsFromSheet as Lo,syncStudentsFromSheetNow as Io,DEFAULT_SUBJECT_SYNC_COLUMNS as oa,DEFAULT_SUBJECT_SYNC_KEY_FIELD as Ka,DEFAULT_SUBJECT_SYNC_TAB as la,DEFAULT_SUBJECT_SYNC_SHEET_ID as Co,SUBJECT_SYNC_COLUMNS as Ja,syncSubjectCatalog as Bo}from"./sync-PUnMrPGf.js";import{applyReadingGradesFromConfig as Qa,_htmlEsc as Ve,parseSubjectVisuals as To,SUBJECT_VISUAL_PRESETS as Za,_dateInputValue as Ls,_readingGrade as Is,READING_GRADES as ft}from"./teacher-views-utils-D371uHs7.js";import{A as jo,o as Ao,c as Cs,b as ba,a as et,r as Bs}from"./academic-term-switcher-BQ15ZzKS.js";import{r as Mo,a as qo,b as Ts,c as No,d as Do}from"./teacher-views-classes-BK-CPozP.js";import{f as Ro}from"./leave-time-CrS9gT63.js";import{b as Ho}from"./anti-pull-refresh-BGrI1pMY.js";import{o as Oo}from"./feature-hub.js_v_10.22-wu9xkjkx.js";import{renderShirtVoteDashboard as Po,renderShirtVoteSettings as zo,renderSportsEvaluationWorkspace as Fo,renderSportsOverviewAdmin as Uo,renderSportsFundAdmin as Vo,renderShirtSummary as Go}from"./sports-portals.js_v_10.22-owclKftM.js";import{r as Wo}from"./feature-hub.js_v_10.22-ymdvTAl_.js";const Yo=["ci_micro","ci_small","ci_medium"],Ko={ci_micro:1,ci_small:2,ci_medium:3},Jo={ci_micro:"Micro",ci_small:"Small",ci_medium:"Medium"},Qo=7*60*60*1e3,Zo=/^\d{4}-\d{2}-\d{2}$/,Xa=/^(?:([01]\d|2[0-3]):([0-5]\d)|24:00)$/,Rt=e=>Yo.includes(e),es=e=>Zo.test(String(e??""))&&!Number.isNaN(Date.parse(`${e}T00:00:00Z`))&&new Date(`${e}T00:00:00Z`).toISOString().slice(0,10)===e,Ht=e=>e==="24:00"?1440:Number(e.slice(0,2))*60+Number(e.slice(3)),js=e=>new Date(`${e}T00:00:00Z`),As=e=>e.toISOString().slice(0,10),Xo=(e,s)=>{const t=js(e);return t.setUTCDate(t.getUTCDate()+s),As(t)},ts=e=>js(e).getUTCDay(),It=e=>Jo[e]??e,Ot=e=>Ko[e]??0;function el(e){var t;if(!e||e.schemaVersion!==1)return e;const s=[];for(const r of Array.isArray(e.periods)?e.periods:[])for(let l=0;l<7;l+=1){const o=(t=r.days)==null?void 0:t[l];o!=null&&o.enabled&&s.push({id:`legacy-${s.length+1}`,startDate:r.startDate,endDate:r.endDate,days:[l],start:o.start,end:o.end,targetTier:"ci_medium",label:"ช่วงเดิมจากตาราง Medium"})}return{schemaVersion:2,enabled:!!e.enabled,timezone:"Asia/Bangkok",defaultTier:"ci_micro",guardrail:e.guardrail,rules:s}}function tl(e){const s=el(e);return!s||typeof s!="object"||s.schemaVersion!==2?s:{schemaVersion:2,enabled:!!s.enabled,timezone:s.timezone||"Asia/Bangkok",defaultTier:Rt(s.defaultTier)?s.defaultTier:"ci_micro",guardrail:s.guardrail,rules:(Array.isArray(s.rules)?s.rules:[]).map((t,r)=>({id:t.id||`rule-${r+1}`,startDate:t.startDate,endDate:t.endDate,days:[...new Set((Array.isArray(t.days)?t.days:[]).map(Number))],start:t.start,end:t.end,targetTier:Rt(t.targetTier)?t.targetTier:"ci_micro",label:String(t.label??"")}))}}function nt(e){const s=tl(e);if(!s||s.schemaVersion!==2||typeof s.enabled!="boolean"||!Array.isArray(s.rules))throw new Error("รูปแบบตารางเวลาไม่ถูกต้อง");if(!Rt(s.defaultTier))throw new Error("ระดับเครื่องเริ่มต้นไม่ถูกต้อง");if(!["Asia/Bangkok"].includes(s.timezone))throw new Error("โซนเวลาต้องเป็น Asia/Bangkok");if(s.rules.length>200)throw new Error("เพิ่มช่วงเวลาได้ไม่เกิน 200 ช่วง");for(const t of s.rules){if(!es(t.startDate)||!es(t.endDate)||t.startDate>t.endDate)throw new Error("กรุณาระบุวันที่เริ่มและสิ้นสุดให้ถูกต้อง");if(!Array.isArray(t.days)||!t.days.length||t.days.some(r=>!Number.isInteger(r)||r<0||r>6))throw new Error("กรุณาเลือกวันอย่างน้อยหนึ่งวัน");if(!Xa.test(t.start)||!Xa.test(t.end)||Ht(t.start)===Ht(t.end))throw new Error("เวลาเริ่มและเวลาสิ้นสุดต้องถูกต้องและไม่เท่ากัน");if(!Rt(t.targetTier))throw new Error("ระดับเครื่องในช่วงเวลาไม่ถูกต้อง")}if(s.enabled&&!s.rules.length)throw new Error("กรุณากำหนดอย่างน้อยหนึ่งช่วงเวลาก่อนเปิดใช้งาน");return s}function al(e,s){const t=ts(s),r=Xo(s,-1),l=ts(r),o=[];for(const p of e.rules){const n=Ht(p.start),i=Ht(p.end);if(n<i){s>=p.startDate&&s<=p.endDate&&p.days.includes(t)&&o.push({start:n,end:i,targetTier:p.targetTier,id:p.id});continue}s>=p.startDate&&s<=p.endDate&&p.days.includes(t)&&o.push({start:n,end:1440,targetTier:p.targetTier,id:p.id}),r>=p.startDate&&r<=p.endDate&&p.days.includes(l)&&o.push({start:0,end:i,targetTier:p.targetTier,id:p.id})}return o.filter(p=>p.end>p.start)}function Ia(e,s){const t=nt(e),r=new Set([0,1440]),l=al(t,s);for(const n of l)r.add(n.start),r.add(n.end);const o=[...r].sort((n,i)=>n-i),p=[];for(let n=0;n<o.length-1;n+=1){const i=o[n],d=o[n+1],a=i+(d-i)/2,f=l.filter(y=>a>=y.start&&a<y.end).reduce((y,b)=>Ot(b.targetTier)>Ot(y)?b.targetTier:y,t.defaultTier),x=p[p.length-1];(x==null?void 0:x.targetTier)===f&&x.end===i?x.end=d:p.push({start:i,end:d,targetTier:f})}return p}function sl(e,s=new Date){var p;const t=nt(e);if(!t.enabled)return null;const r=new Date(s.getTime()+Qo),l=As(r),o=r.getUTCHours()*60+r.getUTCMinutes();return((p=Ia(t,l).find(n=>o>=n.start&&o<n.end))==null?void 0:p.targetTier)??t.defaultTier}const nl=()=>({schemaVersion:2,enabled:!1,timezone:"Asia/Bangkok",defaultTier:"ci_micro",rules:[]}),jt={minimumMediumHoldMinutes:60,minimumSmallHoldMinutes:30,healthyStreakRequired:3,recoveryLockMinutes:60};function as(e={}){const s=(t,r,l,o)=>{const p=Number(t);return Number.isFinite(p)?Math.max(l,Math.min(o,p)):r};return{minimumMediumHoldMinutes:s(e.minimumMediumHoldMinutes,jt.minimumMediumHoldMinutes,0,24*60),minimumSmallHoldMinutes:s(e.minimumSmallHoldMinutes,jt.minimumSmallHoldMinutes,0,24*60),healthyStreakRequired:Math.round(s(e.healthyStreakRequired,jt.healthyStreakRequired,1,12)),recoveryLockMinutes:s(e.recoveryLockMinutes,jt.recoveryLockMinutes,0,24*60)}}const Jt={ci_micro:.01344,ci_small:.0206,ci_medium:.0822},Ms=(e,s)=>{const t=new Date(e.getTime());return t.setUTCDate(t.getUTCDate()+s),t},qs=e=>e.toISOString().slice(0,10);function Ns(){return Object.fromEntries(Object.keys(Jt).map(e=>[e,0]))}function rl(e,s){const t=Ns();for(const o of Ia(e,qs(s)))t[o.targetTier]+=o.end-o.start;const r=Object.fromEntries(Object.entries(t).map(([o,p])=>[o,p/60])),l=Object.entries(r).reduce((o,[p,n])=>o+n*Jt[p],0);return{...r,tierHours:r,tierMinutes:t,usd:l,mediumHours:r.ci_medium,smallHours:r.ci_small,microHours:r.ci_micro}}function da(e,s,t){const r={usd:0,days:t,tierHours:Ns()};for(let l=0;l<t;l+=1){const o=rl(e,Ms(s,l));r.usd+=o.usd;for(const p of Object.keys(r.tierHours))r.tierHours[p]+=o.tierHours[p]}return{...r,mediumHours:r.tierHours.ci_medium,smallHours:r.tierHours.ci_small,microHours:r.tierHours.ci_micro}}function ol(e,s){const t=nt(e),r=new Date(`${s}T00:00:00Z`);if(Number.isNaN(r.getTime())||qs(r)!==s)throw new Error("วันที่ประมาณค่าใช้จ่ายไม่ถูกต้อง");const l=Ms(r,-((r.getUTCDay()+6)%7)),o=new Date(Date.UTC(r.getUTCFullYear(),r.getUTCMonth(),1)),p=new Date(Date.UTC(r.getUTCFullYear(),r.getUTCMonth()+1,0)).getUTCDate(),n={day:da(t,r,1),week:da(t,l,7),month:da(t,o,p)};return n.defaultTier=t.defaultTier,n.defaultTierLabel=It(t.defaultTier),n.tierOrder=Object.keys(Jt).sort((i,d)=>Ot(i)-Ot(d)),n}const Ds=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัสบดี","ศุกร์","เสาร์"],qe=e=>String(e??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),Rs=[["ci_micro","Micro"],["ci_small","Small"],["ci_medium","Medium"]],Hs={ci_micro:"border-slate-300 bg-slate-50 text-slate-700",ci_small:"border-emerald-300 bg-emerald-50 text-emerald-800",ci_medium:"border-rose-300 bg-rose-50 text-rose-800"},ll=Ds,ia=[{key:"prayer",label:"🙏 ละหมาด",description:"ควบคุมช่วง polling และจอแสดงผลการเช็คชื่อละหมาด",features:["prayer_monitor"]},{key:"leave",label:"🚪 ออกนอกห้องเรียน",description:"ควบคุมจอติดตามนักเรียนออกนอกห้องเรียน",features:["leave_monitor"]},{key:"sports",label:"🏅 กีฬาสี",description:"ควบคุมจอสด scoreboard และคิว live ของกีฬาสี",features:["azizgames","azfutsal"]}],Pt=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10),ya=e=>`border rounded-lg px-3 py-1.5 text-xs transition ${e?"bg-indigo-700 border-indigo-700 text-white":"bg-white border-gray-300 text-gray-600 hover:bg-gray-50"}`,Os=e=>Rs.map(([s,t])=>`<option value="${s}" ${e===s?"selected":""}>${t}</option>`).join(""),ss=()=>({id:`rule-${Date.now()}-${Math.random().toString(16).slice(2)}`,startDate:Pt(),endDate:Pt(),days:[1,2,3,4,5],start:"07:45",end:"16:30",targetTier:"ci_medium",label:"ช่วงใช้งานหลัก"}),dl=(e,s)=>{const t=fo[e],r=s.features[e],l=yo(e,new Date,s),o=l.nextTransitionAt?new Date(l.nextTransitionAt).toLocaleString("th-TH",{timeZone:"Asia/Bangkok"}):"—";return`<section class="border rounded-2xl p-4" data-workload-feature="${e}">
    <div class="flex flex-wrap justify-between gap-3"><div><h3 class="font-bold">${t.label}</h3><p class="text-xs text-gray-500">${t.description}</p></div><div class="text-right text-xs"><div class="font-bold">${l.status}</div><div class="text-gray-500">เปลี่ยนถัดไป: ${qe(o)}</div></div></div>
    <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3"><label class="text-sm">Mode<select name="mode" class="block border rounded-lg p-2 w-full mt-1"><option ${r.mode==="AUTO"?"selected":""}>AUTO</option><option ${r.mode==="ON"?"selected":""}>ON</option><option ${r.mode==="OFF"?"selected":""}>OFF</option></select></label>
      ${t.dateRange?`<label class="text-sm">วันที่เริ่ม<input name="dateFrom" type="date" value="${qe(r.dateFrom||"")}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">วันที่สิ้นสุด<input name="dateTo" type="date" value="${qe(r.dateTo||"")}" class="block border rounded-lg p-2 w-full mt-1"></label>`:"<span></span><span></span>"}
      <div class="grid grid-cols-2 gap-2"><label class="text-sm">เริ่ม<input name="start" type="time" value="${qe(r.start)}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">สิ้นสุด<input name="end" type="time" value="${qe(r.end)}" class="block border rounded-lg p-2 w-full mt-1"></label></div>
    </div>
    <div class="grid grid-cols-2 gap-3 mt-3"><label class="text-sm">Buffer ก่อน (นาที)<input name="bufferBefore" type="number" min="0" max="1440" value="${r.bufferBefore}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">Buffer หลัง (นาที)<input name="bufferAfter" type="number" min="0" max="1440" value="${r.bufferAfter}" class="block border rounded-lg p-2 w-full mt-1"></label></div>
    <div class="flex flex-wrap gap-2 mt-3">${r.days.map((p,n)=>`<label class="inline-flex items-center gap-1 text-xs border rounded-lg px-2 py-1"><input type="checkbox" name="day-${n}" ${p?"checked":""}>${ll[n]}</label>`).join("")}</div>
  </section>`},il=e=>{try{return`<div class="flex h-9 overflow-hidden rounded-lg border bg-gray-100">${Ia(e,Pt()).map(t=>{const r=Math.max(1,(t.end-t.start)/1440*100),l=`${String(Math.floor(t.start/60)).padStart(2,"0")}:${String(t.start%60).padStart(2,"0")}`,o=`${String(Math.floor(t.end/60)).padStart(2,"0")}:${String(t.end%60).padStart(2,"0")}`;return`<div class="${Hs[t.targetTier]} border-r flex items-center justify-center text-[10px] font-bold overflow-hidden" style="width:${r}%" title="${It(t.targetTier)} ${l}–${o}">${r>8?`${It(t.targetTier)} ${l}–${o}`:""}</div>`}).join("")}</div>`}catch{return'<div class="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800">กรอกช่วงเวลาให้ครบเพื่อดูตัวอย่าง Timeline</div>'}},cl=(e,s)=>`<section class="bg-white border rounded-2xl p-4 shadow-sm" data-rule="${s}" data-rule-id="${qe(e.id)}">
  <div class="flex flex-wrap gap-3 items-end justify-between">
    <div class="flex flex-wrap gap-3 items-end"><label class="text-sm">วันที่เริ่ม<input required type="date" name="startDate" value="${qe(e.startDate)}" class="block border rounded-lg p-2 mt-1"></label><label class="text-sm">วันที่สิ้นสุด<input required type="date" name="endDate" value="${qe(e.endDate)}" class="block border rounded-lg p-2 mt-1"></label></div>
    <div class="flex gap-2"><button type="button" data-duplicate-rule class="border rounded-lg px-3 py-2 text-sm">ทำสำเนา</button><button type="button" data-remove-rule class="border rounded-lg px-3 py-2 text-sm text-red-700">ลบช่วงนี้</button></div>
  </div>
  <div class="mt-3 flex flex-wrap gap-2 items-center"><span class="text-sm font-medium mr-1">วันที่ใช้:</span>${Ds.map((t,r)=>`<button type="button" data-day-toggle="${r}" data-selected="${e.days.includes(r)}" class="${ya(e.days.includes(r))}">${t.slice(0,3)}</button>`).join("")}<button type="button" data-day-preset="weekdays" class="text-xs underline text-indigo-700 ml-2">จ–ศ</button><button type="button" data-day-preset="all" class="text-xs underline text-indigo-700">ทุกวัน</button></div>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3"><label class="text-sm">เวลาเริ่ม<input required type="time" name="start" value="${qe(e.start)}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">เวลาสิ้นสุด<input required type="time" name="end" value="${qe(e.end)}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">ระดับเครื่อง<select name="targetTier" class="block border rounded-lg p-2 w-full mt-1">${Os(e.targetTier)}</select></label><label class="text-sm">หมายเหตุ<input name="label" value="${qe(e.label)}" maxlength="80" placeholder="เช่น ช่วงเรียน / ช่วงกลางคืน" class="block border rounded-lg p-2 w-full mt-1"></label></div>
</section>`;async function fa(){document.querySelectorAll("[data-nav]").forEach(i=>{i.classList.toggle("bg-indigo-800",i.dataset.nav==="autoscale-settings"),i.classList.toggle("text-white",i.dataset.nav==="autoscale-settings"),i.classList.toggle("text-indigo-200",i.dataset.nav!=="autoscale-settings")}),document.getElementById("page-title").textContent="ตั้งค่ากำลังเครื่องฐานข้อมูล";const e=document.getElementById("main-content");e.innerHTML='<p class="p-6">กำลังโหลดตารางเวลา...</p>';let s,t,r={},l=Pt(),o="overview";try{const{data:i,error:d}=await be.from("system_config").select("key,value,updated_at").in("key",["autoscaleSchedule","autoscaleState","workloadSchedule"]);if(d)throw d;const a=i.find(y=>y.key==="autoscaleSchedule"),u=a!=null&&a.value?JSON.parse(a.value):nl();s={...nt(u),guardrail:as(u.guardrail)};const f=i.find(y=>y.key==="autoscaleState");r=f?{...JSON.parse(f.value),updatedAt:f.updated_at}:{};const x=i.find(y=>y.key==="workloadSchedule");t=Ga(x!=null&&x.value?JSON.parse(x.value):xo())}catch(i){e.innerHTML=`<p class="p-6 text-red-600">โหลดไม่สำเร็จ: ${qe(i.message)}</p>`;return}const p=()=>{var i,d,a,u,f;return{schemaVersion:2,enabled:s.enabled,timezone:"Asia/Bangkok",defaultTier:((i=e.querySelector("[name=defaultTier]"))==null?void 0:i.value)||s.defaultTier,guardrail:{minimumMediumHoldMinutes:Number(((d=e.querySelector("[name=minimumMediumHoldMinutes]"))==null?void 0:d.value)||s.guardrail.minimumMediumHoldMinutes),minimumSmallHoldMinutes:Number(((a=e.querySelector("[name=minimumSmallHoldMinutes]"))==null?void 0:a.value)||s.guardrail.minimumSmallHoldMinutes),healthyStreakRequired:Number(((u=e.querySelector("[name=healthyStreakRequired]"))==null?void 0:u.value)||s.guardrail.healthyStreakRequired),recoveryLockMinutes:Number(((f=e.querySelector("[name=recoveryLockMinutes]"))==null?void 0:f.value)||s.guardrail.recoveryLockMinutes)},rules:[...e.querySelectorAll("[data-rule]")].map((x,y)=>({id:x.dataset.ruleId||`rule-${y+1}`,startDate:x.querySelector("[name=startDate]").value,endDate:x.querySelector("[name=endDate]").value,days:[...x.querySelectorAll('[data-day-toggle][data-selected="true"]')].map(b=>Number(b.dataset.dayToggle)),start:x.querySelector("[name=start]").value,end:x.querySelector("[name=end]").value,targetTier:x.querySelector("[name=targetTier]").value,label:x.querySelector("[name=label]").value}))}},n=()=>{let i=null;try{i=s.enabled?sl(s):null}catch{}const d=i?It(i):s.enabled?"กรุณาตรวจตารางเวลา":"คงระดับเดิม",a=Number(r.scheduleSchemaVersion)>=2,u=Rs.map(([b,C])=>`<span class="inline-flex items-center gap-2 border rounded-xl px-3 py-2 ${Hs[b]}"><span class="font-bold">${C}</span><span>$${Jt[b].toFixed(5)}/ชม.</span></span>`).join("");e.innerHTML=`<div class="space-y-5 animate-fade">
      <div role="tablist" aria-label="กลุ่มการตั้งค่ากำลังเครื่อง" class="bg-white border rounded-2xl p-2 shadow-sm flex flex-wrap gap-2"><button type="button" role="tab" data-autoscale-tab="overview" class="flex-1 min-w-[145px] rounded-xl px-4 py-3 text-sm font-bold transition">📊 ภาพรวม</button><button type="button" role="tab" data-autoscale-tab="schedule" class="flex-1 min-w-[190px] rounded-xl px-4 py-3 text-sm font-bold transition">🗓️ ตารางปรับกำลังเครื่อง</button>${ia.map(b=>`<button type="button" role="tab" data-autoscale-tab="${b.key}" class="flex-1 min-w-[145px] rounded-xl px-4 py-3 text-sm font-bold transition">${b.label}</button>`).join("")}</div>
      <div id="autoscale-panel-overview" data-autoscale-panel="overview" role="tabpanel" class="space-y-5"><div class="bg-white border rounded-2xl p-5 shadow-sm"><h2 class="font-bold text-lg">🗓️ ตารางปรับกำลังเครื่อง (เวลาไทย)</h2>${r.mode!=="schedule"||!a?'<p class="mt-3 text-red-700">backend ยังไม่พร้อมสำหรับตาราง Micro / Small / Medium — กรุณา deploy autoscale-tick รุ่นใหม่ แล้วกดรีเฟรชสถานะก่อนบันทึก</p>':""}<p class="text-sm text-gray-600 mt-2">ระบบจะเลือกเป้าหมายตามช่วงเวลาที่กำหนด: Micro → Small → Medium และจะลดระดับก็ต่อเมื่อ health/guardrail ผ่าน</p><p class="text-sm text-gray-600 mt-2">ปิดใช้งาน = หยุดสั่งปรับเครื่องและคงระดับปัจจุบัน ไม่ใช่ปิดฐานข้อมูล</p><div class="mt-4 border rounded-xl p-4 ${s.enabled?"bg-green-50 border-green-300 text-green-900":"bg-gray-100 border-gray-300 text-gray-800"}"><p class="text-lg font-bold">สถานะตาราง: ${s.enabled?"🟢 เปิดใช้งาน":"⚪ ปิดใช้งาน"}</p><p class="text-sm mt-1">เป้าหมายตามเวลาตอนนี้: <strong>${d}</strong></p></div><p class="text-xs text-gray-500 mt-2">ระดับเครื่องที่ตรวจจาก Supabase: ${qe(r.currentTier||"ยังไม่มีข้อมูล")} · ตรวจระดับจริงล่าสุด: ${r.currentTierObservedAt?qe(new Date(r.currentTierObservedAt).toLocaleString("th-TH",{timeZone:"Asia/Bangkok"})):"ยังไม่เคยตรวจ"}</p><p class="text-xs text-gray-500 mt-1">สถานะงาน: ${qe(r.status||"—")} · คำสั่งที่รอยืนยัน: ${qe(r.pendingTier?It(r.pendingTier):"ไม่มี")}</p>${r.lastError?`<p class="text-xs text-amber-700 mt-1">รายละเอียด: ${qe(r.lastError)}</p>`:""}<div class="flex flex-wrap gap-3 mt-4"><button id="as-enable" class="border rounded-xl px-4 py-2 ${s.enabled?"bg-green-700 border-green-700 text-white":"bg-white border-green-700 text-green-800"}">เปิดใช้งาน${s.enabled?" ✓":""}</button><button id="as-disable" class="border rounded-xl px-4 py-2 ${s.enabled?"bg-white border-gray-300 text-gray-700":"bg-gray-700 border-gray-700 text-white"}">ปิดใช้งาน${s.enabled?"":" ✓"}</button><button id="as-refresh" class="border rounded-xl px-4 py-2">รีเฟรชสถานะ</button></div></div><div class="bg-white border rounded-2xl p-5 shadow-sm"><h2 class="font-bold">💰 ราคาอ้างอิง Compute</h2><div class="flex flex-wrap gap-2 mt-3">${u}</div><label class="block text-sm mt-4">วันที่อ้างอิง <input id="as-cost-date" type="date" value="${l}" class="border rounded-lg p-2 mt-1"></label><div id="as-cost-tags" class="flex flex-wrap gap-3 mt-4"></div><p class="text-xs text-gray-500 mt-3">เป็นค่าประมาณตามตาราง ไม่ใช่ยอดบิลจริง และควรตรวจราคากับ Supabase ก่อนใช้งานจริง</p></div></div>
      <form id="as-form" data-autoscale-panel="schedule" role="tabpanel" class="space-y-4"><section class="border rounded-2xl p-4 bg-amber-50"><h3 class="font-bold">🛡️ Guardrail การลดระดับ</h3><p class="text-xs text-gray-600 mt-1">การเปลี่ยนขึ้นทำได้ในรอบตรวจถัดไป ส่วนการลดจะรอ health ปกติ, healthy streak และช่วง hold ที่กำหนด</p><div class="grid grid-cols-1 md:grid-cols-4 gap-3 mt-3"><label class="text-sm">Hold หลัง Medium (นาที)<input name="minimumMediumHoldMinutes" type="number" min="0" max="1440" value="${s.guardrail.minimumMediumHoldMinutes}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">Hold หลัง Small (นาที)<input name="minimumSmallHoldMinutes" type="number" min="0" max="1440" value="${s.guardrail.minimumSmallHoldMinutes}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">Healthy streak (รอบ)<input name="healthyStreakRequired" type="number" min="1" max="12" value="${s.guardrail.healthyStreakRequired}" class="block border rounded-lg p-2 w-full mt-1"></label><label class="text-sm">Recovery lock (นาที)<input name="recoveryLockMinutes" type="number" min="0" max="1440" value="${s.guardrail.recoveryLockMinutes}" class="block border rounded-lg p-2 w-full mt-1"></label></div></section><section class="border rounded-2xl p-4 bg-white"><div class="flex flex-wrap justify-between gap-3 items-end"><div><h3 class="font-bold">ตารางช่วงเวลา</h3><p class="text-xs text-gray-500 mt-1">กำหนดวันซ้ำได้หลายวัน และกรอกข้ามวันได้ เช่น 22:00–02:00</p></div><label class="text-sm">ระดับพื้นฐานนอกช่วงเวลา<select name="defaultTier" class="border rounded-lg p-2 ml-2">${Os(s.defaultTier)}</select></label></div><div class="mt-4">${il(s)}</div></section><div id="as-rules" class="space-y-4">${s.rules.map(cl).join("")}</div><div class="flex flex-wrap gap-3"><button type="button" id="as-add" class="border bg-white rounded-xl px-4 py-2">＋ เพิ่มช่วงเวลา</button><button type="button" id="as-weekday-template" class="border bg-white rounded-xl px-4 py-2">สร้างตารางวันเรียนพื้นฐาน</button><button type="submit" class="bg-indigo-700 text-white rounded-xl px-4 py-2">บันทึกตารางเวลา</button></div><p class="text-xs text-gray-500">ระบบจะเลือก tier สูงสุดเมื่อช่วงเวลาซ้อนกัน และมีผลในรอบตรวจถัดไป ปกติทุก 5 นาที</p></form>
      ${ia.map(b=>`<section id="autoscale-panel-${b.key}" data-autoscale-panel="${b.key}" role="tabpanel" class="bg-white border rounded-2xl p-5 shadow-sm"><h2 class="font-bold text-lg">${b.label}</h2><p class="text-sm text-gray-600 mt-2">${b.description} · AUTO ใช้ตาราง, ON บังคับเปิด, OFF บังคับปิด</p><div class="space-y-4 mt-4">${b.features.map(C=>dl(C,t)).join("")}</div></section>`).join("")}
      <div data-autoscale-workload-actions class="hidden flex gap-3 bg-white border rounded-2xl p-4 shadow-sm"><button type="button" id="workload-save" class="bg-indigo-700 text-white rounded-xl px-4 py-2">บันทึกการตั้งค่า Workload ทั้งหมด</button><button type="button" id="workload-refresh" class="border rounded-xl px-4 py-2">รีเฟรช Workload</button><p class="self-center text-xs text-gray-500">บันทึกครั้งเดียว ครอบคลุมทุกแท็บ</p></div>
    </div>`;const f=b=>{o=b,e.querySelectorAll("[data-autoscale-tab]").forEach(c=>{const v=c.dataset.autoscaleTab===o;c.setAttribute("aria-selected",String(v)),c.classList.toggle("bg-indigo-700",v),c.classList.toggle("text-white",v),c.classList.toggle("shadow-sm",v),c.classList.toggle("bg-gray-100",!v),c.classList.toggle("text-gray-700",!v)}),e.querySelectorAll("[data-autoscale-panel]").forEach(c=>c.classList.toggle("hidden",c.dataset.autoscalePanel!==o));const C=ia.some(c=>c.key===o);e.querySelectorAll("[data-autoscale-workload-actions]").forEach(c=>c.classList.toggle("hidden",!C))};e.querySelectorAll("[data-autoscale-tab]").forEach(b=>{b.id=`autoscale-tab-${b.dataset.autoscaleTab}`,b.onclick=()=>f(b.dataset.autoscaleTab)}),f(o);const x=()=>{try{const b=ol({...p(),enabled:!1},l);e.querySelector("#as-cost-tags").innerHTML=[["day","รายวัน"],["week","รายสัปดาห์"],["month","รายเดือน"]].map(([C,c])=>{const v=b[C];return`<span class="border bg-indigo-50 text-indigo-900 rounded-xl px-4 py-3"><span class="block text-xs">${c} (${v.days} วัน)</span><strong>$${v.usd.toFixed(4)}</strong><span class="block text-xs">Micro ${v.microHours.toFixed(1)} ชม. · Small ${v.smallHours.toFixed(1)} ชม. · Medium ${v.mediumHours.toFixed(1)} ชม.</span></span>`}).join("")}catch{const b=e.querySelector("#as-cost-tags");b&&(b.textContent="กรุณากรอกวันที่ เวลา วัน และระดับเครื่องให้ครบเพื่อคำนวณ")}};e.querySelector("#as-cost-date").onchange=b=>{l=b.target.value,x()},e.querySelector("#as-form").addEventListener("input",x),x();const y=async b=>{try{const C=b===!1?{...s,enabled:!1}:{...p(),enabled:b===!0?!0:s.enabled},c=nt(C);if(!a||c.enabled&&r.mode!=="schedule")throw new Error("backend ยังไม่พร้อมสำหรับ schema ตารางใหม่ กรุณา deploy autoscale-tick แล้วกดรีเฟรชสถานะก่อน");e.querySelectorAll("button").forEach(O=>{O.disabled=!0});const{error:v}=await be.from("system_config").upsert({key:"autoscaleSchedule",value:JSON.stringify(c),updated_at:new Date().toISOString()},{onConflict:"key"});if(v)throw v;s={...c,guardrail:as(c.guardrail)},n(),S("บันทึกแล้ว มีผลในรอบตรวจถัดไป","success")}catch(C){S(qe(C.message),"error"),e.querySelectorAll("button").forEach(c=>{c.disabled=!1})}};e.querySelector("#as-form").onsubmit=b=>{b.preventDefault(),y()},e.querySelector("#as-enable").onclick=()=>y(!0),e.querySelector("#as-disable").onclick=()=>y(!1),e.querySelector("#as-refresh").onclick=()=>{confirm("รีเฟรชจะทิ้งการแก้ไขที่ยังไม่บันทึก ต้องการดำเนินการหรือไม่?")&&fa()},e.querySelector("#as-add").onclick=()=>{s=nt({...p(),enabled:!1}),s.rules.push(ss()),n()},e.querySelector("#as-weekday-template").onclick=()=>{s=nt({...p(),enabled:!1}),s.rules=[ss()],n()},e.querySelectorAll("[data-remove-rule]").forEach(b=>b.onclick=()=>{s=nt({...p(),enabled:!1});const C=b.closest("[data-rule]");s.rules.splice(Number(C.dataset.rule),1),n()}),e.querySelectorAll("[data-duplicate-rule]").forEach(b=>b.onclick=()=>{s=nt({...p(),enabled:!1});const C=b.closest("[data-rule]"),c={...s.rules[Number(C.dataset.rule)],id:`rule-${Date.now()}`,label:`${s.rules[Number(C.dataset.rule)].label||"ช่วงเวลา"} สำเนา`};s.rules.splice(Number(C.dataset.rule)+1,0,c),n()}),e.querySelectorAll("[data-day-toggle]").forEach(b=>b.onclick=()=>{const C=b.dataset.selected!=="true";b.dataset.selected=String(C),b.className=ya(C),x()}),e.querySelectorAll("[data-day-preset]").forEach(b=>b.onclick=()=>{const C=b.closest("[data-rule]"),c=b.dataset.dayPreset==="all"?[0,1,2,3,4,5,6]:[1,2,3,4,5];C.querySelectorAll("[data-day-toggle]").forEach(v=>{const O=c.includes(Number(v.dataset.dayToggle));v.dataset.selected=String(O),v.className=ya(O)}),x()}),e.querySelector("#workload-save").onclick=async()=>{try{e.querySelectorAll("button").forEach(b=>{b.disabled=!0}),t=Ga({schemaVersion:1,timezone:"Asia/Bangkok",features:Object.fromEntries([...e.querySelectorAll("[data-workload-feature]")].map(b=>{var C,c;return[b.dataset.workloadFeature,{mode:b.querySelector("[name=mode]").value,dateFrom:((C=b.querySelector("[name=dateFrom]"))==null?void 0:C.value)||null,dateTo:((c=b.querySelector("[name=dateTo]"))==null?void 0:c.value)||null,start:b.querySelector("[name=start]").value,end:b.querySelector("[name=end]").value,bufferBefore:Number(b.querySelector("[name=bufferBefore]").value||0),bufferAfter:Number(b.querySelector("[name=bufferAfter]").value||0),days:[...b.querySelectorAll("input[type=checkbox][name^=day-]")].map(v=>v.checked)}]}))}),await bo(t),S("บันทึก Workload Control แล้ว","success"),n()}catch(b){S(qe(b.message),"error"),e.querySelectorAll("button").forEach(C=>{C.disabled=!1})}},e.querySelector("#workload-refresh").onclick=()=>{confirm("รีเฟรชจะทิ้งการแก้ไขที่ยังไม่บันทึก ต้องการดำเนินการหรือไม่?")&&fa()}};n()}const ul=1e3,pl=250,ml=6e4,Ps="pp5-full-backup",zs=1,gl="pp5-full-backup-state",yt="sessions",xl=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298];class Fs{constructor(){this.state=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),this.buffer=new Uint8Array(64),this.bufferLength=0,this.bytes=0}update(s){this.bytes+=s.byteLength;let t=0;if(this.bufferLength){const r=Math.min(64-this.bufferLength,s.byteLength);this.buffer.set(s.subarray(0,r),this.bufferLength),this.bufferLength+=r,t+=r,this.bufferLength===64&&(this.process(this.buffer),this.bufferLength=0)}for(;t+64<=s.byteLength;)this.process(s.subarray(t,t+64)),t+=64;return t<s.byteLength&&(this.buffer.set(s.subarray(t),0),this.bufferLength=s.byteLength-t),this}process(s){const t=new Uint32Array(64);for(let u=0;u<16;u++){const f=u*4;t[u]=(s[f]<<24|s[f+1]<<16|s[f+2]<<8|s[f+3])>>>0}for(let u=16;u<64;u++){const f=t[u-15],x=t[u-2],y=(f>>>7|f<<25)^(f>>>18|f<<14)^f>>>3,b=(x>>>17|x<<15)^(x>>>19|x<<13)^x>>>10;t[u]=t[u-16]+y+t[u-7]+b>>>0}let[r,l,o,p,n,i,d,a]=this.state;for(let u=0;u<64;u++){const f=(n>>>6|n<<26)^(n>>>11|n<<21)^(n>>>25|n<<7),x=n&i^~n&d,y=a+f+x+xl[u]+t[u]>>>0,b=(r>>>2|r<<30)^(r>>>13|r<<19)^(r>>>22|r<<10),C=r&l^r&o^l&o,c=b+C>>>0;a=d,d=i,i=n,n=p+y>>>0,p=o,o=l,l=r,r=y+c>>>0}this.state[0]=this.state[0]+r>>>0,this.state[1]=this.state[1]+l>>>0,this.state[2]=this.state[2]+o>>>0,this.state[3]=this.state[3]+p>>>0,this.state[4]=this.state[4]+n>>>0,this.state[5]=this.state[5]+i>>>0,this.state[6]=this.state[6]+d>>>0,this.state[7]=this.state[7]+a>>>0}hex(){const s=this.bytes*8,t=this.bufferLength<56?56-this.bufferLength:120-this.bufferLength,r=new Uint8Array(t+8);r[0]=128;const l=Math.floor(s/4294967296),o=s>>>0;return r[r.length-8]=l>>>24&255,r[r.length-7]=l>>>16&255,r[r.length-6]=l>>>8&255,r[r.length-5]=l&255,r[r.length-4]=o>>>24&255,r[r.length-3]=o>>>16&255,r[r.length-2]=o>>>8&255,r[r.length-1]=o&255,this.update(r),[...this.state].map(p=>p.toString(16).padStart(8,"0")).join("")}}function Ca(e){return String(e??"").replace(/[^0-9A-Za-zก-๙._-]+/g,"-").replace(/^-+|-+$/g,"")||"pp5"}function bl(){return Us("full")}function yl(){return Us("term")}function Us(e){if(typeof window>"u"||typeof window.showSaveFilePicker!="function")return null;const s=`pp5-${e}-backup-${Ca(new Date().toISOString().replace(/[:.]/g,"-"))}.jsonl.gz`;let t;try{t=window.showSaveFilePicker({suggestedName:s,types:[{description:"ไฟล์สำรอง ปพ.5",accept:{"application/gzip":[".jsonl.gz"]}}]})}catch(l){t=Promise.reject(l)}const r=t.then(l=>({fileHandle:l}),l=>({error:l}));return{fileName:s,fileHandlePromise:r}}async function Qt(e){const s=new Fs,t=e.stream().getReader();for(;;){const{value:r,done:l}=await t.read();if(l)break;r!=null&&r.byteLength&&s.update(r)}return s.hex()}function Vs(e,s){const t=URL.createObjectURL(e),r=document.createElement("a");r.href=t,r.download=s,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(t),1500)}function Ba(){return new Promise((e,s)=>{if(typeof indexedDB>"u")return e(null);const t=indexedDB.open(gl,1);t.onupgradeneeded=()=>t.result.createObjectStore(yt,{keyPath:"id"}),t.onsuccess=()=>e(t.result),t.onerror=()=>s(t.error??new Error("เปิดพื้นที่บันทึกจุดสำรองข้อมูลไม่สำเร็จ"))})}async function Zt(e="active"){const s=await Ba();return s?new Promise((t,r)=>{const l=s.transaction(yt,"readonly").objectStore(yt).get(e);l.onsuccess=()=>{s.close(),t(l.result??null)},l.onerror=()=>{s.close(),r(l.error)}}):null}async function rt(e,s=e.id??"active"){const t=await Ba();return t?new Promise((r,l)=>{const o=t.transaction(yt,"readwrite").objectStore(yt).put({...e,id:s});o.onsuccess=()=>{t.close(),r(!0)},o.onerror=()=>{t.close(),l(o.error)}}):!1}async function Xt(e="active"){const s=await Ba();if(s)return new Promise((t,r)=>{const l=s.transaction(yt,"readwrite").objectStore(yt).delete(e);l.onsuccess=()=>{s.close(),t()},l.onerror=()=>{s.close(),r(l.error)}})}async function ha(e){if(!e)throw new Error("ไม่พบไฟล์สำรองเดิมสำหรับทำต่อ");const s={mode:"readwrite"};if(typeof e.queryPermission=="function"&&await e.queryPermission(s)!=="granted"&&(typeof e.requestPermission!="function"||await e.requestPermission(s)!=="granted"))throw new Error("ไม่ได้รับสิทธิ์เขียนไฟล์สำรองเดิม กรุณาอนุญาตการเข้าถึงไฟล์แล้วลองใหม่");try{await e.getFile()}catch(t){if((t==null?void 0:t.name)==="NotFoundError"){const r=new Error("ไม่พบไฟล์สำรองเดิมแล้ว กรุณาล้างงานสำรองค้างและเลือกตำแหน่งไฟล์ใหม่");throw r.code="BACKUP_FILE_MISSING",r}throw t}}async function fl(e){if(typeof CompressionStream>"u")throw new Error("เบราว์เซอร์นี้ไม่รองรับการบีบอัดไฟล์สำรอง");const s=new CompressionStream("gzip"),t=s.writable.getWriter();return await t.write(new TextEncoder().encode(e)),await t.close(),new Uint8Array(await new Response(s.readable).arrayBuffer())}async function zt(e,s=0){let t=s;return{get offset(){return t},async write(r){const l=await fl(r),o=await e.createWritable({keepExistingData:!0});try{await o.truncate(t),await o.seek(t),await o.write(l),await o.close(),t+=l.byteLength}catch(p){try{await o.abort()}catch{}throw p}},async close(){},async abort(){}}}async function mt(e,s,t,{timeoutMs:r=ml}={}){for(let o=1;o<=4;o+=1){const p=typeof AbortController<"u"?new AbortController:null,n=Date.now();let i,d;try{t==null||t(`กำลังติดต่อฐานข้อมูล: ${s} · ครั้งที่ ${o}/4`);const a=Promise.resolve().then(()=>e(p==null?void 0:p.signal));let u;return r>0&&(u=new Promise((f,x)=>{i=setTimeout(()=>{p==null||p.abort();const y=new Error(`รอฐานข้อมูลตอบกลับเกิน ${Math.round(r/1e3)} วินาที (${s})`);y.code="BACKUP_REQUEST_TIMEOUT",x(y)},r)})),d=setInterval(()=>{const f=Math.floor((Date.now()-n)/1e3);t==null||t(`กำลังรอฐานข้อมูลตอบกลับ: ${s} · ${f} วินาที · ครั้งที่ ${o}/4`)},1e4),await(u?Promise.race([a,u]):a)}catch(a){const u=p!=null&&p.signal.aborted?Object.assign(new Error(`รอฐานข้อมูลตอบกลับเกิน ${Math.round(r/1e3)} วินาที (${s})`),{code:"BACKUP_REQUEST_TIMEOUT"}):a;if(o>=4)throw u;t==null||t(`${(u==null?void 0:u.message)||`เชื่อมต่อ ${s} ไม่สำเร็จ`} · กำลังลองใหม่ครั้งที่ ${o}/3...`),await new Promise(f=>setTimeout(f,750*2**(o-1)))}finally{clearTimeout(i),clearInterval(d)}}}async function ca(){var t,r,l,o;const e=await Zt().catch(()=>null);if(!e)return null;const s=Gs(e);return{fileName:e.fileName,phase:e.phase,tableIndex:e.tableIndex??0,tableCount:((t=e.catalog)==null?void 0:t.length)??0,tableName:((l=(r=e.catalog)==null?void 0:r[e.tableIndex])==null?void 0:l.table_name)??null,rowOffset:e.tableCount??e.tableOffset??0,storageIndex:e.storageIndex??0,storageCount:((o=e.storageObjects)==null?void 0:o.length)??0,progress:s}}async function hl(){await Xt()}function Ft(e,s){return`term:${Number(e)}:${Number(s)}`}async function ns(e,s){const t=await Zt(Ft(e,s)).catch(()=>null);return t!=null&&t.fileHandle?{fileName:t.fileName,academicYear:t.academicYear,semester:t.semester,counts:t.counts??{},completedRows:Object.values(t.counts??{}).reduce((r,l)=>r+Number(l||0),0)+Number(t.tableCount||0),totalRows:Object.values(t.expectedCounts??{}).reduce((r,l)=>r+Number(l||0),0)}:null}async function vl(e,s){await Xt(Ft(e,s))}function Gs(e,s={}){var b;const t=(e==null?void 0:e.catalog)??[],r=(e==null?void 0:e.counts)??{},l=s.phase??(e==null?void 0:e.phase)??"tables",o=s.tableIndex??(e==null?void 0:e.tableIndex)??0,p=s.tableCount??(e==null?void 0:e.tableCount)??0,n=s.storageIndex??(e==null?void 0:e.storageIndex)??0,i=s.storageCount??((b=e==null?void 0:e.storageObjects)==null?void 0:b.length)??0,d=t.map(C=>Math.max(Number(C.estimated_rows)||0,0)),a=d.reduce((C,c)=>C+c,0),u=d.slice(0,o).reduce((C,c,v)=>{var O;return C+(c||Number(r[(O=t[v])==null?void 0:O.table_name])||0)},0),f=d[o]||0,x=a>0?Math.min(1,(u+Math.min(p,f||p))/a):t.length>0?Math.min(1,(o+(p>0?.5:0))/t.length):0;return{percent:l==="tables"?Math.min(89,Math.round(x*90)):l==="storage"?Math.min(99,90+(i>0?Math.round(n/i*9):0)):l==="finalizing"?99:0,estimatedTotalRows:a,completedRows:u+p,currentTableRows:p,currentTableEstimate:f,tableIndex:o,tableCount:t.length,storageIndex:n,storageCount:i}}function wl(e){const s=new Map(e.map(o=>[o.table_name,o])),t=new Map,r=[],l=o=>{var p;if(t.get(o)!==2&&t.get(o)!==1){t.set(o,1);for(const n of((p=s.get(o))==null?void 0:p.depends_on)??[])s.has(n)&&l(n);t.set(o,2),r.push(s.get(o))}};for(const o of e)l(o.table_name);return r.filter(Boolean)}async function Ws(e,s=null){if(typeof CompressionStream>"u")throw new Error("เบราว์เซอร์นี้ไม่รองรับการบีบอัดไฟล์สำรอง กรุณาใช้ Chrome, Edge หรือ Safari รุ่นปัจจุบัน");const t=new CompressionStream("gzip"),r=t.writable.getWriter();if(s||typeof window<"u"&&typeof window.showSaveFilePicker=="function"){const i=await(s??await window.showSaveFilePicker({suggestedName:e,types:[{description:"ไฟล์สำรอง ปพ.5",accept:{"application/gzip":[".jsonl.gz"]}}]})).createWritable(),[d,a]=t.readable.tee(),u=d.pipeTo(i),f=new Fs;let x=0;const y=(async()=>{const b=a.getReader();for(;;){const{value:C,done:c}=await b.read();if(c)break;C!=null&&C.byteLength&&(f.update(C),x+=C.byteLength)}})();return{async write(b){await r.write(new TextEncoder().encode(b))},async close(){return await r.close(),await Promise.all([u,y]),{blob:null,sha256:f.hex(),byteSize:x,savedToDisk:!0}},async abort(){try{await r.abort()}catch{}try{await i.abort()}catch{}}}}const l=[],o=t.readable.getReader(),p=(async()=>{for(;;){const{value:n,done:i}=await o.read();if(i)break;n!=null&&n.byteLength&&l.push(n)}})();return{async write(n){await r.write(new TextEncoder().encode(n))},async close(){await r.close(),await p;const n=new Blob(l,{type:"application/gzip"});return{blob:n,sha256:await Qt(n),byteSize:n.size,savedToDisk:!1}}}}async function ua(e,s=null){s==null||s("ส่งคำขอรายการตารางไปยังฐานข้อมูล");const{data:t,error:r}=await be.rpc("admin_full_backup_catalog").abortSignal(e);if(r)throw r;const l=Array.isArray(t)?t:[];if(!l.length)throw new Error("ไม่พบรายการข้อมูลสำหรับสำรอง");s==null||s(`ได้รับรายการ ${l.length.toLocaleString()} ตารางแล้ว · กำลังจัดลำดับความสัมพันธ์`);const o=wl(l);if(o.length!==l.length)throw new Error("จัดเตรียมรายการตารางสำรองไม่ครบ");return s==null||s("จัดลำดับตารางแล้ว · กำลังเตรียมไฟล์สำรอง"),o}async function _l(e,s,t){const{data:r,error:l}=await be.rpc("admin_full_backup_read_cursor",{p_table:e,p_cursor:s||null,p_limit:ul}).abortSignal(t);if(l)throw l;const o=r&&typeof r=="object"&&!Array.isArray(r)?r:{rows:Array.isArray(r)?r:[],next_cursor:null,has_more:!1};return{rows:Array.isArray(o.rows)?o.rows:[],nextCursor:o.next_cursor||null,hasMore:!!o.has_more}}function rs(e,s,t,r,l,o={}){if(!e)return;e(r,l,Gs(s??{catalog:t,counts:{}},o))}async function $l(e){const{data:s,error:t}=await be.rpc("admin_full_backup_storage_catalog").abortSignal(e);if(t)throw t;return s??{buckets:[],objects:[]}}async function kl(e){const s=await new Promise((t,r)=>{const l=new FileReader;l.onload=()=>t(l.result),l.onerror=()=>r(l.error??new Error("อ่านไฟล์ Storage ไม่สำเร็จ")),l.readAsDataURL(e)});return String(s).split(",",2)[1]??""}function El(e,s="application/octet-stream"){const t=atob(e),r=new Uint8Array(t.length);for(let l=0;l<t.length;l++)r[l]=t.charCodeAt(l);return new Blob([r],{type:s})}async function Sl({onProgress:e,saveTarget:s=null}={}){var a,u,f,x;let t=await Zt().catch(()=>null),r,l,o,p=null,n=!1;if(t!=null&&t.fileHandle){if(e==null||e("ตรวจสอบสิทธิ์เข้าถึงไฟล์สำรองเดิม"),await ha(t.fileHandle),r=t.catalog??await ua(void 0,y=>e==null?void 0:e(y)),r.some(y=>y.estimated_rows==null)){const y=await mt(C=>ua(C,c=>e==null?void 0:e(c)),"สถิติรายการตาราง",e);y.length===r.length&&y.every((C,c)=>{var v;return C.table_name===((v=r[c])==null?void 0:v.table_name)})&&(r=y,t.catalog=y)}l=t.fileName,p=t.fileHandle,n=!0,o=await zt(p,t.byteOffset??0),t.status="running",await rt(t),e==null||e(`กำลังทำสำรองต่อจาก ${t.tableName??"จุดล่าสุด"}`)}else{let y=null;if(s!=null&&s.fileHandlePromise){e==null||e("กำลังรอเลือกตำแหน่งไฟล์สำรอง...");const{fileHandle:b,error:C}=await s.fileHandlePromise;if(C)throw C;y=b}e==null||e("กำลังอ่านรายการตาราง..."),r=await mt(b=>ua(b,C=>e==null?void 0:e(C)),"รายการตาราง",e),l=(s==null?void 0:s.fileName)??`pp5-full-backup-${Ca(new Date().toISOString().replace(/[:.]/g,"-"))}.jsonl.gz`,y?(e==null||e("ตรวจสอบสิทธิ์เขียนไฟล์สำรอง"),p=y,await ha(p),n=!0,t={id:"active",status:"running",fileName:l,fileHandle:p,catalog:r,paginationVersion:2,phase:"tables",tableIndex:0,tableCursor:null,tableCount:0,storageObjects:null,storageIndex:0,counts:{},headerWritten:!1,endWritten:!1,byteOffset:0},e==null||e("บันทึกจุดเริ่มต้นสำหรับทำสำรองต่อได้"),await rt(t),o=await zt(p,0)):o=await Ws(l)}const i=(t==null?void 0:t.counts)??{},d=async(y={})=>{!n||!t||(Object.assign(t,y,{byteOffset:o.offset??t.byteOffset??0,updatedAt:new Date().toISOString()}),await rt(t))};try{t!=null&&t.headerWritten||(await o.write(JSON.stringify({format:Ps,version:zs,created_at:new Date().toISOString(),scope:"all-public-application-tables",note:"รวมข้อมูลแอปพลิเคชันทั้งหมดใน public schema และไฟล์ใน Supabase Storage ไม่รวม auth.users รหัสผ่าน และระบบภายใน Supabase",catalog:r.map(P=>({table_name:P.table_name,depends_on:P.depends_on??[]}))})+`
`),await d({headerWritten:!0}));const y=n?t.tableIndex??0:0;for(let P=y;P<r.length;P+=1){const D=r[P];let I=n&&P===y?t.tableCursor??null:null,R=n&&P===y?t.tableCount??0:0;for(;;){const A=await mt(g=>_l(D.table_name,I,g),`ข้อมูล ${D.table_name}`,e),h=A.rows;if(h.length){const g=h.map(m=>JSON.stringify({kind:"row",table:D.table_name,row:m})).join(`
`)+`
`;await o.write(g),I=A.nextCursor,R+=h.length,await d({phase:"tables",tableIndex:P,tableCursor:I,tableCount:R})}if(rs(e,t,r,`สำรอง ${D.table_name} (${P+1}/${r.length})`,R,{phase:"tables",tableIndex:P,tableCount:R}),!A.hasMore)break}i[D.table_name]=R,await d({phase:"tables",tableIndex:P+1,tableCursor:null,tableCount:0,counts:i})}let b=t==null?void 0:t.storageObjects;b||(b=(await mt(D=>$l(D),"รายการไฟล์ Storage",e)).objects??[],await d({phase:"storage",storageObjects:b,storageIndex:0}));const C=n?t.storageIndex??0:0;for(let P=C;P<b.length;P+=1){const D=b[P],I=await mt(async()=>{const{data:h,error:g}=await be.storage.from(D.bucket_id).download(D.name);if(g)throw new Error(`สำรองไฟล์ Storage ${D.bucket_id}/${D.name} ไม่สำเร็จ: ${g.message}`);return h},`ไฟล์ ${D.bucket_id}/${D.name}`,e,{timeoutMs:0}),R=await kl(I);await o.write(JSON.stringify({kind:"storage",bucket:D.bucket_id,name:D.name,content_type:I.type||((a=D.metadata)==null?void 0:a.mimetype)||"application/octet-stream",data:R})+`
`);const A=`storage:${D.bucket_id}`;i[A]=(i[A]??0)+1,await d({phase:"storage",storageIndex:P+1,counts:i}),rs(e,t,r,`สำรองไฟล์ ${D.bucket_id} (${P+1}/${b.length})`,i[A],{phase:"storage",storageIndex:P+1,storageCount:b.length})}t!=null&&t.endWritten||(await o.write(JSON.stringify({kind:"end",counts:i})+`
`),await d({phase:"finalizing",endWritten:!0,counts:i}));let c;if(n){const P=await p.getFile();c={blob:null,sha256:await Qt(P),byteSize:P.size,savedToDisk:!0}}else c=await o.close();const{data:v,error:O}=await be.rpc("admin_record_full_backup",{p_file_name:l,p_byte_size:c.byteSize,p_sha256:c.sha256,p_table_counts:i});if(O)throw O;return c.blob&&Vs(c.blob,l),await Xt(),{backupId:v==null?void 0:v.id,fileName:l,byteSize:c.byteSize,sha256:c.sha256,counts:i,tableCount:r.length,savedToDisk:c.savedToDisk}}catch(y){throw n&&t&&(t.status="paused",await rt(t).catch(()=>{})),await((x=(u=o==null?void 0:o.abort)==null?void 0:(f=u.call(o)).catch)==null?void 0:x.call(f,()=>{})),y}}async function Ll({onProgress:e,saveTarget:s=null,resume:t=!1,academicYear:r,semester:l}={}){var u,f,x,y,b;let o=null,p=null,n=null,i=!1,d,a=(s==null?void 0:s.fileName)??`pp5-term-backup-${Ca(new Date().toISOString().replace(/[:.]/g,"-"))}.jsonl.gz`;try{if(t){if(n=await Zt(Ft(r,l)).catch(()=>null),!n)throw new Error("ไม่พบงานสำรองภาคเรียนที่ทำต่อได้ กรุณาเริ่มสำรองใหม่");await ha(n.fileHandle),d=n.manifest,a=n.fileName,p=n.fileHandle,i=!0,o=await zt(p,n.byteOffset??0),e==null||e(`ทำสำรองต่อจาก ${n.table??"จุดล่าสุด"}`)}else if(s!=null&&s.fileHandlePromise){e==null||e("กำลังรอเลือกตำแหน่งไฟล์สำรองภาคเรียน");const{fileHandle:g,error:m}=await s.fileHandlePromise;if(m)throw m;p=g}d||(d=await mt(async g=>{const{data:m,error:E}=await be.rpc("admin_term_backup_catalog").abortSignal(g);if(E)throw E;return m},"สรุปข้อมูลภาคเรียน",e));const C={attendances:Number((u=d==null?void 0:d.counts)==null?void 0:u.attendances),prayer_records:Number((f=d==null?void 0:d.counts)==null?void 0:f.prayer_records)};if(!Number.isInteger(d==null?void 0:d.academic_year)||![1,2].includes(Number(d==null?void 0:d.semester))||!Number.isSafeInteger(C.attendances)||C.attendances<0||!Number.isSafeInteger(C.prayer_records)||C.prayer_records<0)throw new Error("ข้อมูลสรุปสำหรับสำรองภาคเรียนไม่ถูกต้อง");if(n&&(Number(n.academicYear)!==Number(d.academic_year)||Number(n.semester)!==Number(d.semester)||JSON.stringify(n.expectedCounts)!==JSON.stringify(C)))throw new Error("ข้อมูลภาคเรียนเปลี่ยนจากตอนเริ่มสำรอง กรุณาล้างงานค้างและเริ่มใหม่เพื่อป้องกันไฟล์ไม่ครบ");const c=C.attendances+C.prayer_records;if(!p&&c>1e5)throw new Error("ข้อมูลมีขนาดใหญ่ กรุณาใช้ Chrome หรือ Edge ที่รองรับการเลือกตำแหน่งไฟล์โดยตรง");o||(e==null||e("ได้รับจำนวนข้อมูลแล้ว · กำลังเตรียมไฟล์สำรอง"),o=p?await zt(p,0):await Ws(a),i=!!p,i&&(n={id:Ft(d.academic_year,d.semester),status:"running",fileName:a,fileHandle:p,manifest:d,academicYear:Number(d.academic_year),semester:Number(d.semester),expectedCounts:C,counts:{},tableIndex:0,cursor:null,tableCount:0,byteOffset:0,headerWritten:!1},await rt(n)));const v=(n==null?void 0:n.counts)??{},O=Object.values(v).reduce((g,m)=>g+Number(m||0),0)+(i?Number(n.tableCount||0):0);n!=null&&n.headerWritten||(await o.write(JSON.stringify({format:"pp5-term-backup",version:1,created_at:new Date().toISOString(),scope:"term-rollover-source-data",academic_year:Number(d.academic_year),semester:Number(d.semester),semester_start:d.semester_start??null,semester_end:d.semester_end??null,expected_counts:C,tables:["attendances","prayer_records"]})+`
`),i&&(n.byteOffset=o.offset,n.headerWritten=!0,await rt(n)));let P=O;const D=i?Number(n.tableIndex??0):0,I=["attendances","prayer_records"];for(let g=D;g<I.length;g+=1){const m=I[g];let E=i&&g===D?n.cursor??null:null,w=i&&g===D?Number(n.tableCount??0):0;do{const $=await mt(async N=>{const{data:M,error:_}=await be.rpc("admin_term_backup_read_cursor",{p_table:m,p_academic_year:Number(d.academic_year),p_semester:Number(d.semester),p_cursor:E,p_limit:1e3}).abortSignal(N);if(_)throw _;return M},`ข้อมูล ${m}`,e),L=Array.isArray($==null?void 0:$.rows)?$.rows:[];if($!=null&&$.has_more&&(!L.length||!$.next_cursor))throw new Error(`อ่านข้อมูล ${m} ไม่ต่อเนื่อง ระบบหยุดเพื่อป้องกันไฟล์ไม่ครบ`);if(L.length){await o.write(L.map(M=>JSON.stringify({kind:"row",table:m,row:M})).join(`
`)+`
`),w+=L.length,P+=L.length,E=$.next_cursor;const N=c>0?Math.min(98,Math.floor(P/c*98)):98;e==null||e(`สำรอง ${m} · ${w.toLocaleString()}/${C[m].toLocaleString()} รายการ`,w,{percent:N,completedRows:P,totalRows:c,table:m}),i&&(n.tableIndex=g,n.table=m,n.cursor=E,n.tableCount=w,n.counts=v,n.byteOffset=o.offset,n.updatedAt=new Date().toISOString(),await rt(n))}if(!($!=null&&$.has_more))break}while(!0);if(w!==C[m])throw new Error(`จำนวนข้อมูล ${m} ไม่ตรงกับที่ตรวจนับไว้ (${w.toLocaleString()}/${C[m].toLocaleString()}) กรุณาสำรองใหม่`);v[m]=w,i&&(n.tableIndex=g+1,n.table=I[g+1]??"ตรวจสอบไฟล์",n.cursor=null,n.tableCount=0,n.counts=v,n.byteOffset=o.offset,await rt(n))}await o.write(JSON.stringify({kind:"end",counts:v})+`
`),e==null||e("อ่านข้อมูลครบแล้ว · กำลังปิดและตรวจสอบไฟล์");let R;if(i){await o.close();const g=await p.getFile();R={blob:null,sha256:await Qt(g),byteSize:g.size,savedToDisk:!0}}else R=await o.close();if(!R.byteSize||!/^[0-9a-f]{64}$/.test(R.sha256))throw new Error("ตรวจสอบขนาดหรือค่า SHA-256 ของไฟล์ไม่ผ่าน");const{data:A,error:h}=await be.rpc("admin_record_term_backup",{p_academic_year:Number(d.academic_year),p_semester:Number(d.semester),p_semester_start:d.semester_start??null,p_semester_end:d.semester_end??null,p_file_name:a,p_byte_size:R.byteSize,p_sha256:R.sha256,p_table_counts:v});if(h)throw h;return R.blob&&Vs(R.blob,a),i&&(n!=null&&n.id)&&await Xt(n.id),{backupId:A==null?void 0:A.id,fileName:a,byteSize:R.byteSize,sha256:R.sha256,counts:v,academicYear:Number(d.academic_year),semester:Number(d.semester),savedToDisk:R.savedToDisk}}catch(C){throw i&&(n!=null&&n.id)&&(n.status="paused",await rt(n).catch(()=>{})),await((b=(x=o==null?void 0:o.abort)==null?void 0:(y=x.call(o)).catch)==null?void 0:b.call(y,()=>{})),C}}async function*Il(e){var o;if(!((o=e==null?void 0:e.name)!=null&&o.endsWith(".gz"))&&(e==null?void 0:e.type)!=="application/gzip")throw new Error("กรุณาเลือกไฟล์สำรอง .jsonl.gz ที่สร้างจากระบบ ปพ.5");const t=e.stream().pipeThrough(new DecompressionStream("gzip")).getReader(),r=new TextDecoder;let l="";for(;;){const{value:p,done:n}=await t.read();if(n)break;l+=r.decode(p,{stream:!0});const i=l.split(`
`);l=i.pop()??"";for(const d of i)d.trim()&&(yield d)}l+=r.decode(),l.trim()&&(yield l)}async function Cl(e,s){if(!s.length)return;const{error:t}=await be.rpc("admin_full_backup_restore_table",{p_table:e,p_rows:s});if(t)throw t}async function Bl(e,s,t,r){if(!s.length)return;const{error:l}=await be.rpc("admin_restore_term_backup_table",{p_table:e,p_academic_year:t,p_semester:r,p_rows:s});if(l)throw l}async function Tl(e){const s=El(e.data,e.content_type),{error:t}=await be.storage.from(e.bucket).upload(e.name,s,{upsert:!0,contentType:e.content_type||"application/octet-stream"});if(t)throw t}async function jl(e,{onProgress:s}={}){var f,x;const t=await Qt(e),{data:r,error:l}=await be.from("academic_term_backups").select("id, file_name, byte_size, backup_scope, academic_year, semester, table_counts").eq("sha256",t).eq("status","verified").maybeSingle();if(l)throw l;if(!r)throw new Error("ไฟล์นี้ไม่ตรงกับไฟล์ Full Backup ที่ระบบเคยบันทึกไว้");let o=null,p=null,n=!1,i=[];const d={},a=async()=>{!p||!i.length||(n?await Bl(p,i,o.academic_year,o.semester):await Cl(p,i),d[p]=(d[p]??0)+i.length,s==null||s(`กู้คืน ${p}`,d[p]),i=[])};for await(const y of Il(e)){const b=JSON.parse(y);if(!b.kind&&(b.format===Ps||b.format==="pp5-term-backup")){if(o=b,n=b.format==="pp5-term-backup",n){if(o.version!==1||o.scope!=="term-rollover-source-data"||r.backup_scope!=="term"||Number(r.academic_year)!==Number(o.academic_year)||Number(r.semester)!==Number(o.semester)||!Array.isArray(o.tables)||o.tables.length!==2||!o.tables.includes("attendances")||!o.tables.includes("prayer_records"))throw new Error("ไฟล์สำรองภาคเรียนหรือข้อมูลลงทะเบียนไม่ตรงกัน")}else if(o.version!==zs||o.scope!=="all-public-application-tables"||r.backup_scope!=="full")throw new Error("เวอร์ชันหรือขอบเขตไฟล์สำรองไม่รองรับ");continue}if(b.kind!=="end"){if(b.kind==="storage"){await a(),await Tl(b);const C=`storage:${b.bucket}`;d[C]=(d[C]??0)+1,s==null||s(`กู้คืนไฟล์ ${b.bucket}`,d[C]);continue}if(b.kind!=="row"||!b.table||!b.row)throw new Error("รูปแบบไฟล์สำรองไม่ถูกต้อง");if(n&&!["attendances","prayer_records"].includes(b.table))throw new Error("ไฟล์สำรองภาคเรียนมีตารางนอกขอบเขตที่อนุญาต");p!==b.table&&(await a(),p=b.table),i.push(b.row),i.length>=pl&&await a()}}if(await a(),!o)throw new Error("ไม่พบหัวไฟล์สำรอง");if(n){for(const y of["attendances","prayer_records"])if(Number(d[y]??0)!==Number(((f=o.expected_counts)==null?void 0:f[y])??-1)||Number(d[y]??0)!==Number(((x=r.table_counts)==null?void 0:x[y])??-2))throw new Error(`จำนวนข้อมูล ${y} ในไฟล์ไม่ตรงกับรายการสำรองที่ระบบรับรองไว้`)}const{error:u}=await be.from("academic_term_backups").update({restored_at:new Date().toISOString()}).eq("id",r.id);return u&&console.warn("บันทึกประวัติการกู้คืนไม่สำเร็จ:",u),{counts:d,sha256:t,createdAt:o.created_at}}async function Al(e,s){const{data:t,error:r}=await be.from("academic_term_backups").select("id, backup_scope, academic_year, semester").eq("status","verified").order("created_at",{ascending:!1}).limit(100);if(r)throw r;const l=(t??[]).find(o=>o.backup_scope==="full"||o.backup_scope==="term"&&Number(o.academic_year)===Number(e)&&Number(o.semester)===Number(s));return(l==null?void 0:l.id)??null}const Oe=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Ml(e){document.querySelectorAll("[data-nav]").forEach(s=>{const t=s.dataset.nav===e;s.classList.toggle("bg-indigo-800",t),s.classList.toggle("text-white",t),s.classList.toggle("text-indigo-200",!t)})}function pa(e){document.getElementById("main-content").innerHTML=e}const Ys={green:"ปกติ",yellow:"เริ่มช้า",red:"ต้องตามงาน",gray:"ยังไม่เริ่ม"},ql={green:"bg-emerald-100 text-emerald-700",yellow:"bg-amber-100 text-amber-700",red:"bg-red-100 text-red-600",gray:"bg-gray-100 text-gray-400"},Nl={doc:"📋",dates:"📅",att:"✅",score:"📝"},Dl={doc:"ปก ปพ.5",dates:"วันที่สอน",att:"เช็คชื่อ",score:"บันทึกคะแนน"};function Lt(e,s,t,r="w-8 h-8 text-base"){return`<span class="inline-flex items-center justify-center ${r} rounded-lg ${ql[t]}" title="${s}">${e}</span>`}function dt(e,s,t="w-8 h-8 text-base"){return Lt(Nl[e],`${Dl[e]}: ${Ys[s]}`,s,t)}const Rl={doc:"สัดส่วนห้องเรียนที่กรอกข้อมูลหน้าปกเอกสาร ปพ.5 (มาตรฐานการเรียนรู้/ตัวชี้วัด) เรียบร้อยแล้ว",dates:"สัดส่วนห้องเรียนที่ตั้งวันที่สอนในตารางเรียบร้อยแล้ว",att:"สัดส่วนห้องเรียน (ที่เริ่มเรียนแล้ว) ที่เช็คชื่อล่าสุดภายใน 7 วันที่ผ่านมา",score:"สัดส่วนห้องเรียน (ที่ตั้งคอลัมน์คะแนนแล้ว) ที่กรอกคะแนนแล้วอย่างน้อย 80%"};function Hl(e){return["AGM","AGMVOC"].includes(e)?"ศาสนา":e==="ACDMVOC"?"สามัญปวช":"สามัญ"}function Ol(e,s){const t=Hl(e.subject_group);return s.find(r=>r.dept_code===e.dept&&r.category===t)??s.find(r=>r.dept_code===e.dept)??s.find(r=>r.dept_name===e.dept)??null}function Pl(e,s){return e.dept?s.find(t=>t.dept_code===e.dept&&t.category===e.category)??s.find(t=>t.dept_code===e.dept)??null:null}function zl(e,s){return Math.round((new Date(e)-new Date(s))/864e5)}function Fl(e,s){const t=e.has_doc_rows?"green":"red",r=e.has_teaching_dates?"green":"red";let l;if(!e.has_teaching_dates||e.day1_date&&e.day1_date>s)l="gray";else if(!e.last_check_date)l="red";else{const p=zl(s,e.last_check_date);l=p<=7?"green":p<=14?"yellow":"red"}let o;if(!e.score_col_count)o="gray";else{const p=e.student_count*e.score_col_count,n=p>0?e.score_filled_count/p:0;o=n>=.8?"green":n>0?"yellow":"red"}return{doc:t,dates:r,att:l,score:o}}function Et(e){const s=e.filter(t=>t!=="gray");return s.length===0?"gray":s.includes("red")?"red":s.includes("yellow")?"yellow":"green"}function ma(e){return Object.values(e).some(s=>s==="red"||s==="yellow")}async function Ul(){var ae,X;Ml("exec-overview"),document.getElementById("page-title").textContent="ภาพรวมผู้บริหาร",pa(`<div class="max-w-6xl mx-auto animate-fade">
    <div class="text-center py-16 text-gray-400">กำลังโหลดข้อมูล...</div>
  </div>`);let e,s,t,r,l;try{[e,s,t,r,l]=await Promise.all([On(),ut(),je().catch(()=>({})),ze(),Pn(60).catch(()=>null)])}catch(q){pa(`<div class="max-w-6xl mx-auto animate-fade">
      <p class="text-red-500 text-sm">โหลดข้อมูลไม่สำเร็จ: ${Oe(pe(q))}</p>
    </div>`);return}const o=t.academicYear??t.academic_year??"",p=t.semester??"",n=new Date().toISOString().slice(0,10),i=e.filter(q=>q.subject_id!=null).map(q=>{const V=Ol(q,s);return{...q,deptKey:(V==null?void 0:V.id)!=null?`d${V.id}`:`u_${q.dept??"-"}`,deptName:(V==null?void 0:V.dept_name)??q.dept??"ไม่ระบุกลุ่มสาระ",status:Fl(q,n)}}),d=new Map;for(const q of i)d.has(q.deptKey)||d.set(q.deptKey,{deptName:q.deptName,rows:[]}),d.get(q.deptKey).rows.push(q);const a=[...d.entries()].map(([q,V])=>({key:q,...V})).sort((q,V)=>q.deptName.localeCompare(V.deptName,"th")),u=new Map;for(const q of i)q.teacher_id!=null&&(u.has(q.teacher_id)||u.set(q.teacher_id,[]),u.get(q.teacher_id).push(q));const f=r.filter(q=>q.staff_type==="ครู").map(q=>{const V=u.get(q.id)??[],ne=q.profile_id!=null,H=V.length,K=H>0?Et(V.map(xe=>xe.status.att)):"gray";let se;if(V[0])se={key:V[0].deptKey,name:V[0].deptName};else{const xe=Pl(q,s);se=xe?{key:`d${xe.id}`,name:xe.dept_name}:{key:null,name:"ไม่ระบุกลุ่มสาระ"}}let re;return ne?H===0?re=2:K==="red"?re=1.5:K==="yellow"?re=1:re=0:re=3,{teacherId:q.id,teacherName:q.full_name,deptKey:se.key,deptName:se.name,registered:ne,classCount:H,attWorst:K,severity:re}}).sort((q,V)=>V.severity-q.severity||q.teacherName.localeCompare(V.teacherName,"th")),x=f.filter(q=>!q.registered).length,y=f.filter(q=>q.registered&&q.classCount===0).length,b=f.filter(q=>q.registered&&q.classCount>0&&(q.attWorst==="red"||q.attWorst==="yellow")).length,C=f.filter(q=>q.severity>0).length;function c(q){const V=i.filter(se=>se.status[q]!=="gray"),ne=V.filter(se=>se.status[q]==="green").length,H=i.length-V.length;return{pct:V.length>0?Math.round(ne/V.length*100):null,green:ne,total:V.length,grayCount:H}}const v={doc:c("doc"),dates:c("dates"),att:c("att"),score:c("score")},O=f.length,P=f.filter(q=>q.registered).length,D=f.filter(q=>q.registered&&q.classCount>0).length,I=f.filter(q=>q.registered&&q.classCount>0&&q.attWorst==="green").length,R={registered:{pct:O>0?Math.round(P/O*100):null,num:P,total:O},courses:{pct:P>0?Math.round(D/P*100):null,num:D,total:P},attendance:{pct:D>0?Math.round(I/D*100):null,num:I,total:D}},A=i.filter(q=>ma(q.status)).length,h=i.length>0?Math.round(A/i.length*100):0;function g(){if(!l)return"";const q=l.rows||[],V=l.summary||{active:0,overdue:0,returnedToday:0,totalWeek:0},ne=new Date,H=se=>se.status!=="active"?se.status==="returned"?"กลับแล้ว":"เลยเวลา":Ro(se.created_at,se.allowed_duration,ne).text,K=q.filter(se=>se.status==="active").slice(0,8);return`
      <div class="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden mb-6">
        <div class="px-5 py-3.5 border-b border-amber-100 bg-amber-50 flex items-center justify-between gap-3">
          <div>
            <h4 class="font-bold text-amber-900 text-sm">🚪 สถานะใบอนุญาตออกนอกห้อง</h4>
            <p class="text-xs text-amber-700/70 mt-0.5">ข้อมูลสัปดาห์ปัจจุบัน</p>
          </div>
          <span class="text-xs text-amber-700 font-bold">รวม ${V.totalWeek} ครั้ง</span>
        </div>
        <div class="p-4 grid grid-cols-2 md:grid-cols-4 gap-2">
          <div class="rounded-xl bg-amber-50 border border-amber-100 px-3 py-2">
            <p class="text-[10px] font-bold text-amber-700/70">กำลังอยู่นอกห้อง</p>
            <p class="text-xl font-extrabold text-amber-700">${V.active}</p>
          </div>
          <div class="rounded-xl bg-red-50 border border-red-100 px-3 py-2">
            <p class="text-[10px] font-bold text-red-700/70">เลยเวลา</p>
            <p class="text-xl font-extrabold text-red-700">${V.overdue}</p>
          </div>
          <div class="rounded-xl bg-emerald-50 border border-emerald-100 px-3 py-2">
            <p class="text-[10px] font-bold text-emerald-700/70">กลับแล้ววันนี้</p>
            <p class="text-xl font-extrabold text-emerald-700">${V.returnedToday}</p>
          </div>
          <div class="rounded-xl bg-indigo-50 border border-indigo-100 px-3 py-2">
            <p class="text-[10px] font-bold text-indigo-700/70">สัปดาห์นี้</p>
            <p class="text-xl font-extrabold text-indigo-700">${V.totalWeek}</p>
          </div>
        </div>
        ${K.length?`
          <div class="border-t border-gray-50 divide-y divide-gray-50">
            ${K.map(se=>{var re,xe,me,$e;return`
              <div class="px-5 py-3 flex items-center justify-between gap-4">
                <div class="min-w-0">
                  <p class="text-sm font-bold text-gray-800 truncate">${Oe(((re=se.students)==null?void 0:re.full_name)||"—")}</p>
                  <p class="text-xs text-gray-400 truncate">${Oe(((xe=se.classes)==null?void 0:xe.class_name)||((me=se.students)==null?void 0:me.main_room)||"—")} · ${Oe(se.reason||"—")} · ${Oe((($e=se.teachers)==null?void 0:$e.full_name)||"—")}</p>
                </div>
                <span class="flex-shrink-0 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold border border-amber-100">${H(se)}</span>
              </div>
            `}).join("")}
          </div>
        `:'<div class="border-t border-gray-50 px-5 py-5 text-center text-sm text-gray-400">ตอนนี้ไม่มีนักเรียนอยู่นอกห้อง</div>'}
      </div>
    `}let m=null,E="attention",w="",$=null;const L={unregistered:"🔑 ครูที่ยังไม่ลงทะเบียนใช้งาน","no-courses":"📚 ครูที่ลงทะเบียนแล้วแต่ยังไม่เพิ่มวิชา/ห้องที่สอน","att-behind":"✅ ครูที่มีตารางสอนแล้วแต่เช็คชื่อไม่เป็นปัจจุบัน"};function N(){return a.map(q=>{const V={doc:Et(q.rows.map(K=>K.status.doc)),dates:Et(q.rows.map(K=>K.status.dates)),att:Et(q.rows.map(K=>K.status.att)),score:Et(q.rows.map(K=>K.status.score))},ne=q.rows.filter(K=>ma(K.status)).length,H=m===q.key;return`
        <button type="button" data-dept-key="${q.key}"
          class="exec-dept-card text-left bg-white rounded-2xl border shadow-sm p-4 transition
                 hover:border-indigo-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-200
                 ${H?"border-indigo-400 ring-2 ring-indigo-100":"border-gray-100"}">
          <div class="flex items-center justify-between mb-2">
            <h4 class="font-bold text-gray-700 text-sm">${Oe(q.deptName)}</h4>
            <span class="text-[10px] text-gray-400 whitespace-nowrap">${q.rows.length} ห้อง</span>
          </div>
          <div class="flex items-center gap-2 mb-2">
            ${dt("doc",V.doc)}
            ${dt("dates",V.dates)}
            ${dt("att",V.att)}
            ${dt("score",V.score)}
          </div>
          <p class="text-xs ${ne>0?"text-amber-600 font-semibold":"text-emerald-600"}">
            ${ne>0?`⚠️ ${ne} ห้องต้องตามงาน`:"✅ ปกติทั้งหมด"}
          </p>
          <p class="text-[10px] text-indigo-400 mt-1">${H?"🔽 กำลังดูกลุ่มนี้ — คลิกซ้ำเพื่อยกเลิก":"คลิกเพื่อดูรายละเอียด ▸"}</p>
        </button>`}).join("")}function M(){var H;const q=m?(H=a.find(K=>K.key===m))==null?void 0:H.deptName:null,V=E==="all"?"ห้องเรียนทั้งหมด":"ห้องที่ต้องตามงาน";return`
      <div>
        <h4 class="font-bold text-gray-700">📋 ${q?`${V} · ${Oe(q)}`:`${V} (ทั้งโรงเรียน)`}</h4>
        <p class="text-[11px] text-gray-400 mt-1 flex items-center gap-3 flex-wrap">
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm bg-emerald-100 border border-emerald-200"></span>ปกติ</span>
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm bg-amber-100 border border-amber-200"></span>เริ่มล่าช้า</span>
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm bg-red-100 border border-red-200"></span>ต้องตามงาน</span>
          <span class="inline-flex items-center gap-1"><span class="inline-block w-2.5 h-2.5 rounded-sm bg-gray-100 border border-gray-200"></span>ยังไม่เริ่ม/ไม่มีข้อมูล</span>
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button id="exec-toggle-scope" type="button"
          class="text-xs font-medium px-2.5 py-1.5 rounded-lg border transition
                 ${E==="all"?"bg-indigo-50 text-indigo-600 border-indigo-200":"bg-white text-gray-500 border-gray-200 hover:border-gray-300"}">
          ${E==="all"?"👁️ ดูทั้งหมด":"⚠️ เฉพาะที่ต้องตามงาน"}
        </button>
        ${m?'<button id="exec-clear-filter" type="button" class="text-xs text-indigo-600 hover:text-indigo-800 font-medium px-2.5 py-1.5">ล้างตัวกรอง ✕</button>':""}
      </div>`}function _(){let q=i;return E==="attention"&&(q=q.filter(V=>ma(V.status))),m&&(q=q.filter(V=>V.deptKey===m)),w&&(q=q.filter(V=>(V.class_name??"").toLowerCase().includes(w)||(V.subject_name??"").toLowerCase().includes(w)||(V.teacher_name??"").toLowerCase().includes(w))),q=[...q].sort((V,ne)=>{const H=K=>Object.values(K).reduce((se,re)=>se+(re==="red"?2:re==="yellow"?1:0),0);return H(ne.status)-H(V.status)}),q.length===0?'<p class="text-sm text-emerald-600 text-center py-6">✅ ไม่พบห้องเรียนตามเงื่อนไขที่เลือก</p>':`
      <div class="overflow-x-auto max-h-[600px] overflow-y-auto">
        <table class="w-full text-sm">
          <thead class="sticky top-0 bg-gray-50 text-gray-500 text-xs">
            <tr>
              <th class="px-4 py-2 text-left">วิชา / ห้อง</th>
              <th class="px-4 py-2 text-left">ครูผู้สอน</th>
              <th class="px-4 py-2 text-left">กลุ่มสาระ</th>
              <th class="px-4 py-2 text-center">ปก ปพ.5</th>
              <th class="px-4 py-2 text-center">เช็คชื่อ</th>
              <th class="px-4 py-2 text-center">คะแนน</th>
              <th class="px-4 py-2 text-center">วันที่สอน</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${q.map(V=>`
              <tr class="hover:bg-gray-50">
                <td class="px-4 py-2">
                  <p class="font-medium text-gray-700">${Oe(V.class_name)}</p>
                  <p class="text-xs text-gray-400">${Oe(V.subject_name??"")}</p>
                </td>
                <td class="px-4 py-2 text-gray-500">${Oe(V.teacher_name??"-")}</td>
                <td class="px-4 py-2 text-gray-500">${Oe(V.deptName)}</td>
                <td class="px-4 py-2 text-center">${dt("doc",V.status.doc,"w-7 h-7 text-sm")}</td>
                <td class="px-4 py-2 text-center">${dt("att",V.status.att,"w-7 h-7 text-sm")}</td>
                <td class="px-4 py-2 text-center">${dt("score",V.status.score,"w-7 h-7 text-sm")}</td>
                <td class="px-4 py-2 text-center">${dt("dates",V.status.dates,"w-7 h-7 text-sm")}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>`}function k(){let q=f;$==="unregistered"?q=q.filter(H=>!H.registered):$==="no-courses"?q=q.filter(H=>H.registered&&H.classCount===0):$==="att-behind"?q=q.filter(H=>H.registered&&H.classCount>0&&(H.attWorst==="red"||H.attWorst==="yellow")):E==="attention"&&(q=q.filter(H=>H.severity>0)),m&&(q=q.filter(H=>H.deptKey===m)),w&&(q=q.filter(H=>(H.teacherName??"").toLowerCase().includes(w)));const V=$?`${L[$]} (${q.length} คน)`:E==="all"?`ครูผู้สอนทั้งหมด (${q.length}/${f.length} คน)`:`ครูที่ต้องติดตาม (${q.length} คน)`,ne=q.length===0?'<p class="text-sm text-emerald-600 text-center py-6">✅ ไม่พบครูตามเงื่อนไขที่เลือก</p>':`<div class="overflow-x-auto max-h-[400px] overflow-y-auto">
          <table class="w-full text-sm">
            <thead class="sticky top-0 bg-gray-50 text-gray-500 text-xs">
              <tr>
                <th class="px-4 py-2 text-left">ชื่อครู</th>
                <th class="px-4 py-2 text-left">กลุ่มสาระ</th>
                <th class="px-4 py-2 text-center">ลงทะเบียน</th>
                <th class="px-4 py-2 text-center">วิชา/ห้องสอน</th>
                <th class="px-4 py-2 text-center">เช็คชื่อ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              ${q.map(H=>`
                <tr class="hover:bg-gray-50">
                  <td class="px-4 py-2 font-medium text-gray-700">${Oe(H.teacherName)}</td>
                  <td class="px-4 py-2 text-gray-500">${Oe(H.deptName)}</td>
                  <td class="px-4 py-2 text-center">${Lt("🔑",H.registered?"ลงทะเบียนใช้งานแล้ว":"ยังไม่ลงทะเบียนใช้งาน",H.registered?"green":"red","w-7 h-7 text-sm")}</td>
                  <td class="px-4 py-2 text-center">${Lt("📚",H.classCount>0?`มีวิชา/ห้องที่สอน ${H.classCount} ห้อง`:H.registered?"ยังไม่เพิ่มวิชา/ห้องที่สอน":"ยังไม่ลงทะเบียน",H.classCount>0?"green":H.registered?"red":"gray","w-7 h-7 text-sm")}</td>
                  <td class="px-4 py-2 text-center">${H.classCount>0?Lt("✅",`เช็คชื่อ: ${Ys[H.attWorst]}`,H.attWorst,"w-7 h-7 text-sm"):Lt("✅","ยังไม่มีวิชา/ห้องที่สอน","gray","w-7 h-7 text-sm")}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>`;return`
      <div class="px-5 py-3 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h4 class="font-bold text-gray-700">👤 ${V}</h4>
          <p class="text-[11px] text-gray-400 mt-0.5">ติดตาม 3 ขั้น: ลงทะเบียนใช้งาน → เพิ่มวิชา/ห้องที่สอน → เช็คชื่อเป็นปัจจุบัน</p>
        </div>
        ${$?'<button id="exec-teacher-clear-filter" type="button" class="text-xs text-indigo-600 hover:text-indigo-800 font-medium px-2.5 py-1.5 whitespace-nowrap">ล้างตัวกรอง ✕</button>':""}
      </div>
      ${ne}`}function T({icon:q,label:V,info:ne,pct:H,numerator:K,denominator:se,unit:re="ห้อง",extraNote:xe="",filterKey:me=null,active:$e=!1}){const fe=H==null?"text-gray-400":H>=80?"text-emerald-700":H>=50?"text-amber-600":"text-red-600",Ee=me?"button":"div",te=me?' type="button"':"",ge=me?` data-teacher-filter="${me}"`:"";return`
      <${Ee}${te}${ge} class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5${me?` text-left w-full cursor-pointer transition hover:border-indigo-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-200 ${$e?"border-indigo-400 ring-2 ring-indigo-100":""}`:""}" title="${Oe(ne)}">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg bg-indigo-50">${q}</div>
          <p class="text-sm font-semibold text-gray-600">${V} <span class="text-gray-300 font-normal">ℹ️</span></p>
        </div>
        <p class="text-3xl font-extrabold ${fe}">${H==null?"—":H+"%"}</p>
        <p class="text-xs text-gray-400 mt-1">${se>0?`${K}/${se} ${re}`:"ไม่มีข้อมูล"}${xe}</p>
        ${me?`<p class="text-[10px] text-indigo-400 mt-1">${$e?"🔽 กำลังดูรายชื่อนี้ — คลิกซ้ำเพื่อยกเลิก":"คลิกเพื่อดูรายชื่อ ▸"}</p>`:""}
      </${Ee}>`}function z(q,V,ne){const H=v[ne];return T({icon:q,label:V,info:Rl[ne],pct:H.pct,numerator:H.green,denominator:H.total,unit:"ห้อง",extraNote:H.grayCount>0?` <span class="text-gray-300">· ยังไม่เริ่ม ${H.grayCount}</span>`:""})}function j(q,V,ne,H,K="",se=null){return T({icon:q,label:V,info:ne,pct:H.pct,numerator:H.num,denominator:H.total,unit:"คน",extraNote:K,filterKey:se,active:$===se})}function F(){return`
      ${j("🔑","ลงทะเบียนใช้งาน","สัดส่วนครู/บุคลากรที่ลงทะเบียนใช้งานระบบ ปพ.5 แล้ว (มีข้อมูลกลุ่มสาระ/กลุ่มวิชา)",R.registered,x>0?` <span class="text-gray-300">· ยังไม่ลงทะเบียน ${x}</span>`:"","unregistered")}
      ${j("📚","สร้างตารางสอน/เพิ่มวิชา","สัดส่วนครูที่ลงทะเบียนแล้วและได้เพิ่มคอร์สวิชา/ห้องที่สอนแล้ว (จากครูที่ลงทะเบียนแล้ว)",R.courses,y>0?` <span class="text-gray-300">· ยังไม่เพิ่มวิชา ${y}</span>`:"","no-courses")}
      ${j("✅","เช็คชื่อเป็นปัจจุบัน","สัดส่วนครูที่มีตารางสอนแล้วและเช็คชื่อล่าสุดภายใน 7 วัน (จากครูที่มีตารางสอนแล้ว)",R.attendance,b>0?` <span class="text-gray-300">· ไม่เป็นปัจจุบัน ${b}</span>`:"","att-behind")}`}function U(){var q,V,ne;document.querySelectorAll(".exec-dept-card").forEach(H=>{H.addEventListener("click",()=>{var se;const K=H.dataset.deptKey;m===K?(m=null,E="attention"):(m=K,E="all"),W(),(se=document.getElementById("exec-table-section"))==null||se.scrollIntoView({behavior:"smooth",block:"start"})})}),(q=document.getElementById("exec-clear-filter"))==null||q.addEventListener("click",()=>{m=null,E="attention",W()}),(V=document.getElementById("exec-toggle-scope"))==null||V.addEventListener("click",()=>{E=E==="all"?"attention":"all",W()}),document.querySelectorAll("[data-teacher-filter]").forEach(H=>{H.addEventListener("click",()=>{var se;const K=H.dataset.teacherFilter;$=$===K?null:K,m=null,w="",W(),(se=document.getElementById("exec-teacher-section"))==null||se.scrollIntoView({behavior:"smooth",block:"start"})})}),(ne=document.getElementById("exec-teacher-clear-filter"))==null||ne.addEventListener("click",()=>{$=null,W()})}function W(){document.getElementById("exec-teacher-kpi").innerHTML=F(),document.getElementById("exec-dept-cards").innerHTML=N(),document.getElementById("exec-table-header").innerHTML=M(),document.getElementById("exec-class-table").innerHTML=_(),document.getElementById("exec-teacher-section").innerHTML=k();const q=document.getElementById("exec-dept-select");q&&(q.value=m??"");const V=document.getElementById("exec-search");V&&(V.value=w),U()}pa(`<div class="max-w-6xl mx-auto animate-fade">
    <div class="bg-gradient-to-r from-indigo-50 to-white rounded-2xl border border-gray-100 p-6 mb-6">
      <h3 class="text-2xl font-bold text-indigo-900 mb-1">🎯 ภาพรวมผู้บริหาร</h3>
      <p class="text-gray-500 text-sm mb-3">
        ${o?`ปีการศึกษา ${Oe(o)}`:""}${p?` ภาคเรียนที่ ${Oe(p)}`:""}${o||p?" · ":""}ทั้งหมด ${i.length} ห้องเรียน
      </p>
      <p class="text-sm font-medium ${A>0?"text-amber-700":"text-emerald-700"} bg-white/70 rounded-xl px-4 py-2.5">
        📌 สรุป: มี <b>${A} ห้อง</b> (${h}%) ที่ต้องติดตามเร่งด่วน
      </p>
      ${C>0?`
      <p class="text-sm font-medium text-amber-700 bg-white/70 rounded-xl px-4 py-2.5 mt-2">
        👤 มีครู <b>${C} คน</b> ที่ต้องติดตาม
        ${x>0?` · ยังไม่ลงทะเบียนใช้งาน <b>${x}</b> คน`:""}
        ${y>0?` · ยังไม่เพิ่มวิชา/ห้องที่สอน <b>${y}</b> คน`:""}
        ${b>0?` · เช็คชื่อไม่เป็นปัจจุบัน <b>${b}</b> คน`:""}
      </p>`:`
      <p class="text-sm font-medium text-emerald-700 bg-white/70 rounded-xl px-4 py-2.5 mt-2">✅ ครูทุกคนลงทะเบียน เริ่มงาน และเช็คชื่อเป็นปัจจุบันแล้ว</p>`}
    </div>

    <h4 class="font-semibold text-gray-700 mb-1">👤 ความพร้อมของครู/บุคลากร</h4>
    <p class="text-xs text-gray-400 mb-3">💡 แต่ละขั้นนับเฉพาะครูที่ผ่านขั้นก่อนหน้าแล้ว: ลงทะเบียน → สร้างตารางสอน/เพิ่มวิชา → เช็คชื่อเป็นปัจจุบัน · คลิกการ์ดเพื่อดูรายชื่อ</p>
    <div id="exec-teacher-kpi" class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      ${F()}
    </div>

    ${g()}

    <h4 class="font-semibold text-gray-700 mb-1">📚 ภาพรวมห้องเรียนทั้งโรง</h4>
    <p class="text-xs text-gray-400 mb-3">สัดส่วนห้องเรียนที่ "ปกติ" ในแต่ละมิติ (ไม่รวมห้องที่ยังไม่เริ่มดำเนินการ)</p>
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      ${z("📋","ปก ปพ.5","doc")}
      ${z("📅","วันที่สอน","dates")}
      ${z("✅","เช็คชื่อ","att")}
      ${z("📝","บันทึกคะแนน","score")}
    </div>

    <h4 class="font-semibold text-gray-700 mb-1">กลุ่มสาระการเรียนรู้</h4>
    <p class="text-xs text-gray-400 mb-3">💡 คลิกที่การ์ดเพื่อดูห้องเรียนทั้งหมดในกลุ่มสาระนั้น</p>
    <div id="exec-dept-cards" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      ${N()}
    </div>

    <div class="flex flex-col sm:flex-row gap-3 mb-4">
      <div class="relative flex-1">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300">🔍</span>
        <input id="exec-search" type="text" placeholder="ค้นหาชื่อครู / วิชา / ห้องเรียน..."
          class="w-full border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-indigo-400" />
      </div>
      <select id="exec-dept-select"
        class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-400 sm:w-56">
        <option value="">ทุกกลุ่มสาระ</option>
        ${a.map(q=>`<option value="${q.key}">${Oe(q.deptName)}</option>`).join("")}
      </select>
    </div>

    <div id="exec-table-section" class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
      <div id="exec-table-header" class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 border-b border-gray-50 bg-gray-50/50">
        ${M()}
      </div>
      <div id="exec-class-table">${_()}</div>
    </div>

    <div id="exec-teacher-section" class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      ${k()}
    </div>
  </div>`),(ae=document.getElementById("exec-search"))==null||ae.addEventListener("input",q=>{w=q.target.value.trim().toLowerCase(),W()}),(X=document.getElementById("exec-dept-select"))==null||X.addEventListener("change",q=>{m=q.target.value||null,E=m?"all":"attention",W()}),U()}const Vl="regrade.html",Gl=()=>{const e=new URL(Vl,window.location.href);return e.searchParams.set("v",jo),e.href},Ut=(e,s)=>{e&&(e.textContent=s,clearTimeout(e._regradeStatusTimer),e._regradeStatusTimer=setTimeout(()=>{e.textContent=""},1800))},Wl=async(e,s)=>{try{await navigator.clipboard.writeText(e),Ut(s,"คัดลอกลิงก์แล้ว")}catch{Ut(s,"คัดลอกไม่สำเร็จ")}},Yl=async(e,s)=>{try{if(navigator.share){await navigator.share({title:"แก้ค้างเก่า",text:"ระบบแก้ค้างเก่า — ปพ.5 ออนไลน์",url:e});return}await navigator.clipboard.writeText(e),Ut(s,"คัดลอกลิงก์แล้ว")}catch{Ut(s,"แชร์ไม่สำเร็จ")}};function Kl(){var p,n,i,d;(p=document.getElementById("regrade-modal"))==null||p.remove();const e=Gl(),s=document.body.style.overflow;document.body.style.overflow="hidden";const t=document.createElement("div");t.id="regrade-modal",t.className="fixed inset-0 z-[400] bg-slate-950 flex flex-col",t.innerHTML=`
    <div class="h-12 flex items-center gap-2 px-3 sm:px-4 border-b border-slate-800 bg-slate-950 text-slate-100 shadow-lg">
      <div class="min-w-0 flex-1">
        <div class="text-sm font-extrabold truncate">📋 แก้ค้างเก่า</div>
        <div class="text-[10px] text-slate-400 truncate">เปิดในหน้าต่างเต็มจอของระบบ ปพ5</div>
      </div>
      <span data-regrade-status class="hidden sm:inline text-[10px] text-emerald-300 min-w-[72px] text-right"></span>
      <button type="button" data-regrade-copy
        class="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition"
        title="คัดลอกลิงก์ระบบ">
        📋
      </button>
      <button type="button" data-regrade-share
        class="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition"
        title="แชร์ระบบ">
        🔗
      </button>
      <button type="button" data-regrade-close
        class="h-8 w-8 inline-flex items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:bg-red-600/80 hover:border-red-500 transition"
        title="ปิด">
        ✕
      </button>
    </div>
    <iframe src="${e}" class="flex-1 w-full border-0 bg-white" title="แก้ค้างเก่า"></iframe>
  `;const r=()=>{document.removeEventListener("keydown",l),document.body.style.overflow=s,t.remove(),window.closeRegradeModal===r&&(window.closeRegradeModal=null)},l=a=>{a.key==="Escape"&&r()};document.addEventListener("keydown",l),document.body.appendChild(t),window.closeRegradeModal=r;const o=t.querySelector("[data-regrade-status]");(n=t.querySelector("[data-regrade-close]"))==null||n.addEventListener("click",r),(i=t.querySelector("[data-regrade-copy]"))==null||i.addEventListener("click",()=>Wl(e,o)),(d=t.querySelector("[data-regrade-share]"))==null||d.addEventListener("click",()=>Yl(e,o))}async function Jl(){ms(!0);const{data:{session:e}}=await be.auth.getSession();if(!e)return window.location.replace("index.html"),null;const{data:s,error:t}=await be.from("profiles").select("role, is_also_admin").eq("id",e.user.id).maybeSingle();return t||(s==null?void 0:s.role)!=="admin"&&!(s!=null&&s.is_also_admin)?(S("หน้านี้สำหรับผู้ดูแลระบบเท่านั้น","warning"),setTimeout(()=>window.location.replace("teacher.html"),600),null):e}async function Ql(e){try{const{data:s}=await be.from("profiles").select("role, user_code").eq("id",e).maybeSingle();let t="ผู้ใช้งาน";if((s==null?void 0:s.role)==="teacher"||(s==null?void 0:s.role)==="admin"){const{data:l}=await be.from("teachers").select("full_name").eq("profile_id",e).maybeSingle();t=(l==null?void 0:l.full_name)??(s==null?void 0:s.user_code)??"ผู้ใช้งาน"}const r=(s==null?void 0:s.role)==="admin"?"ผู้ดูแลระบบ":"ครูผู้สอน";document.getElementById("user-name").textContent=t,document.getElementById("user-role").textContent=r,document.getElementById("user-avatar").textContent=t.charAt(0).toUpperCase()}catch{}}async function Zl(e){const s=document.getElementById("header-switch-slot");if(!s)return;s.innerHTML="";const{data:t}=await be.from("profiles").select("is_also_admin").eq("id",e).maybeSingle();if(!(t!=null&&t.is_also_admin))return;const r=document.createElement("a");r.id="btn-switch-teacher",r.href="teacher.html",r.title="สลับไปหน้าครู",r.className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-800 shadow-sm border border-indigo-200/50 mr-1",r.innerHTML="<span>👨‍🏫</span><span>สลับเป็นครู</span>",s.appendChild(r)}async function Xl(){await be.auth.signOut(),S("ออกจากระบบแล้ว","info"),setTimeout(()=>window.location.replace("index.html"),800)}async function ed(e=null){var t,r,l;const s=document.getElementById("teacher-modal");document.getElementById("modal-id").value="",document.getElementById("modal-code").value="",document.getElementById("modal-name").value="",document.getElementById("modal-category").value="",document.getElementById("modal-phone").value="",document.getElementById("modal-login-email").value="",document.getElementById("modal-username").value="",document.getElementById("modal-image-url").value="",(t=window._clearPositionRows)==null||t.call(window),document.getElementById("modal-title").textContent=e?"แก้ไขข้อมูลครู":"เพิ่มครูใหม่";try{const{getDepartments:o}=await he(async()=>{const{getDepartments:i}=await import("./api-BBfYwJPH.js").then(d=>d.e$);return{getDepartments:i}},__vite__mapDeps([0,1,2,3])),p=await o(),n=document.getElementById("modal-position-dept");n.innerHTML='<option value="">— เลือกกลุ่มสาระ —</option>'+p.map(i=>`<option value="${i.id}">${i.dept_name}</option>`).join("")}catch{}if(e)try{const{data:o}=await(await he(async()=>{const{supabase:n}=await import("./supabase-BV-W2lsh.js").then(i=>i.a);return{supabase:n}},[])).supabase.from("teachers").select("id,teacher_code,full_name,category,phone,login_email,username,image_url,position,positions,position_dept_id").eq("id",e).single();document.getElementById("modal-id").value=o.id,document.getElementById("modal-code").value=o.teacher_code??"",document.getElementById("modal-name").value=o.full_name??"",document.getElementById("modal-category").value=o.category??"",document.getElementById("modal-phone").value=o.phone??"",document.getElementById("modal-login-email").value=o.login_email??"",document.getElementById("modal-username").value=o.username??"",document.getElementById("modal-image-url").value=o.image_url??"";const p=(r=o.positions)!=null&&r.length?o.positions:o.position?[o.position]:[];(l=window._setPositionRows)==null||l.call(window,p),p.includes("dept_head")&&(document.getElementById("modal-position-dept").value=o.position_dept_id??""),Ks(o.image_url,o.full_name)}catch{S("โหลดข้อมูลไม่สำเร็จ","error");return}s.classList.remove("hidden"),s.classList.add("flex"),document.getElementById("modal-name").focus()}function va(){const e=document.getElementById("teacher-modal");e.classList.add("hidden"),e.classList.remove("flex")}async function td(e){var i,d,a;e.preventDefault();const s=document.getElementById("modal-save-btn"),t=document.getElementById("modal-id").value,r=document.getElementById("modal-username").value.trim().toLowerCase();if(r&&!/^[a-z0-9._-]{3,32}$/.test(r)){S("ยูเซอร์เนมต้องใช้ a-z, 0-9, จุด, ขีดกลาง หรือขีดล่าง 3-32 ตัวอักษร","warning");return}const l=((i=window._getPositionValues)==null?void 0:i.call(window))??[],o=["religion_group_head","religion_subgroup_head","classroom_leaders_admin","regrade_executive","executive"],p=l.find(u=>!o.includes(u))||null,n={teacher_code:document.getElementById("modal-code").value.trim()||null,full_name:document.getElementById("modal-name").value.trim(),category:document.getElementById("modal-category").value||null,phone:document.getElementById("modal-phone").value.trim()||null,login_email:document.getElementById("modal-login-email").value.trim()||null,username:r||null,image_url:document.getElementById("modal-image-url").value.trim()||null,position:p,positions:l,position_dept_id:l.includes("dept_head")&&parseInt(document.getElementById("modal-position-dept").value)||null};if(!n.full_name){S("กรุณากรอกชื่อ-นามสกุล","warning");return}vt(s,!0);try{const u=(a=(d=document.getElementById("modal-photo-file"))==null?void 0:d.files)==null?void 0:a[0];if(u){const f=t||`new_${Date.now()}`;n.image_url=await $o(f,u)}t?await Gn(Number(t),n):await Wn(n),S("บันทึกข้อมูลสำเร็จ","success"),va(),Ct(await ze())}catch(u){S("บันทึกไม่สำเร็จ: "+pe(u),"error")}finally{vt(s,!1)}}async function ad(e,s){if(confirm(`ยืนยันการลบ "${s}" ออกจากระบบ?`))try{await zn(Number(e)),S(`ลบ "${s}" แล้ว`,"success"),Ct(await ze())}catch{S("ลบไม่สำเร็จ กรุณาลองใหม่","error")}}function Ks(e,s){const t=document.getElementById("modal-avatar-preview");t&&(e?t.innerHTML=`<img src="${e}" class="w-full h-full object-cover" />`:t.innerHTML=(s??"?").charAt(0).toUpperCase())}async function sd(e=null){const s=document.getElementById("subject-modal");if(document.getElementById("subject-modal-title").textContent=e?"แก้ไขรายวิชา":"เพิ่มรายวิชา",["sub-id","sub-code","sub-name","sub-dept","sub-grade","sub-credit","sub-learning-area"].forEach(t=>{document.getElementById(t).value=""}),document.getElementById("sub-skill-group").value="",e)try{const r=(await Yt()).find(l=>l.id===e);r&&(document.getElementById("sub-id").value=r.id,document.getElementById("sub-code").value=r.subject_code??"",document.getElementById("sub-name").value=r.subject_name??"",document.getElementById("sub-dept").value=r.dept??"",document.getElementById("sub-grade").value=r.grade_level??"",document.getElementById("sub-credit").value=r.credit??"",document.getElementById("sub-learning-area").value=r.learning_area??"",document.getElementById("sub-skill-group").value=r.skill_group??"")}catch{S("โหลดข้อมูลไม่สำเร็จ","error")}s.classList.replace("hidden","flex")}async function nd(e,s){if(confirm(`ยืนยันลบวิชา "${s}"?`))try{await Fn(Number(e)),S(`ลบ "${s}" แล้ว`,"success"),Na(await Yt())}catch{S("ลบไม่สำเร็จ","error")}}async function rd(e=null){const s=document.getElementById("dept-modal");["dept-id","dept-code","dept-name","dept-teacher-code","dept-photo-url","dept-sign-url","dept-category"].forEach(f=>{const x=document.getElementById(f);x&&(x.value="")}),document.getElementById("dept-photo-preview").innerHTML="👤",document.getElementById("dept-sign-preview").innerHTML="ลายเซ็น",document.getElementById("dept-teacher-search").value="",document.getElementById("dept-teacher-code-input").value="";const t=document.getElementById("dept-selected-teacher");t.classList.add("hidden"),t.classList.remove("flex"),document.getElementById("dept-modal-title").textContent=e?"แก้ไขกลุ่มสาระ":"เพิ่มกลุ่มสาระ";let r=[];try{r=await ze()}catch{}const l=document.getElementById("dept-teacher-code-input"),o=document.getElementById("dept-teacher-search"),p=document.getElementById("dept-teacher-dropdown"),n=document.getElementById("dept-selected-teacher"),i=document.getElementById("dept-selected-name"),d=document.getElementById("dept-clear-teacher"),a=f=>{document.getElementById("dept-teacher-code").value=f?f.teacher_code??"":"",f?(l.value=f.teacher_code??"",o.value=f.full_name??"",i.textContent=`${f.full_name}${f.teacher_code?` (${f.teacher_code})`:""}`,n.classList.remove("hidden"),n.classList.add("flex")):(l.value="",o.value="",n.classList.add("hidden"),n.classList.remove("flex")),p.classList.add("hidden")},u=f=>{p.innerHTML=f.length?f.map(x=>`
          <div class="px-4 py-2.5 text-sm cursor-pointer hover:bg-indigo-50 transition
                      border-b border-gray-50 last:border-0 teacher-option" data-id="${x.id}">
            <span class="font-mono text-xs text-gray-400 mr-2">${x.teacher_code??""}</span>
            <span class="font-medium text-gray-800">${x.full_name}</span>
          </div>`).join(""):'<p class="px-4 py-3 text-sm text-gray-400">ไม่พบครูที่ค้นหา</p>',p.querySelectorAll(".teacher-option").forEach(x=>{x.addEventListener("mousedown",y=>{y.preventDefault(),a(r.find(b=>String(b.id)===x.dataset.id))})}),p.classList.remove("hidden")};if(l.oninput=()=>{const f=l.value.trim().toLowerCase();if(!f){a(null);return}const x=r.find(y=>(y.teacher_code??"").toLowerCase()===f);if(x)a(x);else{const y=r.filter(b=>(b.teacher_code??"").toLowerCase().startsWith(f));y.length&&u(y)}},o.onfocus=()=>u(r),o.oninput=()=>{const f=o.value.toLowerCase();u(f?r.filter(x=>x.full_name.toLowerCase().includes(f)||(x.teacher_code??"").toLowerCase().includes(f)):r)},o.onblur=()=>setTimeout(()=>p.classList.add("hidden"),150),d==null||d.addEventListener("click",()=>a(null)),e)try{const x=(await ut()).find(y=>y.id===e);if(x){document.getElementById("dept-id").value=x.id,document.getElementById("dept-code").value=x.dept_code??"",document.getElementById("dept-name").value=x.dept_name??"",document.getElementById("dept-teacher-code").value=x.teacher_code??"",document.getElementById("dept-photo-url").value=x.head_photo_url??"",document.getElementById("dept-sign-url").value=x.head_sign_url??"";const y=document.getElementById("dept-category");if(y&&(y.value=x.category??""),x.teacher_code){const b=r.find(C=>C.teacher_code===x.teacher_code);b&&a(b)}x.head_photo_url&&(document.getElementById("dept-photo-preview").innerHTML=`<img src="${x.head_photo_url}" class="w-full h-full object-cover" />`),x.head_sign_url&&(document.getElementById("dept-sign-preview").innerHTML=`<img src="${x.head_sign_url}" class="w-full h-full object-contain" />`)}}catch{S("โหลดข้อมูลไม่สำเร็จ","error");return}s.classList.remove("hidden"),s.classList.add("flex")}function Nt(){document.getElementById("dept-modal").classList.replace("flex","hidden")}async function od(e){var o,p,n,i,d,a,u,f;e.preventDefault();const s=document.getElementById("dept-save-btn"),t=document.getElementById("dept-id").value,r=document.getElementById("dept-code").value.trim().toUpperCase(),l=document.getElementById("dept-name").value.trim();if(!r||!l){S("กรุณากรอกรหัสและชื่อกลุ่มสาระ","warning");return}vt(s,!0);try{const x=document.getElementById("dept-teacher-code").value||null,y=x?((n=(p=(o=document.getElementById("dept-selected-name"))==null?void 0:o.textContent)==null?void 0:p.split(" (")[0])==null?void 0:n.trim())??null:null,b={dept_code:r,dept_name:l,head_name:y,teacher_code:x,head_photo_url:document.getElementById("dept-photo-url").value||null,head_sign_url:document.getElementById("dept-sign-url").value||null,category:((i=document.getElementById("dept-category"))==null?void 0:i.value)||null},C=(a=(d=document.getElementById("dept-photo-file"))==null?void 0:d.files)==null?void 0:a[0];C&&(b.head_photo_url=await Wa(r,"photo",C));const c=(f=(u=document.getElementById("dept-sign-file"))==null?void 0:u.files)==null?void 0:f[0];c&&(b.head_sign_url=await Wa(r,"sign",c)),t?await Yn(Number(t),b):await Kn(b),S("บันทึกสำเร็จ","success"),Nt(),ea(await ut())}catch(x){S("บันทึกไม่สำเร็จ: "+pe(x),"error")}finally{vt(s,!1)}}async function ld(e,s){if(confirm(`ยืนยันลบกลุ่มสาระ "${s}"?`))try{await Un(Number(e)),S(`ลบ "${s}" แล้ว`,"success"),ea(await ut())}catch{S("ลบไม่สำเร็จ","error")}}function dd(e=null){var r,l,o;const s=document.getElementById("period-modal"),t=e?((r=window._periodsCache)==null?void 0:r[e])??null:null;document.getElementById("period-id").value=e??"",document.getElementById("period-no").value=(t==null?void 0:t.period_no)??"",document.getElementById("period-start").value=((l=t==null?void 0:t.start_time)==null?void 0:l.slice(0,5))??"",document.getElementById("period-end").value=((o=t==null?void 0:t.end_time)==null?void 0:o.slice(0,5))??"",document.getElementById("period-modal-title").textContent=e?"แก้ไขคาบเรียน":"เพิ่มคาบเรียน",s.classList.remove("hidden"),s.classList.add("flex")}function Dt(){document.getElementById("period-modal").classList.replace("flex","hidden")}async function id(e){e.preventDefault();const s=document.getElementById("period-save-btn"),t=document.getElementById("period-id").value,r={period_no:parseInt(document.getElementById("period-no").value),start_time:document.getElementById("period-start").value,end_time:document.getElementById("period-end").value};if(!r.period_no||!r.start_time||!r.end_time){S("กรุณากรอกข้อมูลให้ครบ","warning");return}t&&(r.id=Number(t)),vt(s,!0);try{await Jn(r),S("บันทึกสำเร็จ","success"),Dt(),ta()}catch(l){S("บันทึกไม่สำเร็จ: "+pe(l),"error")}finally{vt(s,!1)}}async function cd(e){if(confirm("ยืนยันลบคาบเรียนนี้?"))try{await Vn(Number(e)),S("ลบแล้ว","success"),ta()}catch{S("ลบไม่สำเร็จ","error")}}async function wa(){try{const s=(await st()).filter(r=>r.status==="pending").length,t=document.getElementById("badge-payments");if(!t)return;s>0?(t.textContent=s>9?"9+":s,t.classList.remove("hidden"),t.classList.add("flex")):(t.classList.add("hidden"),t.classList.remove("flex"))}catch{}}async function _a(){try{const s=(await bs()).filter(r=>!r.is_read).length,t=document.getElementById("badge-feedback");if(!t)return;s>0?(t.textContent=s>9?"9+":s,t.classList.remove("hidden"),t.classList.add("flex")):(t.classList.add("hidden"),t.classList.remove("flex"))}catch{}}async function $a(){try{const e=await xs(),s=document.getElementById("badge-subject-group");if(!s)return;e.length>0?(s.textContent=e.length>9?"9+":e.length,s.classList.remove("hidden"),s.classList.add("flex")):(s.classList.add("hidden"),s.classList.remove("flex"))}catch{}}window._refreshSubjectGroupBadge=$a;window._refreshFeedbackBadge=_a;window._refreshPaymentBadge=wa;window._goBack=()=>_t();window.openTeacherModal=ed;window.handleDeleteTeacher=ad;window.openSubjectModal=sd;window.handleDeleteSubject=nd;window.openDeptModal=rd;window.handleDeleteDept=ld;window.openPeriodModal=dd;window.handleDeletePeriod=cd;window._adminViewSchedule=async(e,s)=>{var d;(d=document.getElementById("admin-sched-overlay"))==null||d.remove();const{getSystemConfig:t}=await he(async()=>{const{getSystemConfig:a}=await import("./api-BBfYwJPH.js").then(u=>u.e$);return{getSystemConfig:a}},__vite__mapDeps([0,1,2,3])),r=await t().catch(()=>({})),l=parseInt(r.academicYear??2568),o=parseInt(r.semester??1),p=document.createElement("div");p.id="admin-sched-overlay",p.className="fixed inset-0 z-[200] bg-gray-50 flex flex-col",p.innerHTML=`
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-5 h-14 flex items-center gap-4 flex-shrink-0 shadow-sm">
      <button id="aso-close"
        class="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 font-medium transition">
        ← กลับ
      </button>
      <div class="w-px h-5 bg-gray-200"></div>
      <div>
        <p class="text-sm font-bold text-gray-800">🗓️ ตารางสอน — ${s}</p>
        <p class="text-xs text-gray-400">ภาค ${o} / ${l} · แก้ไขได้</p>
      </div>
    </div>
    <!-- Content -->
    <div id="aso-content" class="flex-1 overflow-y-auto p-5">
      <div class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
        กำลังโหลดตารางสอน...
      </div>
    </div>`,document.body.appendChild(p),p.querySelector("#aso-close").addEventListener("click",()=>p.remove());const n=p.querySelector("#aso-content"),i=document.getElementById("main-content");i&&(i.id="main-content-bak"),n.id="main-content";try{await Mo({id:e,full_name:s},l,o,r)}finally{n.id="aso-content",i&&(i.id="main-content")}};document.addEventListener("DOMContentLoaded",async()=>{var a,u,f,x,y,b,C,c,v,O,P,D,I,R,A,h,g;Ho();const e=await Jl();if(!e)return;await Es("admin");const s=document.getElementById("app-version");s&&(s.textContent=`v${Rn}`,s.classList.add("cursor-pointer","hover:underline"),s.addEventListener("click",()=>Ra(e.user.id,!0,!0))),(a=e==null?void 0:e.user)!=null&&a.id&&Ra(e.user.id,!1,!0),Hn(),(u=document.getElementById("btn-logout"))==null||u.addEventListener("click",Xl);const t=[{label:"🗂️ หัวหน้ากลุ่มสาระ/กลุ่มศาสนา",options:[{value:"dept_head",label:"หัวหน้ากลุ่มสาระ"},{value:"religion_group_head",label:"หัวหน้ากลุ่ม (ศาสนา)"},{value:"religion_subgroup_head",label:"หัวหน้ากลุ่มย่อย (ศาสนา)"}]},{label:"📋 ฝ่ายทะเบียน",options:[{value:"registrar_samai",label:"หัวหน้าฝ่ายทะเบียน (สามัญ)"},{value:"registrar_religion",label:"หัวหน้าฝ่ายทะเบียน (ศาสนา)"},{value:"registrar_pvch",label:"หัวหน้าฝ่ายทะเบียน (ปวช)"}]},{label:"🎓 ฝ่ายวิชาการ",options:[{value:"academic_samai",label:"หัวหน้าวิชาการสามัญ"},{value:"academic_religion",label:"หัวหน้าวิชาการศาสนา"},{value:"academic_pvch",label:"หัวหน้าวิชาการปวช"}]},{label:"🎖️ ผู้บริหาร",options:[{value:"executive",label:"ผู้บริหาร (ภาพรวมทั้งระบบ — สภานักเรียน ฯลฯ)"}]},{label:"📊 ระบบแก้ค้างเก่า",options:[{value:"regrade_executive",label:"ผู้บริหาร (ดูบอร์ดผู้บริหารแก้ค้างเก่า)"}]},{label:"⚙️ อื่นๆ",options:[{value:"house_color_admin",label:"ผู้รับผิดชอบสีนักเรียน"},{value:"classroom_leaders_admin",label:"ผู้ดูแลหัวหน้า/รองหัวหน้า"},{value:"council_advisor",label:"ครูที่ปรึกษาสภานักเรียน"}]}],r=()=>'<option value="">— ไม่มี —</option>'+t.map(m=>`<optgroup label="${m.label}">${m.options.map(E=>`<option value="${E.value}">${E.label}</option>`).join("")}</optgroup>`).join("");function l(){const m=[...document.querySelectorAll(".pos-row-sel")].map(E=>E.value);document.getElementById("modal-pos-dept-wrap").classList.toggle("hidden",!m.includes("dept_head"))}function o(){const m=[...document.querySelectorAll(".pos-row-sel")],E=m.map(w=>w.value).filter(Boolean);m.forEach(w=>{[...w.options].forEach($=>{$.value&&($.disabled=E.includes($.value)&&w.value!==$.value)})})}function p(m=""){const E=document.getElementById("modal-positions-list"),w=document.createElement("div");w.className="pos-row flex items-center gap-2",w.innerHTML=`
      <select class="pos-row-sel flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
        ${r()}
      </select>
      <button type="button" class="pos-row-del flex-shrink-0 text-gray-400 hover:text-red-500 text-lg leading-none">✕</button>`,w.querySelector(".pos-row-sel").value=m,w.querySelector(".pos-row-sel").addEventListener("change",()=>{l(),o()}),w.querySelector(".pos-row-del").addEventListener("click",()=>{w.remove(),l(),o()}),E.appendChild(w),l(),o()}window._addPositionRow=p,window._clearPositionRows=()=>{document.getElementById("modal-positions-list").innerHTML="",p(),l()},window._setPositionRows=m=>{document.getElementById("modal-positions-list").innerHTML="",(m!=null&&m.length?m:[""]).forEach(w=>p(w)),l()},window._getPositionValues=()=>[...document.querySelectorAll(".pos-row-sel")].map(m=>m.value).filter(Boolean),(f=document.getElementById("btn-add-position"))==null||f.addEventListener("click",()=>p()),p(),(x=document.getElementById("modal-close"))==null||x.addEventListener("click",va),(y=document.getElementById("modal-backdrop"))==null||y.addEventListener("click",va),(b=document.getElementById("teacher-form"))==null||b.addEventListener("submit",td),(C=document.getElementById("modal-photo-file"))==null||C.addEventListener("change",m=>{const E=m.target.files[0];E&&Ks(URL.createObjectURL(E),"")}),(c=document.getElementById("dept-modal-close"))==null||c.addEventListener("click",Nt),(v=document.getElementById("dept-modal-backdrop"))==null||v.addEventListener("click",Nt),(O=document.getElementById("dept-modal-cancel"))==null||O.addEventListener("click",Nt),(P=document.getElementById("dept-form"))==null||P.addEventListener("submit",od),(D=document.getElementById("dept-photo-file"))==null||D.addEventListener("change",m=>{const E=m.target.files[0];E&&(document.getElementById("dept-photo-preview").innerHTML=`<img src="${URL.createObjectURL(E)}" class="w-full h-full object-cover" />`)}),(I=document.getElementById("dept-sign-file"))==null||I.addEventListener("change",m=>{const E=m.target.files[0];E&&(document.getElementById("dept-sign-preview").innerHTML=`<img src="${URL.createObjectURL(E)}" class="w-full h-full object-contain" />`)}),(R=document.getElementById("period-modal-close"))==null||R.addEventListener("click",Dt),(A=document.getElementById("period-modal-backdrop"))==null||A.addEventListener("click",Dt),(h=document.getElementById("period-modal-cancel"))==null||h.addEventListener("click",Dt),(g=document.getElementById("period-form"))==null||g.addEventListener("submit",id),await Ql(e.user.id),Zl(e.user.id);const n={overview:ka,"exec-overview":Ul,teachers:Xs,classes:Ma,students:en,"student-requests-admin":()=>he(async()=>{const{renderAdminStudentRequests:m}=await import("./admin-student-requests-J57GJzmI.js");return{renderAdminStudentRequests:m}},__vite__mapDeps([4,5,6,1,7,8,2,9,0,3,10,11])).then(({renderAdminStudentRequests:m})=>m()),departments:tn,subjects:_t,"subject-admin":()=>he(async()=>{const{renderAdminSubjectManagement:m}=await import("./admin-subject-management-B7q0PMw9.js");return{renderAdminSubjectManagement:m}},__vite__mapDeps([12,0,1,2,3,5,13])).then(({renderAdminSubjectManagement:m})=>m()),curriculum:ht,periods:ta,"schedule-admin":()=>he(async()=>{const{renderAdminScheduleManagement:m}=await import("./admin-schedule-management-wmufuHtt.js");return{renderAdminScheduleManagement:m}},__vite__mapDeps([14,5,0,1,2,3,15,16,17,18,19,10,20,9,21,13,22,23,24,25,26,27,28,29])).then(({renderAdminScheduleManagement:m})=>m()),"schedule-admin-import":()=>he(async()=>{const{renderAdminScheduleImport:m}=await import("./admin-schedule-import-B840QcCh.js");return{renderAdminScheduleImport:m}},__vite__mapDeps([30,0,1,2,3,5,13])).then(({renderAdminScheduleImport:m})=>m({onBack:()=>n["schedule-admin"]()})),homeroom:an,"score-col-config":sn,"registered-teachers":Vt,holidays:nn,payments:on,"life-skill-admin":ln,"reading-admin":dn,"prayer-admin":cn,settings:qa,"feature-hub":Wo,"scan-methods":()=>he(async()=>{const{renderScanMethodHub:m}=await import("./scan-method-hub-BA1GOyDo.js");return{renderScanMethodHub:m}},__vite__mapDeps([31,0,1,2,3,5,25])).then(({renderScanMethodHub:m})=>m()),import:rn,"admin-profile":un,"usage-stats":pn,"classrooms-admin":mn,"course-doc-lang":()=>qo(null,!0),announcements:()=>vn(),"autoscale-history":()=>wn(),"autoscale-settings":()=>fa(),"work-calendar":()=>Tn(null),"role-permissions":()=>_n(),"religion-groups":jn,"tutorial-admin":()=>he(async()=>{const{renderTutorialAdmin:m}=await import("./tutorial-DzbLUigp.js");return{renderTutorialAdmin:m}},__vite__mapDeps([32,0,1,2,3,9,5])).then(({renderTutorialAdmin:m})=>m()),"house-colors":()=>$n(),"sports-admin":()=>Oo({admin:!0}),azfutsal:()=>Ao(),regrade:()=>Kl(),"sports-shirt-summary":()=>Go(),"sports-fund-admin":()=>Vo(),"sports-overview-admin":()=>Uo(),"sports-evaluation":()=>Fo(),"shirt-vote-settings":()=>zo(),"shirt-vote-dashboard":()=>Po(),donations:()=>En(),"feedback-admin":()=>Sn(),"subject-group-requests":()=>Nn(),"donor-chat-admin":()=>he(()=>import("./teacher-views-donor-chat-CbYR1tVH.js"),__vite__mapDeps([33,5,0,1,2,3,9,21,34])).then(m=>m.renderDonorChatAdmin()),"student-qr-print":()=>he(()=>import("./teacher-views-classes-BK-CPozP.js").then(m=>m.t),__vite__mapDeps([15,5,0,1,2,3,16,17,18,19,10,20,9,21,13,22,23,24,25,26,27,28,29])).then(m=>m.renderStudentQRPrint(null,null)),"classroom-leaders":()=>Dn(),"council-rep-nominations":()=>kn(),certificates:()=>he(()=>import("./teacher-views-certificates-ayq6_LAe.js"),__vite__mapDeps([35,5,36,1,20,37,21,9])).then(async m=>{const{getMyTeacherProfile:E}=await he(async()=>{const{getMyTeacherProfile:$}=await import("./api-BBfYwJPH.js").then(L=>L.e$);return{getMyTeacherProfile:$}},__vite__mapDeps([0,1,2,3])),w=await E(e.user.id).catch(()=>null);return m.renderCertificateManager(w)})};document.querySelectorAll("[data-nav]").forEach(m=>{m.addEventListener("click",E=>{var $,L,N;E.preventDefault(),($=window._activeAsrPrayerCleanup)==null||$.call(window),window._activeAsrPrayerCleanup=null;const w=m.dataset.nav;if(typeof window._cleanupDonorChat=="function")try{window._cleanupDonorChat()}catch{}n[w]&&n[w](),(L=document.getElementById("sidebar"))==null||L.classList.add("-translate-x-full"),(N=document.getElementById("sidebar-overlay"))==null||N.classList.add("hidden")})}),wa(),setInterval(wa,6e4),_a(),setInterval(_a,6e4),$a(),setInterval($a,6e4),he(()=>import("./prayer-equipment.js_v_10.22-D667vvkl.js"),__vite__mapDeps([38,1,5,16])).then(m=>m.initializePrayerEquipmentNotifications()).catch(()=>{}),ms(!1),window._adminNav=m=>{var E;(E=window._activeAsrPrayerCleanup)==null||E.call(window),window._activeAsrPrayerCleanup=null,n[m]&&n[m]()},window.addEventListener("pp5:open-sports-shirt-summary",()=>n["sports-shirt-summary"]()),window.addEventListener("pp5:open-shirt-vote-settings",()=>n["shirt-vote-settings"]()),window.addEventListener("pp5:open-shirt-vote-dashboard",()=>n["shirt-vote-dashboard"]());const i=new URLSearchParams(location.search),d=i.get("view");d&&n[d]?(window._pendingQRTab=i.get("tab")||null,n[d]()):await ka()});const Pe=e=>String(e??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]);function ud(e){return new Promise(s=>{const t=document.activeElement,r=document.createElement("div");r.className="fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/60 p-3";const l={full_name:"ชื่อ",main_room:"ห้องสามัญ",religion_room:"ห้องศาสนา",gender:"เพศ",image_url:"รูปภาพ",is_active:"สถานะ",house_color:"สี",sports_shirt_size:"ไซซ์เสื้อ"},o=(i,d,a)=>`<details class="rounded-xl border p-3"><summary class="font-semibold cursor-pointer">${i}: ${Pe(d)} คน</summary><ul class="mt-2 text-sm space-y-1">${(a||[]).map(u=>{var f;return`<li>${Pe(u.student_code)} — ${Pe(u.full_name)}${(f=u.changes)!=null&&f.length?`<span class="block text-xs text-gray-500">${u.changes.map(x=>`${Pe(l[x.field]||x.field)}: ${Pe(x.before)} → ${Pe(x.after)}`).join("<br>")}</span>`:""}</li>`}).join("")||"<li>ไม่มีรายการ</li>"}</ul>${d>30?'<p class="text-xs text-gray-500 mt-2">แสดงตัวอย่าง 30 คนแรก</p>':""}</details>`;r.innerHTML=`<section role="dialog" aria-modal="true" aria-labelledby="student-sync-preview-title" class="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-auto p-5 space-y-3">
      <h2 id="student-sync-preview-title" class="font-bold text-xl">ตรวจสอบก่อนอัปเดตนักเรียน</h2>
      <p class="text-sm break-all">ภาคเรียน ${Pe(e.semester)}/${Pe(e.academicYear)} · แหล่งข้อมูล: ${Pe(e.sheetId)} / ${Pe(e.tabName)}</p>
      <p class="text-sm">อ่าน ${Pe(e.read)} แถว · ใช้ได้ ${Pe(e.valid)} คน · ข้าม ${Pe(e.skipped)} แถว · เปิดสถานะกลับมาเรียน ${Pe(e.reactivatedCount)} คน</p>
      ${o("นักเรียนใหม่",e.newCount,e.newStudents)}
      ${o("นักเรียนเดิมที่ข้อมูลเปลี่ยน",e.changedCount,e.changedStudents)}
      ${o("นักเรียนที่ยังใช้งานอยู่แต่ไม่พบในแหล่งข้อมูล",e.missingCount,e.missingStudents)}
      ${e.duplicateCount?`<p role="alert" class="text-red-700">พบรหัสซ้ำ ${Pe(e.duplicateCount)} แถว ต้องแก้ต้นทางก่อน: ${Pe((e.duplicateCodes||[]).join(", "))}</p>`:""}
      <p class="text-sm text-emerald-800 bg-emerald-50 rounded-xl p-3">จับคู่ด้วยรหัสนักเรียนเดิม รักษาคะแนนและประวัติเดิม คนที่ไม่พบในแหล่งข้อมูลจะคงสถานะไว้ให้ตรวจสอบ ระบบจะไม่ปิดสถานะอัตโนมัติ</p>
      <div class="flex justify-end gap-2"><button type="button" data-cancel class="border rounded-xl px-4 py-2">ยกเลิก</button><button type="button" data-confirm ${e.canSync?"":"disabled"} class="bg-emerald-700 text-white disabled:opacity-40 rounded-xl px-4 py-2">ยืนยันอัปเดต ${Pe(e.valid)} คน</button></div>
    </section>`;const p=i=>{document.removeEventListener("keydown",n),r.remove(),t==null||t.focus(),s(i)},n=i=>{if(i.key==="Escape"&&p(!1),i.key==="Tab"){const d=[...r.querySelectorAll("button:not(:disabled), summary")],a=d[0],u=d.at(-1);i.shiftKey&&document.activeElement===a?(i.preventDefault(),u.focus()):!i.shiftKey&&document.activeElement===u&&(i.preventDefault(),a.focus())}};r.addEventListener("click",i=>{i.target===r||i.target.closest("[data-cancel]")?p(!1):i.target.closest("[data-confirm]")&&e.canSync&&p(!0)}),document.addEventListener("keydown",n),document.body.appendChild(r),r.querySelector("[data-cancel]").focus()})}function ot(e){if(!e)return"";const s=e.indexOf("/");return s>0?e.slice(0,s).trim():e.trim()}function xt(e){if(!e)return"";const s=e.indexOf("/");return s>0?e.slice(s+1).trim():""}function Fe(e){return[...new Set(e.filter(Boolean))].sort()}const Be="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-400",Ze="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-400",Xe=e=>String(e??"").replace(/\\/g,"\\\\").replace(/'/g,"\\'"),Y=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function pd({year:e,semester:s,start:t,end:r,preview:l}){return new Promise(o=>{var d;const p=document.createElement("div");p.id="semester-rollover-confirm-modal",p.className="fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6",p.innerHTML=`
      <section role="dialog" aria-modal="true" aria-labelledby="semester-rollover-title"
        class="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <header class="shrink-0 border-b border-amber-100 bg-amber-50 px-5 py-4 sm:px-7">
          <p class="text-xs font-bold uppercase tracking-wide text-amber-700">ตรวจสอบก่อนดำเนินการ</p>
          <h2 id="semester-rollover-title" class="mt-1 text-lg font-extrabold text-slate-900">ยืนยันขึ้นภาคเรียนที่ ${s}/${e}</h2>
          <p class="mt-1 text-sm text-slate-600">อ่านรายการและผลที่จะเกิดขึ้นทั้งหมดก่อนยืนยัน</p>
        </header>
        <div class="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-4 sm:px-7">
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="rounded-xl border border-slate-200 p-3"><p class="text-xs font-semibold text-slate-500">วันเปิดภาคเรียนใหม่</p><p class="mt-1 font-bold text-slate-800">${Y(t)}</p></div>
            <div class="rounded-xl border border-slate-200 p-3"><p class="text-xs font-semibold text-slate-500">วันปิดภาคเรียนใหม่</p><p class="mt-1 font-bold text-slate-800">${Y(r)}</p></div>
          </div>
          <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">✓ ไฟล์สำรองภาคเรียนปัจจุบันผ่านการตรวจสอบแล้ว</div>
          <section>
            <h3 class="mb-2 text-sm font-bold text-slate-800">สรุปข้อมูลที่จะจัดการ</h3>
            <dl class="divide-y divide-slate-100 rounded-xl border border-slate-200 px-3">
              ${[["คอร์สเดิมที่จะเก็บเป็นประวัติ",l==null?void 0:l.courses_to_archive,"คอร์ส"],["ห้องเรียนเดิมที่จะเก็บเป็นประวัติ",l==null?void 0:l.classes_to_archive,"ห้อง"],["ผู้สนับสนุนที่มีสิทธิ์ส่วนลดเทอมใหม่",l==null?void 0:l.eligible_supporters,"คน"],["ข้อมูลเข้าเรียนที่จะล้างหลังสำรอง",l==null?void 0:l.attendances_to_clear,"รายการ"],["ข้อมูลละหมาดที่จะล้างหลังสำรอง",l==null?void 0:l.prayer_records_to_clear,"รายการ"]].map(([a,u,f])=>`<div class="flex items-start justify-between gap-4 py-2.5 text-sm"><dt class="text-slate-600">${a}</dt><dd class="shrink-0 font-bold tabular-nums text-slate-900">${Number(u??0).toLocaleString()} ${f}</dd></div>`).join("")}
            </dl>
          </section>
          <section class="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 text-sm text-indigo-950">
            <h3 class="mb-2 font-bold">สิ่งที่จะเกิดขึ้น</h3>
            <ul class="list-disc space-y-1.5 pl-5 leading-relaxed">
              <li>บัญชีครู นักเรียน และประวัติคงอยู่ ไม่ต้องสมัครใหม่</li>
              <li>ภาคเรียนใหม่เริ่มเป็นพื้นที่ว่าง ครูสร้างคอร์ส ห้องเรียน และลงทะเบียนนักเรียนเอง</li>
              <li>คะแนนเดิมคงเป็นข้อมูลดิบ ไม่เชื่อมกับข้อมูลเข้าเรียน/ละหมาดที่กำลังล้าง</li>
              <li>ระบบจะล้างข้อมูลเข้าเรียนและละหมาดเป็นชุดย่อย พร้อมแสดงความคืบหน้า หากหยุดกลางทางสามารถเริ่มต่อได้โดยใช้ไฟล์สำรองเดิม</li>
              <li>สิทธิ์สนับสนุนและโควตาสร้างห้องจะถูกปรับตามกติกาภาคเรียนใหม่</li>
            </ul>
          </section>
          <p class="text-xs leading-relaxed text-rose-700">การยืนยันนี้เริ่มล้างข้อมูลภาคเรียนเดิมที่ระบุข้างต้น โดยไฟล์สำรองที่ผ่านการตรวจสอบเป็นช่องทางกู้คืนข้อมูลเหล่านั้น</p>
        </div>
        <footer class="flex shrink-0 flex-col-reverse gap-2 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button type="button" data-action="cancel" class="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">ยกเลิก</button>
          <button type="button" data-action="confirm" class="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-amber-700">ยืนยันและเริ่มขึ้นภาคเรียนใหม่</button>
        </footer>
      </section>`;const n=a=>{p.remove(),document.removeEventListener("keydown",i),o(a)},i=a=>{a.key==="Escape"&&n(!1)};p.addEventListener("click",a=>{(a.target===p||a.target.closest('[data-action="cancel"]'))&&n(!1),a.target.closest('[data-action="confirm"]')&&n(!0)}),document.addEventListener("keydown",i),document.body.appendChild(p),(d=p.querySelector('[data-action="cancel"]'))==null||d.focus()})}function md(){const e=document.createElement("div");return e.className="fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6",e.innerHTML=`<section role="dialog" aria-modal="true" aria-labelledby="semester-rollover-progress-title" class="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
    <h2 id="semester-rollover-progress-title" class="text-lg font-extrabold text-slate-900">กำลังเตรียมพื้นที่ภาคเรียนใหม่</h2>
    <p data-progress-label class="mt-2 text-sm text-slate-600">กำลังเริ่ม...</p>
    <div class="mt-4 h-3 overflow-hidden rounded-full bg-slate-100"><div data-progress-bar class="h-full w-0 rounded-full bg-indigo-600 transition-[width] duration-200"></div></div>
    <p data-progress-count class="mt-2 text-right text-xs font-semibold tabular-nums text-indigo-700">0%</p>
    <p class="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">อย่าปิดหน้าต่างระหว่างกำลังทำงาน หากการเชื่อมต่อขาด ข้อมูลที่ลบไปแล้วอยู่ในไฟล์สำรอง และสามารถกดขึ้นภาคเรียนใหม่อีกครั้งเพื่อทำต่อจากข้อมูลที่เหลือ</p>
  </section>`,document.body.appendChild(e),{update(s,t){e.querySelector("[data-progress-label]").textContent=s,e.querySelector("[data-progress-count]").textContent=`${Math.max(0,Math.min(100,Math.floor(t)))}%`,e.querySelector("[data-progress-bar]").style.width=`${Math.max(0,Math.min(100,t))}%`},close(){e.remove()}}}function wt(e){return String(e??"").normalize("NFKC").toLowerCase().replace(/^(ว่าที่ร้อยตรี|ว่าที่ร้อยโท|ว่าที่ร้อยเอก|นางสาว|น.ส.|นาย|นาง|ดร\.?|คุณ)\s*/u,"").replace(/[\s._,()\[\]{}\-–—:;"'`]/g,"")}function gd(e,s){const t=[...wt(e)],r=[...wt(s)],l=Array.from({length:r.length+1},(o,p)=>p);for(let o=1;o<=t.length;o++){const p=[o];for(let n=1;n<=r.length;n++)p[n]=Math.min(p[n-1]+1,l[n]+1,l[n-1]+(t[o-1]===r[n-1]?0:1));for(let n=0;n<=r.length;n++)l[n]=p[n]}return l[r.length]}function xd(e,s){const t=wt(e),r=wt(s);return!t||!r?0:t===r?1:1-gd(t,r)/Math.max(t.length,r.length)}function Se(e){document.querySelectorAll("[data-nav]").forEach(s=>{s.classList.toggle("bg-indigo-800",s.dataset.nav===e),s.classList.toggle("text-white",s.dataset.nav===e),s.classList.toggle("text-indigo-200",s.dataset.nav!==e)})}function _e(e){document.getElementById("main-content").innerHTML=e}async function ka(){var p;Se("overview"),document.getElementById("page-title").textContent="ภาพรวมระบบ";const[e,s]=await Promise.all([je().catch(()=>({})),Bt().catch(()=>[])]),t=Cs(s,e),r=et(ba(e));let l=r;try{const n=localStorage.getItem("pp5_admin_overview_term");t.some(i=>et(i)===n)&&(l=n)}catch{}const o=t.find(n=>et(n)===l)??ba(e);_e(`<div class="max-w-6xl mx-auto animate-fade">
    <div class="bg-gradient-to-r from-indigo-50 to-white rounded-2xl border border-gray-100 p-8 mb-6">
      <h3 class="text-2xl font-bold text-indigo-900 mb-1">ยินดีต้อนรับเข้าสู่ระบบ ปพ.5 👋</h3>
      <p class="text-gray-500 text-sm">จัดการข้อมูลครู นักเรียน และห้องเรียนได้จากเมนูด้านซ้าย</p>
    </div>

    <section class="mb-5 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-4 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="min-w-0">
          <h2 class="text-sm font-bold text-indigo-900">🗓️ ภาคเรียนของข้อมูล</h2>
          <p class="mt-1 text-xs text-indigo-700">ห้องเรียน รายวิชา และคะแนนละหมาดเปลี่ยนตามภาคที่เลือก · จำนวนครู นักเรียน บัญชี และคำขอชำระเงินเป็นยอดรวมระบบ</p>
        </div>
        <label class="flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-indigo-700">
          <span>เลือกภาคเรียน</span>
          <select id="admin-overview-term-switcher" aria-label="เลือกภาคเรียนของภาพรวมแอดมิน"
            class="max-w-[220px] rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-bold text-indigo-700 outline-none focus:ring-2 focus:ring-indigo-200">
            ${Bs(t,l,r)}
          </select>
        </label>
      </div>
    </section>

    <!-- สถิติหลัก -->
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4" id="stat-grid">
      ${["teachers","students","classes","subjects","prayer"].map(n=>`
        <button type="button" onclick="window._adminNav?.('${n==="classes"?"classrooms-admin":n==="prayer"?"prayer-admin":n}')"
          class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 text-left
                 hover:border-indigo-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-200 transition">
          <div class="w-11 h-11 rounded-xl flex items-center justify-center text-xl
            ${n==="teachers"?"bg-indigo-100":n==="students"?"bg-purple-100":n==="classes"?"bg-blue-100":n==="subjects"?"bg-green-100":"bg-rose-100"}">
            ${{teachers:"👩‍🏫",students:"👦",classes:"🏫",subjects:"📚",prayer:"🕌"}[n]}
          </div>
          <div>
            <p class="text-xs text-gray-500">${{teachers:"ครูผู้สอน",students:"นักเรียน",classes:"ห้องเรียน",subjects:"รายวิชา",prayer:"คะแนนละหมาด"}[n]}</p>
            <p id="stat-${n}" class="text-2xl font-bold
              ${n==="teachers"?"text-indigo-700":n==="students"?"text-purple-700":n==="classes"?"text-blue-700":n==="subjects"?"text-green-700":"text-rose-700"}">—</p>
          </div>
        </button>`).join("")}
    </div>

    <!-- แถวที่สอง: ลงทะเบียน + pending payments -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- ครูที่ลงทะเบียนแล้ว -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h4 class="font-semibold text-gray-700 mb-3">🔑 บัญชีผู้ใช้ครู</h4>
        <div class="flex gap-4">
          <button type="button" onclick="window._adminNav?.('registered-teachers')"
            class="flex-1 text-center bg-emerald-50 rounded-xl py-3 hover:bg-emerald-100
                   focus:outline-none focus:ring-2 focus:ring-emerald-200 transition">
            <p id="stat-registered" class="text-2xl font-bold text-emerald-700">—</p>
            <p class="text-xs text-gray-500 mt-0.5">ลงทะเบียนแล้ว</p>
          </button>
          <button type="button" onclick="window._adminNav?.('registered-teachers')"
            class="flex-1 text-center bg-gray-50 rounded-xl py-3 hover:bg-gray-100
                   focus:outline-none focus:ring-2 focus:ring-gray-200 transition">
            <p id="stat-unregistered" class="text-2xl font-bold text-gray-500">—</p>
            <p class="text-xs text-gray-500 mt-0.5">ยังไม่มีบัญชี</p>
          </button>
        </div>
      </div>

      <!-- Pending payments -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div class="flex items-center justify-between mb-3">
          <h4 class="font-semibold text-gray-700">💳 การชำระเงิน</h4>
          <button onclick="window._adminNav?.('payments')"
            class="text-xs text-indigo-600 hover:text-indigo-800 font-medium">ดูทั้งหมด →</button>
        </div>
        <div id="pending-payments-list">
          <p class="text-sm text-gray-400 text-center py-3">กำลังโหลด...</p>
        </div>
      </div>
    </div>
    <!-- Training announcements todo -->
    <div id="training-todo-shell" class="mt-4"></div>
    <div id="leave-monitor-shell" class="mt-4"></div>
    <div id="monitor-shell" class="mt-6"></div>
  </div>`);try{const[n,i,d]=await Promise.all([Oa(o.academic_year,o.semester,o.start_date,o.end_date),st().catch(()=>[]),ze().catch(()=>[])]);(p=document.getElementById("admin-overview-term-switcher"))==null||p.addEventListener("change",async P=>{l=P.target.value;try{localStorage.setItem("pp5_admin_overview_term",l)}catch{}const D=t.find(R=>et(R)===l);if(!D)return;const I=P.target;I.disabled=!0;try{const R=await Oa(D.academic_year,D.semester,D.start_date,D.end_date);Object.entries(R).forEach(([A,h])=>{const g=document.getElementById(`stat-${A}`);g&&(g.textContent=Number(h??0).toLocaleString())})}catch{S("โหลดสถิติของภาคเรียนที่เลือกไม่สำเร็จ","error")}finally{I.disabled=!1}}),Object.entries(n).forEach(([P,D])=>{const I=document.getElementById(`stat-${P}`);I&&(I.textContent=D.toLocaleString())});const a=d.filter(P=>P.profile_id).length,u=d.length-a,f=document.getElementById("stat-registered"),x=document.getElementById("stat-unregistered");f&&(f.textContent=a),x&&(x.textContent=u);const y=i.filter(P=>P.status==="pending"),b=document.getElementById("pending-payments-list");b&&(y.length?b.innerHTML=y.slice(0,3).map(P=>{var D;return`
          <div class="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
            <div>
              <p class="text-sm font-medium text-gray-800">${((D=P.teachers)==null?void 0:D.full_name)??"—"}</p>
              <p class="text-xs text-gray-400">${P.package_type==="semester"?`เหมาทั้งเทอม ${P.amount??299} บ.`:`รายห้อง ${parseInt(P.room_count??1)||1} ห้อง ${P.amount??49} บ.`} · ${new Date(P.created_at).toLocaleDateString("th-TH")}</p>
            </div>
            <button onclick="window._adminNav?.('payments')"
              class="text-xs bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full font-medium hover:bg-amber-200">
              ตรวจสอบ
            </button>
          </div>`}).join("")+(y.length>3?`<p class="text-xs text-center text-gray-400 pt-2">และอีก ${y.length-3} รายการ</p>`:""):b.innerHTML='<p class="text-sm text-gray-400 text-center py-3">ไม่มีคำขอรอดำเนินการ ✅</p>');const C=document.getElementById("training-todo-shell");if(C)try{const{getAllAnnouncements:P,getAnnouncementRsvps:D}=await he(async()=>{const{getAllAnnouncements:h,getAnnouncementRsvps:g}=await import("./api-BBfYwJPH.js").then(m=>m.e$);return{getAllAnnouncements:h,getAnnouncementRsvps:g}},__vite__mapDeps([0,1,2,3])),I=await P(),R=new Date().toISOString().slice(0,10),A=I.filter(h=>h.ann_type==="training"&&h.is_active&&h.event_date>=R).sort((h,g)=>h.event_date.localeCompare(g.event_date));if(A.length){const h=await Promise.all(A.map(E=>D(E.id).catch(()=>[]))),g=E=>new Date(E+"T00:00:00").toLocaleDateString("th-TH",{weekday:"short",day:"numeric",month:"short"}),m=E=>String(E??"").replace(/&/g,"&amp;").replace(/</g,"&lt;");C.innerHTML=`
            <div class="bg-white rounded-2xl border border-violet-100 shadow-sm overflow-hidden">
              <div class="px-5 py-3.5 border-b border-violet-100 flex items-center justify-between bg-violet-50">
                <h4 class="font-bold text-violet-800 text-sm flex items-center gap-2">🎓 อบรม/กิจกรรมที่กำลังจะมาถึง <span class="px-2 py-0.5 bg-violet-200 text-violet-800 rounded-full text-xs font-bold">${A.length}</span></h4>
                <button onclick="window._adminNav?.('announcements')" class="text-xs text-violet-600 hover:text-violet-800 font-medium">จัดการ →</button>
              </div>
              <div class="divide-y divide-gray-50">
                ${A.map((E,w)=>{var k;const $=h[w]??[],L=$.filter(T=>T.response==="yes").length,N=$.filter(T=>T.response==="maybe").length,M=$.filter(T=>T.response==="no").length,_=$.length;return`
                  <div class="px-5 py-3.5 flex items-center gap-4">
                    <div class="flex-shrink-0 w-9 h-9 rounded-xl bg-violet-100 flex items-center justify-center text-lg">🎓</div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-semibold text-gray-800 truncate">${m(E.title)}</p>
                      <p class="text-xs text-gray-500 mt-0.5">
                        📅 ${g(E.event_date)}
                        ${(k=E.event_periods)!=null&&k.length?` · 🕐 คาบ ${E.event_periods.sort((T,z)=>T-z).join(",")}`:""}
                        ${E.event_location?` · 📍 ${m(E.event_location)}`:""}
                      </p>
                    </div>
                    <div class="flex-shrink-0 flex items-center gap-2 text-xs">
                      ${_?`
                        <span class="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-lg font-semibold">✅ ${L}</span>
                        <span class="px-2 py-1 bg-amber-50 text-amber-700 rounded-lg font-semibold">🤔 ${N}</span>
                        <span class="px-2 py-1 bg-gray-100 text-gray-500 rounded-lg font-semibold">❌ ${M}</span>
                      `:'<span class="text-gray-400">ยังไม่มีผู้ตอบ</span>'}
                    </div>
                  </div>`}).join("")}
              </div>
            </div>`}}catch{}const c=document.getElementById("leave-monitor-shell");c&&await mo(c,{title:"🚪 ติดตามใบอนุญาตออกนอกห้อง",subtitle:"ข้อมูลรายวัน สำหรับแอดมินและผู้บริหาร",externalUrl:"public-monitor.html"});const v=await je().catch(()=>({})),O=document.getElementById("monitor-shell");O&&vd(O,v)}catch{S("โหลดข้อมูลสรุปไม่สำเร็จ","error")}}function Ta(e,s,t){const r={};for(const l of e)l.main_room&&(r[l.main_room]=[]);for(const l of s){const o=l[t];o&&(r[o]||(r[o]=[]),r[o].push({id:l.id,full_name:l.full_name??"",student_code:l.student_code??""}))}return r}async function bd(e,s,t){const{records:r,students:l,homerooms:o}=await Wr(e,s),p=Ta(o,l,"religion_room"),n={},i={},d=new Set;for(const c of r){const v=c.main_room,O=c.week_number;!v||!O||(d.add(O),n[v]||(n[v]={}),n[v][O]||(n[v][O]=new Set),n[v][O].add(c.student_id),c.status==="absent"&&(i[v]||(i[v]={}),i[v][O]||(i[v][O]=new Set),i[v][O].add(c.student_id)))}const a=t?hd(t):Math.max(...d,0),u=a>0?Array.from({length:a},(c,v)=>v+1):[...d].sort((c,v)=>c-v),f=Object.keys(p),x=f.filter(c=>{var P,D;const v=p[c].length,O=((D=(P=n[c])==null?void 0:P[a-1])==null?void 0:D.size)??0;return v>0&&O<v}),y=f.filter(c=>{var O;const v=(O=i[c])==null?void 0:O[a-2];return v!=null&&v.size?[...v].some(P=>!r.filter(I=>I.main_room===c&&I.week_number===a-1&&I.student_id===P).some(I=>I.status==="followed"||I.status==="avoid")):!1}),b=f.length,C=f.filter(c=>{var O,P;const v=p[c].length;return v?(((P=(O=n[c])==null?void 0:O[a-1])==null?void 0:P.size)??0)>=v:!1}).length;return{total:b,done:C,recordPending:x.length,followPending:y.length,week:a,_raw:{records:r,students:l,roomStudents:p,weekRoomRec:n,weekRoomAbsent:i,weeks:u,W:a,homerooms:o}}}async function yd(e,s){const{columns:t,scores:r,students:l,homerooms:o}=await Yr(e,s),p=Ta(o,l,"main_room"),n=new Set(r.map(a=>a.student_id)),i=Object.keys(p),d=i.filter(a=>p[a].length>0&&p[a].every(u=>n.has(u.id??u))).length;return{total:i.length,done:d,pending:i.length-d,_raw:{columns:t,scores:r,students:l,roomStudents:p,scored:n,homerooms:o}}}async function fd(e,s){const{columns:t,scores:r,students:l,homerooms:o}=await Kr(e,s),p=Ta(o,l,"main_room"),n=new Set(r.map(a=>a.student_id)),i=Object.keys(p),d=i.filter(a=>p[a].length>0&&p[a].every(u=>n.has(u.id??u))).length;return{total:i.length,done:d,pending:i.length-d,_raw:{columns:t,scores:r,students:l,roomStudents:p,scored:n,homerooms:o}}}function hd(e){if(!e)return 0;const s=new Date(e);if(isNaN(s))return 0;const t=Date.now()-s.getTime();return t<0?0:Math.floor(t/(7*24*60*60*1e3))+1}async function vd(e,s){const t=parseInt(s.academicYear??2568),r=parseInt(s.semester??1);e.innerHTML=`
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 class="font-bold text-gray-800 mb-4">📊 ติดตามความคืบหน้า</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4" id="monitor-cards">
        ${["prayer","lifeskill","reading"].map(a=>`
        <div class="monitor-card rounded-xl border border-gray-100 p-4 cursor-pointer hover:shadow-md hover:border-indigo-200 transition bg-gray-50"
          data-type="${a}">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-xl">${{prayer:"🕌",lifeskill:"🌱",reading:"📖"}[a]}</span>
            <p class="font-semibold text-sm text-gray-700">${{prayer:"ละหมาด (รายสัปดาห์)",lifeskill:"ทักษะชีวิต (รายเทอม)",reading:"อ่านคิดวิเคราะห์ (รายเทอม)"}[a]}</p>
          </div>
          <div id="card-${a}" class="text-center py-4 text-gray-300 text-xs">กำลังโหลด...</div>
        </div>`).join("")}
      </div>
    </div>`;const[l,o,p,n]=await Promise.allSettled([bd(t,r,s.semester_start),yd(t,r),fd(t,r),ze().catch(()=>[])]),i=n.status==="fulfilled"?n.value:[],d=(a,u)=>{const f=document.getElementById(`card-${a}`);if(!f)return;if(u.status==="rejected"){f.innerHTML='<p class="text-red-400 text-xs">โหลดไม่สำเร็จ</p>';return}const x=u.value;if(a==="prayer"){const y=x.total>0?Math.round(x.done/x.total*100):0,b=x.recordPending+x.followPending;f.innerHTML=`
        <p class="text-3xl font-extrabold ${y>=100?"text-emerald-600":y>=60?"text-amber-500":"text-red-500"}">${y}%</p>
        <p class="text-xs text-gray-400 mt-1">กรอกครบ ${x.done}/${x.total} ห้อง (สัปดาห์ที่ ${x.week-1})</p>
        ${b>0?`<div class="mt-2 flex flex-wrap gap-1 justify-center">
          ${x.recordPending>0?`<span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">บันทึกค้าง ${x.recordPending} ห้อง</span>`:""}
          ${x.followPending>0?`<span class="text-[10px] px-2 py-0.5 rounded-full bg-red-100 text-red-600">ติดตามค้าง ${x.followPending} ห้อง</span>`:""}
        </div>`:'<p class="text-[10px] text-emerald-500 mt-1">✅ ไม่มีรายการค้าง</p>'}
        <p class="text-[10px] text-indigo-500 mt-2 font-medium">คลิกเพื่อดูรายละเอียด →</p>`}else{const y=x.total>0?Math.round(x.done/x.total*100):0;f.innerHTML=`
        <p class="text-3xl font-extrabold ${y>=100?"text-emerald-600":y>=60?"text-amber-500":"text-red-500"}">${y}%</p>
        <p class="text-xs text-gray-400 mt-1">ครบ ${x.done}/${x.total} ห้อง</p>
        ${x.pending>0?`<p class="text-[10px] text-red-500 mt-1">ค้าง ${x.pending} ห้อง</p>`:'<p class="text-[10px] text-emerald-500 mt-1">✅ กรอกครบทุกห้อง</p>'}
        <p class="text-[10px] text-indigo-500 mt-2 font-medium">คลิกเพื่อดูรายละเอียด →</p>`}};d("prayer",l),d("lifeskill",o),d("reading",p),e.querySelectorAll(".monitor-card").forEach(a=>{a.addEventListener("click",()=>{var x,y,b;const u=a.dataset.type,f=u==="prayer"?(x=l.value)==null?void 0:x._raw:u==="lifeskill"?(y=o.value)==null?void 0:y._raw:(b=p.value)==null?void 0:b._raw;wd(u,f,s,t,r,i)})})}function wd(e,s,t,r,l,o=[]){var u;(u=document.getElementById("monitor-modal"))==null||u.remove();const p={prayer:"🕌 ละหมาด — รายสัปดาห์",lifeskill:"🌱 ทักษะชีวิต — รายเทอม",reading:"📖 อ่านคิดวิเคราะห์ — รายเทอม"},n=document.createElement("div");n.id="monitor-modal",n.className="fixed inset-0 z-[90] flex flex-col bg-white",n.innerHTML=`
    <div class="flex items-center justify-between px-5 py-3 border-b border-gray-100 bg-white shadow-sm flex-shrink-0">
      <div>
        <h2 class="font-bold text-gray-800 text-base">${p[e]}</h2>
        <p class="text-xs text-gray-400">ภาค ${t.semester??"—"}/${t.academicYear??"—"}</p>
      </div>
      <div class="flex items-center gap-2">
        <button id="modal-print-btn" class="text-xs px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition">🖨️ พิมพ์</button>
        <button id="modal-doc-btn" class="text-xs px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition">📄 บันทึกข้อความ</button>
        <button id="monitor-modal-close" class="ml-2 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 text-xl leading-none">×</button>
      </div>
    </div>
    <div id="modal-body" class="flex-1 overflow-auto p-5"></div>`,document.body.appendChild(n),n.querySelector("#monitor-modal-close").addEventListener("click",()=>n.remove());const i=n.querySelector("#modal-body"),a={allTeachers:o,year:r,sem:l,category:e==="prayer"?"ศาสนา":"สามัญ"};e==="prayer"&&_d(i,s,a),e==="lifeskill"&&Js(i,s,r,l,a),e==="reading"&&Qs(i,s,r,l,a),n.querySelector("#modal-print-btn").addEventListener("click",()=>$d(t,e)),n.querySelector("#modal-doc-btn").addEventListener("click",()=>Ed(t,e,s))}function ja(e,s,t,r){const l=s[e],{allTeachers:o,year:p,sem:n,category:i}=r??{};if(l)return`<p class="font-semibold text-gray-800 text-xs leading-tight">${l}</p>
            <p class="text-[10px] text-gray-400 mt-0.5">${e}</p>`;(o??[]).map(a=>`<option value="${a.id}">${a.full_name??""}${a.teacher_code?` (${a.teacher_code})`:""}</option>`).join("");const d=`pick-${e.replace(/[^a-zA-Z0-9]/g,"_")}`;return`<p class="text-[11px] font-medium text-gray-500">${e}</p>
    <button class="hr-assign-btn mt-1 text-[10px] font-medium text-amber-600 hover:text-amber-800 underline underline-offset-2"
      data-room="${e}" data-picker="${d}">
      ยังไม่ระบุครูที่ปรึกษา ⊕
    </button>
    <div id="${d}" class="hidden mt-2 flex gap-1 items-center">
      <div class="hr-sel-wrap flex-1 min-w-0"></div>
      <button class="hr-save-btn text-[10px] px-2 py-1 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 flex-shrink-0"
        data-room="${e}" data-year="${p}" data-sem="${n}" data-cat="${i}">บันทึก</button>
    </div>`}function _d(e,s,t={}){var E;if(!s){e.innerHTML='<p class="text-center py-10 text-gray-400">ไม่มีข้อมูล</p>';return}const{records:r,roomStudents:l,weekRoomRec:o,weekRoomAbsent:p,weeks:n,W:i,homerooms:d}=s,a=Object.keys(l).sort((w,$)=>w.localeCompare($,void 0,{numeric:!0})),u={},f={};for(const w of d??[])w.main_room&&(u[w.main_room]=((E=w.teachers)==null?void 0:E.full_name)??"",f[w.main_room]=w);const x="border border-gray-100 text-center text-[10px] px-2 py-2",y="px-4 py-2 text-sm font-medium border-b-2 transition",b=`${y} border-indigo-600 text-indigo-700 bg-indigo-50`,C=`${y} border-transparent text-gray-500 hover:text-gray-700`,c=(w,$="")=>`<td class="border border-gray-100 px-3 py-2 sticky left-0 bg-white min-w-[150px]">
    ${ja(w,u,f,t)}${$}
  </td>`,v=w=>{const $=w??(i>0?i-1:i),L=n.map(M=>`<option value="${M}" ${M===$?"selected":""}>${M===i?`สัปดาห์ที่ ${M} (ปัจจุบัน)`:M===i-1?`สัปดาห์ที่ ${M} (ควรกรอก)`:`สัปดาห์ที่ ${M}`}</option>`).join(""),N=a.map(M=>{var ae,X;const k=(l[M]??[]).length,T=((X=(ae=o[M])==null?void 0:ae[$])==null?void 0:X.size)??0,z=k>0?Math.round(T/k*100):0,j=k===0?"bg-gray-50 text-gray-300":T===0?"bg-red-50 text-red-400":z>=100?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700",F=z>=100?"bg-emerald-500":z>=50?"bg-amber-400":"bg-red-400",W=k>0&&T<k?'<span class="text-[9px] text-amber-600 ml-1">📋</span>':"";return`<tr class="hover:bg-gray-50">
        ${c(M,W)}
        <td class="border border-gray-100 text-center text-gray-500 text-xs">${k}</td>
        <td class="border border-gray-100 text-center py-2 text-xs ${j}">
          <div class="font-bold">${k>0?z+"%":"—"}</div>
          <div class="text-[9px] opacity-70">${k>0?T+"/"+k:""}</div>
        </td>
        <td class="border border-gray-100 px-3 py-2">
          ${k>0?`<div class="flex items-center gap-2">
            <div class="flex-1 bg-gray-100 rounded-full h-2"><div class="${F} h-2 rounded-full" style="width:${z}%"></div></div>
            <span class="text-[10px] font-bold ${z>=100?"text-emerald-600":z>=50?"text-amber-600":"text-red-500"}">${z}%</span>
          </div>`:'<span class="text-[10px] text-gray-300">ไม่มีนักเรียน</span>'}
        </td>
      </tr>`}).join("");return`<div class="flex items-center gap-3 mb-3">
      <label class="text-xs font-medium text-gray-600">เลือกสัปดาห์:</label>
      <select id="prayer-week-sel" class="text-xs border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
        ${L}
      </select>
      <span class="text-[11px] text-gray-400">${a.length} ห้อง</span>
    </div>
    <div class="overflow-auto rounded-xl border border-gray-100">
      <table class="border-collapse text-xs" style="width:100%">
        <thead><tr style="position:sticky;top:0;z-index:10">
          <th class="${x} text-left bg-gray-100 sticky left-0 z-20 min-w-[150px]">ครูที่ปรึกษาศาสนา</th>
          <th class="${x} bg-gray-100">นักเรียน</th>
          <th class="${x} bg-indigo-50 text-indigo-700" style="min-width:80px">บันทึกแล้ว</th>
          <th class="${x} bg-gray-100" style="min-width:140px">ความคืบหน้า</th>
        </tr></thead>
        <tbody>${N}</tbody>
      </table>
    </div>
    <div class="flex flex-wrap gap-4 mt-3 text-[11px] text-gray-500">
      <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-emerald-100"></span>บันทึกครบ 100%</span>
      <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-amber-100"></span>บางส่วน</span>
      <span class="flex items-center gap-1"><span class="w-3 h-3 rounded bg-red-100"></span>ยังไม่กรอก</span>
    </div>`},O=w=>{var T;const $=w??(i>1?i-2:n[0]??1),L=$+1,N=n.map(z=>`<option value="${z}" ${z===$?"selected":""}>${z===i-2?`สัปดาห์ที่ ${z} (ควรติดตาม)`:z===i-1?`สัปดาห์ที่ ${z} (ล่าสุด)`:`สัปดาห์ที่ ${z}`}</option>`).join(""),M=(z,j)=>({followed:'<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-medium">✅ ติดตามแล้ว</span>',overdue:'<span class="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-medium">⚠️ ค้างติดตาม</span>',pending:`<span class="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px]">รอสัปดาห์ที่ ${j}</span>`})[z]??"",_=[];for(const z of a){const j=l[z]??[],F=Object.fromEntries(j.map(W=>[W.id??W,W])),U=[...((T=p[z])==null?void 0:T[$])??[]];for(const W of U){const ae=F[W],V=r.filter(ne=>ne.main_room===z&&ne.week_number===L&&ne.student_id===W).some(ne=>ne.status==="followed"||ne.status==="avoid")?"followed":L>i?"pending":"overdue";_.push({room:z,stu:ae,status:V})}}const k=_.length?_.map(({room:z,stu:j,status:F})=>{const U=u[z];return`<tr class="hover:bg-gray-50">
        <td class="border border-gray-100 px-3 py-2 sticky left-0 bg-white min-w-[150px]">
          ${U?`<p class="font-semibold text-gray-800 text-xs">${U}</p><p class="text-[10px] text-gray-400">${z}</p>`:`<p class="font-semibold text-gray-800 text-xs">${z}</p>`}
        </td>
        <td class="border border-gray-100 px-3 py-2 text-xs">
          <p class="text-gray-800 font-medium">${(j==null?void 0:j.full_name)??"—"}</p>
          <p class="text-[10px] text-gray-400">${(j==null?void 0:j.student_code)??""}</p>
        </td>
        <td class="border border-gray-100 text-center py-1.5">${M(F,L)}</td>
      </tr>`}).join(""):`<tr><td colspan="3" class="py-10 text-center text-gray-400 text-sm">✅ ไม่มีข้อมูลการขาดสำหรับสัปดาห์ที่ ${$}</td></tr>`;return`<div class="flex items-center gap-3 mb-3">
      <label class="text-xs font-medium text-gray-600">นักเรียนที่ขาดสัปดาห์:</label>
      <select id="prayer-follow-week-sel" class="text-xs border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
        ${N}
      </select>
      <span class="text-[11px] text-gray-400">ติดตามสัปดาห์ที่ ${L} · พบ ${_.length} คน</span>
    </div>
    <div class="overflow-auto rounded-xl border border-gray-100">
      <table class="border-collapse text-xs" style="width:100%">
        <thead><tr style="position:sticky;top:0;z-index:10">
          <th class="${x} text-left bg-gray-100 sticky left-0 z-20 min-w-[150px]">ครูที่ปรึกษาศาสนา</th>
          <th class="${x} text-left bg-gray-100 min-w-[160px]">นักเรียน</th>
          <th class="${x} bg-gray-100" style="min-width:140px">สถานะการติดตาม</th>
        </tr></thead>
        <tbody>${k}</tbody>
      </table>
    </div>`},P=i>0?i-1:0,D=a.filter(w=>{var $;return(($=l[w])==null?void 0:$.length)>0}).length,I=a.reduce((w,$)=>{var L;return w+(((L=l[$])==null?void 0:L.length)??0)},0),R=(w,$,L=72)=>{const k=2*Math.PI*26,T=k*w/100;return`<svg width="${L}" height="${L}" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r="26" fill="none" stroke="#f3f4f6" stroke-width="8"/>
      <circle cx="36" cy="36" r="26" fill="none" stroke="${$}" stroke-width="8"
        stroke-dasharray="${T} ${k}" stroke-dashoffset="${k/4}" stroke-linecap="round"/>
      <text x="36" y="41" text-anchor="middle" font-size="14" font-weight="700" fill="${$}">${w}%</text>
    </svg>`},A=w=>{const $=e.querySelector("#prayer-dashboard");if(!$)return;if(n.length===0){$.innerHTML='<div class="mb-4 bg-blue-50 border border-blue-200 rounded-2xl p-4 text-sm text-blue-700">ℹ️ ยังไม่มีข้อมูลการบันทึกละหมาด</div>';return}if(!w)return;const L=a.filter(j=>{var U,W;const F=l[j].length;return F>0&&(((W=(U=o[j])==null?void 0:U[w])==null?void 0:W.size)??0)<F}),N=a.filter(j=>{var W,ae;const F=l[j].length,U=((ae=(W=o[j])==null?void 0:W[w])==null?void 0:ae.size)??0;return F>0&&U>=F}),M=a.filter(j=>{var U;const F=(U=p[j])==null?void 0:U[w-1];return F!=null&&F.size?[...F].some(W=>!r.filter(X=>X.main_room===j&&X.week_number===w&&X.student_id===W).some(X=>X.status==="followed"||X.status==="avoid")):!1}),_=N.length,k=L.length,T=a.reduce((j,F)=>{var U,W;return j+(((W=(U=o[F])==null?void 0:U[w])==null?void 0:W.size)??0)},0),z=D>0?Math.round(_/D*100):0;$.innerHTML=`
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 text-center">
        <p class="text-2xl font-extrabold text-gray-800">${D}</p>
        <p class="text-[11px] text-gray-400 mt-0.5">ห้องทั้งหมด</p>
      </div>
      <div class="bg-emerald-50 rounded-2xl border border-emerald-200 shadow-sm p-4 text-center">
        <p class="text-2xl font-extrabold text-emerald-600">${_}</p>
        <p class="text-[11px] text-emerald-500 mt-0.5">บันทึกครบแล้ว</p>
      </div>
      <div class="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-4 text-center">
        <p class="text-2xl font-extrabold text-amber-600">${k}</p>
        <p class="text-[11px] text-amber-500 mt-0.5">ยังค้างอยู่</p>
      </div>
      <div class="bg-indigo-50 rounded-2xl border border-indigo-200 shadow-sm p-4 text-center">
        <p class="text-2xl font-extrabold text-indigo-600">${T}</p>
        <p class="text-[11px] text-indigo-400 mt-0.5">นักเรียนที่บันทึกแล้ว / ${I}</p>
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
        ${R(z,z>=100?"#10b981":z>=50?"#f59e0b":"#ef4444")}
        <div>
          <p class="text-sm font-bold text-gray-700">สัปดาห์ที่ ${w}</p>
          <p class="text-xs text-gray-400 mt-0.5">${_} / ${D} ห้อง บันทึกครบ</p>
          ${M.length>0?`<p class="text-xs text-red-500 mt-1">⚠️ ติดตามค้าง ${M.length} ห้อง</p>`:""}
          ${z>=100?'<p class="text-xs text-emerald-600 mt-1 font-semibold">✅ ครบทุกห้องแล้ว!</p>':""}
        </div>
      </div>
      ${k>0?`
      <div class="bg-amber-50 rounded-2xl border border-amber-200 shadow-sm p-4">
        <p class="text-xs font-bold text-amber-800 mb-2">📋 ห้องที่ยังไม่กรอก (${k})</p>
        <div class="space-y-1 max-h-32 overflow-y-auto pr-1">
          ${L.map(j=>{var X,q;const F=l[j].length,U=((q=(X=o[j])==null?void 0:X[w])==null?void 0:q.size)??0,W=Math.round(U/F*100),ae=u[j];return`<div class="flex items-center gap-2 text-[11px]">
              <div class="flex-1 min-w-0">
                <span class="font-medium text-amber-900 truncate block">${j}</span>
                ${ae?`<span class="text-amber-600 truncate block">${ae}</span>`:""}
              </div>
              <span class="flex-shrink-0 font-bold ${W===0?"text-red-500":"text-amber-600"}">${U}/${F}</span>
              <div class="w-10 bg-amber-100 rounded-full h-1.5 flex-shrink-0">
                <div class="h-1.5 rounded-full ${W===0?"bg-red-400":"bg-amber-400"}" style="width:${W}%"></div>
              </div>
            </div>`}).join("")}
        </div>
      </div>`:`<div class="bg-emerald-50 rounded-2xl border border-emerald-200 shadow-sm p-4 flex items-center gap-3">
        <span class="text-3xl">✅</span>
        <div><p class="font-bold text-emerald-700 text-sm">บันทึกครบทุกห้องแล้ว</p>
          <p class="text-xs text-emerald-500 mt-0.5">สัปดาห์ที่ ${w}</p></div>
      </div>`}
    </div>`};e.innerHTML=`
    <div id="prayer-dashboard"></div>
    <div class="flex gap-0 border-b border-gray-200 mb-4">
      <button class="prayer-tab ${b}" data-tab="record">📋 ความคืบหน้าการบันทึก</button>
      <button class="prayer-tab ${C}"   data-tab="follow">⚠️ ความคืบหน้าการติดตาม</button>
    </div>
    <div id="prayer-tab-content"></div>`;const h=e.querySelector("#prayer-tab-content");let g="record";const m=(w,$)=>{g=w,h.innerHTML=w==="record"?v($):O($),w==="record"&&A($??P),e.querySelectorAll(".prayer-tab").forEach(M=>{M.className=M.dataset.tab===w?`prayer-tab ${b}`:`prayer-tab ${C}`});const L=h.querySelector("#prayer-week-sel");L&&L.addEventListener("change",M=>m("record",parseInt(M.target.value)));const N=h.querySelector("#prayer-follow-week-sel");N&&N.addEventListener("change",M=>m("follow",parseInt(M.target.value))),Aa(h,t,()=>m(g,$))};e.querySelectorAll(".prayer-tab").forEach(w=>w.addEventListener("click",()=>m(w.dataset.tab))),m("record",P)}function Js(e,s,t,r,l={}){var x;if(!s){e.innerHTML='<p class="text-center py-10 text-gray-400">ไม่มีข้อมูล</p>';return}const{columns:o,roomStudents:p,scored:n,homerooms:i}=s;if(!o.length){e.innerHTML='<p class="text-center py-10 text-gray-400 text-sm">ยังไม่มีคอลัมน์ทักษะชีวิต</p>';return}const d={},a={};for(const y of i??[])y.main_room&&(d[y.main_room]=((x=y.teachers)==null?void 0:x.full_name)??"",a[y.main_room]=y);const u=Object.keys(p).sort((y,b)=>y.localeCompare(b,void 0,{numeric:!0})),f="border border-gray-100 text-center text-[10px] px-2 py-2";e.innerHTML=`
    <div class="overflow-auto rounded-xl border border-gray-100">
      <table class="border-collapse text-xs" style="width:100%">
        <thead><tr style="position:sticky;top:0;z-index:10">
          <th class="${f} text-left bg-gray-100 sticky left-0 z-20 min-w-[160px]">ครูที่ปรึกษาสามัญ</th>
          <th class="${f} bg-gray-100">นักเรียน</th>
          <th class="${f} bg-emerald-50 text-emerald-700">กรอกแล้ว</th>
          <th class="${f} bg-red-50 text-red-500">ค้าง</th>
          <th class="${f} bg-gray-100" style="min-width:140px">ความคืบหน้า</th>
        </tr></thead>
        <tbody>
          ${u.map(y=>{const b=p[y]??[],C=b.length,c=b.filter(D=>n.has(D.id??D)).length,v=C-c,O=C>0?Math.round(c/C*100):0,P=O>=100?"bg-emerald-500":O>=50?"bg-amber-400":"bg-red-400";return`<tr class="hover:bg-gray-50">
              <td class="border border-gray-100 px-3 py-2 sticky left-0 bg-white min-w-[160px]">
                ${ja(y,d,a,l)}
              </td>
              <td class="border border-gray-100 text-center text-gray-500">${C}</td>
              <td class="border border-gray-100 text-center text-emerald-600 font-medium">${c}</td>
              <td class="border border-gray-100 text-center ${v>0?"text-red-500 font-medium":"text-gray-300"}">${v||"—"}</td>
              <td class="border border-gray-100 px-3 py-2">
                <div class="flex items-center gap-2">
                  <div class="flex-1 bg-gray-100 rounded-full h-2"><div class="${P} h-2 rounded-full" style="width:${O}%"></div></div>
                  <span class="text-[10px] font-bold ${O>=100?"text-emerald-600":O>=50?"text-amber-600":"text-red-500"}">${O}%</span>
                </div>
              </td>
            </tr>`}).join("")}
        </tbody>
      </table>
    </div>
    <p class="text-xs text-gray-400 mt-2">* ภาค ${r}/${t} · ${u.length} ห้อง</p>`,Aa(e,l,()=>Js(e,s,t,r,l))}function Qs(e,s,t,r,l={}){var x;if(!s){e.innerHTML='<p class="text-center py-10 text-gray-400">ไม่มีข้อมูล</p>';return}const{columns:o,roomStudents:p,scored:n,homerooms:i}=s;if(!o.length){e.innerHTML='<p class="text-center py-10 text-gray-400 text-sm">ยังไม่มีคอลัมน์คะแนนอ่านคิดวิเคราะห์</p>';return}const d={},a={};for(const y of i??[])y.main_room&&(d[y.main_room]=((x=y.teachers)==null?void 0:x.full_name)??"",a[y.main_room]=y);const u=Object.keys(p).sort((y,b)=>y.localeCompare(b,void 0,{numeric:!0})),f="border border-gray-100 text-center text-[10px] px-2 py-2";e.innerHTML=`
    <div class="overflow-auto rounded-xl border border-gray-100">
      <table class="border-collapse text-xs" style="width:100%">
        <thead><tr style="position:sticky;top:0;z-index:10">
          <th class="${f} text-left bg-gray-100 sticky left-0 z-20 min-w-[160px]">ครูที่ปรึกษาสามัญ</th>
          <th class="${f} bg-gray-100">นักเรียน</th>
          <th class="${f} bg-indigo-50 text-indigo-700">กรอกแล้ว</th>
          <th class="${f} bg-red-50 text-red-500">ค้าง</th>
          <th class="${f} bg-gray-100" style="min-width:140px">ความคืบหน้า</th>
        </tr></thead>
        <tbody>
          ${u.map(y=>{const b=p[y]??[],C=b.length,c=b.filter(D=>n.has(D.id??D)).length,v=C-c,O=C>0?Math.round(c/C*100):0,P=O>=100?"bg-indigo-500":O>=50?"bg-amber-400":"bg-red-400";return`<tr class="hover:bg-gray-50">
              <td class="border border-gray-100 px-3 py-2 sticky left-0 bg-white min-w-[160px]">
                ${ja(y,d,a,l)}
              </td>
              <td class="border border-gray-100 text-center text-gray-500">${C}</td>
              <td class="border border-gray-100 text-center text-indigo-600 font-medium">${c}</td>
              <td class="border border-gray-100 text-center ${v>0?"text-red-500 font-medium":"text-gray-300"}">${v||"—"}</td>
              <td class="border border-gray-100 px-3 py-2">
                <div class="flex items-center gap-2">
                  <div class="flex-1 bg-gray-100 rounded-full h-2"><div class="${P} h-2 rounded-full" style="width:${O}%"></div></div>
                  <span class="text-[10px] font-bold ${O>=100?"text-indigo-600":O>=50?"text-amber-600":"text-red-500"}">${O}%</span>
                </div>
              </td>
            </tr>`}).join("")}
        </tbody>
      </table>
    </div>
    <p class="text-xs text-gray-400 mt-2">* ภาค ${r}/${t} · ${u.length} ห้อง · ${o.length} หัวข้อ</p>`,Aa(e,l,()=>Qs(e,s,t,r,l))}async function Aa(e,s,t){const{allTeachers:r,year:l,sem:o,category:p}=s??{};if(!(r!=null&&r.length))return;const n={};e.querySelectorAll(".hr-sel-wrap").forEach(i=>{const d=i.closest('[id^="pick-"]');d&&(n[d.id]=La({wrap:i,teachers:r,value:null,placeholder:"ค้นหาชื่อหรือรหัสครู..."}))}),e.querySelectorAll(".hr-assign-btn").forEach(i=>{i.addEventListener("click",()=>{const d=i.dataset.picker,a=document.getElementById(d);a&&a.classList.toggle("hidden")})}),e.querySelectorAll(".hr-save-btn").forEach(i=>{i.addEventListener("click",async()=>{var f;const d=i.dataset.room,a=`pick-${d.replace(/[^a-zA-Z0-9]/g,"_")}`,u=(f=n[a])==null?void 0:f.getValue();if(!u){S("กรุณาเลือกครู","error");return}i.disabled=!0,i.textContent="...";try{await _s({teacher_id:u,main_room:d,category:p,academic_year:l,semester:o}),S(`ระบุครูที่ปรึกษาห้อง ${d} แล้ว ✅`,"success"),t&&t()}catch(x){S("บันทึกไม่สำเร็จ: "+pe(x),"error"),i.disabled=!1,i.textContent="บันทึก"}})})}function $d(e,s){const t={prayer:"ละหมาด",lifeskill:"ทักษะชีวิต",reading:"อ่านคิดวิเคราะห์"}[s]??s,r=document.getElementById("modal-body");if(!r){S("ไม่พบเนื้อหาสำหรับพิมพ์","error");return}const l=r.cloneNode(!0);l.querySelectorAll("button, select, input").forEach(n=>n.remove());const o=l.innerHTML,p=`<!DOCTYPE html><html lang="th"><head>
    <meta charset="UTF-8"/>
    <title>ติดตามความคืบหน้า — ${t}</title>
    <link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet"/>
    <style>
      * { box-sizing: border-box; }
      body { font-family: Sarabun, sans-serif; font-size: 12px; margin: 16px; color: #1f2937; }
      h2 { font-size: 16px; font-weight: 700; margin-bottom: 4px; }
      p { font-size: 12px; color: #6b7280; margin: 2px 0 12px; }
      table { width: 100%; border-collapse: collapse; font-size: 11px; margin: 8px 0; }
      th, td { border: 1px solid #d1d5db; padding: 5px 8px; text-align: center; }
      th { background: #f3f4f6; font-weight: 600; }
      td:first-child { text-align: left; }
      .bg-emerald-50,.bg-emerald-100 { background: #d1fae5 !important; }
      .bg-amber-50,.bg-amber-100 { background: #fef3c7 !important; }
      .bg-red-50,.bg-red-100 { background: #fee2e2 !important; }
      .bg-indigo-50 { background: #e0e7ff !important; }
      .bg-gray-50,.bg-gray-100 { background: #f9fafb !important; }
      .hidden { display: none !important; }
      @media print { @page { margin: 10mm; } body { margin: 0; } }
    </style>
  </head><body>
    <h2>ติดตามความคืบหน้า — ${t}</h2>
    <p>โรงเรียน: ${e.samaiSchoolName??e.schoolName??""} &nbsp;·&nbsp; ภาค ${e.semester??"—"}/${e.academicYear??"—"} &nbsp;·&nbsp; พิมพ์: ${new Date().toLocaleDateString("th-TH")}</p>
    ${o}
  </body></html>`;Ss(p,{autoprint:!0})}function kd(e,s,t){var d;const r={};for(const a of(s==null?void 0:s.homerooms)??[])a.main_room&&(r[a.main_room]=((d=a.teachers)==null?void 0:d.full_name)??"—");if(e==="prayer"){const{roomStudents:a,weekRoomRec:u,W:f}=s??{};if(!a)return'<p style="color:#6b7280;font-style:italic">ไม่มีข้อมูล</p>';const y=Object.keys(a).sort((C,c)=>C.localeCompare(c,void 0,{numeric:!0})).filter(C=>{var v,O;const c=a[C].length;return c?(((O=(v=u[C])==null?void 0:v[f-1])==null?void 0:O.size)??0)<c:!1});return y.length?`<table>
      <thead><tr><th>ที่</th><th>ครูที่ปรึกษา</th><th>ห้อง</th><th>นักเรียน</th><th>บันทึกแล้ว</th><th>ค้าง</th></tr></thead>
      <tbody>${y.map((C,c)=>{var P,D;const v=a[C].length,O=((D=(P=u[C])==null?void 0:P[f-1])==null?void 0:D.size)??0;return`<tr>
        <td>${c+1}</td>
        <td>${r[C]??"—"}</td>
        <td>${C}</td>
        <td>${v}</td>
        <td>${O}</td>
        <td style="color:#dc2626">${v-O}</td>
      </tr>`}).join("")}</tbody>
    </table>
    <p style="font-size:11px;color:#6b7280">* ข้อมูลสัปดาห์ที่ ${(f??0)-1} ณ วันที่ ${new Date().toLocaleDateString("th-TH")}</p>`:'<p style="color:#047857">✅ ทุกห้องบันทึกข้อมูลครบถ้วนแล้ว</p>'}const{roomStudents:l,scored:o}=s??{};if(!l)return'<p style="color:#6b7280;font-style:italic">ไม่มีข้อมูล</p>';const n=Object.keys(l).sort((a,u)=>a.localeCompare(u,void 0,{numeric:!0})).filter(a=>{const u=l[a]??[];return u.length>0&&!u.every(f=>o.has(f.id??f))});return n.length?`<table>
    <thead><tr><th>ที่</th><th>ครูที่ปรึกษา</th><th>ห้อง</th><th>นักเรียน</th><th>กรอกแล้ว</th><th>ค้าง</th></tr></thead>
    <tbody>${n.map((a,u)=>{const f=l[a]??[],x=f.filter(y=>o.has(y.id??y)).length;return`<tr>
      <td>${u+1}</td>
      <td>${r[a]??"—"}</td>
      <td>${a}</td>
      <td>${f.length}</td>
      <td>${x}</td>
      <td style="color:#dc2626">${f.length-x}</td>
    </tr>`}).join("")}</tbody>
  </table>
  <p style="font-size:11px;color:#6b7280">* ภาคเรียนที่ ${t.semester??"—"}/${t.academicYear??"—"} ณ วันที่ ${new Date().toLocaleDateString("th-TH")}</p>`:'<p style="color:#047857">✅ ทุกห้องกรอกคะแนนครบถ้วนแล้ว</p>'}function Ed(e,s,t){const r={prayer:"ละหมาด",lifeskill:"ทักษะชีวิต",reading:"อ่านคิดวิเคราะห์"}[s]??s,l=new Date,o=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"],p=`${l.getDate()} ${o[l.getMonth()]} ${l.getFullYear()+543}`,n=e.samaiSchoolName??e.schoolName??"โรงเรียน",i=kd(s,t,e),d=`<!DOCTYPE html><html lang="th"><head>
    <meta charset="UTF-8"/>
    <title>บันทึกข้อความ — ${r}</title>
    <style>
      * { box-sizing: border-box; }
      body { font-family: 'TH Sarabun New', Sarabun, sans-serif; font-size: 16pt; margin: 25.4mm 25.4mm 25.4mm 30mm; color: #000; line-height: 1.8; }
      .doc-title { text-align: center; font-size: 18pt; font-weight: bold; margin-bottom: 6px; border-bottom: 2px solid #000; padding-bottom: 6px; }
      .doc-school { text-align: center; font-size: 14pt; margin-bottom: 20px; }
      .fields { margin-bottom: 16px; }
      .field { display: flex; margin-bottom: 6px; }
      .field-label { min-width: 90px; font-weight: bold; }
      .field-val { flex: 1; border-bottom: 1px dotted #999; padding-bottom: 2px; }
      p.indent { text-indent: 2.5em; margin: 8px 0; }
      table { width: 100%; border-collapse: collapse; font-size: 13pt; margin: 12px 0; }
      th, td { border: 1px solid #333; padding: 5px 10px; text-align: center; }
      th { background: #e5e5e5; font-weight: bold; }
      td:nth-child(2) { text-align: left; }
      td:nth-child(3) { text-align: left; }
      .sign-block { margin-top: 48px; text-align: center; float: right; width: 280px; }
      .sign-line { border-bottom: 1px solid #000; width: 240px; margin: 0 auto 4px; height: 28px; }
      @media print { @page { size: A4; margin: 20mm 20mm 20mm 25mm; } body { margin: 0; } }
    </style>
  </head><body>
    <div class="doc-title">บันทึกข้อความ</div>
    <div class="doc-school">${n}</div>
    <div class="fields">
      <div class="field"><span class="field-label">ที่&nbsp;&nbsp;</span><span class="field-val">&nbsp;</span></div>
      <div class="field"><span class="field-label">วันที่&nbsp;&nbsp;</span><span class="field-val">${p}</span></div>
      <div class="field"><span class="field-label">เรื่อง&nbsp;&nbsp;</span><span class="field-val">รายงานความคืบหน้าการบันทึกข้อมูล${r} ภาคเรียนที่ ${e.semester??"—"} ปีการศึกษา ${e.academicYear??"—"}</span></div>
      <div class="field"><span class="field-label">เรียน&nbsp;&nbsp;</span><span class="field-val">ผู้อำนวยการโรงเรียน${n}</span></div>
    </div>
    <hr style="border:none;border-top:1px solid #ccc;margin:12px 0"/>
    <p class="indent">ตามที่โรงเรียน${n} ได้ใช้ระบบ ปพ.5 ออนไลน์ ในการบันทึกข้อมูล${r}ของนักเรียน
ภาคเรียนที่ ${e.semester??"—"} ปีการศึกษา ${e.academicYear??"—"} นั้น</p>
    <p class="indent">บัดนี้ ฝ่ายวิชาการได้ตรวจสอบสถานะการดำเนินงาน ณ วันที่ ${p}
พบว่ายังมีครูที่ปรึกษาบางห้องที่ยังไม่ได้ดำเนินการกรอกข้อมูล ดังรายละเอียดต่อไปนี้</p>
    ${i}
    <p class="indent">จึงเรียนมาเพื่อโปรดทราบ และขอให้ผู้เกี่ยวข้องเร่งดำเนินการกรอกข้อมูลให้แล้วเสร็จ
ภายในระยะเวลาที่กำหนด หากมีข้อสงสัยประการใดโปรดติดต่อฝ่ายวิชาการโดยตรง</p>
    <div class="sign-block">
      <p style="margin:0 0 4px">ลงชื่อ</p>
      <div class="sign-line"></div>
      <p style="margin:0">(....................................)</p>
      <p style="margin:4px 0 0">ตำแหน่ง .....................................</p>
      <p style="margin:4px 0 0">${p}</p>
    </div>
    <div style="clear:both"></div>
  </body></html>`,a=new Blob(["\uFEFF"+d],{type:"application/msword;charset=utf-8"}),u=URL.createObjectURL(a),f=document.createElement("a");f.href=u,f.download=`บันทึกข้อความ_${r}_${e.academicYear??new Date().getFullYear()+543}.doc`,f.click(),setTimeout(()=>URL.revokeObjectURL(u),2e3)}function Sd(e){var n,i,d;(n=document.getElementById("wen-teacher-sync-modal"))==null||n.remove();const s=Array.isArray(e.items)?e.items:[],t=Array.isArray(e.conflicts)?e.conflicts:[],r=s.filter(a=>a.action==="add").length,l=s.filter(a=>a.action==="rename").length,o=document.createElement("div");o.id="wen-teacher-sync-modal",o.className="fixed inset-0 z-[100000] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6",o.innerHTML=`
    <section class="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl">
      <header class="flex items-start justify-between gap-4 border-b border-gray-100 px-5 py-4">
        <div><h2 class="font-bold text-gray-800">ตรวจรายชื่อก่อนอัปเดตระบบเวร</h2>
          <p class="mt-1 text-xs text-gray-500">เพิ่มใหม่ ${r} ราย · เปลี่ยนชื่อ ${l} ราย · ตรงกันแล้ว ${Number(e.unchanged||0)} ราย · ข้าม/ตรวจสอบ ${t.length} ราย</p>
        </div>
        <button type="button" data-close class="text-2xl leading-none text-gray-400 hover:text-gray-700" aria-label="ปิด">×</button>
      </header>
      <div class="border-b border-amber-100 bg-amber-50 px-5 py-3 text-xs text-amber-900">
        รายการที่เลือกจะเพิ่มบัญชีใหม่หรือแก้เฉพาะชื่อครูตามรหัสเดิม ระบบจะเก็บรหัสผ่าน บทบาท และข้อมูลเวร/รายงานเดิมไว้
      </div>
      <div class="flex items-center justify-between px-5 py-3 text-xs">
        <span class="font-semibold text-gray-600">รายการที่เปลี่ยนแปลง</span>
        <button type="button" data-select-all class="font-semibold text-indigo-600 hover:text-indigo-800">เลือกทั้งหมด</button>
      </div>
      <div class="min-h-0 flex-1 overflow-y-auto px-5 pb-4">
        ${s.length?`<div class="divide-y divide-gray-100 rounded-xl border border-gray-100">
          ${s.map(a=>`<label class="flex cursor-pointer items-start gap-3 p-3 hover:bg-gray-50">
            <input type="checkbox" data-sync-code="${Y(a.code)}" class="mt-1 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
            <span class="min-w-0 flex-1"><span class="font-mono text-xs text-indigo-600">${Y(a.code)}</span>
              <span class="ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold ${a.action==="add"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}">${a.action==="add"?"เพิ่มใหม่":"เปลี่ยนชื่อ"}</span>
              <span class="mt-1 block text-sm font-semibold text-gray-800">${Y(a.source_name)}</span>
              ${a.action==="rename"?`<span class="mt-0.5 block text-xs text-gray-500">ชื่อเดิม: ${Y(a.wen_name||"—")}</span>`:""}
            </span>
          </label>`).join("")}
        </div>`:'<p class="rounded-xl bg-gray-50 px-4 py-8 text-center text-sm text-gray-500">ไม่มีรายการที่ต้องเพิ่มหรือแก้ชื่อ</p>'}
        ${t.length?`<details class="mt-4 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
          <summary class="cursor-pointer text-xs font-semibold text-amber-900">รายการที่ระบบข้าม (${t.length})</summary>
          <div class="mt-3 max-h-40 space-y-2 overflow-y-auto text-xs text-amber-900">
            ${t.map(a=>`<p><span class="font-mono">${Y(a.code)}</span> · ${Y(a.name)} — ${Y(a.reason)}</p>`).join("")}
          </div>
        </details>`:""}
      </div>
      <footer class="flex flex-wrap justify-end gap-2 border-t border-gray-100 px-5 py-4">
        <button type="button" data-close class="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        <button type="button" data-apply disabled class="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40">อัปเดต 0 รายการที่เลือก</button>
      </footer>
    </section>`,document.body.appendChild(o);const p=()=>{const a=o.querySelectorAll("[data-sync-code]:checked").length,u=o.querySelector("[data-apply]");u.textContent=`อัปเดต ${a} รายการที่เลือก`,u.disabled=a===0};o.querySelectorAll("[data-close]").forEach(a=>a.addEventListener("click",()=>o.remove())),o.addEventListener("click",a=>{a.target===o&&o.remove()}),o.querySelectorAll("[data-sync-code]").forEach(a=>a.addEventListener("change",p)),p(),(i=o.querySelector("[data-select-all]"))==null||i.addEventListener("click",()=>{const a=[...o.querySelectorAll("[data-sync-code]")],u=a.some(f=>!f.checked);a.forEach(f=>{f.checked=u}),o.querySelector("[data-select-all]").textContent=u?"ยกเลิกทั้งหมด":"เลือกทั้งหมด",p()}),(d=o.querySelector("[data-apply]"))==null||d.addEventListener("click",async a=>{var x,y;const u=a.currentTarget,f=[...o.querySelectorAll("[data-sync-code]:checked")].map(b=>b.dataset.syncCode);if(f.length){u.disabled=!0,u.textContent="กำลังอัปเดต…";try{const b=await Zs({action:"apply",codes:f});o.remove();const C=`เพิ่ม ${b.added||0} · เปลี่ยนชื่อ ${b.renamed||0}`;b.failed?S(`อัปเดตบางส่วน: ${C} · ล้มเหลว ${b.failed} ราย (${((y=(x=b.failures)==null?void 0:x[0])==null?void 0:y.code)||""})`,"warning"):S(`อัปเดตรายชื่อระบบเวรเรียบร้อย ${C}`,"success")}catch(b){console.error("Wen teacher sync failed:",b),S((b==null?void 0:b.message)||"อัปเดตรายชื่อระบบเวรไม่สำเร็จ","error"),u.disabled=!1,p()}}})}async function Ld(e){if(e.dataset.busy==="true")return;e.dataset.busy="true",e.disabled=!0;const s=e.textContent;e.textContent="กำลังตรวจรายชื่อ…";try{const t=await Zs({action:"preview"});Sd(t)}catch(t){console.error("Wen teacher preview failed:",t),S((t==null?void 0:t.message)||"ตรวจรายชื่อระบบเวรไม่สำเร็จ","error")}finally{e.dataset.busy="false",e.disabled=!1,e.textContent=s}}async function Zs(e){const{data:s,error:t}=await be.functions.invoke("sync-wen-teachers",{body:e});if(t){const r=t.context instanceof Response?t.context:null,l=await(r==null?void 0:r.clone().json().catch(()=>null));throw new Error((l==null?void 0:l.error)||t.message||"เรียกบริการซิงก์ไม่สำเร็จ")}if(s!=null&&s.error)throw new Error(s.error);return s}async function Xs(){var e,s;Se("teachers"),document.getElementById("page-title").textContent="จัดการครู / บุคลากร",_e(`<div class="flex justify-center py-16 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);try{const t=await ze(),r=Fe(t.map(n=>n.dept)),l=Fe(t.map(n=>n.skill_group));_e(`<div class="max-w-6xl mx-auto animate-fade">
      <div class="flex items-center justify-between mb-4">
        <div>
          <p class="text-xs text-gray-400 mt-0.5">จัดการบัญชีและแผนกของครูในระบบ</p>
        </div>
        <div class="flex flex-wrap items-center justify-end gap-2">
          <button id="teacher-sync-wen"
            class="text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-4 py-2.5 rounded-xl transition">
            🔄 อัปเดตระบบเวร
          </button>
          <button id="teacher-export-csv"
            class="text-xs font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-4 py-2.5 rounded-xl transition">
            ⬇️ ดาวน์โหลด CSV
          </button>
          <button onclick="openTeacherModal()"
            class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl flex items-center gap-2">
            <span>＋</span> เพิ่มครูใหม่
          </button>
        </div>
      </div>

      <!-- Filter Bar -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
        <div class="flex flex-wrap gap-2">
          <input id="tf-q" type="text" placeholder="🔍 ค้นหาชื่อ รหัส..." class="${Ze} flex-1 min-w-40" />
          <select id="tf-dept" class="${Be}">
            <option value="">ทุกกลุ่มสาระ</option>
            ${r.map(n=>`<option value="${n}">${n}</option>`).join("")}
          </select>
          <select id="tf-skill" class="${Be}">
            <option value="">ทุกกลุ่มทักษะ</option>
            ${l.map(n=>`<option value="${n}">${n}</option>`).join("")}
          </select>
          <select id="tf-subg" class="${Be}">
            <option value="">ทุกกลุ่มวิชา</option>
            <option value="ACDM">สามัญมัธยม (ACDM)</option>
            <option value="AGM">ศาสนามัธยม (AGM)</option>
            <option value="ACDMVOC">สามัญปวช (ACDMVOC)</option>
            <option value="AGMVOC">ศาสนาปวช (AGMVOC)</option>
          </select>
          <select id="tf-type" class="${Be}">
            <option value="">ทุกประเภท</option>
            <option value="ครู">ครู</option>
            <option value="บุคลากร">บุคลากร</option>
          </select>
        </div>
        <p class="text-xs text-gray-400 mt-2">
          พบ <span id="tf-count" class="font-semibold text-indigo-600">${t.length}</span> / ${t.length} รายการ
        </p>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div id="teacher-table-wrap"></div>
      </div>
    </div>`),Ct(t);let o=t;window._impersonateTeacher=async n=>{const i=t.find(d=>d.id===n);if(!i){S("ไม่พบข้อมูลครู","error");return}try{const{startImpersonation:d}=await he(async()=>{const{startImpersonation:a}=await import("./api-BBfYwJPH.js").then(u=>u.e_);return{startImpersonation:a}},__vite__mapDeps([0,1,2,3]));await d(be,i),window.location.href="teacher.html"}catch(d){console.error("Cannot start impersonation:",d);const a=/function|schema cache|start_admin_impersonation|edge/i.test((d==null?void 0:d.message)||"");S(a?"ระบบสวมบทบาทฝั่งเซิร์ฟเวอร์ยังไม่พร้อม กรุณารัน SQL และ deploy ฟังก์ชัน admin-impersonate":(d==null?void 0:d.message)||"ไม่สามารถเริ่มโหมดสวมบทบาทได้","error")}};const p=()=>{const n=document.getElementById("tf-q").value.toLowerCase(),i=document.getElementById("tf-dept").value,d=document.getElementById("tf-skill").value,a=document.getElementById("tf-subg").value,u=document.getElementById("tf-type").value,f=t.filter(x=>(!n||[x.full_name,x.teacher_code,x.dept,x.skill_group].some(y=>(y??"").toLowerCase().includes(n)))&&(!i||x.dept===i)&&(!d||x.skill_group===d)&&(!a||x.subject_group===a)&&(!u||x.staff_type===u));document.getElementById("tf-count").textContent=f.length,o=f,Ct(f)};["tf-q","tf-dept","tf-skill","tf-subg","tf-type"].forEach(n=>{var i,d;(i=document.getElementById(n))==null||i.addEventListener("input",p),(d=document.getElementById(n))==null||d.addEventListener("change",p)}),(e=document.getElementById("teacher-export-csv"))==null||e.addEventListener("click",()=>{const n=y=>["ACDMVOC","AGMVOC"].includes(y.subject_group)?"ปวช":y.category==="ศาสนา"?"ศาสนา":y.category==="สามัญ"||y.subject_group?"สามัญ":"-",i=["ลำดับ","รหัสครู","ชื่อสกุล","กลุ่มครู","เบอร์ติดต่อ"],d=o.map((y,b)=>[b+1,y.teacher_code??"",y.full_name??"",n(y),y.phone??""]),a="\uFEFF"+[i,...d].map(y=>y.map(b=>`"${String(b).replace(/"/g,'""')}"`).join(",")).join(`
`),u=new Blob([a],{type:"text/csv;charset=utf-8"}),f=URL.createObjectURL(u),x=document.createElement("a");x.href=f,x.download="รายชื่อครู-บุคลากร.csv",document.body.appendChild(x),x.click(),x.remove(),URL.revokeObjectURL(f),S("ดาวน์โหลด CSV แล้ว ✅","success")}),(s=document.getElementById("teacher-sync-wen"))==null||s.addEventListener("click",n=>{Ld(n.currentTarget)})}catch{S("โหลดข้อมูลครูไม่สำเร็จ","error")}}function Ct(e){const s=document.getElementById("teacher-table-wrap");if(!s)return;if(e.length===0){s.innerHTML=`<div class="text-center py-16 text-gray-400">
      <p class="text-4xl mb-3">👩‍🏫</p>
      <p class="font-medium">ยังไม่มีครูในระบบ</p>
      <p class="text-xs mt-1">กดปุ่ม "เพิ่มครูใหม่" เพื่อเริ่มต้น</p>
    </div>`;return}const t=r=>r?`<span class="px-2 py-0.5 rounded-full text-xs font-medium ${{สามัญ:"bg-blue-50 text-blue-700",ศาสนา:"bg-amber-50 text-amber-700"}[r]??""}">${r}</span>`:"—";s.innerHTML=`
    <div class="overflow-x-auto"><table class="w-full text-sm">
      <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
        <tr>
          <th class="px-4 py-3 text-left">ชื่อ - นามสกุล</th>
          <th class="px-4 py-3 text-left hidden sm:table-cell">รหัส</th>
          <th class="px-4 py-3 text-center hidden md:table-cell">กลุ่มสาระ</th>
          <th class="px-4 py-3 text-center hidden md:table-cell">กลุ่มวิชา</th>
          <th class="px-4 py-3 text-center hidden lg:table-cell">ประเภท</th>
          <th class="px-4 py-3 text-right">จัดการ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        ${e.map(r=>{r.teachers_quota;const l=(r.full_name??"?").charAt(0).toUpperCase();return`
          <tr class="hover:bg-gray-50 transition">
            <td class="px-5 py-4">
              <div class="flex items-center gap-3">
                ${r.image_url?`<img src="${r.image_url}" alt="" class="w-9 h-9 rounded-full object-cover flex-shrink-0" />`:`<div class="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-400 to-purple-400 text-white
                                flex items-center justify-center font-bold text-sm flex-shrink-0">${l}</div>`}
                <div>
                  <p class="font-semibold text-gray-800">${r.full_name??"—"}</p>
                  <p class="text-xs text-gray-400">${r.phone??""}</p>
                </div>
              </div>
            </td>
            <td class="px-4 py-3 font-mono text-indigo-600 text-xs hidden sm:table-cell">${r.teacher_code??"—"}</td>
            <td class="px-4 py-3 text-center hidden md:table-cell">
              ${r.dept?`<span class="px-2 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-700">${r.dept}</span>`:'<span class="text-gray-300 text-xs">—</span>'}
            </td>
            <td class="px-4 py-3 text-center hidden md:table-cell">
              ${r.subject_group?`<span class="px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-700 font-mono">${r.subject_group}</span>`:'<span class="text-gray-300 text-xs">—</span>'}
            </td>
            <td class="px-4 py-3 text-center hidden lg:table-cell">
              ${t(r.category)}
            </td>
            <td class="px-4 py-3 text-right whitespace-nowrap">
              <button onclick="window._adminViewSchedule(${r.id},'${Xe(r.full_name)}')"
                class="text-xs text-violet-600 hover:text-violet-800 font-medium mr-3">🗓️ ตาราง</button>
              <button onclick="window._impersonateTeacher(${r.id})"
                class="text-xs text-orange-500 hover:text-orange-700 font-medium mr-3">🎭 สวมบทบาท</button>
              <button onclick="openTeacherModal(${r.id})"
                class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3">แก้ไข</button>
              <button onclick="handleDeleteTeacher(${r.id}, '${r.full_name}')"
                class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
            </td>
          </tr>`}).join("")}
      </tbody>
    </table></div>`}async function Vt(){Se("registered-teachers"),document.getElementById("page-title").textContent="บัญชีผู้ใช้ครู",_e(`<div class="flex justify-center py-16 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);try{const e=await je().catch(()=>({})),s=parseInt(e.academicYear??new Date().getFullYear()+543),t=parseInt(e.semester??1),[r,l,o,p]=await Promise.all([ze(),ir(s,t).catch(()=>[]),st().catch(()=>[]),Kt().catch(()=>[])]),n=new Set(l),i=Date.parse(String(e.semester_start??"")),d=L=>{if(!Number.isFinite(i))return!0;const N=Date.parse(String(L.reviewed_at??L.created_at??""));return Number.isFinite(N)&&N>=i},a=o.filter(L=>L.status==="approved"&&d(L)),u=new Map;p.forEach(L=>{var M;if(L.academic_year!=null&&(+L.academic_year!==s||+L.semester!==t))return;const N=(M=L.master_subjects)==null?void 0:M.teacher_id;N&&u.set(N,(u.get(N)??0)+1)});const f=L=>{const N=L.teachers_quota,M=u.get(L.id)??(N==null?void 0:N.total_classes_created)??0,_=a.filter(F=>{var U;return((U=F.teachers)==null?void 0:U.id)===L.id}),k=_.filter(F=>F.package_type==="per_subject").reduce((F,U)=>F+(parseInt(U.room_count??1)||1),0),T=_.some(F=>F.package_type==="semester")||(N==null?void 0:N.package_type)==="semester",z=(N==null?void 0:N.is_paid)&&!(N!=null&&N.package_type)&&!T&&!k,j=parseInt(e.freeClassQuota??2);return T||z?{label:T?"เหมาทั้งเทอม":"แพ็กเกจเดิม",detail:`ใช้แล้ว ${M} ห้อง`,cls:"bg-emerald-50 text-emerald-700 border-emerald-100"}:k>0?{label:`รายห้อง ${k} ห้อง`,detail:`ใช้แล้ว ${M}/${j+k} ห้อง`,cls:"bg-indigo-50 text-indigo-700 border-indigo-100"}:{label:"ยังไม่เลือก",detail:`ใช้โควตาฟรี ${M}/${j} ห้อง`,cls:M>=j?"bg-amber-50 text-amber-700 border-amber-100":"bg-gray-50 text-gray-600 border-gray-100"}},x=r.filter(L=>L.profile_id),y=r.filter(L=>!L.profile_id),b=x.filter(L=>n.has(L.id)),C=x.filter(L=>!n.has(L.id)),c=(L,N,M,_)=>`<button type="button" data-rt-tab="${L}"
        class="rt-stat-card bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 text-left
               hover:border-emerald-200 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-200 transition">
        <div class="w-12 h-12 rounded-xl ${_} flex items-center justify-center text-xl font-bold">${M}</div>
        <p class="text-sm text-gray-500">${N}</p>
      </button>`,v=[...new Set(r.map(L=>L.dept).filter(Boolean))].sort(),O={};for(const L of r){const N=(L.full_name??"").toLowerCase().replace(/\s+/g,"");N&&(O[N]||(O[N]=[]),O[N].push(L))}const P=Object.values(O).filter(L=>L.length>1).map(L=>L.slice().sort((N,M)=>(N.registered_at??"")<(M.registered_at??"")?-1:1));_e(`<div class="max-w-6xl mx-auto animate-fade space-y-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">ติดตามสถานะการลงทะเบียนของครูและบุคลากร</p>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-4 gap-3">
        ${c("all","ทั้งหมด",r.length,"bg-indigo-100 text-indigo-700")}
        ${c("registered","มีบัญชีแล้ว",x.length,"bg-emerald-100 text-emerald-700")}
        ${c("unregistered","ยังไม่ลงทะเบียน",y.length,"bg-amber-100 text-amber-700")}
        ${c("duplicates","บัญชีซ้ำ",P.length,P.length>0?"bg-red-100 text-red-700":"bg-gray-100 text-gray-400")}
      </div>

      <div id="rt-schedule-stats" class="hidden grid grid-cols-2 gap-3">
        ${c("scheduled","สร้างตารางสอนแล้ว",b.length,"bg-green-100 text-green-700")}
        ${c("unscheduled","ยังไม่สร้างตารางสอน",C.length,"bg-gray-100 text-gray-600")}
      </div>

      <!-- Search + filter bar -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div class="flex flex-wrap gap-2">
          <input id="rt-q" type="text" placeholder="🔍 ค้นหาชื่อ รหัสครู..."
            class="${Ze} flex-1 min-w-40" />
          <select id="rt-cat" class="${Be}">
            <option value="">ทุกประเภท</option>
            <option value="สามัญ">ครูสามัญ</option>
            <option value="ศาสนา">ครูศาสนา</option>
          </select>
          <select id="rt-dept" class="${Be}">
            <option value="">ทุกกลุ่มสาระ</option>
            ${v.map(L=>`<option value="${L}">${L}</option>`).join("")}
          </select>
        </div>
        <p class="text-xs text-gray-400 mt-2">
          พบ <span id="rt-count" class="font-semibold text-indigo-600">${r.length}</span>
          / ${r.length} รายการ
        </p>
      </div>

      <!-- Table (hidden when showing duplicates) -->
      <div id="rt-main-section">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div id="reg-teacher-table"></div>
        </div>
      </div>

      <!-- Duplicate accounts section -->
      <div id="rt-duplicates-section" class="hidden space-y-4">
        <div class="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 text-sm text-red-700">
          ⚠️ พบชื่อครูที่ซ้ำกันในระบบ กรุณาตรวจสอบและเลือก <strong>บัญชีที่ต้องการเก็บไว้</strong>
          ระบบจะย้ายข้อมูลทั้งหมด (คอร์ส, ตารางสอน, ห้องเรียน) ไปยังบัญชีนั้น แล้วลบอีกบัญชีออก
        </div>
        <div id="rt-dup-list" class="space-y-4"></div>
      </div>
    </div>`);let D=r,I="all",R=null;const A=()=>{document.querySelectorAll("[data-rt-tab]").forEach(L=>{var M;const N=L.dataset.rtTab===I||L.dataset.rtTab===R;L.classList.toggle("border-emerald-400",N),L.classList.toggle("bg-emerald-50",N),L.classList.toggle("shadow-lg",N),L.classList.toggle("shadow-emerald-100",N),L.classList.toggle("ring-2",N),L.classList.toggle("ring-emerald-200",N),L.classList.toggle("border-gray-100",!N),(M=L.querySelector("p"))==null||M.classList.toggle("text-emerald-700",N)})},h=L=>u.get(L.id)??0,g=L=>n.has(L.id)?"✓":"—",m=()=>{const L=document.getElementById("rt-dup-list");if(L){if(!P.length){L.innerHTML=`<div class="text-center py-12 text-gray-400">
          <p class="text-3xl mb-2">✅</p><p>ไม่พบบัญชีซ้ำ</p></div>`;return}L.innerHTML=P.map((N,M)=>{const _=N.map((T,z)=>`
          <label class="flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition
            ${z===0?"border-emerald-300 bg-emerald-50":"border-gray-200 hover:border-emerald-200"}
            has-[:checked]:border-emerald-400 has-[:checked]:bg-emerald-50">
            <input type="radio" name="dup-keep-${M}" value="${T.id}"
              class="mt-1 accent-emerald-600" ${z===0?"checked":""} />
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                ${T.image_url?`<img src="${T.image_url}" class="w-7 h-7 rounded-full object-cover" />`:""}
                <span class="font-semibold text-gray-800">${Ve(T.full_name??"—")}</span>
                <span class="text-xs font-mono text-indigo-500">${T.teacher_code??"—"}</span>
                ${T.profile_id?'<span class="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">มีบัญชี ✓</span>':'<span class="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">ยังไม่ลง</span>'}
              </div>
              <div class="text-xs text-gray-500 mt-1 flex gap-4 flex-wrap">
                <span>📚 คอร์ส ${h(T)}</span>
                <span>🗓️ ตาราง ${g(T)}</span>
                ${T.login_email?`<span>✉️ ${Ve(T.login_email)}</span>`:""}
                ${T.registered_at?`<span>📅 ${new Date(T.registered_at).toLocaleDateString("th-TH")}</span>`:""}
                <span class="text-gray-300">ID: ${T.id}</span>
              </div>
            </div>
          </label>`).join(""),k=N.map(T=>T.id).join(",");return`
          <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5" data-dup-group="${M}">
            <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
              กลุ่มที่ ${M+1} — ${Ve(N[0].full_name??"")}
              <span class="ml-2 text-red-500">(${N.length} บัญชี)</span>
            </p>
            <p class="text-xs text-gray-400 mb-3">เลือก ✅ <strong>บัญชีที่ต้องการเก็บ</strong> (ข้อมูลทั้งหมดจะรวมเข้าบัญชีนี้)</p>
            <div class="space-y-2">${_}</div>
            <button
              class="mt-4 w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition"
              onclick="window._mergeDupGroup(${M},'${k}')">
              🔀 รวมบัญชีและลบบัญชีซ้ำ
            </button>
          </div>`}).join("")}};window._mergeDupGroup=async(L,N)=>{var j;const M=N.split(",").map(Number),_=Number((j=document.querySelector(`input[name="dup-keep-${L}"]:checked`))==null?void 0:j.value);if(!_){S("เลือกบัญชีที่ต้องการเก็บก่อน","warning");return}const k=M.filter(F=>F!==_);if(!k.length){S("ไม่มีบัญชีซ้ำที่จะลบ","info");return}const T=r.find(F=>F.id===_);if(!confirm(`ยืนยันรวมบัญชี?

เก็บ: ${T==null?void 0:T.full_name} (ID ${_})
ลบ: ID ${k.join(", ")}

ข้อมูลคอร์ส/ตารางสอนจากบัญชีที่ถูกลบจะย้ายมารวมที่บัญชีที่เก็บ`))return;const z=document.querySelector(`[data-dup-group="${L}"] button`);z&&(z.disabled=!0,z.textContent="⏳ กำลังรวม...");try{for(const F of k)await cr(_,F);S(`รวมบัญชีสำเร็จ — เหลือ ID ${_}`,"success"),Vt()}catch(F){S("เกิดข้อผิดพลาด: "+pe(F),"error"),z&&(z.disabled=!1,z.textContent="🔀 รวมบัญชีและลบบัญชีซ้ำ")}};const E=L=>{var M,_,k,T;const N=L==="duplicates";if((M=document.getElementById("rt-main-section"))==null||M.classList.toggle("hidden",N),(_=document.getElementById("rt-duplicates-section"))==null||_.classList.toggle("hidden",!N),(k=document.getElementById("rt-schedule-stats"))==null||k.classList.toggle("hidden",!0),N){I="duplicates",R=null,A(),m();return}L==="scheduled"||L==="unscheduled"?(I="registered",R=L):(I=L,R=null),D=I==="registered"?x:I==="unregistered"?y:r,(T=document.getElementById("rt-schedule-stats"))==null||T.classList.toggle("hidden",I!=="registered"),A(),$()},w=L=>{const N=document.getElementById("reg-teacher-table");if(N){if(!L.length){N.innerHTML=`<div class="text-center py-12 text-gray-400">
          <p class="text-3xl mb-2">👤</p><p>ไม่พบข้อมูล</p></div>`;return}N.innerHTML=`
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
              <tr>
                <th class="px-5 py-3 text-left">ครู / บุคลากร</th>
                <th class="px-4 py-3 text-left hidden sm:table-cell">รหัส</th>
                <th class="px-4 py-3 text-center hidden md:table-cell">ประเภท</th>
                <th class="px-4 py-3 text-left hidden lg:table-cell">แพ็กเกจ / โควตา</th>
                <th class="px-4 py-3 text-center">สถานะบัญชี</th>
                <th class="px-4 py-3 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              ${L.map(M=>{const _=(M.full_name??"?").charAt(0).toUpperCase(),k=!!M.profile_id,T=n.has(M.id),z=f(M);return`
                <tr class="hover:bg-gray-50 transition">
                  <td class="px-5 py-4">
                    <div class="flex items-center gap-3">
                      ${M.image_url?`<img src="${M.image_url}" class="w-9 h-9 rounded-full object-cover flex-shrink-0" />`:`<div class="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm
                                      ${k?"bg-gradient-to-tr from-indigo-400 to-purple-400 text-white":"bg-gray-200 text-gray-500"}">${_}</div>`}
                      <div>
                        <p class="font-semibold text-gray-800">${M.full_name??"—"}</p>
                        <p class="text-xs text-gray-400">${M.dept??""}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-4 py-3 font-mono text-indigo-600 text-xs hidden sm:table-cell">
                    ${M.teacher_code??"—"}
                  </td>
                  <td class="px-4 py-3 text-center hidden md:table-cell">
                    ${M.category?`<span class="px-2 py-0.5 rounded-full text-xs font-medium
                            ${M.category==="สามัญ"?"bg-blue-50 text-blue-700":"bg-amber-50 text-amber-700"}">
                          ${M.category}</span>`:'<span class="text-gray-300 text-xs">—</span>'}
                  </td>
                  <td class="px-4 py-3 hidden lg:table-cell">
                    <span class="inline-flex px-2.5 py-1 rounded-full border text-xs font-semibold ${z.cls}">
                      ${z.label}
                    </span>
                    <p class="text-[11px] text-gray-400 mt-1">${z.detail}</p>
                  </td>
                  <td class="px-4 py-3 text-center">
                    ${k?`<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                          ✓ มีบัญชีแล้ว</span>`:`<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                          ยังไม่ลงทะเบียน</span>`}
                  </td>
                  <td class="px-4 py-3 text-right">
                    ${k?`<button onclick="window._adminViewSchedule(${M.id},'${Xe(M.full_name)}')"
                          class="text-xs font-medium mr-3 px-2.5 py-1 rounded-lg border
                            ${T?"text-emerald-700 border-emerald-300 bg-emerald-50 shadow-sm shadow-emerald-100 hover:bg-emerald-100":"text-violet-600 border-transparent hover:text-violet-800"}">
                          🗓️ ตาราง</button>
                        <button onclick="handleUnlinkTeacher(${M.id}, '${Xe(M.full_name)}')"
                          class="text-xs text-red-400 hover:text-red-600 font-medium">
                          ยกเลิกบัญชี</button>`:'<span class="text-xs text-gray-300">—</span>'}
                  </td>
                </tr>`}).join("")}
            </tbody>
          </table>
        </div>`}},$=()=>{var T,z,j;const L=(((T=document.getElementById("rt-q"))==null?void 0:T.value)??"").toLowerCase(),N=((z=document.getElementById("rt-cat"))==null?void 0:z.value)??"",M=((j=document.getElementById("rt-dept"))==null?void 0:j.value)??"",_=D.filter(F=>(!L||[F.full_name,F.teacher_code].some(U=>(U??"").toLowerCase().includes(L)))&&(!N||F.category===N)&&(!M||F.dept===M)&&(!R||(R==="scheduled"?n.has(F.id):!n.has(F.id)))),k=document.getElementById("rt-count");k&&(k.textContent=_.length),w(_)};document.querySelectorAll("[data-rt-tab]").forEach(L=>{L.addEventListener("click",()=>E(L.dataset.rtTab))}),E("all"),["rt-q","rt-cat","rt-dept"].forEach(L=>{var N,M;(N=document.getElementById(L))==null||N.addEventListener("input",$),(M=document.getElementById(L))==null||M.addEventListener("change",$)}),window.handleUnlinkTeacher=async(L,N)=>{if(confirm(`ยืนยันยกเลิกบัญชีของ "${N}"?
ครูจะไม่สามารถ login ได้จนกว่าจะลงทะเบียนใหม่`))try{await ur(L),S(`ยกเลิกบัญชี "${N}" แล้ว`,"success"),Vt()}catch(M){S("เกิดข้อผิดพลาด: "+pe(M),"error")}}}catch{S("โหลดข้อมูลไม่สำเร็จ","error")}}async function Ma(){Se("classes"),document.getElementById("page-title").textContent="จัดการห้องเรียน",_e(`<div class="max-w-6xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">ห้องเรียนที่สร้างโดยครูในระบบ</p>
      </div>
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="class-list">
        <div class="flex items-center justify-center py-16 text-gray-400">
          <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          กำลังโหลด...
        </div>
      </div>
    </div>
  </div>`);try{const[e,s]=await Promise.all([Kt(),ze().catch(()=>[])]),t=Object.fromEntries(s.map(l=>[l.id,l])),r=document.getElementById("class-list");if(e.length===0){r.innerHTML=`<div class="text-center py-16 text-gray-400">
        <p class="text-4xl mb-3">🏫</p><p class="font-medium">ยังไม่มีห้องเรียนในระบบ</p>
      </div>`;return}r.innerHTML=`<div class="overflow-x-auto"><table class="w-full text-sm">
      <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
        <tr>
          <th class="px-5 py-3 text-left">ห้องเรียน</th>
          <th class="px-5 py-3 text-left hidden sm:table-cell">วิชา</th>
          <th class="px-5 py-3 text-left hidden md:table-cell">กลุ่มทักษะ</th>
          <th class="px-5 py-3 text-left hidden lg:table-cell">Google Sheet</th>
          <th class="px-5 py-3 text-right">จัดการ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        ${e.map(l=>{var o,p;return`
        <tr class="hover:bg-gray-50 transition">
          <td class="px-5 py-4 font-semibold text-gray-800">${l.class_name??"—"}</td>
          <td class="px-5 py-4 text-gray-600 hidden sm:table-cell">
            ${l.master_subjects?`<span class="font-mono text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded mr-1">${l.master_subjects.subject_code??"—"}</span>${l.master_subjects.subject_name??"—"}`:"—"}
          </td>
          <td class="px-5 py-4 hidden md:table-cell">
            <span class="px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-600">${l.skill_group??"—"}</span>
          </td>
          <td class="px-5 py-4 text-xs text-gray-400 hidden lg:table-cell font-mono">
            ${l.google_sheet_id?`<span class="truncate block max-w-[160px]">${l.google_sheet_id}</span>`:"—"}
          </td>
          <td class="px-5 py-4 text-right whitespace-nowrap">
            ${(o=l.master_subjects)!=null&&o.teacher_id?`<button onclick="window._adminViewSchedule(${l.master_subjects.teacher_id},'${Xe(((p=t[l.master_subjects.teacher_id])==null?void 0:p.full_name)??l.master_subjects.subject_name??l.class_name)}')"
                  class="text-xs text-violet-600 hover:text-violet-800 font-medium mr-3">🗓️ ตาราง</button>`:""}
            <button onclick="window._adminEditClass(${l.id})"
              class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3">แก้ไข</button>
            <button onclick="window._adminDeleteClass(${l.id},'${(l.class_name??"").replace(/'/g,"")}')"
              class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
          </td>
        </tr>`}).join("")}
      </tbody>
    </table></div>`,window._adminClassCache=Object.fromEntries(e.map(l=>[l.id,l])),window._adminEditClass=l=>{var p;const o=(p=window._adminClassCache)==null?void 0:p[l];o&&Ts(null,o)},window._adminDeleteClass=async(l,o)=>{if(confirm(`ยืนยันลบห้องเรียน "${o}"?
ข้อมูลนักเรียน เช็คชื่อ และคะแนนในห้องนี้จะถูกลบด้วย`))try{await fs(l),S(`ลบห้องเรียน "${o}" แล้ว`,"success"),Ma()}catch(p){S("ลบไม่สำเร็จ: "+pe(p),"error")}}}catch{S("โหลดข้อมูลห้องเรียนไม่สำเร็จ","error")}}async function en(){Se("students"),document.getElementById("page-title").textContent="จัดการนักเรียน",_e(`<div class="flex justify-center py-16 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);try{let i=function(a,u,f){var y;(y=document.getElementById("stu-modal"))==null||y.remove();const x=document.createElement("div");x.id="stu-modal",x.className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4",x.innerHTML=`
        <div class="bg-white w-full sm:max-w-sm sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col max-h-[95vh]">
          <div class="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
            <h3 class="font-bold text-gray-800">แก้ไขข้อมูลนักเรียน</h3>
            <button id="stu-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
          </div>
          <div class="overflow-auto flex-1 px-5 py-4">
            <form id="stu-form" class="space-y-4">
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">รหัสนักเรียน</label>
                  <input id="sf-code" type="text" value="${a.student_code??""}" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">เพศ</label>
                  <select id="sf-gender-val" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full bg-white">
                    <option value="">—</option>
                    <option value="ชาย" ${a.gender==="ชาย"?"selected":""}>ชาย</option>
                    <option value="หญิง" ${a.gender==="หญิง"?"selected":""}>หญิง</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
                <input id="sf-name" type="text" value="${a.full_name??""}" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">ห้องสามัญ</label>
                  <input id="sf-main-room" type="text" value="${a.main_room??""}" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">ห้องศาสนา</label>
                  <input id="sf-rel-room" type="text" value="${a.religion_room??""}" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">ประจำสี</label>
                  <input id="sf-house-color" type="text" value="${a.house_color??""}" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full" />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">ไซด์เสื้อกีฬาสี</label>
                  <input id="sf-shirt-size" type="text" value="${a.sports_shirt_size??""}" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full" />
                </div>
              </div>
              
              <!-- Auth Accounts Section -->
              <div class="border-t border-gray-100 my-4 pt-3">
                <p class="text-xs font-bold text-indigo-600 mb-2 flex items-center gap-1">🔒 บัญชีผู้ใช้งานนักเรียน</p>
                <div class="space-y-3">
                  <div>
                    <label class="block text-xs font-medium text-gray-500 mb-1">อีเมลเข้าใช้งาน (แก้ไขกู้คืน)</label>
                    <input id="sf-auth-email" type="email" value="${a.profile_id?u:`stu${a.student_code}@student.pp5.local`}"
                      class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full bg-gray-50 text-gray-600" />
                  </div>
                  <div>
                    <label class="block text-xs font-medium text-gray-500 mb-1">${a.profile_id?"ตั้งรหัสผ่านใหม่ (ระบุเมื่อต้องการเปลี่ยน)":"ตั้งรหัสผ่านเริ่มต้น (จะเปิดบัญชีให้อัตโนมัติ)"}</label>
                    <div class="flex gap-2">
                      <input id="sf-auth-pw" type="text" placeholder="อย่างน้อย 6 ตัวอักษร"
                        class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm w-full" />
                      <button type="button" id="sf-auth-pw-fill" title="ใช้รหัสนักเรียนเป็นรหัสผ่าน"
                        class="flex-shrink-0 px-3 py-2.5 rounded-xl border border-indigo-200 text-indigo-600 text-xs font-semibold hover:bg-indigo-50 transition whitespace-nowrap">
                        🔄 = รหัสนักเรียน
                      </button>
                    </div>
                    <p class="text-[11px] text-gray-400 mt-1">
                      ${a.profile_id?"กรอกแล้วกดบันทึก จะเปลี่ยนรหัสผ่านทันที นักเรียนใช้ชุดใหม่นี้เข้าระบบครั้งถัดไปได้เลย":"นักเรียนคนนี้ยังไม่เคยเปิดบัญชี — ระบุรหัสผ่านแล้วกดบันทึก ระบบจะสร้างบัญชีให้อัตโนมัติ ไม่ต้องรอนักเรียนเปิดเอง"}
                    </p>
                  </div>
                </div>
              </div>

              <div class="flex gap-3 pt-2">
                <button type="button" id="stu-cancel"
                  class="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">
                  ยกเลิก
                </button>
                <button id="stu-save" type="submit"
                  class="flex-1 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </div>`,document.body.appendChild(x),x.querySelector("#stu-close").addEventListener("click",()=>x.remove()),x.querySelector("#stu-cancel").addEventListener("click",()=>x.remove()),x.addEventListener("click",b=>{b.target===x&&x.remove()}),x.querySelector("#sf-auth-pw-fill").addEventListener("click",()=>{x.querySelector("#sf-auth-pw").value=x.querySelector("#sf-code").value.trim()}),x.querySelector("#stu-form").addEventListener("submit",async b=>{b.preventDefault();const C=x.querySelector("#stu-save");C.disabled=!0,C.textContent="กำลังบันทึก...";try{const c={student_code:x.querySelector("#sf-code").value.trim()||null,full_name:x.querySelector("#sf-name").value.trim()||null,main_room:x.querySelector("#sf-main-room").value.trim()||null,religion_room:x.querySelector("#sf-rel-room").value.trim()||null,gender:x.querySelector("#sf-gender-val").value||null,house_color:x.querySelector("#sf-house-color").value.trim()||null,sports_shirt_size:x.querySelector("#sf-shirt-size").value.trim()||null},v=x.querySelector("#sf-auth-email").value.trim()||null,O=x.querySelector("#sf-auth-pw").value.trim()||null;if(!a.profile_id&&!O){S("กรุณาระบุรหัสผ่านเริ่มต้นสำหรับนักเรียนที่ยังไม่เคยเปิดบัญชีก่อนบันทึกครับ","warning"),C.disabled=!1,C.textContent="บันทึก";return}await f(c,v||O?{email:v,password:O}:null),S("บันทึกสำเร็จ","success"),x.remove()}catch(c){S("บันทึกไม่สำเร็จ: "+pe(c),"error")}finally{C.disabled=!1,C.textContent="บันทึก"}})};const e=await $t(),s=Fe(e.map(a=>ot(a.main_room))),t=Fe(e.map(a=>xt(a.main_room))),r=Fe(e.map(a=>a.house_color)),l=Fe(e.map(a=>a.sports_shirt_size));_e(`<div class="max-w-6xl mx-auto animate-fade">
      <div class="flex items-center justify-between mb-4">
        <div>
          <p class="text-xs text-gray-400 mt-0.5">ข้อมูลนักเรียนในระบบทั้งหมด</p>
        </div>
      </div>

      <!-- Filter Bar -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
        <div class="flex flex-wrap gap-2">
          <input id="sf-q" type="text" placeholder="🔍 ค้นหาชื่อ รหัส ห้อง..." class="${Ze} flex-1 min-w-40" />
          <select id="sf-grade" class="${Be}">
            <option value="">ทุกระดับชั้น</option>
            ${s.map(a=>`<option value="${a}">${a}</option>`).join("")}
          </select>
          <select id="sf-room" class="${Be}">
            <option value="">ทุกห้อง</option>
            ${t.map(a=>`<option value="${a}">ห้อง ${a}</option>`).join("")}
          </select>
          <select id="sf-gender" class="${Be}">
            <option value="">ทุกเพศ</option>
            <option value="ชาย">ชาย</option>
            <option value="หญิง">หญิง</option>
          </select>
          <select id="sf-house" class="${Be}">
            <option value="">ทุกสี</option>
            ${r.map(a=>`<option value="${a}">${a}</option>`).join("")}
          </select>
          <select id="sf-shirt" class="${Be}">
            <option value="">ทุกไซด์เสื้อ</option>
            ${l.map(a=>`<option value="${a}">${a}</option>`).join("")}
          </select>
          <select id="sf-page-size" class="${Be}">
            <option value="50">แสดง 50 คน</option>
            <option value="100">แสดง 100 คน</option>
            <option value="500">แสดง 500 คน</option>
            <option value="1000" selected>แสดง 1000 คน</option>
            <option value="all">แสดงทั้งหมด</option>
          </select>
        </div>
        <p class="text-xs text-gray-400 mt-2">
          แสดง <span id="sf-showing" class="font-semibold text-indigo-600">${Math.min(e.length,1e3)}</span>
          จาก <span id="sf-count" class="font-semibold text-indigo-600">${e.length}</span>
          / ${e.length} รายการ
        </p>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div id="student-table-wrap"></div>
      </div>
    </div>`);let o=Object.fromEntries(e.map(a=>[a.id,a])),p=1e3;const n=a=>{const u=document.getElementById("student-table-wrap"),f=p==="all"?a:a.slice(0,p);if(document.getElementById("sf-count").textContent=a.length,document.getElementById("sf-showing").textContent=f.length,!a.length){u.innerHTML=`<div class="text-center py-16 text-gray-400">
          <p class="text-4xl mb-3">🔍</p><p>ไม่พบข้อมูลที่ค้นหา</p></div>`;return}u.innerHTML=`<div class="overflow-x-auto"><table class="w-full text-sm">
        <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
          <tr>
            <th class="px-4 py-3 text-left">นักเรียน</th>
            <th class="px-4 py-3 text-left">รหัส</th>
            <th class="px-4 py-3 text-center">ชั้นสามัญ</th>
            <th class="px-4 py-3 text-center hidden sm:table-cell">ชั้นศาสนา</th>
            <th class="px-4 py-3 text-center hidden md:table-cell">เพศ</th>
            <th class="px-4 py-3 text-center hidden lg:table-cell">ประจำสี</th>
            <th class="px-4 py-3 text-center hidden lg:table-cell">ไซด์เสื้อ</th>
            <th class="px-4 py-3 text-right">จัดการ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          ${f.map(x=>`
          <tr class="hover:bg-gray-50 transition">
            <td class="px-4 py-3">
              <div class="flex items-center gap-2">
                ${x.image_url?`<img src="${x.image_url}" class="student-avatar-premium" />`:`<div class="student-avatar-premium-placeholder text-white bg-gradient-to-tr from-purple-400 to-pink-400 flex items-center justify-center font-bold text-xs flex-shrink-0">
                       ${(x.full_name??"?").charAt(0)}</div>`}
                <span class="font-semibold text-gray-800 text-sm">${x.full_name??"—"}</span>
              </div>
            </td>
            <td class="px-4 py-3 font-mono text-indigo-600 text-xs">${x.student_code??"—"}</td>
            <td class="px-4 py-3 text-center text-xs">
              <span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">${x.main_room??"—"}</span>
            </td>
            <td class="px-4 py-3 text-center text-xs hidden sm:table-cell">
              ${x.religion_room?`<span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">${x.religion_room}</span>`:'<span class="text-gray-300">—</span>'}
            </td>
            <td class="px-4 py-3 text-center text-xs hidden md:table-cell text-gray-500">${x.gender??"—"}</td>
            <td class="px-4 py-3 text-center text-xs hidden lg:table-cell">
              ${x.house_color?`<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">${x.house_color}</span>`:'<span class="text-gray-300">—</span>'}
            </td>
            <td class="px-4 py-3 text-center text-xs hidden lg:table-cell">
              ${x.sports_shirt_size?`<span class="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">${x.sports_shirt_size}</span>`:'<span class="text-gray-300">—</span>'}
            </td>
            <td class="px-4 py-3 text-right whitespace-nowrap">
              <button onclick="window._editStudent(${x.id})"
                class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3">แก้ไข</button>
              <button onclick="window._deleteStudent(${x.id},'${(x.full_name??"").replace(/'/g,"")}')"
                class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
            </td>
          </tr>`).join("")}
        </tbody>
      </table>
      ${f.length<a.length?`<div class="px-4 py-3 text-center text-xs text-gray-400 border-t border-gray-50">
            เลือกจำนวนที่แสดงด้านบนเพื่อดูรายการเพิ่มเติม
          </div>`:""}
      </div>`};window._deleteStudent=async(a,u)=>{if(confirm(`ยืนยันลบนักเรียน "${u}"?
ข้อมูลเช็คชื่อและคะแนนของนักเรียนคนนี้จะถูกลบด้วย`))try{await vr(a),delete o[a],e.splice(e.findIndex(f=>f.id===a),1),S(`ลบ "${u}" แล้ว`,"success"),d()}catch(f){S("ลบไม่สำเร็จ: "+pe(f),"error")}},window._editStudent=async a=>{const u=o[a];if(!u)return;let f="";try{const{data:x,error:y}=await be.rpc("lookup_student_by_code",{p_student_code:u.student_code});!y&&x&&x[0]&&(f=x[0].login_email||"")}catch(x){console.error(x)}i(u,f,async(x,y)=>{if(await wr(a,x),y&&(y.email||y.password)){const{error:b}=await be.rpc("admin_update_student_auth",{p_student_id:a,p_new_email:y.email||null,p_new_password:y.password||null});if(b)throw b}Object.assign(u,x),o[a]=u,d()})},n(e);const d=()=>{const a=document.getElementById("sf-q").value.toLowerCase(),u=document.getElementById("sf-grade").value,f=document.getElementById("sf-room"),x=f.value,y=Fe(e.filter(P=>!u||ot(P.main_room)===u).map(P=>xt(P.main_room)));y.includes(x)||(f.value=""),f.innerHTML='<option value="">ทุกห้อง</option>'+y.map(P=>`<option value="${P}" ${P===f.value?"selected":""}>ห้อง ${P}</option>`).join("");const b=f.value,C=document.getElementById("sf-gender").value,c=document.getElementById("sf-house").value,v=document.getElementById("sf-shirt").value,O=document.getElementById("sf-page-size").value;p=O==="all"?"all":Number(O),n(e.filter(P=>(!a||[P.full_name,P.student_code,P.main_room,P.religion_room].some(D=>(D??"").toLowerCase().includes(a)))&&(!u||ot(P.main_room)===u)&&(!b||xt(P.main_room)===b)&&(!C||P.gender===C)&&(!c||P.house_color===c)&&(!v||P.sports_shirt_size===v)))};["sf-q","sf-grade","sf-room","sf-gender","sf-house","sf-shirt","sf-page-size"].forEach(a=>{var u,f;(u=document.getElementById(a))==null||u.addEventListener("input",d),(f=document.getElementById(a))==null||f.addEventListener("change",d)})}catch{S("โหลดข้อมูลนักเรียนไม่สำเร็จ","error")}}async function Id(){const{getCommentPhrases:e,addCommentPhrase:s,updateCommentPhrase:t,deleteCommentPhrase:r}=await he(async()=>{const{getCommentPhrases:d,addCommentPhrase:a,updateCommentPhrase:u,deleteCommentPhrase:f}=await import("./api-BBfYwJPH.js").then(x=>x.e$);return{getCommentPhrases:d,addCommentPhrase:a,updateCommentPhrase:u,deleteCommentPhrase:f}},__vite__mapDeps([0,1,2,3])),l=[{key:"general",label:"ทั่วไป"},{key:"profile",label:"โปรไฟล์"},{key:"dates",label:"วันสอน"},{key:"attendance",label:"เช็คชื่อ"},{key:"scores",label:"คะแนน"}],o={general:"#f3f4f6",profile:"#ede9fe",dates:"#dbeafe",attendance:"#d1fae5",scores:"#fef9c3"},p={general:"#374151",profile:"#5b21b6",dates:"#1e40af",attendance:"#065f46",scores:"#713f12"},n=document.createElement("div");n.style.cssText="padding:4px 0;";async function i(){const d=await e().catch(()=>[]);n.innerHTML=`
      <div style="font-size:13px;color:#6b7280;margin-bottom:16px;">
        ประโยคเหล่านี้จะปรากฏเป็น chip ให้หัวหน้าคลิกเลือกตอนเขียนความคิดเห็น
      </div>
      ${l.map(a=>{const u=d.filter(f=>f.metric===a.key);return`
        <div style="background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:14px 16px;margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-size:13px;font-weight:700;background:${o[a.key]};color:${p[a.key]};padding:3px 12px;border-radius:20px;">${a.label}</span>
            <button class="ph-add-btn" data-metric="${a.key}"
              style="font-size:12px;padding:4px 12px;border:1px dashed #6366f1;border-radius:8px;background:#f5f3ff;color:#6366f1;cursor:pointer;font-family:inherit;">
              + เพิ่มประโยค
            </button>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${u.map(f=>`
              <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;background:#f9fafb;border-radius:8px;">
                <input class="ph-edit-inp" data-id="${f.id}" value="${f.phrase.replace(/"/g,"&quot;")}"
                  style="flex:1;border:none;background:transparent;font-size:13px;font-family:inherit;outline:none;"/>
                <button class="ph-save-btn" data-id="${f.id}"
                  style="font-size:11px;padding:3px 10px;border:1px solid #059669;border-radius:6px;background:#d1fae5;color:#065f46;cursor:pointer;font-family:inherit;white-space:nowrap;">
                  บันทึก
                </button>
                <button class="ph-del-btn" data-id="${f.id}"
                  style="font-size:11px;padding:3px 10px;border:1px solid #fca5a5;border-radius:6px;background:#fee2e2;color:#dc2626;cursor:pointer;font-family:inherit;">
                  ลบ
                </button>
              </div>`).join("")}
            ${u.length?"":'<div style="color:#9ca3af;font-size:12px;padding:4px 0;">ยังไม่มีประโยค</div>'}
          </div>
        </div>`}).join("")}
    `,n.querySelectorAll(".ph-add-btn").forEach(a=>{a.onclick=async()=>{const u=prompt("พิมพ์ประโยคใหม่:");u!=null&&u.trim()&&(await s(a.dataset.metric,u.trim()),i())}}),n.querySelectorAll(".ph-save-btn").forEach(a=>{a.onclick=async()=>{const u=n.querySelector(`.ph-edit-inp[data-id="${a.dataset.id}"]`);await t(parseInt(a.dataset.id),u.value.trim()),a.textContent="✓",setTimeout(()=>a.textContent="บันทึก",1e3)}}),n.querySelectorAll(".ph-del-btn").forEach(a=>{a.onclick=async()=>{confirm("ลบประโยคนี้?")&&(await r(parseInt(a.dataset.id)),i())}})}return await i(),n}async function qa(){Se("settings"),document.getElementById("page-title").textContent="ตั้งค่าระบบ",_e(`<div class="max-w-4xl mx-auto animate-fade">
    <div class="flex items-center justify-center py-16 text-gray-400">
      <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg> กำลังโหลด...
    </div>
  </div>`);try{const[e,s,t,r]=await Promise.all([je(),Bt().catch(()=>[]),ut().catch(()=>[]),br().catch(()=>[])]);e.feedbackQuotaTeacher=e.feedbackQuotaTeacher||"5",e.feedbackQuotaStudent=e.feedbackQuotaStudent||"3",e.freeAttendanceScanLimit=e.freeAttendanceScanLimit||"2",e.freeRandomPickerLimit=e.freeRandomPickerLimit||"10",e.freeTimerLimit=e.freeTimerLimit||"1",e.freeDashboardLimit=e.freeDashboardLimit||"0",e.freePromptAiLimit=e.freePromptAiLimit||"1";let l=To(e);window._latestFullBackupId=null;const o=["MATH","SC","ENG","THAI","SOC","ART","HEALTH","OCC","VOC","ISL","ARB","BM","BML","MLB"],p=[...new Set([...o,...t.map(y=>y.dept_code).filter(Boolean),...r.map(y=>y.dept).filter(Boolean)])].sort(),n={appColor:"#007bff",loginColor:"#4f46e5",adminColor:"#4f46e5",teacherDefaultColor:"#059669",teacherLanguageColor:"#2563eb",teacherLifeColor:"#059669",teacherAcademicColor:"#ea580c",teacherVocColor:"#7c3aed",teacherReligionColor:"#b45309",studentColor:"#0891b2"},i="input-field w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200";window._testGeminiKey=async(y,b,C)=>{var O,P,D,I,R;const c=(P=(O=document.getElementById(b))==null?void 0:O.value)==null?void 0:P.trim(),v=document.getElementById(C);if(!c){v.textContent="⚠️ ยังไม่ได้ใส่ Key",v.className="text-xs text-amber-500 font-medium";return}y.textContent="⏳",y.disabled=!0;try{const A=((I=(D=document.getElementById("cfg-geminiModel"))==null?void 0:D.value)==null?void 0:I.trim())||"gemini-1.5-flash",h=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${A}:generateContent?key=${c}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:"hi"}]}]})});if(h.ok)v.textContent="✅ ใช้งานได้",v.className="text-xs text-emerald-600 font-semibold";else{const m=((R=(await h.json().catch(()=>({}))).error)==null?void 0:R.message)??`HTTP ${h.status}`;v.textContent=`❌ ${m.slice(0,60)}`,v.className="text-xs text-red-500 font-medium"}}catch{v.textContent="❌ เชื่อมต่อไม่ได้",v.className="text-xs text-red-500 font-medium"}y.textContent="ทดสอบ",y.disabled=!1};const d=({key:y,label:b,type:C,options:c,placeholder:v,hint:O,rows:P,syncFrom:D})=>{var h;const I=e[y]??"",R=`id="cfg-${y}" data-key="${y}"`,A=(g,m="")=>`<div class="mb-5">
          <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">${b}</label>
          ${g}
          ${m?`<p class="text-[11px] text-gray-400 mt-1">${m}</p>`:""}
        </div>`;if(C==="color")return A(`
        <div class="flex items-center gap-3">
          <input type="color" ${R} value="${I||n[y]||"#007bff"}"
            class="w-11 h-11 rounded-xl border border-gray-200 cursor-pointer p-0.5 shadow-sm" />
          <span id="cfg-${y}-txt" class="text-sm font-mono text-gray-600">${I||n[y]||"#007bff"}</span>
        </div>`,O);if(C==="date")return A(`<input type="date" ${R} value="${I}" class="${i}" />`,O);if(C==="select")return A(`
        <select ${R} class="${i} bg-white">
          ${(c??[]).map(g=>{const m=typeof g=="object"?g.value:g,E=typeof g=="object"?g.label:g;return`<option value="${m}" ${m===I?"selected":""}>${E}</option>`}).join("")}
        </select>`,O);if(C==="choice"){const g=I||((h=c==null?void 0:c[0])==null?void 0:h.value)||"";return A(`
          <input type="hidden" ${R} value="${Y(g)}" />
          <div class="flex flex-wrap gap-2" role="group" aria-label="${Y(b)}">
            ${(c??[]).map(m=>{const E=typeof m=="object"?m.value:m,w=typeof m=="object"?m.label:m;return`<button type="button" class="cfg-choice px-3 py-2 rounded-xl border text-sm font-semibold transition ${E===g?"border-indigo-500 bg-indigo-50 text-indigo-700":"border-gray-200 bg-white text-gray-500 hover:bg-gray-50"}" data-choice-key="${Y(y)}" data-choice-value="${Y(E)}">
                ${Y(w)}
              </button>`}).join("")}
          </div>`,O)}if(C==="textarea")return A(`<textarea ${R} rows="${P??3}" placeholder="${v??""}"
          class="${i} resize-none">${I??""}</textarea>`,O);if(C==="upload")return A(`
        <div class="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
          ${I?`<img src="${I}" class="h-14 max-w-[140px] object-contain rounded-lg border border-gray-200 bg-white p-1" />`:'<div class="w-14 h-14 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400 text-2xl">🖼️</div>'}
          <label class="cursor-pointer flex-1">
            <span class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300
                         text-xs font-semibold text-gray-600 bg-white hover:bg-gray-50 transition shadow-sm">
              📁 ${I?"เปลี่ยนรูป":"อัปโหลดรูป"}
            </span>
            <input type="file" accept="image/*" class="hidden cfg-upload-file" data-key="${y}" />
          </label>
          ${/(?:LogoUrl|LogoBwUrl)$/.test(y)?`<button type="button"
            class="cfg-upload-clear ${I?"":"hidden"} flex-shrink-0 px-3 py-2 rounded-lg border border-red-200 bg-white text-xs font-semibold text-red-600 hover:bg-red-50 transition"
            data-key="${y}">🗑️ ล้างโลโก้</button>`:""}
          <input type="hidden" ${R} value="${I}" />
        </div>`,O);if(C==="toggle"){const g=I==="true";return A(`
          <button type="button" ${R} data-on="${g}"
            onclick="this.dataset.on=this.dataset.on==='true'?'false':'true';this.className='cfg-toggle w-14 h-7 rounded-full transition-colors relative shadow-inner '+(this.dataset.on==='true'?'bg-emerald-500':'bg-gray-300');this.querySelector('span').style.transform=this.dataset.on==='true'?'translateX(28px)':'translateX(2px)'"
            class="cfg-toggle w-14 h-7 rounded-full transition-colors relative shadow-inner ${g?"bg-emerald-500":"bg-gray-300"}">
            <span class="absolute top-1.5 w-4 h-4 bg-white rounded-full shadow transition-transform"
              style="transform:translateX(${g?"28":"2"}px)"></span>
          </button>`,O)}if(C==="password"){const g=/^(geminiApiKey|donationGeminiKey\d+|geminiKey_.+)$/.test(y),m=`const i=document.getElementById('cfg-${y}');i.type=i.type==='password'?'text':'password';this.textContent=i.type==='password'?'ดู':'ซ่อน'`,E=g?`<button type="button"
               class="px-3 py-1.5 rounded-xl border border-sky-200 bg-sky-50 text-xs text-sky-700 hover:bg-sky-100 font-medium whitespace-nowrap transition"
               onclick="window._testGeminiKey(this,'cfg-${y}','cfg-${y}-st')">ทดสอบ</button>
             <span id="cfg-${y}-st" class="text-xs text-gray-400"></span>`:"";return A(`
          <div class="flex gap-2 flex-wrap items-center">
            <input type="password" ${R} value="${I}" class="${i} flex-1 min-w-[180px]" placeholder="AIza..." autocomplete="off" />
            <button type="button" class="px-4 py-1.5 rounded-xl border border-gray-200 text-xs text-gray-500 hover:bg-gray-50 font-medium"
              onclick="${m}">ดู</button>
            ${E}
          </div>
          <p class="text-[11px] text-amber-600 mt-1">⚠️ เก็บเป็นความลับ — ห้ามแชร์</p>`,O)}return A(D?`
        <div class="flex gap-2 items-center">
          <input type="text" ${R} value="${I??""}" placeholder="${v??""}" class="${i} flex-1" />
          <button type="button"
            class="flex-shrink-0 px-3 py-2 rounded-xl border border-indigo-200 text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 font-semibold transition whitespace-nowrap"
            onclick="window._syncPositionToField('${D}','${y}',this)">
            📥 ดึงจากบทบาท
          </button>
        </div>`:`<input type="text" ${R} value="${I??""}" placeholder="${v??""}" class="${i}" />`,O)},a=[{id:"general",icon:"⚙️",label:"ทั่วไป"},{id:"term-data",icon:"🗃️",label:"ข้อมูลทั้งหมด"},{id:"theme",icon:"🎨",label:"ธีมสี"},{id:"subject-icons",icon:"📚",label:"ไอคอนรายวิชา"},{id:"school",icon:"🏫",label:"สถานศึกษา"},{id:"prayer",icon:"🕌",label:"ระบบละหมาด"},{id:"contact",icon:"📞",label:"ติดต่อ"},{id:"payment",icon:"💳",label:"ชำระเงิน"},{id:"package",icon:"📦",label:"แพ็กเกจ"},{id:"student",icon:"👦",label:"นักเรียน"},{id:"phrases",icon:"💬",label:"ประโยคสำเร็จรูป"},{id:"sync",icon:"🔗",label:"Google Sync"},{id:"template",icon:"📄",label:"เทมเพลต ปพ.5"},{id:"schedule",icon:"🗓️",label:"ตารางสอน"},{id:"council",icon:"🏛️",label:"สภานักเรียน"}],u=y=>{const b=(C,c)=>`<div class="mb-6">
          ${C?`<p class="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">${C}</p>`:""}
          ${c.map(d).join("")}
        </div>`;if(y==="subject-icons"){const C=new Set(Za.map(P=>P.key)),c=(P,D=!1)=>{const I=l[P.key],R=P.defaultValue??"",A=(I==null?void 0:I.type)==="emoji"?I.value:D?"":R,h=(I==null?void 0:I.type)==="image"?I.value:"";return`<div data-subject-visual-row="true" data-subject-visual-original="${Y(P.key)}" class="rounded-2xl border border-gray-200 bg-gray-50/70 p-3" data-image-url="${Y(h)}">
            <div class="flex flex-col sm:flex-row sm:items-center gap-3">
              <div class="subject-visual-preview flex-shrink-0 w-14 h-14 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-4xl overflow-hidden shadow-sm">
                ${h?`<img src="${Y(h)}" alt="" class="w-full h-full object-contain" />`:Y(A||"✨")}
              </div>
              <div class="min-w-0 flex-1 space-y-1.5">
                ${D?`<input type="text" class="subject-visual-key ${i}" value="${Y(P.key)}" placeholder="เช่น code:ค33102 หรือ dept:MATH" />`:`<p class="text-sm font-bold text-gray-700">${Y(P.label)}</p><p class="text-[11px] text-gray-400 font-mono">${Y(P.key)}</p>`}
                <input type="text" class="subject-visual-value ${i}" value="${Y(A)}" maxlength="8" placeholder="ใส่อิโมจิ เช่น 🇹🇭 หรือ 📘" />
              </div>
              <label class="cursor-pointer inline-flex flex-shrink-0 items-center justify-center gap-2 px-3 py-2 rounded-xl border border-indigo-200 bg-white text-xs font-bold text-indigo-700 hover:bg-indigo-50 transition">
                📁 PNG
                <input type="file" accept="image/png" class="hidden subject-visual-upload" />
              </label>
              ${D?'<button type="button" class="subject-visual-remove flex-shrink-0 px-2 py-2 rounded-xl text-xs text-red-500 hover:bg-red-50" title="ลบกติกานี้">ลบ</button>':""}
            </div>
          </div>`},v=Za.map(P=>c(P)).join(""),O=Object.keys(l).filter(P=>!C.has(P)).map(P=>c({key:P,label:P},!0)).join("");return`<div class="space-y-5">
          <div class="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
            <p class="text-sm font-bold text-indigo-900">📚 ไอคอน/อิโมจิประจำรายวิชา</p>
            <p class="mt-1 text-xs leading-relaxed text-indigo-700">กำหนดภาพที่แสดงบนการ์ดคอร์สและห้องเรียนได้ตามกลุ่มวิชา ภาษา หรือรหัสวิชา ระบบจะเลือกกติกาเฉพาะรหัสวิชาก่อน แล้วจึงเลือกภาษา/กลุ่มสาระ/ค่าเริ่มต้นตามลำดับ</p>
            <p class="mt-2 text-[11px] text-indigo-600">PNG จะรักษาพื้นหลังโปร่งใส เหมาะสำหรับภาพตกแต่งขนาดใหญ่ที่วางซ้อนมุมขวาล่างของการ์ด</p>
          </div>
          <div class="space-y-2.5">${v}</div>
          <div class="border-t border-gray-100 pt-5">
            <div class="flex items-center justify-between gap-3 mb-3">
              <div><p class="text-sm font-bold text-gray-700">กำหนดเฉพาะรายวิชา</p><p class="text-[11px] text-gray-400 mt-1">ใช้คีย์รูปแบบ <span class="font-mono">code:รหัสวิชา</span> เพื่อให้มีผลเฉพาะคอร์สนั้น</p></div>
              <button type="button" data-subject-visual-add class="flex-shrink-0 px-3 py-2 rounded-xl border border-indigo-200 bg-white text-xs font-bold text-indigo-700 hover:bg-indigo-50">＋ เพิ่มกติกา</button>
            </div>
            <div data-subject-visual-custom-list class="space-y-2.5">${O}</div>
          </div>
          <input type="hidden" id="cfg-subjectVisuals" data-key="subjectVisuals" value="${Y(JSON.stringify(l))}" />
        </div>`}if(y==="term-data")return`
        <section class="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <p class="text-sm font-bold text-emerald-900">🔄 สำรองข้อมูลที่กำลังจะล้างก่อนขึ้นภาคเรียน</p>
          <p class="text-xs text-emerald-800 mt-2 leading-relaxed">สำรองเฉพาะข้อมูลการเข้าเรียนและคะแนนละหมาดของภาคเรียนปัจจุบัน ไม่รวมข้อมูลคอร์ส ห้องเรียน คะแนน หรือไฟล์ Storage</p>
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <button id="btn-create-term-backup" type="button" class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm">⬇️ สำรองข้อมูลก่อนขึ้นภาคเรียน</button>
            <button id="btn-resume-term-backup" type="button" class="hidden inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50 text-sm font-bold">▶️ ทำสำรองภาคเรียนต่อ</button>
            <button id="btn-clear-term-backup" type="button" class="hidden inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-bold">🧹 ล้างจุดสำรองค้าง</button>
            <span id="term-backup-status" class="text-xs text-gray-600"></span>
          </div>
          <div id="term-backup-progress-wrap" class="hidden mt-3 rounded-xl border border-emerald-100 bg-white/80 p-3" role="status" aria-live="polite">
            <div class="flex items-center justify-between gap-2 text-xs"><span id="term-backup-progress-label" class="font-bold text-emerald-800">เตรียมสำรองข้อมูล</span><span id="term-backup-progress-count" class="text-emerald-700"></span></div>
            <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-emerald-100"><div id="term-backup-progress-bar" class="h-full rounded-full bg-emerald-600 transition-all duration-300" style="width:0%"></div></div>
          </div>
        </section>
        <section class="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
          <p class="text-sm font-bold text-indigo-900">🗃️ สำรองและกู้คืนข้อมูลทั้งหมดของระบบ</p>
          <p class="text-xs text-indigo-700 mt-2 leading-relaxed">
            ไฟล์นี้รวมข้อมูลแอปพลิเคชันทั้งหมดของระบบ ปพ.5 และโมดูลที่ใช้งานในฐานข้อมูล เช่น สถานศึกษา ครู นักเรียน รายวิชา ห้องเรียน คะแนน การเข้าเรียน คะแนนละหมาด การชำระเงิน กีฬา และสภานักเรียน
            รวมไฟล์ใน Supabase Storage เช่น โลโก้ รูปภาพ และเอกสารอัปโหลด โดยไม่รวมรหัสผ่านของผู้ใช้และระบบภายในของ Supabase
          </p>
          <div class="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 leading-relaxed">
            ⚠️ ไฟล์สำรองอาจมีข้อมูลส่วนบุคคลจำนวนมาก ควรเก็บไว้ในเครื่องหรือไดรฟ์ที่ผู้ดูแลควบคุมเท่านั้น และห้ามส่งต่อโดยไม่จำเป็น
          </div>
          <div class="mt-4 flex flex-wrap items-center gap-3">
            <button id="btn-create-full-backup" type="button" class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-sm">
              ⬇️ สำรองข้อมูลทั้งหมด
            </button>
            <button id="btn-reset-full-backup" type="button" class="hidden inline-flex items-center justify-center px-4 py-2.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-bold">
              🧹 ล้างงานสำรองค้าง
            </button>
            <span id="full-backup-status" class="text-xs text-gray-500"></span>
          </div>
          <div id="full-backup-progress-wrap" class="hidden mt-4 rounded-xl border border-indigo-100 bg-white/80 p-3" role="status" aria-live="polite">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span id="full-backup-progress-label" class="font-bold text-indigo-800">ความคืบหน้าโดยประมาณ 0%</span>
              <span id="full-backup-progress-detail" class="text-indigo-600"></span>
            </div>
            <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-indigo-100" role="progressbar" aria-label="ความคืบหน้าการสำรองข้อมูล" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div id="full-backup-progress-bar" class="h-full rounded-full bg-indigo-600 transition-all duration-300" style="width:0%"></div>
            </div>
            <p id="full-backup-progress-note" class="mt-2 text-[11px] text-gray-500"></p>
          </div>
          <p class="text-[11px] text-indigo-700 mt-3 leading-relaxed">💾 หากเบราว์เซอร์รองรับ ระบบจะให้เลือกตำแหน่งจัดเก็บและเขียนไฟล์แบบสตรีมโดยตรง เพื่อรองรับข้อมูลขนาดใหญ่โดยไม่ค้างไว้ในหน่วยความจำหน้าเว็บ</p>
          <div class="mt-6 border-t border-indigo-100 pt-5">
            <p class="text-sm font-bold text-gray-800">กู้คืนจากไฟล์สำรอง</p>
            <p class="text-xs text-gray-500 mt-1 leading-relaxed">รองรับทั้งไฟล์สำรองทั้งหมดและไฟล์เฉพาะข้อมูลเข้าเรียน/ละหมาด ระบบตรวจ SHA-256 ก่อนกู้คืน และไม่ลบข้อมูลอื่นที่อยู่นอกไฟล์</p>
            <div class="mt-3 flex flex-wrap items-center gap-3">
              <input id="full-backup-file" type="file" accept=".gz,application/gzip" class="block max-w-full text-xs text-gray-600" />
              <button id="btn-restore-full-backup" type="button" disabled class="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-bold shadow-sm">
                ♻️ กู้คืนจากไฟล์สำรอง
              </button>
            </div>
            <p id="full-restore-status" class="text-xs text-gray-500 mt-3"></p>
          </div>
        </section>`;if(y==="general")return[`<section class="mb-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
          <p class="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3">ภาคเรียนปัจจุบันของระบบ</p>
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center gap-2 rounded-xl bg-white border border-indigo-100 px-4 py-2.5 text-sm font-bold text-indigo-800">
              📚 ภาคเรียนที่ ${Y(e.semester??"—")} / ${Y(e.academicYear??e.academic_year??"—")}
            </span>
            <span class="text-xs text-indigo-600">การเปลี่ยนภาคเรียนต้องใช้ปุ่ม “ขึ้นภาคเรียนใหม่” ด้านล่าง เพื่อให้ระบบเก็บประวัติและสร้างพื้นที่ว่างอย่างปลอดภัย</span>
          </div>
          <div class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-indigo-700">
            <span>เปิดภาคเรียน: ${Y(e.semester_start??"—")}</span>
            <span>ปิดภาคเรียน: ${Y(e.semester_end??"—")}</span>
          </div>
        </section>
        <section class="mb-6 rounded-2xl border border-gray-200 bg-white p-4">
          <div class="flex items-center justify-between gap-3 mb-3">
            <div>
              <p class="text-xs font-bold text-gray-500 uppercase tracking-widest">ประวัติภาคเรียน</p>
              <p class="text-[11px] text-gray-400 mt-1">ใช้สำหรับตรวจสอบและเป็นรายการให้ครู/นักเรียนเลือกดูข้อมูลย้อนหลัง</p>
            </div>
            <span class="text-[11px] text-gray-400">${s.length} ภาคเรียน</span>
          </div>
          <div class="space-y-2">
            ${(s.length?s:[{academic_year:e.academicYear,semester:e.semester,start_date:e.semester_start,end_date:e.semester_end,is_current:!0}]).map(C=>`
              <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border ${C.is_current?"border-emerald-200 bg-emerald-50/60":"border-gray-100 bg-gray-50/60"} px-3 py-2.5">
                <div class="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <span>${C.is_current?"🟢":"🗂️"}</span>
                  <span>ภาค ${Y(C.semester)}/${Y(C.academic_year)}</span>
                  ${C.is_current?'<span class="text-[10px] rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5">ปัจจุบัน</span>':'<span class="text-[10px] rounded-full bg-gray-200 text-gray-500 px-2 py-0.5">ย้อนหลัง</span>'}
                </div>
                <span class="text-[11px] text-gray-400">${Y(C.start_date??"—")} ถึง ${Y(C.end_date??"—")}</span>
              </div>`).join("")}
          </div>
        </section>`,`<div id="start-new-semester-box" class="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p class="text-sm font-bold text-amber-900">🔄 ขึ้นภาคเรียนใหม่</p>
          <p class="text-xs text-amber-800 mt-1.5 leading-relaxed">
            เปลี่ยนระบบเป็นปี/ภาคเรียนใหม่แบบพื้นที่ว่าง — <b>ไม่สร้างคอร์สวิชา ห้องเรียน หรือการลงทะเบียนนักเรียนให้อัตโนมัติ</b>
            บัญชีครู บัญชีนักเรียน และข้อมูลประวัติยังคงอยู่ ไม่ต้องสมัครใช้งานใหม่ ครูผู้สอนจะเป็นผู้สร้างคอร์ส ห้องเรียน และลงทะเบียนนักเรียนของภาคใหม่เอง คะแนนเดิมจะเก็บเป็นข้อมูลดิบ ส่วนข้อมูลเข้าเรียนและละหมาดจะถูกล้างหลังไฟล์สำรองภาคเรียนปัจจุบันผ่านการตรวจสอบแล้ว
          </p>
          <p id="start-new-semester-target" class="text-xs text-amber-700 mt-2 font-mono"></p>
          <div class="grid sm:grid-cols-2 gap-3 mt-3">
            <label class="block text-xs font-semibold text-amber-900">
              วันเปิดภาคเรียนใหม่
              <input id="start-new-semester-start" type="date"
                value="${new Date().toISOString().slice(0,10)}"
                class="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm text-gray-700" />
            </label>
            <label class="block text-xs font-semibold text-amber-900">
              วันปิดภาคเรียนใหม่
              <input id="start-new-semester-end" type="date"
                value="${e.semester_end&&e.semester_end>=new Date().toISOString().slice(0,10)?e.semester_end:""}"
                class="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm text-gray-700" />
            </label>
          </div>
          <p class="text-[11px] text-amber-700 mt-2">ระบบจะไม่ดำเนินการหากยังไม่ระบุวันปิด หรือวันที่ปิดอยู่ก่อนวันเปิด</p>
          <button id="btn-start-new-semester" type="button"
            class="mt-3 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold shadow-sm">
            🔄 ขึ้นภาคเรียนใหม่
          </button>
        </div>`,b("หน้าเข้าสู่ระบบ",[{key:"loginColor",label:"สีพื้นหลัง Login",type:"color"},{key:"loginLogoUrl",label:"โลโก้หน้า Login",type:"upload"},{key:"appColor",label:"สีหลักของระบบ",type:"color"},{key:"studentLoginTitle",label:"หัวข้อหลักหน้า Login นักเรียน",type:"text",placeholder:"เข้าสู่ระบบนักเรียน"},{key:"studentLoginSubtitle",label:"Subtitle หน้า Login นักเรียน",type:"text",placeholder:"เช่น โรงเรียนมูลนิธิอาซิซสถาน",hint:"ถ้าไม่กรอก ระบบจะใช้ชื่อโรงเรียนจากแท็บ สถานศึกษา แทน"}]),b("เบ็ดเตล็ด",[{key:"developerCreditText",label:"ข้อความเครดิตผู้พัฒนา",type:"text",placeholder:"พัฒนาโดย..."},{key:"iconTileStyle",label:'รูปแบบไอคอน "ระบบอื่นๆ" ในหน้าภาพรวม',type:"select",options:[{value:"shadow",label:"เงาสีเข้ม (แนะนำ)"},{value:"glossy",label:"เงามันแบบ 3D"},{value:"glass",label:"กระจกฝ้า"}],hint:'กำหนดรูปแบบไอคอนกริด "ระบบอื่นๆ" ในหน้าภาพรวมทั้งฝั่งครูและนักเรียนพร้อมกัน'}])].join("");if(y==="theme")return`
        <p class="text-xs text-gray-400 mb-5">สีของแต่ละบทบาทจะนำไปใช้กับ sidebar และ header โดยอัตโนมัติ</p>
        <div class="grid grid-cols-2 gap-x-8">
          ${[{key:"adminColor",label:"แอดมิน"},{key:"teacherDefaultColor",label:"ครูทั่วไป"},{key:"teacherLanguageColor",label:"ครูกลุ่มภาษา"},{key:"teacherLifeColor",label:"ครูกลุ่มชีวิต"},{key:"teacherAcademicColor",label:"ครูกลุ่มวิชาการ"},{key:"teacherVocColor",label:"ครูปวช/สามัญปวช"},{key:"teacherReligionColor",label:"ครูกลุ่มศาสนา"},{key:"studentColor",label:"นักเรียน"}].map(C=>d({...C,type:"color"})).join("")}
        </div>`;if(y==="school"){const C=(c,v)=>[{key:`${c}SchoolName`,label:v.name,type:"text"},{key:`${c}SchoolAddress`,label:"ที่ตั้ง (อำเภอ จังหวัด)",type:"text",placeholder:"อำเภอ... จังหวัด..."},{key:`${c}LogoUrl`,label:"โลโก้สี",type:"upload"},{key:`${c}LogoBwUrl`,label:"โลโก้ขาวดำ",type:"upload"},{key:`${c}DirectorName`,label:"ผู้อำนวยการ",type:"text"},{key:`${c}DirectorSignUrl`,label:"ลายเซ็นผู้อำนวยการ",type:"upload"},{key:`${c}DirectorTitle`,label:"ชื่อตำแหน่งที่พิมพ์ในเอกสาร",type:"text",placeholder:"ผู้อำนวยการ",hint:'ข้อความใต้ลายเซ็นในเอกสาร ปพ.5 — ไม่กรอกจะใช้ "ผู้อำนวยการ" เป็นค่าเริ่มต้น'},{key:`${c}AcademicHeadName`,label:c==="samai"?"หัวหน้าวิชาการ (สามัญ)":"หัวหน้าวิชาการ",type:"text",syncFrom:c==="samai"?"academic_samai":"academic_pvch"},{key:`${c}AcademicHeadSignUrl`,label:c==="samai"?"ลายเซ็นหัวหน้าวิชาการ (สามัญ)":"ลายเซ็นหัวหน้าวิชาการ",type:"upload"},{key:`${c}AcademicHeadTitle`,label:"ชื่อตำแหน่งที่พิมพ์ในเอกสาร",type:"text",placeholder:"หัวหน้าฝ่ายบริหารวิชาการ",hint:'ข้อความใต้ลายเซ็นในเอกสาร ปพ.5 — ไม่กรอกจะใช้ "หัวหน้าฝ่ายบริหารวิชาการ" เป็นค่าเริ่มต้น'},...c==="samai"?[{key:"agmAcademicHeadName",label:"หัวหน้าวิชาการ (ศาสนา)",type:"text",syncFrom:"academic_religion",hint:"ใช้ในเอกสารรายวิชาศาสนา (AGM)"},{key:"agmAcademicHeadSignUrl",label:"ลายเซ็นหัวหน้าวิชาการ (ศาสนา)",type:"upload"},{key:"agmAcademicHeadTitle",label:"ชื่อตำแหน่งที่พิมพ์ในเอกสาร (ศาสนา)",type:"text",placeholder:"หัวหน้าฝ่ายบริหารวิชาการ"}]:[],{key:`${c}RegistrarName`,label:c==="samai"?"หัวหน้าฝ่ายทะเบียน (สามัญ)":"หัวหน้าฝ่ายทะเบียน",type:"text",syncFrom:c==="samai"?"registrar_samai":"registrar_pvch"},{key:`${c}RegistrarSignUrl`,label:c==="samai"?"ลายเซ็นหัวหน้าฝ่ายทะเบียน (สามัญ)":"ลายเซ็นหัวหน้าฝ่ายทะเบียน",type:"upload"},{key:`${c}RegistrarTitle`,label:"ชื่อตำแหน่งที่พิมพ์ในเอกสาร",type:"text",placeholder:"หัวหน้างานวัดผลและประเมินผล",hint:'ข้อความใต้ลายเซ็นในเอกสาร ปพ.5 — ไม่กรอกจะใช้ "หัวหน้างานวัดผลและประเมินผล" เป็นค่าเริ่มต้น'},...c==="samai"?[{key:"agmRegistrarName",label:"หัวหน้าฝ่ายทะเบียน (ศาสนา)",type:"text",syncFrom:"registrar_religion",hint:"ใช้ในเอกสารรายวิชาศาสนา (AGM)"},{key:"agmRegistrarSignUrl",label:"ลายเซ็นหัวหน้าฝ่ายทะเบียน (ศาสนา)",type:"upload"},{key:"agmRegistrarTitle",label:"ชื่อตำแหน่งที่พิมพ์ในเอกสาร (ศาสนา)",type:"text",placeholder:"หัวหน้างานวัดผลและประเมินผล"},{key:"religionDeptHeadSource",label:"ชื่อหัวหน้ากลุ่มสาระในเอกสาร ปพ.5 (วิชาศาสนา)",type:"choice",options:[{value:"central",label:"ใช้หัวหน้ากลุ่มสาระกลาง"},{value:"subgroup",label:"ใช้หัวหน้ากลุ่มย่อยของครูผู้สอน"}],hint:"ใช้กับทั้งศาสนามัธยม (AGM) และศาสนาปวช. (AGMVOC) — หากเลือกหัวหน้ากลุ่มย่อยแต่ยังไม่พบกลุ่มของครู ระบบจะสำรองเป็นหัวหน้ากลุ่มสาระกลาง"}]:[]];return`
          <div class="flex gap-2 mb-5" id="school-subtabs">
            <button class="school-stab px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white" data-stab="samai">🏫 โรงเรียนสามัญ</button>
            <button class="school-stab px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50" data-stab="porwor">🎓 วิทยาลัยปวช</button>
          </div>
          <div id="school-samai">${C("samai",{name:"ชื่อโรงเรียน"}).map(d).join("")}</div>
          <div id="school-porwor" class="hidden">${C("porwor",{name:"ชื่อวิทยาลัย"}).map(d).join("")}</div>`}if(y==="prayer")return[b("ช่วงเวลาภาคเรียน",[{key:"semester_start",label:"วันเปิดภาคเรียน",type:"date",hint:"ใช้คำนวณสัปดาห์ปัจจุบันอัตโนมัติในระบบบันทึกละหมาด"},{key:"semester_end",label:"วันปิดภาคเรียน",type:"date"}]),b("การคำนวณคะแนนมาเรียน (วิชาศาสนา)",[{key:"attendanceScoreMode",label:"ตัวหารของคะแนนมาเรียน",type:"select",options:[{value:"recorded",label:"จำนวนคาบที่บันทึกนักเรียนคนนั้น (ค่าเดิม)"},{value:"total",label:"จำนวนคาบทั้งหมดในหน้าเช็คชื่อของห้อง"}],hint:'หลังเปลี่ยนค่า ต้องกดปุ่ม "เติมคะแนน" ใหม่เพื่อให้มีผลกับคะแนนใน ปพ.5'}])].join("");if(y==="contact")return[b("ช่องทางติดต่อ (แสดงในหน้าครูและนักเรียน)",[{key:"contactPhone",label:"เบอร์โทรศัพท์",type:"text",placeholder:"08x-xxx-xxxx"},{key:"contactLine",label:"LINE OA / LINE ID",type:"text",placeholder:"@lineid"},{key:"contactFacebook",label:"Facebook Page URL",type:"text",placeholder:"https://fb.com/..."},{key:"contactEmail",label:"อีเมลติดต่อ",type:"text",placeholder:"admin@school.ac.th"},{key:"contactOther",label:"ช่องทางอื่น",type:"text",placeholder:"แสดงข้อความตรงๆ เช่น Line OA: ชื่อ"}]),b("โควต้าการส่ง Feedback ถึงแอดมิน (ต่อคน/เดือน)",[{key:"feedbackQuotaTeacher",label:"จำนวนครั้งสูงสุด — ครู",type:"select",options:Array.from({length:15},(C,c)=>String(c+1)),hint:"ค่าเริ่มต้น 5 ครั้ง/เดือน — เมื่อครบโควต้า ระบบจะแนะนำให้ติดต่อผ่าน LINE OA ด้านบนแทน"},{key:"feedbackQuotaStudent",label:"จำนวนครั้งสูงสุด — นักเรียน",type:"select",options:Array.from({length:15},(C,c)=>String(c+1)),hint:"ค่าเริ่มต้น 3 ครั้ง/เดือน"}])].join("");if(y==="payment")return[b("บัญชีรับโอน",[{key:"paymentBankName",label:"ธนาคาร",type:"text",placeholder:"ธนาคารกสิกรไทย"},{key:"paymentAccountName",label:"ชื่อบัญชี",type:"text"},{key:"paymentAccountNo",label:"เลขที่บัญชี",type:"text",placeholder:"xxx-x-xxxxx-x"},{key:"paymentPromptpay",label:"เบอร์/เลข PromptPay",type:"text",placeholder:"08x-xxx-xxxx หรือ 1-xxxx-xxxxx-xx-x"}]),b("QR และหมายเหตุ",[{key:"paymentQrUrl",label:"QR Code PromptPay",type:"upload"},{key:"paymentNote",label:"หมายเหตุ",type:"text",placeholder:"เช่น โอนในวันทำการ จ-ศ 08:00-16:00"}])].join("");if(y==="package"){const c=Array.from({length:5},(D,I)=>{const R=I+1,A=`donationStickerImg${R}`,h=e[A]??"";return`
          <div class="flex items-center gap-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
            <div class="flex-shrink-0 w-16 h-16 rounded-xl border-2 border-amber-200 flex items-center justify-center overflow-hidden">
              ${h?`<img src="${h}" class="w-full h-full object-contain" id="sticker-prev-${R}" />`:`<span id="sticker-prev-${R}" class="text-2xl text-gray-300">🏅</span>`}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-amber-900 mb-1">สติกเกอร์ระดับ ${R}</p>
              <label class="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-amber-300 text-xs font-semibold text-amber-700 bg-white hover:bg-amber-50 transition shadow-sm">
                📁 อัปโหลด PNG
                <input type="file" accept="image/png" class="hidden pkg-sticker-upload" data-skey="${A}" data-n="${R}" />
              </label>
              ${h?`<button type="button" class="ml-2 text-xs text-red-400 hover:text-red-600 pkg-sticker-clear" data-skey="${A}" data-n="${R}">ลบ</button>`:""}
              <p class="text-[10px] text-amber-500 mt-1">บังคับไฟล์ PNG เท่านั้น — URL นี้สามารถนำไปใส่ในคอลัมน์สติกเกอร์ด้านล่างได้</p>
              <input type="hidden" id="cfg-${A}" value="${h}" />
              ${h?`<p class="text-[10px] text-gray-400 mt-0.5 break-all font-mono">${h}</p>`:""}
            </div>
          </div>`}).join(""),v=[{id:"quota",label:"🏆 โควตา / โหมด"},{id:"donation",label:"🎁 Donation"},{id:"popup",label:"💬 ข้อความ Popup"},{id:"legacy",label:"🔧 โหมดเดิม"}],O={quota:[b("การแจ้งเตือนก่อนเข้าสอน",[{key:"notifyBeforeMinutes",label:"แจ้งเตือนก่อนเข้าสอนกี่นาที",type:"text",placeholder:"10",hint:"ระบบจะแจ้งเตือน browser ก่อนถึงเวลาสอนตามจำนวนนาทีที่กำหนด (ต้องเชื่อมโยงตารางสอนก่อน)"}]),b("โหมดระบบโควตา",[{key:"quotaMode",label:"โหมดเมื่อครูครบโควตา",type:"select",options:[{value:"payment",label:"โหมดเดิม — ซื้อแพ็กเกจ (รายห้อง / เหมาเทอม)"},{value:"school_sponsored",label:"โหมดใหม่ — โรงเรียนสนับสนุน + เชิญโดเนท"}],hint:"เลือกพฤติกรรมของระบบเมื่อครูใช้งานครบโควตาฟรี"},{key:"freeClassQuota",label:"โควตาห้องฟรี (ห้อง)",type:"text",placeholder:"3"}]),b("โควตาทดลองใช้งานฟรี (สำหรับครูทั่วไป)",[{key:"freeAttendanceScanLimit",label:"สแกน QR เช็คชื่อรายคาบ (ครั้ง/สัปดาห์)",type:"text",placeholder:"2",hint:"จำนวนครั้งต่อสัปดาห์ที่ครูทั่วไปสามารถใช้กล้องสแกน QR Code เช็คชื่อได้ (ค่าเริ่มต้นคือ 2)"},{key:"freeRandomPickerLimit",label:"สุ่มรายชื่อ วงล้อ และจัดกลุ่ม (ครั้ง/เดือน)",type:"text",placeholder:"10",hint:"จำนวนครั้งต่อเดือนที่ครูทั่วไปสามารถใช้สุ่มรายชื่อ วงล้อ และจัดกลุ่มได้ (ค่าเริ่มต้น 10 ครั้ง)"},{key:"freeTimerLimit",label:"จับเวลาเต็มจอ (ครั้งตลอดชีพ)",type:"text",placeholder:"1",hint:"จำนวนครั้งทั้งหมดที่ครูทั่วไปสามารถทดลองใช้ฟีเจอร์จับเวลาเต็มจอได้ (ค่าเริ่มต้นคือ 1)"},{key:"freeDashboardLimit",label:"เข้าดูแดชบอร์ดห้องเรียน (ครั้ง/สัปดาห์)",type:"text",placeholder:"0",hint:"จำนวนครั้งต่อสัปดาห์ที่ครูทั่วไปสามารถเข้าดูหน้า Dashboard ได้ (ใส่ 0 หรือเว้นว่างเพื่อไม่ให้ดูฟรีเลย)"},{key:"freePromptAiLimit",label:"สร้าง Prompt AI (ครั้งตลอดชีพ)",type:"text",placeholder:"1",hint:"จำนวนครั้งทั้งหมดที่ครูทั่วไปสามารถทดลองสร้าง Prompt AI ได้ (ค่าเริ่มต้นคือ 1)"},{key:"quizFreeStartLimit",label:"เริ่มสอบจริงในระบบ Quiz (ครั้งตลอดชีพ)",type:"text",placeholder:"2",hint:'จำนวนครั้งทั้งหมดที่ครูทั่วไปสามารถกด "เริ่มสอบ" ให้นักเรียนทำจริงได้ (ค่าเริ่มต้นคือ 2) — สร้างคลังข้อสอบ/ตั้งค่า/ทดลองทำเองไม่จำกัดเสมอ นับจากบัญชีจริง ไม่ใช่ localStorage เหมือนโควตาอื่นในหมวดนี้'}])].join(""),donation:[b("การแสดงผล",[{key:"donationPromoEnabled",label:"แสดง Popup โปรโมตสิทธิ์ผู้สนับสนุน",type:"toggle",hint:"เปิด = ครูที่ยังไม่โดเนทจะเห็น popup โปรโมตอัตโนมัติ (suppressed 14 วัน)"}]),b("ยอดและปุ่มลัด",[{key:"donationMinAmount",label:"ยอดโดเนทขั้นต่ำ (บาท)",type:"text",placeholder:"99",hint:"ครูต้องระบุยอดอย่างน้อยเท่านี้จึงสร้าง QR Code ได้"},{key:"donationAmountStep",label:"ช่วงเพิ่มราคาปุ่มลัด (บาท)",type:"text",placeholder:"50",hint:"เช่น 50 = ปุ่มลัดจะแสดง 99, 149, 199, 249 เมื่อขั้นต่ำเป็น 99"},{key:"donationQuickCount",label:"จำนวนปุ่มราคาลัด",type:"text",placeholder:"4",hint:"แนะนำ 4 ปุ่ม เพื่อให้พอดีกับหน้าจอมือถือ"}]),b("การ์ดขอบคุณ",[{key:"donationThankYouCard",label:"ข้อความในการ์ดขอบคุณ",type:"textarea",rows:6,placeholder:`❤️ ขอบคุณจากใจครับคุณครู

คุณครูคือหนึ่งในผู้สนับสนุนส่วนน้อยมาก ๆ ที่มองเห็นคุณค่าของระบบ ปพ.5 ออนไลน์...`,hint:"เว้นว่างไว้เพื่อใช้ข้อความ default — ระบบจะต่อท้ายด้วยรายการฟีเจอร์พิเศษโดยอัตโนมัติ"}]),`<div class="mb-6 space-y-2">
              <p class="text-xs font-bold text-indigo-500 uppercase tracking-widest pb-2 border-b border-gray-100">ดูตัวอย่างการ์ดขอบคุณ</p>
              <p class="text-xs text-gray-400 mb-2">เลือกระดับที่ต้องการดูตัวอย่าง ระบบจะอ่านค่าปัจจุบันใน form</p>
              <div class="grid grid-cols-2 gap-2" id="tier-preview-btns">
                ${[1,2,3,4,5].map(D=>`
                <button type="button" class="tier-preview-btn py-2 px-3 rounded-xl border-2 border-amber-200 text-amber-700 text-xs font-semibold hover:bg-amber-50 transition flex items-center justify-center gap-1.5" data-tier="${D}">
                  👁️ ระดับ ${D}
                </button>`).join("")}
              </div>
            </div>`,(()=>{const D=String(e.donationSpecialFeatures??"").trim(),R=D?D.split(`
`).filter(Boolean).map(m=>{const E=m.split("|").map(w=>w.trim());return{icon:E[0]||"✨",text:E[1]||"",minTier:parseInt(E[2])||1}}):[["🌱","สติกเกอร์/ตราประจำระดับผู้สนับสนุน",1],["📣","ประกาศในห้องเรียนสำหรับนักเรียน",1],["✍️","ระบบสร้าง Prompt เฉพาะครั้งสอนสำหรับใช้กับ AI ส่วนตัว",3],["📊","Dashboard วิเคราะห์ภาพรวมห้องเรียน",2],["🤖","AI ช่วยสร้างแผนการสอน 1 หน้า รายครั้ง",3],["🧭","AI วางไกด์ไลน์การสอนรายคาบแบบจับเวลา",4],["⚡","Early Access ฟีเจอร์ใหม่ก่อนใคร",5],["📲","แจ้งเตือนอัตโนมัติ Telegram/LINE",5],["🎲","สุ่มรายชื่อนักเรียน/แบ่งกลุ่มนักเรียน",1],["👑","Smart Classroom — หน้าควบคุมขณะสอนสด รวมเครื่องมือทั้งหมด",4],["✨","ดึงข้อมูลการมาเรียนในระบบดูแลในคลิกเดียว",2],["💬","แชทครูผู้สนับสนุน — คุยตรงกับแอดมิน/ครูโดเนทคนอื่นแบบเรียลไทม์",1],["🙋","มอบหมายหัวหน้า/รองหัวหน้าห้องเช็คชื่อแทนครูได้ไม่จำกัดห้อง",3]].map(([m,E,w])=>({icon:m,text:E,minTier:w})),A=["#22C55E","#A855F7","#F59E0B","#3B82F6","#D4A017"],h=(m,E)=>E?`border:2px solid ${A[m-1]};color:${A[m-1]};background:#fff;font-weight:700`:"border:2px solid #e5e7eb;color:#d1d5db;background:#fff",g=(m,E)=>`
                <div class="feat-row flex items-center gap-2 p-2 bg-gray-50 rounded-xl" data-idx="${E}" data-min-tier="${m.minTier}">
                  <input type="text" class="feat-icon w-10 text-center text-lg border border-gray-200 rounded-lg py-1 bg-white"
                    value="${m.icon}" placeholder="🏅" maxlength="4" />
                  <input type="text" class="feat-text flex-1 text-sm border border-gray-200 rounded-lg px-2 py-1 bg-white min-w-0"
                    value="${m.text}" placeholder="ชื่อฟีเจอร์" />
                  <div class="flex gap-1 flex-shrink-0">
                    ${[1,2,3,4,5].map(w=>`
                    <button type="button" class="feat-tier-btn w-7 h-7 rounded-lg flex items-center justify-center text-xs transition cursor-pointer"
                      style="${h(w,m.minTier===w)}" data-n="${w}" title="ระดับ ${w}">${w}</button>`).join("")}
                  </div>
                  <button type="button" class="feat-del text-red-300 hover:text-red-500 text-lg flex-shrink-0" title="ลบ">✕</button>
                </div>`;return`
              <div class="mb-6">
                <p class="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3 pb-2 border-b border-gray-100">ฟีเจอร์พิเศษสำหรับผู้โดเนท</p>
                <p class="text-xs text-gray-400 mb-3">กำหนดว่าแต่ละฟีเจอร์ต้องเป็นระดับอะไรขึ้นไปถึงจะปลดล็อก — ระดับ 1 = ทุกคนที่โดเนทได้เลย</p>
                <div id="feat-editor" class="space-y-2 mb-3">
                  ${R.map((m,E)=>g(m,E)).join("")}
                </div>
                <button type="button" id="feat-add"
                  class="w-full py-2 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-400 hover:border-indigo-300 hover:text-indigo-500 transition">
                  + เพิ่มฟีเจอร์
                </button>
                <!-- hidden input ที่ save handler จะอ่าน -->
                <input type="hidden" data-key="donationSpecialFeatures" id="cfg-donationSpecialFeatures"
                  value="${(e.donationSpecialFeatures??"").replace(/"/g,"&quot;")}" />
              </div>`})(),b("Gemini API Keys สำหรับฟีเจอร์ผู้สนับสนุน",[{key:"donationGeminiKey1",label:"API Key หลัก (ลำดับ 1)",type:"password",placeholder:"AIza...",hint:"ระบบจะใช้ key นี้ก่อน ถ้าหมด quota หรือ error จะข้ามไป key ถัดไปอัตโนมัติ"},{key:"donationGeminiKey2",label:"API Key สำรอง (ลำดับ 2)",type:"password",placeholder:"AIza..."},{key:"donationGeminiKey3",label:"API Key สำรอง (ลำดับ 3)",type:"password",placeholder:"AIza..."},{key:"donationGeminiKey4",label:"API Key สำรอง (ลำดับ 4)",type:"password",placeholder:"AIza..."},{key:"donationGeminiModel",label:"Gemini Model",type:"text",placeholder:"gemini-2.5-flash",hint:"เว้นว่างเพื่อใช้ gemini-2.5-flash (แนะนำ)"}]),`<div class="mb-6">
              <p class="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-4 pb-2 border-b border-gray-100">อัปโหลดรูปสติกเกอร์ (PNG เท่านั้น)</p>
              <div class="space-y-3">${c}</div>
            </div>`,b("ระดับตรา/สติกเกอร์ผู้สนับสนุน",[{key:"donationStickerTiers",label:"ตั้งค่าระดับ (textarea)",type:"textarea",rows:6,placeholder:`99|☕|ผู้สนับสนุนเริ่มต้น|ขอบคุณที่ช่วยเติมแรงพัฒนาระบบ
149|🌱|ผู้สนับสนุนอบอุ่น|ช่วยให้ระบบเติบโตต่อได้เรื่อยๆ
199|⭐|ผู้สนับสนุนพิเศษ|สนับสนุนการทำฟีเจอร์ใหม่ๆ
249|💎|ผู้สนับสนุนใจดีมาก|เป็นแรงหนุนสำคัญของระบบนี้`,hint:"รูปแบบ: ยอดขั้นต่ำ|สติกเกอร์หรือ URL รูป|ชื่อระดับ|คำอธิบาย|#สีขอบ เช่น #f59e0b — สีขอบจะเรืองแสงบนการ์ดครูตามสีที่กำหนด"}]),b("👑 หน้าอธิบายฟีเจอร์ Smart Classroom",[{key:"smartClassroomLandingTitle",label:"หัวข้อหลัก",type:"text",placeholder:"Smart Classroom — หน้าควบคุมขณะสอนสด"},{key:"smartClassroomLandingDesc",label:"คำอธิบาย",type:"textarea",rows:5,placeholder:"รวมเช็คชื่อ จับเวลา สุ่มรายชื่อ Hall Pass เปิดควิซสด และอีกมากมาย ไว้จอเดียว...",hint:'ข้อความนี้จะแสดงในหน้าอธิบายฟีเจอร์ก่อนครูกด "เริ่มใช้งาน"'},{key:"smartClassroomLandingImg1",label:"รูปภาพประกอบ 1",type:"upload"},{key:"smartClassroomLandingImg2",label:"รูปภาพประกอบ 2",type:"upload"},{key:"smartClassroomLandingImg3",label:"รูปภาพประกอบ 3",type:"upload"}])].join(""),popup:[b("ข้อความใน Popup โหมดใหม่",[{key:"sponsoredHeaderTitle",label:"หัวข้อหลัก",type:"text",placeholder:"ขอบคุณที่ไว้วางใจใช้ระบบนี้ครับ"},{key:"sponsoredBoxTitle",label:"หัวข้อกล่องสีเขียว",type:"text",placeholder:"🏫 คุณโรงเรียนฯ ดูแลคุณครูแล้ว"},{key:"sponsoredBoxBody",label:"ข้อความในกล่องสีเขียว",type:"textarea",rows:3,placeholder:"ท่านผู้อำนวยการได้เปิดสิทธิ์ให้คุณครูทุกท่านใช้ได้ไม่จำกัดวิชา..."},{key:"sponsoredDonateBtn",label:"ข้อความปุ่มโดเนท (หลัก)",type:"text",placeholder:"☕ ขอบคุณผู้พัฒนาด้วยกาแฟสักแก้ว"},{key:"sponsoredDonateSub",label:"ข้อความปุ่มโดเนท (รอง)",type:"text",placeholder:"ถ้าระบบนี้ช่วยงานคุณครูได้บ้าง"},{key:"sponsoredAccessBtn",label:"ข้อความปุ่มรับสิทธิ์",type:"text",placeholder:"✨ รับของขวัญจากโรงเรียนเลย"},{key:"sponsoredFooter",label:"ข้อความด้านล่าง",type:"text",placeholder:"ไม่ว่าจะกดปุ่มไหน คุณครูได้ใช้งานไม่จำกัดเหมือนกันเลยครับ 🙏"}])].join(""),legacy:[b("โควตาและราคา (โหมดเดิม)",[{key:"pricePerClass",label:"ราคาเพิ่มรายห้อง (บาท)",type:"text",placeholder:"49"},{key:"priceSemester",label:"ราคาแพ็กเกจเหมาทั้งเทอม (บาท)",type:"text",placeholder:"299"}]),b("คำอธิบายแพ็กเกจ (แสดงในหน้าซื้อของครู)",[{key:"pkgPerClassDesc",label:"คำอธิบายรายห้อง",type:"text",placeholder:"เพิ่มห้องเรียนได้ 1 ห้อง"},{key:"pkgSemesterDesc",label:"คำอธิบายเหมาทั้งเทอม",type:"text",placeholder:"ไม่จำกัดห้องตลอดภาคเรียน"}])].join("")},P="quota";return`
          <div class="flex gap-2 mb-5 flex-wrap" id="pkg-subtabs">
            ${v.map(D=>`
            <button class="pkg-stab px-4 py-2 rounded-xl text-sm font-semibold transition
              ${D.id===P?"bg-indigo-600 text-white":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}"
              data-pstab="${D.id}">${D.label}</button>`).join("")}
          </div>
          ${v.map(D=>`
          <div id="pkg-panel-${D.id}" ${D.id!==P?'class="hidden"':""}>
            ${O[D.id]??""}
          </div>`).join("")}`}if(y==="student")return[b("การแสดงข้อมูลในหน้าจัดการนักเรียนของครู",[{key:"showStudentHouseColor",label:"แสดงคอลัมน์ประจำสี",type:"toggle"},{key:"showStudentSportsShirtSize",label:"แสดงคอลัมน์ไซด์เสื้อกีฬาสี",type:"toggle"}]),b("QR Code นักเรียน (เช็คชื่อละหมาด)",[{key:"studentQrDailyLimit",label:"จำกัดจำนวนครั้งที่สร้างต่อวัน",type:"text",placeholder:"เช่น 3",description:"ระบุจำนวนครั้งสูงสุดที่อนุญาตให้นักเรียนกดสร้าง QR Code ต่อวัน (ค่าเริ่มต้นคือ 3 ครั้ง)"},{key:"studentQrExpirySeconds",label:"อายุการใช้งานของ QR Code (วินาที)",type:"text",placeholder:"เช่น 60",description:"ระบุเวลาหมดอายุของ QR Code หน่วยเป็นวินาที (ค่าเริ่มต้นคือ 60 วินาที)"}]),b("ออก QR Code ใหม่ (กรณีทำหาย/ชำรุด)",[{key:"qrReissueFee",label:"ค่าธรรมเนียมออกใหม่ (บาท)",type:"text",placeholder:"เช่น 5",description:"จำนวนเงินที่แสดงในใบเสร็จตอนครูออก QR Code ใหม่ให้นักเรียน (ค่าเริ่มต้นคือ 5 บาท)"},{key:"qrReissueDoneMessage",label:"ข้อความแจ้งนักเรียนตอนทำเสร็จแล้ว",type:"text",placeholder:"ทำบัตร QR Code ให้เรียบร้อยแล้วครับ มารับได้ที่ห้องปกครอง",description:'ข้อความที่จะส่งกลับเข้าแท็บ "ประวัติของฉัน" ของนักเรียนอัตโนมัติ ทันทีที่แอดมิน/ครูกด "ทำเสร็จแล้ว" ในแท็บคำขอใหม่ (ค่าเริ่มต้น: มารับได้ที่ห้องปกครอง)'}]),b("ตัวเลือกบังคับเกรด (คอลัมน์บังคับเกรดในหน้าคะแนน)",[{key:"forceGradeOptions",label:"รายการเกรด (คั่นด้วยจุลภาค)",type:"text",placeholder:"เช่น 0,ร,มส,มผ",description:"ค่าเริ่มต้น: 0,ร,มส,มผ — ครูจะเห็นเป็นตัวเลือกเมื่อกดบังคับเกรดนักเรียน"}]),b("ซิงก์ฐานข้อมูลนักเรียนจาก Google Sheet",[{key:"studentSyncSheetId",label:"Google Sheet ID / URL แหล่งข้อมูลนักเรียน",type:"text",placeholder:"วาง ID หรือ URL ของ Google Sheet"},{key:"studentSyncTabName",label:"ชื่อแท็บข้อมูลนักเรียน",type:"text",placeholder:"เช่น students หรือ ชื่อนักเรียน"},{key:"studentSyncHeaderRow",label:"แถวหัวตาราง",type:"text",placeholder:"1"}]),`<div class="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <p class="text-sm font-semibold text-emerald-900">ซิงก์รายสัปดาห์</p>
              <p class="text-xs text-emerald-700 mt-1 leading-relaxed">
                ปุ่มนี้ตรวจสอบรายชื่อก่อนยืนยันอัปเดตทันที ใช้แหล่งข้อมูลเดียวกับรอบรายสัปดาห์ ซึ่งตั้ง trigger ใน Apps Script ที่ฟังก์ชัน <span class="font-mono">runWeeklyStudentSync</span>
              </p>
            </div>
            <button id="btn-download-student-sync-template" type="button"
              class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold hover:bg-emerald-50 shadow-sm whitespace-nowrap">
              ⬇️ ดาวน์โหลดเท็มเพลท
            </button>
          </div>
          <p class="text-xs text-emerald-700 mt-1 leading-relaxed">
            นำไฟล์เท็มเพลทไปเปิดด้วย Google Sheets แล้วใช้ชีทนั้นเป็นแหล่งซิงก์ได้เลย
          </p>
          <button id="btn-sync-students-now" type="button"
            class="mt-3 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm">
            🔄 ซิงก์นักเรียนตอนนี้
          </button>
        </div>
        <p id="student-sync-status" role="status" aria-live="polite" class="mt-3 text-sm break-words"></p>
        <div id="student-sync-log-section" class="mt-3 rounded-2xl border border-gray-100 bg-white p-4 hidden">
          <p class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">ประวัติการซิงก์ล่าสุด</p>
          <div id="student-sync-log-content" class="text-sm text-gray-700 space-y-2"></div>
        </div>`].join("");if(y==="sync"){const C=[["classInfoSubjectNameCell","ชื่อรายวิชา"],["classInfoSubjectCodeCell","รหัสวิชา"],["classInfoCreditCell","หน่วยกิต"],["classInfoGradeCell","ชั้นเรียน"],["classInfoHeadStudentCell","หัวหน้าห้อง"],["classInfoDay1Cell","วันสอนคาบ 1"],["classInfoDay2Cell","วันสอนคาบ 2"],["classInfoDay3Cell","วันสอนคาบ 3"],["classInfoDay4Cell","วันสอนคาบ 4"],["classInfoDay5Cell","วันสอนคาบ 5"],["classInfoDay6Cell","วันสอนคาบ 6"],["classInfoTeacherNameCell","ครูผู้สอน"],["classInfoTeacherPhoneCell","เบอร์ติดต่อ"],["classInfoDeptCell","กลุ่มสาระ"],["classInfoHeadDeptCell","หัวหน้าหมวด"]];return`
          ${d({key:"centralGasUrl",label:"Central GAS URL",type:"text",placeholder:"https://script.google.com/macros/s/...",hint:"Deploy ครั้งเดียว ใช้ร่วมกันทุก Sync ในระบบ"})}
          <div class="rounded-xl border border-amber-100 bg-amber-50 p-3 text-xs text-amber-800 mb-4">การตั้งค่าโฟลเดอร์ Drive สำหรับจัดเก็บแผนเป็นการตั้งค่าส่วนตัวของครูแต่ละคนและแต่ละภาคเรียน ให้ตั้งค่าได้จากหน้าศูนย์ส่ง/จัดเก็บแผนรายสัปดาห์ในหน้ารายวิชา</div>
          ${d({key:"classInfoTab",label:"ชื่อแท็บข้อมูลรายวิชาในชีทครู",type:"text",placeholder:"ข้อมูลรายวิชา"})}
          <p class="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-3 pb-2 border-b border-gray-100">ตำแหน่ง Cell ข้อมูลในชีทครู</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            ${C.map(([c,v])=>{const O=e[c]??"";return`<div class="bg-gray-50 rounded-xl p-3 border border-gray-100">
                <p class="text-[10px] font-semibold text-gray-500 mb-1.5">${v}</p>
                <input type="text" id="cfg-${c}" data-key="${c}" value="${O}"
                  placeholder="A1" class="w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-center font-mono focus:outline-none focus:ring-2 focus:ring-indigo-200 bg-white" />
              </div>`}).join("")}
          </div>`}return y==="template"?[b("",[{key:"pp5PreviewEditEnabled",label:"ให้ครูแก้ไขข้อความในหน้าพรีวิว ปพ.5 ได้",type:"toggle",hint:'เปิดแล้วครูจะมีปุ่ม "✏️ แก้ไขข้อความ" ในหน้าพรีวิวเอกสาร แก้ได้เฉพาะตอนดู/พิมพ์ครั้งนี้ ไม่มีผลกับข้อมูลจริงในระบบ'}]),`<p class="text-xs text-gray-400 mb-5">ใส่ Google Drive File ID ของไฟล์ต้นแบบ ปพ.5 แต่ละประเภท</p>
        ${So.map(C=>d({key:C.key,label:`${C.category} — ${C.label}`,type:"text",placeholder:C.defaultId,hint:`default: ${C.defaultId}`})).join("")}`].join(""):y==="phrases"?Id():y==="schedule"?[b("การแสดงผลตาราง",[{key:"hasFriday",label:"เปิดสอนวันศุกร์",type:"toggle",hint:"เปิดเพื่อแสดงคอลัมน์วันศุกร์ในตารางสอนครู"}]),b("AI วิเคราะห์ตาราง (Gemini)",[{key:"scheduleVisionEnabled",label:"เปิดฟีเจอร์วิเคราะห์รูปตาราง",type:"toggle"},{key:"geminiApiKey",label:"Fallback Key ลำดับ 1 (หลัก)",type:"password",hint:"ใช้เมื่อกลุ่มสาระไม่มี key ของตัวเอง — ถ้าถูกระงับระบบจะสลับไป Key ลำดับถัดไปอัตโนมัติ"},{key:"geminiApiKey2",label:"Fallback Key ลำดับ 2",type:"password"},{key:"geminiApiKey3",label:"Fallback Key ลำดับ 3",type:"password"},{key:"geminiApiKey4",label:"Fallback Key ลำดับ 4",type:"password"},{key:"geminiApiKey5",label:"Fallback Key ลำดับ 5",type:"password"},{key:"geminiModel",label:"Gemini Model",type:"text",placeholder:"gemini-2.5-flash"}]),b("Gemini API Key แยกต่อกลุ่มสาระ",p.length?p.map(C=>({key:`geminiKey_${C}`,label:`Key กลุ่มสาระ ${C}`,type:"password",hint:`ครูที่มี dept = ${C} จะใช้ key นี้โดยอัตโนมัติ`})):[{key:"geminiKey_MATH",label:"Key กลุ่มสาระ MATH (ตัวอย่าง)",type:"password"}])].join(""):y==="council"?[b("การแสดงผล",[{key:"council_visible_to_all",label:'แสดงเมนู "ระบบสภานักเรียน" ให้ทุกคนเห็น',type:"toggle",hint:'ปิดแล้วจะมีแค่แอดมิน หรือครูที่ได้รับมอบหมายเป็นแอดมิน (is_also_admin) เท่านั้นที่เห็นเมนูและเข้าหน้า council.html ได้ นักเรียนและครูทั่วไปจะไม่เห็นเมนูนี้เลย ยกเว้นรหัสนักเรียนที่ใส่ไว้ในช่อง "รหัสนักเรียนที่ให้ทดสอบได้" ด้านล่าง'},{key:"council_test_student_codes",label:"รหัสนักเรียนที่ให้ทดสอบได้ (แม้ปิดข้างบน)",type:"textarea",rows:3,placeholder:"เช่น 25541, 23823 หรือขึ้นบรรทัดใหม่ทีละคน",hint:'ใส่รหัสนักเรียนคั่นด้วยจุลภาคหรือขึ้นบรรทัดใหม่ — นักเรียนรหัสเหล่านี้จะเห็นเมนู "ระบบสภานักเรียน" และเข้าใช้งานได้จริง (สมัครได้จริง) แม้ปิดสวิตช์ด้านบนไว้ ใช้สำหรับทดสอบระบบก่อนเปิดให้ทุกคน'}])].join(""):""};let f="general";_e(`<div class="max-w-4xl mx-auto animate-fade">
      <!-- Tab bar -->
      <div class="flex gap-1 overflow-x-auto pb-1 mb-6 scrollbar-hide" id="cfg-tabbar">
        ${a.map(y=>`
          <button class="cfg-tab flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition whitespace-nowrap
            ${y.id===f?"bg-indigo-600 text-white shadow":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}"
            data-tab="${y.id}">
            <span>${y.icon}</span><span class="hidden sm:inline">${y.label}</span>
          </button>`).join("")}
      </div>
      <!-- Panel -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8" id="cfg-panel">
        <div id="cfg-panel-inner"></div>
        <div class="border-t border-gray-100 pt-5 mt-6 flex items-center justify-between">
          <p class="text-xs text-gray-400" id="cfg-save-hint"></p>
          <button id="cfg-save-btn" class="btn-primary px-8 py-2.5 text-white text-sm font-semibold rounded-xl shadow">
            บันทึก
          </button>
        </div>
      </div>
    </div>`);const x=y=>{var te,ge;f=y,document.querySelectorAll(".cfg-tab").forEach(B=>{const J=B.dataset.tab===y;B.className=`cfg-tab flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition whitespace-nowrap ${J?"bg-indigo-600 text-white shadow":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`});const b=u(y),C=document.getElementById("cfg-panel-inner");b instanceof Promise?(C.innerHTML='<div style="padding:24px;text-align:center;color:#9ca3af;">⏳ กำลังโหลด...</div>',b.then(B=>{C.innerHTML="",B instanceof Element?C.appendChild(B):C.innerHTML=B??""})):b instanceof Element?(C.innerHTML="",C.appendChild(b)):C.innerHTML=b??"",document.getElementById("cfg-save-hint").textContent="";const c=document.getElementById("btn-create-full-backup"),v=document.getElementById("btn-reset-full-backup"),O=document.getElementById("full-backup-status"),P=document.getElementById("full-backup-progress-wrap"),D=document.getElementById("full-backup-progress-label"),I=document.getElementById("full-backup-progress-detail"),R=document.getElementById("full-backup-progress-bar"),A=document.getElementById("full-backup-progress-note"),h=document.getElementById("btn-create-term-backup"),g=document.getElementById("btn-resume-term-backup"),m=document.getElementById("btn-clear-term-backup"),E=document.getElementById("term-backup-status"),w=document.getElementById("term-backup-progress-wrap"),$=document.getElementById("term-backup-progress-label"),L=document.getElementById("term-backup-progress-count"),N=document.getElementById("term-backup-progress-bar"),M=async B=>{if(!B&&!confirm("สร้างไฟล์สำรองเฉพาะข้อมูลการเข้าเรียนและคะแนนละหมาดของภาคเรียนปัจจุบันใช่หรือไม่?"))return;const J=B?null:yl(),Z=parseInt(e.academicYear??e.academic_year),G=parseInt(e.semester);let ee=B?"กำลังตรวจสอบจุดสำรองเดิม":"กำลังเริ่มสำรองข้อมูล";const Q=Date.now();let le=Q;h&&(h.disabled=!0),g&&(g.disabled=!0),m&&(m.disabled=!0),h&&(h.textContent=B?"⏳ กำลังทำสำรองต่อ...":"⏳ กำลังสำรองข้อมูลภาคเรียน..."),w==null||w.classList.remove("hidden"),$&&($.textContent=ee),L&&(L.textContent=""),!B&&N&&(N.style.width="0%");const ce=setInterval(()=>{if(Date.now()-le<15e3||!E)return;const ie=Math.floor((Date.now()-Q)/1e3);E.textContent=`${ee} · ${ie.toLocaleString()} วินาที`},5e3);try{const ie=await Ll({saveTarget:J,resume:B,academicYear:Z,semester:G,onProgress:(ue,ye,ve)=>{ee=ue,le=Date.now(),E&&(E.textContent=ue),$&&($.textContent=`${ue}${(ve==null?void 0:ve.percent)!=null?` · ${ve.percent}%`:""}`),L&&(L.textContent=(ve==null?void 0:ve.totalRows)!=null?`${ve.completedRows.toLocaleString()}/${ve.totalRows.toLocaleString()} รายการ`:ye?`${ye.toLocaleString()} รายการ`:""),N&&(ve==null?void 0:ve.percent)!=null&&(N.style.width=`${Math.max(0,Math.min(100,ve.percent))}%`)}});window._latestTermBackupId=ie.backupId,h&&(h.disabled=!1),E&&(E.textContent=`สำเร็จ ${ie.academicYear}/${ie.semester} · เข้าเรียน ${ie.counts.attendances.toLocaleString()} · ละหมาด ${ie.counts.prayer_records.toLocaleString()} · ${(ie.byteSize/1024/1024).toFixed(1)} MB`),$&&($.textContent="ตรวจสอบและลงทะเบียนไฟล์สำรองสำเร็จ · 100%"),N&&(N.style.width="100%"),g==null||g.classList.add("hidden"),m==null||m.classList.add("hidden"),S("สำรองข้อมูลที่จะล้างก่อนขึ้นภาคเรียนสำเร็จ ✅","success")}catch(ie){E&&(E.textContent=(ie==null?void 0:ie.name)==="AbortError"?"ยกเลิกการเลือกตำแหน่งไฟล์ · ไม่มีข้อมูลถูกลบ":"สำรองข้อมูลภาคเรียนไม่สำเร็จ · ตรวจสอบข้อความผิดพลาดและเลือก “ทำสำรองต่อ” ได้"),S("สำรองข้อมูลภาคเรียนไม่สำเร็จ: "+pe(ie),"error");const ue=await ns(Z,G);g==null||g.classList.toggle("hidden",!ue),m==null||m.classList.toggle("hidden",!ue),h&&ue&&(h.disabled=!0,h.textContent="⏸ มีงานค้าง · ทำต่อหรือล้างก่อนเริ่มใหม่")}finally{if(clearInterval(ce),h){const ie=g&&!g.classList.contains("hidden");h.disabled=!!ie,h.textContent=ie?"⏸ มีงานค้าง · ทำต่อหรือล้างก่อนเริ่มใหม่":"⬇️ สำรองข้อมูลก่อนขึ้นภาคเรียน"}g&&(g.disabled=!1),m&&(m.disabled=!1)}};h&&!h.dataset.bound&&(h.dataset.bound="true",h.addEventListener("click",()=>M(!1))),g&&!g.dataset.bound&&(g.dataset.bound="true",g.addEventListener("click",()=>M(!0))),m&&!m.dataset.bound&&(m.dataset.bound="true",m.addEventListener("click",async()=>{const B=parseInt(e.academicYear??e.academic_year),J=parseInt(e.semester);if(confirm("ล้างเฉพาะจุดสำรองภาคเรียนที่ค้างในเบราว์เซอร์ใช่หรือไม่? ไฟล์ที่เลือกไว้จะไม่ถูกลบ"))try{await vl(B,J),g.classList.add("hidden"),m.classList.add("hidden"),h&&(h.disabled=!1),E&&(E.textContent="ล้างจุดสำรองค้างแล้ว · สามารถเริ่มไฟล์ใหม่ได้")}catch(Z){S("ล้างจุดสำรองค้างไม่สำเร็จ: "+pe(Z),"error")}})),g&&ns(parseInt(e.academicYear??e.academic_year),parseInt(e.semester)).then(B=>{g.classList.toggle("hidden",!B),m==null||m.classList.toggle("hidden",!B),h&&(h.disabled=!!B),h&&B&&(h.textContent="⏸ มีงานค้าง · ทำต่อหรือล้างก่อนเริ่มใหม่"),B&&E&&(E.textContent=`พบงานค้าง ${B.academicYear}/${B.semester} · ต่อจาก ${B.completedRows.toLocaleString()}/${B.totalRows.toLocaleString()} รายการ`)}).catch(B=>console.warn("อ่านจุดสำรองภาคเรียนไม่สำเร็จ:",B));let _=null,k=!1;const T=B=>{var Z;if(!P||!B)return;P.classList.remove("hidden");const J=Math.max(0,Math.min(100,Number(B.percent)||0));if(D&&(D.textContent=`ความคืบหน้าโดยประมาณ ${J}%`),R&&(R.style.width=`${J}%`,(Z=R.parentElement)==null||Z.setAttribute("aria-valuenow",String(J))),I){const G=B.tableCount?`ตาราง ${Math.min(B.tableIndex+1,B.tableCount).toLocaleString()}/${B.tableCount.toLocaleString()}`:"",ee=B.estimatedTotalRows?`ข้อมูลประมาณ ${B.completedRows.toLocaleString()}/${B.estimatedTotalRows.toLocaleString()} รายการ`:"";I.textContent=[G,ee].filter(Boolean).join(" · ")}A&&(B.storageCount>0&&B.percent>=90?A.textContent=`กำลังสำรองไฟล์ Storage ${B.storageIndex.toLocaleString()}/${B.storageCount.toLocaleString()}`:B.currentTableEstimate>0?A.textContent=`ตารางปัจจุบัน: ${B.currentTableRows.toLocaleString()}/${B.currentTableEstimate.toLocaleString()} รายการ (ตัวเลขโดยประมาณจากสถิติฐานข้อมูล)`:A.textContent="กำลังอ่านและเขียนข้อมูลเป็นช่วง ๆ สามารถสำรองต่อจากจุดล่าสุดได้หากการเชื่อมต่อหลุด")},z=async()=>{const B=await ca().catch(()=>null);if(_=B,k=!0,c&&(c.disabled=!1),v&&(v.classList.toggle("hidden",!B),v.disabled=!1),!!c){if(!B){c.textContent="⬇️ สำรองข้อมูลทั้งหมด";return}if(c.textContent="▶️ สำรองต่อจากจุดล่าสุด",O){const J=B.phase==="finalizing"?"กำลังตรวจสอบไฟล์สำรอง":B.phase==="storage"?`ไฟล์ Storage ${B.storageIndex.toLocaleString()}/${B.storageCount.toLocaleString()}`:`${B.tableName??"ตาราง"} ${B.tableIndex+1}/${B.tableCount}`;O.textContent=`พบงานสำรองที่หยุดไว้ · ${J}${B.phase==="storage"||B.phase==="finalizing"?"":` · ${B.rowOffset.toLocaleString()} รายการ`}`,T(B.progress)}}};c&&(c.disabled=!0),z(),c&&!c.dataset.bound&&(c.dataset.bound="true",c.addEventListener("click",async()=>{if(!k){S("กำลังตรวจงานสำรองค้าง กรุณารอสักครู่แล้วลองใหม่","info");return}if(!confirm("ยืนยันสร้างไฟล์สำรองข้อมูลทั้งหมดของระบบ? ไฟล์อาจมีข้อมูลส่วนบุคคลจำนวนมาก"))return;const B=_?null:bl();let J=Date.now();const Z=J;c.disabled=!0,v&&(v.disabled=!0),c.textContent="⏳ กำลังสำรองข้อมูลทั้งหมด...";let G=B?"กำลังเลือกตำแหน่งไฟล์สำรอง":"กำลังเตรียมรายการตาราง";O&&(O.textContent=G),T({percent:0,tableIndex:0,tableCount:0,completedRows:0,estimatedTotalRows:0,storageIndex:0,storageCount:0});const ee=setInterval(()=>{if(!O||Date.now()-J<15e3)return;const Q=Math.floor((Date.now()-Z)/1e3);O.textContent=`กำลังทำขั้นตอน: ${G} · ${Q.toLocaleString()} วินาที`},5e3);try{const Q=await Sl({saveTarget:B,onProgress:(le,ce,ie)=>{J=Date.now(),G=le,O&&(O.textContent=`${le}${ce?` · ${ce.toLocaleString()} รายการ`:""}`),T(ie)}});window._latestFullBackupId=Q.backupId;try{localStorage.setItem("pp5_latest_full_backup_id",Q.backupId??"")}catch{}O&&(O.textContent=`สำเร็จ: ${Q.fileName} · ${Math.round(Q.byteSize/1024/1024)} MB · ${Q.tableCount} ตาราง`),T({percent:100,tableIndex:Q.tableCount,tableCount:Q.tableCount,completedRows:0,estimatedTotalRows:0,storageIndex:0,storageCount:0}),S(`สำรองข้อมูลทั้งหมดสำเร็จ และ${Q.savedToDisk?"บันทึกไฟล์ลงดิสก์แล้ว":"ดาวน์โหลดไฟล์แล้ว"} ✅`,"success")}catch(Q){const le=await ca().catch(()=>null);_=le,O&&(O.textContent=(Q==null?void 0:Q.name)==="AbortError"?"ยกเลิกการเลือกตำแหน่งไฟล์ · ข้อมูลในฐานข้อมูลไม่ถูกเปลี่ยนแปลง":le?`หยุดไว้ชั่วคราว · กดปุ่มเดิมเพื่อสำรองต่อจาก ${le.tableName??"จุดล่าสุด"}`:"สำรองข้อมูลไม่สำเร็จ"),(Q==null?void 0:Q.code)==="BACKUP_FILE_MISSING"&&O&&(O.textContent="ไม่พบไฟล์เดิมแล้ว · กด “ล้างงานสำรองค้าง” แล้วเริ่มสำรองใหม่"),S("สำรองข้อมูลไม่สำเร็จ: "+pe(Q),"error")}finally{clearInterval(ee),c.disabled=!1;const Q=await ca().catch(()=>null);_=Q,k=!0,c.textContent=Q?"▶️ สำรองต่อจากจุดล่าสุด":"⬇️ สำรองข้อมูลทั้งหมด",v&&(v.classList.toggle("hidden",!Q),v.disabled=!1)}})),v&&!v.dataset.bound&&(v.dataset.bound="true",v.addEventListener("click",async()=>{if(confirm("ล้างเฉพาะงานสำรองค้างในเบราว์เซอร์ใช่หรือไม่? การทำงานนี้จะไม่ลบข้อมูลในฐานข้อมูลหรือไฟล์อื่น")){v.disabled=!0;try{await hl(),O&&(O.textContent="ล้างงานสำรองค้างแล้ว · กด “สำรองข้อมูลทั้งหมด” เพื่อเลือกตำแหน่งไฟล์ใหม่"),P&&P.classList.add("hidden"),c&&(c.textContent="⬇️ สำรองข้อมูลทั้งหมด"),v.classList.add("hidden"),S("ล้างงานสำรองค้างแล้ว สามารถเริ่มไฟล์ใหม่ได้ ✅","success")}catch(B){v.disabled=!1,S("ล้างงานสำรองค้างไม่สำเร็จ: "+pe(B),"error")}}}));const j=document.getElementById("full-backup-file"),F=document.getElementById("btn-restore-full-backup"),U=document.getElementById("full-restore-status");j&&F&&!j.dataset.bound&&(j.dataset.bound="true",j.addEventListener("change",()=>{var B,J;F.disabled=!((B=j.files)!=null&&B[0]),U&&(U.textContent=(J=j.files)!=null&&J[0]?`เลือกไฟล์: ${j.files[0].name}`:"")}),F.addEventListener("click",async()=>{var J;const B=(J=j.files)==null?void 0:J[0];if(B&&confirm("ยืนยันกู้คืนข้อมูลตามขอบเขตของไฟล์นี้? ระบบจะเพิ่มหรือปรับเฉพาะข้อมูลในไฟล์ และไม่ลบข้อมูลอื่น")){F.disabled=!0,F.textContent="⏳ กำลังกู้คืน...";try{const Z=await jl(B,{onProgress:(G,ee)=>{U&&(U.textContent=`${G} · ${ee.toLocaleString()} รายการ`)}});U&&(U.textContent=`กู้คืนสำเร็จ · SHA-256: ${Z.sha256.slice(0,16)}…`),S("กู้คืนข้อมูลจากไฟล์สำรองสำเร็จ ✅","success")}catch(Z){U&&(U.textContent="กู้คืนข้อมูลไม่สำเร็จ"),S("กู้คืนข้อมูลไม่สำเร็จ: "+pe(Z),"error")}finally{F.disabled=!1,F.textContent="♻️ กู้คืนจากไฟล์สำรอง"}}})),document.querySelectorAll(".cfg-choice").forEach(B=>{B.addEventListener("click",()=>{var G;const J=B.dataset.choiceKey,Z=document.getElementById(`cfg-${J}`);Z&&(Z.value=B.dataset.choiceValue),(G=B.parentElement)==null||G.querySelectorAll(".cfg-choice").forEach(ee=>{const Q=ee===B;ee.classList.toggle("border-indigo-500",Q),ee.classList.toggle("bg-indigo-50",Q),ee.classList.toggle("text-indigo-700",Q),ee.classList.toggle("border-gray-200",!Q),ee.classList.toggle("bg-white",!Q),ee.classList.toggle("text-gray-500",!Q)})})}),document.querySelectorAll("#cfg-panel-inner input[type=color]").forEach(B=>{B.addEventListener("input",()=>{const J=document.getElementById(`${B.id}-txt`);J&&(J.textContent=B.value)})});const W=document.getElementById("cfg-subjectVisuals"),ae=()=>{document.querySelectorAll('#cfg-panel-inner [data-subject-visual-row="true"]').forEach(B=>{var Q,le,ce,ie,ue;const J=(Q=B.dataset.subjectVisualOriginal)==null?void 0:Q.trim(),Z=((le=B.querySelector(".subject-visual-key"))==null?void 0:le.value.trim())||((ce=B.dataset.subjectVisualOriginal)==null?void 0:ce.trim()),G=(ie=B.querySelector(".subject-visual-value"))==null?void 0:ie.value.trim(),ee=(ue=B.dataset.imageUrl)==null?void 0:ue.trim();J&&J!==Z&&delete l[J],Z&&(G?l[Z]={type:"emoji",value:G.slice(0,8)}:ee?l[Z]={type:"image",value:ee}:delete l[Z])}),W&&(W.value=JSON.stringify(l))},X=B=>{var J,Z;B.querySelectorAll(".subject-visual-key, .subject-visual-value").forEach(G=>{G.addEventListener("input",()=>{ae();const ee=B.querySelector(".subject-visual-preview");ee&&G.classList.contains("subject-visual-value")&&G.value.trim()&&(ee.textContent=G.value.trim())})}),(J=B.querySelector(".subject-visual-remove"))==null||J.addEventListener("click",()=>{var ee;const G=(ee=B.querySelector(".subject-visual-key"))==null?void 0:ee.value.trim();G&&delete l[G],B.remove(),ae()}),(Z=B.querySelector(".subject-visual-upload"))==null||Z.addEventListener("change",async G=>{var ce,ie,ue;const ee=(ce=G.target.files)==null?void 0:ce[0];if(!ee)return;if(ee.type!=="image/png"){S("กรุณาเลือกไฟล์ PNG เท่านั้น","error"),G.target.value="";return}const Q=((ie=B.querySelector(".subject-visual-key"))==null?void 0:ie.value.trim())||((ue=B.dataset.subjectVisualOriginal)==null?void 0:ue.trim());if(!Q){S("กรุณาระบุคีย์ก่อนอัปโหลด เช่น code:ค33102","warning"),G.target.value="";return}const le=Q.replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,80)||`icon-${Date.now()}`;G.target.disabled=!0;try{const ye=await Ya(`subject-visuals/${le}`,ee);B.dataset.imageUrl=ye;const ve=B.querySelector(".subject-visual-value");ve&&(ve.value="");const Le=B.querySelector(".subject-visual-preview");Le&&(Le.innerHTML=`<img src="${Y(ye)}" alt="" class="w-full h-full object-contain" />`),ae(),S("อัปโหลดไอคอนรายวิชาสำเร็จ · กดบันทึกเพื่อใช้งาน","success")}catch(ye){S("อัปโหลดไอคอนไม่สำเร็จ: "+pe(ye),"error")}finally{G.target.disabled=!1,G.target.value=""}})};document.querySelectorAll('#cfg-panel-inner [data-subject-visual-row="true"]').forEach(X),(te=document.querySelector("[data-subject-visual-add]"))==null||te.addEventListener("click",()=>{var Z;const B=document.querySelector("[data-subject-visual-custom-list]");if(!B)return;const J=document.createElement("div");J.setAttribute("data-subject-visual-row","true"),J.className="rounded-2xl border border-gray-200 bg-gray-50/70 p-3",J.innerHTML=`<div class="flex flex-col sm:flex-row sm:items-center gap-3">
          <div class="subject-visual-preview flex-shrink-0 w-14 h-14 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-4xl overflow-hidden shadow-sm">✨</div>
          <div class="min-w-0 flex-1 space-y-1.5">
            <input type="text" class="subject-visual-key input-field w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" placeholder="เช่น code:ค33102 หรือ dept:MATH" />
            <input type="text" class="subject-visual-value input-field w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" maxlength="8" placeholder="ใส่อิโมจิ เช่น 🇹🇭 หรือ 📘" />
          </div>
          <label class="cursor-pointer inline-flex flex-shrink-0 items-center justify-center gap-2 px-3 py-2 rounded-xl border border-indigo-200 bg-white text-xs font-bold text-indigo-700 hover:bg-indigo-50 transition">📁 PNG<input type="file" accept="image/png" class="hidden subject-visual-upload" /></label>
          <button type="button" class="subject-visual-remove flex-shrink-0 px-2 py-2 rounded-xl text-xs text-red-500 hover:bg-red-50">ลบ</button>
        </div>`,B.appendChild(J),X(J),(Z=J.querySelector(".subject-visual-key"))==null||Z.focus()});const q=()=>{const J=[...document.querySelectorAll("#feat-editor .feat-row")].map(G=>{var ce,ie;const ee=((ce=G.querySelector(".feat-icon"))==null?void 0:ce.value.trim())||"✨",Q=((ie=G.querySelector(".feat-text"))==null?void 0:ie.value.trim())||"",le=G.dataset.minTier||"1";return Q?`${ee}|${Q}|${le}`:null}).filter(Boolean).join(`
`),Z=document.getElementById("cfg-donationSpecialFeatures");Z&&(Z.value=J)},V=["#22C55E","#A855F7","#F59E0B","#3B82F6","#D4A017"],ne=B=>{var J,Z,G;B.querySelectorAll(".feat-tier-btn").forEach(ee=>{ee.addEventListener("click",()=>{const Q=parseInt(ee.dataset.n);B.dataset.minTier=String(Q),B.querySelectorAll(".feat-tier-btn").forEach(le=>{const ce=parseInt(le.dataset.n);le.style.cssText=ce===Q?`border:2px solid ${V[ce-1]};color:${V[ce-1]};background:#fff;font-weight:700`:"border:2px solid #e5e7eb;color:#d1d5db;background:#fff"}),q()})}),(J=B.querySelector(".feat-icon"))==null||J.addEventListener("input",q),(Z=B.querySelector(".feat-text"))==null||Z.addEventListener("input",q),(G=B.querySelector(".feat-del"))==null||G.addEventListener("click",()=>{B.remove(),q()})};document.querySelectorAll("#feat-editor .feat-row").forEach(ne),(ge=document.getElementById("feat-add"))==null||ge.addEventListener("click",()=>{var G;const B=document.getElementById("feat-editor");if(!B)return;const J=B.children.length,Z=document.createElement("div");Z.className="feat-row flex items-center gap-2 p-2 bg-gray-50 rounded-xl",Z.dataset.idx=J,Z.dataset.minTier="1",Z.innerHTML=`
          <input type="text" class="feat-icon w-10 text-center text-lg border border-gray-200 rounded-lg py-1 bg-white" value="✨" placeholder="🏅" maxlength="4" />
          <input type="text" class="feat-text flex-1 text-sm border border-gray-200 rounded-lg px-2 py-1 bg-white" value="" placeholder="ชื่อฟีเจอร์" />
          <div class="flex gap-1 flex-shrink-0">
            ${[1,2,3,4,5].map(ee=>`
            <button type="button" class="feat-tier-btn w-7 h-7 rounded-lg flex items-center justify-center text-xs transition cursor-pointer"
              style="${ee===1?`border:2px solid ${V[0]};color:${V[0]};background:#fff;font-weight:700`:"border:2px solid #e5e7eb;color:#d1d5db;background:#fff"}"
              data-n="${ee}" title="ระดับ ${ee}">${ee}</button>`).join("")}
          </div>
          <button type="button" class="feat-del text-red-300 hover:text-red-500 text-lg flex-shrink-0" title="ลบ">✕</button>`,B.appendChild(Z),ne(Z),(G=Z.querySelector(".feat-text"))==null||G.focus()}),document.querySelectorAll(".pkg-stab").forEach(B=>{B.addEventListener("click",()=>{var Z;const J=B.dataset.pstab;document.querySelectorAll(".pkg-stab").forEach(G=>{G.className=`pkg-stab px-4 py-2 rounded-xl text-sm font-semibold transition ${G.dataset.pstab===J?"bg-indigo-600 text-white":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}),document.querySelectorAll('[id^="pkg-panel-"]').forEach(G=>G.classList.add("hidden")),(Z=document.getElementById(`pkg-panel-${J}`))==null||Z.classList.remove("hidden")})}),document.querySelectorAll(".pkg-sticker-upload").forEach(B=>{B.addEventListener("change",async J=>{const Z=J.target.files[0];if(!Z)return;if(Z.type!=="image/png"){S("กรุณาเลือกไฟล์ PNG เท่านั้น","error"),B.value="";return}const G=B.dataset.skey,ee=B.dataset.n;B.disabled=!0;try{const Q=await Ya(G,Z),le=document.getElementById(`cfg-${G}`);le&&(le.value=Q),await ke(G,Q);const ce=document.getElementById(`sticker-prev-${ee}`);if(ce){const ie=document.createElement("img");ie.src=Q,ie.className="w-full h-full object-contain",ce.replaceWith(ie),ie.id=`sticker-prev-${ee}`}S(`อัปโหลดสติกเกอร์ ${ee} สำเร็จ ✅`,"success")}catch(Q){S("อัปโหลดไม่สำเร็จ: "+pe(Q),"error")}finally{B.disabled=!1}})});const H=B=>{const J=String(B.donationStickerTiers??"").trim(),Z=parseInt(B.donationMinAmount??99)||99,G=parseInt(B.donationAmountStep??50)||50;return(J?J.split(`
`).filter(Boolean).map(le=>{const[ce,ie,ue,ye,ve]=le.split("|").map(Le=>Le.trim());return{amount:parseInt(ce)||0,sticker:ie||"🏅",title:ue||"",note:ye||"",color:ve||""}}).filter(le=>le.amount>0):[[49,"🌱","ครูผู้จุดประกาย","คุณครูจุดประกายให้ผมมีแรงเดินต่ออีกก้าว 🤝","#22C55E"],[99,"☕","ครูผู้ร่วมฝัน","คุณครูเดินร่วมทางกับผมในความฝันนี้ 💭","#A855F7"],[149,"🏅","ครูผู้ร่วมสร้าง","คุณครูเป็นส่วนหนึ่งที่ทำให้ระบบนี้เกิดขึ้นได้จริง 🌱","#F59E0B"],[199,"🐘","ครูผู้ร่วมขับเคลื่อน","คุณครูช่วยผลักดันให้ระบบนี้เดินหน้าต่อได้ 🌊","#3B82F6"],[249,"👑","ครูผู้ก่อตั้งร่วม","คุณครูคือเสาหลักที่ทำให้ระบบนี้ยืนหยัดได้ 🏛️","#D4A017"]].map(([le,ce,ie,ue,ye])=>({amount:le,sticker:ce,title:ie,note:ue,color:ye}))).sort((le,ce)=>le.amount-ce.amount).map((le,ce)=>{const ie=(B[`donationStickerImg${ce+1}`]??"").trim();return ie&&/^https?:\/\//.test(ie)?{...le,sticker:ie}:le})},K=B=>{const J=String(B.donationSpecialFeatures??"").trim(),Z=[["🏅","สติกเกอร์/ตราประจำระดับผู้สนับสนุน",1],["📣","ประกาศในห้องเรียนสำหรับนักเรียน",1],["✍️","ระบบสร้าง Prompt เฉพาะครั้งสอนสำหรับใช้กับ AI ส่วนตัว",1],["📊","Dashboard วิเคราะห์ภาพรวมห้องเรียน",2],["🤖","AI ช่วยสร้างแผนการสอน 1 หน้า รายครั้ง",2],["🧭","AI วางไกด์ไลน์การสอนรายคาบแบบจับเวลา",3],["⚡","Early Access ฟีเจอร์ใหม่ก่อนใคร",3],["📲","แจ้งเตือนอัตโนมัติ Telegram/LINE",4],["🙋","มอบหมายหัวหน้า/รองหัวหน้าห้องเช็คชื่อแทนครูได้ไม่จำกัดห้อง",3]];return J?J.split(`
`).filter(Boolean).map(G=>{const ee=G.split("|").map(Q=>Q.trim());return{icon:ee[0]||"✨",text:ee[1]||ee[0]||G,minTier:parseInt(ee[2])||1}}).filter(G=>G.text):Z.map(([G,ee,Q])=>({icon:G,text:ee,minTier:Q}))},se=(B,J,Z,G=4)=>{var ve;(ve=document.getElementById("tier-preview-modal"))==null||ve.remove();const ee=B.color||"#f59e0b",Q=parseInt(ee.slice(1,3),16),le=parseInt(ee.slice(3,5),16),ce=parseInt(ee.slice(5,7),16),ie=String(B.sticker??""),ue=/^https?:\/\//.test(ie)?`<img src="${ie}" class="w-20 h-20 object-contain mx-auto mb-2 drop-shadow-lg" />`:`<div class="text-6xl text-center mb-2">${ie}</div>`,ye=document.createElement("div");ye.id="tier-preview-modal",ye.className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",ye.innerHTML=`
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs overflow-hidden max-h-[92vh] flex flex-col">
            <div class="px-6 py-6 text-center flex-shrink-0" style="background:linear-gradient(135deg,rgba(${Q},${le},${ce},0.85),rgba(${Q},${le},${ce},1))">
              ${ue}
              <div class="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-1">${B.title}</div>
              <h2 class="text-white font-bold text-lg">ขอบคุณครับ! 🙏</h2>
              <p class="text-white/80 text-xs mt-0.5">ตัวอย่างสำหรับผู้โดเนท ${B.amount} บาทขึ้นไป</p>
            </div>
            <div class="px-5 py-4 overflow-y-auto flex-1 space-y-3">
              <div class="bg-amber-50 rounded-2xl p-4 text-sm text-amber-900 leading-relaxed whitespace-pre-line border border-amber-100">
                ${Z}
              </div>
              <div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <p class="text-xs font-bold text-emerald-800 mb-2.5">✨ สิทธิ์พิเศษที่คุณครูได้รับ</p>
                <div class="space-y-1.5">
                  ${J.map(Le=>G>=(Le.minTier??1)?`<div class="flex items-start gap-2 text-sm text-emerald-900"><span class="flex-shrink-0">${Le.icon}</span><span>${Le.text}</span></div>`:`<div class="flex items-start gap-2 text-sm text-gray-300"><span class="flex-shrink-0">🔒</span><span class="line-through">${Le.text}</span><span class="text-[10px] ml-auto whitespace-nowrap text-gray-400">ระดับ ${Le.minTier}+</span></div>`).join("")}
                </div>
              </div>
              ${B.note?`<p class="text-xs text-center text-gray-400 italic">"${B.note}"</p>`:""}
              <p class="text-[10px] text-gray-400 text-center leading-relaxed">
                ฟีเจอร์เหล่านี้อยู่ระหว่างพัฒนาและจะทยอยเปิดใช้งานในอนาคต<br/>
                คุณครูจะได้รับการแจ้งเตือนเมื่อพร้อมใช้งานครับ 🙏
              </p>
            </div>
            <div class="px-5 py-4 border-t border-gray-100 flex-shrink-0">
              <p class="text-[10px] text-center text-amber-500 mb-2 font-semibold">🔧 โหมดตัวอย่าง (Admin)</p>
              <button class="w-full py-2.5 rounded-2xl text-white font-bold text-sm"
                style="background:rgba(${Q},${le},${ce},1)"
                onclick="document.getElementById('tier-preview-modal')?.remove()">
                ปิดตัวอย่าง
              </button>
            </div>
          </div>`,document.body.appendChild(ye),ye.addEventListener("click",Le=>{Le.target===ye&&ye.remove()})};document.querySelectorAll(".tier-preview-btn").forEach(B=>{B.addEventListener("click",()=>{const J=parseInt(B.dataset.tier),Z={};document.querySelectorAll('#cfg-panel-inner [id^="cfg-"]').forEach(ce=>{const ie=ce.id.replace(/^cfg-/,"");Z[ie]=ce.value??ce.dataset.on});const G=H(Z),ee=K(Z),Q=G[J-1]??G[0];if(!Q){S("ยังไม่มีข้อมูล tier","warning");return}const le=(Z.donationThankYouCard??"").trim()||`❤️ ขอบคุณจากใจครับคุณครู

คุณครูคือหนึ่งในผู้สนับสนุนส่วนน้อยมาก ๆ
ที่มองเห็นคุณค่าของระบบ ปพ.5 ออนไลน์
มากกว่าแค่ "เครื่องมือใช้งาน" 📝

และในฐานะผู้สนับสนุน คุณครูจะได้รับสิทธิ์พิเศษด้านล่างนี้ด้วยนะครับ`;se(Q,ee,le,J)})}),document.querySelectorAll(".pkg-sticker-clear").forEach(B=>{B.addEventListener("click",async()=>{const J=B.dataset.skey,Z=B.dataset.n;await ke(J,"").catch(()=>{});const G=document.getElementById(`cfg-${J}`);G&&(G.value="");const ee=document.getElementById(`sticker-prev-${Z}`);ee&&(ee.outerHTML=`<span id="sticker-prev-${Z}" class="text-2xl text-gray-300">🏅</span>`),B.remove(),S("ลบสติกเกอร์แล้ว","success")})}),document.querySelectorAll(".school-stab").forEach(B=>{B.addEventListener("click",()=>{const J=B.dataset.stab;document.querySelectorAll(".school-stab").forEach(Z=>{Z.className=`school-stab px-5 py-2 rounded-xl text-sm font-semibold ${Z.dataset.stab===J?"bg-indigo-600 text-white":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}),document.getElementById("school-samai").classList.toggle("hidden",J!=="samai"),document.getElementById("school-porwor").classList.toggle("hidden",J!=="porwor")})});const re=document.getElementById("btn-sync-students-now"),xe=document.getElementById("btn-download-student-sync-template");xe&&xe.addEventListener("click",()=>{const J="\uFEFF"+[["รหัสนักเรียน","ชื่อ-สกุล","ห้องสามัญ","ห้องศาสนา","เพศ","รูปภาพ","ประจำสี","ไซด์เสื้อกีฬาสี"],["24166","นายตัวอย่าง นักเรียน","ม.5/2 Delima","อป.1/9 An-Nasa'i","ชาย","https://example.com/student-photo.jpg","เขียว","L"]].map(Q=>Q.map(le=>`"${String(le).replace(/"/g,'""')}"`).join(",")).join(`
`),Z=new Blob([J],{type:"text/csv;charset=utf-8"}),G=URL.createObjectURL(Z),ee=document.createElement("a");ee.href=G,ee.download="pp5-students-sync-template.csv",document.body.appendChild(ee),ee.click(),ee.remove(),URL.revokeObjectURL(G),S("ดาวน์โหลดเท็มเพลทแล้ว ✅","success")});const me=document.getElementById("btn-start-new-semester"),$e=document.getElementById("start-new-semester-target");if(me){const B=parseInt(e.semester??1),J=parseInt(e.academicYear??new Date().getFullYear()+543),Z=B===1?2:1,G=B===1?J:J+1;$e&&($e.textContent=`ตอนนี้: ภาคเรียนที่ ${B}/${J}  →  จะขึ้นเป็น: ภาคเรียนที่ ${Z}/${G}`),me.addEventListener("click",async()=>{var le,ce,ie;const ee=((le=document.getElementById("start-new-semester-start"))==null?void 0:le.value)??"",Q=((ce=document.getElementById("start-new-semester-end"))==null?void 0:ce.value)??"";if(!ee||!Q||Q<ee){S("กรุณาระบุวันเปิด-ปิดภาคเรียนใหม่ให้ถูกต้อง","warning");return}me.disabled=!0,me.textContent="⏳ กำลังตรวจสอบไฟล์สำรอง...";try{const ue=await Al(J,B);if(!ue){S("กรุณาสร้างไฟล์สำรองที่ตรวจสอบแล้วของภาคเรียนปัจจุบันก่อน","warning"),(ie=document.querySelector('.cfg-tab[data-tab="term-data"]'))==null||ie.click(),me.disabled=!1,me.textContent="🔄 ขึ้นภาคเรียนใหม่";return}me.textContent="⏳ กำลังดำเนินการ...";const ye=await yr(G,Z,ee,Q);if(!await pd({year:G,semester:Z,start:ee,end:Q,preview:ye})){me.disabled=!1,me.textContent="🔄 ขึ้นภาคเรียนใหม่";return}const Le=md(),Ge=Number((ye==null?void 0:ye.attendances_to_clear)??0),Ne=Number((ye==null?void 0:ye.prayer_records_to_clear)??0),de=Ge+Ne;let we=0;const Ie=async(De,Ue,Te)=>{let at=!0,Ae=0;for(;at;){Le.update(`กำลังล้าง${Ue}: ${we.toLocaleString()} / ${de.toLocaleString()} รายการ`,de?we*100/de:90);const Re=await fr(De,ue,5e3),lt=Number((Re==null?void 0:Re.deleted_rows)??0);if(we+=lt,at=!!(Re!=null&&Re.has_more),lt===0&&at){if(Ae+=1,Ae>=3)throw new Error(`พบข้อมูล${Ue}ที่ยังล้างไม่สำเร็จ กรุณาลองดำเนินการต่ออีกครั้ง`);await new Promise(Ce=>setTimeout(Ce,500*Ae))}else Ae=0;const Qe=Te===0||!at,oe=de?Math.min(90,we*90/de):90;Le.update(Qe?`ล้าง${Ue}แล้ว ${we.toLocaleString()} / ${de.toLocaleString()} รายการ`:`กำลังล้าง${Ue}: ${we.toLocaleString()} / ${de.toLocaleString()} รายการ`,oe)}};try{await Ie("attendances","ข้อมูลเข้าเรียน",Ge),await Ie("prayer_records","คะแนนละหมาด",Ne),Le.update("กำลังบันทึกภาคเรียนใหม่และตั้งค่าสิทธิ์...",95),await hr(G,Z,ee,Q,ue,!0),Le.update("ขึ้นภาคเรียนใหม่สำเร็จ",100)}finally{Le.close()}e.semester=String(Z),e.academicYear=String(G),e.semester_start=ee,e.semester_end=Q,e.unlimitedTeacherClassCreation="true",S(`ขึ้นภาคเรียนที่ ${Z}/${G} สำเร็จ ✅ สำรองข้อมูลแล้ว ล้างข้อมูลเข้าเรียน/ละหมาด และเปิดให้ครูสร้างห้องได้ไม่จำกัด`,"success"),qa()}catch(ue){const ye=(ue==null?void 0:ue.code)==="57014"?"คำสั่งใช้เวลานานเกินกำหนด ข้อมูลที่ล้างสำเร็จแล้วยังอยู่ในไฟล์สำรอง กดขึ้นภาคเรียนใหม่อีกครั้งเพื่อทำต่อจากรายการที่เหลือ":pe(ue);S("ขึ้นภาคเรียนใหม่ไม่สำเร็จ: "+ye,"error"),me.disabled=!1,me.textContent="🔄 ขึ้นภาคเรียนใหม่"}})}const fe=B=>{const J=document.getElementById("student-sync-log-section"),Z=document.getElementById("student-sync-log-content");if(!J||!Z)return;const G=new Date(B.synced_at),ee=G.toLocaleDateString("th-TH",{year:"numeric",month:"short",day:"numeric"}),Q=G.toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"}),le=B.triggered_by==="auto"?"⏱ อัตโนมัติ":"👆 มือ",ce=(B.new_students||[]).map(ue=>`<span class="text-green-700">${ue.full_name} (${ue.student_code})</span>`).join(", ")||"—",ie=(B.deactivated_students||[]).map(ue=>`<span class="text-red-500">${ue.full_name} (${ue.student_code})</span>`).join(", ")||"—";Z.innerHTML=`
          <div class="flex flex-wrap gap-3 text-xs">
            <span class="bg-gray-100 rounded-lg px-2 py-1">📅 ${ee} ${Q}</span>
            <span class="bg-gray-100 rounded-lg px-2 py-1">${le}</span>
            <span class="bg-gray-100 rounded-lg px-2 py-1">อ่าน ${B.read_count} แถว</span>
            <span class="bg-gray-100 rounded-lg px-2 py-1">บันทึก ${B.written_count} คน</span>
          </div>
          <div class="mt-2 text-xs">
            <span class="font-semibold text-green-700">ใหม่ ${B.new_count} คน:</span> ${ce}
          </div>
          <div class="mt-1 text-xs">
            <span class="font-semibold text-red-500">ซ่อน ${B.deactivated_count} คน:</span> ${ie}
          </div>`,J.classList.remove("hidden")},Ee=async()=>{try{const{data:B}=await be.from("student_sync_logs").select("*").order("synced_at",{ascending:!1}).limit(1).maybeSingle();B&&fe(B)}catch{}};Ee(),re&&re.addEventListener("click",async()=>{var ee,Q,le,ce,ie,ue,ye,ve,Le;const B=((Q=(ee=document.getElementById("cfg-studentSyncSheetId"))==null?void 0:ee.value)==null?void 0:Q.trim())||"",J=((ce=(le=document.getElementById("cfg-studentSyncTabName"))==null?void 0:le.value)==null?void 0:ce.trim())||"",Z=((ue=(ie=document.getElementById("cfg-studentSyncHeaderRow"))==null?void 0:ie.value)==null?void 0:ue.trim())||"1",G=document.getElementById("student-sync-status");G&&(G.textContent="กำลังตรวจสอบแหล่งข้อมูล ยังไม่บันทึกรายชื่อนักเรียน"),re.disabled=!0,re.textContent="กำลังตรวจสอบแหล่งข้อมูล...";try{if(!/^[a-zA-Z0-9_-]{20,}$/.test(B)&&!/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[a-zA-Z0-9_-]{20,}/.test(B))throw new Error("กรุณาระบุ Google Sheet ID หรือ URL ที่ถูกต้อง");if(!Number.isInteger(Number(Z))||Number(Z)<1)throw new Error("แถวหัวตารางต้องเป็นจำนวนเต็มตั้งแต่ 1");const Ge={sourceSheetId:B,tabName:J,headerRow:Z},Ne=await Lo(Ge);if(G&&(G.textContent=`ตรวจสอบสำเร็จ: ใช้ได้ ${Ne.valid} คน / รหัสซ้ำ ${Ne.duplicateCount} แถว`),!await ud(Ne)){G&&(G.textContent="ยกเลิกแล้ว ยังไม่บันทึกรายชื่อนักเรียน");return}await Promise.all([ke("studentSyncSheetId",B),ke("studentSyncTabName",J),ke("studentSyncHeaderRow",Z)]),re.textContent="กำลังบันทึกข้อมูลนักเรียน...";const de=await Io({...Ge,expectedFingerprint:Ne.fingerprint}),we=`ซิงก์สำเร็จ: อ่าน ${de.read??0} แถว / บันทึก ${de.written??0} คน / ใหม่ ${de.newCount??0} คน ✅`;G&&(G.textContent=we+((ye=de.warnings)!=null&&ye.length?" — "+de.warnings.join(" / "):"")),S((ve=de.warnings)!=null&&ve.length?we+" — "+de.warnings.join(" / "):we,(Le=de.warnings)!=null&&Le.length?"warning":"success"),Ee()}catch(Ge){const Ne="ซิงก์นักเรียนไม่สำเร็จ: "+pe(Ge)+(Ge.mayHaveWritten?" — งานอาจบันทึกบางส่วนแล้ว กรุณาตรวจประวัติการซิงก์ก่อนลองใหม่":"");G&&(G.textContent=Ne),S(Ne,"error")}finally{re.disabled=!1,re.textContent="🔄 ซิงก์นักเรียนตอนนี้"}}),document.querySelectorAll("#cfg-panel-inner .cfg-upload-file").forEach(B=>{B.addEventListener("change",async J=>{var Q,le,ce,ie;const Z=J.target.files[0];if(!Z)return;const G=B.dataset.key,ee=document.getElementById(`cfg-${G}`);B.disabled=!0;try{const ue=await ko(G,Z),ye=/(?:LogoUrl|LogoBwUrl)$/.test(G)?`${ue}${ue.includes("?")?"&":"?"}v=${Date.now()}`:ue;ee&&(ee.value=ye),await ke(G,ye),S("อัปโหลดสำเร็จ ✅","success");const ve=(Q=B.closest(".flex"))==null?void 0:Q.querySelector("img"),Le=(le=B.closest(".flex"))==null?void 0:le.querySelector("div.w-14");ve?ve.src=ye:Le&&(Le.outerHTML=`<img src="${ye}" class="h-14 max-w-[140px] object-contain rounded-lg border border-gray-200 bg-white p-1" />`),(ie=(ce=B.closest(".flex"))==null?void 0:ce.querySelector(".cfg-upload-clear"))==null||ie.classList.remove("hidden")}catch(ue){S("อัปโหลดไม่สำเร็จ: "+pe(ue),"error")}finally{B.disabled=!1}})}),document.querySelectorAll("#cfg-panel-inner .cfg-upload-clear").forEach(B=>{B.addEventListener("click",async()=>{const J=B.dataset.key;if(!(!J||!confirm("ต้องการล้างโลโก้นี้ออกจากการตั้งค่าหรือไม่?"))){B.disabled=!0;try{await ke(J,"");const Z=B.closest(".flex"),G=document.getElementById(`cfg-${J}`);G&&(G.value="");const ee=Z==null?void 0:Z.querySelector("img");ee&&(ee.outerHTML='<div class="w-14 h-14 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400 text-2xl">🖼️</div>'),B.classList.add("hidden"),S("ล้างโลโก้แล้ว ✅","success")}catch(Z){S("ล้างโลโก้ไม่สำเร็จ: "+pe(Z),"error")}finally{B.disabled=!1}}})})};document.querySelectorAll(".cfg-tab").forEach(y=>y.addEventListener("click",()=>x(y.dataset.tab))),x(f),window._syncPositionToField=async(y,b,C)=>{const c=C.textContent;C.disabled=!0,C.textContent="กำลังดึง...";try{const v=r.find(P=>P.position===y);if(!v){S(`ยังไม่มีครูที่กำหนดบทบาท "${y}"`,"warning");return}const O=document.getElementById(`cfg-${b}`);O&&(O.value=v.full_name,O.dispatchEvent(new Event("input")),S(`ดึงชื่อ "${v.full_name}" สำเร็จ`,"success"))}catch{S("ดึงข้อมูลไม่สำเร็จ","error")}finally{C.disabled=!1,C.textContent=c}},document.getElementById("cfg-save-btn").addEventListener("click",async()=>{const y=document.getElementById("cfg-save-btn");document.getElementById("cfg-subjectVisuals")&&document.querySelectorAll('#cfg-panel-inner [data-subject-visual-row="true"] .subject-visual-key, #cfg-panel-inner [data-subject-visual-row="true"] .subject-visual-value').forEach(C=>C.dispatchEvent(new Event("input")));const b=document.querySelectorAll("#cfg-panel-inner [data-key]:not(.cfg-upload-file):not(.cfg-upload-clear)");y.disabled=!0,y.textContent="กำลังบันทึก...";try{await Promise.all([...b].map(C=>{const c=C.tagName==="BUTTON"?C.dataset.on??"false":C.value;return ke(C.dataset.key,c)})),await Es("admin",{},!0),S("บันทึกสำเร็จ ✅","success"),document.getElementById("cfg-save-hint").textContent=`บันทึกล่าสุด: ${new Date().toLocaleTimeString("th-TH")}`}catch(C){console.error("บันทึกการตั้งค่าไม่สำเร็จ:",C),S("บันทึกไม่สำเร็จ: "+((C==null?void 0:C.message)||"ไม่ทราบสาเหตุ"),"error")}finally{y.disabled=!1,y.textContent="บันทึก"}})}catch{S("โหลดการตั้งค่าไม่สำเร็จ","error")}}async function tn(){Se("departments"),document.getElementById("page-title").textContent="กลุ่มสาระการเรียนรู้",_e(`<div class="max-w-6xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">Admin เพิ่ม/ลบได้ • หัวหน้ากลุ่มสาระแก้ไขรูปและลายเซ็นได้</p>
      </div>
      <button onclick="openDeptModal()"
        class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl flex items-center gap-2">
        <span class="text-base">＋</span> เพิ่มกลุ่มสาระ
      </button>
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="dept-table-wrap">
        <div class="flex items-center justify-center py-16 text-gray-400">
          <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg> กำลังโหลด...
        </div>
      </div>
    </div>
  </div>`);try{ea(await ut())}catch{S("โหลดข้อมูลไม่สำเร็จ","error")}}function ea(e){const s=document.getElementById("dept-table-wrap");if(s){if(!e.length){s.innerHTML=`<div class="text-center py-16 text-gray-400">
      <p class="text-4xl mb-3">🗂️</p>
      <p class="font-medium">ยังไม่มีกลุ่มสาระในระบบ</p>
    </div>`;return}s.innerHTML=`
    <table class="w-full text-sm">
      <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
        <tr>
          <th class="px-5 py-3 text-left">กลุ่มสาระ</th>
          <th class="px-5 py-3 text-left hidden sm:table-cell">หัวหน้ากลุ่มสาระ</th>
          <th class="px-5 py-3 text-center hidden md:table-cell">รูป / ลายเซ็น</th>
          <th class="px-5 py-3 text-right">จัดการ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        ${e.map(t=>`
        <tr class="hover:bg-gray-50 transition">
          <td class="px-5 py-4">
            <span class="inline-block px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 mr-2">${t.dept_code}</span>
            <span class="font-semibold text-gray-800">${t.dept_name}</span>
          </td>
          <td class="px-5 py-4 text-gray-600 hidden sm:table-cell">
            <div class="flex items-center gap-2">
              ${t.head_photo_url?`<img src="${t.head_photo_url}" class="w-7 h-7 rounded-full object-cover" />`:'<div class="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs">?</div>'}
              <div>
                <span>${t.head_name??"—"}</span>
                ${t.teacher_code?`<span class="block text-xs font-mono text-gray-400">${t.teacher_code}</span>`:""}
              </div>
            </div>
          </td>
          <td class="px-5 py-4 text-center hidden md:table-cell">
            ${t.head_sign_url?`<img src="${t.head_sign_url}" class="h-8 max-w-[80px] mx-auto object-contain" />`:'<span class="text-gray-300 text-xs">ไม่มีลายเซ็น</span>'}
          </td>
          <td class="px-5 py-4 text-right">
            <button onclick="openDeptModal(${t.id})"
              class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3">แก้ไข</button>
            <button onclick="handleDeleteDept(${t.id}, '${t.dept_name.replace(/'/g,"\\'")}')"
              class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
          </td>
        </tr>`).join("")}
      </tbody>
    </table>`}}async function ta(){Se("periods"),document.getElementById("page-title").textContent="คาบและเวลาเรียน",_e(`<div class="max-w-2xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">ปรับได้ตามโครงสร้างเวลาของโรงเรียน</p>
      </div>
      <button onclick="openPeriodModal()"
        class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl flex items-center gap-2">
        <span class="text-base">＋</span> เพิ่มคาบ
      </button>
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="period-list">
        <div class="flex items-center justify-center py-12 text-gray-400">
          <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
        </div>
      </div>
    </div>
  </div>`);try{const e=await dr();window._periodsCache=Object.fromEntries(e.map(t=>[t.id,t]));const s=document.getElementById("period-list");if(!e.length){s.innerHTML=`<div class="text-center py-12 text-gray-400">
        <p class="text-3xl mb-2">🕐</p><p class="font-medium">ยังไม่มีข้อมูลคาบเรียน</p>
      </div>`;return}s.innerHTML=`<table class="w-full text-sm">
      <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
        <tr>
          <th class="px-5 py-3 text-center">คาบที่</th>
          <th class="px-5 py-3 text-center">เวลาเริ่ม</th>
          <th class="px-5 py-3 text-center">เวลาสิ้นสุด</th>
          <th class="px-5 py-3 text-right">จัดการ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        ${e.map(t=>{var r,l;return`
        <tr class="hover:bg-gray-50 transition">
          <td class="px-5 py-3 text-center">
            <span class="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm
                         inline-flex items-center justify-center">${t.period_no}</span>
          </td>
          <td class="px-5 py-3 text-center text-gray-700 font-mono">${(r=t.start_time)==null?void 0:r.slice(0,5)}</td>
          <td class="px-5 py-3 text-center text-gray-700 font-mono">${(l=t.end_time)==null?void 0:l.slice(0,5)}</td>
          <td class="px-5 py-3 text-right">
            <button onclick="openPeriodModal(${t.id})"
              class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3">แก้ไข</button>
            <button onclick="handleDeletePeriod(${t.id})"
              class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
          </td>
        </tr>`}).join("")}
      </tbody>
    </table>`}catch{S("โหลดข้อมูลไม่สำเร็จ","error")}}function Cd(e){const s=[];let t=[],r="",l=!1;for(let n=0;n<String(e??"").length;n++){const i=e[n],d=e[n+1];l?i==='"'&&d==='"'?(r+='"',n++):i==='"'?l=!1:r+=i:i==='"'?l=!0:i===","?(t.push(r),r=""):i===`
`?(t.push(r),s.push(t),t=[],r=""):i!=="\r"&&(r+=i)}if((r||t.length)&&(t.push(r),s.push(t)),s.length<2)return[];const o=s[0].map(n=>n.trim()),p=["subject_name","subject_code","dept","grade_level","strand","topic","item_no","standard_code","standard_text","indicator_code","indicator_text","learning_outcome_text","source_note"];return s.slice(1).map(n=>{const i=Object.fromEntries(o.map((a,u)=>[a,n[u]??""])),d={};return p.forEach(a=>{const u=String(i[a]??"").trim();if(a==="item_no"){const f=Number(u);d[a]=u&&Number.isFinite(f)?f:null}else d[a]=u||null}),d}).filter(n=>n.subject_name||n.subject_code||n.standard_text||n.indicator_text||n.learning_outcome_text)}function Je(e,s,t="",r="text"){const l=r==="textarea"?`<textarea name="${e}" rows="3" dir="auto" class="${Ze} w-full min-h-[92px] resize-y">${Y(t)}</textarea>`:`<input name="${e}" value="${Y(t)}" dir="auto" class="${Ze} w-full" />`;return`<label class="block">
    <span class="block text-xs font-semibold text-gray-500 mb-1">${s}</span>
    ${l}
  </label>`}async function ht(){var e;Se("curriculum"),document.getElementById("page-title").textContent="จัดการหลักสูตร",_e(`<div class="flex justify-center py-16 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);try{let s=window._curriculumFilters||{q:"",dept:"",gradeLevel:"",subjectCode:""};const[t,r]=await Promise.all([Zn(s),ut().catch(()=>[])]),l=Fe([...r.map(a=>a.dept_name),...r.map(a=>a.dept_code),...t.map(a=>a.dept)]),o=Fe(t.map(a=>a.grade_level)),p=Object.fromEntries(t.map(a=>[a.id,a]));window._curriculumRows=p;const n=(a={})=>{const u=!!a.id,f=document.createElement("div");f.className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4",f.innerHTML=`<div class="bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col">
        <div class="px-6 py-4 border-b flex items-center justify-between">
          <div>
            <h3 class="text-xl font-bold text-gray-900">${u?"แก้ไขข้อมูลหลักสูตร":"เพิ่มข้อมูลหลักสูตร"}</h3>
            <p class="text-sm text-gray-400">รองรับภาษาไทย อังกฤษ และอาหรับด้วยช่องพิมพ์แบบ dir=auto</p>
          </div>
          <button type="button" data-close class="w-11 h-11 rounded-full bg-gray-100 text-gray-400 text-2xl hover:bg-gray-200">×</button>
        </div>
        <form id="curriculum-form" class="p-6 overflow-y-auto space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
            ${Je("subject_name","ชื่อรายวิชา",a.subject_name)}
            ${Je("subject_code","รหัสวิชา",a.subject_code)}
            ${Je("dept","กลุ่มสาระ/กลุ่มวิชา",a.dept)}
            ${Je("grade_level","ระดับชั้น",a.grade_level)}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            ${Je("strand","สาระ",a.strand)}
            ${Je("topic","เรื่อง/สาระการเรียนรู้",a.topic)}
            ${Je("item_no","ลำดับข้อ",a.item_no??"")}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${Je("standard_code","รหัสมาตรฐาน",a.standard_code)}
            ${Je("indicator_code","รหัสตัวชี้วัด",a.indicator_code)}
          </div>
          ${Je("standard_text","มาตรฐานการเรียนรู้",a.standard_text,"textarea")}
          ${Je("indicator_text","ตัวชี้วัด",a.indicator_text,"textarea")}
          ${Je("learning_outcome_text","ผลการเรียนรู้ (สำหรับรายวิชาเพิ่มเติม)",a.learning_outcome_text,"textarea")}
          ${Je("source_note","แหล่งที่มา/หมายเหตุ",a.source_note,"textarea")}
          <div class="sticky bottom-0 bg-white border-t pt-4 flex gap-3 justify-end">
            <button type="button" data-close class="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold">ยกเลิก</button>
            <button class="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">บันทึก</button>
          </div>
        </form>
      </div>`,document.body.appendChild(f),f.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",()=>f.remove())),f.querySelector("#curriculum-form").addEventListener("submit",async x=>{x.preventDefault();const y=new FormData(x.currentTarget),b={};["subject_name","subject_code","dept","grade_level","strand","topic","standard_code","standard_text","indicator_code","indicator_text","learning_outcome_text","source_note"].forEach(v=>{b[v]=String(y.get(v)??"").trim()||null});const C=String(y.get("item_no")??"").trim(),c=Number(C);b.item_no=C&&Number.isFinite(c)?c:null;try{u?await Xn(a.id,b):await er(b),S("บันทึกข้อมูลหลักสูตรแล้ว","success"),f.remove(),await ht()}catch(v){S(v.message||"บันทึกไม่สำเร็จ","error")}})},i=()=>{const a=document.createElement("div"),u="subject_name,subject_code,dept,grade_level,strand,topic,item_no,standard_code,standard_text,indicator_code,indicator_text,learning_outcome_text,source_note";a.className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4",a.innerHTML=`<div class="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col">
        <div class="px-6 py-4 border-b flex items-center justify-between">
          <div>
            <h3 class="text-xl font-bold text-gray-900">นำเข้าหลักสูตรด้วย CSV</h3>
            <p class="text-sm text-gray-400">ระบบจะเพิ่มข้อมูลใหม่เข้าไป ไม่ล้างข้อมูลเดิม</p>
          </div>
          <button type="button" data-close class="w-11 h-11 rounded-full bg-gray-100 text-gray-400 text-2xl hover:bg-gray-200">×</button>
        </div>
        <div class="p-6 overflow-y-auto space-y-4">
          <div class="rounded-2xl bg-indigo-50 border border-indigo-100 p-4 text-sm text-indigo-900">
            <div class="font-semibold mb-2">หัวคอลัมน์ที่รองรับ</div>
            <code class="block whitespace-pre-wrap break-all text-xs">${u}</code>
          </div>
          <input id="curriculum-csv-file" type="file" accept=".csv,text/csv" class="${Ze} w-full" />
          <textarea id="curriculum-csv-text" rows="12" class="${Ze} w-full font-mono text-xs" placeholder="${u}
ภาษาอังกฤษพื้นฐาน,อ31102,ภาษาต่างประเทศ,ม.6,ภาษาเพื่อการสื่อสาร,Past tense,1,ต 1.1,เข้าใจและตีความเรื่องที่ฟังและอ่าน,ต 1.1 ม.6/1,ปฏิบัติตามคำแนะนำในคู่มือ,,"></textarea>
          <div class="flex gap-3 justify-end">
            <button type="button" data-close class="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold">ยกเลิก</button>
            <button id="curriculum-import-submit" class="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700">นำเข้า</button>
          </div>
        </div>
      </div>`,document.body.appendChild(a),a.querySelectorAll("[data-close]").forEach(f=>f.addEventListener("click",()=>a.remove())),a.querySelector("#curriculum-csv-file").addEventListener("change",f=>{var b;const x=(b=f.target.files)==null?void 0:b[0];if(!x)return;const y=new FileReader;y.onload=()=>{a.querySelector("#curriculum-csv-text").value=y.result||""},y.readAsText(x)}),a.querySelector("#curriculum-import-submit").addEventListener("click",async()=>{const f=Cd(a.querySelector("#curriculum-csv-text").value);if(!f.length)return S("ไม่พบข้อมูลที่นำเข้าได้","warning");try{const x=await tr(f);S(`นำเข้าแล้ว ${x} รายการ`,"success"),a.remove(),await ht()}catch(x){S(x.message||"นำเข้าไม่สำเร็จ","error")}})};window._curriculumOpenModal=()=>n(),window._curriculumEdit=a=>{var u;return n(((u=window._curriculumRows)==null?void 0:u[a])||{})},window._curriculumDelete=async a=>{if(confirm("ลบข้อมูลหลักสูตรรายการนี้?"))try{await ar(a),S("ลบข้อมูลแล้ว","success"),await ht()}catch(u){S(u.message||"ลบไม่สำเร็จ","error")}},window._curriculumOpenImport=i,_e(`<div class="max-w-7xl mx-auto space-y-5 animate-fade">
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">จัดการหลักสูตร</h2>
          <p class="text-gray-400 text-sm mt-1">ฐานมาตรฐาน ตัวชี้วัด และผลการเรียนรู้ สำหรับเติมข้อมูลเอกสาร ปพ.5 รายคอร์ส</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="_curriculumOpenImport()" class="px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-semibold hover:bg-emerald-100">📥 นำเข้า CSV</button>
          <button onclick="_curriculumOpenModal()" class="px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">+ เพิ่มรายการ</button>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 grid grid-cols-1 md:grid-cols-5 gap-3">
        <input id="cur-filter-q" value="${Y(s.q)}" class="${Ze}" placeholder="ค้นหาวิชา มาตรฐาน ตัวชี้วัด..." />
        <input id="cur-filter-code" value="${Y(s.subjectCode)}" class="${Ze}" placeholder="รหัสวิชา..." />
        <select id="cur-filter-dept" class="${Be}">
          <option value="">ทุกกลุ่มสาระ</option>
          ${l.map(a=>`<option value="${Y(a)}" ${a===s.dept?"selected":""}>${Y(a)}</option>`).join("")}
        </select>
        <select id="cur-filter-grade" class="${Be}">
          <option value="">ทุกระดับชั้น</option>
          ${o.map(a=>`<option value="${Y(a)}" ${a===s.gradeLevel?"selected":""}>${Y(a)}</option>`).join("")}
        </select>
        <button id="cur-filter-submit" class="rounded-xl bg-gray-900 text-white font-semibold px-4 py-2 hover:bg-gray-800">ค้นหา</button>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="px-5 py-4 border-b flex items-center justify-between">
          <h3 class="font-bold text-gray-800">รายการหลักสูตร</h3>
          <span class="text-sm text-gray-400">พบ <b class="text-indigo-600">${t.length}</b> รายการ</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="text-left px-5 py-3 min-w-[220px]">รายวิชา</th>
                <th class="text-left px-5 py-3 min-w-[160px]">เรื่อง/สาระ</th>
                <th class="text-left px-5 py-3 min-w-[260px]">มาตรฐาน</th>
                <th class="text-left px-5 py-3 min-w-[320px]">ตัวชี้วัด / ผลการเรียนรู้</th>
                <th class="text-right px-5 py-3 min-w-[120px]">จัดการ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              ${t.length?t.map(a=>`<tr class="hover:bg-gray-50/70 align-top">
                <td class="px-5 py-4">
                  <div class="font-semibold text-gray-900">${Y(a.subject_name||"ไม่ระบุวิชา")}</div>
                  <div class="text-indigo-500 font-mono">${Y(a.subject_code||"—")}</div>
                  <div class="text-xs text-gray-400 mt-1">${Y(a.dept||"—")} · ${Y(a.grade_level||"ทุกชั้น")}</div>
                </td>
                <td class="px-5 py-4">
                  <div class="font-semibold text-gray-700">${Y(a.topic||"—")}</div>
                  <div class="text-xs text-gray-400 mt-1">${Y(a.strand||"")}</div>
                </td>
                <td class="px-5 py-4">
                  <div class="font-mono text-xs text-indigo-500">${Y(a.standard_code||"")}</div>
                  <div class="text-gray-700 whitespace-pre-wrap" dir="auto">${Y(a.standard_text||"—")}</div>
                </td>
                <td class="px-5 py-4">
                  <div class="font-mono text-xs text-indigo-500">${Y(a.indicator_code||"")}</div>
                  <div class="text-gray-700 whitespace-pre-wrap" dir="auto">${Y(a.indicator_text||a.learning_outcome_text||"—")}</div>
                </td>
                <td class="px-5 py-4 text-right whitespace-nowrap">
                  <button onclick="_curriculumEdit('${Xe(a.id)}')" class="text-indigo-600 hover:text-indigo-800 font-semibold mr-3">แก้ไข</button>
                  <button onclick="_curriculumDelete('${Xe(a.id)}')" class="text-red-400 hover:text-red-600 font-semibold">ลบ</button>
                </td>
              </tr>`).join(""):'<tr><td colspan="5" class="px-5 py-16 text-center text-gray-400">ยังไม่มีข้อมูลหลักสูตร</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </div>`);const d=()=>{var a,u,f,x;s={q:((a=document.getElementById("cur-filter-q"))==null?void 0:a.value)||"",subjectCode:((u=document.getElementById("cur-filter-code"))==null?void 0:u.value)||"",dept:((f=document.getElementById("cur-filter-dept"))==null?void 0:f.value)||"",gradeLevel:((x=document.getElementById("cur-filter-grade"))==null?void 0:x.value)||""},window._curriculumFilters=s,ht()};["cur-filter-q","cur-filter-code"].forEach(a=>{var u;(u=document.getElementById(a))==null||u.addEventListener("keydown",f=>{f.key==="Enter"&&d()})}),["cur-filter-dept","cur-filter-grade"].forEach(a=>{var u;(u=document.getElementById(a))==null||u.addEventListener("change",d)}),(e=document.getElementById("cur-filter-submit"))==null||e.addEventListener("click",d)}catch(s){_e(`<div class="max-w-3xl mx-auto bg-red-50 border border-red-100 rounded-2xl p-6 text-red-700">
      โหลดข้อมูลหลักสูตรไม่สำเร็จ: ${Y(s.message||s)}
    </div>`)}}async function _t(){var e;Se("subjects"),document.getElementById("page-title").textContent="คอร์สและห้องเรียน",_e(`<div class="flex justify-center py-16 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);try{const[s,t,r,l,o]=await Promise.all([Yt(),Kt(),ze().catch(()=>[]),ut().catch(()=>[]),je().catch(()=>({}))]),p=Object.fromEntries(r.map(A=>[A.id,A])),n=Object.fromEntries(l.map(A=>[A.dept_code,A])),i=Object.fromEntries(l.map(A=>[A.dept_name,A])),d=A=>{var h;return{...A,_teacher_name:((h=p[A.teacher_id])==null?void 0:h.full_name)??""}},a=Number(o.academicYear??o.academic_year??new Date().getFullYear()+543),u=Number(o.semester??1),f=A=>Number(A==null?void 0:A.academic_year)===a&&Number(A==null?void 0:A.semester)===u,x=s.filter(f).map(d),y=t.filter(f).map(A=>{var h;return{...A,master_subjects:A.master_subjects?{...A.master_subjects,_teacher_name:((h=p[A.master_subjects.teacher_id])==null?void 0:h.full_name)??""}:A.master_subjects}}),b=Fe(x.map(A=>A.dept)),C=Fe(x.map(A=>A.skill_group));let c={sheetId:o.subjectSyncSheetId||Co,tabName:o.subjectSyncTabName||la,keyField:o.subjectSyncKeyField||Ka,columns:(()=>{try{const A=JSON.parse(o.subjectSyncColumns||"null");return Array.isArray(A)&&A.length?A:oa}catch{return oa}})()};_e(`<div class="max-w-6xl mx-auto animate-fade">
      <div class="flex items-center justify-between mb-4">
        <div>
          <p class="text-xs text-gray-400 mt-0.5">Admin และครูเจ้าของรายวิชาสามารถแก้ไขได้</p>
        </div>
        <div class="flex flex-wrap justify-end gap-2">
          <button id="btn-sync-subjects-central"
            class="px-4 py-2.5 text-sm font-semibold rounded-xl border border-emerald-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition">
            ↑ ซิงค์รายวิชา → ${Y(c.tabName||la)}
          </button>
          <button id="sub-action-btn" onclick="window._subAction()"
            class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl flex items-center gap-2">
            <span>＋</span> เพิ่มคอร์ส
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="flex gap-2 mb-4">
        <button id="stab-course" onclick="_switchSubjectTab('course')"
          class="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white">
          📖 คอร์สวิชา
        </button>
        <button id="stab-class" onclick="_switchSubjectTab('class')"
          class="px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50">
          🏫 รายวิชาที่เปิดสอน
        </button>
        <button id="stab-sync" onclick="_switchSubjectTab('sync')"
          class="px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50">
          ⚙️ ตั้งค่าซิงค์ชีท
        </button>
      </div>

      <!-- Filter Bar -->
      <div id="subject-filter-bar" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
        <div class="flex flex-wrap gap-2">
          <input id="subf-q" type="text" placeholder="🔍 ค้นหารหัส ชื่อ..." class="${Ze} flex-1 min-w-40" />
          <select id="subf-dept" class="${Be}">
            <option value="">ทุกกลุ่มสาระ</option>
            ${b.map(A=>`<option value="${A}">${A}</option>`).join("")}
          </select>
          <select id="subf-skill" class="${Be}">
            <option value="">ทุกกลุ่มทักษะ</option>
            ${C.map(A=>`<option value="${A}">${A}</option>`).join("")}
          </select>
          <select id="subf-subg" class="${Be}">
      <option value="">ทุกกลุ่มวิชา</option>
      <option value="ACDM">สามัญมัธยม (ACDM)</option>
      <option value="AGM">ศาสนามัธยม (AGM)</option>
      <option value="ACDMVOC">สามัญปวช (ACDMVOC)</option>
      <option value="AGMVOC">ศาสนาปวช (AGMVOC)</option></select>
        </div>
        <p class="text-xs text-gray-400 mt-2">
          พบ <span id="subf-count" class="font-semibold text-indigo-600">0</span> รายการ
        </p>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div id="subject-table-wrap"></div>
      </div>
    </div>`);let O="course";const P=()=>{const A=document.getElementById("sub-action-btn");A&&(A.innerHTML=O==="course"?"<span>＋</span> เพิ่มคอร์ส":O==="class"?"<span>＋</span> เพิ่มรายวิชา":"<span>✓</span> บันทึกตั้งค่า");const h=document.getElementById("btn-sync-subjects-central");h&&(h.textContent=`↑ ซิงค์รายวิชา → ${c.tabName||la}`)},D=()=>x.map(A=>{const h=p[A.teacher_id]??{},g=n[A.dept]??i[A.dept]??{},m=h.full_name??"",E=A.subject_name??"",w=A.subject_code??"";return{subject_group:A.subject_group??"",sbJect:`${E}_(${w})_${m}`,subject_name:E,subject_code:w,credit:A.credit??"",year:o.academicYear??"",semester:o.semester??"",grade_level:A.grade_level??"",teacher_name:m,teacher_code:h.teacher_code??"",dept_name:g.dept_name??A.dept??"",dept_code:g.dept_code??A.dept??""}}),I=()=>{var h;const A=new Set(c.columns);document.getElementById("subject-table-wrap").innerHTML=`
        <div class="p-5 md:p-6">
          <div class="grid md:grid-cols-2 gap-4 mb-5">
            <div>
              <label class="block text-sm font-semibold text-gray-600 mb-1">Google Sheet ID ปลายทาง</label>
              <input id="subject-sync-sheet-id" type="text" value="${Y(c.sheetId)}"
                class="input-field w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
                placeholder="เช่น 19esDfxhPg1ksnOC-..." />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-600 mb-1">ชื่อแท็บปลายทาง</label>
              <input id="subject-sync-tab-name" type="text" value="${Y(c.tabName)}"
                class="input-field w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
                placeholder="เช่น 169" />
            </div>
          </div>

          <div class="mb-5">
            <label class="block text-sm font-semibold text-gray-600 mb-1">คอลัมน์สำหรับเทียบข้อมูลเดิม</label>
            <select id="subject-sync-key-field"
              class="input-field w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm bg-white">
              ${Ja.map(g=>`
                <option value="${Y(g.key)}" ${c.keyField===g.key?"selected":""}>
                  ${Y(g.key)} - ${Y(g.label)}
                </option>
              `).join("")}
            </select>
            <p class="text-xs text-gray-400 mt-1">
              ถ้าพบค่าเดียวกันในชีทเดิม ระบบจะอัปเดตแถวนั้น ถ้าไม่พบจะเพิ่มแถวใหม่โดยไม่ล้างข้อมูลเดิม
            </p>
          </div>

          <div class="flex items-center justify-between gap-3 mb-3">
            <div>
              <h3 class="text-sm font-bold text-gray-700">คอลัมน์ที่จะซิงค์กลับชีท</h3>
              <p class="text-xs text-gray-400 mt-0.5">ระบบจะเขียนหัวตารางตามลำดับด้านล่าง และส่งเฉพาะคอลัมน์ที่เลือก</p>
            </div>
            <button id="subject-sync-select-defaults" type="button"
              class="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-500 hover:bg-gray-50">
              ค่าเริ่มต้น
            </button>
          </div>

          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            ${Ja.map(g=>`
              <label class="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-3 py-2.5 text-sm text-gray-700">
                <input type="checkbox" class="subject-sync-col w-4 h-4 accent-emerald-600"
                  value="${Y(g.key)}" ${A.has(g.key)?"checked":""} />
                <span>
                  <span class="font-semibold">${Y(g.key)}</span>
                  <span class="block text-xs text-gray-400">${Y(g.label)}</span>
                </span>
              </label>
            `).join("")}
          </div>

          <div class="mt-5 rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3 text-xs text-emerald-800">
            คอลัมน์ <span class="font-bold">sbJect</span> จะถูกสร้างเป็นรูปแบบ
            <span class="font-bold">subject_name_(subject_code)_teacher_name</span>
          </div>
        </div>`,(h=document.getElementById("subject-sync-select-defaults"))==null||h.addEventListener("click",()=>{document.querySelectorAll(".subject-sync-col").forEach(g=>{g.checked=oa.includes(g.value)})})},R=()=>{var E;if((E=document.getElementById("subject-filter-bar"))==null||E.classList.toggle("hidden",O==="sync"),P(),O==="sync"){I();return}const A=document.getElementById("subf-q").value.toLowerCase(),h=document.getElementById("subf-dept").value,g=document.getElementById("subf-skill").value,m=document.getElementById("subf-subg").value;if(O==="course"){const w=x.filter($=>(!A||[$.subject_code,$.subject_name,$.dept].some(L=>(L??"").toLowerCase().includes(A)))&&(!h||$.dept===h)&&(!g||$.skill_group===g)&&(!m||$.subject_group===m));document.getElementById("subf-count").textContent=w.length,Na(w)}else{const w=y.filter($=>{var L,N;return(!A||($.class_name??"").toLowerCase().includes(A)||(((L=$.master_subjects)==null?void 0:L.subject_name)??"").toLowerCase().includes(A))&&(!h||((N=$.master_subjects)==null?void 0:N.dept)===h)});document.getElementById("subf-count").textContent=w.length,Bd(w)}};window._subAction=async()=>{var A,h,g;if(O==="course")go(null,async(m,E=[])=>{await _r(m,E),await _t()});else if(O==="class")Td();else{const m=((A=document.getElementById("subject-sync-sheet-id"))==null?void 0:A.value.trim())??"",E=((h=document.getElementById("subject-sync-tab-name"))==null?void 0:h.value.trim())??"",w=((g=document.getElementById("subject-sync-key-field"))==null?void 0:g.value)??Ka,$=[...document.querySelectorAll(".subject-sync-col:checked")].map(_=>_.value),L=$.includes(w)?$:[w,...$];if(!m||!E){S("กรุณากรอก Sheet ID และชื่อแท็บปลายทาง","warning");return}if(!L.length){S("กรุณาเลือกคอลัมน์อย่างน้อย 1 คอลัมน์","warning");return}const N=document.getElementById("sub-action-btn"),M=N==null?void 0:N.innerHTML;N&&(N.disabled=!0,N.textContent="กำลังบันทึก...");try{await Promise.all([ke("subjectSyncSheetId",m),ke("subjectSyncTabName",E),ke("subjectSyncKeyField",w),ke("subjectSyncColumns",JSON.stringify(L))]),c={sheetId:m,tabName:E,keyField:w,columns:L},P(),S("บันทึกตั้งค่าซิงค์รายวิชาแล้ว","success")}catch(_){S("บันทึกตั้งค่าไม่สำเร็จ: "+pe(_),"error")}finally{N&&(N.disabled=!1,N.innerHTML=M),P()}}},window._adminRegisterClass=async A=>{const h=x.find(g=>g.id===A);h?No(null,h):S("ไม่พบคอร์ส","error")},window._adminEditClass=A=>{var g;const h=(g=window._adminClassCache)==null?void 0:g[A];h?Ts(null,h):S("ไม่พบข้อมูลห้องเรียน","error")},window._adminScoreCols=(A,h)=>{window._goBack=()=>_t(),Do(null,A,h)},window._adminDeleteClass=async(A,h)=>{if(confirm(`ยืนยันลบ "${h}"?
ข้อมูลนักเรียน เช็คชื่อ และคะแนนจะถูกลบด้วย`))try{await fs(A),S(`ลบ "${h}" แล้ว`,"success"),R()}catch(g){S("ลบไม่สำเร็จ: "+pe(g),"error")}},(e=document.getElementById("btn-sync-subjects-central"))==null||e.addEventListener("click",async A=>{const h=A.currentTarget,g=h.textContent;try{h.disabled=!0,h.textContent="กำลังซิงค์...";const m=await Bo(D(),{sheetId:c.sheetId,tabName:c.tabName,headers:c.columns,keyField:c.keyField});S(`ส่งคำสั่งซิงค์รายวิชา ${m} รายการไปแท็บ ${c.tabName} แล้ว`,"success")}catch(m){S("ซิงค์รายวิชาไม่สำเร็จ: "+pe(m),"error")}finally{h.disabled=!1,h.textContent=g}}),window._switchSubjectTab=A=>{O=A,document.getElementById("stab-course").className=A==="course"?"px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white":"px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50",document.getElementById("stab-class").className=A==="class"?"px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white":"px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50",document.getElementById("stab-sync").className=A==="sync"?"px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white":"px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50",R()},["subf-q","subf-dept","subf-skill","subf-subg"].forEach(A=>{var h,g;(h=document.getElementById(A))==null||h.addEventListener("input",R),(g=document.getElementById(A))==null||g.addEventListener("change",R)}),R()}catch{S("โหลดรายวิชาไม่สำเร็จ","error")}}function Na(e){const s=document.getElementById("subject-table-wrap");if(s){if(!e.length){s.innerHTML=`<div class="text-center py-12 text-gray-400">
      <p class="text-3xl mb-2">📚</p><p class="font-medium">ไม่พบรายวิชา</p></div>`;return}s.innerHTML=`<div class="overflow-x-auto"><table class="w-full text-sm">
    <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
      <tr>
        <th class="px-4 py-3 text-left">รหัส / ชื่อวิชา</th>
        <th class="px-4 py-3 text-left hidden sm:table-cell">กลุ่มสาระ</th>
        <th class="px-4 py-3 text-center hidden md:table-cell">ชั้น</th>
        <th class="px-4 py-3 text-center hidden md:table-cell">หน่วยกิต</th>
        <th class="px-4 py-3 text-right">จัดการ</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-50">
      ${e.map(t=>`
      <tr class="hover:bg-gray-50 transition">
        <td class="px-4 py-3">
          <p class="font-semibold text-gray-800 text-sm">${t.subject_name}</p>
          <p class="text-xs text-indigo-500 font-mono">${t.subject_code??"—"}</p>
          ${t._teacher_name?`<p class="text-xs text-gray-400 mt-0.5">ครูผู้สอน: ${t._teacher_name}</p>`:""}
        </td>
        <td class="px-4 py-3 hidden sm:table-cell">
          ${t.dept?`<span class="px-2 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-700">${t.dept}</span>`:'<span class="text-gray-300 text-xs">—</span>'}
        </td>
        <td class="px-4 py-3 text-center text-xs text-gray-500 hidden md:table-cell">${t.grade_level??"—"}</td>
        <td class="px-4 py-3 text-center text-xs text-gray-500 hidden md:table-cell">${t.credit??"—"}</td>
        <td class="px-4 py-3 text-right">
          ${t.teacher_id?`<button onclick="window._adminViewSchedule(${t.teacher_id},'${Xe(t._teacher_name||t.subject_name)}')"
                class="text-xs text-violet-600 hover:text-violet-800 font-medium mr-3">🗓️ ตาราง</button>`:""}
          <button onclick="openSubjectModal(${t.id})" class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3">แก้ไข</button>
          <button onclick="handleDeleteSubject(${t.id},'${Xe(t.subject_name)}')"
            class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
        </td>
      </tr>`).join("")}
    </tbody>
  </table></div>`}}function Bd(e){const s=document.getElementById("subject-table-wrap");if(s){if(window._adminClassCache=Object.fromEntries(e.map(t=>[t.id,t])),!e.length){s.innerHTML=`<div class="text-center py-12 text-gray-400">
      <p class="text-3xl mb-2">🏫</p><p class="font-medium">ไม่พบรายวิชาที่เปิดสอน</p></div>`;return}s.innerHTML=`<div class="overflow-x-auto"><table class="w-full text-sm">
    <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
      <tr>
        <th class="px-4 py-3 text-left">ห้อง / วิชา</th>
        <th class="px-4 py-3 text-left hidden sm:table-cell">กลุ่มสาระ</th>
        <th class="px-4 py-3 text-center hidden md:table-cell">Sheet</th>
        <th class="px-4 py-3 text-right">จัดการ</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-50">
      ${e.map(t=>{var r,l,o,p;return`
      <tr class="hover:bg-gray-50 transition">
        <td class="px-4 py-3">
          <p class="font-semibold text-gray-800 text-sm">${t.class_name??"—"}</p>
          <p class="text-xs text-indigo-500">${((r=t.master_subjects)==null?void 0:r.subject_name)??"—"}</p>
          ${(l=t.master_subjects)!=null&&l._teacher_name?`<p class="text-xs text-gray-400 mt-0.5">ครูผู้สอน: ${t.master_subjects._teacher_name}</p>`:""}
        </td>
        <td class="px-4 py-3 hidden sm:table-cell">
          ${(o=t.master_subjects)!=null&&o.dept?`<span class="px-2 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-700">${t.master_subjects.dept}</span>`:'<span class="text-gray-300 text-xs">—</span>'}
        </td>
        <td class="px-4 py-3 text-center hidden md:table-cell">
          ${t.google_sheet_id?'<span class="text-green-500 text-xs">✓</span>':'<span class="text-gray-300 text-xs">—</span>'}
        </td>
        <td class="px-4 py-3 text-right">
          ${(p=t.master_subjects)!=null&&p.teacher_id?`<button onclick="window._adminViewSchedule(${t.master_subjects.teacher_id},'${Xe(t.master_subjects._teacher_name||t.master_subjects.subject_name||t.class_name)}')"
                class="text-xs text-violet-600 hover:text-violet-800 font-medium mr-2">🗓️ ตาราง</button>`:""}
          <button onclick="window._adminScoreCols(${t.id},'${t.class_name}')"
            class="text-xs bg-amber-500 text-white px-2 py-1 rounded-lg hover:bg-amber-600 mr-2">📋 คะแนน</button>
          <button onclick="window._adminEditClass(${t.id})"
            class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-2">แก้ไข</button>
          <button onclick="window._adminDeleteClass(${t.id},'${t.class_name}')"
            class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
        </td>
      </tr>`}).join("")}
    </tbody>
  </table></div>`}}async function an(){var O,P;Se("homeroom"),document.getElementById("page-title").textContent="ครูที่ปรึกษา";const e=await je().catch(()=>({})),s=parseInt(e.academicYear??new Date().getFullYear()+543),t=parseInt(e.semester??1),r=await Bt().catch(()=>[]),l=new Map;for(const D of r){const I=parseInt(D.academic_year),R=parseInt(D.semester);Number.isInteger(I)&&Number.isInteger(R)&&l.set(`${R}/${I}`,{...D,academic_year:I,semester:R})}l.has(`${t}/${s}`)||l.set(`${t}/${s}`,{academic_year:s,semester:t,is_current:!0,status:"current"});const o=[...l.values()].sort((D,I)=>Number(I.academic_year)-Number(D.academic_year)||Number(I.semester)-Number(D.semester)),p=o.find(D=>D.academic_year===s&&D.semester===t)??o.find(D=>D.is_current)??o[0];let n=p.academic_year,i=p.semester;_e(`<div class="max-w-5xl mx-auto animate-fade">
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div>
        <p id="hr-term-label" class="text-xs text-gray-400 mt-0.5">ภาคเรียน ${i}/${n}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button id="hr-ai-import" type="button"
          class="text-xs font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-100 px-4 py-2 rounded-xl transition">
          🤖 นำเข้าจากคำสั่งแต่งตั้ง (AI)
        </button>
        <button id="hr-export-csv"
          class="text-xs font-medium text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-xl transition">
          ⬇️ ดาวน์โหลด CSV
        </button>
      </div>
    </div>

    <div id="hr-term-tabs" class="flex flex-wrap gap-2 mb-4">
      ${o.map(D=>`<button type="button" data-hr-term="${D.semester}/${D.academic_year}"
        class="hr-term-tab px-4 py-2 rounded-xl text-xs font-semibold transition">ภาคเรียน ${D.semester}/${D.academic_year}${D.is_current?" (ปัจจุบัน)":""}</button>`).join("")}
    </div>

    <div class="flex gap-2 mb-4">
      <button id="hr-tab-samai" data-hr-tab="สามัญ"
        class="hr-tab px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white transition">
        สามัญ
      </button>
      <button id="hr-tab-religion" data-hr-tab="ศาสนา"
        class="hr-tab px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition">
        ศาสนา
      </button>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="homeroom-table-wrap">
        <div class="flex justify-center py-10 text-gray-400">
          <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
        </div>
      </div>
    </div>
  </div>`);const[d,a,u]=await Promise.all([ze().catch(()=>[]),rr().catch(()=>[]),hs().catch(()=>[])]);let f="สามัญ";const x=()=>{document.querySelectorAll(".hr-term-tab").forEach(I=>{const R=I.dataset.hrTerm===`${i}/${n}`;I.className=R?"hr-term-tab px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white transition":"hr-term-tab px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition"});const D=document.getElementById("hr-term-label");D&&(D.textContent=`ภาคเรียน ${i}/${n}`)},y=D=>Object.fromEntries(D.filter(I=>I.category===f).map(I=>[I.main_room,I])),b=()=>{document.querySelectorAll(".hr-tab").forEach(D=>{const I=D.dataset.hrTab===f;D.className=I?"hr-tab px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white transition":"hr-tab px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition"})},C=async()=>{x(),b();const D=await Mt(n,i),I=y(D),R=f==="สามัญ"?a:u,A=document.getElementById("homeroom-table-wrap");if(!R.length){A.innerHTML=`<div class="text-center py-12 text-gray-400">
        <p class="text-3xl mb-2">🏠</p><p>ยังไม่พบห้องเรียนประเภท${f}</p></div>`;return}A.innerHTML=`<table class="w-full text-sm">
      <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
        <tr>
          <th class="px-5 py-3 text-left">ห้อง</th>
          <th class="px-5 py-3 text-left">ครูที่ปรึกษา</th>
          <th class="px-5 py-3 text-right">จัดการ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        ${R.map(h=>{var m,E;const g=I[h];return`
        <tr class="hover:bg-gray-50 transition">
          <td class="px-5 py-3 font-semibold text-gray-800">${h}</td>
          <td class="px-5 py-3 text-gray-600">
            ${g?`<span class="font-medium text-gray-800">${((m=g.teachers)==null?void 0:m.full_name)??"—"}</span>
                 <span class="text-xs text-gray-400 ml-1">${(E=g.teachers)!=null&&E.teacher_code?`(${g.teachers.teacher_code})`:""}</span>`:`<button onclick="window._openHomeroomPicker('${Xe(h)}','${f}')"
                   class="text-xs font-medium text-amber-600 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-full">
                   ยังไม่มีครูที่ปรึกษา
                 </button>`}
          </td>
          <td class="px-5 py-3 text-right">
            <button onclick="window._openHomeroomPicker('${Xe(h)}','${f}')"
              class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3">${g?"เปลี่ยน":"เลือกครู"}</button>
            ${g?`<button onclick="window._deleteHomeroom(${g.id},'${Xe(h)}')"
              class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>`:""}
          </td>
        </tr>`}).join("")}
      </tbody>
    </table>`};await C(),window._deleteHomeroom=async(D,I)=>{if(confirm(`ยืนยันลบครูที่ปรึกษาห้อง ${I}?`))try{await or(D),S("ลบแล้ว","success"),await C()}catch{S("ลบไม่สำเร็จ","error")}},window._openHomeroomPicker=(D,I)=>{var w;(w=document.getElementById("hr-picker"))==null||w.remove();let R=null;const A=document.createElement("div");A.id="hr-picker",A.className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4",A.innerHTML=`
      <div class="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl shadow-2xl p-5">
        <div class="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 class="font-bold text-gray-800">เลือกครูที่ปรึกษา</h3>
            <p class="text-xs text-gray-400 mt-0.5">${I} · ห้อง ${D}</p>
          </div>
          <button id="hrp-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <div class="grid grid-cols-2 gap-3 mb-3">
          <input id="hrp-code" class="${Be}" placeholder="พิมพ์รหัสครู" autocomplete="off" />
          <input id="hrp-name" class="${Be}" placeholder="พิมพ์ชื่อครู" autocomplete="off" />
        </div>
        <div id="hrp-results" class="border border-gray-100 rounded-xl overflow-y-auto mb-4" style="max-height:240px"></div>
        <button id="hrp-save" disabled
          class="w-full py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold disabled:opacity-40">
          เลือกครูที่ปรึกษา
        </button>
      </div>`,document.body.appendChild(A);const h=A.querySelector("#hrp-results"),g=A.querySelector("#hrp-save"),m=$=>{h.innerHTML=$.length?$.slice(0,20).map(L=>`
          <button type="button" data-id="${L.id}"
            class="hrp-option w-full px-4 py-3 text-left text-sm hover:bg-indigo-50 border-b border-gray-50 last:border-0">
            <span class="font-mono text-xs text-gray-400 mr-2">${L.teacher_code??"—"}</span>
            <span class="font-medium text-gray-800">${L.full_name}</span>
          </button>`).join(""):'<p class="px-4 py-8 text-center text-sm text-gray-400">ไม่พบครู</p>',h.querySelectorAll(".hrp-option").forEach(L=>{L.addEventListener("click",()=>{R=d.find(N=>String(N.id)===L.dataset.id),h.querySelectorAll(".hrp-option").forEach(N=>N.classList.remove("bg-emerald-50","text-emerald-700")),L.classList.add("bg-emerald-50","text-emerald-700"),g.disabled=!1})})},E=()=>{const $=A.querySelector("#hrp-code").value.trim().toLowerCase(),L=A.querySelector("#hrp-name").value.trim().toLowerCase();m(d.filter(N=>(!$||(N.teacher_code??"").toLowerCase().includes($))&&(!L||(N.full_name??"").toLowerCase().includes(L))))};A.querySelector("#hrp-close").addEventListener("click",()=>A.remove()),A.addEventListener("click",$=>{$.target===A&&A.remove()}),A.querySelector("#hrp-code").addEventListener("input",E),A.querySelector("#hrp-name").addEventListener("input",E),g.addEventListener("click",async()=>{if(R){g.disabled=!0,g.textContent="กำลังบันทึก...";try{await _s({teacher_id:R.id,main_room:D,category:I,academic_year:n,semester:i}),S("บันทึกครูที่ปรึกษาสำเร็จ","success"),A.remove(),await C()}catch($){S("บันทึกไม่สำเร็จ: "+pe($),"error"),g.disabled=!1,g.textContent="เลือกครูที่ปรึกษา"}}}),m(d)};const c=()=>{const D=[...d].sort((I,R)=>String(I.full_name??"").localeCompare(String(R.full_name??""),"th")).map((I,R)=>`${R+1}. ${I.teacher_code??"ไม่มีรหัส"} | ${I.full_name??"ไม่มีชื่อ"} | ${I.category??"ไม่ระบุประเภท"}`).join(`
`);return`ฉันจะแนบภาพหรือ PDF คำสั่งแต่งตั้งครูที่ปรึกษาให้คุณอ่าน
กรุณาอ่านเฉพาะข้อมูลห้องเรียนและชื่อครูที่ปรึกษาจากเอกสาร แล้วส่งผลลัพธ์เป็น JSON โดยครอบ JSON ทั้งหมดไว้ในกล่องโค้ด Markdown ชนิด json เพียงกล่องเดียว (เปิดด้วย \`\`\`json และปิดด้วย \`\`\`) เพื่อให้ครูเห็นปุ่มคัดลอกโค้ดได้ชัดเจน ห้ามมีคำอธิบายก่อนหรือหลังกล่อง

ข้อสำคัญ:
- คัดลอกชื่อครูตามที่ปรากฏในคำสั่งลงใน teacher_name_from_order ห้ามเดาหรือแก้ชื่อให้ถูกเอง
- ใช้รายชื่อครูอ้างอิงด้านล่างเพื่อช่วยหาชื่อที่ตรงกัน หากพบชื่อใกล้เคียง ให้ใส่ชื่อที่ตรงจากรายการลงใน teacher_name_suggestion
- teacher_name_suggestion และ teacher_code_suggestion เป็นเพียงคำแนะนำจากรายการอ้างอิง ระบบจะตรวจสอบซ้ำอีกครั้ง ห้ามถือว่าเป็นข้อมูลยืนยัน
- หากอ่านชื่อหรือห้องไม่ได้ ให้ใส่ค่าว่างและเพิ่มข้อความใน note
- หากเอกสารมีหลายหน้า ให้รวมข้อมูลทุกหน้า
- ห้ามสร้าง teacher_id หรือ teacher_code ขึ้นเอง
- ใช้ category เป็น "สามัญ" หรือ "ศาสนา" เท่านั้น

รูปแบบ JSON ที่ต้องส่งกลับ:
{
  "academic_year": ${n},
  "semester": ${i},
  "assignments": [
    {
      "main_room": "ม.1/1 Amanah",
      "category": "สามัญ",
      "teacher_name_from_order": "ชื่อครูตามเอกสาร",
      "teacher_code_from_order": "ถ้ามีให้ระบุ ถ้าไม่มีใส่ค่าว่าง",
      "teacher_name_suggestion": "ชื่อที่ตรงจากรายชื่ออ้างอิง หรือใส่ค่าว่าง",
      "teacher_code_suggestion": "รหัสที่ตรงจากรายชื่ออ้างอิง หรือใส่ค่าว่าง",
      "source_page": 1,
      "note": "ข้อสังเกตเกี่ยวกับการอ่านเอกสาร"
    }
  ]
}

ตรวจสอบให้ครบทุกห้องในคำสั่ง และรักษาการสะกดชื่อในเอกสารตามต้นฉบับ แม้จะสงสัยว่าสะกดผิดก็ตาม

รายชื่อครูทั้งหมดในระบบ ปพ.5 สำหรับใช้อ้างอิงเท่านั้น:
${D||"ไม่พบรายชื่อครู"}`},v=()=>{var z;(z=document.getElementById("hr-ai-import-modal"))==null||z.remove();const D=document.createElement("div");D.id="hr-ai-import-modal",D.className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4",D.innerHTML=`
      <div class="bg-white w-full sm:max-w-5xl max-h-[94vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl">
        <div class="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-gray-100 px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
          <div>
            <h3 class="font-bold text-gray-800">🤖 นำเข้าครูที่ปรึกษาจากคำสั่งแต่งตั้ง</h3>
            <p class="text-xs text-gray-500 mt-1">ให้ AI อ่านเอกสารและสร้าง JSON จากนั้นระบบจะจับคู่กับชื่อครูจริงใน ปพ.5</p>
          </div>
          <button id="hr-ai-close" type="button" class="text-gray-400 hover:text-gray-700 text-xl">✕</button>
        </div>

        <div class="p-5 sm:p-7 space-y-5">
          <div class="rounded-2xl border border-violet-100 bg-violet-50 p-4 text-xs text-violet-900 leading-relaxed">
            <b>หลักการตรวจสอบ:</b> ระบบจะยึดชื่อครูและรหัสครูในฐานข้อมูล ปพ.5 เป็นข้อมูลหลัก ชื่อที่ AI อ่านได้จะใช้เป็นเพียงข้อมูลสำหรับจับคู่เท่านั้น และจะไม่บันทึกจนกว่าจะตรวจสอบและยืนยัน
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section class="rounded-2xl border border-gray-200 p-4">
              <div class="flex items-center justify-between gap-2 mb-2">
                <div>
                  <h4 class="font-semibold text-sm text-gray-800">1) คำสั่งสำหรับ AI</h4>
                  <p class="text-[11px] text-gray-400 mt-0.5">คัดลอกคำสั่งนี้ แล้วแนบเอกสารคำสั่งแต่งตั้งให้ AI</p>
                </div>
                <div class="flex gap-2"><button id="hr-ai-generate-prompt" type="button" class="text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 px-3 py-1.5 rounded-lg">⚡ สร้าง Prompt</button><button id="hr-ai-copy-prompt" type="button" hidden disabled aria-disabled="true" class="text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg disabled:opacity-40">📋 คัดลอก</button></div>
              </div>
              <textarea id="hr-ai-prompt" readonly rows="15" placeholder="กด ⚡ สร้าง Prompt ก่อนคัดลอก" class="w-full ${Be} text-xs leading-5 resize-y bg-gray-50"></textarea>
            </section>

            <section class="rounded-2xl border border-gray-200 p-4">
              <h4 class="font-semibold text-sm text-gray-800">2) วาง JSON ที่ AI สร้าง</h4>
              <p class="text-[11px] text-gray-400 mt-0.5 mb-2">รองรับ JSON ที่ครอบด้วยเครื่องหมาย \`\`\`json ... \`\`\` ด้วย</p>
              <textarea id="hr-ai-json" rows="15" class="w-full ${Be} text-xs leading-5 resize-y font-mono" placeholder="วาง JSON ที่ได้จาก AI ที่นี่"></textarea>
              <button id="hr-ai-parse" type="button" class="w-full mt-3 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold">🔍 ตรวจสอบและจับคู่ชื่อครู</button>
              <p id="hr-ai-error" class="hidden text-xs text-red-600 mt-2 whitespace-pre-wrap"></p>
            </section>
          </div>

          <section id="hr-ai-preview-wrap" class="hidden rounded-2xl border border-gray-200 overflow-hidden">
            <div class="bg-gray-50 px-4 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 class="font-semibold text-sm text-gray-800">3) ตรวจสอบรายการก่อนบันทึก</h4>
                <p id="hr-ai-summary" class="text-xs text-gray-500 mt-0.5"></p>
              </div>
              <span class="text-[11px] text-amber-700 bg-amber-50 rounded-lg px-3 py-1.5">ชื่อสีเหลืองต้องตรวจสอบด้วยตนเอง</span>
            </div>
            <div id="hr-ai-preview" class="p-4 space-y-3 max-h-[42vh] overflow-y-auto"></div>
          </section>
        </div>

        <div class="sticky bottom-0 bg-white/95 backdrop-blur border-t border-gray-100 px-5 sm:px-7 py-4 flex flex-col-reverse sm:flex-row justify-end gap-2">
          <button id="hr-ai-cancel" type="button" class="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="hr-ai-apply" type="button" disabled class="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed">✅ ยืนยันนำเข้าและบันทึก</button>
        </div>
      </div>`,document.body.appendChild(D);const I=D.querySelector("#hr-ai-prompt"),R=$s({copyButton:D.querySelector("#hr-ai-copy-prompt")}),A=()=>D.remove();D.querySelector("#hr-ai-close").addEventListener("click",A),D.querySelector("#hr-ai-cancel").addEventListener("click",A),D.addEventListener("click",j=>{j.target===D&&A()}),D.querySelector("#hr-ai-generate-prompt").addEventListener("click",()=>{I.value=c(),R.markGenerated(),D.querySelector("#hr-ai-copy-prompt").textContent="📋 คัดลอก",S("สร้างคำสั่ง AI รายชื่อครูที่ปรึกษาแล้ว","success")}),D.querySelector("#hr-ai-copy-prompt").addEventListener("click",async j=>{if(!R.isReady()){S("กรุณากด “สร้าง Prompt” ก่อนคัดลอก","warning");return}try{await navigator.clipboard.writeText(I.value),j.currentTarget.textContent="คัดลอกแล้ว ✅",setTimeout(()=>{document.body.contains(j.currentTarget)&&(j.currentTarget.textContent="📋 คัดลอก")},1500)}catch{I.select(),document.execCommand("copy"),S("คัดลอกแล้ว ✅","success")}});let h=[];const g=D.querySelector("#hr-ai-error"),m=D.querySelector("#hr-ai-preview-wrap"),E=D.querySelector("#hr-ai-preview"),w=D.querySelector("#hr-ai-apply"),$=D.querySelector("#hr-ai-summary"),L=j=>String(j??"").trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),N=(j,F)=>{const U=String(F??"").trim().toLowerCase();if(U){const V=d.filter(ne=>String(ne.teacher_code??"").trim().toLowerCase()===U);if(V.length===1)return{teacher:V[0],status:"exact",score:1};if(V.length>1)return{teacher:V[0],status:"ambiguous",score:1}}const W=wt(j),ae=d.filter(V=>wt(V.full_name)===W);if(ae.length===1)return{teacher:ae[0],status:"exact",score:1};if(ae.length>1)return{teacher:ae[0],status:"ambiguous",score:1};const q=d.map(V=>({teacher:V,score:xd(j,V.full_name)})).sort((V,ne)=>ne.score-V.score)[0];return q&&q.score>=.72?{...q,status:"suggested"}:{teacher:null,status:"unmatched",score:(q==null?void 0:q.score)??0}},M=(j,F)=>{const U=String(j??"").trim().replace(/^ห้อง\s*/u,""),W=F==="ศาสนา"?u:a,ae=U.replace(/\s+/g,"").toLowerCase();return W.find(X=>String(X).replace(/\s+/g,"").toLowerCase()===ae)??null},_=j=>{if(!j.teacherId||!j.mainRoom)return{label:"ไม่พบข้อมูล ต้องเลือกเอง",cls:"text-red-700 bg-red-50 border-red-100"};const F=j.matchStatus==="exact"||j.teacherReviewed,U=j.roomExact||j.roomReviewed;return F&&U?{label:j.matchStatus==="exact"&&j.roomExact?"ตรงกับฐานข้อมูล":"ตรวจสอบแล้ว",cls:"text-emerald-700 bg-emerald-50 border-emerald-100"}:{label:"โปรดตรวจสอบ",cls:"text-amber-700 bg-amber-50 border-amber-100"}},k=()=>{const j=h.filter(U=>!U.mainRoom||!U.teacherId),F=h.filter(U=>U.matchStatus!=="exact"&&!U.teacherReviewed||!U.roomExact&&!U.roomReviewed);w.disabled=!h.length||j.length>0||F.length>0,h.length?j.length?$.textContent=`ทั้งหมด ${h.length} รายการ · ยังเลือกข้อมูลไม่ครบ ${j.length} รายการ`:F.length?$.textContent=`ทั้งหมด ${h.length} รายการ · กรุณาตรวจสอบอีก ${F.length} รายการ`:$.textContent=`ทั้งหมด ${h.length} รายการ · พร้อมบันทึก`:$.textContent=""},T=()=>{E.innerHTML=h.map((j,F)=>{const U=_(j),W=j.category==="ศาสนา"?u:a,ae=[...d].sort((X,q)=>String(X.full_name??"").localeCompare(String(q.full_name??""),"th"));return`<div class="ai-advisor-row rounded-2xl border border-gray-200 p-3 sm:p-4" data-ai-row="${F}">
          <div class="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div>
              <p class="text-sm font-bold text-gray-800">รายการที่ ${F+1}</p>
              <p class="text-xs text-gray-500 mt-1">ชื่อในคำสั่ง: <span class="font-medium text-gray-700">${Y(j.sourceName||"ไม่ระบุ")}</span>${j.sourceCode?` · รหัสในคำสั่ง: ${Y(j.sourceCode)}`:""}</p>
              ${j.suggestedName?`<p class="text-[11px] text-indigo-500 mt-1">AI แนะนำจากรายชื่อระบบ: ${Y(j.suggestedName)}${j.suggestedCode?` (${Y(j.suggestedCode)})`:""}</p>`:""}
              ${j.note?`<p class="text-[11px] text-gray-400 mt-1">หมายเหตุ AI: ${Y(j.note)}</p>`:""}
            </div>
            <span class="ai-row-status text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${U.cls}">${U.label}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
            <label class="text-xs text-gray-500">ประเภท
              <select data-ai-category="${F}" class="${Be} w-full mt-1">
                <option value="สามัญ" ${j.category==="สามัญ"?"selected":""}>สามัญ</option>
                <option value="ศาสนา" ${j.category==="ศาสนา"?"selected":""}>ศาสนา</option>
              </select>
            </label>
            <label class="text-xs text-gray-500">ห้องเรียน
              <select data-ai-room="${F}" class="${Be} w-full mt-1">
                <option value="">— เลือกห้อง —</option>
                ${W.map(X=>`<option value="${Y(X)}" ${X===j.mainRoom?"selected":""}>${Y(X)}</option>`).join("")}
              </select>
            </label>
            <label class="text-xs text-gray-500">ชื่อครูในระบบ ปพ.5
              <select data-ai-teacher="${F}" class="${Be} w-full mt-1">
                <option value="">— เลือกครู —</option>
                ${ae.map(X=>`<option value="${Y(X.id)}" ${String(X.id)===String(j.teacherId??"")?"selected":""}>${Y(X.full_name)}${X.teacher_code?` (${Y(X.teacher_code)})`:""}</option>`).join("")}
              </select>
            </label>
          </div>
        </div>`}).join(""),E.querySelectorAll("[data-ai-category]").forEach(j=>j.addEventListener("change",F=>{const U=h[Number(F.currentTarget.dataset.aiCategory)];U.category=F.currentTarget.value,U.mainRoom=null,U.roomExact=!1,U.roomReviewed=!0,T(),k()})),E.querySelectorAll("[data-ai-room]").forEach(j=>j.addEventListener("change",F=>{const U=h[Number(F.currentTarget.dataset.aiRoom)];U.mainRoom=F.currentTarget.value||null,U.roomReviewed=!0,T(),k()})),E.querySelectorAll("[data-ai-teacher]").forEach(j=>j.addEventListener("change",F=>{const U=h[Number(F.currentTarget.dataset.aiTeacher)];U.teacherId=F.currentTarget.value?Number(F.currentTarget.value):null,U.teacherReviewed=!0,T(),k()})),k()};D.querySelector("#hr-ai-parse").addEventListener("click",()=>{g.classList.add("hidden");try{const j=JSON.parse(L(D.querySelector("#hr-ai-json").value)),F=Array.isArray(j)?j:j.assignments??j.homeroom_assignments??j.data??j.rows;if(!Array.isArray(F)||!F.length)throw new Error("ไม่พบรายการ assignments ใน JSON");const U=new Set;h=F.map((W,ae)=>{var Ee;const X=["สามัญ","ศาสนา"].includes(W.category)?W.category:f,q=W.teacher_name_from_order??W.teacher_name??W.teacher??W.advisor_name??"",V=W.teacher_code_from_order??W.teacher_code??W.code??"",ne=W.teacher_name_suggestion??W.matched_teacher_name??"",H=W.teacher_code_suggestion??W.matched_teacher_code??"",K=W.main_room??W.room??W.class_name??W.classroom??"",se=M(K,X),re=N(q,V),xe=N(ne,H),me=re.status==="exact"?re:xe.teacher?{...xe,status:"suggested"}:re,$e=`${X}|${se??String(K).trim()}`,fe=U.has($e);return U.add($e),{category:X,sourceName:q,sourceCode:V,suggestedName:ne,suggestedCode:H,note:W.note??"",sourcePage:W.source_page??"",mainRoom:se,roomExact:!!se,roomReviewed:!1,teacherId:((Ee=me.teacher)==null?void 0:Ee.id)??null,teacherReviewed:!1,matchStatus:fe?"ambiguous":me.status,matchScore:me.score}}),m.classList.remove("hidden"),T()}catch(j){g.textContent=`อ่าน JSON ไม่สำเร็จ: ${j.message}`,g.classList.remove("hidden"),m.classList.add("hidden"),h=[],k()}}),w.addEventListener("click",async()=>{if(w.disabled)return;const j=await Mt(n,i).catch(()=>[]),F=h.filter(U=>{const W=j.find(ae=>ae.main_room===U.mainRoom&&ae.category===U.category);return!W||Number(W.teacher_id)!==Number(U.teacherId)}).length;if(confirm(`ยืนยันนำเข้าครูที่ปรึกษา ${h.length} รายการ?

ระบบจะเพิ่มหรือเปลี่ยนรายการที่แตกต่างจำนวน ${F} รายการ ในภาคเรียน ${i}/${n}`)){w.disabled=!0,w.textContent="กำลังบันทึก...";try{const U=await Ar(h.map(W=>({teacher_id:W.teacherId,main_room:W.mainRoom,category:W.category,academic_year:n,semester:i})));S(`นำเข้าครูที่ปรึกษาสำเร็จ ${U.length} รายการ ✅`,"success"),A(),await C()}catch(U){S(`บันทึกไม่สำเร็จ: ${pe(U)}`,"error"),w.disabled=!1,w.textContent="✅ ยืนยันนำเข้าและบันทึก"}}})};(O=document.getElementById("hr-ai-import"))==null||O.addEventListener("click",v),document.querySelectorAll(".hr-term-tab").forEach(D=>{D.addEventListener("click",async()=>{const[I,R]=String(D.dataset.hrTerm??"").split("/").map(Number);!Number.isInteger(I)||!Number.isInteger(R)||(i=I,n=R,await C())})}),document.querySelectorAll(".hr-tab").forEach(D=>{D.addEventListener("click",async()=>{f=D.dataset.hrTab,await C()})}),(P=document.getElementById("hr-export-csv"))==null||P.addEventListener("click",async()=>{try{const D=await Mt(n,i),I=y(D),R=f==="สามัญ"?a:u,A=["ห้อง","ชื่อสกุลครูที่ปรึกษา","เบอร์ติดต่อ"],h=R.map($=>{var N,M;const L=I[$];return[$,((N=L==null?void 0:L.teachers)==null?void 0:N.full_name)??"",((M=L==null?void 0:L.teachers)==null?void 0:M.phone)??""]}),g="\uFEFF"+[A,...h].map($=>$.map(L=>`"${String(L).replace(/"/g,'""')}"`).join(",")).join(`
`),m=new Blob([g],{type:"text/csv;charset=utf-8"}),E=URL.createObjectURL(m),w=document.createElement("a");w.href=E,w.download=`ครูที่ปรึกษา-${f}-${i}-${n}.csv`,document.body.appendChild(w),w.click(),w.remove(),URL.revokeObjectURL(E),S("ดาวน์โหลด CSV แล้ว ✅","success")}catch(D){S("ดาวน์โหลดไม่สำเร็จ: "+pe(D),"error")}})}async function sn(){Se("score-col-config"),document.getElementById("page-title").textContent="คอลัมน์คะแนน (Sheet)";const e=d=>{let a=0;for(const u of d)a=a*26+u.charCodeAt(0)-64;return a},s=d=>{let a="";for(;d>0;)d--,a=String.fromCharCode(65+d%26)+a,d=Math.floor(d/26);return a},t=(d,a)=>{const u=[];for(let f=e(d);f<=e(a);f++)u.push(s(f));return u},r=[{label:"EH – EV (กลางภาค/ระหว่างเรียน)",cols:t("EH","EV"),color:"bg-blue-100 text-blue-700 border-blue-300"},{label:"EX – FE (ปลายภาค)",cols:t("EX","FE"),color:"bg-purple-100 text-purple-700 border-purple-300"}];r.flatMap(d=>d.cols);const l=["วิชาการ","ภาษา","ชีวิต","ศาสนามัธยม","ศาสนาปวช","สามัญปวช"],o=["ระหว่างเรียน","กลางภาค","ปลายภาค"],p=await gr().catch(()=>[]),n={};l.forEach(d=>{n[d]={},o.forEach(a=>{const u=p.find(f=>f.skill_group===d&&f.assignment_type===a);n[d][a]=new Set(u?u.allowed_columns.split(",").map(f=>f.trim()).filter(Boolean):[])})});const i=(d,a)=>r.map(u=>`
    <div class="flex flex-wrap gap-1 pb-1">
      <span class="text-xs text-gray-300 w-full">${u.label}</span>
      ${u.cols.map(f=>`<button type="button"
          class="col-btn px-1.5 py-0.5 rounded text-xs font-mono border transition
                 ${n[d][a].has(f)?"bg-emerald-500 text-white border-emerald-500":"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}"
          data-sg="${d}" data-at="${a}" data-col="${f}">
          ${f}
        </button>`).join("")}
    </div>`).join("");_e(`<div class="max-w-5xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">คลิกปุ่มคอลัมน์เพื่อเลือก (สีเขียว = อนุญาต)</p>
      </div>
      <button id="scc-save-btn"
        class="btn-primary px-6 py-2.5 text-white text-sm font-semibold rounded-xl">
        💾 บันทึกทั้งหมด
      </button>
    </div>

    <!-- Legend -->
    <div class="flex flex-wrap gap-3 mb-4 text-xs">
      ${r.map(d=>`
      <div class="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-lg border border-gray-100 shadow-sm">
        <span class="w-3 h-3 rounded ${d.color.split(" ")[0]} border ${d.color.split(" ")[2]}"></span>
        <span class="text-gray-600 font-mono font-medium">${d.label}</span>
      </div>`).join("")}
      <div class="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-lg border border-gray-100 shadow-sm">
        <span class="w-3 h-3 rounded bg-emerald-500"></span>
        <span class="text-gray-600">= เลือกแล้ว</span>
      </div>
    </div>

    <!-- Grid per skill group -->
    <div class="space-y-4">
      ${l.map(d=>`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="px-5 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
          <h3 class="font-semibold text-gray-800">กลุ่มทักษะ: ${d}</h3>
          <label class="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
            <input type="checkbox" class="scc-lock w-3.5 h-3.5 rounded" data-sg="${d}"
              ${p.find(a=>a.skill_group===d&&a.is_fixed)?"checked":""} />
            ล็อก (ครูเลือกเองไม่ได้)
          </label>
        </div>
        <div class="divide-y divide-gray-50">
          ${o.map(a=>`
          <div class="px-5 py-3">
            <div class="flex items-start gap-4">
              <div class="w-24 flex-shrink-0 pt-1">
                <span class="text-xs font-medium text-gray-600">${a}</span>
                <p class="text-xs text-gray-400 mt-0.5" id="scc-count-${d.replace(/\s/g,"_")}-${a.replace(/\s/g,"_")}">
                  ${n[d][a].size} คอลัมน์
                </p>
              </div>
              <div class="flex-1 space-y-1">
                ${i(d,a)}
              </div>
              <button type="button" class="scc-clear-btn text-xs text-gray-400 hover:text-red-400 flex-shrink-0 pt-1"
                data-sg="${d}" data-at="${a}">ล้าง</button>
            </div>
          </div>`).join("")}
        </div>
      </div>`).join("")}
    </div>
  </div>`),document.addEventListener("click",d=>{const a=d.target.closest(".col-btn");if(!a)return;const{sg:u,at:f,col:x}=a.dataset;n[u][f].has(x)?(n[u][f].delete(x),a.className=a.className.replace("bg-emerald-500 text-white border-emerald-500","bg-white text-gray-500 border-gray-200 hover:border-gray-400")):(n[u][f].add(x),a.className=a.className.replace("bg-white text-gray-500 border-gray-200 hover:border-gray-400","bg-emerald-500 text-white border-emerald-500"));const y=document.getElementById(`scc-count-${u.replace(/\s/g,"_")}-${f.replace(/\s/g,"_")}`);y&&(y.textContent=`${n[u][f].size} คอลัมน์`);const b=document.querySelector(`.scc-clear-btn[data-sg="${u}"][data-at="${f}"]`);b&&(b.style.opacity=n[u][f].size>0?"1":"0.3")}),document.querySelectorAll(".scc-clear-btn").forEach(d=>{d.addEventListener("click",()=>{const{sg:a,at:u}=d.dataset;n[a][u].clear(),document.querySelectorAll(`.col-btn[data-sg="${a}"][data-at="${u}"]`).forEach(x=>{x.className=x.className.replace("bg-emerald-500 text-white border-emerald-500","bg-white text-gray-500 border-gray-200 hover:border-gray-400")});const f=document.getElementById(`scc-count-${a.replace(/\s/g,"_")}-${u.replace(/\s/g,"_")}`);f&&(f.textContent="0 คอลัมน์")})}),document.getElementById("scc-save-btn").addEventListener("click",async()=>{const d=document.getElementById("scc-save-btn");d.disabled=!0,d.textContent="กำลังบันทึก...";try{const a=[];l.forEach(u=>{var x;const f=((x=document.querySelector(`.scc-lock[data-sg="${u}"]`))==null?void 0:x.checked)??!1;o.forEach(y=>{const b=[...n[u][y]].join(",");b&&a.push({skill_group:u,assignment_type:y,allowed_columns:b,is_fixed:f})})});for(const u of a)await xr(u);S(`บันทึก ${a.length} รายการสำเร็จ ✅`,"success")}catch(a){S("บันทึกไม่สำเร็จ: "+pe(a),"error")}finally{d.disabled=!1,d.textContent="💾 บันทึกทั้งหมด"}})}async function Td(){Se("subjects"),document.getElementById("page-title").textContent="เลือกคอร์สวิชา";const e=await Yt().catch(()=>[]);document.getElementById("main-content").innerHTML=`
    <div class="max-w-4xl mx-auto animate-fade">
      <div class="flex items-center gap-3 mb-5">
        <button onclick="renderSubjects()" class="text-sm text-gray-500 hover:text-indigo-600">← กลับ</button>
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        ${e.length?`<table class="w-full text-sm">
              <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                <tr>
                  <th class="px-5 py-3 text-left">รหัส / ชื่อวิชา</th>
                  <th class="px-5 py-3 text-left hidden sm:table-cell">กลุ่มสาระ</th>
                  <th class="px-5 py-3 text-center hidden md:table-cell">ชั้นปี</th>
                  <th class="px-5 py-3 text-right">เลือก</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50">
                ${e.map(s=>`
                <tr class="hover:bg-gray-50 transition">
                  <td class="px-5 py-3">
                    <p class="font-semibold text-gray-800">${s.subject_name}</p>
                    <p class="text-xs font-mono text-indigo-500">${s.subject_code??"—"}</p>
                  </td>
                  <td class="px-5 py-3 hidden sm:table-cell">
                    ${s.dept?`<span class="px-2 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-700">${s.dept}</span>`:"—"}
                  </td>
                  <td class="px-5 py-3 text-center text-xs text-gray-500 hidden md:table-cell">${s.grade_level??"—"}</td>
                  <td class="px-5 py-3 text-right">
                    <button onclick="window._adminRegisterClass(${s.id})"
                      class="btn-primary px-4 py-1.5 text-white text-xs font-medium rounded-lg">
                      ลงทะเบียนห้อง
                    </button>
                  </td>
                </tr>`).join("")}
              </tbody>
            </table>`:'<div class="text-center py-16 text-gray-400"><p class="text-4xl mb-3">📖</p><p>ยังไม่มีคอร์สวิชา — สร้างคอร์สก่อน</p></div>'}
      </div>
    </div>`,window.renderSubjects=_t}async function nn(){var l;Se("holidays"),document.getElementById("page-title").textContent="วันหยุดโรงเรียน";const e=await je().catch(()=>({})),s=e.academicYear??e.academic_year??new Date().getFullYear()+543,t=e.semester??1,r=async()=>{const o=await jr(s,t).catch(()=>[]),p=document.getElementById("holiday-table");if(p){if(!o.length){p.innerHTML=`<div class="text-center py-10 text-gray-400">
        <p class="text-3xl mb-2">📅</p><p>ยังไม่มีวันหยุดในภาคเรียนนี้</p></div>`;return}p.innerHTML=`<table class="w-full text-sm">
      <thead class="bg-gray-50 text-xs text-gray-500 uppercase">
        <tr>
          <th class="px-4 py-3 text-left">วันที่</th>
          <th class="px-4 py-3 text-left">คำอธิบาย</th>
          <th class="px-4 py-3 text-right">จัดการ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        ${o.map(n=>`
          <tr class="hover:bg-gray-50">
            <td class="px-4 py-3 font-mono text-indigo-600">${n.holiday_date}</td>
            <td class="px-4 py-3 text-gray-700">${n.description??"—"}</td>
            <td class="px-4 py-3 text-right">
              <button onclick="window._deleteHoliday(${n.id})"
                class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>
            </td>
          </tr>`).join("")}
      </tbody>
    </table>`}};_e(`<div class="max-w-3xl mx-auto animate-fade space-y-5">
    <div>
      <p class="text-xs text-gray-400 mt-0.5">ปีการศึกษา ${s} ภาค ${t} — ระบบจะ highlight วันนี้ในตารางเช็คชื่อ</p>
    </div>

    <!-- Add form -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 class="text-sm font-semibold text-gray-700 mb-3">เพิ่มวันหยุด</h3>
      <div class="flex flex-wrap gap-3">
        <input id="hol-date" type="date" class="${Ze} flex-1 min-w-40" />
        <input id="hol-desc" type="text" placeholder="คำอธิบาย (ไม่บังคับ)"
          class="${Ze} flex-1 min-w-40" />
        <button id="hol-add" class="btn-primary px-5 py-2 text-white text-sm font-medium rounded-xl">
          ＋ เพิ่ม
        </button>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="holiday-table"></div>
    </div>
  </div>`),await r(),(l=document.getElementById("hol-add"))==null||l.addEventListener("click",async()=>{const o=document.getElementById("hol-date").value,p=document.getElementById("hol-desc").value.trim()||null;if(!o){S("กรุณาเลือกวันที่","warning");return}const n=parseInt(o.slice(0,4),10),i=new Date().getFullYear();if(Math.abs(n-i)>3){S(`ปี ${n} ดูผิดปกติ (พ.ศ. หรือเปล่า? ปีปัจจุบันคือ ค.ศ. ${i}) กรุณาตรวจสอบวันที่อีกครั้ง`,"error");return}try{await sr({holiday_date:o,description:p,academic_year:s,semester:t}),document.getElementById("hol-date").value="",document.getElementById("hol-desc").value="",S("เพิ่มวันหยุดแล้ว","success"),await r()}catch(d){S("เกิดข้อผิดพลาด: "+pe(d),"error")}}),window._deleteHoliday=async o=>{if(confirm("ลบวันหยุดนี้?"))try{await nr(o),S("ลบแล้ว","success"),await r()}catch{S("ลบไม่สำเร็จ","error")}}}function rn(){Se("import"),document.getElementById("page-title").textContent="นำเข้าข้อมูล CSV",_e(`
    <div class="max-w-4xl mx-auto animate-fade">

      <!-- Tab -->
      <div class="flex gap-2 mb-6">
        <button id="tab-teachers" onclick="switchImportTab('teachers')"
          class="px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white">
          👩‍🏫 นำเข้าครู
        </button>
        <button id="tab-students" onclick="switchImportTab('students')"
          class="px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50">
          👦 นำเข้านักเรียน
        </button>
      </div>

      <!-- Hint -->
      <div id="import-hint" class="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-5 text-sm text-blue-700">
        <b>รูปแบบ CSV ครู:</b> teacher_code, teacher_name, phone, category (สามัญ/ศาสนา)
      </div>

      <!-- Drop Zone -->
      <div id="drop-zone"
        class="border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center
               hover:border-indigo-400 hover:bg-indigo-50 transition cursor-pointer">
        <p class="text-4xl mb-3">📂</p>
        <p class="font-semibold text-gray-700">ลากไฟล์ CSV มาวางที่นี่</p>
        <p class="text-sm text-gray-400 mt-1">หรือ</p>
        <label class="mt-3 inline-block cursor-pointer">
          <span class="btn-primary px-5 py-2 text-white text-sm font-medium rounded-xl">
            เลือกไฟล์
          </span>
          <input id="csv-file" type="file" accept=".csv" class="hidden" />
        </label>
      </div>

      <!-- Preview -->
      <div id="import-preview" class="mt-6 hidden">
        <div class="flex items-center justify-between mb-3">
          <p id="preview-count" class="text-sm font-semibold text-gray-700"></p>
          <button id="btn-import"
            class="btn-primary px-6 py-2.5 text-white text-sm font-semibold rounded-xl">
            นำเข้าทั้งหมด
          </button>
        </div>
        <div id="preview-table"></div>
        <div id="import-progress" class="hidden mt-4">
          <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div id="progress-bar" class="h-full bg-indigo-500 transition-all duration-300" style="width:0%"></div>
          </div>
          <p id="progress-text" class="text-xs text-gray-500 mt-1 text-center"></p>
        </div>
      </div>

    </div>`);let e="teachers",s=[];window.switchImportTab=l=>{e=l,s=[],document.getElementById("import-preview").classList.add("hidden");const o={teachers:"<b>รูปแบบ CSV ครู:</b> teacher_code, teacher_name, phone, category (สามัญ/ศาสนา)",students:"<b>รูปแบบ CSV นักเรียน:</b> student_id, student_name, grade_general, grade_religion, photo_url, house_color, sports_shirt_size"};document.getElementById("import-hint").innerHTML=o[l],document.getElementById("tab-teachers").className=l==="teachers"?"px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white":"px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50",document.getElementById("tab-students").className=l==="students"?"px-5 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white":"px-5 py-2 rounded-xl text-sm font-semibold bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"};const t=l=>{if(!l||!l.name.endsWith(".csv")){S("กรุณาเลือกไฟล์ .csv เท่านั้น","warning");return}const o=new FileReader;o.onload=p=>{s=wo(p.target.result),document.getElementById("preview-count").textContent=`พบข้อมูล ${s.length} แถว (แสดง 10 ตัวอย่างด้านล่าง)`,document.getElementById("preview-table").innerHTML=_o(s,e),document.getElementById("import-preview").classList.remove("hidden")},o.readAsText(l,"UTF-8")};document.getElementById("csv-file").addEventListener("change",l=>t(l.target.files[0]));const r=document.getElementById("drop-zone");r.addEventListener("dragover",l=>{l.preventDefault(),r.classList.add("border-indigo-400","bg-indigo-50")}),r.addEventListener("dragleave",()=>r.classList.remove("border-indigo-400","bg-indigo-50")),r.addEventListener("drop",l=>{l.preventDefault(),r.classList.remove("border-indigo-400","bg-indigo-50"),t(l.dataTransfer.files[0])}),document.getElementById("btn-import").addEventListener("click",async()=>{if(!s.length)return;const l=document.getElementById("btn-import"),o=document.getElementById("import-progress"),p=document.getElementById("progress-bar"),n=document.getElementById("progress-text");l.disabled=!0,o.classList.remove("hidden");const i=(d,a)=>{const u=Math.round(d/a*100);p.style.width=u+"%",n.textContent=`${d} / ${a} แถว`};try{const a=await(e==="teachers"?ho:vo)(s,i);if(S(`นำเข้าสำเร็จ ${a} รายการ`,"success"),p.style.width="100%",e==="students"){n.textContent="กำลังรีเฟรชรายชื่อในห้องเรียน...";try{const u=await lr();S(`รีเฟรชรายชื่อห้องเรียนแล้ว (${(u==null?void 0:u.enrolled)??0} รายการ)`,"success")}catch{}n.textContent=`นำเข้าสำเร็จ ${a} รายการ — รีเฟรชห้องเรียนแล้ว`}}catch(d){S("นำเข้าไม่สำเร็จ: "+pe(d),"error")}finally{l.disabled=!1}})}async function on(){var l,o,p;Se("payments"),document.getElementById("page-title").textContent="การชำระเงิน",_e(`<div class="max-w-2xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">ตรวจสอบสลิปและอนุมัติแพ็กเกจให้ครู</p>
      </div>
      <div class="flex gap-2">
        <button id="pay-bulk-approve"
          class="hidden text-xs px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition">
          ✅ อนุมัติที่เลือก
        </button>
        <button id="pay-approve-all"
          class="text-xs px-3 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-semibold transition">
          ✅ อนุมัติทั้งหมด
        </button>
        <button id="pay-refresh" class="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
          🔄 รีเฟรช
        </button>
      </div>
    </div>

    <!-- Filter tabs -->
    <div class="flex gap-2 mb-4 border-b border-gray-200">
      ${["ทั้งหมด","รอตรวจสอบ","อนุมัติแล้ว","ปฏิเสธ"].map((n,i)=>`<button class="pay-tab text-sm font-medium px-3 py-2 border-b-2 transition
          ${i===0?"border-indigo-600 text-indigo-600":"border-transparent text-gray-400 hover:text-gray-600"}"
          data-filter="${["all","pending","approved","rejected"][i]}">${n}</button>`).join("")}
    </div>

    <div id="pay-list" class="space-y-3">
      <div class="text-center py-12 text-gray-400">
        <div class="animate-spin text-3xl mb-2">⏳</div>
        <p class="text-sm">กำลังโหลด...</p>
      </div>
    </div>
  </div>`);let e=[],s="all";const t=()=>{const n=document.getElementById("pay-list");if(!n)return;const i={pending:0,approved:1,rejected:2},d=(s==="all"?e:e.filter(a=>a.status===s)).slice().sort((a,u)=>{const f=(i[a.status]??9)-(i[u.status]??9);return f!==0?f:new Date(u.created_at)-new Date(a.created_at)});if(!d.length){n.innerHTML=`<div class="text-center py-12 text-gray-400">
        <p class="text-3xl mb-2">📭</p>
        <p class="text-sm">ไม่มีคำขอในหมวดนี้</p>
      </div>`;return}n.innerHTML=d.map(a=>{var y,b,C,c,v;const u={pending:{label:"⏳ รอตรวจสอบ",cls:"bg-amber-100 text-amber-700"},approved:{label:"✅ อนุมัติแล้ว",cls:"bg-emerald-100 text-emerald-700"},rejected:{label:"❌ ปฏิเสธ",cls:"bg-red-100 text-red-700"}}[a.status]??{label:a.status,cls:"bg-gray-100 text-gray-600"},f={semester:`📦 เหมาทั้งเทอม (${a.amount??299} บ.)`,per_subject:`📘 รายห้อง ${parseInt(a.room_count??1)||1} ห้อง (${a.amount??49} บ.)`,donation:a.supporter_renewal_entitlement_id?`🎁 ต่ออายุผู้สนับสนุน ระดับ ${a.donation_tier??"-"} · ${a.amount??0} บ. (ลด ${a.discount_percent??0}%)`:`☕ โดเนท ${a.amount??0} บ.`,school_sponsored:"🏫 ขอสิทธิ์จากโรงเรียน (ไม่มีค่าใช้จ่าย)"}[a.package_type]??`${a.package_type} (${a.amount??0} บ.)`,x=new Date(a.created_at).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"});return`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden" data-id="${a.id}">

        <!-- Header การ์ด -->
        <div class="flex items-center justify-between px-4 py-3 border-b border-gray-50">
          <div class="flex items-center gap-3">
            ${a.status==="pending"?`<input type="checkbox" class="pay-cb w-4 h-4 rounded accent-emerald-600 flex-shrink-0" data-id="${a.id}" data-teacher="${(y=a.teachers)==null?void 0:y.id}" data-pkg="${a.package_type}" />`:""}
            <div class="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-sm flex-shrink-0">
              ${(((b=a.teachers)==null?void 0:b.full_name)??"?").charAt(0)}
            </div>
            <div>
              <p class="font-semibold text-gray-800 text-sm">${((C=a.teachers)==null?void 0:C.full_name)??"—"}</p>
              <p class="text-xs text-gray-400">รหัส ${((c=a.teachers)==null?void 0:c.teacher_code)??"—"} · ${((v=a.teachers)==null?void 0:v.phone)??"—"}</p>
            </div>
          </div>
          <span class="text-[11px] font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${u.cls}">
            ${u.label}
          </span>
        </div>

        <!-- รายละเอียด -->
        <div class="px-4 py-3 space-y-2">
          <div class="flex justify-between text-xs">
            <span class="text-gray-500">แพ็กเกจ</span>
            <span class="font-medium text-gray-700">${f}</span>
          </div>
          <div class="flex justify-between text-xs">
            <span class="text-gray-500">ส่งเมื่อ</span>
            <span class="text-gray-600">${x}</span>
          </div>
          ${a.admin_note?`
          <div class="bg-gray-50 rounded-lg px-3 py-2 text-xs text-gray-500">
            💬 หมายเหตุ: ${a.admin_note}
          </div>`:""}
        </div>

        <!-- สลิป -->
        ${a.slip_url?`
        <div class="px-4 pb-3">
          <button class="view-slip-btn w-full py-2 rounded-xl border border-gray-200 text-sm text-indigo-600 font-medium hover:bg-indigo-50 transition"
            data-url="${Y(a.slip_url)}">
            🖼 ดูสลิปการโอนเงิน
          </button>
        </div>`:`
        <div class="px-4 pb-3">
          <p class="text-xs text-gray-400 text-center italic">ยังไม่มีสลิป</p>
        </div>`}

        <!-- Actions (เฉพาะ pending) -->
        ${a.status==="pending"?(()=>{var O,P,D;return a.package_type==="donation"?`
          <div class="px-4 pb-4">
            <button class="donate-ack-btn w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500
                           text-white text-sm font-semibold transition"
              data-id="${a.id}" data-teacher="${(O=a.teachers)==null?void 0:O.id}">
              ☕ รับทราบ / ขอบคุณ
            </button>
          </div>`:a.package_type==="school_sponsored"?`
          <div class="px-4 pb-4">
            <button class="approve-btn flex-1 w-full py-2.5 rounded-xl bg-emerald-600 text-white
                           text-sm font-semibold hover:bg-emerald-700 transition"
              data-id="${a.id}" data-teacher="${(P=a.teachers)==null?void 0:P.id}" data-pkg="${a.package_type}">
              🏫 อนุมัติสิทธิ์
            </button>
          </div>`:`
          <div class="flex gap-2 px-4 pb-4">
            <button class="reject-btn flex-1 py-2.5 rounded-xl border-2 border-red-200 text-red-600
                           text-sm font-semibold hover:bg-red-50 transition" data-id="${a.id}">
              ❌ ปฏิเสธ
            </button>
            <button class="approve-btn flex-1 py-2.5 rounded-xl bg-emerald-600 text-white
                           text-sm font-semibold hover:bg-emerald-700 transition"
              data-id="${a.id}" data-teacher="${(D=a.teachers)==null?void 0:D.id}" data-pkg="${a.package_type}">
              ✅ อนุมัติ
            </button>
          </div>`})():""}
      </div>`}).join(""),n.querySelectorAll(".donate-ack-btn").forEach(a=>{a.addEventListener("click",async()=>{var x,y;const f=((x=(await je().catch(()=>({}))).donationThankYouCard)==null?void 0:x.trim())||"ขอบคุณคุณครูมากเลยครับที่ช่วยสนับสนุนการพัฒนาระบบ 🙏";if(confirm(`รับทราบการโดเนทนี้?
ระบบจะส่งการ์ดขอบคุณให้คุณครูทันที`)){a.disabled=!0,a.textContent="⏳ กำลังดำเนินการ...";try{await Tt(parseInt(a.dataset.id),"approved",f),await ra(parseInt(a.dataset.teacher),"donation"),S("รับทราบแล้ว ✅ ส่งการ์ดขอบคุณให้ครูแล้ว","success"),(y=window._refreshPaymentBadge)==null||y.call(window),e=await st(),t()}catch{S("เกิดข้อผิดพลาด","error"),a.disabled=!1,a.textContent="☕ รับทราบ / ขอบคุณ"}}})}),n.querySelectorAll(".approve-btn").forEach(a=>{a.addEventListener("click",async()=>{var x;const u=a.dataset.pkg==="school_sponsored";if(confirm(u?"อนุมัติสิทธิ์ใช้งานไม่จำกัดให้ครูท่านนี้?":`อนุมัติคำขอนี้?
ครูจะสามารถสร้างห้องเรียนได้ทันที`)){a.disabled=!0,a.textContent="⏳ กำลังอนุมัติ...";try{await Tt(parseInt(a.dataset.id),"approved"),await ra(parseInt(a.dataset.teacher),a.dataset.pkg),S("อนุมัติแล้ว ✅","success"),(x=window._refreshPaymentBadge)==null||x.call(window),e=await st(),t()}catch{S("เกิดข้อผิดพลาด","error"),a.disabled=!1,a.textContent=u?"🏫 อนุมัติสิทธิ์":"✅ อนุมัติ"}}})}),n.querySelectorAll(".reject-btn").forEach(a=>{a.addEventListener("click",()=>{Ad(parseInt(a.dataset.id),async u=>{var f;await Tt(parseInt(a.dataset.id),"rejected",u),S("ปฏิเสธแล้ว","info"),(f=window._refreshPaymentBadge)==null||f.call(window),e=await st(),t()})})}),n.querySelectorAll(".view-slip-btn").forEach(a=>{a.addEventListener("click",()=>jd(a.dataset.url))})};try{e=await st(),t()}catch{S("โหลดข้อมูลไม่สำเร็จ","error")}document.querySelectorAll(".pay-tab").forEach(n=>{n.addEventListener("click",()=>{s=n.dataset.filter,document.querySelectorAll(".pay-tab").forEach(i=>{i.classList.toggle("border-indigo-600",i===n),i.classList.toggle("text-indigo-600",i===n),i.classList.toggle("border-transparent",i!==n),i.classList.toggle("text-gray-400",i!==n)}),t()})}),(l=document.getElementById("pay-refresh"))==null||l.addEventListener("click",async()=>{e=await st(),t(),S("รีเฟรชแล้ว","success")}),document.getElementById("pay-list").addEventListener("change",n=>{if(!n.target.classList.contains("pay-cb"))return;const i=document.querySelectorAll(".pay-cb:checked"),d=document.getElementById("pay-bulk-approve");i.length>0?(d.classList.remove("hidden"),d.textContent=`✅ อนุมัติ ${i.length} คน`):d.classList.add("hidden")});const r=async n=>{var d,a;let i=0;for(const u of n)try{await Tt(parseInt(u.id),"approved"),await ra(parseInt(u.teacher),u.pkg),i++}catch{}S(`อนุมัติ ${i}/${n.length} รายการ ✅`,"success"),(d=window._refreshPaymentBadge)==null||d.call(window),e=await st(),t(),(a=document.getElementById("pay-bulk-approve"))==null||a.classList.add("hidden")};(o=document.getElementById("pay-bulk-approve"))==null||o.addEventListener("click",async()=>{const n=[...document.querySelectorAll(".pay-cb:checked")];n.length&&confirm(`อนุมัติ ${n.length} คนที่เลือก?`)&&await r(n.map(i=>({id:i.dataset.id,teacher:i.dataset.teacher,pkg:i.dataset.pkg})))}),(p=document.getElementById("pay-approve-all"))==null||p.addEventListener("click",async()=>{const n=e.filter(i=>i.status==="pending");if(!n.length){S("ไม่มีรายการที่รออนุมัติ","info");return}confirm(`อนุมัติทั้งหมด ${n.length} รายการ?`)&&await r(n.map(i=>{var d;return{id:i.id,teacher:(d=i.teachers)==null?void 0:d.id,pkg:i.package_type}}))})}async function jd(e){const s=document.createElement("div");s.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4",s.innerHTML=`
    <div class="relative max-w-2xl w-full">
      <button class="absolute -top-10 right-0 text-white text-2xl">✕</button>
      <div id="slip-viewer" class="bg-white rounded-2xl shadow-2xl min-h-40 flex items-center justify-center text-sm text-gray-400">
        กำลังเปิดสลิป...
      </div>
      <a id="slip-download" href="${Y(e)}" target="_blank" rel="noopener" download
        class="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-gray-700 text-sm font-medium">
        ⬇️ ดาวน์โหลดสลิป
      </a>
    </div>`,document.body.appendChild(s),s.querySelector("button").addEventListener("click",()=>s.remove()),s.addEventListener("click",n=>{n.target===s&&s.remove()});const t=s.querySelector("#slip-viewer"),r=s.querySelector("#slip-download"),l=await Jr(e),o=Y(l),p=String(l).split("?")[0].toLowerCase().endsWith(".pdf");r&&(r.href=l),t&&(t.innerHTML=p?`<iframe src="${o}" class="w-full h-[75vh] rounded-2xl border-0 bg-white"></iframe>`:`<img src="${o}" class="w-full rounded-2xl object-contain max-h-[75vh] bg-white"
          onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'p-6 text-center text-sm text-gray-500 bg-white rounded-2xl',textContent:'เปิดภาพสลิปในหน้านี้ไม่สำเร็จ กรุณากดดาวน์โหลดสลิป'}))"/>`)}function Ad(e,s){const t=document.createElement("div");t.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",t.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5">
      <h3 class="font-bold text-gray-800 mb-3">❌ ปฏิเสธคำขอ</h3>
      <p class="text-xs text-gray-500 mb-2">ระบุเหตุผล (ครูจะเห็นข้อความนี้)</p>
      <textarea id="reject-note" rows="3" placeholder="เช่น สลิปไม่ชัด กรุณาส่งใหม่"
        class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-red-400 resize-none"></textarea>
      <div class="flex gap-2 mt-3">
        <button id="rj-cancel" class="flex-1 py-2.5 rounded-xl border text-sm text-gray-600">ยกเลิก</button>
        <button id="rj-confirm" class="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold">ยืนยันปฏิเสธ</button>
      </div>
    </div>`,document.body.appendChild(t),t.querySelector("#rj-cancel").addEventListener("click",()=>t.remove()),t.querySelector("#rj-confirm").addEventListener("click",async()=>{const r=t.querySelector("#reject-note").value.trim()||null;t.remove(),await s(r)})}async function ln(){Se("life-skill-admin"),document.getElementById("page-title").textContent="คะแนนทักษะชีวิต";const e=await je().catch(()=>({})),s=parseInt(e.academicYear??2568),t=parseInt(e.semester??1),r=async(o="scores")=>{const p=await Fa(s,t,"สามัญ").catch(()=>[]);l(p,o)},l=(o,p="scores")=>{var C;const n=c=>`
      <tr class="hover:bg-gray-50 transition lsk-row" data-id="${c.id}">
        <td class="px-4 py-3 text-sm font-medium text-gray-800">${c.name}</td>
        <td class="px-4 py-3 text-center text-sm text-gray-600">${c.max_score}</td>
        <td class="px-4 py-3 text-center font-mono text-xs text-indigo-600">${c.sheet_col??"—"}</td>
        <td class="px-4 py-3 text-center text-xs text-gray-400">${c.sort_order}</td>
        <td class="px-4 py-3 text-right whitespace-nowrap">
          <button class="lsk-edit text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3" data-id="${c.id}">แก้ไข</button>
          <button class="lsk-del text-xs text-red-400 hover:text-red-600 font-medium" data-id="${c.id}" data-name="${c.name}">ลบ</button>
        </td>
      </tr>`,i=c=>c.length?`<table class="w-full text-sm">
          <thead class="bg-gray-50 text-xs text-gray-500 uppercase">
            <tr>
              <th class="px-4 py-3 text-left">ชื่อหัวข้อ</th>
              <th class="px-4 py-3 text-center">คะแนนเต็ม</th>
              <th class="px-4 py-3 text-center">คอลัมน์ Sheet</th>
              <th class="px-4 py-3 text-center">ลำดับ</th>
              <th class="px-4 py-3 text-right">จัดการ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">${c.map(n).join("")}</tbody>
        </table>`:'<p class="text-center py-8 text-gray-400 text-sm">ยังไม่มีคอลัมน์ — กดเพิ่มด้านล่าง</p>',d=c=>c.replace("SheetId","SheetTab"),a=c=>c.replace("SheetId","StudentRange"),u=(c,v)=>`
      <div class="px-5 py-4 bg-gray-50/60 border-t border-gray-100 space-y-2">
        <p class="text-xs font-semibold text-gray-500 mb-1">🔗 เชื่อมกับ Google Sheet (${v})</p>
        <div class="flex items-center gap-2">
          <span class="text-xs text-gray-400 w-20 flex-shrink-0">Sheet ID:</span>
          <input type="text" id="lsk-sheet-${c}" value="${e[c]??""}"
            placeholder="1BxiMV...xxxxxxx"
            class="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs text-gray-400 w-20 flex-shrink-0">ชื่อแท็บ:</span>
          <input type="text" id="lsk-tab-${c}" value="${e[d(c)]??""}"
            placeholder="เช่น ทักษะชีวิต, Sheet1"
            class="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs text-gray-400 w-20 flex-shrink-0">ช่วงรหัส:</span>
          <input type="text" id="lsk-range-${c}" value="${e[a(c)]??"J8:J3000"}"
            placeholder="เช่น J8:J3000"
            class="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          <button class="lsk-save-sheet px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition flex-shrink-0"
            data-key="${c}" data-tab-key="${d(c)}" data-range-key="${a(c)}">บันทึก</button>
        </div>
      </div>`;_e(`<div class="max-w-5xl mx-auto animate-fade">
      <!-- Header -->
      <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <p class="text-xs text-gray-400 mt-0.5">ภาค ${t} / ${s}</p>
        </div>
        <div class="flex flex-wrap justify-end gap-2">
          <button id="btn-fill-ls-classes"
            class="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-xl hover:bg-emerald-700 transition">
            ซ่อมคะแนนรายวิชาจากส่วนกลาง
          </button>
          <div class="flex gap-2" id="lsk-tab-actions"></div>
        </div>
      </div>
      <!-- Tabs -->
      <p class="text-xs text-emerald-700 mb-4">คะแนนที่บันทึกจะส่งเข้ารายวิชาทักษะชีวิตในภาคเรียนเดียวกันอัตโนมัติ ปุ่มซ่อมใช้กรณีต้องการเติมข้อมูลย้อนหลังเท่านั้น</p>
      <div class="flex gap-1 mb-4 bg-gray-100 rounded-xl p-1 w-fit">
        <button id="lsk-tab-scores" data-tab="scores"
          class="px-4 py-1.5 rounded-lg text-sm font-medium transition bg-white shadow text-indigo-700">
          📊 คะแนน
        </button>
        <button id="lsk-tab-config" data-tab="config"
          class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700">
          ⚙️ ตั้งค่าคอลัมน์
        </button>
      </div>
      <!-- Tab content -->
      <div id="lsk-tab-content"></div>
    </div>`);const f=[...o];(C=document.getElementById("btn-fill-ls-classes"))==null||C.addEventListener("click",async()=>{if(!confirm("ยืนยันซ่อมคะแนนรายวิชาทักษะชีวิตในภาคเรียนนี้ให้ตรงกับส่วนกลาง? คะแนนที่ล้างในส่วนกลางจะถูกล้างในรายวิชาด้วย"))return;const c=document.getElementById("btn-fill-ls-classes"),v=c.textContent;c.disabled=!0,c.textContent="กำลังเติม...";try{const O=await qt(s,t);S(`เติมทักษะชีวิต ${O.classes} รายวิชา / ${O.scores} คะแนนแล้ว`,"success")}catch(O){S("เติมไม่สำเร็จ: "+pe(O),"error")}finally{c.disabled=!1,c.textContent=v}});const x=async()=>{var w;document.getElementById("lsk-tab-actions").innerHTML=`
        <button id="btn-sync-ls"
          class="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-xl hover:bg-teal-700 transition">
          ↑ Sync ไปชีทกลาง
        </button>`,document.getElementById("lsk-tab-content").innerHTML=`
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 mb-4 flex flex-wrap gap-3 items-center">
          <select id="lsk-filter-grade" class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="">ทุกระดับชั้น</option>
          </select>
          <select id="lsk-filter-room" class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
            <option value="">ทุกห้อง</option>
          </select>
          <input id="lsk-filter-search" type="text" placeholder="ค้นหาชื่อ / รหัส"
            class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          <span id="lsk-filter-count" class="text-xs text-gray-400"></span>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
          <div id="lsk-score-table"><div class="p-10 text-center text-gray-400">กำลังโหลด...</div></div>
        </div>`;const[{columns:c,scores:v},O]=await Promise.all([ro(s,t).catch(()=>({columns:[],scores:[]})),$t().catch(()=>[])]),P=(c??[]).filter($=>$.category==="สามัญ"),D={};for(const $ of v)D[$.student_id]||(D[$.student_id]={}),D[$.student_id][$.column_id]=$.score;const I=O.filter($=>($==null?void 0:$.id)&&($==null?void 0:$.student_code)&&($==null?void 0:$.main_room)).sort(($,L)=>($.main_room??"").localeCompare(L.main_room??"",void 0,{numeric:!0})||($.student_code??"").localeCompare(L.student_code??"")),R=document.getElementById("lsk-filter-grade"),A=document.getElementById("lsk-filter-room");R.innerHTML='<option value="">ทุกระดับชั้น</option>'+Fe(I.map($=>ot($.main_room))).map($=>`<option value="${$}">${$}</option>`).join("");const h=()=>{const $=R.value,L=A.value,N=Fe(I.filter(M=>!$||ot(M.main_room)===$).map(M=>xt(M.main_room)));A.innerHTML='<option value="">ทุกห้อง</option>'+N.map(M=>`<option value="${M}" ${M===L?"selected":""}>ห้อง ${M}</option>`).join(""),L&&!N.includes(L)&&(A.value="")},g=$=>{if(document.getElementById("lsk-filter-count").textContent=`${$.length} คน`,!$.length){document.getElementById("lsk-score-table").innerHTML='<div class="p-10 text-center text-gray-400">ไม่พบข้อมูล</div>';return}document.getElementById("lsk-score-table").innerHTML=`
          <table class="w-full text-xs">
            <thead class="bg-gray-50 border-b border-gray-100">
              <tr>
                <th class="text-left px-3 py-2.5 text-gray-500 w-8 sticky left-0 bg-gray-50">#</th>
                <th class="text-left px-3 py-2.5 text-gray-600 font-semibold w-20 sticky left-8 bg-gray-50">รหัส</th>
                <th class="text-left px-3 py-2.5 text-gray-600 font-semibold min-w-[130px]">ชื่อ</th>
                <th class="text-left px-3 py-2.5 text-gray-400 w-20">ห้อง</th>
                ${P.map(L=>`<th class="text-center px-2 py-2.5 text-gray-600 font-semibold min-w-[60px] whitespace-nowrap">${L.name}<br><span class="font-normal text-gray-400">(${L.max_score})</span></th>`).join("")}
                <th class="text-center px-3 py-2.5 text-indigo-600 font-semibold">รวม</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              ${$.map((L,N)=>{const M=P.reduce((_,k)=>{var T;return _+(((T=D[L.id])==null?void 0:T[k.id])??0)},0);return`<tr class="hover:bg-indigo-50/30 transition">
                  <td class="px-3 py-2 text-gray-400 sticky left-0 bg-white">${N+1}</td>
                  <td class="px-3 py-2 font-mono text-gray-700 sticky left-8 bg-white">${L.student_code??"—"}</td>
                  <td class="px-3 py-2 text-gray-800">${L.full_name??"—"}</td>
                  <td class="px-3 py-2 text-gray-400">${L.main_room??"—"}</td>
                  ${P.map(_=>{var T;const k=(T=D[L.id])==null?void 0:T[_.id];return`<td class="px-2 py-2 text-center ${k!=null?"text-gray-800 font-medium":"text-gray-300"}">${k??"—"}</td>`}).join("")}
                  <td class="px-3 py-2 text-center font-semibold text-indigo-600">${M||"—"}</td>
                </tr>`}).join("")}
            </tbody>
          </table>`};h();let m=[...I];g(m);const E=()=>{h();const $=R.value,L=A.value,N=document.getElementById("lsk-filter-search").value.toLowerCase();m=I.filter(M=>{var _,k;return(!$||ot(M.main_room)===$)&&(!L||xt(M.main_room)===L)&&(!N||((_=M.full_name)==null?void 0:_.toLowerCase().includes(N))||((k=M.student_code)==null?void 0:k.includes(N)))}),g(m)};R.addEventListener("change",E),A.addEventListener("change",E),document.getElementById("lsk-filter-search").addEventListener("input",E),(w=document.getElementById("btn-sync-ls"))==null||w.addEventListener("click",async()=>{const $=document.getElementById("btn-sync-ls");$.disabled=!0,$.textContent="⏳ กำลัง Sync...";try{const{syncCentralBatch:L}=await he(async()=>{const{syncCentralBatch:z}=await import("./sync-PUnMrPGf.js");return{syncCentralBatch:z}},__vite__mapDeps([17,5,3]));if(!P.length){S("ยังไม่มีคอลัมน์สำหรับซิงค์","warning");return}if(!e.lifeSkillSheetIdSamai)throw new Error("ยังไม่ได้ตั้งค่า Sheet ID (สามัญ)");const N=m.map(z=>({id:z.id,student_code:z.student_code})),M=new Set(N.map(z=>z.id)),_=new Set(P.map(z=>z.id)),k=v.filter(z=>M.has(z.student_id)&&_.has(z.column_id)),T=await L(e.lifeSkillSheetIdSamai,e.lifeSkillSheetTabSamai,P,k,N,{studentColRange:e.lifeSkillStudentRangeSamai||"J8:J3000"});if(!T){S("ยังไม่มีคะแนนที่พร้อมซิงค์ในกลุ่มที่เลือก","warning");return}S(`ส่งคำสั่ง Sync ทักษะชีวิต ${N.length} คน / ${T} คะแนนแล้ว`,"success")}catch(L){S("Sync ไม่สำเร็จ: "+pe(L),"error")}finally{$.disabled=!1,$.textContent="↑ Sync ไปชีทกลาง"}})},y=()=>{var D;document.getElementById("lsk-tab-actions").innerHTML=`
        ${o.length?"":'<button id="lsk-copy-prev-btn" class="px-4 py-2.5 border border-indigo-200 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-xl hover:bg-indigo-100">คัดลอกจากภาคก่อน</button>'}
        <button id="lsk-add-btn" class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl">＋ เพิ่มหัวข้อ</button>`;const c=o.reduce((I,R)=>I+(Number(R.max_score)||0),0),v=o.length?`
        <form id="lsk-score-settings" class="bg-emerald-50/60 rounded-2xl border border-emerald-100 p-5">
          <div class="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h3 class="text-sm font-semibold text-emerald-900">กำหนดคะแนนเต็มแต่ละส่วน</h3>
              <p class="text-xs text-emerald-700 mt-1">ค่าที่บันทึกจะอัปเดตคอลัมน์กลางในรายวิชาทักษะชีวิตของภาค ${t}/${s}</p>
            </div>
            <span class="px-3 py-1.5 rounded-full bg-white text-xs font-semibold text-emerald-700 border border-emerald-100">รวม <span id="lsk-score-total">${c}</span> คะแนน</span>
          </div>
          <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            ${o.map(I=>`
              <label class="block rounded-xl bg-white border border-emerald-100 p-3">
                <span class="block text-xs font-semibold text-gray-700 mb-2">${Y(I.name)}</span>
                <span class="flex items-center gap-2">
                  <input type="number" min="1" max="100" step="1" required
                    data-lsk-max-id="${I.id}" value="${Number(I.max_score)||0}"
                    class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300" />
                  <span class="text-xs text-gray-400">คะแนน</span>
                </span>
              </label>`).join("")}
          </div>
          <div class="flex justify-end mt-4">
            <button id="lsk-save-score-settings" type="submit" class="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700">บันทึกคะแนนเต็ม</button>
          </div>
        </form>`:`
        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          ภาค ${t}/${s} ยังไม่มีโครงสร้างคะแนนกลาง กรุณากด “คัดลอกจากภาคก่อน” หรือเพิ่มหัวข้อใหม่
        </div>`;document.getElementById("lsk-tab-content").innerHTML=`<div class="space-y-6">
        ${v}
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-blue-500"></span>
            <h3 class="text-sm font-semibold text-gray-700">ประเภทสามัญ</h3>
            <span class="ml-auto text-xs text-gray-400">${o.length} หัวข้อ</span>
          </div>
          <div id="lsk-samai">${i(o)}</div>
          ${u("lifeSkillSheetIdSamai","สามัญ")}
        </div>
      </div>`,document.getElementById("lsk-add-btn").addEventListener("click",()=>os(null,s,t,()=>r("config"))),(D=document.getElementById("lsk-copy-prev-btn"))==null||D.addEventListener("click",async()=>{const I=document.getElementById("lsk-copy-prev-btn"),R=t===1?s-1:s,A=t===1?2:t-1;I.disabled=!0,I.textContent="กำลังคัดลอก...";try{const h=await Fa(R,A,"สามัญ");if(!h.length)throw new Error(`ไม่พบโครงสร้างคะแนนภาค ${A}/${R}`);await vs(h.map(m=>({name:m.name,max_score:m.max_score,sheet_col:m.sheet_col,sort_order:m.sort_order,category:"สามัญ",academic_year:s,semester:t})));const g=await qt(s,t);S(`คัดลอก ${h.length} ส่วน และเติมให้ ${g.classes} รายวิชาแล้ว`,"success"),await r("config")}catch(h){S("คัดลอกไม่สำเร็จ: "+pe(h),"error"),I.disabled=!1,I.textContent="คัดลอกจากภาคก่อน"}});const O=document.getElementById("lsk-score-settings"),P=()=>{const I=[...document.querySelectorAll("[data-lsk-max-id]")].reduce((A,h)=>A+(Number(h.value)||0),0),R=document.getElementById("lsk-score-total");R&&(R.textContent=I)};O==null||O.querySelectorAll("[data-lsk-max-id]").forEach(I=>I.addEventListener("input",P)),O==null||O.addEventListener("submit",async I=>{I.preventDefault();const R=document.getElementById("lsk-save-score-settings"),A=[...O.querySelectorAll("[data-lsk-max-id]")].map(h=>({id:Number(h.dataset.lskMaxId),maxScore:Number(h.value)}));if(A.some(h=>!Number.isInteger(h.maxScore)||h.maxScore<1||h.maxScore>100)){S("คะแนนเต็มแต่ละส่วนต้องเป็นจำนวนเต็ม 1–100","warning");return}R.disabled=!0,R.textContent="กำลังบันทึก...";try{await Promise.all(A.map(g=>ws(g.id,{max_score:g.maxScore})));const h=await qt(s,t);S(`บันทึกคะแนนเต็ม และอัปเดต ${h.classes} รายวิชาแล้ว`,"success"),await r("config")}catch(h){S("บันทึกไม่สำเร็จ: "+pe(h),"error"),R.disabled=!1,R.textContent="บันทึกคะแนนเต็ม"}}),document.querySelectorAll(".lsk-edit").forEach(I=>{I.addEventListener("click",()=>{const R=f.find(A=>A.id===+I.dataset.id);R&&os(R,s,t,()=>r("config"))})}),document.querySelectorAll(".lsk-del").forEach(I=>{I.addEventListener("click",async()=>{if(confirm(`ลบหัวข้อ "${I.dataset.name}"?`))try{await oo(+I.dataset.id),S("ลบแล้ว","success"),r("config")}catch(R){S("ลบไม่สำเร็จ: "+pe(R),"error")}})}),document.querySelectorAll(".lsk-save-sheet").forEach(I=>{I.addEventListener("click",async()=>{var $,L,N;const R=I.dataset.key,A=I.dataset.tabKey,h=I.dataset.rangeKey,g=(($=document.getElementById(`lsk-sheet-${R}`))==null?void 0:$.value.trim())??"",m=((L=document.getElementById(`lsk-tab-${R}`))==null?void 0:L.value.trim())??"",E=((N=document.getElementById(`lsk-range-${R}`))==null?void 0:N.value.trim())??"J8:J3000",w=I.textContent;I.disabled=!0,I.textContent="⏳";try{await Promise.all([ke(R,g),ke(A,m),ke(h,E)]),e[R]=g,e[A]=m,e[h]=E,I.textContent="✅",I.style.background="#16a34a",setTimeout(()=>{I.disabled=!1,I.textContent=w,I.style.background=""},1500),S("บันทึก Sheet ID + ชื่อแท็บแล้ว","success")}catch{S("บันทึกไม่สำเร็จ","error"),I.disabled=!1,I.textContent=w}})})},b=c=>{document.querySelectorAll("[data-tab]").forEach(v=>{const O=v.dataset.tab===c;v.className=O?"px-4 py-1.5 rounded-lg text-sm font-medium transition bg-white shadow text-indigo-700":"px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700"}),c==="scores"?x():y()};document.getElementById("lsk-tab-scores").addEventListener("click",()=>b("scores")),document.getElementById("lsk-tab-config").addEventListener("click",()=>b("config")),b(p)};r()}function os(e,s,t,r){var p;(p=document.getElementById("lsk-modal"))==null||p.remove();const l=!!e,o=document.createElement("div");o.id="lsk-modal",o.className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/40",o.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7">
      <h3 class="text-lg font-bold text-gray-800 mb-5">${l?"แก้ไขหัวข้อ":"เพิ่มหัวข้อ"}</h3>
      <form id="lsk-form" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อหัวข้อ <span class="text-red-400">*</span></label>
          <input id="lsk-name" type="text" value="${(e==null?void 0:e.name)??""}" placeholder="เช่น ปฏิบัติศาสนา"
            class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm" required />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">คะแนนเต็ม</label>
            <input id="lsk-max" type="number" min="1" max="100" value="${(e==null?void 0:e.max_score)??20}"
              class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">ลำดับ</label>
            <input id="lsk-order" type="number" min="0" value="${(e==null?void 0:e.sort_order)??0}"
              class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">คอลัมน์ Google Sheet <span class="text-xs text-gray-400">(เช่น EH)</span></label>
          <input id="lsk-sheetcol" type="text" value="${(e==null?void 0:e.sheet_col)??""}" placeholder="EH"
            class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-mono uppercase" />
        </div>
        <div class="flex gap-3 pt-2">
          <button type="button" id="lsk-cancel"
            class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">
            ยกเลิก
          </button>
          <button type="submit" id="lsk-save"
            class="btn-primary flex-1 py-2.5 rounded-xl text-white text-sm font-semibold">
            ${l?"บันทึก":"เพิ่ม"}
          </button>
        </div>
      </form>
    </div>`,document.body.appendChild(o),o.querySelector("#lsk-cancel").addEventListener("click",()=>o.remove()),o.addEventListener("click",n=>{n.target===o&&o.remove()}),o.querySelector("#lsk-form").addEventListener("submit",async n=>{n.preventDefault();const i=o.querySelector("#lsk-save");i.disabled=!0,i.textContent="กำลังบันทึก...";try{const d={name:o.querySelector("#lsk-name").value.trim(),max_score:parseInt(o.querySelector("#lsk-max").value)||20,sort_order:parseInt(o.querySelector("#lsk-order").value)||0,sheet_col:o.querySelector("#lsk-sheetcol").value.trim().toUpperCase()||null,category:"สามัญ",academic_year:s,semester:t};l?await ws(e.id,d):await vs(d);const a=await qt(s,t);S(`บันทึกสำเร็จ และอัปเดต ${a.classes} รายวิชาแล้ว`,"success"),o.remove(),r()}catch(d){S("บันทึกไม่สำเร็จ: "+pe(d),"error"),i.disabled=!1,i.textContent=l?"บันทึก":"เพิ่ม"}})}const Md=e=>{const s=Is(e);return`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-semibold ${s.cls}">${s.label}</span>`};async function dn(){Se("reading-admin"),document.getElementById("page-title").textContent="คะแนนอ่านคิดวิเคราะห์";const e=await je().catch(()=>({})),s=parseInt(e.academicYear??2568),t=parseInt(e.semester??1);Qa(e);const r=a=>`
    <tr class="hover:bg-gray-50 transition" data-id="${a.id}">
      <td class="px-4 py-3 text-sm font-medium text-gray-800">${a.name}</td>
      <td class="px-4 py-3 text-center text-sm text-gray-600">${a.max_score}</td>
      <td class="px-4 py-3 text-center font-mono text-xs text-indigo-600">${a.sheet_col??"—"}</td>
      <td class="px-4 py-3 text-center text-xs text-gray-400">${a.sort_order}</td>
      <td class="px-4 py-3 text-right whitespace-nowrap">
        <button class="rsa-edit text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3" data-id="${a.id}">แก้ไข</button>
        <button class="rsa-del text-xs text-red-400 hover:text-red-600 font-medium" data-id="${a.id}" data-name="${a.name}">ลบ</button>
      </td>
    </tr>`;let l=[];const o=async()=>{var u;l=await Nr(s,t).catch(()=>[]),p();const a=((u=document.querySelector("[data-tab].bg-white"))==null?void 0:u.dataset.tab)??"scores";d(a)},p=()=>{_e(`<div class="max-w-5xl mx-auto animate-fade">
      <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <p class="text-xs text-gray-400 mt-0.5">ภาค ${t} / ${s}</p>
        </div>
        <div class="flex gap-2" id="rsa-tab-actions"></div>
      </div>
      <div class="flex gap-1 mb-4 bg-gray-100 rounded-xl p-1 w-fit">
        <button id="rsa-tab-scores" data-tab="scores"
          class="px-4 py-1.5 rounded-lg text-sm font-medium transition bg-white shadow text-indigo-700">
          📊 คะแนน
        </button>
        <button id="rsa-tab-config" data-tab="config"
          class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700">
          ⚙️ ตั้งค่าคอลัมน์
        </button>
      </div>
      <div id="rsa-tab-content"></div>
    </div>`),document.getElementById("rsa-tab-scores").addEventListener("click",()=>d("scores")),document.getElementById("rsa-tab-config").addEventListener("click",()=>d("config"))},n=async()=>{var D,I;document.getElementById("rsa-tab-actions").innerHTML=`
      <button id="btn-fill-reading-eval"
        class="px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-xl hover:bg-violet-700 transition">
        📝 ป้อนผล → ทุกวิชา
      </button>
      <button id="btn-sync-rs"
        class="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-xl hover:bg-teal-700 transition">
        ↑ Sync ไปชีทกลาง
      </button>`,document.getElementById("rsa-tab-content").innerHTML=`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 mb-4 flex flex-wrap gap-3 items-center">
        <select id="rsa-filter-grade" class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">ทุกระดับชั้น</option>
        </select>
        <select id="rsa-filter-room" class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">ทุกห้อง</option>
        </select>
        <input id="rsa-filter-search" type="text" placeholder="ค้นหาชื่อ / รหัสนักเรียน"
          class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 flex-1 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        <span id="rsa-filter-count" class="text-xs text-gray-400"></span>
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
        <div id="rsa-score-table"><div class="p-10 text-center text-gray-400">กำลังโหลด...</div></div>
      </div>`;const[{columns:a,scores:u},f]=await Promise.all([ao(s,t).catch(()=>({columns:[],scores:[]})),$t().catch(()=>[])]),x={};for(const R of u)x[R.student_id]||(x[R.student_id]={}),x[R.student_id][R.column_id]=R.score;const y=f.filter(R=>(R==null?void 0:R.id)&&(R==null?void 0:R.student_code)&&(R==null?void 0:R.main_room)).sort((R,A)=>(R.main_room??"").localeCompare(A.main_room??"",void 0,{numeric:!0})||(R.student_code??"").localeCompare(A.student_code??"")),b=document.getElementById("rsa-filter-grade"),C=document.getElementById("rsa-filter-room");b.innerHTML='<option value="">ทุกระดับชั้น</option>'+Fe(y.map(R=>ot(R.main_room))).map(R=>`<option value="${R}">${R}</option>`).join("");const c=()=>{const R=b.value,A=C.value,h=Fe(y.filter(g=>!R||ot(g.main_room)===R).map(g=>xt(g.main_room)));C.innerHTML='<option value="">ทุกห้อง</option>'+h.map(g=>`<option value="${g}" ${g===A?"selected":""}>ห้อง ${g}</option>`).join(""),A&&!h.includes(A)&&(C.value="")},v=R=>{if(document.getElementById("rsa-filter-count").textContent=`${R.length} คน`,!R.length){document.getElementById("rsa-score-table").innerHTML='<div class="p-10 text-center text-gray-400">ไม่พบข้อมูล</div>';return}document.getElementById("rsa-score-table").innerHTML=`
        <table class="w-full text-xs">
          <thead class="bg-gray-50 border-b border-gray-100">
            <tr>
              <th class="text-left px-3 py-2.5 text-gray-500 w-8 sticky left-0 bg-gray-50">#</th>
              <th class="text-left px-3 py-2.5 text-gray-600 font-semibold w-20 sticky left-8 bg-gray-50">รหัส</th>
              <th class="text-left px-3 py-2.5 text-gray-600 font-semibold min-w-[130px]">ชื่อ</th>
              <th class="text-left px-3 py-2.5 text-gray-400 w-20">ห้อง</th>
              ${a.map(A=>`<th class="text-center px-2 py-2.5 text-gray-600 font-semibold min-w-[60px]">${A.name}<br><span class="font-normal text-gray-400">(${A.max_score})</span></th>`).join("")}
              <th class="text-center px-3 py-2.5 text-indigo-600 font-semibold">รวม</th>
              <th class="text-center px-3 py-2.5 text-indigo-700 font-semibold min-w-[55px]">/100</th>
              <th class="text-center px-3 py-2.5 text-purple-700 font-semibold min-w-[85px]">ผลประเมิน</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${R.map((A,h)=>{const g=a.reduce((w,$)=>{var L;return w+(((L=x[A.id])==null?void 0:L[$.id])??0)},0),m=g/2,E=g>0?Md(m):'<span class="text-gray-300">—</span>';return`<tr class="hover:bg-indigo-50/30 transition">
                <td class="px-3 py-2 text-gray-400 sticky left-0 bg-white">${h+1}</td>
                <td class="px-3 py-2 font-mono text-gray-700 sticky left-8 bg-white">${A.student_code??"—"}</td>
                <td class="px-3 py-2 text-gray-800">${A.full_name??"—"}</td>
                <td class="px-3 py-2 text-gray-400">${A.main_room??"—"}</td>
                ${a.map(w=>{var L;const $=(L=x[A.id])==null?void 0:L[w.id];return`<td class="px-2 py-2 text-center ${$!=null?"text-gray-800 font-medium":"text-gray-300"}">${$??"—"}</td>`}).join("")}
                <td class="px-3 py-2 text-center font-semibold text-indigo-600">${g||"—"}</td>
                <td class="px-3 py-2 text-center text-xs font-medium text-indigo-600">${g>0?m.toFixed(1).replace(/\.0$/,""):"—"}</td>
                <td class="px-3 py-2 text-center">${E}</td>
              </tr>`}).join("")}
          </tbody>
        </table>`};c();let O=[...y];v(O);const P=()=>{c();const R=b.value,A=C.value,h=document.getElementById("rsa-filter-search").value.toLowerCase();O=y.filter(g=>{var m,E;return(!R||ot(g.main_room)===R)&&(!A||xt(g.main_room)===A)&&(!h||((m=g.full_name)==null?void 0:m.toLowerCase().includes(h))||((E=g.student_code)==null?void 0:E.includes(h)))}),v(O)};b.addEventListener("change",P),C.addEventListener("change",P),document.getElementById("rsa-filter-search").addEventListener("input",P),(D=document.getElementById("btn-sync-rs"))==null||D.addEventListener("click",async()=>{const R=document.getElementById("btn-sync-rs");if(!e.readingScoreSheetId){S("ยังไม่ได้ตั้งค่า Sheet ID","warning");return}R.disabled=!0,R.textContent="⏳ กำลัง Sync...";try{const{syncCentralBatch:A}=await he(async()=>{const{syncCentralBatch:$}=await import("./sync-PUnMrPGf.js");return{syncCentralBatch:$}},__vite__mapDeps([17,5,3])),h=O.map($=>({id:$.id,student_code:$.student_code})),g=new Set(h.map($=>$.id)),m=new Set(a.map($=>$.id)),E=u.filter($=>g.has($.student_id)&&m.has($.column_id)),w=await A(e.readingScoreSheetId,e.readingScoreSheetTab,a,E,h,{studentColRange:e.readingScoreStudentRange||"J8:J3000"});if(!w){S("ยังไม่มีคะแนนอ่านคิดวิเคราะห์ที่พร้อมซิงค์ในกลุ่มที่เลือก","warning");return}S(`ส่งคำสั่ง Sync อ่านคิดวิเคราะห์ ${h.length} คน / ${w} คะแนนแล้ว`,"success")}catch(A){S("Sync ไม่สำเร็จ: "+pe(A),"error")}finally{R.disabled=!1,R.textContent="↑ Sync ไปชีทกลาง"}}),(I=document.getElementById("btn-fill-reading-eval"))==null||I.addEventListener("click",async()=>{const R=document.getElementById("btn-fill-reading-eval");if(!e.readingEvalClassSheetCol){S("ยังไม่ได้ตั้งค่าคอลัมน์ Sheet ผลประเมิน (ตั้งค่าคอลัมน์ → ตั้งค่าในแท็บ)","warning");return}R.disabled=!0,R.textContent="⏳ กำลังป้อน...";try{const{syncReadingEvalToClassSheets:A}=await he(async()=>{const{syncReadingEvalToClassSheets:E}=await import("./sync-PUnMrPGf.js");return{syncReadingEvalToClassSheets:E}},__vite__mapDeps([17,5,3])),{getAllClassesForFill:h}=await he(async()=>{const{getAllClassesForFill:E}=await import("./api-BBfYwJPH.js").then(w=>w.e$);return{getAllClassesForFill:E}},__vite__mapDeps([0,1,2,3])),g={};for(const E of y){const w=a.reduce(($,L)=>{var N;return $+(((N=x[E.id])==null?void 0:N[L.id])??0)},0);if(w>0){const $=w/2;g[E.id]={label:Is($).label,score100:$}}}const m=await h();await A(m,g,e.readingEvalClassSheetCol),S(`ป้อนผลประเมินอ่านฯ ไป ${m.length} ห้องสำเร็จ`,"success")}catch(A){S("ป้อนไม่สำเร็จ: "+pe(A),"error")}finally{R.disabled=!1,R.textContent="📝 ป้อนผล → ทุกวิชา"}})},i=()=>{var u,f,x;document.getElementById("rsa-tab-actions").innerHTML=`
      <button id="rsa-add-btn" class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl">＋ เพิ่มหัวข้อ</button>`;const a=l.length?`<table class="w-full text-sm"><thead class="bg-gray-50 text-xs text-gray-500 uppercase"><tr>
          <th class="px-4 py-3 text-left">ชื่อหัวข้อ</th><th class="px-4 py-3 text-center">คะแนนเต็ม</th>
          <th class="px-4 py-3 text-center">คอลัมน์ Sheet</th><th class="px-4 py-3 text-center">ลำดับ</th>
          <th class="px-4 py-3 text-right">จัดการ</th></tr></thead>
          <tbody class="divide-y divide-gray-50">${l.map(r).join("")}</tbody></table>`:'<p class="text-center py-8 text-gray-400 text-sm">ยังไม่มีคอลัมน์ — กดเพิ่มด้านบน</p>';document.getElementById("rsa-tab-content").innerHTML=`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-indigo-500"></span>
          <h3 class="text-sm font-semibold text-gray-700">📖 หัวข้อคะแนน</h3>
          <span class="ml-auto text-xs text-gray-400">${l.length} หัวข้อ · รวม ${l.reduce((y,b)=>y+b.max_score,0)} คะแนน</span>
        </div>
        <div>${a}</div>
        <div class="px-5 py-4 bg-gray-50/60 border-t border-gray-100 space-y-2">
          <p class="text-xs font-semibold text-gray-500 mb-1">🔗 เชื่อมกับ Google Sheet</p>
          <div class="flex items-center gap-2">
            <span class="text-xs text-gray-400 w-20 flex-shrink-0">Sheet ID:</span>
            <input type="text" id="rsa-sheet-id" value="${e.readingScoreSheetId??""}" placeholder="1BxiMV..."
              class="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-gray-400 w-20 flex-shrink-0">ชื่อแท็บ:</span>
            <input type="text" id="rsa-sheet-tab" value="${e.readingScoreSheetTab??""}" placeholder="Sheet1"
              class="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-gray-400 w-20 flex-shrink-0">ช่วงรหัส:</span>
            <input type="text" id="rsa-student-range" value="${e.readingScoreStudentRange??"J8:J3000"}" placeholder="เช่น J8:J3000"
              class="flex-1 text-xs border border-gray-200 rounded-lg px-3 py-1.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            <button id="rsa-save-sheet" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition flex-shrink-0">บันทึก</button>
          </div>
          <div class="border-t border-gray-100 mt-3 pt-3">
            <p class="text-xs font-semibold text-gray-500 mb-2">📝 ป้อนผลประเมิน → ชีทรายวิชา (ทุกห้อง)</p>
            <div class="flex items-center gap-2">
              <span class="text-xs text-gray-400 w-20 flex-shrink-0">คอลัมน์:</span>
              <input type="text" id="rsa-eval-col" value="${e.readingEvalClassSheetCol??""}" placeholder="เช่น EZ"
                class="w-24 text-xs border border-gray-200 rounded-lg px-3 py-1.5 font-mono uppercase bg-white focus:outline-none focus:ring-2 focus:ring-violet-300" maxlength="4" />
              <span class="text-xs text-gray-400">คอลัมน์ในชีทรายวิชาครูสำหรับเก็บผลการประเมิน (${ft.map(y=>y.label).join("/")})</span>
              <button id="rsa-save-eval-col" class="px-3 py-1.5 rounded-lg bg-violet-600 text-white text-xs font-medium hover:bg-violet-700 transition flex-shrink-0">บันทึก</button>
            </div>
          </div>
        </div>
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mt-4">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-purple-500"></span>
          <h3 class="text-sm font-semibold text-gray-700">🎯 เกณฑ์การประเมิน</h3>
          <span class="ml-auto text-xs text-gray-400">คำนวณจากคะแนนรวมแปลงเป็น 100 คะแนน</span>
        </div>
        <div class="px-5 py-4 space-y-2">
          ${ft.map((y,b)=>`
            <div class="flex items-center gap-2" data-rsa-grade-row="${b}">
              <span class="text-xs text-gray-400 w-24 flex-shrink-0">ระดับที่ ${b+1}:</span>
              <input type="text" data-rsa-label value="${Ve(y.label)}"
                class="w-28 text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-purple-300" />
              <span class="text-xs text-gray-400">คะแนนตั้งแต่</span>
              <input type="number" data-rsa-min value="${y.min}" min="0" max="100" ${b===ft.length-1?"disabled":""}
                class="w-20 text-sm text-center border border-gray-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-purple-300 ${b===ft.length-1?"bg-gray-50 text-gray-400":""}" />
              <span class="text-xs text-gray-400">${b===ft.length-1?"ลงไป (ต่ำสุดเสมอ)":"ขึ้นไป"}</span>
            </div>`).join("")}
          <div class="flex items-center gap-2 pt-2">
            <button id="rsa-save-grades" class="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium hover:bg-purple-700 transition">บันทึกเกณฑ์</button>
            <span id="rsa-grades-err" class="text-xs text-red-500"></span>
          </div>
        </div>
      </div>`,document.getElementById("rsa-add-btn").addEventListener("click",()=>is(null,s,t,o)),document.querySelectorAll(".rsa-edit").forEach(y=>{y.addEventListener("click",()=>{const b=l.find(C=>C.id===+y.dataset.id);b&&is(b,s,t,o)})}),document.querySelectorAll(".rsa-del").forEach(y=>{y.addEventListener("click",async()=>{if(confirm(`ลบหัวข้อ "${y.dataset.name}"?`))try{await so(+y.dataset.id),S("ลบแล้ว","success"),o()}catch(b){S("ลบไม่สำเร็จ: "+pe(b),"error")}})}),(u=document.getElementById("rsa-save-sheet"))==null||u.addEventListener("click",async()=>{var v,O,P;const y=document.getElementById("rsa-save-sheet"),b=((v=document.getElementById("rsa-sheet-id"))==null?void 0:v.value.trim())??"",C=((O=document.getElementById("rsa-sheet-tab"))==null?void 0:O.value.trim())??"",c=((P=document.getElementById("rsa-student-range"))==null?void 0:P.value.trim())??"J8:J3000";y.disabled=!0,y.textContent="⏳";try{await Promise.all([ke("readingScoreSheetId",b),ke("readingScoreSheetTab",C),ke("readingScoreStudentRange",c)]),e.readingScoreSheetId=b,e.readingScoreSheetTab=C,e.readingScoreStudentRange=c,y.textContent="✅",y.style.background="#16a34a",setTimeout(()=>{y.disabled=!1,y.textContent="บันทึก",y.style.background=""},1500),S("บันทึก Sheet ID + ชื่อแท็บแล้ว","success")}catch{S("บันทึกไม่สำเร็จ","error"),y.disabled=!1,y.textContent="บันทึก"}}),(f=document.getElementById("rsa-save-eval-col"))==null||f.addEventListener("click",async()=>{var C;const y=document.getElementById("rsa-save-eval-col"),b=(((C=document.getElementById("rsa-eval-col"))==null?void 0:C.value.trim())??"").toUpperCase();y.disabled=!0,y.textContent="⏳";try{await ke("readingEvalClassSheetCol",b),e.readingEvalClassSheetCol=b,y.textContent="✅",y.style.background="#16a34a",setTimeout(()=>{y.disabled=!1,y.textContent="บันทึก",y.style.background=""},1500),S("บันทึกคอลัมน์ผลประเมินแล้ว","success")}catch{S("บันทึกไม่สำเร็จ","error"),y.disabled=!1,y.textContent="บันทึก"}}),(x=document.getElementById("rsa-save-grades"))==null||x.addEventListener("click",async()=>{const y=document.getElementById("rsa-save-grades"),b=document.getElementById("rsa-grades-err");b.textContent="";const C=[...document.querySelectorAll("[data-rsa-grade-row]")].map((c,v)=>({label:c.querySelector("[data-rsa-label]").value.trim(),min:v===ft.length-1?0:parseFloat(c.querySelector("[data-rsa-min]").value)}));if(C.some(c=>!c.label)){b.textContent="กรอกชื่อระดับให้ครบทุกช่อง";return}if(C.some(c=>Number.isNaN(c.min)||c.min<0||c.min>100)){b.textContent="คะแนนต้องอยู่ระหว่าง 0-100";return}for(let c=0;c<C.length-1;c++)if(C[c].min<=C[c+1].min){b.textContent="คะแนนแต่ละระดับต้องเรียงจากมากไปน้อย";return}y.disabled=!0,y.textContent="⏳";try{await ke("readingEvalThresholds",JSON.stringify(C)),Qa({readingEvalThresholds:JSON.stringify(C)}),y.textContent="✅",y.style.background="#16a34a",setTimeout(()=>{y.disabled=!1,y.textContent="บันทึกเกณฑ์",y.style.background=""},1500),S("บันทึกเกณฑ์การประเมินแล้ว","success")}catch(c){S("บันทึกไม่สำเร็จ: "+pe(c),"error"),y.disabled=!1,y.textContent="บันทึกเกณฑ์"}})},d=a=>{document.querySelectorAll("#main-content [data-tab]").forEach(u=>{u.className=u.dataset.tab===a?"px-4 py-1.5 rounded-lg text-sm font-medium transition bg-white shadow text-indigo-700":"px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700"}),a==="scores"?n():i()};o()}const it={pray:{label:"/",color:"text-emerald-600 font-bold",bg:"bg-emerald-50",score:2,fullLabel:"ละหมาด"},absent:{label:"X",color:"text-red-600 font-bold",bg:"bg-red-50",score:0,fullLabel:"ขาดละหมาด"},usor:{label:"U",color:"text-purple-600 font-bold",bg:"bg-purple-50",score:2,fullLabel:"อูโซร/ประจำเดือน"},followed:{label:"-",color:"text-blue-500 font-bold",bg:"bg-blue-50",score:1,fullLabel:"ติดตามแล้ว"},avoid:{label:"N",color:"text-orange-500 font-bold",bg:"bg-orange-50",score:-1,fullLabel:"หลีกเลี่ยง"}};function St(e,s){var o;(o=document.getElementById("admin-picker"))==null||o.remove();const t=document.createElement("div");t.id="admin-picker",t.className="fixed z-[200] bg-white border border-gray-200 rounded-xl shadow-xl p-2 flex gap-1.5 flex-wrap";const r=(e.target.closest("td,th,button")??e.target).getBoundingClientRect();t.style.top=Math.min(r.bottom+4,window.innerHeight-60)+"px",t.style.left=Math.max(4,Math.min(r.left,window.innerWidth-220))+"px";const l=document.createElement("button");l.className="px-2 py-1.5 rounded-lg text-xs font-medium bg-gray-100 text-gray-400 hover:bg-gray-200",l.textContent="✕ ล้าง",l.onclick=()=>{t.remove(),s(null)},t.appendChild(l),Object.entries(it).forEach(([p,n])=>{const i=document.createElement("button");i.className=`px-3 py-1.5 rounded-lg text-sm font-bold ${n.bg} ${n.color} hover:opacity-80 transition`,i.textContent=n.label,i.title=n.fullLabel,i.onclick=()=>{t.remove(),s(p)},t.appendChild(i)}),document.body.appendChild(t),setTimeout(()=>document.addEventListener("click",()=>t.remove(),{once:!0}),50)}const ls=["อา","จ","อ","พ","พฤ","ศ","ส"];function qd(e,s){const t=[],r=new Date(e),l=new Date(s),o=r.getDay()%7;o&&r.setDate(r.getDate()-o);let p=new Date(r),n=1;for(;p<=l;){const i=[];for(let d=0;d<5;d++){const a=new Date(p);a.setDate(a.getDate()+d),a<=l&&i.push({date:new Date(a),ds:a.toISOString().slice(0,10)})}i.length&&(t.push({n,days:i}),n++),p.setDate(p.getDate()+7)}return t}function ds(e,s){const t=s.reduce((l,o)=>{var p;return l+(((p=it[e[o.ds]])==null?void 0:p.score)??0)},0),r=s.length*2;return r>0?Math.min(10,Math.max(0,Math.round(t/r*100)/10)):0}function At(e){return`${e.getDate()}/${e.getMonth()+1}`}async function cn(e,s={}){var R,A,h,g,m,E,w,$,L,N;const{initialTab:t="scores",councilPrayerAccess:r=!1,councilStudentIds:l=new Set,councilScannerCandidates:o=[]}=s,p=r?document.getElementById("council-ibadat-prayer-admin-content"):document.getElementById("main-content");if(!r){Se("prayer-admin");const M=document.getElementById("page-title");M&&(M.textContent="คะแนนละหมาด")}let n=null,i=e;if(!i)try{const{data:M}=await be.auth.getSession(),_=((A=(R=M==null?void 0:M.session)==null?void 0:R.user)==null?void 0:A.id)??null;if(_){const{data:k}=await be.from("teachers").select("*").eq("profile_id",_).maybeSingle();i=k??null}}catch(M){console.error("Failed to load teacher session:",M)}const[d,a]=await Promise.all([je().catch(()=>({})),hs().catch(()=>[])]),u=a,f=(d.prayerScannerTeachers||"").split(/[\s,]+/).map(M=>M.trim()).filter(Boolean);let x=r;if(i){const{data:M}=await be.from("profiles").select("role,is_also_admin").eq("id",i.profile_id).maybeSingle();x=r||f.includes(i.teacher_code)||i.staff_type==="แอดมิน"||i.position==="admin"||(M==null?void 0:M.role)==="admin"||(M==null?void 0:M.is_also_admin)===!0}else if(!r){const{data:M}=await be.auth.getSession(),_=(g=(h=M==null?void 0:M.session)==null?void 0:h.user)==null?void 0:g.id;if(_){const{data:k}=await be.from("profiles").select("role,is_also_admin").eq("id",_).maybeSingle();x=(k==null?void 0:k.role)==="admin"||(k==null?void 0:k.is_also_admin)===!0}}let y=!1;try{const{data:M,error:_}=await be.rpc("prayer_equipment_access");y=!_&&(M==null?void 0:M.can_manage)===!0}catch{}y&&he(()=>import("./prayer-equipment.js_v_10.22-D667vvkl.js"),__vite__mapDeps([38,1,5,16])).then(M=>M.initializePrayerEquipmentNotifications()).catch(()=>{});let b=!1;if(!r)try{const{data:M,error:_}=await be.rpc("prayer_face_my_enrollment_access");b=!_&&((M==null?void 0:M.is_admin)===!0||((m=M==null?void 0:M.rooms)==null?void 0:m.length)>0)}catch{}if(!p)throw new Error("ไม่พบพื้นที่แสดงหน้าคะแนนละหมาด");p.innerHTML=`<div class="max-w-5xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">บันทึกการมาละหมาดทุกห้อง — Sync รายวันลงชีท Solat</p>
      </div>
      <div id="pr-tab-actions"></div>
    </div>
    <div class="flex gap-1 mb-4 bg-gray-100 rounded-xl p-1 w-fit flex-wrap">
      <button id="pr-tab-scores" data-tab="scores"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition bg-white shadow text-indigo-700">
        📊 คะแนน
      </button>
      <button id="pr-tab-history" data-tab="history"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700">
        🖥️ มอนิเตอร์สแกนล่าสุด
      </button>
      ${y?`<button id="pr-tab-equipment" data-tab="equipment"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700">📦 ยืมคืนเครื่องสแกน</button>`:""}
      <button id="pr-tab-scanners" data-tab="scanners"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700">
        🔑 มอบสิทธิ์สแกนเนอร์
      </button>
      <button id="pr-tab-config" data-tab="config"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700" ${r?'disabled title="แท็บนี้สำหรับผู้ดูแลระบบ"':""}>
        ⚙️ ตั้งค่า
      </button>
      ${r?"":`<button id="pr-tab-asr" data-tab="asr-prayer"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700">
        🕌 ติดตามอัซรี
      </button>`}
      ${b?`<button id="pr-tab-face-enrollment" data-tab="face-enrollment"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700">
        🧑‍🦰 ลงทะเบียนใบหน้า
      </button>`:""}
      ${x?`
      <button id="pr-tab-scanner-cam" data-tab="scanner-cam"
        class="px-4 py-1.5 rounded-lg text-sm font-medium transition text-emerald-700 hover:text-emerald-800 flex items-center gap-1.5 font-bold">
        📷 เปิดกล้องสแกน
      </button>
      `:""}
    </div>
    <div id="pr-tab-content"></div>
  </div>`;const C=()=>{var Ee;const M=d.semester_start,_=d.semester_end,k=M&&_?qd(M,_):[],T=k.flatMap(te=>te.days);if(document.getElementById("pr-tab-actions").innerHTML=`
      <div class="flex flex-wrap justify-end gap-2">
        <button id="btn-fill-prayer-classes"
          class="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-xl hover:bg-emerald-700 transition">
          เติมเข้ารายวิชาศาสนา
        </button>
        <button id="btn-sync-all-prayer"
          class="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition">
          ↑ Sync ทุกห้อง
        </button>
        <button id="btn-sync-prayer"
          class="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-xl hover:bg-teal-700 transition">
          ↑ Sync ห้องนี้
        </button>
      </div>`,(Ee=document.getElementById("btn-fill-prayer-classes"))==null||Ee.addEventListener("click",async()=>{if(!confirm("ยืนยันเติมคะแนนละหมาดและคะแนนมาเรียนไปยังรายวิชาศาสนาทั้งหมด?"))return;const te=document.getElementById("btn-fill-prayer-classes"),ge=te.textContent;te.disabled=!0,te.textContent="กำลังเติม...";try{const B=await Qr({semesterStart:d.semester_start,semesterEnd:d.semester_end,attendanceScoreMode:d.attendanceScoreMode??"recorded"});S(`เติมรายวิชาศาสนา ${B.classes} รายวิชา / ${B.scores} คะแนนแล้ว`,"success")}catch(B){S("เติมไม่สำเร็จ: "+pe(B),"error")}finally{te.disabled=!1,te.textContent=ge}}),document.getElementById("pr-tab-content").innerHTML=`
      <div class="flex items-center gap-2 flex-wrap mb-3">
        <!-- Room searchable picker -->
        <div class="relative" id="pr-room-picker-wrap">
          <button id="pr-room-btn" type="button"
            class="text-sm border border-gray-200 rounded-xl px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 min-w-[180px] text-left flex items-center justify-between gap-2">
            <span id="pr-room-label" class="truncate">${u[0]??"—"}</span>
            <span class="text-gray-400">▾</span>
          </button>
          <div id="pr-room-dropdown"
            class="hidden absolute top-full left-0 z-50 mt-1 w-72 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">
            <div class="p-2 border-b border-gray-100">
              <input id="pr-room-search" type="text" placeholder="ค้นหาห้อง... (74 ห้อง)"
                class="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div id="pr-room-list" class="overflow-y-auto" style="max-height:260px">
              ${u.map(te=>`<button type="button" data-room="${te}"
                class="pr-room-item w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 transition">
                ${te}
              </button>`).join("")}
            </div>
          </div>
        </div>
        <input id="pr-filter-search" type="text" placeholder="ค้นหาชื่อ / รหัสนักเรียน"
          class="text-sm border border-gray-200 rounded-xl px-3 py-1.5 flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        <span id="pr-filter-count" class="text-xs text-gray-400 flex-shrink-0"></span>
        <div class="flex gap-1 text-xs flex-shrink-0 flex-wrap">
          ${Object.values(it).map(te=>`<span class="px-1.5 py-0.5 ${te.bg} ${te.color} rounded cursor-default">${te.label}=${te.fullLabel??""}</span>`).join("")}
        </div>
      </div>
      ${!M||!_?`<div class="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center text-amber-700 text-sm">
             ⚠️ ยังไม่ได้ตั้งค่าวันเปิด-ปิดภาคเรียน — ไปที่ <b>ตั้งค่าระบบ → 📅 ช่วงเวลาภาคเรียน</b>
           </div>`:`<div class="overflow-auto rounded-2xl border border-gray-100 shadow-sm bg-white"
              style="max-height:calc(100vh - 260px)">
             <div id="pr-grid-wrap"><div class="p-12 text-center text-gray-400">กำลังโหลด...</div></div>
           </div>`}`,!M||!_)return;const z="border border-gray-200 text-center text-xs select-none",j="sticky left-0 z-20 bg-white border border-gray-200",F="sticky z-20 bg-white border border-gray-200",U=te=>te>=8?"text-emerald-600":te>=6?"text-amber-500":"text-red-600",W=30,ae=160,X={};let q=[],V=[];const ne=(te,ge=!0)=>{te&&(te.style.outline=`2px solid ${ge?"#059669":"#ef4444"}`,te.style.outlineOffset="1px",setTimeout(()=>{te.style.outline="",te.style.outlineOffset=""},700))},H=async(te,ge,B,J)=>{var ee;X[te]||(X[te]={}),J===null?delete X[te][ge]:X[te][ge]=J;const Z=document.querySelector(`.pr-cell[data-sid="${te}"][data-date="${ge}"]`);if(Z){const Q=J?it[J]:null;Object.values(it).forEach(le=>Z.classList.remove(le.bg)),Q?(Z.classList.add(Q.bg),Z.innerHTML=`<span class="${Q.color} text-xs">${Q.label}</span>`):Z.innerHTML=""}se(te);const G=document.querySelector(`.adm-cell[data-sid="${te}"][data-date="${ge}"]`);if(G){const Q=J?it[J]:null;G.className=`adm-cell w-10 h-10 rounded-xl border-2 flex items-center justify-center text-sm font-bold transition hover:border-indigo-300 ${Q?Q.bg+" border-transparent":"bg-gray-50 border-gray-100"}`,G.innerHTML=Q?`<span class="${Q.color}">${Q.label}</span>`:'<span class="text-gray-200">·</span>'}try{const Q=((ee=k.find(le=>le.days.some(ce=>ce.ds===ge)))==null?void 0:ee.n)??null;await po(te,B,ge,J,Q,"แอดมิน"),ne(Z,!0),ne(G,!0)}catch(Q){console.error("[prayer save]",Q),ne(Z,!1),ne(G,!1),S("บันทึกไม่สำเร็จ: "+pe(Q),"error")}},K=async(te,ge)=>{const J=(await Promise.allSettled(te.map(([Z,G,ee])=>H(Z,G,ge,ee)))).filter(Z=>Z.status==="rejected").length;J>0&&S(`บันทึกไม่สำเร็จ ${J} รายการ`,"error")},se=te=>{const ge=X[te]??{},B=ds(ge,T),J=document.getElementById(`pr-sc-${te}`);J&&(J.textContent=B,J.className=`border border-indigo-100 text-center bg-indigo-50 font-bold ${U(B)} text-xs`)},re=(te,ge)=>{if(document.getElementById("pr-filter-count").textContent=`${te.length} คน · ${T.length} วัน`,!te.length){document.getElementById("pr-grid-wrap").innerHTML='<div class="p-12 text-center text-gray-400">ไม่พบนักเรียน</div>';return}document.getElementById("pr-grid-wrap").innerHTML=`<table class="border-collapse text-xs" style="min-width:max-content">
          <thead>
            <tr style="position:sticky;top:0;z-index:30">
              <th class="${j} bg-gray-50 text-gray-400 font-normal text-center" style="width:28px">#</th>
              <th class="${F} bg-gray-50" style="left:28px;width:68px">รหัส</th>
              <th class="${F} bg-gray-50 text-left px-2" style="left:96px;min-width:${ae}px">ชื่อ-นามสกุล</th>
              ${k.map(B=>`<th colspan="${B.days.length}"
                class="${z} bg-emerald-600 text-white font-semibold whitespace-nowrap
                  cursor-pointer hover:bg-emerald-700 transition pr-week-th"
                data-week="${B.n}" title="คลิกเพื่อบันทึกสัปดาห์ที่ ${B.n}">
                Week${B.n} ✎</th>`).join("")}
              <th class="${z} bg-indigo-50 text-indigo-700 font-semibold" style="min-width:48px">คะแนน<br/>/10</th>
            </tr>
            <tr style="position:sticky;top:24px;z-index:30">
              <th class="${j} bg-gray-100 text-gray-500" style="width:28px">#</th>
              <th class="${F} bg-gray-100 text-gray-500" style="left:28px;width:68px">รหัส</th>
              <th class="${F} bg-gray-100 text-gray-400 text-left px-2" style="left:96px;min-width:${ae}px">ชื่อ</th>
              ${k.flatMap(B=>B.days.map(J=>`<th class="${z} bg-gray-100 text-gray-400 font-normal"
                style="width:${W}px;min-width:${W}px;font-size:9px">
                ${ls[J.date.getDay()]}<br/>${At(J.date)}</th>`)).join("")}
              <th class="${z} bg-indigo-50"></th>
            </tr>
          </thead>
          <tbody>
            ${te.map((B,J)=>{const Z=X[B.id]??{},G=ds(Z,T);return`<tr class="hover:bg-gray-50/60" data-sid="${B.id}">
                <td class="${j} text-center text-gray-400" style="width:28px">${J+1}</td>
                <td class="${F} text-center font-mono text-gray-600" style="left:28px;width:68px">${B.student_code??"—"}</td>
                <td class="${F} px-2" style="left:96px;min-width:${ae}px">
                  <div class="flex items-center gap-1.5 py-0.5">
                    ${B.image_url?`<img src="${B.image_url}" class="student-avatar-premium w-6 h-8" />`:'<div class="student-avatar-premium-placeholder w-6 h-8 text-[10px]">👤</div>'}
                    <span class="text-gray-800 text-xs truncate max-w-[110px]">${B.full_name??"—"}</span>
                  </div>
                </td>
                ${k.flatMap(ee=>ee.days.map(Q=>{const le=Z[Q.ds]??null,ce=le?it[le]:null;return`<td class="border border-gray-100 text-center cursor-pointer select-none
                    pr-cell hover:bg-gray-100 transition ${ce?ce.bg:""}"
                    data-sid="${B.id}" data-date="${Q.ds}" data-room="${ge}"
                    style="width:${W}px;min-width:${W}px;height:28px">
                    ${ce?`<span class="${ce.color} text-xs">${ce.label}</span>`:""}
                  </td>`})).join("")}
                <td class="border border-indigo-100 text-center bg-indigo-50 font-bold ${U(G)} text-xs"
                  id="pr-sc-${B.id}" style="min-width:48px">${G}</td>
              </tr>`}).join("")}
          </tbody>
        </table>`,document.getElementById("pr-grid-wrap").addEventListener("click",B=>{const J=B.target.closest(".pr-week-th");if(!J)return;const Z=+J.dataset.week,G=k.find(ee=>ee.n===Z);G&&fe(G,q,me)}),document.getElementById("pr-grid-wrap").addEventListener("click",B=>{const J=B.target.closest(".pr-cell");if(!J)return;B.stopPropagation();const Z=+J.dataset.sid,G=J.dataset.date,ee=J.dataset.room;St(B,Q=>H(Z,G,ee,Q))})},xe=async(te,ge="")=>{document.getElementById("pr-grid-wrap").innerHTML='<div class="p-10 text-center text-gray-400">กำลังโหลด...</div>';try{const[B,J]=await Promise.all([lo(te),io(te,M,_)]);q=B,Object.keys(X).forEach(G=>delete X[G]);for(const G of q)X[G.id]={};for(const G of J)X[G.student_id]||(X[G.student_id]={}),X[G.student_id][G.check_date]=G.status;V=T.map(G=>G.ds);const Z=ge?q.filter(G=>{var ee,Q;return((ee=G.full_name)==null?void 0:ee.toLowerCase().includes(ge))||((Q=G.student_code)==null?void 0:Q.includes(ge))}):q;re(Z,te)}catch(B){document.getElementById("pr-grid-wrap").innerHTML=`<div class="p-10 text-center text-red-400">โหลดไม่สำเร็จ: ${B.message}</div>`}};let me=u[0]??"";const $e=te=>{me=te,document.getElementById("pr-room-label").textContent=te,document.getElementById("pr-room-dropdown").classList.add("hidden"),document.querySelectorAll(".pr-room-item").forEach(B=>{const J=B.dataset.room===te;B.classList.toggle("bg-indigo-50",J),B.classList.toggle("font-semibold",J),B.classList.toggle("text-indigo-700",J)});const ge=document.getElementById("pr-filter-search").value.toLowerCase();xe(te,ge)};document.getElementById("pr-room-btn").addEventListener("click",te=>{te.stopPropagation();const ge=document.getElementById("pr-room-dropdown");ge.classList.toggle("hidden"),ge.classList.contains("hidden")||document.getElementById("pr-room-search").focus()}),document.getElementById("pr-room-search").addEventListener("input",te=>{const ge=te.target.value.toLowerCase();document.querySelectorAll(".pr-room-item").forEach(B=>{B.style.display=B.dataset.room.toLowerCase().includes(ge)?"":"none"})}),document.getElementById("pr-room-list").addEventListener("click",te=>{const ge=te.target.closest(".pr-room-item");ge&&$e(ge.dataset.room)}),document.addEventListener("click",()=>{var te;(te=document.getElementById("pr-room-dropdown"))==null||te.classList.add("hidden")},{capture:!0,once:!1}),me&&$e(me),document.getElementById("pr-filter-search").addEventListener("input",te=>{const ge=te.target.value.toLowerCase();if(!q.length)return;const B=ge?q.filter(J=>{var Z,G;return((Z=J.full_name)==null?void 0:Z.toLowerCase().includes(ge))||((G=J.student_code)==null?void 0:G.includes(ge))}):q;re(B,me)}),document.getElementById("btn-sync-prayer").addEventListener("click",async()=>{const te=document.getElementById("btn-sync-prayer");if(!d.prayerSheetId){S("ยังไม่ได้ตั้งค่า Sheet ID — ไปที่แท็บ ⚙️ ตั้งค่า","warning");return}const ge=Object.values(X).flatMap(J=>Object.keys(J)),B=[...new Set([...V,...ge])].sort();if(!B.length){S("ยังไม่มีข้อมูลละหมาดในระบบ","warning");return}te.disabled=!0,te.textContent="⏳ กำลัง Sync...";try{const{syncPrayerSheet:J}=await he(async()=>{const{syncPrayerSheet:G}=await import("./sync-PUnMrPGf.js");return{syncPrayerSheet:G}},__vite__mapDeps([17,5,3])),Z=q.map(G=>({id:G.id,student_code:G.student_code}));await J(d.prayerSheetId,d.prayerSheetTab||"Solat",d.prayerStudentRange||"A3:A3000",B,X,Z),S(`Sync ละหมาด ${Z.length} คน × ${B.length} วัน สำเร็จ`,"success")}catch(J){S("Sync ไม่สำเร็จ: "+pe(J),"error")}finally{te.disabled=!1,te.textContent="↑ Sync ห้องนี้"}}),document.getElementById("btn-sync-all-prayer").addEventListener("click",async()=>{const te=document.getElementById("btn-sync-all-prayer");if(!d.prayerSheetId){S("ยังไม่ได้ตั้งค่า Sheet ID — ไปที่แท็บ ⚙️ ตั้งค่า","warning");return}te.disabled=!0,te.textContent="⏳ กำลังโหลดทุกห้อง...";try{const{syncPrayerSheet:ge}=await he(async()=>{const{syncPrayerSheet:ue}=await import("./sync-PUnMrPGf.js");return{syncPrayerSheet:ue}},__vite__mapDeps([17,5,3])),{getAllPrayerRecords:B,getStudents:J}=await he(async()=>{const{getAllPrayerRecords:ue,getStudents:ye}=await import("./api-BBfYwJPH.js").then(ve=>ve.e$);return{getAllPrayerRecords:ue,getStudents:ye}},__vite__mapDeps([0,1,2,3])),[Z,G]=await Promise.all([B(),J()]),ee={};for(const ue of Z)ee[ue.student_id]||(ee[ue.student_id]={}),ee[ue.student_id][ue.check_date]=ue.status;const le=G.filter(ue=>ue.religion_room).map(ue=>({id:ue.id,student_code:ue.student_code})),ce=[...new Set(Z.map(ue=>ue.check_date))].sort(),ie=[...new Set([...V,...ce])].sort();if(!ie.length||!le.length){S("ยังไม่มีข้อมูลละหมาดในระบบ","warning");return}te.textContent=`⏳ Sync ${le.length} คน × ${ie.length} วัน...`,await ge(d.prayerSheetId,d.prayerSheetTab||"Solat",d.prayerStudentRange||"A3:A3000",ie,ee,le),S(`✅ Sync ทุกห้อง ${le.length} คน × ${ie.length} วัน สำเร็จ`,"success")}catch(ge){S("Sync ไม่สำเร็จ: "+pe(ge),"error")}finally{te.disabled=!1,te.textContent="↑ Sync ทุกห้อง"}});const fe=(te,ge,B)=>{var ee;(ee=document.getElementById("admin-prayer-modal"))==null||ee.remove();const J=document.createElement("div");J.id="admin-prayer-modal",J.className="fixed inset-0 z-[80] flex flex-col bg-white";const Z=`${At(te.days[0].date)}–${At(te.days[te.days.length-1].date)}`,G=(Q,le)=>{var ue;const ce=((ue=X[Q])==null?void 0:ue[le])??null,ie=ce?it[ce]:null;return`<button class="adm-cell w-10 h-10 rounded-xl border-2 border-gray-100
          flex items-center justify-center text-sm font-bold transition
          hover:border-indigo-300 ${ie?ie.bg+" border-transparent":"bg-gray-50"}"
          data-sid="${Q}" data-date="${le}" data-room="${B}">
          ${ie?`<span class="${ie.color}">${ie.label}</span>`:'<span class="text-gray-200">·</span>'}
        </button>`};J.innerHTML=`
        <div class="bg-emerald-700 text-white px-4 py-3 flex items-center gap-3 flex-shrink-0">
          <button id="adm-modal-close" class="text-white/80 hover:text-white text-lg leading-none">✕</button>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-sm">🕌 บันทึกละหมาด — สัปดาห์ที่ ${te.n}</p>
            <p class="text-xs text-emerald-200">${Z} · ${B}</p>
          </div>
          <button id="adm-all-check"
            class="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white text-xs font-medium rounded-lg transition">
            AllCheck
          </button>
        </div>
        <div class="overflow-auto flex-1">
          <table class="w-full text-xs">
            <thead class="bg-gray-50 border-b border-gray-100 sticky top-0 z-10">
              <tr>
                <th class="text-left px-3 py-2.5 font-semibold text-gray-600 min-w-[160px]">นักเรียน</th>
                ${te.days.map(Q=>`
                  <th class="text-center px-2 py-2.5 min-w-[60px]">
                    <div class="font-semibold text-gray-700">${ls[Q.date.getDay()]} ${At(Q.date)}</div>
                    <button class="adm-day-all mt-1 text-xs px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition font-medium"
                      data-date="${Q.ds}" data-room="${B}">AllDay</button>
                  </th>`).join("")}
                <th class="text-center px-2 py-2.5 min-w-[80px] font-semibold text-gray-600">ทั้งสัปดาห์</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50" id="adm-modal-body">
              ${ge.map(Q=>`
                <tr class="hover:bg-gray-50/50" data-sid="${Q.id}">
                  <td class="px-3 py-2">
                    <div class="flex items-center gap-2">
                      ${Q.image_url?`<img src="${Q.image_url}" class="student-avatar-premium" />`:'<div class="student-avatar-premium-placeholder text-xs">👤</div>'}
                      <span class="text-gray-800 truncate max-w-[120px]">${Q.full_name??"—"}</span>
                    </div>
                  </td>
                  ${te.days.map(le=>`<td class="px-2 py-2 text-center">${G(Q.id,le.ds)}</td>`).join("")}
                  <td class="px-2 py-2 text-center">
                    <button class="adm-row-all px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100 transition"
                      data-sid="${Q.id}" data-room="${B}">ตั้งครบ ▾</button>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>`,document.body.appendChild(J),J.querySelector("#adm-modal-body").addEventListener("click",Q=>{const le=Q.target.closest(".adm-cell");if(!le)return;Q.stopPropagation();const ce=+le.dataset.sid,ie=le.dataset.date;St(Q,ue=>H(ce,ie,B,ue))}),J.querySelectorAll(".adm-day-all").forEach(Q=>{Q.addEventListener("click",le=>{le.stopPropagation();const ce=Q.dataset.date;St(le,ie=>K(ge.map(ue=>[ue.id,ce,ie]),B))})}),J.querySelectorAll(".adm-row-all").forEach(Q=>{Q.addEventListener("click",le=>{le.stopPropagation();const ce=+Q.dataset.sid;St(le,ie=>K(te.days.map(ue=>[ce,ue.ds,ie]),B))})}),J.querySelector("#adm-all-check").addEventListener("click",Q=>{Q.stopPropagation(),St(Q,le=>K(ge.flatMap(ce=>te.days.map(ie=>[ce.id,ie.ds,le])),B))}),J.querySelector("#adm-modal-close").addEventListener("click",()=>J.remove())}},c=()=>{document.getElementById("pr-tab-actions").innerHTML="",n&&(clearInterval(n),n=null);const M=new Date().toLocaleDateString("sv");document.getElementById("pr-tab-content").innerHTML=`
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <!-- Filters panel -->
        <div class="md:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
          <h3 class="font-bold text-gray-800 text-sm flex items-center gap-1.5">
            🔍 คัดกรองข้อมูล
          </h3>
          <div>
            <label class="block text-xs font-semibold text-gray-500 mb-1">เลือกวันที่สแกน</label>
            <input type="date" id="hist-date-input" value="${M}"
              class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 mb-1">จุดละหมาด</label>
            <select id="hist-loc-filter"
              class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
              <option value="">ทุกจุดละหมาด</option>
              <option value="musolla_male">มูซอลลาชาย (ม.1 - ม.5 ชาย)</option>
              <option value="masjid_kuwait">มัสยิดคูเวต (ม.6, ปวช. ชาย)</option>
              <option value="musolla_female_1">มูซอลลาหญิง 1 (โรงอาหาร)</option>
              <option value="musolla_female_2">มูซอลลาหญิง 2 (อาคาร 5)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 mb-1">ค้นหา (ชื่อ / รหัส / ผู้บันทึก)</label>
            <input type="text" id="hist-search-input" placeholder="พิมพ์เพื่อค้นหา..."
              class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div class="mt-2 pt-2 border-t border-gray-50 flex items-center justify-between">
            <button id="btn-hist-refresh"
              class="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-sm">
              🔄 รีเฟรชข้อมูล
            </button>
            <label class="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer select-none">
              <input type="checkbox" id="hist-live-toggle" checked
                class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
              อัปเดตอัตโนมัติ (Live)
            </label>
          </div>
          <div class="pt-2 border-t border-gray-50 flex flex-col gap-2">
            <a href="public-monitor.html" target="_blank"
              class="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all border border-slate-900 text-center shadow-sm">
              📡 เปิดศูนย์ติดตามรวม (จอเดียว)
            </a>
            <a href="prayer-dashboard.html?days=14" target="_blank"
              class="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition-all border border-emerald-200/70 text-center shadow-sm">
              📊 เปิดแดชบอร์ดแนวโน้มละหมาด
            </a>
            <a href="prayer-monitor.html" target="_blank"
              class="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold hover:bg-indigo-100 transition-all border border-indigo-200/50 text-center shadow-sm">
              🖥️ เปิดหน้าจอมอนิเตอร์แบบเรียลไทม์ (แยกหน้าจอ)
            </a>
          </div>
        </div>

        <!-- Dashboard / Summary stats -->
        <div class="md:col-span-2 flex flex-col gap-4">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 text-center">
              <p id="stat-hist-total" class="text-2xl font-extrabold text-indigo-700">0</p>
              <p class="text-[10px] text-indigo-500 font-semibold mt-0.5">สแกนทั้งหมด</p>
            </div>
            <div class="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 text-center">
              <p id="stat-hist-pray" class="text-2xl font-extrabold text-emerald-600">0</p>
              <p class="text-[10px] text-emerald-500 font-semibold mt-0.5">🟢 ละหมาด</p>
            </div>
            <div class="bg-purple-50/50 border border-purple-100 rounded-2xl p-4 text-center">
              <p id="stat-hist-usor" class="text-2xl font-extrabold text-purple-700">0</p>
              <p class="text-[10px] text-purple-500 font-semibold mt-0.5">🟣 อูโซร</p>
            </div>
            <div class="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 text-center">
              <p id="stat-hist-other" class="text-2xl font-extrabold text-amber-700">0</p>
              <p class="text-[10px] text-amber-500 font-semibold mt-0.5">อื่นๆ (ขาด/ละเว้น)</p>
            </div>
          </div>

          <!-- Active Operators Panel -->
          <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex-1 min-h-[90px]">
            <p class="text-xs font-bold text-gray-500 mb-2">👥 ผู้ปฏิบัติงานบันทึก/สแกนวันนี้ (Active Operators)</p>
            <div id="hist-operators-wrap" class="flex flex-wrap gap-2">
              <span class="text-xs text-gray-400">ยังไม่มีประวัติสแกนของวันนี้</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Scans List Table -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[300px]">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-sm">📋 รายการเช็คชื่อละหมาด</h3>
          <span id="hist-table-count" class="text-xs text-gray-400">0 รายการ</span>
        </div>
        <div class="overflow-x-auto flex-1">
          <table class="w-full text-xs text-left border-collapse">
            <thead class="bg-gray-50 border-b border-gray-100">
              <tr>
                <th class="px-4 py-3 text-center text-gray-500 font-semibold w-12">ลำดับ</th>
                <th class="px-4 py-3 text-gray-500 font-semibold w-24">เวลา</th>
                <th class="px-4 py-3 text-gray-500 font-semibold">รายชื่อนักเรียน</th>
                <th class="px-4 py-3 text-gray-500 font-semibold w-24">ห้องเรียน</th>
                <th class="px-4 py-3 text-gray-500 font-semibold w-32">จุดสแกน</th>
                <th class="px-4 py-3 text-gray-500 font-semibold w-40">ผู้บันทึกสแกน (ผู้ปฏิบัติงาน)</th>
                <th class="px-4 py-3 text-gray-500 font-semibold w-28 text-center">สถานะ</th>
              </tr>
            </thead>
            <tbody id="hist-table-body" class="divide-y divide-gray-50">
              <tr>
                <td colspan="7" class="text-center py-12 text-gray-400">กำลังโหลดข้อมูล...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;let _=[],k="",T=!1;const z=1e3,j=q=>({musolla_male:"มูซอลลาชาย",masjid_kuwait:"มัสยิดคูเวต",musolla_female_1:"มูซอลลาหญิง 1",musolla_female_2:"มูซอลลาหญิง 2"})[q]||"ไม่ระบุพื้นที่",F=q=>({musolla_male:"bg-blue-50 text-blue-700 border-blue-100",masjid_kuwait:"bg-purple-50 text-purple-700 border-purple-100",musolla_female_1:"bg-pink-50 text-pink-700 border-pink-100",musolla_female_2:"bg-amber-50 text-amber-700 border-amber-100"})[q]||"bg-gray-50 text-gray-500 border-gray-100",U=async q=>{const V=[];for(let ne=0;;ne+=z){const{data:H,error:K}=await be.from("prayer_records").select("id, student_id, main_room, status, location, scanned_by, input_method, scanner_room, same_room_flag, created_at, students(id, full_name, student_code, image_url), teachers(id, full_name)").eq("check_date",q).not("location","is",null).order("created_at",{ascending:!1}).range(ne,ne+z-1);if(K)throw K;if(V.push(...H??[]),!H||H.length<z)break}return V},W=async()=>{var ne;if(!document.getElementById("hist-table-body")){n&&(clearInterval(n),n=null);return}const V=((ne=document.getElementById("hist-date-input"))==null?void 0:ne.value)||M;if(!T){T=!0;try{_=await U(V),ae()}catch(H){console.error("Fetch history failed:",H);const K=document.getElementById("hist-table-body");K&&(K.innerHTML=`<tr><td colspan="7" class="text-center py-8 text-red-500">เกิดข้อผิดพลาดในการโหลดข้อมูล: ${H.message}</td></tr>`)}finally{T=!1}}},ae=()=>{var J,Z;const q=((J=document.getElementById("hist-loc-filter"))==null?void 0:J.value)||"",V=(((Z=document.getElementById("hist-search-input"))==null?void 0:Z.value)||"").trim().toLowerCase(),ne=_.filter(G=>{var ee,Q,le,ce;if(q&&G.location!==q||k&&(G.scanned_by||((ee=G.teachers)==null?void 0:ee.full_name)||"บันทึกมือ (เดิม)")!==k)return!1;if(V){const ie=(((Q=G.students)==null?void 0:Q.full_name)||"").toLowerCase(),ue=(((le=G.students)==null?void 0:le.student_code)||"").toLowerCase(),ye=(G.main_room||"").toLowerCase(),ve=(G.scanned_by||((ce=G.teachers)==null?void 0:ce.full_name)||"บันทึกมือ (เดิม)").toLowerCase(),Le=G.input_method==="manual"?"กรอกรหัส manual":G.input_method==="face"?"สแกนใบหน้า face":"qr";return ie.includes(V)||ue.includes(V)||ye.includes(V)||ve.includes(V)||Le.includes(V)}return!0}),H=ne.length,K=ne.filter(G=>G.status==="pray").length,se=ne.filter(G=>G.status==="usor").length,re=H-K-se,xe=document.getElementById("stat-hist-total"),me=document.getElementById("stat-hist-pray"),$e=document.getElementById("stat-hist-usor"),fe=document.getElementById("stat-hist-other");xe&&(xe.textContent=H),me&&(me.textContent=K),$e&&($e.textContent=se),fe&&(fe.textContent=re);const Ee=new Set;_.forEach(G=>{var Q;const ee=G.scanned_by||((Q=G.teachers)==null?void 0:Q.full_name);ee&&Ee.add(ee)});const te=document.getElementById("hist-operators-wrap");te&&(Ee.size===0?te.innerHTML='<span class="text-xs text-gray-400">ยังไม่มีผู้ทำการเช็คชื่อในวันที่เลือก</span>':(te.innerHTML=Array.from(Ee).map(G=>{const ee=k===G;return`<span class="op-filter-chip px-2.5 py-1 rounded-lg text-xs font-semibold select-none transition-all duration-150 active:scale-95 cursor-pointer ${G.includes("(ครู)")||G.includes("ครู")?ee?"bg-indigo-100 text-indigo-900 border-2 border-indigo-500 font-bold shadow-sm":"bg-indigo-50/70 text-indigo-700 border border-indigo-100 hover:bg-indigo-100/60 cursor-pointer":ee?"bg-emerald-100 text-emerald-950 border-2 border-emerald-500 font-bold shadow-sm":"bg-emerald-50/70 text-emerald-700 border border-emerald-100 hover:bg-emerald-100/60 cursor-pointer"}" data-op="${G}">${ee?"✓ ":""}${G}</span>`}).join(""),te.querySelectorAll(".op-filter-chip").forEach(G=>{G.addEventListener("click",()=>{const ee=G.dataset.op;k=k===ee?"":ee,ae()})})));const ge=document.getElementById("hist-table-count");ge&&(ge.textContent=`${ne.length} รายการ`);const B=document.getElementById("hist-table-body");if(B){if(ne.length===0){B.innerHTML='<tr><td colspan="7" class="text-center py-12 text-gray-400">ไม่พบประวัติการสแกนที่ตรงกับเงื่อนไข</td></tr>';return}B.innerHTML=ne.map((G,ee)=>{var Ge;const Q=G.created_at?new Date(G.created_at).toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"—",le=G.students,ce=le!=null&&le.image_url?`<img src="${le.image_url}" class="student-avatar-premium" />`:`<div class="student-avatar-premium-placeholder text-indigo-600 bg-indigo-50 flex items-center justify-center font-bold text-xs flex-shrink-0">${((le==null?void 0:le.full_name)||"?").charAt(0)}</div>`,ie=le?`<div class="flex items-center gap-2.5">
              ${ce}
              <div>
                <p class="font-bold text-gray-800 leading-none">${le.full_name}</p>
                <p class="text-[10px] text-gray-400 mt-1">รหัส ${le.student_code}</p>
              </div>
            </div>`:`<span class="text-gray-400">ไม่พบชื่อ (รหัส ${G.student_id})</span>`,ue={pray:'<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">🟢 ละหมาด</span>',usor:'<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">🟣 อูโซร</span>',absent:'<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">🔴 ขาด</span>',followed:'<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">✅ ติดตามแล้ว</span>',avoid:'<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">🟡 ละเว้น</span>'}[G.status]||`<span class="text-gray-400">${G.status||"—"}</span>`,ye=G.scanned_by||((Ge=G.teachers)==null?void 0:Ge.full_name)||"บันทึกมือ (เดิม)",ve=G.input_method==="manual"?'<span class="inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-50 text-slate-700 border border-slate-200">กรอกรหัส</span>':G.input_method==="face"?'<span class="inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">สแกนใบหน้า</span>':"",Le=G.same_room_flag?'<span class="inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">ห้องเดียวกัน</span>':"";return`
          <tr class="hover:bg-gray-50/50 transition-colors">
            <td class="px-4 py-3 text-center text-gray-400 font-mono">${ne.length-ee}</td>
            <td class="px-4 py-3 font-mono font-medium text-gray-500">${Q}</td>
            <td class="px-4 py-3">${ie}</td>
            <td class="px-4 py-3 font-bold text-gray-500">ห้อง ${G.main_room||"—"}</td>
            <td class="px-4 py-3">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${F(G.location)}">
                ${j(G.location)}
              </span>
            </td>
            <td class="px-4 py-3">
              <span class="font-medium text-gray-700">${ye}</span>
              <div class="flex flex-wrap gap-1">${ve}${Le}</div>
            </td>
            <td class="px-4 py-3 text-center">${ue}</td>
          </tr>
        `}).join("")}},X=()=>{n&&(clearInterval(n),n=null);const q=document.getElementById("hist-live-toggle");q&&q.checked&&(n=setInterval(W,4e3))};setTimeout(()=>{var ne,H,K;(ne=document.getElementById("btn-hist-refresh"))==null||ne.addEventListener("click",W),(H=document.getElementById("hist-date-input"))==null||H.addEventListener("change",()=>{k="",W()}),(K=document.getElementById("hist-loc-filter"))==null||K.addEventListener("change",ae);const q=document.getElementById("hist-search-input");q&&q.addEventListener("input",ae);const V=document.getElementById("hist-live-toggle");V&&V.addEventListener("change",X),W(),X()},50)},v=(M,_=!1)=>M==null||M===""?_:["1","true","yes","on"].includes(String(M).trim().toLowerCase()),O=()=>{document.getElementById("pr-tab-actions").innerHTML="",document.getElementById("pr-tab-content").innerHTML=`
      <!-- Filter/Search bar (สอดคล้องกับ UI ของครูศาสนา) -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 mb-4 flex flex-wrap gap-3 items-center">
        <select id="pr-cfg-room" class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 min-w-[160px]">
          <option value="">ทุกห้อง (ชีทกลาง)</option>
          ${u.map(M=>`<option value="${M}">${M}</option>`).join("")}
        </select>
        <input id="pr-cfg-search" type="text" placeholder="ค้นหาการตั้งค่า..."
          class="text-sm border border-gray-200 rounded-lg px-3 py-1.5 flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-indigo-300" />
      </div>

      <!-- ตั้งค่า Sheet (Solat) -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
          <span class="text-sm font-semibold text-gray-700">🔗 Google Sheet ละหมาด (Solat)</span>
        </div>
        <div class="px-5 py-4 space-y-2.5">
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">Sheet ID</label>
            <input type="text" id="pr-sheet-id" value="${d.prayerSheetId??""}" placeholder="วาง ID จาก URL ของ Google Sheet"
              class="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            <p class="text-xs text-gray-400 mt-1">URL: docs.google.com/spreadsheets/d/<b>[ID ตรงนี้]</b>/edit</p>
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">ชื่อแท็บ</label>
            <input type="text" id="pr-sheet-tab" value="${d.prayerSheetTab??"Solat"}" placeholder="Solat"
              class="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">ช่วงรหัสนักเรียน</label>
            <input type="text" id="pr-stu-range" value="${d.prayerStudentRange??"A3:A3000"}" placeholder="A3:A3000"
              class="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            <p class="text-xs text-gray-400 mt-1">คอลัมน์ที่บันทึกรหัสนักเรียนในแท็บ Solat — ค่า default: <code>A3:A3000</code></p>
          </div>
          <div class="pt-2 border-t border-gray-50">
            <p class="text-xs text-gray-400 mb-3">💡 คอลัมน์คะแนนรายวันเริ่มที่ <b>D</b> เป็นต้นไป (D=วันที่ 1, E=วันที่ 2, ...) เหมือนระบบเช็คชื่อ</p>
            <button id="pr-save-cfg"
              class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition">
              บันทึกการตั้งค่า
            </button>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mt-4">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
          <span class="text-sm font-semibold text-gray-700">🛡️ ความปลอดภัยระบบสแกน</span>
        </div>
        <div class="px-5 py-4 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label class="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/60 p-3 cursor-pointer">
              <input id="pr-guard-male" type="checkbox" class="mt-1 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                ${v(d.prayerSameRoomGuardMaleEnabled,!0)?"checked":""} />
              <span>
                <span class="block text-sm font-bold text-gray-700">กันนักเรียนชายห้องเดียวกัน</span>
                <span class="block text-xs text-gray-400 mt-0.5">ถ้าเปิดไว้ แกนนำนักเรียนจะบันทึกเพื่อนห้องเดียวกันไม่ได้</span>
              </span>
            </label>
            <label class="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/60 p-3 cursor-pointer">
              <input id="pr-guard-female" type="checkbox" class="mt-1 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                ${v(d.prayerSameRoomGuardFemaleEnabled,!1)?"checked":""} />
              <span>
                <span class="block text-sm font-bold text-gray-700">กันนักเรียนหญิงห้องเดียวกัน</span>
                <span class="block text-xs text-gray-400 mt-0.5">ปิดไว้ได้เมื่อจุดสแกนมีแกนนำน้อยหรือมีห้องเดียวเป็นหลัก</span>
              </span>
            </label>
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">จำนวนครั้งที่อนุญาตให้กรอกรหัสแทน QR Code ต่อเดือน/นักเรียน</label>
            <input type="number" min="0" max="31" id="pr-manual-monthly-limit" value="${Number.isFinite(parseInt(d.prayerManualEntryMonthlyLimit??"2",10))?parseInt(d.prayerManualEntryMonthlyLimit??"2",10):2}"
              class="w-32 text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            <p class="text-xs text-gray-400 mt-1">ตั้งเป็น 0 เพื่อปิดการบันทึกด้วยการกรอกรหัส</p>
          </div>
          <button id="pr-save-scanner-safety"
            class="w-full py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition">
            บันทึกความปลอดภัยระบบสแกน
          </button>
        </div>
      </div>`,document.getElementById("pr-save-cfg").addEventListener("click",async()=>{const M=document.getElementById("pr-save-cfg"),_=document.getElementById("pr-sheet-id").value.trim(),k=document.getElementById("pr-sheet-tab").value.trim()||"Solat",T=document.getElementById("pr-stu-range").value.trim()||"A3:A3000";M.disabled=!0,M.textContent="⏳ กำลังบันทึก...";try{await Promise.all([ke("prayerSheetId",_),ke("prayerSheetTab",k),ke("prayerStudentRange",T)]),d.prayerSheetId=_,d.prayerSheetTab=k,d.prayerStudentRange=T,M.textContent="✅ บันทึกแล้ว",M.style.background="#16a34a",setTimeout(()=>{M.disabled=!1,M.textContent="บันทึกการตั้งค่า",M.style.background=""},1800),S("บันทึก Sheet config ละหมาดแล้ว","success")}catch{S("บันทึกไม่สำเร็จ","error"),M.disabled=!1,M.textContent="บันทึกการตั้งค่า"}}),document.getElementById("pr-save-scanner-safety").addEventListener("click",async()=>{var j,F,U;const M=document.getElementById("pr-save-scanner-safety"),_=(j=document.getElementById("pr-guard-male"))!=null&&j.checked?"true":"false",k=(F=document.getElementById("pr-guard-female"))!=null&&F.checked?"true":"false",T=parseInt(((U=document.getElementById("pr-manual-monthly-limit"))==null?void 0:U.value)||"2",10),z=String(Math.max(0,Math.min(31,Number.isFinite(T)?T:2)));M.disabled=!0,M.textContent="⏳ กำลังบันทึก...";try{await Promise.all([ke("prayerSameRoomGuardMaleEnabled",_),ke("prayerSameRoomGuardFemaleEnabled",k),ke("prayerManualEntryMonthlyLimit",z)]),d.prayerSameRoomGuardMaleEnabled=_,d.prayerSameRoomGuardFemaleEnabled=k,d.prayerManualEntryMonthlyLimit=z,S("บันทึกความปลอดภัยระบบสแกนแล้ว","success"),M.textContent="✅ บันทึกแล้ว",setTimeout(()=>{M.disabled=!1,M.textContent="บันทึกความปลอดภัยระบบสแกน"},1600)}catch(W){S("บันทึกไม่สำเร็จ: "+pe(W),"error"),M.disabled=!1,M.textContent="บันทึกความปลอดภัยระบบสแกน"}})},P=()=>{var q,V,ne;const M=[...new Map(o.map(H=>[String(H.position_id),H.position_name]).filter(([H,K])=>H&&K)).entries()];document.getElementById("pr-tab-actions").innerHTML="",document.getElementById("pr-tab-content").innerHTML=`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-4">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
          <span class="text-sm font-semibold text-gray-700">⏱️ ช่วงเวลาเปิดระบบสแกนละหมาด</span>
        </div>
        <div class="px-5 py-4 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-medium text-gray-500 mb-1">เวลาเริ่มสแกน</label>
              <input type="text" id="pr-scan-start" value="${d.prayerScanStartTime??"12:20"}" placeholder="12:20" ${r?"readonly":""}
                class="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-500 mb-1">ปิดสำหรับแกนนำทั่วไป</label>
              <input type="text" id="pr-scan-end" value="${d.prayerScanEndTime??"12:50"}" placeholder="12:50" ${r?"readonly":""}
                class="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-500 mb-1">ปิดสำหรับประธาน/รองประธาน</label>
              <input type="text" id="pr-scan-ext-end" value="${d.prayerScanExtendedEndTime??"13:05"}" placeholder="13:05" ${r?"readonly":""}
                class="w-full text-sm border border-gray-200 rounded-xl px-4 py-2.5 font-mono bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
          </div>
          <button id="pr-save-scanner-time-cfg" ${r?'disabled title="ให้ผู้ดูแลระบบตั้งค่าช่วงเวลาสแกน"':""}
            class="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition">
            บันทึกช่วงเวลาสแกน
          </button>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center gap-2">
          <span class="text-sm font-semibold text-gray-700">🔑 มอบสิทธิ์เครื่องสแกนเนอร์ (แกนนำสภานักเรียน / คุณครู)</span>
        </div>
        <div class="px-5 py-4 space-y-4">
          ${r?`
            <section class="rounded-xl border border-emerald-100 bg-emerald-50/40 p-3">
              <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p class="text-xs font-semibold text-emerald-800">เลือกรายชื่อสมาชิกสภาเพื่อมอบสิทธิ์สแกน</p>
                  <p class="text-[11px] text-gray-500">รายชื่อสมาชิกสภาทุกฝ่ายในวาระปัจจุบัน เลือกกรองตามเพศและฝ่ายได้</p>
                </div>
                <div class="flex gap-2">
                  <button type="button" id="btn-select-all-ibadat-scanner-candidates" class="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50">เลือกทั้งหมดที่แสดง</button>
                  <button type="button" id="btn-add-ibadat-scanner-candidates" class="rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800">เพิ่มรายชื่อที่เลือก</button>
                </div>
              </div>
              <div class="mb-2 flex flex-wrap items-center gap-2">
                <div class="flex gap-1" role="group" aria-label="กรองเพศสมาชิก">${[["all","ทั้งหมด"],["M","ชาย"],["W","หญิง"]].map(([H,K])=>`<button type="button" class="ibadat-scanner-gender rounded-lg border border-emerald-200 px-3 py-2 text-xs font-semibold ${H==="all"?"bg-emerald-700 text-white":"bg-white text-emerald-800"}" data-gender="${H}">${K}</button>`).join("")}</div>
                <select id="ibadat-scanner-department" class="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs"><option value="all">ทุกฝ่าย</option>${M.map(([H,K])=>`<option value="${Y(H)}">${Y(K)}</option>`).join("")}</select>
              </div>
              <input id="ibadat-scanner-candidate-search" type="search" placeholder="ค้นหาชื่อ รหัส หรือห้อง" class="mb-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-200" />
              <div id="ibadat-scanner-candidate-list" class="grid max-h-64 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2">
                ${o.map(H=>`
                  <label class="ibadat-scanner-candidate flex cursor-pointer items-center gap-2 rounded-lg border border-gray-100 bg-white p-2.5" data-gender="${Y(H.gender)}" data-position="${Y(H.position_id)}" data-search="${Y(`${H.name} ${H.code} ${H.room} ${H.position_name}`.toLowerCase())}">
                    <input type="checkbox" class="ibadat-scanner-candidate-check" value="${Y(H.id)}" />
                    <span class="min-w-0"><span class="block truncate text-xs font-semibold text-gray-800">${Y(H.name||"ไม่ระบุชื่อ")}</span><span class="block truncate text-[10px] text-gray-500">${Y(H.code)} · ${Y(H.room||"ไม่ระบุห้อง")} · ${Y(H.position_name||"ไม่ระบุฝ่าย")}</span></span>
                  </label>`).join("")||'<p class="col-span-full py-4 text-center text-xs text-gray-400">ไม่พบรายชื่อสมาชิกสภาในวาระปัจจุบัน</p>'}
              </div>
            </section>`:""}
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">${r?"หรือค้นหาด้วยรหัสนักเรียน":"ระบุรหัสนักเรียนหรือรหัสคุณครู (กรอกหลายรหัสพร้อมกันได้ คั่นด้วยเว้นวรรคหรือลูกน้ำ)"}</label>
            <div class="flex gap-2">
              <input type="text" id="pr-scanner-search-input" placeholder="${r?"เช่น 24275 (รหัสนักเรียน)":"เช่น 24275 (นักเรียน) หรือ 1114 (ครู)"}"
                class="flex-1 text-sm border border-gray-200 rounded-xl px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
              <button id="btn-search-scanner-students" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition">ค้นหารายชื่อ</button>
            </div>
          </div>
          <div id="scanner-preview-container" class="hidden border border-indigo-50 bg-indigo-50/20 rounded-xl p-4">
            <p class="text-xs font-semibold text-indigo-700 mb-2">ตรวจสอบรายชื่อที่ต้องการมอบสิทธิ์:</p>
            <div id="scanner-preview-cards" class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3"></div>
            <button id="btn-confirm-scanner-grant" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition">
              ✓ ยืนยันและมอบสิทธิ์สแกนเนอร์
            </button>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
          <span class="text-sm font-semibold text-gray-700">📋 รายชื่อผู้สแกนเนอร์ที่ได้รับสิทธิ์ปัจจุบัน</span>
          <span id="scanner-count-badge" class="text-xs text-gray-400">0 คน</span>
        </div>
        <div id="scanners-list-wrap">
          <div class="p-8 text-center text-gray-400">กำลังโหลด...</div>
        </div>
      </div>
    `;let _=[];const k=new Set;let T={audience:"all",type:"",gender:"",room:"",permission:"",day:"",q:""};const z=[{key:"Sun",label:"อา",full:"อาทิตย์"},{key:"Mon",label:"จ",full:"จันทร์"},{key:"Tue",label:"อ",full:"อังคาร"},{key:"Wed",label:"พ",full:"พุธ"},{key:"Thu",label:"พฤ",full:"พฤหัสบดี"}],j=()=>{const H=document.getElementById("scanner-preview-container"),K=document.getElementById("scanner-preview-cards");if(!_.length){H==null||H.classList.add("hidden");return}H==null||H.classList.remove("hidden"),K&&(K.innerHTML=_.map(se=>`
        <div class="bg-white rounded-xl border border-indigo-100 p-3 flex items-center gap-3">
          ${se.image_url?`<img src="${Y(se.image_url)}" class="${se.type==="student"?"student-avatar-premium w-10 h-14":"w-10 h-10 rounded-full object-cover flex-shrink-0"}" />`:`<div class="${se.type==="student"?"student-avatar-premium-placeholder w-10 h-14 bg-indigo-50 text-indigo-600":"w-10 h-10 bg-indigo-100 text-indigo-700"} flex flex-shrink-0 items-center justify-center rounded-full text-xs font-bold">👤</div>`}
          <div class="min-w-0"><p class="truncate text-xs font-bold text-gray-800">${Y(se.full_name||"ไม่ระบุชื่อ")}${se.type==="teacher"?'<span class="ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-800">คุณครู</span>':""}</p><p class="text-[10px] text-gray-400">${Y(se.display_info||`รหัส ${se.code} · ห้อง ${se.main_room||"—"}`)}</p></div>
        </div>`).join(""))};if(r){const H=document.getElementById("ibadat-scanner-candidate-list");let K="all",se="all",re="";const xe=document.getElementById("btn-select-all-ibadat-scanner-candidates"),me=fe=>{const Ee=String(fe||"").trim().toLowerCase();return["m","male","ชาย"].includes(Ee)?"M":["w","f","female","หญิง"].includes(Ee)?"W":""},$e=()=>{H==null||H.querySelectorAll(".ibadat-scanner-candidate").forEach(te=>{const ge=K==="all"||me(te.dataset.gender)===K,B=se==="all"||te.dataset.position===se,J=!re||te.dataset.search.includes(re);te.classList.toggle("hidden",!(ge&&B&&J))});const fe=[...(H==null?void 0:H.querySelectorAll(".ibadat-scanner-candidate:not(.hidden) .ibadat-scanner-candidate-check"))||[]],Ee=fe.length>0&&fe.every(te=>te.checked);xe&&(xe.disabled=fe.length===0,xe.textContent=Ee?"ยกเลิกที่แสดง":"เลือกทั้งหมดที่แสดง")};xe==null||xe.addEventListener("click",()=>{const fe=[...(H==null?void 0:H.querySelectorAll(".ibadat-scanner-candidate:not(.hidden) .ibadat-scanner-candidate-check"))||[]],Ee=!fe.length||!fe.every(te=>te.checked);fe.forEach(te=>{te.checked=Ee}),$e()}),H==null||H.querySelectorAll(".ibadat-scanner-candidate-check").forEach(fe=>fe.addEventListener("change",$e)),(q=document.getElementById("ibadat-scanner-candidate-search"))==null||q.addEventListener("input",fe=>{re=fe.target.value.trim().toLowerCase(),$e()}),document.querySelectorAll(".ibadat-scanner-gender").forEach(fe=>fe.addEventListener("click",()=>{K=fe.dataset.gender,document.querySelectorAll(".ibadat-scanner-gender").forEach(Ee=>Ee.className=`ibadat-scanner-gender rounded-lg border border-emerald-200 px-3 py-2 text-xs font-semibold ${Ee===fe?"bg-emerald-700 text-white":"bg-white text-emerald-800"}`),$e()})),(V=document.getElementById("ibadat-scanner-department"))==null||V.addEventListener("change",fe=>{se=fe.target.value,$e()}),(ne=document.getElementById("btn-add-ibadat-scanner-candidates"))==null||ne.addEventListener("click",()=>{const fe=new Set([...H.querySelectorAll(".ibadat-scanner-candidate-check:checked")].map(B=>Number(B.value)));if(!fe.size)return S("เลือกรายชื่อสมาชิกก่อน","warning");const Ee=o.filter(B=>fe.has(Number(B.id))).map(B=>({...B,full_name:B.name,type:"student",display_info:`รหัส ${B.code} · ห้อง ${B.room||"—"} · ${B.gender||"ไม่ระบุเพศ"} · ${B.position_name||"ไม่ระบุฝ่าย"}`})),te=new Set(_.map(B=>Number(B.id))),ge=Ee.filter(B=>!te.has(Number(B.id)));_.push(...ge),H.querySelectorAll(".ibadat-scanner-candidate-check").forEach(B=>{B.checked=!1}),$e(),j(),S(`เพิ่มรายชื่อ ${ge.length} คนในรายการตรวจสอบ`,"success")})}const F=H=>(H||"").split(/[\s,]+/).map(K=>K.trim()).filter(Boolean),U=H=>String(H||"").trim(),W=H=>({all:"ทั้งหมด",male:"ชาย",female:"หญิง",teacher:"ครู"})[H]||"ทั้งหมด",ae=async(H,K)=>{const se=await je().catch(()=>({})),re=new Set(F(se.prayerExtendedScannerStudents));K?re.add(String(H)):re.delete(String(H));const xe=Array.from(re).join(",");return await ke("prayerExtendedScannerStudents",xe),d.prayerExtendedScannerStudents=xe,xe};document.getElementById("pr-save-scanner-time-cfg").addEventListener("click",async()=>{const H=document.getElementById("pr-save-scanner-time-cfg"),K=document.getElementById("pr-scan-start").value.trim()||"12:20",se=document.getElementById("pr-scan-end").value.trim()||"12:50",re=document.getElementById("pr-scan-ext-end").value.trim()||"13:05";if(![K,se,re].every(me=>/^\d{1,2}:\d{2}$/.test(me))){S("กรุณากรอกเวลาเป็นรูปแบบ HH:MM เช่น 12:20","warning");return}H.disabled=!0,H.textContent="⏳ กำลังบันทึก...";try{await Promise.all([ke("prayerScanStartTime",K),ke("prayerScanEndTime",se),ke("prayerScanExtendedEndTime",re)]),d.prayerScanStartTime=K,d.prayerScanEndTime=se,d.prayerScanExtendedEndTime=re,S("บันทึกช่วงเวลาสแกนละหมาดแล้ว","success"),H.textContent="✅ บันทึกแล้ว",setTimeout(()=>{H.disabled=!1,H.textContent="บันทึกช่วงเวลาสแกน"},1600)}catch(me){S("บันทึกไม่สำเร็จ: "+pe(me),"error"),H.disabled=!1,H.textContent="บันทึกช่วงเวลาสแกน"}});const X=async()=>{var K,se,re;const H=document.getElementById("scanners-list-wrap");if(H)try{const{data:xe,error:me}=await be.from("students").select("id, student_code, full_name, main_room, gender, image_url").eq("can_scan_prayer",!0).order("student_code");if(me)throw me;const $e=await je().catch(()=>({})),fe=(xe??[]).filter(de=>!r||l.has(Number(de.id))),Ee=r?[]:F($e.prayerScannerTeachers),te=new Set(F($e.prayerExtendedScannerStudents));let ge=[];if(Ee.length>0){const{data:de,error:we}=await be.from("teachers").select("id, teacher_code, full_name, dept, image_url").in("teacher_code",Ee).order("teacher_code");if(we)throw we;ge=de??[]}const B=fe.length+ge.length;if(document.getElementById("scanner-count-badge").textContent=`${B} คน`,B===0){H.innerHTML='<div class="p-8 text-center text-gray-400 text-sm">ยังไม่มีนักเรียนหรือครูได้รับสิทธิ์สแกนเนอร์</div>';return}const J=Object.fromEntries(z.map(de=>[de.key,new Set(F($e[`prayerScanner${de.key}`]))])),Z=fe.map(de=>{const we=String(de.student_code||"").trim(),Ie=z.filter(Ue=>{var Te;return(Te=J[Ue.key])==null?void 0:Te.has(we)}).map(Ue=>Ue.key),De=te.has(we);return{...de,type:"student",code:we,name:de.full_name||"",roomInfo:de.main_room||"",gender:U(de.gender),permission:De?"extended":"normal",permissionLabel:De?"ขยายเวลา":"ทั่วไป",assignedDays:Ie,searchText:[we,de.full_name,de.main_room,de.gender,De?"ขยายเวลา":"ทั่วไป"].join(" ").toLowerCase()}}),G=ge.map(de=>({...de,type:"teacher",code:String(de.teacher_code||"").trim(),name:de.full_name||"",roomInfo:de.dept||"",gender:"",permission:"teacher",permissionLabel:"คุณครู",assignedDays:[],searchText:[de.teacher_code,de.full_name,de.dept,"ครู คุณครู"].join(" ").toLowerCase()})),ee=[...Z,...G],Q=new Set(ee.map(de=>`${de.type}:${de.code}`));k.forEach(de=>{Q.has(de)||k.delete(de)});const le=Fe(ee.map(de=>de.roomInfo)),ce=Z.filter(de=>de.gender==="ชาย").length,ie=Z.filter(de=>de.gender==="หญิง").length,ue=Z.filter(de=>de.permission==="extended").length,ye=Z.filter(de=>de.assignedDays.length===0).length,ve=(de,we,Ie="indigo")=>{const De={indigo:"bg-indigo-50 text-indigo-700 border-indigo-100",emerald:"bg-emerald-50 text-emerald-700 border-emerald-100",rose:"bg-rose-50 text-rose-700 border-rose-100",amber:"bg-amber-50 text-amber-700 border-amber-100",slate:"bg-slate-50 text-slate-700 border-slate-100"};return`
            <div class="rounded-xl border ${De[Ie]||De.indigo} px-3 py-2">
              <p class="text-[10px] font-bold opacity-70">${de}</p>
              <p class="text-lg font-extrabold leading-tight">${we}</p>
            </div>
          `};H.innerHTML=`
          <div class="p-4 border-b border-gray-50 space-y-4">
            <div class="grid grid-cols-2 md:grid-cols-6 gap-2">
              ${ve("ทั้งหมด",B,"indigo")}
              ${ve("ชาย",ce,"emerald")}
              ${ve("หญิง",ie,"rose")}
              ${ve("ครู",ge.length,"slate")}
              ${ve("ขยายเวลา",ue,"amber")}
              ${ve("ยังไม่มีเวร",ye,ye?"rose":"slate")}
            </div>

            <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div class="inline-flex flex-wrap gap-1.5 rounded-2xl bg-gray-50 p-1 border border-gray-100">
                ${[["all",`ทั้งหมด ${B}`],["male",`ชาย ${ce}`],["female",`หญิง ${ie}`],["teacher",`ครู ${ge.length}`]].map(([de,we])=>`
                  <button type="button" data-scanner-audience="${de}"
                    class="scanner-audience-tab px-3 py-1.5 rounded-xl text-xs font-bold transition">
                    ${we}
                  </button>
                `).join("")}
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btn-filter-unassigned-scanner"
                  class="px-3 py-2 rounded-xl border border-rose-100 bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 transition">
                  ยังไม่กำหนดวันเวร
                </button>
                <button type="button" id="btn-reset-scanner-filters"
                  class="px-3 py-2 rounded-xl border border-gray-200 bg-white text-gray-500 text-xs font-bold hover:bg-gray-50 transition">
                  ล้างตัวกรอง
                </button>
                <button type="button" id="btn-revoke-selected-scanners" disabled
                  class="px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-red-100 transition">
                  ถอนสิทธิ์ที่เลือก <span id="scanner-selected-count">0</span> คน
                </button>
                <span class="text-xs text-gray-400">แสดง <span id="scanner-filtered-count" class="font-bold text-indigo-600">0</span> คน · <span id="scanner-active-audience-label">${W(T.audience)}</span></span>
              </div>
            </div>
          </div>

          <div id="scanner-table-wrap" class="overflow-x-auto"></div>
        `;const Le=()=>{const de=T,we=de.q.trim().toLowerCase();return ee.filter(Ie=>!(de.audience==="male"&&!(Ie.type==="student"&&Ie.gender==="ชาย")||de.audience==="female"&&!(Ie.type==="student"&&Ie.gender==="หญิง")||de.audience==="teacher"&&Ie.type!=="teacher"||de.type&&Ie.type!==de.type||de.gender&&Ie.gender!==de.gender||de.room&&Ie.roomInfo!==de.room||de.permission&&Ie.permission!==de.permission||de.day==="none"&&!(Ie.type==="student"&&Ie.assignedDays.length===0)||de.day&&de.day!=="none"&&!Ie.assignedDays.includes(de.day)||we&&!Ie.searchText.includes(we)))},Ge=()=>{H.querySelectorAll(".scanner-audience-tab").forEach(Ie=>{const De=Ie.dataset.scannerAudience===T.audience;Ie.className=De?"scanner-audience-tab px-3 py-1.5 rounded-xl text-xs font-bold transition bg-white text-indigo-700 shadow-sm":"scanner-audience-tab px-3 py-1.5 rounded-xl text-xs font-bold transition text-gray-500 hover:text-gray-700"});const de=document.getElementById("scanner-filtered-count");de&&(de.textContent=Le().length);const we=document.getElementById("scanner-active-audience-label");we&&(we.textContent=W(T.audience))},Ne=()=>{var Ae,Re,lt,Qe;Ge();const de=Le(),we=document.getElementById("scanner-table-wrap"),Ie=document.getElementById("scanner-filtered-count");Ie&&(Ie.textContent=de.length),document.getElementById("scanner-count-badge").textContent=de.length===B?`${B} คน`:`${de.length}/${B} คน`;const De=(Re=(Ae=document.activeElement)==null?void 0:Ae.id)!=null&&Re.startsWith("scanner-filter-")?document.activeElement.id:"",Ue=De==="scanner-filter-q"?document.activeElement.selectionStart:null;we.innerHTML=`
            <table class="w-full text-xs min-w-[1020px]">
              <thead class="bg-gray-50 border-b border-gray-100 text-gray-500">
                <tr>
                  <th class="px-3 py-3 text-center align-top"><input type="checkbox" id="scanner-select-visible" aria-label="เลือกผู้สแกนเนอร์ที่แสดงอยู่" /></th>
                  <th class="px-4 py-3 text-left align-top">
                    <span class="block mb-1">ประเภท</span>
                    <select id="scanner-filter-type" class="w-28 border border-gray-200 rounded-lg px-2 py-1 bg-white text-[11px] focus:outline-none">
                      <option value="">ทั้งหมด</option>
                      <option value="student" ${T.type==="student"?"selected":""}>นักเรียน</option>
                      <option value="teacher" ${T.type==="teacher"?"selected":""}>ครู</option>
                    </select>
                  </th>
                  <th class="px-2 py-3 text-left align-top">
                    <span class="block mb-1">รหัส/ค้นหา</span>
                    <input id="scanner-filter-q" value="${Y(T.q)}" placeholder="รหัส ชื่อ ห้อง"
                      class="w-36 border border-gray-200 rounded-lg px-2 py-1 bg-white text-[11px] focus:outline-none" />
                  </th>
                  <th class="px-3 py-3 text-left align-top">ชื่อ-นามสกุล</th>
                  <th class="px-3 py-3 text-left align-top">
                    <span class="block mb-1">ห้องเรียน / กลุ่มสาระ</span>
                    <select id="scanner-filter-room" class="w-36 border border-gray-200 rounded-lg px-2 py-1 bg-white text-[11px] focus:outline-none">
                      <option value="">ทั้งหมด</option>
                      ${le.map(oe=>`<option value="${Y(oe)}" ${T.room===oe?"selected":""}>${Y(oe)}</option>`).join("")}
                    </select>
                  </th>
                  <th class="px-3 py-3 text-left align-top">
                    <span class="block mb-1">เพศ</span>
                    <select id="scanner-filter-gender" class="w-24 border border-gray-200 rounded-lg px-2 py-1 bg-white text-[11px] focus:outline-none">
                      <option value="">ทั้งหมด</option>
                      <option value="ชาย" ${T.gender==="ชาย"?"selected":""}>ชาย</option>
                      <option value="หญิง" ${T.gender==="หญิง"?"selected":""}>หญิง</option>
                    </select>
                  </th>
                  <th class="px-3 py-3 text-left align-top">
                    <span class="block mb-1">ประเภทสิทธิ์</span>
                    <select id="scanner-filter-permission" class="w-28 border border-gray-200 rounded-lg px-2 py-1 bg-white text-[11px] focus:outline-none">
                      <option value="">ทั้งหมด</option>
                      <option value="normal" ${T.permission==="normal"?"selected":""}>ทั่วไป</option>
                      <option value="extended" ${T.permission==="extended"?"selected":""}>ขยายเวลา</option>
                      <option value="teacher" ${T.permission==="teacher"?"selected":""}>ครู</option>
                    </select>
                  </th>
                  <th class="px-3 py-3 text-left align-top">
                    <span class="block mb-1">วันรับผิดชอบ</span>
                    <select id="scanner-filter-day" class="w-28 border border-gray-200 rounded-lg px-2 py-1 bg-white text-[11px] focus:outline-none">
                      <option value="">ทั้งหมด</option>
                      ${z.map(oe=>`<option value="${oe.key}" ${T.day===oe.key?"selected":""}>${oe.full}</option>`).join("")}
                      <option value="none" ${T.day==="none"?"selected":""}>ยังไม่กำหนด</option>
                    </select>
                  </th>
                  <th class="px-4 py-3 text-right align-top">การจัดการ</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50">
                ${de.length?de.map(oe=>{if(oe.type==="teacher")return`
                      <tr class="hover:bg-gray-50 transition">
                        <td class="px-3 py-2 text-center"><input type="checkbox" class="scanner-row-select" data-key="teacher:${Y(oe.code)}" aria-label="เลือก ${Y(oe.name)}" ${k.has(`teacher:${oe.code}`)?"checked":""} /></td>
                        <td class="px-4 py-2"><span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">คุณครู</span></td>
                        <td class="px-2 py-2 font-mono text-gray-700">${Y(oe.code)}</td>
                        <td class="px-3 py-2">
                          <div class="flex items-center gap-2">
                            ${oe.image_url?`<img src="${Y(oe.image_url)}" class="w-6 h-6 rounded-full object-cover"/>`:'<div class="w-6 h-6 rounded-full bg-indigo-50 flex items-center justify-center text-[10px] font-bold text-indigo-600">👤</div>'}
                            <span class="font-medium text-gray-800">${Y(oe.name)}</span>
                          </div>
                        </td>
                        <td class="px-3 py-2 text-gray-500">กลุ่มสาระ ${Y(oe.roomInfo||"—")}</td>
                        <td class="px-3 py-2 text-gray-300">—</td>
                        <td class="px-3 py-2">
                          <span class="inline-flex items-center justify-center min-w-[70px] px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-100">คุณครู</span>
                        </td>
                        <td class="px-3 py-2 text-gray-400">—</td>
                        <td class="px-4 py-2 text-right">
                          <button class="btn-revoke-scanner px-2.5 py-1 text-red-600 hover:text-white hover:bg-red-500 rounded-lg transition text-[10px] font-semibold border border-red-200"
                            data-code="${Y(oe.code)}" data-name="${Y(oe.name)}" data-type="teacher">
                            ถอนสิทธิ์
                          </button>
                        </td>
                      </tr>
                    `;const Ce=z.map(Me=>`
                      <button class="btn-toggle-day-scanner w-6 h-6 rounded-full text-[9px] font-extrabold transition-all border ${oe.assignedDays.includes(Me.key)?"bg-indigo-600 text-white border-indigo-700 shadow-sm":"bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100 hover:text-gray-600"}"
                        data-id="${oe.id}" data-code="${Y(oe.code)}" data-day="${Me.key}" data-name="${Y(oe.name)}" title="เวรวัน${Me.full}">
                        ${Me.label}
                      </button>
                    `).join(" ");return`
                    <tr class="hover:bg-gray-50 transition">
                      <td class="px-3 py-2 text-center"><input type="checkbox" class="scanner-row-select" data-key="student:${Y(oe.code)}" aria-label="เลือก ${Y(oe.name)}" ${k.has(`student:${oe.code}`)?"checked":""} /></td>
                      <td class="px-4 py-2">
                        <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">นักเรียน</span>
                      </td>
                      <td class="px-2 py-2 font-mono text-gray-700">${Y(oe.code)}</td>
                      <td class="px-3 py-2">
                        <div class="flex items-center gap-2">
                          ${oe.image_url?`<img src="${Y(oe.image_url)}" class="student-avatar-premium w-6 h-8" />`:'<div class="student-avatar-premium-placeholder w-6 h-8 text-[10px]">👤</div>'}
                          <span class="font-medium text-gray-800">${Y(oe.name)}</span>
                        </div>
                      </td>
                      <td class="px-3 py-2 text-gray-500">ห้อง ${Y(oe.roomInfo||"—")}</td>
                      <td class="px-3 py-2">
                        <span class="px-2 py-0.5 rounded-full ${oe.gender==="หญิง"?"bg-rose-50 text-rose-700 border-rose-100":"bg-sky-50 text-sky-700 border-sky-100"} text-[10px] font-bold border">${Y(oe.gender||"—")}</span>
                      </td>
                      <td class="px-3 py-2">
                        <button class="btn-toggle-extended-scanner inline-flex items-center justify-center min-w-[70px] px-2 py-1 rounded-lg transition text-[10px] font-bold border ${oe.permission==="extended"?"bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100":"bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"} ${r?"opacity-50":""}" ${r?"disabled":""}
                          data-code="${Y(oe.code)}" data-name="${Y(oe.name)}" data-extended="${oe.permission==="extended"?"1":"0"}">
                          ${oe.permission==="extended"?"ขยายเวลา":"ทั่วไป"}
                        </button>
                      </td>
                      <td class="px-3 py-2">
                        <div class="flex gap-1 items-center">
                          ${Ce}
                          ${oe.assignedDays.length===0?'<span class="ml-1 px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100 text-[10px] font-bold">ยังไม่มีเวร</span>':""}
                        </div>
                      </td>
                      <td class="px-4 py-2 text-right">
                        <button class="btn-revoke-scanner px-2.5 py-1 text-red-600 hover:text-white hover:bg-red-500 rounded-lg transition text-[10px] font-semibold border border-red-200"
                          data-id="${oe.id}" data-code="${Y(oe.code)}" data-name="${Y(oe.name)}" data-type="student">
                          ถอนสิทธิ์
                        </button>
                      </td>
                    </tr>
                  `}).join(""):`
                  <tr>
                  <td colspan="9" class="px-4 py-10 text-center text-gray-400 text-sm">ไม่พบรายชื่อที่ตรงกับตัวกรอง</td>
                  </tr>
                `}
              </tbody>
            </table>
          `;const Te=de.map(oe=>`${oe.type}:${oe.code}`),at=()=>{const oe=Te.filter(Ye=>k.has(Ye)).length,Ce=document.getElementById("scanner-select-visible");Ce&&(Ce.checked=Te.length>0&&oe===Te.length,Ce.indeterminate=oe>0&&oe<Te.length);const Me=document.getElementById("scanner-selected-count");Me&&(Me.textContent=k.size);const He=document.getElementById("btn-revoke-selected-scanners");He&&(He.disabled=k.size===0)};if(we.querySelectorAll(".scanner-row-select").forEach(oe=>{oe.addEventListener("change",()=>{oe.checked?k.add(oe.dataset.key):k.delete(oe.dataset.key),at()})}),(lt=document.getElementById("scanner-select-visible"))==null||lt.addEventListener("change",oe=>{Te.forEach(Ce=>oe.currentTarget.checked?k.add(Ce):k.delete(Ce)),Ne()}),at(),["scanner-filter-type","scanner-filter-room","scanner-filter-gender","scanner-filter-permission","scanner-filter-day"].forEach(oe=>{var Ce;(Ce=document.getElementById(oe))==null||Ce.addEventListener("change",Me=>{const He=oe.replace("scanner-filter-","");T[He]=Me.target.value,Ne()})}),(Qe=document.getElementById("scanner-filter-q"))==null||Qe.addEventListener("input",oe=>{T.q=oe.target.value,Ne()}),De){const oe=document.getElementById(De);oe==null||oe.focus(),De==="scanner-filter-q"&&Ue!==null&&(oe==null||oe.setSelectionRange(Ue,Ue))}H.querySelectorAll(".btn-toggle-extended-scanner").forEach(oe=>{oe.addEventListener("click",async()=>{const Ce=oe.dataset.code,Me=oe.dataset.name,He=oe.dataset.extended!=="1";oe.disabled=!0,oe.textContent="กำลังบันทึก...";try{await ae(Ce,He),S(`ปรับสิทธิ์ "${Me}" เป็น${He?"ขยายเวลา":"ทั่วไป"}แล้ว`,"success"),X()}catch(Ye){S("ปรับสิทธิ์ไม่สำเร็จ: "+Ye.message,"error"),oe.disabled=!1,oe.textContent=oe.dataset.extended==="1"?"ขยายเวลา":"ทั่วไป"}})}),H.querySelectorAll(".btn-toggle-day-scanner").forEach(oe=>{oe.addEventListener("click",async()=>{var Ye;const Ce=oe.dataset.code,Me=oe.dataset.day,He=oe.dataset.name;oe.disabled=!0;try{if(r){const{error:tt}=await be.rpc("set_council_prayer_scanner_day",{p_student_id:Number(oe.dataset.id),p_day:Me,p_enabled:!oe.classList.contains("bg-indigo-600")});if(tt)throw tt}else{const tt=await je().catch(()=>({})),kt=`prayerScanner${Me}`;let pt=F(tt[kt]);pt.includes(Ce)?pt=pt.filter(aa=>aa!==Ce):pt.push(Ce),await ke(kt,pt.join(","))}const Ke=((Ye=z.find(tt=>tt.key===Me))==null?void 0:Ye.full)||Me;S(`ปรับสิทธิ์เวรวัน${Ke} ของ "${He}" สำเร็จ`,"success"),X()}catch(Ke){S("ปรับสิทธิ์เวรล้มเหลว: "+Ke.message,"error"),oe.disabled=!1}})}),H.querySelectorAll(".btn-revoke-scanner").forEach(oe=>{oe.addEventListener("click",async()=>{const Ce=oe.dataset.type,Me=oe.dataset.name,He=oe.dataset.code;if(confirm(`ถอนสิทธิ์สแกนเนอร์ของ "${Me}" หรือไม่?`))try{if(Ce==="student"){const Ye=+oe.dataset.id;if(r){const{error:Ke}=await be.rpc("set_council_prayer_scanners",{p_student_ids:[Ye],p_enabled:!1});if(Ke)throw Ke}else{const{error:Ke}=await be.from("students").update({can_scan_prayer:!1}).eq("id",Ye);if(Ke)throw Ke;await ae(He,!1)}if(!r){const Ke=await je().catch(()=>({}));for(const tt of z){const kt=`prayerScanner${tt.key}`,pt=F(Ke[kt]).filter(aa=>aa!==He);await ke(kt,pt.join(","))}}}else{const Ye=await je().catch(()=>({})),Ke=F(Ye.prayerScannerTeachers).filter(tt=>tt!==He);await ke("prayerScannerTeachers",Ke.join(","))}k.delete(`${Ce}:${He}`),S(`ถอนสิทธิ์ "${Me}" สำเร็จ`,"success"),X()}catch(Ye){S("ทำรายการไม่สำเร็จ: "+Ye.message,"error")}})})};H.querySelectorAll("[data-scanner-audience]").forEach(de=>{de.addEventListener("click",()=>{T.audience=de.dataset.scannerAudience,T.type="",T.gender="",T.audience==="teacher"&&(T.day="",T.permission=""),Ne()})}),(K=document.getElementById("btn-filter-unassigned-scanner"))==null||K.addEventListener("click",()=>{T.day="none",T.type="student",Ne()}),(se=document.getElementById("btn-reset-scanner-filters"))==null||se.addEventListener("click",()=>{T={audience:"all",type:"",gender:"",room:"",permission:"",day:"",q:""},Ne()}),Ne(),(re=document.getElementById("btn-revoke-selected-scanners"))==null||re.addEventListener("click",async de=>{const we=ee.filter(Te=>k.has(`${Te.type}:${Te.code}`));if(!we.length)return;const Ie=we.slice(0,5).map(Te=>Te.name).join(", "),De=we.length>5?` และอีก ${we.length-5} คน`:"";if(!confirm(`ยืนยันถอนสิทธิ์สแกนละหมาด ${we.length} คน?
${Ie}${De}`))return;const Ue=de.currentTarget;Ue.disabled=!0,Ue.textContent="กำลังถอนสิทธิ์...";try{const Te=we.filter(Ae=>Ae.type==="student"),at=r?[]:we.filter(Ae=>Ae.type==="teacher");if(r&&Te.length){const{error:Ae}=await be.rpc("set_council_prayer_scanners",{p_student_ids:Te.map(Re=>Re.id),p_enabled:!1});if(Ae)throw Ae}else if(Te.length){const{error:Ae}=await be.from("students").update({can_scan_prayer:!1}).in("id",Te.map(Re=>Re.id));if(Ae)throw Ae}if(!r){const Ae=await je().catch(()=>({})),Re=new Set(Te.map(Qe=>Qe.code));if(Re.size){const Qe=F(Ae.prayerExtendedScannerStudents).filter(oe=>!Re.has(oe));await ke("prayerExtendedScannerStudents",Qe.join(","));for(const oe of z){const Ce=`prayerScanner${oe.key}`,Me=F(Ae[Ce]).filter(He=>!Re.has(He));await ke(Ce,Me.join(","))}}const lt=new Set(at.map(Qe=>Qe.code));if(lt.size){const Qe=F(Ae.prayerScannerTeachers).filter(oe=>!lt.has(oe));await ke("prayerScannerTeachers",Qe.join(","))}}k.clear(),S(`ถอนสิทธิ์สแกนละหมาดสำเร็จ ${we.length} คน`,"success"),await X()}catch(Te){S("ถอนสิทธิ์บางรายการไม่สำเร็จ: "+pe(Te),"error"),X()}})}catch(xe){H.innerHTML=`<div class="p-8 text-center text-red-400 text-sm">โหลดรายการล้มเหลว: ${xe.message}</div>`}};document.getElementById("btn-search-scanner-students").addEventListener("click",async()=>{var se;const H=document.getElementById("pr-scanner-search-input").value.trim();if(!H){S("กรุณากรอกรหัสนักเรียนหรือรหัสครู","warning");return}const K=H.split(/[\s,]+/).map(re=>re.trim()).filter(Boolean);if(K.length)try{const[re,xe]=await Promise.all([be.from("students").select("id, student_code, full_name, main_room, gender, image_url").in("student_code",K),r?Promise.resolve({data:[],error:null}):be.from("teachers").select("id, teacher_code, full_name, dept, image_url").in("teacher_code",K)]);if(re.error)throw re.error;if(xe.error)throw xe.error;const me=re.data??[],$e=xe.data??[],fe=[...me.filter(te=>!r||l.has(Number(te.id))).map(te=>({...te,code:te.student_code,type:"student",display_info:`รหัส ${te.student_code} · ห้อง ${te.main_room||"—"} · ${te.gender||"ไม่ระบุเพศ"}`})),...r?[]:$e.map(te=>({...te,code:te.teacher_code,type:"teacher",display_info:`รหัสครู ${te.teacher_code} · กลุ่มสาระ ${te.dept||"—"}`}))];if(!fe.length){_.length||(se=document.getElementById("scanner-preview-container"))==null||se.classList.add("hidden"),S("ไม่พบรหัสนักเรียนหรือรหัสครูที่ระบุ","warning");return}const Ee=new Set(_.map(te=>`${te.type}:${te.code}`));_.push(...fe.filter(te=>!Ee.has(`${te.type}:${te.code}`))),j()}catch(re){S("ค้นหาล้มเหลว: "+re.message,"error")}}),document.getElementById("btn-confirm-scanner-grant").addEventListener("click",async()=>{if(!_.length)return;const H=document.getElementById("btn-confirm-scanner-grant");H.disabled=!0,H.textContent="⏳ กำลังบันทึก...";try{const K=_.filter(re=>re.type==="student").map(re=>re.id),se=_.filter(re=>re.type==="teacher").map(re=>re.code);if(r&&K.length>0){const{error:re}=await be.rpc("set_council_prayer_scanners",{p_student_ids:K,p_enabled:!0});if(re)throw re}else if(K.length>0){const{error:re}=await be.from("students").update({can_scan_prayer:!0}).in("id",K);if(re)throw re}if(!r&&se.length>0){const re=await je().catch(()=>({}));let xe=F(re.prayerScannerTeachers);se.forEach(me=>{xe.includes(me)||xe.push(me)}),await ke("prayerScannerTeachers",xe.join(","))}S(`มอบสิทธิ์สำเร็จ ${_.length} คน`,"success"),document.getElementById("pr-scanner-search-input").value="",document.getElementById("scanner-preview-container").classList.add("hidden"),_=[],X()}catch(K){S("บันทึกไม่สำเร็จ: "+K.message,"error")}finally{H.disabled=!1,H.textContent="✓ ยืนยันและมอบสิทธิ์สแกนเนอร์"}}),X()},D=M=>{var _;M!=="asr-prayer"&&((_=window._activeAsrPrayerCleanup)==null||_.call(window)),n&&(clearInterval(n),n=null),p.querySelectorAll("[data-tab]").forEach(k=>{k.className=k.dataset.tab===M?"px-4 py-1.5 rounded-lg text-sm font-medium transition bg-white shadow text-indigo-700":"px-4 py-1.5 rounded-lg text-sm font-medium transition text-gray-500 hover:text-gray-700"}),M==="scores"?C():M==="history"?c():M==="equipment"?(document.getElementById("pr-tab-actions").innerHTML="",he(async()=>{const{renderPrayerEquipmentAdmin:k}=await import("./prayer-equipment.js_v_10.22-D667vvkl.js");return{renderPrayerEquipmentAdmin:k}},__vite__mapDeps([38,1,5,16])).then(({renderPrayerEquipmentAdmin:k})=>k(document.getElementById("pr-tab-content"))).catch(k=>{document.getElementById("pr-tab-content").innerHTML=`<div class="rounded-xl bg-red-50 p-4 text-sm text-red-700">เปิดหน้าติดตามอุปกรณ์ไม่สำเร็จ: ${pe(k)}</div>`})):M==="scanners"?P():M==="asr-prayer"?(document.getElementById("pr-tab-actions").innerHTML="",he(async()=>{const{renderAsrPrayerView:k}=await import("./asr-prayer.js_v_10.22-zKnefDfL.js");return{renderAsrPrayerView:k}},__vite__mapDeps([39,1,5,40,25,0,2,3])).then(({renderAsrPrayerView:k})=>k(document.getElementById("pr-tab-content"),i)).catch(k=>{document.getElementById("pr-tab-content").innerHTML=`<div class="rounded-xl bg-red-50 p-4 text-sm text-red-700">เปิดระบบอัซรีไม่สำเร็จ: ${pe(k)}</div>`})):M==="face-enrollment"?(document.getElementById("pr-tab-actions").innerHTML="",he(async()=>{const{renderPrayerFaceEnrollment:k}=await import("./prayer-face-enrollment.js_v_10.22-C0CLb8K1.js");return{renderPrayerFaceEnrollment:k}},__vite__mapDeps([41,5,1])).then(({renderPrayerFaceEnrollment:k})=>k(document.getElementById("pr-tab-content"))).catch(k=>{document.getElementById("pr-tab-content").innerHTML=`<div class="rounded-xl bg-red-50 p-4 text-sm text-red-700">เปิดหน้าลงทะเบียนใบหน้าไม่สำเร็จ: ${pe(k)}</div>`})):O()};document.getElementById("pr-tab-scores").addEventListener("click",()=>D("scores")),(E=document.getElementById("pr-tab-history"))==null||E.addEventListener("click",()=>D("history")),(w=document.getElementById("pr-tab-equipment"))==null||w.addEventListener("click",()=>D("equipment")),document.getElementById("pr-tab-scanners").addEventListener("click",()=>D("scanners")),document.getElementById("pr-tab-config").addEventListener("click",()=>D("config")),($=document.getElementById("pr-tab-asr"))==null||$.addEventListener("click",()=>D("asr-prayer")),(L=document.getElementById("pr-tab-face-enrollment"))==null||L.addEventListener("click",()=>D("face-enrollment")),x&&((N=document.getElementById("pr-tab-scanner-cam"))==null||N.addEventListener("click",async()=>{const{renderStudentPrayerScanner:M}=await he(async()=>{const{renderStudentPrayerScanner:_}=await import("./student-views-DzziZEup.js");return{renderStudentPrayerScanner:_}},__vite__mapDeps([42,5,0,1,2,3,10,7,8,9,6,43,11,44,45,28,21,16,18,36,20,46,40,47,25]));M(i)}));const I=r?"scanners":t;D(["scores","history","equipment","scanners","config","scanner-cam","asr-prayer","face-enrollment"].includes(I)?I:"scores")}function is(e,s,t,r){var p;(p=document.getElementById("rsa-modal"))==null||p.remove();const l=!!e,o=document.createElement("div");o.id="rsa-modal",o.className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/40",o.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-7">
      <h3 class="text-lg font-bold text-gray-800 mb-5">${l?"แก้ไขหัวข้อ":"เพิ่มหัวข้อ"}</h3>
      <form id="rsa-form" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อหัวข้อ <span class="text-red-400">*</span></label>
          <input id="rsa-name" type="text" value="${(e==null?void 0:e.name)??""}" placeholder="เช่น การอ่านออกเสียง"
            class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm" required />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">คะแนนเต็ม</label>
            <input id="rsa-max" type="number" min="1" max="100" value="${(e==null?void 0:e.max_score)??20}"
              class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">ลำดับ</label>
            <input id="rsa-order" type="number" min="0" value="${(e==null?void 0:e.sort_order)??0}"
              class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">คอลัมน์ Google Sheet</label>
          <input id="rsa-sheetcol" type="text" value="${(e==null?void 0:e.sheet_col)??""}" placeholder="เช่น EH"
            class="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-mono uppercase" />
        </div>
        <div class="flex gap-3 pt-2">
          <button type="button" id="rsa-cancel"
            class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button type="submit" id="rsa-save"
            class="btn-primary flex-1 py-2.5 rounded-xl text-white text-sm font-semibold">${l?"บันทึก":"เพิ่ม"}</button>
        </div>
      </form>
    </div>`,document.body.appendChild(o),o.querySelector("#rsa-cancel").addEventListener("click",()=>o.remove()),o.addEventListener("click",n=>{n.target===o&&o.remove()}),o.querySelector("#rsa-form").addEventListener("submit",async n=>{n.preventDefault();const i=o.querySelector("#rsa-save");i.disabled=!0,i.textContent="กำลังบันทึก...";try{const d={name:o.querySelector("#rsa-name").value.trim(),max_score:parseInt(o.querySelector("#rsa-max").value)||20,sort_order:parseInt(o.querySelector("#rsa-order").value)||0,sheet_col:o.querySelector("#rsa-sheetcol").value.trim().toUpperCase()||null,academic_year:s,semester:t};l?await co(e.id,d):await uo(d),S("บันทึกสำเร็จ","success"),o.remove(),r()}catch(d){S("บันทึกไม่สำเร็จ: "+pe(d),"error"),i.disabled=!1,i.textContent=l?"บันทึก":"เพิ่ม"}})}async function un(){var p,n,i,d;Se("admin-profile"),document.getElementById("page-title").textContent="โปรไฟล์ของฉัน";let e=null,s="",t=null;try{const{data:a}=await be.auth.getSession();if(e=((n=(p=a==null?void 0:a.session)==null?void 0:p.user)==null?void 0:n.id)??null,s=((d=(i=a==null?void 0:a.session)==null?void 0:i.user)==null?void 0:d.email)??"",e){const{data:u}=await be.from("teachers").select("id, full_name, image_url, username, login_email").eq("profile_id",e).maybeSingle();t=u??null}}catch{}const r="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white";_e(`<div class="max-w-lg mx-auto animate-fade">

    <!-- Avatar -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4 flex flex-col items-center">
      <div id="adm-avatar"
        class="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500
               text-white text-3xl font-bold flex items-center justify-center overflow-hidden border-4 border-white shadow-md mb-3">
        ${t!=null&&t.image_url?`<img src="${t.image_url}" class="w-full h-full object-cover"/>`:((t==null?void 0:t.full_name)??"A").charAt(0).toUpperCase()}
      </div>
      <p class="text-sm font-semibold text-gray-700">${(t==null?void 0:t.full_name)??"ผู้ดูแลระบบ"}</p>
      <p class="text-xs text-indigo-500 mt-0.5">ผู้ดูแลระบบ</p>
    </div>

    <!-- แก้ไขชื่อ -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
      <h3 class="font-semibold text-gray-700 mb-3 text-sm">📝 ชื่อ-นามสกุล</h3>
      <input id="adm-name" type="text" value="${(t==null?void 0:t.full_name)??""}"
        placeholder="ชื่อ-นามสกุล" class="${r} mb-3" />
      <button id="btn-save-name"
        class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition">
        บันทึกชื่อ
      </button>
      <div id="name-msg" class="hidden text-xs text-center mt-2 py-2 rounded-lg"></div>
    </div>

    <!-- ตั้ง Username -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
      <h3 class="font-semibold text-gray-700 mb-1 text-sm">🔑 ยูเซอร์เนม (สำหรับ login)</h3>
      ${t!=null&&t.username?`<p class="text-xs text-gray-400 mb-3">ปัจจุบัน: <span class="font-medium text-gray-700 font-mono">${t.username}</span></p>`:'<p class="text-xs text-amber-500 mb-3">⚠️ ยังไม่ได้ตั้งยูเซอร์เนม — ตั้งเพื่อ login โดยไม่ต้องใช้อีเมล</p>'}
      <input id="adm-username" type="text" value="${(t==null?void 0:t.username)??""}"
        placeholder="เช่น admin.school (a-z, 0-9, ., -, _ เท่านั้น)"
        autocomplete="username"
        class="${r} mb-1 font-mono lowercase" maxlength="32" />
      <p class="text-[11px] text-gray-400 mb-3">3–32 ตัว ใช้ได้เฉพาะ a-z, 0-9, จุด, ขีดกลาง, ขีดล่าง</p>
      <button id="btn-save-username"
        class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition">
        บันทึก Username
      </button>
      <div id="username-msg" class="hidden text-xs text-center mt-2 py-2 rounded-lg"></div>
    </div>

    <!-- แก้ไขอีเมล -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
      <h3 class="font-semibold text-gray-700 mb-1 text-sm">📧 อีเมล</h3>
      <p class="text-xs text-gray-400 mb-3">ปัจจุบัน: <span class="font-medium text-gray-600">${s}</span></p>
      <input id="adm-email" type="email" placeholder="อีเมลใหม่"
        class="${r} mb-3" />
      <button id="btn-save-email"
        class="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition">
        เปลี่ยนอีเมล
      </button>
      <div id="email-msg" class="hidden text-xs text-center mt-2 py-2 rounded-lg"></div>
      <p class="text-[11px] text-gray-400 mt-2 text-center">ระบบจะส่งลิงก์ยืนยันไปยังอีเมลใหม่ก่อนอัปเดต</p>
    </div>

    <!-- เปลี่ยนรหัสผ่าน -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 class="font-semibold text-gray-700 mb-3 text-sm">🔒 เปลี่ยนรหัสผ่าน</h3>
      <input id="adm-pw" type="password" placeholder="รหัสผ่านใหม่ (อย่างน้อย 6 ตัว)"
        class="${r} mb-2" />
      <input id="adm-pw2" type="password" placeholder="ยืนยันรหัสผ่านใหม่"
        class="${r} mb-3" />
      <button id="btn-save-pw"
        class="w-full py-2.5 rounded-xl bg-gray-700 text-white text-sm font-semibold hover:bg-gray-800 transition">
        เปลี่ยนรหัสผ่าน
      </button>
      <div id="pw-msg" class="hidden text-xs text-center mt-2 py-2 rounded-lg"></div>
    </div>
  </div>`);const l=(a,u,f)=>{const x=document.getElementById(a);x.className=`text-xs text-center mt-2 py-2 rounded-lg ${f?"bg-emerald-50 text-emerald-700":"bg-red-50 text-red-600"}`,x.textContent=u,x.classList.remove("hidden"),setTimeout(()=>x.classList.add("hidden"),3500)},o=async a=>{const{data:u,error:f}=await be.rpc("upsert_admin_teacher_profile",{p_profile_id:e,p_full_name:a.full_name??null,p_username:a.username??null,p_login_email:a.login_email??null});if(f)throw f;return u};document.getElementById("btn-save-name").addEventListener("click",async()=>{const a=document.getElementById("btn-save-name"),u=document.getElementById("adm-name").value.trim();if(!u){l("name-msg","กรุณากรอกชื่อ-นามสกุล",!1);return}a.disabled=!0,a.textContent="กำลังบันทึก...";try{await o({full_name:u,login_email:s}),l("name-msg","บันทึกชื่อสำเร็จ ✅",!0);const f=document.getElementById("user-name");f&&(f.textContent=u)}catch(f){l("name-msg","บันทึกไม่สำเร็จ: "+pe(f),!1)}finally{a.disabled=!1,a.textContent="บันทึกชื่อ"}}),document.getElementById("btn-save-username").addEventListener("click",async()=>{var x,y;const a=document.getElementById("btn-save-username"),u=document.getElementById("adm-username").value.trim().toLowerCase(),f=/^[a-z0-9._-]{3,32}$/.test(u);if(!u){l("username-msg","กรุณากรอก username",!1);return}if(!f){l("username-msg","username ต้องมี 3–32 ตัว ใช้ได้เฉพาะ a-z 0-9 . - _",!1);return}a.disabled=!0,a.textContent="กำลังบันทึก...";try{await o({username:u,login_email:s}),l("username-msg",`บันทึก username "${u}" สำเร็จ ✅ ใช้ login ได้เลย`,!0),document.getElementById("adm-username").value=u}catch(b){const C=(x=b.message)!=null&&x.includes("unique")||(y=b.message)!=null&&y.includes("duplicate")?`username "${u}" ถูกใช้แล้ว — ลองชื่ออื่น`:"บันทึกไม่สำเร็จ: "+pe(b);l("username-msg",C,!1)}finally{a.disabled=!1,a.textContent="บันทึก Username"}}),document.getElementById("adm-username").addEventListener("input",a=>{const u=a.target.selectionStart;a.target.value=a.target.value.toLowerCase().replace(/[^a-z0-9._-]/g,""),a.target.setSelectionRange(u,u)}),document.getElementById("btn-save-email").addEventListener("click",async()=>{const a=document.getElementById("btn-save-email"),u=document.getElementById("adm-email").value.trim();if(!u||!u.includes("@")){l("email-msg","กรุณากรอกอีเมลให้ถูกต้อง",!1);return}a.disabled=!0,a.textContent="กำลังส่งลิงก์...";try{const{error:f}=await be.auth.updateUser({email:u});if(f)throw f;l("email-msg","ส่งลิงก์ยืนยันไปที่ "+u+" แล้ว ✅",!0),document.getElementById("adm-email").value=""}catch(f){l("email-msg","ไม่สำเร็จ: "+pe(f),!1)}finally{a.disabled=!1,a.textContent="เปลี่ยนอีเมล"}}),document.getElementById("btn-save-pw").addEventListener("click",async()=>{const a=document.getElementById("btn-save-pw"),u=document.getElementById("adm-pw").value,f=document.getElementById("adm-pw2").value;if(!u||u.length<6){l("pw-msg","รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร",!1);return}if(u!==f){l("pw-msg","รหัสผ่านทั้งสองช่องไม่ตรงกัน",!1);return}a.disabled=!0,a.textContent="กำลังเปลี่ยน...";try{const{error:x}=await be.auth.updateUser({password:u});if(x)throw x;l("pw-msg","เปลี่ยนรหัสผ่านสำเร็จ ✅",!0),document.getElementById("adm-pw").value="",document.getElementById("adm-pw2").value=""}catch(x){l("pw-msg","ไม่สำเร็จ: "+pe(x),!1)}finally{a.disabled=!1,a.textContent="เปลี่ยนรหัสผ่าน"}})}async function pn(){var p;const e=n=>{document.getElementById("main-content").innerHTML=n};(n=>{document.querySelectorAll("[data-nav]").forEach(i=>{const d=i.dataset.nav===n;i.classList.toggle("bg-indigo-800",d),i.classList.toggle("text-white",d),i.classList.toggle("text-indigo-200",!d)})})("usage-stats"),document.getElementById("page-title").textContent="สถิติการใช้งาน";const r=new Date().toLocaleDateString("th-TH",{month:"long",year:"numeric"}),l=(n,i,d,a)=>`
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-center">
      <p class="text-xs text-gray-400 mb-2">${n} ${i}</p>
      <p id="${d}-today" class="text-3xl font-extrabold ${a}">—</p>
      <p class="text-[10px] text-gray-400 mt-0.5">วันนี้</p>
      <div class="mt-3 pt-3 border-t border-gray-50 flex justify-between text-xs">
        <span class="text-gray-400">เดือนนี้</span>
        <span id="${d}-month" class="font-bold text-gray-600">—</span>
      </div>
      <div class="flex justify-between text-xs mt-1">
        <span class="text-gray-400">ทั้งหมดในระบบ</span>
        <span id="${d}-total" class="font-bold text-gray-600">—</span>
      </div>
    </div>`;e(`<div class="max-w-xl mx-auto animate-fade">
    <div class="mb-5 flex items-center justify-between">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">${r}</p>
      </div>
      <button id="stat-refresh" class="text-sm text-indigo-600 hover:text-indigo-800 font-medium">🔄 รีเฟรช</button>
    </div>
    <div class="grid grid-cols-2 gap-4 mb-4">
      ${l("👨‍🏫","ครู","stat-teacher","text-indigo-600")}
      ${l("🎒","นักเรียน","stat-student","text-emerald-600")}
    </div>
    <p class="text-center text-[11px] text-gray-400">อัปเดตล่าสุด: <span id="stat-updated">—</span></p>
  </div>`);const o=async()=>{try{const n=await Pr();document.getElementById("stat-teacher-today").textContent=n.teacherToday,document.getElementById("stat-teacher-month").textContent=n.teacherMonth,document.getElementById("stat-teacher-total").textContent=n.teacherTotal,document.getElementById("stat-student-today").textContent=n.studentToday,document.getElementById("stat-student-month").textContent=n.studentMonth,document.getElementById("stat-student-total").textContent=n.studentTotal,document.getElementById("stat-updated").textContent=new Date().toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"})}catch{S("โหลดสถิติไม่สำเร็จ","error")}};await o(),(p=document.getElementById("stat-refresh"))==null||p.addEventListener("click",o)}async function mn(){var p;const e=n=>{document.getElementById("main-content").innerHTML=n};(n=>document.querySelectorAll("[data-nav]").forEach(i=>{i.classList.toggle("bg-indigo-800",i.dataset.nav===n),i.classList.toggle("text-white",i.dataset.nav===n),i.classList.toggle("text-indigo-200",i.dataset.nav!==n)}))("classrooms-admin"),document.getElementById("page-title").textContent="ห้องเรียน/แผนผัง";const t=["อาคาร 1","อาคาร 2","อาคาร 3","อาคาร 4","อาคาร 5","อาคาร 6"],r=async()=>{const n=await Ha(),i=t.map(a=>({building:a,rooms:n.filter(u=>u.building===a)}));[...new Set(n.map(a=>a.building).filter(a=>!t.includes(a)))].forEach(a=>i.push({building:a,rooms:n.filter(u=>u.building===a)})),document.getElementById("crm-content").innerHTML=i.filter(a=>a.rooms.length>0).map(a=>`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-4">
        <div class="flex items-center justify-between px-5 py-3 border-b border-gray-50 bg-gray-50/50">
          <h3 class="font-bold text-gray-700">🏫 ${a.building}
            <span class="text-xs font-normal text-gray-400 ml-1">${a.rooms.length} ห้อง</span>
          </h3>
          <button class="crm-add-btn text-xs text-indigo-600 hover:text-indigo-800 font-medium"
            data-building="${a.building}">＋ เพิ่มห้อง</button>
        </div>
        <div class="divide-y divide-gray-50">
          ${a.rooms.map(u=>`
          <div class="flex items-center gap-3 px-5 py-2.5 hover:bg-gray-50 transition" data-id="${u.id}">
            <span class="w-20 font-mono text-sm font-semibold text-indigo-700 flex-shrink-0">${u.room_number}</span>
            <span class="flex-1 text-sm text-gray-700">${u.name??"—"}</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full ${u.is_teaching_room?"bg-emerald-50 text-emerald-700":"bg-gray-100 text-gray-500"}">
              ${u.is_teaching_room?"ห้องเรียน":"ห้องพิเศษ"}
            </span>
            <button class="crm-edit-btn text-xs text-indigo-400 hover:text-indigo-700 px-2" data-id="${u.id}">แก้ไข</button>
            <button class="crm-del-btn text-xs text-red-400 hover:text-red-600 px-1" data-id="${u.id}">ลบ</button>
          </div>`).join("")}
        </div>
      </div>`).join(""),document.querySelectorAll(".crm-add-btn").forEach(a=>{a.addEventListener("click",()=>o(null,a.dataset.building,n))}),document.querySelectorAll(".crm-edit-btn").forEach(a=>{const u=n.find(f=>f.id===parseInt(a.dataset.id));u&&a.addEventListener("click",()=>o(u,u.building,n))}),document.querySelectorAll(".crm-del-btn").forEach(a=>{a.addEventListener("click",()=>{const u=n.find(f=>f.id===parseInt(a.dataset.id));l(u)})})},l=n=>{var d;(d=document.getElementById("crm-confirm"))==null||d.remove();const i=document.createElement("div");i.id="crm-confirm",i.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-6",i.innerHTML=`<div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
      <div class="text-3xl mb-3">🗑️</div>
      <h4 class="font-bold text-gray-800 mb-2">ลบห้อง ${n==null?void 0:n.room_number}?</h4>
      <p class="text-xs text-gray-400 mb-5">${n==null?void 0:n.building}${n!=null&&n.name?" · "+n.name:""}</p>
      <div class="flex gap-3">
        <button id="crm-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        <button id="crm-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-red-500 text-white text-sm font-bold hover:bg-red-600">ลบ</button>
      </div>
    </div>`,document.body.appendChild(i),i.querySelector("#crm-conf-no").addEventListener("click",()=>i.remove()),i.querySelector("#crm-conf-yes").addEventListener("click",async()=>{i.remove();try{await Ur(n.id),S("ลบห้องแล้ว ✅","success"),r()}catch(a){S("ลบไม่สำเร็จ: "+pe(a),"error")}})},o=(n,i,d)=>{var f;(f=document.getElementById("crm-modal"))==null||f.remove();const a=[...new Set(["อาคาร 1","อาคาร 2","อาคาร 3","อาคาร 4","อาคาร 5","อาคาร 6",...d.map(x=>x.building)])],u=document.createElement("div");u.id="crm-modal",u.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4",u.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
      <h3 class="font-bold text-gray-800 mb-4">${n?"แก้ไขห้อง":"เพิ่มห้องใหม่"}</h3>
      <div class="space-y-3">
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">อาคาร <span class="text-red-400">*</span></label>
          <select id="crm-building" class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white">
            ${a.map(x=>`<option value="${x}" ${x===((n==null?void 0:n.building)??i)?"selected":""}>${x}</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">หมายเลขห้อง <span class="text-red-400">*</span></label>
          <input id="crm-number" type="text" value="${(n==null?void 0:n.room_number)??""}" placeholder="เช่น 531, 212-213"
            class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm font-mono" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">ชื่อห้อง (ถ้ามี)</label>
          <input id="crm-name" type="text" value="${(n==null?void 0:n.name)??""}" placeholder="เช่น ห้องสมุด, ห้องพักครู"
            class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm" />
        </div>
        <div class="flex items-center gap-3">
          <input type="checkbox" id="crm-teaching" class="w-4 h-4 accent-emerald-600 rounded"
            ${(n==null?void 0:n.is_teaching_room)??!0?"checked":""} />
          <label for="crm-teaching" class="text-sm text-gray-700">เป็นห้องเรียน (ครูสามารถเลือกได้)</label>
        </div>
        <div class="flex gap-3 pt-2">
          <button id="crm-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="crm-save" class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">บันทึก</button>
        </div>
      </div>
    </div>`,document.body.appendChild(u),u.querySelector("#crm-cancel").addEventListener("click",()=>u.remove()),u.querySelector("#crm-save").addEventListener("click",async()=>{const x=u.querySelector("#crm-save"),y=u.querySelector("#crm-building").value,b=u.querySelector("#crm-number").value.trim(),C=u.querySelector("#crm-name").value.trim()||null,c=u.querySelector("#crm-teaching").checked;if(!y||!b){S("กรุณากรอกอาคารและหมายเลขห้อง","warning");return}x.disabled=!0,x.textContent="⏳";try{n?await Sr(n.id,{building:y,room_number:b,name:C,is_teaching_room:c}):await Lr({building:y,room_number:b,name:C,is_teaching_room:c}),S(n?"แก้ไขแล้ว ✅":"เพิ่มห้องแล้ว ✅","success"),u.remove(),r()}catch(v){S("บันทึกไม่สำเร็จ: "+pe(v),"error"),x.disabled=!1,x.textContent="บันทึก"}})};e(`<div class="max-w-3xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">จัดการหมายเลขห้องสำหรับครูเลือกระบุ</p>
      </div>
      <button id="crm-add-new" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition">
        ＋ เพิ่มห้องใหม่
      </button>
    </div>
    <div id="crm-content">
      <div class="flex justify-center py-8 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`),await r(),(p=document.getElementById("crm-add-new"))==null||p.addEventListener("click",async()=>{const n=await Ha().catch(()=>[]);o(null,"อาคาร 1",n)})}const Nd=(e,s=[])=>[1,2,3,4,5,6,7,8,9].map(t=>{const r=s.includes(t);return`<button type="button" data-period="${t}"
      class="${e}-session-pill w-9 h-9 rounded-full text-xs font-bold border transition
      ${r?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-400"}">${t}</button>`}).join(""),Da=(e,s,t="",r=[])=>`
  <div class="${e}-session border border-violet-200 rounded-xl p-3 bg-white">
    <div class="flex items-center justify-between mb-2">
      <span class="${e}-session-label text-xs font-semibold text-violet-700">วันที่ ${s+1}</span>
      <button type="button" class="${e}-session-remove ${s===0?"hidden":""} text-xs text-red-400 hover:text-red-600 font-medium transition px-1.5 py-0.5 rounded hover:bg-red-50">✕ ลบ</button>
    </div>
    <input type="date" class="${e}-session-date w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 mb-2" value="${t}"/>
    <div class="flex flex-wrap gap-1.5 ${e}-session-pills">${Nd(e,r)}</div>
  </div>`;function gn(e,s){const t=e.querySelector(`#${s}-sessions-list`),r=()=>{t.querySelectorAll(`.${s}-session-pill`).forEach(o=>{o.onclick=null,o.addEventListener("click",()=>{const p=o.classList.contains("bg-violet-600");o.className=`${s}-session-pill w-9 h-9 rounded-full text-xs font-bold border transition ${p?"bg-white text-gray-600 border-gray-200 hover:border-violet-400":"bg-violet-600 text-white border-violet-600"}`})}),t.querySelectorAll(`.${s}-session-remove`).forEach(o=>{o.onclick=null,o.addEventListener("click",()=>{o.closest(`.${s}-session`).remove(),l()})})},l=()=>{const o=[...t.querySelectorAll(`.${s}-session`)];o.forEach((p,n)=>{p.querySelector(`.${s}-session-label`).textContent=`วันที่ ${n+1}`,p.querySelector(`.${s}-session-remove`).classList.toggle("hidden",o.length<=1)}),r()};e.querySelector(`#${s}-add-session`).addEventListener("click",()=>{const o=t.querySelectorAll(`.${s}-session`).length,p=document.createElement("div");p.innerHTML=Da(s,o),t.appendChild(p.firstElementChild),l()}),r()}function xn(e,s){return[...e.querySelectorAll(`.${s}-session`)].map(t=>({date:t.querySelector(`.${s}-session-date`).value,periods:[...t.querySelectorAll(`.${s}-session-pill.bg-violet-600`)].map(r=>parseInt(r.dataset.period))}))}const Dd={teacher:'<span class="px-2 py-0.5 bg-sky-100 text-sky-700 rounded-full text-[11px] font-bold">👩‍🏫 ครูเท่านั้น</span>',student:'<span class="px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full text-[11px] font-bold">🎒 นักเรียนเท่านั้น</span>',futsal_player:'<span class="px-2 py-0.5 bg-pink-100 text-pink-700 rounded-full text-[11px] font-bold">⚽ นักกีฬาฟุตซอลเท่านั้น</span>'},bn=e=>Dd[e]??"",yn=e=>{var t,r;const s=(((t=e.target_teacher_ids)==null?void 0:t.length)??0)+(((r=e.target_student_ids)==null?void 0:r.length)??0);return s?`<span class="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-[11px] font-bold">🎯 เจาะจง ${s} คน</span>`:""};async function fn(e,s,t="all"){try{const r=t==="teacher"?["all_teachers"]:t==="student"?["all_students"]:t==="futsal_player"?[]:["all_teachers","all_students"];await Promise.all(r.map(l=>be.functions.invoke("send-push",{body:{title:`📢 ${e}`,body:(s??"").slice(0,150),url:l==="all_students"?"student.html":"teacher.html",target:l}})))}catch{}}let ga=null;function hn(){return ga||(ga=Promise.all([ze(),$t()]).then(([e,s])=>({teachers:e,students:s})).catch(()=>({teachers:[],students:[]}))),ga}async function vn(){var p;Se("announcements"),document.getElementById("page-title").textContent="ประกาศ";const e=n=>String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),s=n=>new Date(n).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"});_e(`<div class="animate-fade">
    <div class="flex items-center justify-between mb-6">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">ประกาศที่แสดงให้ครูทุกคนเห็นหลังล็อกอิน</p>
      </div>
      <button id="ann-create-btn"
        class="px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition shadow-sm flex items-center gap-2">
        <span class="text-base">＋</span> สร้างประกาศ
      </button>
    </div>
    <div id="ann-list" class="space-y-3">
      <div class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`);const t=async()=>{const n=document.getElementById("ann-list");if(!n)return;let i;try{i=await ys()}catch{n.innerHTML='<p class="text-red-400 text-sm p-4">โหลดไม่สำเร็จ</p>';return}if(!i.length){n.innerHTML=`<div class="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center text-gray-400">
        <div class="text-5xl mb-4">📢</div>
        <p class="font-semibold text-gray-500">ยังไม่มีประกาศ</p>
        <p class="text-xs mt-1">กดปุ่ม "สร้างประกาศ" ด้านบนเพื่อเริ่มต้น</p>
      </div>`;return}const d={};try{(await $r(i.map(u=>u.id))).forEach(u=>{d[u.announcement_id]=(d[u.announcement_id]??0)+1})}catch{}n.innerHTML=i.map(a=>{var u,f;return`
      <div class="group bg-white rounded-2xl border shadow-sm hover:shadow-md transition-shadow overflow-hidden
        ${a.is_active?"border-gray-100":"border-dashed border-gray-200 opacity-70"}" data-id="${a.id}">
        ${a.priority>0?'<div class="h-1 bg-gradient-to-r from-amber-400 to-orange-400"></div>':a.ann_type==="training"?'<div class="h-1 bg-gradient-to-r from-violet-400 to-purple-400"></div>':a.is_active?'<div class="h-1 bg-gradient-to-r from-emerald-400 to-teal-400"></div>':'<div class="h-1 bg-gray-200"></div>'}
        <div class="p-5 flex gap-4 items-start">
          <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xl
            ${a.ann_type==="training"?"bg-violet-50":a.is_active?"bg-indigo-50":"bg-gray-100"}">
            ${a.priority>0?"📌":a.ann_type==="training"?"🎓":a.is_active?"📢":"📄"}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1 flex-wrap">
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide
                ${a.is_active?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500"}">
                ${a.is_active?"● แสดงอยู่":"○ ปิดอยู่"}
              </span>
              ${a.ann_type==="training"?'<span class="px-2 py-0.5 bg-violet-100 text-violet-700 rounded-full text-[11px] font-bold">🎓 อบรม/กิจกรรม</span>':""}
              ${a.priority>0?'<span class="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-[11px] font-bold">⭐ ปักหมุด</span>':""}
              ${bn(a.audience)}
              ${yn(a)}
              ${a.video_url?'<span class="px-2 py-0.5 bg-rose-100 text-rose-600 rounded-full text-[11px] font-bold">🎥 มีวิดีโอ</span>':""}
            </div>
            <h3 class="font-bold text-gray-800 text-[15px] leading-snug">${e(a.title)}</h3>
            ${a.ann_type==="training"&&a.event_date?`
              <div class="mt-2 flex flex-wrap gap-2 text-xs">
                <span class="px-2 py-1 bg-violet-50 text-violet-700 rounded-lg">📅 ${s(a.event_date)}</span>
                ${a.event_location?`<span class="px-2 py-1 bg-violet-50 text-violet-700 rounded-lg">📍 ${e(a.event_location)}</span>`:""}
                ${(u=a.event_periods)!=null&&u.length?`<span class="px-2 py-1 bg-violet-50 text-violet-700 rounded-lg">🕐 คาบ ${a.event_periods.sort((x,y)=>x-y).join(", ")}</span>`:""}
              </div>`:a.body?`<p class="text-sm text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">${e(a.body)}</p>`:""}
            <p class="text-[11px] text-gray-400 mt-2">
              ${s(a.created_at)}
              ${(f=a.teachers)!=null&&f.full_name?` · 📝 ${e(a.teachers.full_name)}`:" · ⚙️ แอดมิน"}
            </p>
            <p class="text-[11px] text-gray-400 mt-1 flex items-center gap-3">
              <span>❤️ ${a.like_count??0} ถูกใจ</span>
              <button class="ann-comments-view-btn text-gray-400 hover:text-indigo-600 hover:underline transition" data-id="${a.id}" data-title="${e(a.title)}">💬 ${d[a.id]??0} ความคิดเห็น</button>
              <span>👁️ ${a.view_count??0} เข้าดู</span>
            </p>
          </div>
          <div class="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            ${a.ann_type==="training"?`<button class="ann-rsvp-list-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-violet-200 text-violet-600 hover:bg-violet-50 transition" data-id="${a.id}" data-title="${e(a.title)}">👥 รายชื่อ</button>`:""}
            <button class="ann-toggle-btn px-3 py-1.5 rounded-lg text-xs font-semibold border transition
              ${a.is_active?"border-gray-200 text-gray-500 hover:bg-gray-50":"border-emerald-200 text-emerald-600 hover:bg-emerald-50"}"
              data-id="${a.id}" data-active="${a.is_active}">
              ${a.is_active?"⏸ ปิด":"▶ เปิด"}
            </button>
            <button class="ann-edit-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition"
              data-id="${a.id}">✏️ แก้ไข</button>
            <button class="ann-del-btn p-1.5 rounded-lg border border-red-100 text-red-400 hover:bg-red-50 hover:text-red-600 transition"
              data-id="${a.id}" data-title="${e(a.title)}" title="ลบ">🗑</button>
          </div>
        </div>
      </div>`}).join(""),n.querySelectorAll(".ann-toggle-btn").forEach(a=>{a.addEventListener("click",async()=>{const u=Number(a.dataset.id),f=a.dataset.active==="true";a.disabled=!0,a.textContent="...";try{await sa(u,{isActive:!f}),await t()}catch{S("บันทึกไม่สำเร็จ","error"),a.disabled=!1}})}),n.querySelectorAll(".ann-edit-btn").forEach(a=>{a.addEventListener("click",()=>{const u=i.find(f=>f.id===Number(a.dataset.id));u&&o(u,t)})}),n.querySelectorAll(".ann-del-btn").forEach(a=>{a.addEventListener("click",async()=>{if(confirm(`ลบประกาศ "${a.dataset.title}" ?`)){a.disabled=!0;try{await kr(Number(a.dataset.id)),await t()}catch{S("ลบไม่สำเร็จ","error"),a.disabled=!1}}})}),n.querySelectorAll(".ann-rsvp-list-btn").forEach(a=>{a.addEventListener("click",async()=>l(Number(a.dataset.id),a.dataset.title))}),n.querySelectorAll(".ann-comments-view-btn").forEach(a=>{a.addEventListener("click",async()=>r(Number(a.dataset.id),a.dataset.title,t))})},r=async(n,i,d)=>{const a=await zr(n).catch(()=>[]),u=x=>new Date(x).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}),f=document.createElement("div");f.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",f.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden">
        <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <div>
            <p class="font-bold text-gray-800 text-sm">💬 ความคิดเห็น</p>
            <p class="text-xs text-gray-400 mt-0.5 truncate max-w-[260px]">${e(i)}</p>
          </div>
          <button class="text-gray-400 hover:text-gray-600 text-xl flex-shrink-0" id="comments-list-close">✕</button>
        </div>
        <div class="overflow-y-auto p-5 space-y-3" id="comments-list-body">
          ${a.length?a.map(x=>{var y,b;return`
            <div class="flex items-start gap-2" data-comment-id="${x.id}">
              <div class="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold flex-shrink-0">${e((((y=x.teachers)==null?void 0:y.full_name)??"?").charAt(0))}</div>
              <div class="flex-1 min-w-0 bg-gray-50 rounded-xl px-3 py-2">
                <div class="flex items-center justify-between gap-2">
                  <p class="text-xs font-semibold text-gray-700">${e(((b=x.teachers)==null?void 0:b.full_name)??"ครู")}</p>
                  <button class="comment-del-btn text-gray-300 hover:text-red-500 text-xs flex-shrink-0" data-id="${x.id}" title="ลบความคิดเห็น">🗑</button>
                </div>
                <p class="text-sm text-gray-600 whitespace-pre-wrap break-words mt-0.5">${e(x.comment_text)}</p>
                <p class="text-[10px] text-gray-400 mt-1">${u(x.created_at)}</p>
              </div>
            </div>`}).join(""):'<p class="text-gray-400 text-sm text-center py-8">ยังไม่มีความคิดเห็น</p>'}
        </div>
      </div>`,document.body.appendChild(f),f.querySelector("#comments-list-close").onclick=()=>f.remove(),f.addEventListener("click",x=>{x.target===f&&f.remove()}),f.querySelectorAll(".comment-del-btn").forEach(x=>{x.addEventListener("click",async()=>{var y;if(confirm("ลบความคิดเห็นนี้?"))try{await Fr(Number(x.dataset.id)),(y=f.querySelector(`[data-comment-id="${x.dataset.id}"]`))==null||y.remove(),await(d==null?void 0:d())}catch(b){S("ลบไม่สำเร็จ: "+pe(b),"error")}})})},l=async(n,i)=>{const{getAnnouncementRsvps:d}=await he(async()=>{const{getAnnouncementRsvps:b}=await import("./api-BBfYwJPH.js").then(C=>C.e$);return{getAnnouncementRsvps:b}},__vite__mapDeps([0,1,2,3])),a=await d(n).catch(()=>[]),u={yes:[],maybe:[],no:[]};a.forEach(b=>{u[b.response]&&u[b.response].push(b)});const f=b=>{var C,c;return`<li class="text-sm text-gray-700">${e(((C=b.teachers)==null?void 0:C.full_name)??"?")} <span class="text-xs text-gray-400">${((c=b.teachers)==null?void 0:c.dept)??""}</span></li>`},x=(b,C,c,v)=>u[b].length?`
      <div class="mb-4">
        <p class="text-xs font-bold ${v} mb-1.5">${C} ${c} (${u[b].length} คน)</p>
        <ul class="space-y-0.5 pl-3">${u[b].map(f).join("")}</ul>
      </div>`:"",y=document.createElement("div");y.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",y.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[80vh] flex flex-col overflow-hidden">
        <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <div>
            <p class="font-bold text-gray-800 text-sm">👥 รายชื่อผู้ตอบ</p>
            <p class="text-xs text-gray-400 mt-0.5 truncate max-w-[220px]">${e(i)}</p>
          </div>
          <button class="text-gray-400 hover:text-gray-600 text-xl flex-shrink-0" id="rsvp-list-close">✕</button>
        </div>
        <div class="overflow-y-auto p-5">
          ${a.length?"":'<p class="text-gray-400 text-sm text-center py-8">ยังไม่มีผู้ตอบ</p>'}
          ${x("yes","✅","สนใจเข้าร่วมแน่นอน","text-emerald-700")}
          ${x("maybe","🤔","ไม่แน่ใจ","text-amber-700")}
          ${x("no","❌","ไม่สนใจ","text-gray-500")}
          ${a.length?`<p class="text-xs text-gray-400 border-t border-gray-100 pt-3 mt-1">รวมตอบกลับ ${a.length} คน</p>`:""}
        </div>
      </div>`,document.body.appendChild(y),y.querySelector("#rsvp-list-close").onclick=()=>y.remove(),y.addEventListener("click",b=>{b.target===y&&y.remove()})},o=(n,i)=>{var A;(A=document.getElementById("ann-modal"))==null||A.remove();const d=document.createElement("div");d.id="ann-modal",d.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4";const a=!!(n!=null&&n.id);d.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <h3 class="font-bold text-gray-800 text-base">${a?"✏️ แก้ไขประกาศ":"➕ สร้างประกาศใหม่"}</h3>
          <button id="ann-modal-close" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition">✕</button>
        </div>
        <div class="px-6 py-5 space-y-4 overflow-y-auto flex-1">
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">หัวข้อ *</label>
            <input id="ann-title" type="text" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
              value="${e((n==null?void 0:n.title)??"")}" placeholder="ระบุหัวข้อประกาศ"/>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">เนื้อหา</label>
            <textarea id="ann-body" rows="4" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition resize-none"
              placeholder="รายละเอียดประกาศ (ไม่บังคับ)">${e((n==null?void 0:n.body)??"")}</textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">รูปภาพแนบ <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ)</span></label>
            <div id="ann-image-preview" class="${n!=null&&n.file_url?"":"hidden"} mb-2 relative inline-block">
              <img id="ann-image-preview-img" src="${e((n==null?void 0:n.file_url)??"")}" class="max-h-40 rounded-xl border border-gray-200 object-contain" />
              <button type="button" id="ann-image-remove" class="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow hover:bg-red-600 transition">✕</button>
            </div>
            <input id="ann-image-file" type="file" accept="image/*" class="w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-700 file:text-xs file:font-semibold hover:file:bg-indigo-100 file:cursor-pointer" />
            <p id="ann-image-status" class="text-[11px] text-gray-400 mt-1"></p>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">ลิงก์วิดีโอ <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ — YouTube/TikTok/Google Drive)</span></label>
            <input id="ann-video-url" type="url" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
              value="${e((n==null?void 0:n.video_url)??"")}" placeholder="วางลิงก์วิดีโอ เช่น https://youtube.com/watch?v=..."/>
            <p class="text-[11px] text-gray-400 mt-1">ผู้เปิดดูจะเห็นวิดีโอเล่นในป๊อบอัพได้เลย</p>
          </div>
          <!-- ประเภทประกาศ -->
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">ประเภทประกาศ</label>
            <div class="flex gap-2">
              <button type="button" data-type="general" class="ann-type-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${((n==null?void 0:n.ann_type)??"general")==="general"?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-indigo-300"}">📢 ทั่วไป</button>
              <button type="button" data-type="training" class="ann-type-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(n==null?void 0:n.ann_type)==="training"?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}">🎓 อบรม/กิจกรรม</button>
            </div>
          </div>
          <!-- กลุ่มเป้าหมาย -->
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">แสดงให้ใครเห็น</label>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-audience="all" class="ann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${((n==null?void 0:n.audience)??"all")==="all"?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-indigo-300"}">👥 ทั้งหมด</button>
              <button type="button" data-audience="teacher" class="ann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(n==null?void 0:n.audience)==="teacher"?"bg-sky-600 text-white border-sky-600":"bg-white text-gray-600 border-gray-200 hover:border-sky-300"}">👩‍🏫 ครูเท่านั้น</button>
              <button type="button" data-audience="student" class="ann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(n==null?void 0:n.audience)==="student"?"bg-teal-600 text-white border-teal-600":"bg-white text-gray-600 border-gray-200 hover:border-teal-300"}">🎒 นักเรียนเท่านั้น</button>
              <button type="button" data-audience="futsal_player" class="ann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(n==null?void 0:n.audience)==="futsal_player"?"bg-pink-600 text-white border-pink-600":"bg-white text-gray-600 border-gray-200 hover:border-pink-300"}">⚽ นักกีฬาฟุตซอล</button>
            </div>
          </div>
          <!-- เจาะจงเฉพาะบุคคล -->
          <div class="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3">
            <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">🎯 เจาะจงเฉพาะบุคคล <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ — ไม่เลือกใครเลย = แสดงตามกลุ่มเป้าหมายด้านบนตามปกติ)</span></p>
            <div>
              <label class="block text-[11px] font-medium text-gray-500 mb-1">เจาะจงครู (รหัสหรือชื่อ)</label>
              <div id="ann-target-teachers-chips" class="mb-2"></div>
              <div id="ann-target-teachers-wrap"></div>
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-500 mb-1">เจาะจงนักเรียน (รหัสหรือชื่อ)</label>
              <div id="ann-target-students-chips" class="mb-2"></div>
              <div id="ann-target-students-wrap"></div>
            </div>
          </div>
          <!-- Training fields -->
          <div id="ann-training-fields" class="${(n==null?void 0:n.ann_type)==="training"?"":"hidden"} space-y-3 bg-violet-50 rounded-2xl p-4 border border-violet-100">
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1">📍 สถานที่ *</label>
              <input id="ann-event-location" type="text" placeholder="เช่น ห้องประชุม 1" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
                value="${e((n==null?void 0:n.event_location)??"")}"/>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1.5">📅 วันและคาบ *</label>
              <div id="ann-sessions-list" class="space-y-2">
                ${Da("ann",0,(n==null?void 0:n.event_date)??"",(n==null?void 0:n.event_periods)??[])}
              </div>
              ${a?'<div id="ann-add-session" class="hidden"></div>':`<button type="button" id="ann-add-session"
                class="w-full mt-2 py-2 border border-dashed border-violet-300 text-violet-600 text-xs font-semibold rounded-xl hover:bg-violet-50 transition">
                ＋ เพิ่มวันอบรม
              </button>`}
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1.5">🔍 เงื่อนไขการมองเห็น</label>
              <div class="flex gap-2">
                <button type="button" data-filter="all" class="ann-filter-btn flex-1 py-2 rounded-xl text-xs font-semibold border transition
                  ${((n==null?void 0:n.schedule_filter)??"all")==="all"?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}">
                  ว่างทุกคาบที่ระบุ
                </button>
                <button type="button" data-filter="any" class="ann-filter-btn flex-1 py-2 rounded-xl text-xs font-semibold border transition
                  ${((n==null?void 0:n.schedule_filter)??"all")==="any"?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}">
                  ว่างอย่างน้อย 1 คาบ
                </button>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between pt-1 gap-2 flex-wrap">
            <button type="button" id="ann-active-toggle" data-on="${(n==null?void 0:n.is_active)!==!1?"true":"false"}"
              onclick="const on=this.dataset.on==='true';this.dataset.on=on?'false':'true';this.className='px-4 py-2 rounded-xl text-sm font-semibold border transition '+(on?'border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100':'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100');this.textContent=on?'○ ปิดอยู่':'● แสดงให้ครูเห็น'"
              class="px-4 py-2 rounded-xl text-sm font-semibold border transition ${(n==null?void 0:n.is_active)!==!1?"border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100":"border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100"}">
              ${(n==null?void 0:n.is_active)!==!1?"● แสดงให้ครูเห็น":"○ ปิดอยู่"}
            </button>
            <button type="button" id="ann-pin" data-on="${((n==null?void 0:n.priority)??0)>0?"true":"false"}"
              onclick="const on=this.dataset.on==='true';this.dataset.on=on?'false':'true';this.className='px-4 py-2 rounded-xl text-sm font-semibold border transition '+(on?'border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100':'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100');this.textContent=on?'☆ ปักหมุด':'⭐ ปักหมุด'"
              class="px-4 py-2 rounded-xl text-sm font-semibold border transition ${((n==null?void 0:n.priority)??0)>0?"border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100":"border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100"}">
              ${((n==null?void 0:n.priority)??0)>0?"⭐ ปักหมุด":"☆ ปักหมุด"}
            </button>
          </div>
          <div class="border-t border-gray-100 pt-4">
            <button type="button" id="ann-cal-ref"
              class="w-full px-4 py-2.5 rounded-xl text-sm font-semibold border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition text-left flex items-center gap-2 mb-3">
              📋 <span>อ้างอิงปฏิทินปฏิบัติงาน</span>
              <span class="text-[11px] font-normal text-indigo-400 ml-auto">auto-fill ข้อมูล</span>
            </button>
            <div id="ann-cal-picker" class="hidden mb-3">
              <select id="ann-cal-event-sel"
                class="w-full border border-indigo-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 mb-2">
                <option value="">— เลือกกิจกรรม —</option>
              </select>
              <div id="ann-cal-preview" class="hidden bg-indigo-50 rounded-xl p-3 space-y-1 text-xs text-indigo-800"></div>
              <button type="button" id="ann-cal-fill" class="hidden mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition w-full">
                ใส่ข้อมูลลงฟอร์ม
              </button>
            </div>
          </div>
          <div class="space-y-3">
            <div>
              <button type="button" id="ann-ack" data-on="${n!=null&&n.requires_ack?"true":"false"}"
                onclick="const on=this.dataset.on==='true';this.dataset.on=on?'false':'true';this.className='w-full px-4 py-2.5 rounded-xl text-sm font-semibold border transition text-left '+(on?'border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100':'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100');this.querySelector('span').textContent=on?'🔔 ต้องการการรับทราบจากครูทุกคน':'🔔 ต้องการการรับทราบจากครูทุกคน'"
                class="w-full px-4 py-2.5 rounded-xl text-sm font-semibold border transition text-left ${n!=null&&n.requires_ack?"border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100":"border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100"}">
                <span>🔔 ต้องการการรับทราบจากครูทุกคน</span>
                <p class="text-[11px] font-normal mt-0.5 opacity-70">ครูจะเห็นปุ่ม "กดรับทราบ" และคุณสามารถดูสถิติได้</p>
              </button>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">📅 วันกำหนด / วันสิ้นสุด <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ)</span></label>
              <input id="ann-due" type="date" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
                value="${(n==null?void 0:n.due_date)??""}"/>
            </div>
          </div>
        </div>
        <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3 flex-shrink-0">
          <button id="ann-modal-cancel" class="px-5 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-100 transition font-medium">ยกเลิก</button>
          <button id="ann-modal-save" class="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition shadow-sm">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(d);const u=()=>d.remove();d.querySelector("#ann-modal-close").onclick=u,d.querySelector("#ann-modal-cancel").onclick=u,d.addEventListener("click",h=>{h.target===d&&u()});let f=null,x=null;hn().then(({teachers:h,students:g})=>{document.body.contains(d)&&(f=Sa({wrap:d.querySelector("#ann-target-teachers-wrap"),chipsWrap:d.querySelector("#ann-target-teachers-chips"),teachers:h,value:(n==null?void 0:n.target_teacher_ids)??[]}),x=gs({wrap:d.querySelector("#ann-target-students-wrap"),chipsWrap:d.querySelector("#ann-target-students-chips"),students:g,value:(n==null?void 0:n.target_student_ids)??[]}))});const y=["ประชุมครูประจำเดือน","แจ้งกำหนดส่งแบบฟอร์ม","ขอความร่วมมือ","แจ้งกำหนดการสอบ","แจ้งปฏิทินกิจกรรม"],b=["ขอให้คุณครูทุกท่านรับทราบและดำเนินการภายในวันที่กำหนด","ขอให้คุณครูกรอกแบบฟอร์มและส่งกลับมาที่ฝ่ายทะเบียน","หากมีข้อสงสัยสามารถติดต่อสอบถามได้ที่ฝ่ายวิชาการ"],C=(h,g)=>{const m=document.createElement("div");m.className="mt-1.5 hidden",m.innerHTML=`<p class="text-[11px] text-gray-400 mb-1.5">ตัวอย่าง:</p>
        <div class="flex flex-wrap gap-1.5">
          ${g.map(E=>`<button type="button" class="ann-chip px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg text-[11px] font-medium transition border border-indigo-100" data-val="${E}">${E}</button>`).join("")}
        </div>`,h.parentNode.appendChild(m),h.addEventListener("focus",()=>m.classList.remove("hidden")),h.addEventListener("blur",()=>setTimeout(()=>m.classList.add("hidden"),150)),m.querySelectorAll(".ann-chip").forEach(E=>{E.addEventListener("mousedown",w=>w.preventDefault()),E.addEventListener("click",()=>{h.value.trim()?h.value+=(h.tagName==="TEXTAREA"?`
`:" ")+E.dataset.val:h.value=E.dataset.val,h.focus()})})};C(d.querySelector("#ann-title"),y),C(d.querySelector("#ann-body"),b);let c=(n==null?void 0:n.file_url)??null;const v=d.querySelector("#ann-image-status"),O=d.querySelector("#ann-image-preview"),P=d.querySelector("#ann-image-preview-img");d.querySelector("#ann-image-file").addEventListener("change",async h=>{var m;const g=(m=h.target.files)==null?void 0:m[0];if(g){v.textContent="กำลังอัปโหลด...";try{c=await ks(g),P.src=c,O.classList.remove("hidden"),v.textContent="อัปโหลดสำเร็จ ✅"}catch(E){v.textContent="อัปโหลดไม่สำเร็จ: "+pe(E)}h.target.value=""}}),d.querySelector("#ann-image-remove").addEventListener("click",()=>{c=null,O.classList.add("hidden"),v.textContent=""});let D=[];d.querySelector("#ann-cal-ref").addEventListener("click",async()=>{const h=d.querySelector("#ann-cal-picker");if(!h.classList.contains("hidden")){h.classList.add("hidden");return}h.classList.remove("hidden");const g=d.querySelector("#ann-cal-event-sel");if(g.options.length<=1)try{const{getWorkCalendarEvents:m,getSystemConfig:E}=await he(async()=>{const{getWorkCalendarEvents:N,getSystemConfig:M}=await import("./api-BBfYwJPH.js").then(_=>_.e$);return{getWorkCalendarEvents:N,getSystemConfig:M}},__vite__mapDeps([0,1,2,3]));let w=new Date().getFullYear()+543,$=1;try{const N=await E();w=N.academicYear??N.academic_year??w,$=N.semester??$}catch{}D=await m(w,$);const L={inspection:"🔍",deadline:"⏰",meeting:"📅",other:"📌"};D.forEach(N=>{const M=document.createElement("option");M.value=N.id;const _=N.event_type==="inspection"&&N.round_number?` ครั้งที่ ${N.round_number}`:"",k=new Date(N.event_date+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"short"});M.textContent=`${L[N.event_type]??"📌"}${_} ${N.label} (${k})`,g.appendChild(M)})}catch(m){g.innerHTML=`<option>โหลดไม่สำเร็จ: ${m.message}</option>`}}),d.querySelector("#ann-cal-event-sel").addEventListener("change",()=>{const h=+d.querySelector("#ann-cal-event-sel").value,g=D.find(L=>L.id===h),m=d.querySelector("#ann-cal-preview"),E=d.querySelector("#ann-cal-fill");if(!g){m.classList.add("hidden"),E.classList.add("hidden");return}const w=(g.work_calendar_items||[]).sort((L,N)=>L.sort_order-N.sort_order),$=new Date(g.event_date+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"});m.innerHTML=`<p class="font-semibold">${g.label}</p>
        <p class="text-indigo-600">📅 ${$}${g.event_type==="inspection"&&g.round_number?` · ครั้งที่ ${g.round_number}`:""}</p>
        ${g.description?`<p>${g.description}</p>`:""}
        ${w.length?`<ul class="mt-1 space-y-0.5">${w.map(L=>`<li>☑ ${L.item_label}</li>`).join("")}</ul>`:""}`,m.classList.remove("hidden"),E.classList.remove("hidden")}),d.querySelector("#ann-cal-fill").addEventListener("click",()=>{const h=+d.querySelector("#ann-cal-event-sel").value,g=D.find(L=>L.id===h);if(!g)return;const m=(g.work_calendar_items||[]).sort((L,N)=>L.sort_order-N.sort_order),E=new Date(g.event_date+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"}),w=g.event_type==="inspection"&&g.round_number?` ครั้งที่ ${g.round_number}`:"";d.querySelector("#ann-title").value=g.label+(w?` (${w.trim()})`:"");const $=[];g.description&&$.push(g.description),m.length&&($.push("สิ่งที่ต้องเตรียม:"),m.forEach(L=>$.push(`• ${L.item_label}`))),$.push(`กำหนดวันที่: ${E}`),d.querySelector("#ann-body").value=$.join(`
`),g.event_date&&(d.querySelector("#ann-due").value=g.event_date),d.querySelector("#ann-cal-picker").classList.add("hidden")}),d.querySelectorAll(".ann-type-btn").forEach(h=>{h.addEventListener("click",()=>{const g=h.dataset.type;d.querySelectorAll(".ann-type-btn").forEach(m=>{const E=m.dataset.type==="training";m.className=`ann-type-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${m.dataset.type===g?E?"bg-violet-600 text-white border-violet-600":"bg-indigo-600 text-white border-indigo-600":E?"bg-white text-gray-600 border-gray-200 hover:border-violet-300":"bg-white text-gray-600 border-gray-200 hover:border-indigo-300"}`}),d.querySelector("#ann-training-fields").classList.toggle("hidden",g!=="training")})});const I=h=>h==="teacher"?"bg-sky-600 text-white border-sky-600":h==="student"?"bg-teal-600 text-white border-teal-600":"bg-indigo-600 text-white border-indigo-600",R=h=>h==="teacher"?"hover:border-sky-300":h==="student"?"hover:border-teal-300":"hover:border-indigo-300";d.querySelectorAll(".ann-audience-btn").forEach(h=>{h.addEventListener("click",()=>{d.querySelectorAll(".ann-audience-btn").forEach(g=>{g.className=`ann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${g.dataset.audience===h.dataset.audience?I(g.dataset.audience):`bg-white text-gray-600 border-gray-200 ${R(g.dataset.audience)}`}`})})}),gn(d,"ann"),d.querySelectorAll(".ann-filter-btn").forEach(h=>{h.addEventListener("click",()=>{d.querySelectorAll(".ann-filter-btn").forEach(g=>{g.className=`ann-filter-btn flex-1 py-2 rounded-xl text-xs font-semibold border transition ${g.dataset.filter===h.dataset.filter?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}`})})}),d.querySelector("#ann-modal-save").addEventListener("click",async()=>{var F,U;const h=d.querySelector("#ann-title").value.trim();if(!h){S("กรุณากรอกหัวข้อ","warning");return}const g=d.querySelector("#ann-body").value.trim()||null,m=d.querySelector("#ann-active-toggle").dataset.on==="true",E=d.querySelector("#ann-pin").dataset.on==="true"?1:0,w=d.querySelector("#ann-ack").dataset.on==="true",$=d.querySelector("#ann-due").value||null,L=d.querySelector(".ann-type-btn.bg-violet-600")||(n==null?void 0:n.ann_type)==="training"?"training":"general",N=((F=d.querySelector(".ann-audience-btn.text-white"))==null?void 0:F.dataset.audience)??(n==null?void 0:n.audience)??"all",M=d.querySelector("#ann-video-url").value.trim()||null,_=L==="training"&&d.querySelector("#ann-event-location").value.trim()||null,k=((U=d.querySelector(".ann-filter-btn.bg-violet-600"))==null?void 0:U.dataset.filter)??(n==null?void 0:n.schedule_filter)??"all",T=(f==null?void 0:f.getValue())??(n==null?void 0:n.target_teacher_ids)??[],z=(x==null?void 0:x.getValue())??(n==null?void 0:n.target_student_ids)??[];if(L==="training"){if(!_){S("กรุณาระบุสถานที่","warning");return}const W=xn(d,"ann");for(const X of W){if(!X.date){S("กรุณาระบุวันที่ให้ครบทุกช่วง","warning");return}if(!X.periods.length){S("กรุณาเลือกอย่างน้อย 1 คาบในทุกช่วง","warning");return}}const ae=d.querySelector("#ann-modal-save");ae.disabled=!0,ae.textContent="กำลังบันทึก...";try{a?await sa(n.id,{title:h,body:g,isActive:m,priority:E,requiresAck:w,dueDate:$,annType:L,eventDate:W[0].date,eventPeriods:W[0].periods,eventLocation:_,scheduleFilter:k,fileUrl:c,videoUrl:M,audience:N,targetTeacherIds:T,targetStudentIds:z}):W.length>1?(await Promise.all(W.map(X=>na({title:h,body:g,isActive:m,priority:E,requiresAck:w,dueDate:$,annType:L,eventDate:X.date,eventPeriods:X.periods,eventLocation:_,scheduleFilter:k,fileUrl:c,videoUrl:M,audience:N,targetTeacherIds:T,targetStudentIds:z}))),S(`สร้าง ${W.length} ประกาศสำเร็จ ✅`,"success")):(await na({title:h,body:g,isActive:m,priority:E,requiresAck:w,dueDate:$,annType:L,eventDate:W[0].date,eventPeriods:W[0].periods,eventLocation:_,scheduleFilter:k,fileUrl:c,videoUrl:M,audience:N,targetTeacherIds:T,targetStudentIds:z}),S("บันทึกสำเร็จ ✅","success")),u(),await i()}catch(X){S("บันทึกไม่สำเร็จ: "+pe(X),"error"),ae.disabled=!1,ae.textContent="บันทึก"}return}const j=d.querySelector("#ann-modal-save");j.disabled=!0,j.textContent="กำลังบันทึก...";try{a?await sa(n.id,{title:h,body:g,isActive:m,priority:E,requiresAck:w,dueDate:$,annType:L,fileUrl:c,videoUrl:M,audience:N,targetTeacherIds:T,targetStudentIds:z}):await na({title:h,body:g,isActive:m,priority:E,requiresAck:w,dueDate:$,annType:L,fileUrl:c,videoUrl:M,audience:N,targetTeacherIds:T,targetStudentIds:z}),!a&&m&&fn(h,g,N),S("บันทึกสำเร็จ ✅","success"),u(),await i()}catch(W){S("บันทึกไม่สำเร็จ: "+pe(W),"error"),j.disabled=!1,j.textContent="บันทึก"}})};(p=document.getElementById("ann-create-btn"))==null||p.addEventListener("click",()=>o(null,t)),await t()}async function wn(){Se("autoscale-history"),document.getElementById("page-title").textContent="ประวัติปรับกำลังเครื่องอัตโนมัติ";const e=o=>String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),s=o=>new Date(o).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}),t=o=>o.includes("🔴")?{label:"ล้มเหลว",cls:"bg-red-100 text-red-700"}:o.includes("⚠️")?{label:"อัปเกรด",cls:"bg-amber-100 text-amber-700"}:o.includes("✅")?{label:"ลดระดับ",cls:"bg-emerald-100 text-emerald-700"}:o.includes("🧪")?{label:"ทดสอบ",cls:"bg-gray-100 text-gray-600"}:{label:"เหตุการณ์",cls:"bg-gray-100 text-gray-600"};_e(`<div class="animate-fade">
    <p class="text-xs text-gray-400 mb-6">บันทึกอัตโนมัติทุกครั้งที่ระบบปรับขนาด compute (Micro ↔ Medium) แยกจากหน้าประกาศทั่วไป</p>
    <div id="autoscale-history-wrap" class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`);const r=document.getElementById("autoscale-history-wrap");let l;try{l=(await ys()).filter(o=>o.ann_type==="system")}catch{r.innerHTML='<p class="text-red-400 text-sm p-6">โหลดไม่สำเร็จ</p>';return}if(!l.length){r.innerHTML=`<div class="p-16 text-center text-gray-400">
      <div class="text-5xl mb-4">🖥️</div>
      <p class="font-semibold text-gray-500">ยังไม่มีประวัติการปรับกำลังเครื่อง</p>
      <p class="text-xs mt-1">ระบบจะบันทึกอัตโนมัติทุกครั้งที่ปรับขนาด compute</p>
    </div>`;return}r.innerHTML=`
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-100 bg-gray-50/60 text-left text-xs text-gray-400 uppercase tracking-wide">
            <th class="px-5 py-3 font-semibold whitespace-nowrap">เวลา</th>
            <th class="px-5 py-3 font-semibold whitespace-nowrap">เหตุการณ์</th>
            <th class="px-5 py-3 font-semibold">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          ${l.map(o=>{const p=t(o.title||"");return`<tr class="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 align-top">
              <td class="px-5 py-3.5 whitespace-nowrap text-gray-500 font-mono text-xs">${s(o.created_at)}</td>
              <td class="px-5 py-3.5 whitespace-nowrap">
                <span class="px-2.5 py-1 rounded-full text-xs font-bold ${p.cls}">${p.label}</span>
              </td>
              <td class="px-5 py-3.5 text-gray-700">${e(o.body||o.title||"")}</td>
            </tr>`}).join("")}
        </tbody>
      </table>
    </div>`}const Rd={dept_head:"หัวหน้ากลุ่มสาระ",registrar_samai:"หัวหน้าฝ่ายทะเบียน (สามัญ)",registrar_religion:"หัวหน้าฝ่ายทะเบียน (ศาสนา)",registrar_pvch:"หัวหน้าฝ่ายทะเบียน (ปวช)",academic_samai:"หัวหน้าฝ่ายวิชาการ (สามัญ)",academic_religion:"หัวหน้าฝ่ายวิชาการ (ศาสนา)",academic_pvch:"หัวหน้าฝ่ายวิชาการ (ปวช)"},Hd=e=>Rd[e]??"แอดมิน",Od=e=>e?e.startsWith("academic")?"bg-blue-100 text-blue-700":e.startsWith("registrar")?"bg-violet-100 text-violet-700":e==="dept_head"?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-600":"bg-gray-100 text-gray-600";async function Pd(e,s=!1){var b,C;const{getMyAnnouncements:t,createAnnouncement:r,updateAnnouncement:l,deleteAnnouncement:o,getAckStats:p,getAnnouncementCommentsBulk:n,getAnnouncementComments:i,deleteAnnouncementComment:d}=await he(async()=>{const{getMyAnnouncements:c,createAnnouncement:v,updateAnnouncement:O,deleteAnnouncement:P,getAckStats:D,getAnnouncementCommentsBulk:I,getAnnouncementComments:R,deleteAnnouncementComment:A}=await import("./api-BBfYwJPH.js").then(h=>h.e$);return{getMyAnnouncements:c,createAnnouncement:v,updateAnnouncement:O,deleteAnnouncement:P,getAckStats:D,getAnnouncementCommentsBulk:I,getAnnouncementComments:R,deleteAnnouncementComment:A}},__vite__mapDeps([0,1,2,3])),a=((b=e==null?void 0:e.positions)!=null&&b.length?e.positions[0]:e==null?void 0:e.position)??null;Se("announcements"),document.getElementById("page-title").textContent="จัดการประกาศ";const u=c=>String(c??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),f=c=>new Date(c).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"});_e(`<div class="animate-fade max-w-2xl mx-auto">
    <div class="flex items-center justify-between mb-6">
      <div>
        <p class="text-xs mt-0.5">
          <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${Od(a)}">${Hd(a)}</span>
          <span class="text-gray-400 ml-1">· ประกาศที่สร้างจะแสดงให้ครูทุกคนเห็น</span>
        </p>
      </div>
      <button id="sann-create-btn"
        class="px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition shadow-sm flex items-center gap-2">
        <span class="text-base">＋</span> สร้างประกาศ
      </button>
    </div>
    <div id="sann-list" class="space-y-3">
      <div class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`);const x=async()=>{const c=document.getElementById("sann-list");if(!c)return;let v;try{v=await t(e.id)}catch{c.innerHTML='<p class="text-red-400 text-sm p-4">โหลดไม่สำเร็จ</p>';return}if(!v.length){c.innerHTML=`<div class="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center text-gray-400">
        <div class="text-5xl mb-4">📢</div>
        <p class="font-semibold text-gray-500">ยังไม่มีประกาศของคุณ</p>
        <p class="text-xs mt-1">กดปุ่ม "สร้างประกาศ" ด้านบนเพื่อเริ่มต้น</p>
      </div>`;return}const O=I=>I?new Date(I).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"}):"",P=I=>{if(!I)return"";const R=Math.ceil((new Date(I)-new Date)/864e5);return R<0?`<span class="px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-[11px] font-bold">⛔ หมดเขต ${O(I)}</span>`:R<=3?`<span class="px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full text-[11px] font-bold">⚠️ ภายใน ${O(I)}</span>`:`<span class="px-2 py-0.5 bg-sky-100 text-sky-600 rounded-full text-[11px] font-semibold">📅 ภายใน ${O(I)}</span>`},D={};try{(await n(v.map(R=>R.id))).forEach(R=>{D[R.announcement_id]=(D[R.announcement_id]??0)+1})}catch{}c.innerHTML=v.map(I=>`
      <div class="group bg-white rounded-2xl border shadow-sm hover:shadow-md transition-shadow overflow-hidden
        ${I.is_active?"border-gray-100":"border-dashed border-gray-200 opacity-70"}" data-id="${I.id}">
        ${I.priority>0?'<div class="h-1 bg-gradient-to-r from-amber-400 to-orange-400"></div>':I.is_active?'<div class="h-1 bg-gradient-to-r from-indigo-400 to-blue-400"></div>':'<div class="h-1 bg-gray-200"></div>'}
        <div class="p-5 flex gap-4 items-start">
          <div class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-xl
            ${I.is_active?"bg-indigo-50":"bg-gray-100"}">
            ${I.priority>0?"📌":I.requires_ack?"🔔":I.is_active?"📢":"📄"}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1 flex-wrap">
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold
                ${I.is_active?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500"}">
                ${I.is_active?"● แสดงอยู่":"○ ปิดอยู่"}
              </span>
              ${I.priority>0?'<span class="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-[11px] font-bold">⭐ ปักหมุด</span>':""}
              ${I.requires_ack?'<span class="px-2 py-0.5 bg-rose-100 text-rose-600 rounded-full text-[11px] font-bold">🔔 ต้องรับทราบ</span>':""}
              ${bn(I.audience)}
              ${yn(I)}
              ${I.video_url?'<span class="px-2 py-0.5 bg-rose-100 text-rose-600 rounded-full text-[11px] font-bold">🎥 มีวิดีโอ</span>':""}
              ${P(I.due_date)}
            </div>
            <h3 class="font-bold text-gray-800 text-[15px] leading-snug">${u(I.title)}</h3>
            ${I.body?`<p class="text-sm text-gray-500 mt-1.5 line-clamp-2">${u(I.body)}</p>`:""}
            <p class="text-[11px] text-gray-400 mt-2">${f(I.created_at)}</p>
            <p class="text-[11px] text-gray-400 mt-1 flex items-center gap-3">
              <span>❤️ ${I.like_count??0} ถูกใจ</span>
              <button class="ann-comments-view-btn text-gray-400 hover:text-indigo-600 hover:underline transition" data-id="${I.id}" data-title="${u(I.title)}">💬 ${D[I.id]??0} ความคิดเห็น</button>
              <span>👁️ ${I.view_count??0} เข้าดู</span>
            </p>
          </div>
          <div class="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            ${I.requires_ack?`<button class="sann-stat-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-sky-200 text-sky-600 hover:bg-sky-50 transition" data-id="${I.id}" data-title="${u(I.title)}">📊 สถิติ</button>`:""}
            ${I.ann_type==="training"?`<button class="sann-rsvp-list-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-violet-200 text-violet-600 hover:bg-violet-50 transition" data-id="${I.id}" data-title="${u(I.title)}">👥 รายชื่อ</button>`:""}
            <button class="sann-toggle-btn px-3 py-1.5 rounded-lg text-xs font-semibold border transition
              ${I.is_active?"border-gray-200 text-gray-500 hover:bg-gray-50":"border-emerald-200 text-emerald-600 hover:bg-emerald-50"}"
              data-id="${I.id}" data-active="${I.is_active}">
              ${I.is_active?"⏸ ปิด":"▶ เปิด"}
            </button>
            <button class="sann-edit-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-indigo-200 text-indigo-600 hover:bg-indigo-50 transition"
              data-id="${I.id}">✏️ แก้ไข</button>
            <button class="sann-del-btn p-1.5 rounded-lg border border-red-100 text-red-400 hover:bg-red-50 transition"
              data-id="${I.id}" data-title="${u(I.title)}" title="ลบ">🗑</button>
          </div>
        </div>
      </div>`).join(""),c.querySelectorAll(".sann-stat-btn").forEach(I=>{I.addEventListener("click",async()=>{const R=Number(I.dataset.id),A=I.dataset.title,h=document.getElementById("sann-stat-modal");h&&h.remove();const g=document.createElement("div");g.id="sann-stat-modal",g.className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4",g.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden">
            <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
              <div>
                <h3 class="font-bold text-gray-800 text-base">📊 สถิติการรับทราบ</h3>
                <p class="text-xs text-gray-400 mt-0.5 truncate max-w-xs">${u(A)}</p>
              </div>
              <button id="sann-stat-close" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400 transition">✕</button>
            </div>
            <div id="sann-stat-body" class="flex-1 overflow-y-auto p-6">
              <div class="flex justify-center py-8 text-gray-400">
                <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg> กำลังโหลด...
              </div>
            </div>
          </div>`,document.body.appendChild(g),g.querySelector("#sann-stat-close").onclick=()=>g.remove(),g.addEventListener("click",m=>{m.target===g&&g.remove()});try{const{acked:m,pending:E}=await p(R),w=g.querySelector("#sann-stat-body"),$=L=>new Date(L).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"});w.innerHTML=`
            <div class="flex gap-3 mb-5">
              <div class="flex-1 bg-emerald-50 rounded-xl p-4 text-center">
                <div class="text-2xl font-bold text-emerald-600">${m.length}</div>
                <div class="text-xs text-emerald-700 font-semibold mt-0.5">✅ รับทราบแล้ว</div>
              </div>
              <div class="flex-1 bg-orange-50 rounded-xl p-4 text-center">
                <div class="text-2xl font-bold text-orange-500">${E.length}</div>
                <div class="text-xs text-orange-600 font-semibold mt-0.5">⏳ ยังไม่รับทราบ</div>
              </div>
            </div>
            ${m.length?`
              <div class="mb-4">
                <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">✅ รับทราบแล้ว (${m.length} คน)</p>
                <div class="space-y-1.5 max-h-48 overflow-y-auto">
                  ${m.map(L=>`
                    <div class="flex items-center justify-between bg-emerald-50 rounded-lg px-3 py-2">
                      <span class="text-sm font-medium text-gray-700">${u(L.full_name)}</span>
                      <span class="text-[11px] text-emerald-600 font-semibold">${$(L.acked_at)}</span>
                    </div>`).join("")}
                </div>
              </div>`:""}
            ${E.length?`
              <div>
                <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">⏳ ยังไม่รับทราบ (${E.length} คน)</p>
                <div class="space-y-1.5 max-h-48 overflow-y-auto">
                  ${E.map(L=>`
                    <div class="flex items-center bg-orange-50 rounded-lg px-3 py-2">
                      <span class="text-sm font-medium text-gray-700">${u(L.full_name)}</span>
                    </div>`).join("")}
                </div>
              </div>`:""}
          `}catch{g.querySelector("#sann-stat-body").innerHTML='<p class="text-red-400 text-sm text-center py-8">โหลดสถิติไม่สำเร็จ</p>'}})}),c.querySelectorAll(".sann-rsvp-list-btn").forEach(I=>{I.addEventListener("click",async()=>{const{getAnnouncementRsvps:R}=await he(async()=>{const{getAnnouncementRsvps:$}=await import("./api-BBfYwJPH.js").then(L=>L.e$);return{getAnnouncementRsvps:$}},__vite__mapDeps([0,1,2,3])),A=await R(Number(I.dataset.id)).catch(()=>[]),h=I.dataset.title,g={yes:[],maybe:[],no:[],none:[]};A.forEach($=>(g[$.response]??g.none).push($));const m=$=>{var L,N;return`<li class="text-sm text-gray-700">${u(((L=$.teachers)==null?void 0:L.full_name)??"?")} <span class="text-xs text-gray-400">${((N=$.teachers)==null?void 0:N.dept)??""}</span></li>`},E=($,L,N,M)=>g[$].length?`
          <div class="mb-3">
            <p class="text-xs font-bold ${M} mb-1">${L} ${N} (${g[$].length})</p>
            <ul class="space-y-0.5 pl-3">${g[$].map(m).join("")}</ul>
          </div>`:"",w=document.createElement("div");w.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",w.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[80vh] flex flex-col overflow-hidden">
            <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
              <p class="font-bold text-gray-800 text-sm">👥 รายชื่อผู้ตอบ — ${h}</p>
              <button class="text-gray-400 hover:text-gray-600 text-xl" id="rsvp-list-close">✕</button>
            </div>
            <div class="overflow-y-auto p-5">
              ${A.length?"":'<p class="text-gray-400 text-sm text-center py-8">ยังไม่มีผู้ตอบ</p>'}
              ${E("yes","✅","เข้าร่วมแน่นอน","text-emerald-700")}
              ${E("maybe","🤔","ไม่แน่ใจ","text-amber-700")}
              ${E("no","❌","ไม่สนใจ","text-gray-500")}
            </div>
          </div>`,document.body.appendChild(w),w.querySelector("#rsvp-list-close").onclick=()=>w.remove(),w.addEventListener("click",$=>{$.target===w&&w.remove()})})}),c.querySelectorAll(".ann-comments-view-btn").forEach(I=>{I.addEventListener("click",async()=>{const R=Number(I.dataset.id),A=I.dataset.title,h=await i(R).catch(()=>[]),g=E=>new Date(E).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}),m=document.createElement("div");m.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",m.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden">
            <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
              <div>
                <p class="font-bold text-gray-800 text-sm">💬 ความคิดเห็น</p>
                <p class="text-xs text-gray-400 mt-0.5 truncate max-w-[260px]">${u(A)}</p>
              </div>
              <button class="text-gray-400 hover:text-gray-600 text-xl flex-shrink-0" id="comments-list-close">✕</button>
            </div>
            <div class="overflow-y-auto p-5 space-y-3">
              ${h.length?h.map(E=>{var w,$;return`
                <div class="flex items-start gap-2" data-comment-id="${E.id}">
                  <div class="w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold flex-shrink-0">${u((((w=E.teachers)==null?void 0:w.full_name)??"?").charAt(0))}</div>
                  <div class="flex-1 min-w-0 bg-gray-50 rounded-xl px-3 py-2">
                    <div class="flex items-center justify-between gap-2">
                      <p class="text-xs font-semibold text-gray-700">${u((($=E.teachers)==null?void 0:$.full_name)??"ครู")}</p>
                      <button class="comment-del-btn text-gray-300 hover:text-red-500 text-xs flex-shrink-0" data-id="${E.id}" title="ลบความคิดเห็น">🗑</button>
                    </div>
                    <p class="text-sm text-gray-600 whitespace-pre-wrap break-words mt-0.5">${u(E.comment_text)}</p>
                    <p class="text-[10px] text-gray-400 mt-1">${g(E.created_at)}</p>
                  </div>
                </div>`}).join(""):'<p class="text-gray-400 text-sm text-center py-8">ยังไม่มีความคิดเห็น</p>'}
            </div>
          </div>`,document.body.appendChild(m),m.querySelector("#comments-list-close").onclick=()=>m.remove(),m.addEventListener("click",E=>{E.target===m&&m.remove()}),m.querySelectorAll(".comment-del-btn").forEach(E=>{E.addEventListener("click",async()=>{var w;if(confirm("ลบความคิดเห็นนี้?"))try{await d(Number(E.dataset.id)),(w=m.querySelector(`[data-comment-id="${E.dataset.id}"]`))==null||w.remove(),await x()}catch($){S("ลบไม่สำเร็จ: "+pe($),"error")}})})})}),c.querySelectorAll(".sann-toggle-btn").forEach(I=>{I.addEventListener("click",async()=>{I.disabled=!0;try{await l(Number(I.dataset.id),{isActive:I.dataset.active!=="true"}),await x()}catch{S("บันทึกไม่สำเร็จ","error"),I.disabled=!1}})}),c.querySelectorAll(".sann-edit-btn").forEach(I=>{I.addEventListener("click",()=>{const R=v.find(A=>A.id===Number(I.dataset.id));R&&y(R)})}),c.querySelectorAll(".sann-del-btn").forEach(I=>{I.addEventListener("click",async()=>{if(confirm(`ลบประกาศ "${I.dataset.title}" ?`)){I.disabled=!0;try{await o(Number(I.dataset.id)),await x()}catch{S("ลบไม่สำเร็จ","error"),I.disabled=!1}}})})},y=(c=null)=>{var M;(M=document.getElementById("sann-modal"))==null||M.remove();const v=document.createElement("div");v.id="sann-modal",v.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4";const O=!!(c!=null&&c.id);v.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 class="font-bold text-gray-800 text-base">${O?"✏️ แก้ไขประกาศ":"➕ สร้างประกาศใหม่"}</h3>
          <button id="sann-modal-close" class="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition">✕</button>
        </div>
        <div class="px-6 py-5 space-y-4">
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">หัวข้อ *</label>
            <input id="sann-title" type="text" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
              value="${u((c==null?void 0:c.title)??"")}" placeholder="ระบุหัวข้อประกาศ"/>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">เนื้อหา</label>
            <textarea id="sann-body" rows="5" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition resize-none"
              placeholder="รายละเอียดประกาศ (ไม่บังคับ)">${u((c==null?void 0:c.body)??"")}</textarea>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">รูปภาพแนบ <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ)</span></label>
            <div id="sann-image-preview" class="${c!=null&&c.file_url?"":"hidden"} mb-2 relative inline-block">
              <img id="sann-image-preview-img" src="${u((c==null?void 0:c.file_url)??"")}" class="max-h-40 rounded-xl border border-gray-200 object-contain" />
              <button type="button" id="sann-image-remove" class="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center shadow hover:bg-red-600 transition">✕</button>
            </div>
            <input id="sann-image-file" type="file" accept="image/*" class="w-full text-xs text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-700 file:text-xs file:font-semibold hover:file:bg-indigo-100 file:cursor-pointer" />
            <p id="sann-image-status" class="text-[11px] text-gray-400 mt-1"></p>
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">ลิงก์วิดีโอ <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ — YouTube/TikTok/Google Drive)</span></label>
            <input id="sann-video-url" type="url" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
              value="${u((c==null?void 0:c.video_url)??"")}" placeholder="วางลิงก์วิดีโอ เช่น https://youtube.com/watch?v=..."/>
            <p class="text-[11px] text-gray-400 mt-1">ผู้เปิดดูจะเห็นวิดีโอเล่นในป๊อบอัพได้เลย</p>
          </div>
          <!-- ประเภทประกาศ (admin เท่านั้นที่เปลี่ยนประเภทได้) -->
          ${s?`
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">ประเภทประกาศ</label>
            <div class="flex gap-2">
              <button type="button" data-type="general" class="sann-type-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${((c==null?void 0:c.ann_type)??"general")==="general"?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-indigo-300"}">📢 ทั่วไป</button>
              <button type="button" data-type="training" class="sann-type-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(c==null?void 0:c.ann_type)==="training"?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}">🎓 อบรม/กิจกรรม</button>
            </div>
          </div>`:""}
          <!-- กลุ่มเป้าหมาย -->
          <div>
            <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">แสดงให้ใครเห็น</label>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-audience="all" class="sann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${((c==null?void 0:c.audience)??"all")==="all"?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-indigo-300"}">👥 ทั้งหมด</button>
              <button type="button" data-audience="teacher" class="sann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(c==null?void 0:c.audience)==="teacher"?"bg-sky-600 text-white border-sky-600":"bg-white text-gray-600 border-gray-200 hover:border-sky-300"}">👩‍🏫 ครูเท่านั้น</button>
              <button type="button" data-audience="student" class="sann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(c==null?void 0:c.audience)==="student"?"bg-teal-600 text-white border-teal-600":"bg-white text-gray-600 border-gray-200 hover:border-teal-300"}">🎒 นักเรียนเท่านั้น</button>
              <button type="button" data-audience="futsal_player" class="sann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${(c==null?void 0:c.audience)==="futsal_player"?"bg-pink-600 text-white border-pink-600":"bg-white text-gray-600 border-gray-200 hover:border-pink-300"}">⚽ นักกีฬาฟุตซอล</button>
            </div>
          </div>
          <!-- เจาะจงเฉพาะบุคคล -->
          <div class="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3">
            <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">🎯 เจาะจงเฉพาะบุคคล <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ — ไม่เลือกใครเลย = แสดงตามกลุ่มเป้าหมายด้านบนตามปกติ)</span></p>
            <div>
              <label class="block text-[11px] font-medium text-gray-500 mb-1">เจาะจงครู (รหัสหรือชื่อ)</label>
              <div id="sann-target-teachers-chips" class="mb-2"></div>
              <div id="sann-target-teachers-wrap"></div>
            </div>
            <div>
              <label class="block text-[11px] font-medium text-gray-500 mb-1">เจาะจงนักเรียน (รหัสหรือชื่อ)</label>
              <div id="sann-target-students-chips" class="mb-2"></div>
              <div id="sann-target-students-wrap"></div>
            </div>
          </div>
          <!-- Training fields (แสดงเมื่อเลือก อบรม) -->
          <div id="sann-training-fields" class="${(c==null?void 0:c.ann_type)==="training"?"":"hidden"} space-y-3 bg-violet-50 rounded-2xl p-4 border border-violet-100">
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1">📍 สถานที่ *</label>
              <input id="sann-event-location" type="text" placeholder="เช่น ห้องประชุม 1" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
                value="${u((c==null?void 0:c.event_location)??"")}"/>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1.5">📅 วันและคาบ *</label>
              <div id="sann-sessions-list" class="space-y-2">
                ${Da("sann",0,(c==null?void 0:c.event_date)??"",(c==null?void 0:c.event_periods)??[])}
              </div>
              ${O?'<div id="sann-add-session" class="hidden"></div>':`<button type="button" id="sann-add-session"
                class="w-full mt-2 py-2 border border-dashed border-violet-300 text-violet-600 text-xs font-semibold rounded-xl hover:bg-violet-50 transition">
                ＋ เพิ่มวันอบรม
              </button>`}
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1.5">🔍 เงื่อนไขการมองเห็น</label>
              <div class="flex gap-2">
                <button type="button" data-filter="all" class="sann-filter-btn flex-1 py-2 rounded-xl text-xs font-semibold border transition
                  ${((c==null?void 0:c.schedule_filter)??"all")==="all"?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}">
                  ว่างทุกคาบที่ระบุ
                </button>
                <button type="button" data-filter="any" class="sann-filter-btn flex-1 py-2 rounded-xl text-xs font-semibold border transition
                  ${((c==null?void 0:c.schedule_filter)??"all")==="any"?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}">
                  ว่างอย่างน้อย 1 คาบ
                </button>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between pt-1 gap-2 flex-wrap">
            <button type="button" id="sann-active-toggle" data-on="${(c==null?void 0:c.is_active)!==!1?"true":"false"}"
              onclick="const on=this.dataset.on==='true';this.dataset.on=on?'false':'true';this.className='px-4 py-2 rounded-xl text-sm font-semibold border transition '+(on?'border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100':'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100');this.textContent=on?'○ ปิดอยู่':'● แสดงให้ครูเห็น'"
              class="px-4 py-2 rounded-xl text-sm font-semibold border transition ${(c==null?void 0:c.is_active)!==!1?"border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100":"border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100"}">
              ${(c==null?void 0:c.is_active)!==!1?"● แสดงให้ครูเห็น":"○ ปิดอยู่"}
            </button>
            <button type="button" id="sann-pin" data-on="${((c==null?void 0:c.priority)??0)>0?"true":"false"}"
              onclick="const on=this.dataset.on==='true';this.dataset.on=on?'false':'true';this.className='px-4 py-2 rounded-xl text-sm font-semibold border transition '+(on?'border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100':'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100');this.textContent=on?'☆ ปักหมุด':'⭐ ปักหมุด'"
              class="px-4 py-2 rounded-xl text-sm font-semibold border transition ${((c==null?void 0:c.priority)??0)>0?"border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100":"border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100"}">
              ${((c==null?void 0:c.priority)??0)>0?"⭐ ปักหมุด":"☆ ปักหมุด"}
            </button>
          </div>
          <div class="border-t border-gray-100 pt-4">
            <button type="button" id="sann-cal-ref"
              class="w-full px-4 py-2.5 rounded-xl text-sm font-semibold border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition text-left flex items-center gap-2 mb-3">
              📋 <span>อ้างอิงปฏิทินปฏิบัติงาน</span>
              <span class="text-[11px] font-normal text-indigo-400 ml-auto">auto-fill ข้อมูล</span>
            </button>
            <div id="sann-cal-picker" class="hidden mb-3">
              <select id="sann-cal-event-sel"
                class="w-full border border-indigo-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 mb-2">
                <option value="">— เลือกกิจกรรม —</option>
              </select>
              <div id="sann-cal-preview" class="hidden bg-indigo-50 rounded-xl p-3 space-y-1 text-xs text-indigo-800"></div>
              <button type="button" id="sann-cal-fill" class="hidden mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition w-full">
                ใส่ข้อมูลลงฟอร์ม
              </button>
            </div>
          </div>
          <div class="space-y-3">
            <div>
              <button type="button" id="sann-ack" data-on="${c!=null&&c.requires_ack?"true":"false"}"
                onclick="const on=this.dataset.on==='true';this.dataset.on=on?'false':'true';this.className='w-full px-4 py-2.5 rounded-xl text-sm font-semibold border transition text-left '+(on?'border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100':'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100');this.querySelector('span').textContent=on?'🔔 ต้องการการรับทราบจากครูทุกคน':'🔔 ต้องการการรับทราบจากครูทุกคน'"
                class="w-full px-4 py-2.5 rounded-xl text-sm font-semibold border transition text-left ${c!=null&&c.requires_ack?"border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100":"border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100"}">
                <span>🔔 ต้องการการรับทราบจากครูทุกคน</span>
                <p class="text-[11px] font-normal mt-0.5 opacity-70">ครูจะเห็นปุ่ม "กดรับทราบ" และคุณสามารถดูสถิติได้</p>
              </button>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">📅 วันกำหนด / วันสิ้นสุด <span class="text-gray-300 font-normal normal-case">(ไม่บังคับ)</span></label>
              <input id="sann-due" type="date" class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
                value="${(c==null?void 0:c.due_date)??""}"/>
            </div>
          </div>
        </div>
        <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button id="sann-modal-cancel" class="px-5 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-100 transition font-medium">ยกเลิก</button>
          <button id="sann-modal-save" class="px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700 transition shadow-sm">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(v);const P=()=>v.remove();v.querySelector("#sann-modal-close").onclick=P,v.querySelector("#sann-modal-cancel").onclick=P,v.addEventListener("click",_=>{_.target===v&&P()});let D=null,I=null;hn().then(({teachers:_,students:k})=>{document.body.contains(v)&&(D=Sa({wrap:v.querySelector("#sann-target-teachers-wrap"),chipsWrap:v.querySelector("#sann-target-teachers-chips"),teachers:_,value:(c==null?void 0:c.target_teacher_ids)??[]}),I=gs({wrap:v.querySelector("#sann-target-students-wrap"),chipsWrap:v.querySelector("#sann-target-students-chips"),students:k,value:(c==null?void 0:c.target_student_ids)??[]}))});const R=["ประชุมครูประจำเดือน","แจ้งกำหนดส่งแบบฟอร์ม","ขอความร่วมมือ","แจ้งกำหนดการสอบ","แจ้งปฏิทินกิจกรรม"],A=["ขอให้คุณครูทุกท่านรับทราบและดำเนินการภายในวันที่กำหนด","ขอให้คุณครูกรอกแบบฟอร์มและส่งกลับมาที่ฝ่ายทะเบียน","หากมีข้อสงสัยสามารถติดต่อสอบถามได้ที่ฝ่ายวิชาการ"],h=(_,k)=>{const T=document.createElement("div");T.className="mt-1.5 hidden",T.innerHTML=`<p class="text-[11px] text-gray-400 mb-1.5">ตัวอย่าง:</p>
        <div class="flex flex-wrap gap-1.5">
          ${k.map(z=>`<button type="button" class="sann-chip px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg text-[11px] font-medium transition border border-indigo-100" data-val="${z}">${z}</button>`).join("")}
        </div>`,_.parentNode.appendChild(T),_.addEventListener("focus",()=>T.classList.remove("hidden")),_.addEventListener("blur",()=>setTimeout(()=>T.classList.add("hidden"),150)),T.querySelectorAll(".sann-chip").forEach(z=>{z.addEventListener("mousedown",j=>j.preventDefault()),z.addEventListener("click",()=>{_.value.trim()?_.value+=(_.tagName==="TEXTAREA"?`
`:" ")+z.dataset.val:_.value=z.dataset.val,_.focus()})})};h(v.querySelector("#sann-title"),R),h(v.querySelector("#sann-body"),A);let g=(c==null?void 0:c.file_url)??null;const m=v.querySelector("#sann-image-status"),E=v.querySelector("#sann-image-preview"),w=v.querySelector("#sann-image-preview-img");v.querySelector("#sann-image-file").addEventListener("change",async _=>{var T;const k=(T=_.target.files)==null?void 0:T[0];if(k){m.textContent="กำลังอัปโหลด...";try{g=await ks(k),w.src=g,E.classList.remove("hidden"),m.textContent="อัปโหลดสำเร็จ ✅"}catch(z){m.textContent="อัปโหลดไม่สำเร็จ: "+pe(z)}_.target.value=""}}),v.querySelector("#sann-image-remove").addEventListener("click",()=>{g=null,E.classList.add("hidden"),m.textContent=""});let $=[];v.querySelector("#sann-cal-ref").addEventListener("click",async()=>{const _=v.querySelector("#sann-cal-picker");if(!_.classList.contains("hidden")){_.classList.add("hidden");return}_.classList.remove("hidden");const k=v.querySelector("#sann-cal-event-sel");if(k.options.length<=1)try{const{getWorkCalendarEvents:T,getSystemConfig:z}=await he(async()=>{const{getWorkCalendarEvents:W,getSystemConfig:ae}=await import("./api-BBfYwJPH.js").then(X=>X.e$);return{getWorkCalendarEvents:W,getSystemConfig:ae}},__vite__mapDeps([0,1,2,3]));let j=new Date().getFullYear()+543,F=1;try{const W=await z();j=W.academicYear??W.academic_year??j,F=W.semester??F}catch{}$=await T(j,F);const U={inspection:"🔍",deadline:"⏰",meeting:"📅",other:"📌"};$.forEach(W=>{const ae=document.createElement("option");ae.value=W.id;const X=W.event_type==="inspection"&&W.round_number?` ครั้งที่ ${W.round_number}`:"",q=new Date(W.event_date+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"short"});ae.textContent=`${U[W.event_type]??"📌"}${X} ${W.label} (${q})`,k.appendChild(ae)})}catch(T){k.innerHTML=`<option>โหลดไม่สำเร็จ: ${T.message}</option>`}}),v.querySelector("#sann-cal-event-sel").addEventListener("change",()=>{const _=+v.querySelector("#sann-cal-event-sel").value,k=$.find(U=>U.id===_),T=v.querySelector("#sann-cal-preview"),z=v.querySelector("#sann-cal-fill");if(!k){T.classList.add("hidden"),z.classList.add("hidden");return}const j=(k.work_calendar_items||[]).sort((U,W)=>U.sort_order-W.sort_order),F=new Date(k.event_date+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"});T.innerHTML=`<p class="font-semibold">${k.label}</p>
        <p class="text-indigo-600">📅 ${F}${k.event_type==="inspection"&&k.round_number?` · ครั้งที่ ${k.round_number}`:""}</p>
        ${k.description?`<p>${k.description}</p>`:""}
        ${j.length?`<ul class="mt-1 space-y-0.5">${j.map(U=>`<li>☑ ${U.item_label}</li>`).join("")}</ul>`:""}`,T.classList.remove("hidden"),z.classList.remove("hidden")}),v.querySelector("#sann-cal-fill").addEventListener("click",()=>{const _=+v.querySelector("#sann-cal-event-sel").value,k=$.find(U=>U.id===_);if(!k)return;const T=(k.work_calendar_items||[]).sort((U,W)=>U.sort_order-W.sort_order),z=new Date(k.event_date+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"}),j=k.event_type==="inspection"&&k.round_number?` ครั้งที่ ${k.round_number}`:"";v.querySelector("#sann-title").value=k.label+(j?` (${j.trim()})`:"");const F=[];k.description&&F.push(k.description),T.length&&(F.push("สิ่งที่ต้องเตรียม:"),T.forEach(U=>F.push(`• ${U.item_label}`))),F.push(`กำหนดวันที่: ${z}`),v.querySelector("#sann-body").value=F.join(`
`),k.event_date&&(v.querySelector("#sann-due").value=k.event_date),v.querySelector("#sann-cal-picker").classList.add("hidden")}),v.querySelectorAll(".sann-type-btn").forEach(_=>{_.addEventListener("click",()=>{const k=_.dataset.type;v.querySelectorAll(".sann-type-btn").forEach(T=>{const z=T.dataset.type==="training";T.className=`sann-type-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${T.dataset.type===k?z?"bg-violet-600 text-white border-violet-600":"bg-indigo-600 text-white border-indigo-600":z?"bg-white text-gray-600 border-gray-200 hover:border-violet-300":"bg-white text-gray-600 border-gray-200 hover:border-indigo-300"}`}),v.querySelector("#sann-training-fields").classList.toggle("hidden",k!=="training")})});const L=_=>_==="teacher"?"bg-sky-600 text-white border-sky-600":_==="student"?"bg-teal-600 text-white border-teal-600":"bg-indigo-600 text-white border-indigo-600",N=_=>_==="teacher"?"hover:border-sky-300":_==="student"?"hover:border-teal-300":"hover:border-indigo-300";v.querySelectorAll(".sann-audience-btn").forEach(_=>{_.addEventListener("click",()=>{v.querySelectorAll(".sann-audience-btn").forEach(k=>{k.className=`sann-audience-btn flex-1 py-2 rounded-xl text-sm font-semibold border transition ${k.dataset.audience===_.dataset.audience?L(k.dataset.audience):`bg-white text-gray-600 border-gray-200 ${N(k.dataset.audience)}`}`})})}),gn(v,"sann"),v.querySelectorAll(".sann-filter-btn").forEach(_=>{_.addEventListener("click",()=>{v.querySelectorAll(".sann-filter-btn").forEach(k=>{k.className=`sann-filter-btn flex-1 py-2 rounded-xl text-xs font-semibold border transition ${k.dataset.filter===_.dataset.filter?"bg-violet-600 text-white border-violet-600":"bg-white text-gray-600 border-gray-200 hover:border-violet-300"}`})})}),v.querySelector("#sann-modal-save").addEventListener("click",async()=>{var K,se;const _=v.querySelector("#sann-title").value.trim();if(!_){S("กรุณากรอกหัวข้อ","warning");return}const k=v.querySelector("#sann-body").value.trim()||null,T=v.querySelector("#sann-active-toggle").dataset.on==="true",z=v.querySelector("#sann-pin").dataset.on==="true"?1:0,j=v.querySelector("#sann-ack").dataset.on==="true",F=v.querySelector("#sann-due").value||null,U=v.querySelector(".sann-type-btn.bg-violet-600")||(c==null?void 0:c.ann_type)==="training"?"training":"general",W=((K=v.querySelector(".sann-audience-btn.text-white"))==null?void 0:K.dataset.audience)??(c==null?void 0:c.audience)??"all",ae=v.querySelector("#sann-video-url").value.trim()||null,X=U==="training"&&v.querySelector("#sann-event-location").value.trim()||null,q=((se=v.querySelector(".sann-filter-btn.bg-violet-600"))==null?void 0:se.dataset.filter)??(c==null?void 0:c.schedule_filter)??"all",V=(D==null?void 0:D.getValue())??(c==null?void 0:c.target_teacher_ids)??[],ne=(I==null?void 0:I.getValue())??(c==null?void 0:c.target_student_ids)??[];if(U==="training"){if(!X){S("กรุณาระบุสถานที่","warning");return}const re=xn(v,"sann");for(const me of re){if(!me.date){S("กรุณาระบุวันที่ให้ครบทุกช่วง","warning");return}if(!me.periods.length){S("กรุณาเลือกอย่างน้อย 1 คาบในทุกช่วง","warning");return}}const xe=v.querySelector("#sann-modal-save");xe.disabled=!0,xe.textContent="กำลังบันทึก...";try{O?await l(c.id,{title:_,body:k,isActive:T,priority:z,requiresAck:j,dueDate:F,annType:U,eventDate:re[0].date,eventPeriods:re[0].periods,eventLocation:X,scheduleFilter:q,fileUrl:g,videoUrl:ae,audience:W,targetTeacherIds:V,targetStudentIds:ne}):re.length>1?(await Promise.all(re.map(me=>r({title:_,body:k,isActive:T,priority:z,teacherId:e.id,creatorRole:a,requiresAck:j,dueDate:F,annType:U,eventDate:me.date,eventPeriods:me.periods,eventLocation:X,scheduleFilter:q,fileUrl:g,videoUrl:ae,audience:W,targetTeacherIds:V,targetStudentIds:ne}))),S(`สร้าง ${re.length} ประกาศสำเร็จ ✅`,"success")):(await r({title:_,body:k,isActive:T,priority:z,teacherId:e.id,creatorRole:a,requiresAck:j,dueDate:F,annType:U,eventDate:re[0].date,eventPeriods:re[0].periods,eventLocation:X,scheduleFilter:q,fileUrl:g,videoUrl:ae,audience:W,targetTeacherIds:V,targetStudentIds:ne}),S("บันทึกสำเร็จ ✅","success")),P(),await x()}catch(me){S("บันทึกไม่สำเร็จ: "+pe(me),"error");const $e=v.querySelector("#sann-modal-save");$e.disabled=!1,$e.textContent="บันทึก"}return}const H=v.querySelector("#sann-modal-save");H.disabled=!0,H.textContent="กำลังบันทึก...";try{O?await l(c.id,{title:_,body:k,isActive:T,priority:z,requiresAck:j,dueDate:F,annType:U,fileUrl:g,videoUrl:ae,audience:W,targetTeacherIds:V,targetStudentIds:ne}):await r({title:_,body:k,isActive:T,priority:z,teacherId:e.id,creatorRole:a,requiresAck:j,dueDate:F,annType:U,fileUrl:g,videoUrl:ae,audience:W,targetTeacherIds:V,targetStudentIds:ne}),!O&&T&&fn(_,k,W),S("บันทึกสำเร็จ ✅","success"),P(),await x()}catch(re){S("บันทึกไม่สำเร็จ: "+pe(re),"error"),H.disabled=!1,H.textContent="บันทึก"}})};(C=document.getElementById("sann-create-btn"))==null||C.addEventListener("click",()=>y(null)),await x()}async function _n(){var l;Se("role-permissions"),document.getElementById("page-title").textContent="สิทธิ์บทบาท";const e=[{key:"dept_head",label:"หัวหน้ากลุ่มสาระ"},{key:"religion_group_head",label:"หัวหน้ากลุ่ม (ศาสนา)"},{key:"registrar_samai",label:"ทะเบียน (สามัญ)"},{key:"registrar_religion",label:"ทะเบียน (ศาสนา)"},{key:"registrar_pvch",label:"ทะเบียน (ปวช)"},{key:"academic_samai",label:"วิชาการ (สามัญ)"},{key:"academic_religion",label:"วิชาการ (ศาสนา)"},{key:"academic_pvch",label:"วิชาการ (ปวช)"},{key:"house_color_admin",label:"ผู้ดูแลสีนักเรียน/กีฬาสี"},{key:"classroom_leaders_admin",label:"ผู้ดูแลหัวหน้า/รองหัวหน้า"}],s=[{group:"📢 ประกาศ",features:[{key:"announce_create",label:"สร้างประกาศ"},{key:"announce_manage",label:"แก้ไข/ลบประกาศ"}]},{group:"📚 วิชาการ",features:[{key:"lang_config",label:"ตั้งค่าคำอธิบายฯ"},{key:"menu_curriculum",label:"หลักสูตรแกนกลาง"},{key:"menu_subjects",label:"รายวิชา"},{key:"menu_departments",label:"กลุ่มสาระ"},{key:"manage_religion_groups",label:"จัดการกลุ่มวิชาศาสนา"},{key:"menu_score_config",label:"คอลัมน์คะแนน"},{key:"menu_life_skill",label:"คะแนนทักษะชีวิต"},{key:"menu_reading",label:"คะแนนการอ่าน"},{key:"menu_prayer",label:"บันทึกละหมาด"}]},{group:"📋 ทะเบียน/บุคลากร",features:[{key:"menu_students",label:"นักเรียน"},{key:"menu_homeroom",label:"ครูที่ปรึกษา"},{key:"menu_holidays",label:"วันหยุด"},{key:"menu_periods",label:"คาบเรียน"},{key:"menu_classrooms",label:"ห้องเรียน"},{key:"menu_house_colors",label:"สีนักเรียน"},{key:"menu_sports_admin",label:"ระบบกีฬาสี"},{key:"menu_classroom_leaders",label:"จัดการหัวหน้า/รองหัวหน้า"}]},{group:"🔍 นิเทศ/ติดตาม",features:[{key:"work_calendar",label:"ปฏิทินปฏิบัติงาน"}]}];s.flatMap(o=>o.features),_e(`<div class="animate-fade">
    <div class="mb-6">
      <p class="text-xs text-gray-400 mt-0.5">กำหนดว่าแต่ละบทบาทสามารถเข้าถึงเมนูใดใน Supervisor mode — บันทึกทันทีเมื่อกด toggle</p>
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="perm-loading" class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`);let t={};try{t=await pr()}catch{}const r=(l=document.querySelector("#perm-loading"))==null?void 0:l.closest(".bg-white");r&&(r.innerHTML=`
    <div class="overflow-x-auto">
      <table class="w-full text-sm border-collapse">
        <thead>
          <tr class="bg-gray-50 border-b border-gray-100">
            <th class="px-5 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50 z-10 w-44">ฟีเจอร์</th>
            ${e.map(o=>`<th class="px-3 py-3.5 text-center text-xs font-bold text-gray-600 min-w-[80px]">${o.label}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${s.map(o=>`
            <tr class="bg-indigo-50/50 border-y border-indigo-100">
              <td colspan="${e.length+1}" class="px-5 py-2 text-xs font-bold text-indigo-600 uppercase tracking-wider sticky left-0">${o.group}</td>
            </tr>
            ${o.features.map(p=>`
              <tr class="hover:bg-gray-50 border-b border-gray-50 transition-colors">
                <td class="px-5 py-3 font-medium text-gray-700 text-sm sticky left-0 bg-white">${p.label}</td>
                ${e.map(n=>{var d;const i=((d=t[n.key])==null?void 0:d[p.key])??!1;return`<td class="px-3 py-3 text-center">
                    <button type="button"
                      class="perm-toggle relative inline-flex w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none
                        ${i?"bg-emerald-500":"bg-gray-300"}"
                      data-position="${n.key}" data-feature="${p.key}" data-on="${i}">
                      <span class="inline-block w-4 h-4 transform bg-white rounded-full shadow-sm transition-transform duration-200 mt-0.5 ml-0.5"
                        style="transform:translateX(${i?"20":"0"}px)"></span>
                    </button>
                  </td>`}).join("")}
              </tr>`).join("")}
          `).join("")}
        </tbody>
      </table>
    </div>
    <div class="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-400">
      <span>💡</span>
      <span>ครูต้องล็อกอินใหม่เพื่อให้สิทธิ์มีผล · สิทธิ์เมนูต่างๆจะแสดงใน Supervisor mode ของบทบาทนั้น</span>
    </div>`,r.querySelectorAll(".perm-toggle").forEach(o=>{o.addEventListener("click",async()=>{const p=o.dataset.position,n=o.dataset.feature,i=o.dataset.on==="true",d=!i;o.disabled=!0;try{await mr(p,n,d),o.dataset.on=String(d),o.className=`perm-toggle relative inline-flex w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none ${d?"bg-emerald-500":"bg-gray-300"}`,o.querySelector("span").style.transform=`translateX(${d?"20":"0"}px)`,t[p]||(t[p]={}),t[p][n]=d,S(`${d?"เปิด":"ปิด"}สิทธิ์สำเร็จ`,"success")}catch{S("บันทึกไม่สำเร็จ","error")}o.disabled=!1})}))}async function $n(){Se("house-colors"),document.getElementById("page-title").textContent="จัดการสีนักเรียน";let e=[],s=[],t=[],r="สามัญ",l="",o="",p="",n="",i="";const d=_=>{if(!_)return null;const k=_.match(/^(ม\.\d+|ปวช\.\d+|PR\s*\d+|อก\.\d+|อป\.\d+)/i);return k?k[1].replace(/^(PR)\s*(\d+)$/i,"PR $2").trim():null},a=_=>_?/^(PR|อก\.|อป\.)/i.test(_)?"ศาสนา":/^ปวช\./i.test(_)?"ปวช":"สามัญ":"สามัญ",u={สามัญ:["ม.1","ม.2","ม.3","ม.4","ม.5","ม.6"],ศาสนา:["PR 1","อก.1","อก.2","อก.3","อป.1","อป.2","อป.3"],ปวช:["ปวช.1","ปวช.2","ปวช.3","อก.ปวช.1","อก.ปวช.2","อก.ปวช.3"]},f=_=>{const k=_==="ศาสนา";return[...new Set(t.map(T=>k?T.religion_room:T.main_room).filter(Boolean))].filter(T=>a(T)===_).sort((T,z)=>T.localeCompare(z,"th"))},x=_=>{const k=f(_),T=[...new Set(k.map(j=>d(j)).filter(Boolean))],z=u[_]||[];return[...new Set([...z,...T])].sort((j,F)=>j.localeCompare(F,"th"))},y=async()=>{[e,s,t]=await Promise.all([Mr(),ze(),$t()])},b=(_,k="w-3.5 h-3.5")=>`<span class="inline-block ${k} rounded-full flex-shrink-0" style="background:${_}"></span>`,C=_=>e.find(k=>k.name===_),c=_=>t.filter(k=>k.house_color===_).length,v=()=>t.filter(_=>!_.house_color).length,O=_=>{let k=document.getElementById("hc-print-roster-styles");k||(k=document.createElement("style"),k.id="hc-print-roster-styles",document.head.appendChild(k)),k.textContent=`
      @media screen {
        #hc-print-roster-area {
          position: fixed !important;
          inset: 0 !important;
          z-index: 9000 !important;
          background-color: rgba(15, 23, 42, 0.85) !important;
          backdrop-filter: blur(4px) !important;
          overflow-y: auto !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          padding: 32px 16px !important;
        }
        .preview-sheet-wrap {
          background: white !important;
          color: black !important;
          width: 100% !important;
          max-width: 800px !important;
          padding: 40px !important;
          border-radius: 16px !important;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
          margin-top: 60px !important;
          font-family: Sarabun, sans-serif !important;
        }
        .preview-controls {
          position: fixed !important;
          top: 16px !important;
          display: flex !important;
          gap: 12px !important;
          z-index: 9001 !important;
          background: rgba(255, 255, 255, 0.1) !important;
          backdrop-filter: blur(8px) !important;
          padding: 8px 16px !important;
          border-radius: 16px !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1) !important;
        }
        .preview-btn-print {
          background: #4f46e5 !important;
          color: white !important;
          font-weight: bold !important;
          font-size: 14px !important;
          padding: 8px 16px !important;
          border-radius: 12px !important;
          transition: all 0.2s !important;
          cursor: pointer !important;
        }
        .preview-btn-print:hover {
          background: #4338ca !important;
        }
        .preview-btn-close {
          background: #ef4444 !important;
          color: white !important;
          font-weight: bold !important;
          font-size: 14px !important;
          padding: 8px 16px !important;
          border-radius: 12px !important;
          transition: all 0.2s !important;
          cursor: pointer !important;
        }
        .preview-btn-close:hover {
          background: #dc2626 !important;
        }
      }
      @media print {
        body > * { display: none !important; }
        #hc-print-roster-area {
          display: block !important;
          position: absolute !important;
          left: 0 !important; top: 0 !important;
          width: 100% !important;
          padding: 0 !important; margin: 0 !important;
          background: white !important;
          color: black !important;
          font-family: Sarabun, sans-serif !important;
        }
        #hc-print-roster-area * { visibility: visible !important; }
        .preview-controls { display: none !important; }
        .preview-sheet-wrap {
          padding: 0 !important;
          margin: 0 !important;
          box-shadow: none !important;
          border-radius: 0 !important;
          max-width: 100% !important;
        }
      }
      .roster-page-block {
        display: block !important;
        page-break-before: always !important;
        break-before: page !important;
        page-break-inside: avoid;
      }
      .roster-page-block:first-child {
        page-break-before: auto !important;
        break-before: auto !important;
      }
      .roster-title {
        font-size: 18px;
        font-weight: bold;
        text-align: center;
        margin-bottom: 15px;
      }
      .roster-table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 30px;
      }
      .roster-table th, .roster-table td {
        border: 1px solid #000000 !important;
        padding: 8px 10px !important;
        vertical-align: middle;
      }
      .roster-table th {
        background-color: #f3f4f6 !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        font-size: 12px;
        font-weight: bold;
      }
      .roster-table td {
        font-size: 12px;
      }
      .stu-info-wrap {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .stu-img {
        width: 40px;
        height: 52px;
        border-radius: 6px;
        border: 1px solid #ccc;
        object-fit: cover;
      }
      .stu-img-placeholder {
        width: 40px;
        height: 52px;
        border-radius: 6px;
        border: 1px solid #ccc;
        background: #f3f4f6;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        color: #9ca3af;
      }
      .stu-details {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .stu-name {
        font-size: 12px;
        font-weight: bold;
      }
      .stu-meta {
        font-size: 10px;
        color: #4b5563;
      }
      .color-badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-weight: 600;
      }
      .color-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        border: 1px solid #000;
      }
    `;const T=document.createElement("div");T.id="hc-print-roster-area",document.body.appendChild(T);const z=r==="ศาสนา",j=new Map;_.forEach(W=>{const ae=(z?W.religion_room:W.main_room)||"ไม่มีห้องเรียน";j.has(ae)||j.set(ae,[]),j.get(ae).push(W)});const F=Array.from(j.keys()).sort((W,ae)=>W.localeCompare(ae,"th"));let U="";F.forEach((W,ae)=>{const q=j.get(W).sort((H,K)=>(H.student_code||"").localeCompare(K.student_code||""));let V="ใบรายชื่อนักเรียน";p&&(p==="__none__"?V+=" (ไม่มีสี)":V+=` กลุ่มสี${p}`),V+=` ห้อง ${W}`,n&&(V+=` (${n})`);const ne=q.map((H,K)=>{const se=C(H.house_color),re=se?`<span class="color-badge" style="color: ${se.color_hex}">
               สี${H.house_color}
             </span>`:'<span style="color: #9ca3af;">— ไม่มีสี —</span>',xe=H.image_url?`<img src="${H.image_url}" class="stu-img" onError="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
             <div class="stu-img-placeholder" style="display:none;">👤</div>`:'<div class="stu-img-placeholder">👤</div>';return`
          <tr>
            <td style="text-align: center; width: 45px;">${K+1}</td>
            <td>
              <div class="stu-info-wrap">
                ${xe}
                <div class="stu-details">
                  <div class="stu-name">${Y(H.full_name)}</div>
                  <div class="stu-meta">รหัส: ${Y(H.student_code||"—")} | สามัญ: ${Y(H.main_room||"—")} | ศาสนา: ${Y(H.religion_room||"—")}</div>
                </div>
              </div>
            </td>
            <td style="width: 110px; text-align: center;">${re}</td>
            <td style="width: 80px; text-align: center; font-weight: bold;">${Y(H.sports_shirt_size||"")}</td>
            <td style="width: 120px;"></td>
          </tr>
        `}).join("");U+=`
        <div class="roster-page-block">
          <div class="roster-title">${Y(V)}</div>
          <table class="roster-table">
            <thead>
              <tr>
                <th style="width: 45px;">เลขที่</th>
                <th>ข้อมูลนักเรียน</th>
                <th style="width: 110px;">สีนักเรียน</th>
                <th style="width: 80px;">ไซส์เสื้อ</th>
                <th style="width: 120px;">หมายเหตุ</th>
              </tr>
            </thead>
            <tbody>
              ${ne}
            </tbody>
          </table>
        </div>
      `}),T.innerHTML=`
      <div class="preview-controls">
        <button class="preview-btn-print" id="hc-btn-confirm-print">🖨️ สั่งพิมพ์ / บันทึก PDF</button>
        <button class="preview-btn-close" id="hc-btn-close-preview">✕ ปิดหน้าต่าง</button>
      </div>
      <div class="preview-sheet-wrap">
        ${U}
      </div>
    `,T.querySelector("#hc-btn-confirm-print").onclick=()=>{window.print()},T.querySelector("#hc-btn-close-preview").onclick=()=>{T.remove()}},P=()=>s.find(_=>_.position==="house_color_admin"),D=(_,k)=>{const z=(k?e.filter(j=>j.gender===k):e).map(j=>`<option value="${Y(j.name)}" ${j.name===_?"selected":""}>สี${Y(j.name)}</option>`).join("");return`<option value="" ${_?"":"selected"}>— ไม่มีสี —</option>`+z},I=()=>{const _=i.toLowerCase(),k=r==="ศาสนา";return t.filter(T=>{var j,F;const z=k?T.religion_room:T.main_room;return!(!z||o&&z!==o||l&&!o&&d(z)!==l||!l&&!o&&a(z)!==r||p==="__none__"&&T.house_color||p&&p!=="__none__"&&T.house_color!==p||n&&T.gender!==n||_&&!((j=T.full_name)!=null&&j.toLowerCase().includes(_))&&!((F=T.student_code)!=null&&F.toLowerCase().includes(_))&&!z.toLowerCase().includes(_))})},R=_=>_?"hc-chip px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition cursor-pointer select-none shadow-sm":"hc-chip px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer select-none hover:shadow-sm",A=()=>{const _=e.filter(U=>U.gender==="ชาย"),k=e.filter(U=>U.gender==="หญิง"),T=v(),z=U=>{const W=p===U.name,ae=c(U.name);return`<button class="${R(W)}" data-color="${Y(U.name)}"
               style="${W?`border-color:${U.color_hex};color:${U.color_hex};background:${U.color_hex}18`:`border-color:${U.color_hex}55;color:#374151`}">
        ${b(U.color_hex)} สี${Y(U.name)}
        <span class="ml-1 font-bold" style="color:${U.color_hex}">${ae}</span>
      </button>`},j=p==="__none__",F=`<button class="${R(j)}" data-color="__none__"
               style="${j?"border-color:#9ca3af;color:#6b7280;background:#f3f4f6":"border-color:#e5e7eb;color:#6b7280"}">
        <span class="inline-block w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0"></span>
        ไม่มีสี <span class="ml-1 font-bold text-gray-500">${T}</span>
      </button>`;return`
      <div class="space-y-2">
        <div class="flex flex-wrap gap-2 items-center">
          <span class="text-xs font-semibold text-blue-600 mr-1">👦 ชาย</span>
          ${_.map(z).join("")}
        </div>
        <div class="flex flex-wrap gap-2 items-center">
          <span class="text-xs font-semibold text-pink-500 mr-1">👧 หญิง</span>
          ${k.map(z).join("")}
          ${F}
        </div>
      </div>`},h=()=>{const _=I();if(!_.length)return'<tr><td colspan="6" class="text-center py-10 text-gray-400 text-sm">ไม่พบนักเรียน</td></tr>';const k=r==="ศาสนา";return _.map(T=>{const z=C(T.house_color),j=z?`<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white" style="background:${z.color_hex}">
             ${b(z.color_hex,"w-2.5 h-2.5")} ${Y(T.house_color)}
           </span>`:'<span class="text-xs text-gray-400">—</span>',F=z?`background:${z.color_hex}12`:"",U=k?T.religion_room:T.main_room,W=T.image_url?`<img src="${T.image_url}" class="w-8 h-10 rounded object-cover border border-gray-200" onError="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
           <div class="w-8 h-10 rounded bg-gray-100 border border-gray-200 flex items-center justify-center text-xs text-gray-400 font-bold" style="display:none;">👤</div>`:'<div class="w-8 h-10 rounded bg-gray-100 border border-gray-200 flex items-center justify-center text-xs text-gray-400 font-bold">👤</div>';return`<tr class="transition border-b border-gray-100 last:border-0" style="${F}">
        <td class="px-4 py-2.5 text-xs font-mono text-gray-400">${Y(T.student_code??"")}</td>
        <td class="px-4 py-2.5 text-sm font-medium text-gray-800">
          <div class="flex items-center gap-3">
            ${W}
            <div>${Y(T.full_name)}</div>
          </div>
        </td>
        <td class="px-4 py-2.5 text-xs text-gray-500">${Y(U??"—")}</td>
        <td class="px-4 py-2.5 text-xs text-gray-500">${Y(T.gender??"—")}</td>
        <td class="px-4 py-2.5">${j}</td>
        <td class="px-4 py-2.5">
          <select class="hc-color-sel text-xs border border-gray-200 rounded-lg px-2 py-1.5
                         focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
                  data-sid="${T.id}" data-current="${Y(T.house_color??"")}">
            ${D(T.house_color,T.gender)}
          </select>
        </td>
      </tr>`}).join("")},g=()=>{const _=P(),k=I().length;_e(`<div class="space-y-5 animate-fade">
      <!-- Header -->
      <div class="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p class="text-xs text-gray-400 mt-0.5">
            ${_?`ผู้รับผิดชอบ: <span class="font-medium text-gray-600">${Y(_.full_name)}</span>`:'<span class="text-amber-500">⚠️ ยังไม่ระบุผู้รับผิดชอบ — กำหนดในหน้าแก้ไขข้อมูลครู (บทบาทพิเศษ)</span>'}
          </p>
        </div>
        <div class="text-right text-xs text-gray-400">
          <p>นักเรียนทั้งหมด <span class="font-bold text-gray-700">${t.length}</span> คน</p>
          <p>ยังไม่ระบุสี <span class="font-bold text-amber-600">${v()}</span> คน</p>
        </div>
      </div>

      <!-- Color chips -->
      <div class="bg-white rounded-2xl border border-gray-200 p-4">
        ${A()}
        ${p?'<button id="hc-clear-filter" class="mt-3 text-xs text-indigo-600 hover:text-indigo-800 font-medium">✕ ล้างตัวกรอง</button>':""}
      </div>

      <!-- Search + filter bar -->
      <div class="flex flex-wrap gap-3 items-center">
        <input id="hc-search" type="text" placeholder="ค้นหาชื่อ รหัส ห้อง..."
          value="${Y(i)}"
          class="flex-1 min-w-[180px] border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                 focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        <select id="hc-filter-category" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="สามัญ" ${r==="สามัญ"?"selected":""}>สามัญ</option>
          <option value="ศาสนา" ${r==="ศาสนา"?"selected":""}>ศาสนา</option>
          <option value="ปวช" ${r==="ปวช"?"selected":""}>ปวช</option>
        </select>
        <select id="hc-filter-level" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <!-- เติมแบบไดนามิก -->
        </select>
        <select id="hc-filter-class" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">-- เลือกห้องเรียน --</option>
        </select>
        <select id="hc-filter-gender" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">ทุกเพศ</option>
          <option value="ชาย" ${n==="ชาย"?"selected":""}>👦 ชาย</option>
          <option value="หญิง" ${n==="หญิง"?"selected":""}>👧 หญิง</option>
        </select>
        <span class="text-xs text-gray-400">พบ <b class="text-gray-700">${k}</b> คน</span>
        <button id="hc-print-roster-btn"
          class="ml-auto px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white
                 transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
          ${k===0?"disabled":""}>
          🖨️ พิมพ์ใบรายชื่อ (${k})
        </button>
        <button id="hc-clear-colors-btn"
          class="px-4 py-2 rounded-xl text-sm font-medium border border-red-200 text-red-500
                 hover:bg-red-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
          ${k===0?"disabled":""}>
          🗑️ ล้างสี (${k})
        </button>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 text-xs text-gray-500 uppercase border-b border-gray-200">
            <tr>
              <th class="px-4 py-3 text-left">รหัส</th>
              <th class="px-4 py-3 text-left">ชื่อ-สกุล</th>
              <th class="px-4 py-3 text-left">ห้อง</th>
              <th class="px-4 py-3 text-left">เพศ</th>
              <th class="px-4 py-3 text-left">สีปัจจุบัน</th>
              <th class="px-4 py-3 text-left">เปลี่ยนสี</th>
            </tr>
          </thead>
          <tbody id="hc-tbody">${h()}</tbody>
        </table>
      </div>
    </div>`),M()},m=()=>{const _=document.getElementById("hc-tbody");_&&(_.innerHTML=h()),$();const k=I().length;document.querySelectorAll(".text-xs.text-gray-400").forEach(j=>{j.textContent.includes("พบ")&&(j.innerHTML=`พบ <b class="text-gray-700">${k}</b> คน`)});const T=document.getElementById("hc-print-roster-btn");T&&(T.disabled=k===0,T.textContent=`🖨️ พิมพ์ใบรายชื่อ (${k})`);const z=document.getElementById("hc-clear-colors-btn");z&&(z.disabled=k===0,z.textContent=`🗑️ ล้างสี (${k})`)},E=()=>{var k;const _=document.querySelector(".bg-white.rounded-2xl.border.border-gray-200.p-4");_&&(_.innerHTML=A()+(p?'<button id="hc-clear-filter" class="mt-3 text-xs text-indigo-600 hover:text-indigo-800 font-medium">✕ ล้างตัวกรอง</button>':"")),w(),(k=document.getElementById("hc-clear-filter"))==null||k.addEventListener("click",()=>{p="",E(),m()})},w=()=>{document.querySelectorAll(".hc-chip").forEach(_=>{_.addEventListener("click",()=>{const k=_.dataset.color;p=p===k?"":k,E(),m()})})},$=()=>{document.querySelectorAll(".hc-color-sel").forEach(_=>{_.addEventListener("change",async()=>{const k=_.dataset.sid,T=_.dataset.current,z=_.value||null;_.disabled=!0;try{await Ua([k],z);const j=t.find(ae=>String(ae.id)===String(k));j&&(j.house_color=z),_.dataset.current=z??"";const F=_.closest("tr"),U=F==null?void 0:F.children[4];if(U){const ae=C(z);U.innerHTML=ae?`<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white" style="background:${ae.color_hex}">
                   ${b(ae.color_hex,"w-2.5 h-2.5")} ${Y(z)}
                 </span>`:'<span class="text-xs text-gray-400">—</span>'}const W=C(z);F&&(F.style.background=W?`${W.color_hex}12`:""),_.classList.add("border-emerald-400","bg-emerald-50","shadow-[0_0_0_3px_rgba(52,211,153,0.35)]"),setTimeout(()=>_.classList.remove("border-emerald-400","bg-emerald-50","shadow-[0_0_0_3px_rgba(52,211,153,0.35)]"),2e3),E()}catch{S("บันทึกไม่สำเร็จ","error"),_.value=T??""}_.disabled=!1})})},L=()=>{const _=document.getElementById("hc-filter-category"),k=document.getElementById("hc-filter-level");if(!_||!k)return;r=_.value;const T=x(r);k.innerHTML=`
      <option value="">-- เลือกระดับชั้น --</option>
      ${T.map(z=>`<option value="${z}" ${z===l?"selected":""}>${z}</option>`).join("")}
    `,N()},N=()=>{const _=document.getElementById("hc-filter-level"),k=document.getElementById("hc-filter-class");if(!_||!k)return;l=_.value;const z=f(r).filter(j=>l?d(j)===l:!0);k.innerHTML=`
      <option value="">-- เลือกห้องเรียน (${z.length} ห้อง) --</option>
      ${z.map(j=>`
        <option value="${j}" ${j===o?"selected":""}>${j}</option>
      `).join("")}
    `},M=()=>{var _,k,T,z,j,F,U,W;w(),$(),(_=document.getElementById("hc-clear-filter"))==null||_.addEventListener("click",()=>{p="",E(),m()}),(k=document.getElementById("hc-search"))==null||k.addEventListener("input",ae=>{i=ae.target.value,m()}),(T=document.getElementById("hc-filter-gender"))==null||T.addEventListener("change",ae=>{n=ae.target.value,m()}),(z=document.getElementById("hc-filter-category"))==null||z.addEventListener("change",ae=>{r=ae.target.value,l="",o="",L(),m()}),(j=document.getElementById("hc-filter-level"))==null||j.addEventListener("change",ae=>{l=ae.target.value,o="",N(),m()}),(F=document.getElementById("hc-filter-class"))==null||F.addEventListener("change",ae=>{o=ae.target.value,m()}),(U=document.getElementById("hc-print-roster-btn"))==null||U.addEventListener("click",()=>{const ae=I();ae.length>0&&O(ae)}),(W=document.getElementById("hc-clear-colors-btn"))==null||W.addEventListener("click",async()=>{const ae=I();if(!ae.length||!confirm(`ยืนยันล้างสีนักเรียน ${ae.length} คนที่แสดงในตาราง?`))return;const X=document.getElementById("hc-clear-colors-btn");X.disabled=!0,X.textContent="กำลังล้างสี...";try{await Ua(ae.map(q=>q.id),null),ae.forEach(q=>{q.house_color=null}),S(`ล้างสีสำเร็จ ${ae.length} คน`,"success"),E(),m()}catch{S("เกิดข้อผิดพลาด","error"),X.disabled=!1,X.textContent=`🗑️ ล้างสี (${ae.length})`}}),L()};await y(),g()}async function kn(){Se("council-rep-nominations"),document.getElementById("page-title").textContent="สรุปรายชื่อตัวแทนสภานักเรียน";const e=["ม.3","ม.4","ม.5"];let s="",t="",r="";const l=await je().catch(()=>({})),o=String(l.academicYear??l.academic_year??new Date().getFullYear()+543),p=Number(l.semester??1),[n,i]=await Promise.all([Mt(o,p).catch(()=>[]),Qn(o,p).catch(()=>[])]),d=v=>{var O;return((O=(v||"").match(/^ม\.\d+/))==null?void 0:O[0])??null},a=[...new Set(n.filter(v=>v.category==="สามัญ"&&e.includes(d(v.main_room))).map(v=>v.main_room))].sort((v,O)=>v.localeCompare(O,"th")),u={};a.forEach(v=>{u[v]=0}),i.forEach(v=>{u[v.main_room]!=null&&u[v.main_room]++});const f=a.filter(v=>u[v]>=2),x=a.filter(v=>u[v]>0&&u[v]<2),y=a.filter(v=>u[v]===0),b=()=>i.filter(v=>{var O,P,D;if(t&&d(v.main_room)!==t||r&&((O=v.students)==null?void 0:O.gender)!==r)return!1;if(s){const I=s.toLowerCase();if(!`${((P=v.students)==null?void 0:P.full_name)??""} ${((D=v.students)==null?void 0:D.student_code)??""} ${v.main_room??""}`.toLowerCase().includes(I))return!1}return!0}),C=v=>v.length?v.map(O=>{var P,D,I,R;return`
    <tr class="border-t border-gray-100">
      <td class="px-4 py-2.5">${Y(O.main_room)}</td>
      <td class="px-4 py-2.5 font-medium">${Y(((P=O.students)==null?void 0:P.full_name)??"—")}</td>
      <td class="px-4 py-2.5 text-gray-500">${Y(((D=O.students)==null?void 0:D.student_code)??"—")}</td>
      <td class="px-4 py-2.5 text-gray-500">${Y(((I=O.students)==null?void 0:I.gender)??"—")}</td>
      <td class="px-4 py-2.5 text-gray-500">${Y(((R=O.teachers)==null?void 0:R.full_name)??"—")}</td>
      <td class="px-4 py-2.5 text-gray-400 text-xs">${O.created_at?new Date(O.created_at).toLocaleDateString("th-TH"):"—"}</td>
    </tr>`}).join(""):'<tr><td colspan="6" class="px-4 py-10 text-center text-gray-400">ไม่พบรายการ</td></tr>',c=()=>{var O,P,D,I;const v=b();_e(`<div class="space-y-5 animate-fade">
      <div class="grid grid-cols-3 gap-3">
        <div class="bg-emerald-50 rounded-2xl p-4"><p class="text-xs text-emerald-700">ส่งครบ 2 คน</p><b class="text-2xl text-emerald-700">${f.length}</b><p class="text-[11px] text-emerald-600 mt-0.5">จาก ${a.length} ห้อง</p></div>
        <div class="bg-amber-50 rounded-2xl p-4"><p class="text-xs text-amber-700">ส่งไม่ครบ</p><b class="text-2xl text-amber-700">${x.length}</b>${x.length?`<p class="text-[11px] text-amber-600 mt-0.5 truncate" title="${Y(x.join(", "))}">${Y(x.join(", "))}</p>`:""}</div>
        <div class="bg-red-50 rounded-2xl p-4"><p class="text-xs text-red-700">ยังไม่ส่งเลย</p><b class="text-2xl text-red-700">${y.length}</b>${y.length?`<p class="text-[11px] text-red-600 mt-0.5 truncate" title="${Y(y.join(", "))}">${Y(y.join(", "))}</p>`:""}</div>
      </div>

      <div class="flex flex-wrap gap-3 items-center">
        <input id="crn-search" type="text" placeholder="ค้นหาชื่อ รหัส ห้อง..." value="${Y(s)}"
          class="flex-1 min-w-[180px] border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        <select id="crn-filter-grade" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">ทุกระดับชั้น</option>
          ${e.map(R=>`<option value="${R}" ${t===R?"selected":""}>${R}</option>`).join("")}
        </select>
        <select id="crn-filter-gender" class="border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="">ทุกเพศ</option>
          <option value="ชาย" ${r==="ชาย"?"selected":""}>👦 ชาย</option>
          <option value="หญิง" ${r==="หญิง"?"selected":""}>👧 หญิง</option>
        </select>
        <span class="text-xs text-gray-400">พบ <b class="text-gray-700">${v.length}</b> รายการ</span>
        <button id="crn-print-btn" class="ml-auto px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed" ${v.length===0?"disabled":""}>
          🖨️ พิมพ์ใบรายชื่อ (${v.length})
        </button>
      </div>

      <div class="bg-white rounded-2xl border border-gray-200 overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 text-xs text-gray-500 uppercase border-b border-gray-200">
            <tr>
              <th class="px-4 py-3 text-left">ห้อง</th>
              <th class="px-4 py-3 text-left">ชื่อ-สกุล</th>
              <th class="px-4 py-3 text-left">รหัส</th>
              <th class="px-4 py-3 text-left">เพศ</th>
              <th class="px-4 py-3 text-left">ครูผู้เสนอ</th>
              <th class="px-4 py-3 text-left">วันที่</th>
            </tr>
          </thead>
          <tbody>${C(v)}</tbody>
        </table>
      </div>
    </div>`),(O=document.getElementById("crn-search"))==null||O.addEventListener("input",R=>{s=R.target.value,c()}),(P=document.getElementById("crn-filter-grade"))==null||P.addEventListener("change",R=>{t=R.target.value,c()}),(D=document.getElementById("crn-filter-gender"))==null||D.addEventListener("change",R=>{r=R.target.value,c()}),(I=document.getElementById("crn-print-btn"))==null||I.addEventListener("click",()=>{const R=b(),A=`<!doctype html><html><head><meta charset="utf-8"><title>รายชื่อตัวแทนสภานักเรียน</title>
        <style>
          body{font-family:'Sarabun','TH Sarabun New',sans-serif;padding:24px;color:#111}
          h1{font-size:18px;margin:0 0 4px}
          p.sub{font-size:12px;color:#666;margin:0 0 16px}
          table{width:100%;border-collapse:collapse;font-size:13px}
          th,td{border:1px solid #ccc;padding:6px 8px;text-align:left}
          th{background:#f3f4f6}
        </style></head><body>
        <h1>รายชื่อตัวแทนสภานักเรียน${t?" ระดับชั้น "+t:""}</h1>
        <p class="sub">ปีการศึกษา ${Y(o)} · พิมพ์เมื่อ ${new Date().toLocaleDateString("th-TH")} · ทั้งหมด ${R.length} รายการ</p>
        <table><thead><tr><th>ห้อง</th><th>ชื่อ-สกุล</th><th>รหัส</th><th>เพศ</th><th>ครูผู้เสนอ</th></tr></thead>
        <tbody>${R.map(h=>{var g,m,E,w;return`<tr><td>${Y(h.main_room)}</td><td>${Y(((g=h.students)==null?void 0:g.full_name)??"—")}</td><td>${Y(((m=h.students)==null?void 0:m.student_code)??"—")}</td><td>${Y(((E=h.students)==null?void 0:E.gender)??"—")}</td><td>${Y(((w=h.teachers)==null?void 0:w.full_name)??"—")}</td></tr>`}).join("")}</tbody>
        </table></body></html>`;Ss(A)})};c()}async function En(){var E,w,$,L,N,M;Se("donations"),document.getElementById("page-title").textContent="ผู้สนับสนุน";const[e,s]=await Promise.all([je().catch(()=>({})),Bt().catch(()=>[])]),t=Cs(s,e),r=ba(e),l=et(r);let o=l;try{const _=localStorage.getItem("pp5_admin_donations_term");t.some(k=>et(k)===_)&&(o=_)}catch{}const p=_=>Number(_==null?void 0:_.academic_year)*2+Number(_==null?void 0:_.semester),n=_=>_?new Date(_).toLocaleDateString("th-TH",{year:"2-digit",month:"short",day:"numeric"}):"—",i=_=>Number(_??0).toLocaleString("th-TH"),d=_=>!_.slip_url&&String(_.admin_note??"").startsWith("[เงินสด]"),a=_=>{const k=String((_==null?void 0:_.donationStickerTiers)??"").trim();return(k?k.split(`
`).filter(Boolean).map(j=>{const[F,U,W,,ae]=j.split("|").map(X=>X.trim());return{amount:parseInt(F)||0,sticker:U||"🏅",title:W||"",color:ae||""}}).filter(j=>j.amount>0):[[49,"🌱","ครูผู้จุดประกาย","#22C55E"],[99,"☕","ครูผู้ร่วมฝัน","#A855F7"],[149,"🏅","ครูผู้ร่วมสร้าง","#F59E0B"],[199,"🐘","ครูผู้ร่วมขับเคลื่อน","#3B82F6"],[249,"👑","ครูผู้ก่อตั้งร่วม","#D4A017"]].map(([j,F,U,W])=>({amount:j,sticker:F,title:U,color:W}))).sort((j,F)=>j.amount-F.amount).map((j,F)=>{const U=((_==null?void 0:_[`donationStickerImg${F+1}`])??"").trim();return U&&/^https?:\/\//.test(U)?{...j,sticker:U}:j})},u=(_,k)=>{let T=null;for(const z of k)_>=z.amount&&(T=z);return T},f=(_,k="w-8 h-8")=>_?/^https?:\/\//.test(_.sticker)?`<img src="${_.sticker}" class="${k} object-contain" title="${_.title}" />`:`<span class="text-xl" title="${_.title}">${_.sticker}</span>`:"";_e(`
  <div class="max-w-4xl mx-auto animate-fade space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">ติดตามการสนับสนุนแยกตามภาคเรียน พร้อมสถานะครูเดิม/รายใหม่/ยังไม่มีรายการ</p>
      </div>
      <label class="flex items-center gap-2 text-sm font-semibold text-indigo-700">
        <span>เลือกภาคเรียน</span>
        <select id="don-term-switcher" class="max-w-[240px] border border-indigo-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200">
          ${Bs(t,o,l)}
        </select>
      </label>
      <button id="don-add" ${o!==l?'disabled title="เพิ่มเงินสดได้เฉพาะภาคเรียนปัจจุบัน"':""} class="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition">
        + เพิ่มเงินสด
      </button>
    </div>

    <p id="don-term-note" class="text-xs text-gray-500 -mt-3"></p>

    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      ${["ยอดรวมอนุมัติ","รออนุมัติ","ผู้สนับสนุนแล้ว","เฉลี่ยต่อคน","เดิมที่ต่ออายุ","รายใหม่","ยังไม่สนับสนุน"].map((_,k)=>`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
        <p class="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">${_}</p>
        <p class="text-xl font-bold text-gray-800 don-stat-val" data-i="${k}">—</p>
      </div>`).join("")}
    </div>

    <div class="bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
      <div class="px-4 py-3 bg-amber-50 border-b border-amber-100">
        <h2 class="text-sm font-bold text-amber-900">👥 สถานะการสนับสนุนของครูในภาคเรียนที่เลือก</h2>
        <p class="text-xs text-amber-800 mt-1">ครูที่ไม่มีรายการในเทอมนี้จะแสดงว่าเคยสนับสนุนมาก่อนหรือยังไม่เคยสนับสนุน</p>
      </div>
      <div id="don-teacher-coverage" class="max-h-[420px] overflow-auto">
        <p class="text-center py-8 text-sm text-gray-400">กำลังโหลดรายชื่อครู...</p>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3">
      <input id="don-search" type="search" placeholder="🔍 ค้นหาชื่อ / รหัสครู"
        class="flex-1 min-w-[160px] border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200" />
      <select id="don-filter-status" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none">
        <option value="all">สถานะ: ทั้งหมด</option>
        <option value="pending">รอตรวจสอบ</option>
        <option value="approved">อนุมัติแล้ว</option>
        <option value="rejected">ปฏิเสธ</option>
      </select>
      <select id="don-filter-method" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none">
        <option value="all">ช่องทาง: ทั้งหมด</option>
        <option value="cash">เงินสด</option>
        <option value="transfer">โอนเงิน</option>
      </select>
      <select id="don-filter-sort" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none">
        <option value="date_desc">ล่าสุดก่อน</option>
        <option value="date_asc">เก่าสุดก่อน</option>
        <option value="amount_desc">ยอดมากสุด</option>
      </select>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="don-table" class="text-center py-12 text-gray-400">
        <div class="animate-spin text-3xl mb-2">⏳</div><p class="text-sm">กำลังโหลด...</p>
      </div>
    </div>
  </div>`);let x=[],y=[],b=[],C={},c=[],v=[],O=e;const P=_=>{const k=v.find(U=>Number(U.id)===Number(_.supporter_renewal_entitlement_id));if(k)return`${Number(k.target_academic_year)}:${Number(k.target_semester)}`;const T=String(_.created_at??"").slice(0,10);if(!T)return"";const z=t.find(U=>U.start_date&&U.end_date&&T>=U.start_date&&T<=U.end_date);if(z)return et(z);const j=t.filter(U=>U.start_date&&T<U.start_date).sort((U,W)=>U.start_date.localeCompare(W.start_date))[0],F=j?(Date.parse(`${j.start_date}T00:00:00Z`)-Date.parse(`${T}T00:00:00Z`))/864e5:1/0;return F>=0&&F<=45?et(j):""},D=_=>{const k=t.find(j=>et(j)===o),T=p(k),z=(k==null?void 0:k.start_date)||(o===l?O.semester_start:null);return x.some(j=>{var ae;if(Number((ae=j.teachers)==null?void 0:ae.id)!==Number(_)||j.status!=="approved")return!1;const F=v.find(X=>Number(X.id)===Number(j.supporter_renewal_entitlement_id));if(F)return p({academic_year:F.source_academic_year,semester:F.source_semester})<T;const U=P(j),W=t.find(X=>et(X)===U);return W?p(W)<T:!!(z&&String(j.reviewed_at??j.created_at??"").slice(0,10)<z)})},I=async()=>{var ne,H;const{supabase:_}=await he(async()=>{const{supabase:K}=await import("./supabase-BV-W2lsh.js").then(se=>se.a);return{supabase:K}},[]),{getSystemConfig:k,getPaymentSlipViewUrl:T}=await he(async()=>{const{getSystemConfig:K,getPaymentSlipViewUrl:se}=await import("./api-BBfYwJPH.js").then(re=>re.e$);return{getSystemConfig:K,getPaymentSlipViewUrl:se}},__vite__mapDeps([0,1,2,3])),[z,{data:j},F,{data:U}]=await Promise.all([k().catch(()=>({})),_.from("payment_requests").select("id, package_type, amount, status, slip_url, admin_note, created_at, reviewed_at, supporter_renewal_entitlement_id, donation_tier, discount_percent, teachers(id, full_name, teacher_code, phone, image_url)").eq("package_type","donation").order("created_at",{ascending:!1}),ze().catch(()=>[]),_.from("supporter_renewal_entitlements").select("id, teacher_id, source_academic_year, source_semester, target_academic_year, target_semester")]);O=z??e,b=a(O),c=F??[],v=U??[],x=(j??[]).map(K=>({...K,_termKey:P(K)})),y=x.filter(K=>K._termKey===o);const W=t.find(K=>et(K)===o),ae=document.getElementById("don-teacher-coverage"),X=document.getElementById("don-term-note");X&&(X.textContent=W!=null&&W.start_date&&(W!=null&&W.end_date)?`ช่วงข้อมูล ${n(W.start_date)} – ${n(W.end_date)} · รายการต่ออายุที่เชื่อมสิทธิ์จะยึดภาคเป้าหมาย แม้ส่งคำขอก่อนวันเปิดภาค`:"หมายเหตุ: ภาคเรียนนี้ไม่มีช่วงวันที่ในทะเบียน ระบบจึงแยกคำขอที่ระบุภาคเรียนผ่านสิทธิ์ต่ออายุได้เท่านั้น");const q=new Map;for(const K of y){const se=Number((ne=K.teachers)==null?void 0:ne.id);se&&(q.has(se)||q.set(se,[]),q.get(se).push(K))}const V=c.map(K=>{const se=q.get(Number(K.id))??[],re=se.filter(fe=>fe.status==="approved"),xe=se.some(fe=>fe.status==="pending"),me=D(K.id),$e=re.length?me?"เดิม · ต่ออายุแล้ว":"รายใหม่ · สนับสนุนแล้ว":xe?me?"เดิม · รอตรวจสอบ":"รายใหม่ · รอตรวจสอบ":se.length?me?"เดิม · คำขอถูกปฏิเสธ":"รายใหม่ · คำขอถูกปฏิเสธ":me?"เดิม · ยังไม่สนับสนุนเทอมนี้":"ยังไม่เคยสนับสนุน";return{teacher:K,requests:se,approved:re,pending:xe,prior:me,kind:$e,total:re.reduce((fe,Ee)=>fe+(Number(Ee.amount)||0),0)}}).sort((K,se)=>{const re=xe=>xe.approved.length?0:xe.pending?1:xe.prior?2:3;return re(K)-re(se)||String(K.teacher.full_name??"").localeCompare(String(se.teacher.full_name??""),"th")});ae&&(ae.innerHTML=V.length?`<div class="overflow-x-auto"><table class="w-full text-sm">
        <thead class="sticky top-0 bg-gray-50"><tr>
          <th class="text-left px-4 py-2 text-xs font-semibold text-gray-500">ครู</th>
          <th class="text-left px-4 py-2 text-xs font-semibold text-gray-500">สถานะภาคนี้</th>
          <th class="text-right px-4 py-2 text-xs font-semibold text-gray-500">ยอดอนุมัติ</th>
        </tr></thead><tbody class="divide-y divide-gray-50">${V.map(K=>`
          <tr class="hover:bg-gray-50"><td class="px-4 py-2.5"><span class="font-medium text-gray-800">${Ve(K.teacher.full_name??"—")}</span>
            <span class="ml-1 text-xs text-gray-400">${Ve(K.teacher.teacher_code??"")}</span></td>
            <td class="px-4 py-2.5"><span class="px-2 py-1 rounded-full text-[11px] font-semibold ${K.approved.length?"bg-emerald-50 text-emerald-700":K.pending?"bg-amber-50 text-amber-700":"bg-gray-100 text-gray-500"}">${K.kind}</span></td>
            <td class="px-4 py-2.5 text-right font-semibold ${K.total?"text-emerald-700":"text-gray-400"}">${K.total?`${i(K.total)} ฿`:"—"}</td></tr>`).join("")}</tbody></table></div>`:'<p class="text-center py-8 text-sm text-gray-400">ไม่พบรายชื่อครู</p>');for(const K of y)K.slip_url&&!d(K)&&(K._resolvedSlip=await T(K.slip_url).catch(()=>K.slip_url));C={};for(const K of y){if(K.status!=="approved")continue;const se=(H=K.teachers)==null?void 0:H.id;se&&(C[se]=(C[se]??0)+(Number(K.amount)||0))}R(),A()},R=()=>{const _=y.filter(X=>X.status==="approved"),k=_.reduce((X,q)=>X+(Number(q.amount)||0),0),T=y.filter(X=>X.status==="pending").length,z=new Set(_.map(X=>{var q;return(q=X.teachers)==null?void 0:q.id})).size,j=z?Math.round(k/z):0,F=new Set(_.filter(X=>{var q;return D((q=X.teachers)==null?void 0:q.id)}).map(X=>{var q;return(q=X.teachers)==null?void 0:q.id})).size,U=Math.max(0,z-F),W=Math.max(0,c.length-z),ae=[i(k)+" ฿",T,z+" คน",i(j)+" ฿",F+" คน",U+" คน",W+" คน"];document.querySelectorAll(".don-stat-val").forEach((X,q)=>{X.textContent=ae[q]})},A=()=>{var W,ae,X,q;const _=document.getElementById("don-table");if(!_)return;const k=(((W=document.getElementById("don-search"))==null?void 0:W.value)??"").toLowerCase(),T=((ae=document.getElementById("don-filter-status"))==null?void 0:ae.value)??"all",z=((X=document.getElementById("don-filter-method"))==null?void 0:X.value)??"all",j=((q=document.getElementById("don-filter-sort"))==null?void 0:q.value)??"date_desc";let F=y.filter(V=>{const ne=V.teachers;return!(k&&!String((ne==null?void 0:ne.full_name)??"").toLowerCase().includes(k)&&!String((ne==null?void 0:ne.teacher_code)??"").includes(k)||T!=="all"&&V.status!==T||z==="cash"&&!d(V)||z==="transfer"&&d(V))});if(j==="date_asc"?F.sort((V,ne)=>new Date(V.created_at)-new Date(ne.created_at)):j==="amount_desc"&&F.sort((V,ne)=>(ne.amount??0)-(V.amount??0)),!F.length){_.innerHTML='<div class="text-center py-16 text-gray-400"><p class="text-3xl mb-2">📭</p><p class="text-sm">ไม่พบรายการ</p></div>';return}const U=V=>({pending:'<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[11px] font-semibold">⏳ รอ</span>',approved:'<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-semibold">✅ อนุมัติ</span>',rejected:'<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-semibold">❌ ปฏิเสธ</span>'})[V]??`<span class="text-gray-400 text-xs">${V}</span>`;_.innerHTML=`
    <table class="w-full text-sm">
      <thead class="bg-gray-50 border-b border-gray-100">
        <tr>
          <th class="text-left px-3 py-3 text-xs font-semibold text-gray-500 w-8">#</th>
          <th class="text-left px-3 py-3 text-xs font-semibold text-gray-500">ครู</th>
          <th class="text-center px-3 py-3 text-xs font-semibold text-gray-500">ระดับ</th>
          <th class="text-right px-3 py-3 text-xs font-semibold text-gray-500">ยอด</th>
          <th class="text-center px-3 py-3 text-xs font-semibold text-gray-500">ช่องทาง</th>
          <th class="text-center px-3 py-3 text-xs font-semibold text-gray-500">สถานะ</th>
          <th class="text-center px-3 py-3 text-xs font-semibold text-gray-500">วันที่</th>
          <th class="text-left px-3 py-3 text-xs font-semibold text-gray-500">หมายเหตุ</th>
          <th class="px-3 py-3"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50">
        ${F.map((V,ne)=>{const H=V.teachers,K=d(V),se=String(V.admin_note??"").replace(/^\[เงินสด\]\s*/,""),re=C[H==null?void 0:H.id]??0,xe=u(re,b),me=D(H==null?void 0:H.id)?"เดิม":"รายใหม่",$e=H!=null&&H.image_url?`<img src="${H.image_url}" class="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-gray-200" />`:`<div class="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-300 to-teal-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">${((H==null?void 0:H.full_name)??"?").charAt(0)}</div>`;return`<tr class="hover:bg-gray-50 transition cursor-pointer don-row" data-id="${V.id}" data-tid="${(H==null?void 0:H.id)??""}">
            <td class="px-3 py-3 text-gray-400 text-xs">${ne+1}</td>
            <td class="px-3 py-3">
              <div class="flex items-center gap-2">
                ${$e}
                <div>
                  <p class="font-semibold text-gray-800 text-sm leading-tight">${(H==null?void 0:H.full_name)??"—"}</p>
                  <p class="text-xs text-gray-400">${(H==null?void 0:H.teacher_code)??""} · ${me}</p>
                </div>
              </div>
            </td>
            <td class="px-3 py-3 text-center">${f(xe)}</td>
            <td class="px-3 py-3 text-right font-bold text-emerald-700">${i(V.amount)} ฿</td>
            <td class="px-3 py-3 text-center">
              ${K?'<span class="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[11px] font-medium">💵 เงินสด</span>':`<button class="don-slip px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[11px] font-medium hover:bg-blue-100 transition" data-url="${V._resolvedSlip??""}" data-id="${V.id}">🧾 ดูสลิป</button>`}
            </td>
            <td class="px-3 py-3 text-center">${U(V.status)}</td>
            <td class="px-3 py-3 text-center text-xs text-gray-500 whitespace-nowrap">${n(V.created_at)}</td>
            <td class="px-3 py-3 text-xs text-gray-500 max-w-[100px] truncate" title="${se}">${se||"—"}</td>
            <td class="px-3 py-3">
              <div class="flex gap-1 justify-end" onclick="event.stopPropagation()">
                ${V.status==="pending"?`
                  <button class="don-approve text-xs px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-medium" data-id="${V.id}">✅</button>
                  <button class="don-reject  text-xs px-2.5 py-1 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 font-medium" data-id="${V.id}">❌</button>
                `:""}
                <button class="don-edit text-xs px-2.5 py-1 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 font-medium" data-id="${V.id}">✏️</button>
              </div>
            </td>
          </tr>`}).join("")}
      </tbody>
    </table>`,_.querySelectorAll(".don-row").forEach(V=>{V.addEventListener("click",()=>h(V.dataset.tid))}),_.querySelectorAll(".don-slip").forEach(V=>{V.addEventListener("click",async ne=>{ne.stopPropagation();let H=V.dataset.url;if(!H){const se=x.find(re=>re.id===Number(V.dataset.id));if(se!=null&&se.slip_url){const{getPaymentSlipViewUrl:re}=await he(async()=>{const{getPaymentSlipViewUrl:xe}=await import("./api-BBfYwJPH.js").then(me=>me.e$);return{getPaymentSlipViewUrl:xe}},__vite__mapDeps([0,1,2,3]));H=await re(se.slip_url).catch(()=>se.slip_url)}}if(!H){S("ไม่พบสลิป","warning");return}const K=document.createElement("div");K.className="fixed inset-0 z-[500] bg-black/85 flex items-center justify-center p-4 cursor-zoom-out",K.innerHTML=`<img src="${H}" class="max-w-full max-h-full rounded-xl shadow-2xl object-contain" />`,K.addEventListener("click",()=>K.remove()),document.body.appendChild(K)})}),_.querySelectorAll(".don-approve").forEach(V=>{V.addEventListener("click",async ne=>{ne.stopPropagation();const{reviewPaymentRequest:H}=await he(async()=>{const{reviewPaymentRequest:K}=await import("./api-BBfYwJPH.js").then(se=>se.e$);return{reviewPaymentRequest:K}},__vite__mapDeps([0,1,2,3]));await H(Number(V.dataset.id),"approved").catch(()=>{}),S("อนุมัติแล้ว ✅","success"),await I()})}),_.querySelectorAll(".don-reject").forEach(V=>{V.addEventListener("click",async ne=>{ne.stopPropagation();const H=prompt("เหตุผล (ถ้ามี):")??"",{reviewPaymentRequest:K}=await he(async()=>{const{reviewPaymentRequest:se}=await import("./api-BBfYwJPH.js").then(re=>re.e$);return{reviewPaymentRequest:se}},__vite__mapDeps([0,1,2,3]));await K(Number(V.dataset.id),"rejected",H||null).catch(()=>{}),S("ปฏิเสธแล้ว","info"),await I()})}),_.querySelectorAll(".don-edit").forEach(V=>{V.addEventListener("click",ne=>{ne.stopPropagation(),m(Number(V.dataset.id))})})},h=_=>{if(!_)return;const k=Number(_),T=y.filter(H=>{var K;return((K=H.teachers)==null?void 0:K.id)===k});if(!T.length)return;const z=T[0].teachers,j=T.filter(H=>H.status==="approved"),F=j.reduce((H,K)=>H+(Number(K.amount)||0),0),U=u(F,b),W=(U==null?void 0:U.color)??"#10b981",ae=parseInt(W.slice(1,3),16),X=parseInt(W.slice(3,5),16),q=parseInt(W.slice(5,7),16),V=z!=null&&z.image_url?`<img src="${z.image_url}" class="w-20 h-20 rounded-full object-cover border-4 border-white/60 mx-auto mb-2 shadow-lg" />`:`<div class="w-20 h-20 rounded-full bg-white/30 flex items-center justify-center text-white font-bold text-3xl mx-auto mb-2">${((z==null?void 0:z.full_name)??"?").charAt(0)}</div>`,ne=document.createElement("div");ne.className="fixed inset-0 z-[500] bg-black/60 flex items-center justify-center p-4",ne.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
        <!-- header -->
        <div class="px-6 py-6 text-center" style="background:linear-gradient(135deg,rgba(${ae},${X},${q},0.9),rgba(${ae},${X},${q},1))">
          ${V}
          ${U?`<div class="text-3xl mb-1">${/^https?:\/\//.test(U.sticker)?`<img src="${U.sticker}" class="w-12 h-12 object-contain mx-auto"/>`:U.sticker}</div>`:""}
          <p class="text-white font-bold text-base leading-tight">${(z==null?void 0:z.full_name)??"—"}</p>
          <p class="text-white/70 text-xs mt-0.5">${(z==null?void 0:z.teacher_code)??""}</p>
          ${U?`<span class="mt-2 inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold">${U.title}</span>`:""}
        </div>
        <!-- stats -->
        <div class="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
          <div class="py-4 text-center">
            <p class="text-xs text-gray-400 mb-1">ยอดรวม</p>
            <p class="font-bold text-emerald-600">${i(F)} ฿</p>
          </div>
          <div class="py-4 text-center">
            <p class="text-xs text-gray-400 mb-1">ครั้งทั้งหมด</p>
            <p class="font-bold text-gray-700">${T.length}</p>
          </div>
          <div class="py-4 text-center">
            <p class="text-xs text-gray-400 mb-1">อนุมัติแล้ว</p>
            <p class="font-bold text-gray-700">${j.length}</p>
          </div>
        </div>
        <!-- transaction list -->
        <div class="px-5 py-4 max-h-48 overflow-y-auto space-y-2">
          <p class="text-xs font-semibold text-gray-500 mb-2">ประวัติการโดเนท</p>
          ${T.map(H=>{const K=d(H),se=String(H.admin_note??"").replace(/^\[เงินสด\]\s*/,""),re={pending:"⏳",approved:"✅",rejected:"❌"}[H.status]??"";return`<div class="flex items-center justify-between text-sm">
              <div class="flex items-center gap-2">
                <span class="text-gray-400 text-xs">${n(H.created_at)}</span>
                <span class="text-[11px] ${K?"text-gray-500":"text-blue-500"}">${K?"💵":"🧾"}</span>
                ${se?`<span class="text-xs text-gray-400 truncate max-w-[80px]">${se}</span>`:""}
              </div>
              <div class="flex items-center gap-1.5">
                <span class="font-semibold text-emerald-700">${i(H.amount)} ฿</span>
                <span>${re}</span>
              </div>
            </div>`}).join("")}
        </div>
        <div class="px-5 pb-5">
          <button class="don-sum-close w-full py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
        </div>
      </div>`,document.body.appendChild(ne),ne.querySelector(".don-sum-close").addEventListener("click",()=>ne.remove()),ne.addEventListener("click",H=>{H.target===ne&&ne.remove()})},g=async()=>{const{getTeachers:_}=await he(async()=>{const{getTeachers:j}=await import("./api-BBfYwJPH.js").then(F=>F.e$);return{getTeachers:j}},__vite__mapDeps([0,1,2,3])),k=await _().catch(()=>[]),T=document.createElement("div");T.className="fixed inset-0 z-[500] bg-black/50 flex items-center justify-center p-4",T.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4">
        <h3 class="font-bold text-gray-800">+ เพิ่มโดเนทเงินสด</h3>
        <div>
          <label class="text-xs font-semibold text-gray-600 mb-1 block">ครูผู้สนับสนุน</label>
          <div id="don-teacher-wrap"></div>
        </div>
        <div>
          <label class="text-xs font-semibold text-gray-600 mb-1 block">จำนวนเงิน (บาท)</label>
          <input id="don-add-amount" type="number" min="1" placeholder="100"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200" />
        </div>
        <div>
          <label class="text-xs font-semibold text-gray-600 mb-1 block">หมายเหตุ</label>
          <input id="don-add-note" type="text" placeholder="เช่น รับเงินสด วันที่ 21 พ.ค. 69"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-200" />
        </div>
        <div class="flex gap-3 pt-2">
          <button id="don-add-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="don-add-confirm" class="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(T);const z=La({wrap:T.querySelector("#don-teacher-wrap"),teachers:[...k].sort((j,F)=>(j.full_name??"").localeCompare(F.full_name??"","th"))});T.querySelector("#don-add-cancel").addEventListener("click",()=>T.remove()),T.querySelector("#don-add-confirm").addEventListener("click",async()=>{const j=z.getValue(),F=Number(T.querySelector("#don-add-amount").value),U=T.querySelector("#don-add-note").value.trim();if(!j){S("กรุณาเลือกครู","warning");return}if(!F){S("กรุณาใส่จำนวนเงิน","warning");return}const{createPaymentRequest:W}=await he(async()=>{const{createPaymentRequest:ae}=await import("./api-BBfYwJPH.js").then(X=>X.e$);return{createPaymentRequest:ae}},__vite__mapDeps([0,1,2,3]));await W({teacher_id:parseInt(j),package_type:"donation",amount:F,status:"approved",admin_note:`[เงินสด] ${U}`.trim(),reviewed_at:new Date().toISOString()}).catch(ae=>{S("บันทึกไม่สำเร็จ: "+pe(ae),"error")}),S("บันทึกโดเนทเงินสดแล้ว ✅","success"),T.remove(),await I()})},m=_=>{const k=x.find(j=>j.id===_);if(!k)return;const T=String(k.admin_note??"").replace(/^\[เงินสด\]\s*/,""),z=document.createElement("div");z.className="fixed inset-0 z-[500] bg-black/50 flex items-center justify-center p-4",z.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 space-y-4">
        <h3 class="font-bold text-gray-800">✏️ แก้ไขรายการ</h3>
        <div>
          <label class="text-xs font-semibold text-gray-600 mb-1 block">ยอดเงิน (บาท)</label>
          <input id="don-edit-amount" type="number" value="${k.amount??""}"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        </div>
        <div>
          <label class="text-xs font-semibold text-gray-600 mb-1 block">หมายเหตุ</label>
          <input id="don-edit-note" type="text" value="${T}"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        </div>
        <div class="flex gap-3 pt-2">
          <button id="don-edit-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600">ยกเลิก</button>
          <button id="don-edit-save"   class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">บันทึก</button>
        </div>
      </div>`,document.body.appendChild(z),z.querySelector("#don-edit-cancel").addEventListener("click",()=>z.remove()),z.querySelector("#don-edit-save").addEventListener("click",async()=>{const j=Number(z.querySelector("#don-edit-amount").value),F=z.querySelector("#don-edit-note").value.trim(),U=d(k)?"[เงินสด] ":"",{supabase:W}=await he(async()=>{const{supabase:X}=await import("./supabase-BV-W2lsh.js").then(q=>q.a);return{supabase:X}},[]),{error:ae}=await W.from("payment_requests").update({amount:j,admin_note:(U+F).trim()||null}).eq("id",_);if(ae){S("แก้ไขไม่สำเร็จ","error");return}S("บันทึกแล้ว ✅","success"),z.remove(),await I()})};(E=document.getElementById("don-search"))==null||E.addEventListener("input",A),(w=document.getElementById("don-filter-status"))==null||w.addEventListener("change",A),($=document.getElementById("don-filter-method"))==null||$.addEventListener("change",A),(L=document.getElementById("don-filter-sort"))==null||L.addEventListener("change",A),(N=document.getElementById("don-add"))==null||N.addEventListener("click",g),(M=document.getElementById("don-term-switcher"))==null||M.addEventListener("change",async _=>{o=_.target.value;try{localStorage.setItem("pp5_admin_donations_term",o)}catch{}const k=document.getElementById("don-add");k&&(k.disabled=o!==l,k.title=k.disabled?"เพิ่มเงินสดได้เฉพาะภาคเรียนปัจจุบัน":"");const T=document.getElementById("don-table");T&&(T.innerHTML='<div class="py-10 text-gray-400"><span class="animate-spin text-2xl">⏳</span><p class="mt-2 text-sm">กำลังโหลดข้อมูลภาคเรียน...</p></div>'),await I()}),await I()}async function Sn(){var u,f,x,y;Se("feedback-admin"),document.getElementById("page-title").textContent="Feedback ถึงแอดมิน";const e=b=>String(b??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),s=b=>b?new Date(b).toLocaleString("th-TH",{year:"2-digit",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"—",t={compliment:"😊 ชื่นชม / ขอบคุณ",suggestion:"💡 ข้อเสนอแนะ",problem:"🐞 แจ้งปัญหา / ข้อบกพร่อง",password_reset:"🔑 ขอรีเซ็ทรหัสผ่าน",other:"💬 อื่นๆ"},r=["suggestion","problem","password_reset"],l=[{value:"pending",label:"🕐 รอดำเนินการ",cls:"bg-gray-100 text-gray-600"},{value:"in_progress",label:"🔧 กำลังแก้ไข",cls:"bg-amber-100 text-amber-700"},{value:"resolved",label:"✅ แก้ไขแล้ว",cls:"bg-emerald-100 text-emerald-700"}],o=Object.fromEntries(l.map(b=>[b.value,b]));_e(`
  <div class="max-w-4xl mx-auto animate-fade space-y-5">
    <div>
      <p class="text-xs text-gray-400 mt-0.5">ความคิดเห็น/ข้อเสนอแนะ/ปัญหาที่ครูและนักเรียนส่งถึงแอดมินโดยตรง</p>
    </div>

    <div id="fb-cat-stats" class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <div class="col-span-2 sm:col-span-4 text-center py-4 text-gray-400 text-sm">กำลังโหลด...</div>
    </div>
    <p class="text-[11px] text-gray-400 -mt-3">💡 คลิกการ์ดหมวดเพื่อกรองรายการตามหมวดนั้น</p>

    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3">
      <input id="fb-search" type="search" placeholder="🔍 ค้นหาชื่อ รหัส ห้อง หรือข้อความ"
        class="flex-1 min-w-[160px] border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
      <select id="fb-filter-role" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none">
        <option value="all">ผู้ส่ง: ทั้งหมด</option>
        <option value="teacher">ครู</option>
        <option value="student">นักเรียน</option>
      </select>
      <select id="fb-filter-cat" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none">
        <option value="all">หัวข้อ: ทั้งหมด</option>
        <option value="compliment">ชื่นชม / ขอบคุณ</option>
        <option value="suggestion">ข้อเสนอแนะ</option>
        <option value="problem">แจ้งปัญหา</option>
        <option value="password_reset">ขอรีเซ็ทรหัสผ่าน</option>
        <option value="other">อื่นๆ</option>
      </select>
      <select id="fb-filter-read" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none">
        <option value="all">สถานะ: ทั้งหมด</option>
        <option value="unread">ยังไม่อ่าน</option>
        <option value="read">อ่านแล้ว</option>
      </select>
    </div>

    <div id="fb-list" class="space-y-3">
      <div class="text-center py-12 text-gray-400">
        <div class="animate-spin text-3xl mb-2">⏳</div><p class="text-sm">กำลังโหลด...</p>
      </div>
    </div>
  </div>`);let p=[];const n=async()=>{p=await bs().catch(()=>[]),d(),a()},i=async(b,C)=>{if(!b)return;if(!b.is_read)try{await Pa(b.id,!0),b.is_read=!0}catch{}const c=String(C??"").slice(0,120);await Vr(b.profile_id,{title:"💬 แอดมินตอบกลับ Feedback ของคุณแล้ว",body:c||"เข้าไปดูคำตอบได้ที่เมนู Feedback ถึงแอดมิน",url:b.sender_role==="teacher"?"teacher.html":"student.html"}).catch(()=>{})},d=()=>{var C;const b=document.getElementById("fb-cat-stats");b&&(b.innerHTML=Object.keys(t).map(c=>{const v=p.filter(I=>I.category===c),O=v.length,P=v.filter(I=>!I.is_read).length;let D='<p class="text-[10px] text-gray-300 mt-0.5">—</p>';if(r.includes(c)){const I=v.filter(R=>R.status==="resolved").length;D=`<p class="text-[10px] font-semibold mt-0.5 ${I===O&&O>0?"text-emerald-600":"text-amber-600"}">✅ ดำเนินการแล้ว ${I}/${O}</p>`}else P&&(D=`<p class="text-[10px] font-semibold text-indigo-500 mt-0.5">🔵 ยังไม่อ่าน ${P}</p>`);return`
        <div class="fb-cat-card bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center cursor-pointer hover:border-indigo-200 hover:shadow-md transition" data-cat="${c}">
          <p class="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1 truncate">${t[c]}</p>
          <p class="text-xl font-bold text-gray-800">${O}</p>
          ${D}
        </div>`}).join(""),b.querySelectorAll(".fb-cat-card").forEach(c=>c.addEventListener("click",()=>{var O;const v=document.getElementById("fb-filter-cat");v&&(v.value=c.dataset.cat,a()),(O=document.getElementById("fb-list"))==null||O.scrollIntoView({behavior:"smooth",block:"start"})}))),(C=window._refreshFeedbackBadge)==null||C.call(window)},a=()=>{var D,I,R,A;const b=document.getElementById("fb-list");if(!b)return;const C=(((D=document.getElementById("fb-search"))==null?void 0:D.value)??"").toLowerCase(),c=((I=document.getElementById("fb-filter-role"))==null?void 0:I.value)??"all",v=((R=document.getElementById("fb-filter-cat"))==null?void 0:R.value)??"all",O=((A=document.getElementById("fb-filter-read"))==null?void 0:A.value)??"all";let P=p.filter(h=>{var m,E,w;const g=[h.sender_name,h.message,(m=h.student)==null?void 0:m.student_code,(E=h.student)==null?void 0:E.main_room,(w=h.student)==null?void 0:w.religion_room,...(h.messages??[]).map($=>$.message)].join(" ").toLowerCase();return!(C&&!g.includes(C)||c!=="all"&&h.sender_role!==c||v!=="all"&&h.category!==v||O==="unread"&&h.is_read||O==="read"&&!h.is_read)});if(!P.length){b.innerHTML='<div class="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-16 text-gray-400"><p class="text-3xl mb-2">📭</p><p class="text-sm">ไม่พบรายการ</p></div>';return}b.innerHTML=P.map(h=>{var g,m,E,w,$,L;return`
      <div class="bg-white rounded-2xl border ${h.is_read?"border-gray-100":"border-indigo-200 ring-1 ring-indigo-100"} shadow-sm p-4 fb-card" data-id="${h.id}">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-2 min-w-0">
            <div class="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-300 to-purple-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">${e(h.sender_name??"?").charAt(0)}</div>
            <div class="min-w-0">
              <p class="font-semibold text-gray-800 text-sm leading-tight truncate">${e(h.sender_name||"—")}
                <span class="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${h.sender_role==="teacher"?"bg-blue-100 text-blue-700":"bg-emerald-100 text-emerald-700"}">${h.sender_role==="teacher"?"ครู":"นักเรียน"}</span>
              </p>
              <p class="text-[11px] text-gray-400">${s(h.created_at)}</p>
              ${h.sender_role==="student"?`<p class="text-[11px] text-slate-500 mt-0.5">รหัส ${e(((g=h.student)==null?void 0:g.student_code)||"—")} · ห้องสามัญ ${e(((m=h.student)==null?void 0:m.main_room)||"—")} · ห้องศาสนา ${e(((E=h.student)==null?void 0:E.religion_room)||"—")}</p>`:""}
            </div>
          </div>
          ${h.is_read?"":'<span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-[11px] font-semibold flex-shrink-0">ใหม่</span>'}
        </div>
        <div class="mt-2 flex items-center gap-2 flex-wrap">
          <select class="fb-category-sel border border-gray-200 rounded-lg px-2 py-1 text-xs font-medium text-gray-600 bg-white focus:outline-none" data-id="${h.id}" title="แก้ไขหมวดหมู่ (กรณีผู้ส่งเลือกผิด เช่น แจ้งปัญหาแต่เลือกโหมดชื่นชม)">
            ${Object.entries(t).map(([N,M])=>`<option value="${N}" ${h.category===N?"selected":""}>${M}</option>`).join("")}
          </select>
          ${r.includes(h.category)?`<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${((w=o[h.status])==null?void 0:w.cls)??"bg-gray-100 text-gray-600"}">${(($=o[h.status])==null?void 0:$.label)??h.status}</span>`:""}
        </div>
        <div class="mt-3 space-y-2 rounded-2xl bg-slate-50 border border-slate-100 p-3">
          <div class="flex justify-start"><div class="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-3 py-2"><p class="text-[10px] font-semibold text-slate-500 mb-0.5">${e(h.sender_name||"ผู้ส่ง")}</p><p class="text-sm text-gray-700 whitespace-pre-wrap">${e(h.message)}</p><p class="text-[9px] text-slate-400 mt-1">${s(h.created_at)}</p></div></div>
          ${(h.messages??[]).map(N=>N.author_role==="admin"?`<div class="flex justify-end"><div class="max-w-[88%] rounded-2xl rounded-tr-sm bg-indigo-600 text-white px-3 py-2"><p class="text-[10px] font-semibold text-indigo-100 mb-0.5">แอดมิน</p><p class="text-sm whitespace-pre-wrap">${e(N.message)}</p><p class="text-[9px] text-indigo-200 mt-1">${s(N.created_at)}</p></div></div>`:`<div class="flex justify-start"><div class="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-3 py-2"><p class="text-[10px] font-semibold text-slate-500 mb-0.5">${e(h.sender_name||"ผู้ส่ง")}</p><p class="text-sm text-gray-700 whitespace-pre-wrap">${e(N.message)}</p><p class="text-[9px] text-slate-400 mt-1">${s(N.created_at)}</p></div></div>`).join("")}
          ${h.admin_reply&&!(h.messages??[]).some(N=>N.author_role==="admin"&&N.message===h.admin_reply)?`<div class="flex justify-end"><div class="max-w-[88%] rounded-2xl rounded-tr-sm bg-indigo-600 text-white px-3 py-2"><p class="text-[10px] font-semibold text-indigo-100 mb-0.5">แอดมิน</p><p class="text-sm whitespace-pre-wrap">${e(h.admin_reply)}</p><p class="text-[9px] text-indigo-200 mt-1">${h.replied_at?s(h.replied_at):""}</p></div></div>`:""}
        </div>
        ${h.category==="password_reset"&&h.sender_role==="student"&&((L=h.student)!=null&&L.id)?h.status==="resolved"?'<p class="mt-3 text-xs font-semibold text-emerald-600 flex items-center gap-1.5">✅ รีเซ็ทรหัสผ่านให้แล้ว</p>':`<button class="fb-pw-reset-btn mt-3 w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition" data-id="${h.id}" data-sid="${h.student.id}" data-code="${e(h.student.student_code||"")}">
                🔑 รีเซ็ทรหัสผ่าน (= รหัสนักเรียน ${e(h.student.student_code||"")})
              </button>`:""}
        <div class="mt-3 flex items-center gap-2">
          <button class="fb-toggle-read px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition" data-id="${h.id}" data-read="${h.is_read}">
            ${h.is_read?"↩️ ทำเป็นยังไม่อ่าน":"✓ ทำเครื่องหมายว่าอ่านแล้ว"}
          </button>
          <button class="fb-delete px-3 py-1.5 rounded-xl border border-red-100 text-xs font-medium text-red-500 hover:bg-red-50 transition" data-id="${h.id}">
            🗑️ ลบ
          </button>
        </div>
        <div class="mt-3 pt-3 border-t border-gray-100 space-y-2">
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-semibold text-gray-500 flex-shrink-0">เปลี่ยนสถานะ:</span>
            <select class="fb-status-sel border border-gray-200 rounded-lg px-2 py-1 text-xs bg-white focus:outline-none" data-id="${h.id}">
              ${l.map(N=>`<option value="${N.value}" ${h.status===N.value?"selected":""}>${N.label}</option>`).join("")}
            </select>
          </div>
          <textarea class="fb-reply-input w-full border border-gray-200 rounded-xl px-3 py-2 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-indigo-200" rows="2" maxlength="2000"
            placeholder="พิมพ์ข้อความใหม่ถึงผู้ส่ง..." data-id="${h.id}"></textarea>
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] text-gray-400">${h.replied_at?`ตอบล่าสุด ${s(h.replied_at)}`:"ยังไม่มีคำตอบจากแอดมิน"}</span>
            <button class="fb-save-status px-3 py-1.5 rounded-xl text-white text-xs font-semibold transition" style="background:linear-gradient(135deg,#db2777,#9d174d);" data-id="${h.id}">💬 ส่งข้อความ / บันทึกสถานะ</button>
          </div>
        </div>
      </div>`}).join(""),b.querySelectorAll(".fb-toggle-read").forEach(h=>h.addEventListener("click",async()=>{const g=parseInt(h.dataset.id),m=h.dataset.read==="true";try{await Pa(g,!m)}catch{S("บันทึกไม่สำเร็จ","error");return}const E=p.find(w=>w.id===g);E&&(E.is_read=!m),d(),a()})),b.querySelectorAll(".fb-category-sel").forEach(h=>h.addEventListener("change",async()=>{const g=parseInt(h.dataset.id),m=h.value,E=p.find($=>$.id===g),w=E==null?void 0:E.category;h.disabled=!0;try{await Ir(g,m)}catch{S("เปลี่ยนหมวดหมู่ไม่สำเร็จ","error"),h.disabled=!1,h.value=w;return}E&&(E.category=m),S("เปลี่ยนหมวดหมู่แล้ว — ตอนนี้สามารถตอบกลับ/อัปเดตสถานะได้แล้ว","success"),a()})),b.querySelectorAll(".fb-delete").forEach(h=>h.addEventListener("click",async()=>{const g=parseInt(h.dataset.id);if(confirm("ยืนยันลบความคิดเห็นนี้?")){try{await Cr(g)}catch{S("ลบไม่สำเร็จ","error");return}p=p.filter(m=>m.id!==g),S("ลบแล้ว","success"),d(),a()}})),b.querySelectorAll(".fb-pw-reset-btn").forEach(h=>h.addEventListener("click",async()=>{const g=parseInt(h.dataset.id),m=parseInt(h.dataset.sid),E=h.dataset.code;if(!confirm(`ยืนยันรีเซ็ทรหัสผ่านของนักเรียนรหัส ${E} เป็นรหัสนักเรียน (${E}) จริงหรือไม่?`))return;const w=h.textContent;h.disabled=!0,h.textContent="⏳ กำลังรีเซ็ท...";try{await Br(m,E),await Tr(m).catch(()=>{}),await za(g,{status:"resolved",adminReply:`รีเซ็ทรหัสผ่านให้แล้วครับ รหัสผ่านใหม่คือรหัสนักเรียนของคุณ (${E}) — เข้าสู่ระบบครั้งถัดไปแล้วค่อยเปลี่ยนรหัสผ่านใหม่ได้จากหน้าโปรไฟล์`})}catch(L){S("รีเซ็ทไม่สำเร็จ: "+pe(L),"error"),h.disabled=!1,h.textContent=w;return}const $=p.find(L=>L.id===g);if($){$.status="resolved";const L=new Date().toISOString(),N=`รีเซ็ทรหัสผ่านให้แล้วครับ รหัสผ่านใหม่คือรหัสนักเรียนของคุณ (${E}) — เข้าสู่ระบบครั้งถัดไปแล้วค่อยเปลี่ยนรหัสผ่านใหม่ได้จากหน้าโปรไฟล์`;$.admin_reply=N,$.replied_at=L,$.messages=[...$.messages??[],{id:`local-${Date.now()}`,feedback_id:g,author_role:"admin",message:N,created_at:L}],await i($,N)}S("รีเซ็ทรหัสผ่านสำเร็จแล้ว","success"),d(),a()})),b.querySelectorAll(".fb-save-status").forEach(h=>h.addEventListener("click",async()=>{var L,N;const g=parseInt(h.dataset.id),m=h.closest(".fb-card"),E=(L=m.querySelector(".fb-status-sel"))==null?void 0:L.value,w=(N=m.querySelector(".fb-reply-input"))==null?void 0:N.value.trim();h.disabled=!0,h.textContent="⏳ กำลังบันทึก...";try{await za(g,{status:E,adminReply:w})}catch{S("บันทึกไม่สำเร็จ","error"),h.disabled=!1,h.textContent="💾 บันทึก";return}const $=p.find(M=>M.id===g);if($&&($.status=E,w)){const M=new Date().toISOString();$.admin_reply=w,$.replied_at=M,$.messages=[...$.messages??[],{id:`local-${Date.now()}`,feedback_id:g,author_role:"admin",message:w,created_at:M}],await i($,w)}S(w?"ส่งข้อความและบันทึกสถานะแล้ว":"บันทึกสถานะแล้ว","success"),d(),a()}))};(u=document.getElementById("fb-search"))==null||u.addEventListener("input",a),(f=document.getElementById("fb-filter-role"))==null||f.addEventListener("change",a),(x=document.getElementById("fb-filter-cat"))==null||x.addEventListener("change",a),(y=document.getElementById("fb-filter-read"))==null||y.addEventListener("change",a),await n()}const Ln={inspection:"🔍 รอบตรวจ",deadline:"⏰ กำหนดส่ง",meeting:"📅 ประชุม",other:"📌 อื่นๆ"},ct={opening:{label:"เปิด–ปิดภาคเรียน",icon:"🚪",chip:"bg-emerald-50 text-emerald-700 border-emerald-100"},exam:{label:"การสอบ",icon:"📝",chip:"bg-violet-50 text-violet-700 border-violet-100"},student_activity:{label:"กิจกรรมนักเรียน",icon:"🎒",chip:"bg-cyan-50 text-cyan-700 border-cyan-100"},staff:{label:"ครูและบุคลากร",icon:"👥",chip:"bg-amber-50 text-amber-700 border-amber-100"},holiday:{label:"วันหยุด/วันสำคัญ",icon:"🔴",chip:"bg-rose-50 text-rose-700 border-rose-100"},deadline:{label:"กำหนดส่งเอกสาร",icon:"📤",chip:"bg-orange-50 text-orange-700 border-orange-100"},meeting:{label:"ประชุม",icon:"🤝",chip:"bg-blue-50 text-blue-700 border-blue-100"},other:{label:"อื่นๆ",icon:"📌",chip:"bg-gray-50 text-gray-600 border-gray-100"}},cs=[{header:"bg-emerald-700",soft:"bg-emerald-50",border:"border-emerald-200",text:"text-emerald-800"},{header:"bg-violet-700",soft:"bg-violet-50",border:"border-violet-200",text:"text-violet-800"},{header:"bg-cyan-700",soft:"bg-cyan-50",border:"border-cyan-200",text:"text-cyan-800"},{header:"bg-blue-700",soft:"bg-blue-50",border:"border-blue-200",text:"text-blue-800"},{header:"bg-amber-600",soft:"bg-amber-50",border:"border-amber-200",text:"text-amber-800"},{header:"bg-rose-700",soft:"bg-rose-50",border:"border-rose-200",text:"text-rose-800"},{header:"bg-orange-700",soft:"bg-orange-50",border:"border-orange-200",text:"text-orange-800"}],zd=["อา","จ","อ","พ","พฤ","ศ","ส"];function We(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Gt(e){return String(e??"").slice(0,10)}function bt(e,s=!1){const t=Gt(e);return t?new Date(`${t}T00:00:00`).toLocaleDateString("th-TH",s?{day:"numeric",month:"short",year:"numeric"}:{day:"numeric",month:"long",year:"numeric"}):"—"}function Ea(e){return Gt(e).slice(0,7)}function In(e){return new Date(`${e}-01T00:00:00`).toLocaleDateString("th-TH",{month:"long",year:"numeric"})}function Fd(e){return e.is_holiday?"holiday":ct[e.category]?e.category:e.event_type==="deadline"?"deadline":e.event_type==="meeting"?"meeting":/สอบ|คัดเลือก|วัดความรู้|TGAT|TPAT|A-level|I-Net|O-NET/i.test(e.label??"")?"exam":/เปิดเรียน|ปิดภาค|ลงทะเบียน/i.test(e.label??"")?"opening":"other"}function Ud(e){return{...e,event_date:Gt(e.event_date),end_date:e.end_date?Gt(e.end_date):null,category:Fd(e),work_calendar_items:(e.work_calendar_items??[]).slice().sort((s,t)=>(s.sort_order??0)-(t.sort_order??0))}}function Vd(e,s){return e.filter(t=>{const r=t.end_date||t.event_date;return t.event_date<=s&&r>=s})}function Cn(e,s){const t=`${s}-01`,r=new Date(`${t}T00:00:00`),l=`${s}-${String(new Date(r.getFullYear(),r.getMonth()+1,0).getDate()).padStart(2,"0")}`,o=e.end_date||e.event_date;return e.event_date<=l&&o>=t}function Gd(e){const s=e.flatMap(o=>[o.event_date,o.end_date||o.event_date]).filter(Boolean).sort();if(!s.length)return[Ea(Ls(new Date))];const t=new Date(`${s[0].slice(0,7)}-01T00:00:00`),r=new Date(`${s.at(-1).slice(0,7)}-01T00:00:00`),l=[];for(const o=new Date(t);o<=r;o.setMonth(o.getMonth()+1))l.push(`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}`);return l}function Wd(e,s){return`ฉันจะแนบ PDF หรือภาพปฏิทินการปฏิบัติงานของโรงเรียนให้คุณอ่าน
กรุณาอ่านข้อมูลจากทุกหน้า และส่งผลลัพธ์เป็น JSON โดยครอบ JSON ทั้งหมดไว้ในกล่องโค้ด Markdown ชนิด json เพียงกล่องเดียว (เปิดด้วย \`\`\`json และปิดด้วย \`\`\`) เพื่อให้ครูเห็นปุ่มคัดลอกโค้ดได้ชัดเจน ห้ามมีคำอธิบายก่อนหรือหลังกล่อง

บริบทเอกสาร: ปีการศึกษา ${e} ภาคเรียนที่ ${s}

กติกาสำคัญ:
- อ่านกิจกรรมทุกแถว รวมกิจกรรมที่เป็นช่วงวันที่ และหมายเหตุวันหยุด/วันสำคัญ
- ต้องเห็นวัน เดือน ปี ให้ครบ หากเป็น พ.ศ. ให้แปลงเป็นวันที่ ISO ค.ศ. เช่น 17 ต.ค. 2569 = 2026-10-17
- ห้ามเดาวันหรือชื่อกิจกรรม หากอ่านไม่ได้ให้ใส่ note และคงข้อมูลที่อ่านได้
- รักษาข้อความกิจกรรมและชื่อฝ่ายรับผิดชอบตามเอกสาร
- source_page คือเลขหน้าของ PDF ที่พบข้อมูล
- category เลือกได้เท่านั้น: opening, exam, student_activity, staff, holiday, deadline, meeting, other
- วันหยุดให้ is_holiday เป็น true และใส่ holiday_note

รูปแบบ JSON ที่ต้องส่งกลับ:
{
  "academic_year": ${e},
  "semester": ${s},
  "source_title": "ปฏิทินการปฏิบัติงานโรงเรียนมูลนิธิอาซิซสถาน",
  "source_revision": "วันที่ปรับปรุงตามเอกสาร",
  "source_document_name": "ชื่อไฟล์เอกสาร",
  "events": [
    {
      "event_date": "2026-10-17",
      "end_date": null,
      "label": "ชื่อกิจกรรมตามเอกสาร",
      "description": "รายละเอียดเพิ่มเติม",
      "category": "opening",
      "responsible_unit": "ฝ่าย/กลุ่มสาระผู้รับผิดชอบ",
      "week_number": 1,
      "is_holiday": false,
      "holiday_note": "",
      "event_type": "other",
      "round_number": null,
      "source_page": 1,
      "note": "ข้อสังเกตจากการอ่านเอกสาร"
    }
  ]
}

ห้ามสร้างรายการซ้ำ ห้ามตัดรายการที่อยู่หลังช่วงเปิดเรียน และห้ามตัดกิจกรรมต่อเนื่องหลังสิ้นสุดภาคเรียน เช่น งานในเดือนเมษายน ให้ใส่เข้ามาตามเอกสารทั้งหมด`}function us(e){return String(e??"").trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim()}function ps(e){const t=String(e??"").trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);if(!t)return"";let r=Number(t[1]);r>2400&&(r-=543);const l=Number(t[2]),o=Number(t[3]),p=new Date(Date.UTC(r,l-1,o));return p.getUTCFullYear()!==r||p.getUTCMonth()!==l-1||p.getUTCDate()!==o?"":`${r}-${String(l).padStart(2,"0")}-${String(o).padStart(2,"0")}`}function Yd(e){const s=ps(e.event_date??e.start_date??e.date),t=e.end_date?ps(e.end_date):null,r=String(e.label??e.title??e.activity??"").trim(),l=ct[e.category]?e.category:"other";return{event_date:s,end_date:t||null,label:r,description:String(e.description??e.details??"").trim(),category:l,responsible_unit:String(e.responsible_unit??e.responsible??e.owner??"").trim(),week_number:Number.isInteger(Number(e.week_number))?Number(e.week_number):null,is_holiday:e.is_holiday===!0||e.is_holiday==="true",holiday_note:String(e.holiday_note??e.holiday??"").trim(),event_type:Ln[e.event_type]?e.event_type:"other",round_number:Number.isInteger(Number(e.round_number))?Number(e.round_number):null,source_page:Number.isInteger(Number(e.source_page))?Number(e.source_page):null,note:String(e.note??"").trim()}}function Kd(e,s=!1){const t=ct[e.category]||ct.other;return`<div class="${s?"text-[10px]":"text-xs"} rounded-lg border px-2 py-1 ${t.chip} truncate" title="${We(e.label)}">${t.icon} ${We(e.label)}</div>`}function Jd(e,s,t,{manager:r=!1}={}){const l=cs[t%cs.length],o=new Date(`${e}-01T00:00:00`),p=new Date(o.getFullYear(),o.getMonth()+1,0).getDate(),n=o.getDay(),i=[];for(let a=0;a<n;a++)i.push('<div class="min-h-[74px] bg-gray-50/50"></div>');for(let a=1;a<=p;a++){const u=`${e}-${String(a).padStart(2,"0")}`,f=Vd(s,u);i.push(`<div class="min-h-[74px] p-1.5 border-t border-r border-gray-100 bg-white ${f.some(x=>x.is_holiday)?"bg-rose-50/60":""}">
      <div class="flex items-center justify-between gap-1 mb-1"><span class="text-[11px] font-bold ${f.some(x=>x.is_holiday)?"text-rose-600":"text-gray-500"}">${a}</span>${f.length?`<span class="text-[9px] text-gray-400">${f.length}</span>`:""}</div>
      <div class="space-y-1">${f.slice(0,3).map(x=>Kd(x,!0)).join("")}${f.length>3?`<div class="text-[10px] text-gray-400 px-1">+ อีก ${f.length-3}</div>`:""}</div>
    </div>`)}const d=s.filter(a=>Cn(a,e));return`<section class="rounded-3xl border ${l.border} bg-white shadow-sm overflow-hidden work-calendar-month" data-wcal-month="${e}">
    <div class="${l.header} text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2">
      <div><h2 class="font-extrabold text-base">${We(In(e))}</h2><p class="text-[11px] text-white/80">ปฏิทินกิจกรรมและกำหนดการ</p></div>
      <span class="text-xs bg-white/15 rounded-full px-3 py-1">${d.length} รายการ</span>
    </div>
    <div class="grid grid-cols-7 border-l border-gray-100">${zd.map(a=>`<div class="text-center text-[10px] sm:text-xs font-bold ${l.text} ${l.soft} py-2 border-t border-r border-gray-100">${a}</div>`).join("")}${i.join("")}</div>
    <div class="border-t ${l.border} ${l.soft} p-3 sm:p-4">
      <div class="overflow-x-auto"><table class="w-full text-xs min-w-[680px]"><thead><tr class="text-gray-500 text-left"><th class="py-2 px-2 w-[18%]">วัน/เดือน/ปี</th><th class="py-2 px-2">กิจกรรม/งาน</th><th class="py-2 px-2 w-[22%]">ผู้รับผิดชอบ</th><th class="py-2 px-2 w-[12%]">สัปดาห์</th><th class="py-2 px-2 w-[16%]">หมายเหตุ</th>${r?'<th class="py-2 px-2 w-[86px]">จัดการ</th>':""}</tr></thead><tbody class="divide-y divide-white/80">${d.length?d.map(a=>{const u=a.end_date&&a.end_date!==a.event_date?`${bt(a.event_date,!0)} – ${bt(a.end_date,!0)}`:bt(a.event_date,!0),f=a.is_holiday?'<span class="ml-1 text-rose-600 font-bold">วันหยุด</span>':"";return`<tr class="align-top"><td class="py-2 px-2 font-semibold ${a.is_holiday?"text-rose-600":"text-gray-700"}">${u}${f}</td><td class="py-2 px-2"><div class="font-bold text-gray-800">${We(a.label)}</div>${a.description?`<div class="text-gray-500 mt-0.5">${We(a.description)}</div>`:""}</td><td class="py-2 px-2 text-gray-600">${We(a.responsible_unit||"—")}</td><td class="py-2 px-2 text-gray-600">${a.week_number?`สัปดาห์ที่ ${a.week_number}`:"—"}</td><td class="py-2 px-2 text-gray-500">${We(a.holiday_note||a.note||"—")}</td>${r?`<td class="py-2 px-2 whitespace-nowrap"><div class="flex flex-wrap gap-1.5"><button type="button" class="wcal-edit-btn inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100" data-ev-id="${a.id}" title="แก้ไขกิจกรรม">✏️ แก้ไข</button><button type="button" class="wcal-del-btn inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100" data-ev-id="${a.id}" title="ลบกิจกรรม">🗑️ ลบ</button></div></td>`:""}</tr>`}).join(""):`<tr><td colspan="${r?6:5}" class="py-6 text-center text-gray-400">ยังไม่มีรายการในเดือนนี้</td></tr>`}</tbody></table></div>
    </div>
  </section>`}function Qd({academicYear:e,semester:s,events:t,teacher:r,importEvents:l}){var c;(c=document.getElementById("wcal-ai-modal"))==null||c.remove();const o=document.createElement("div");o.id="wcal-ai-modal",o.className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4",o.innerHTML=`<div class="bg-white w-full sm:max-w-6xl max-h-[95vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl">
    <div class="sticky top-0 z-10 bg-white/95 backdrop-blur border-b border-gray-100 px-5 sm:px-7 py-4 flex items-start justify-between gap-4"><div><h3 class="font-bold text-gray-800">🤖 เพิ่มปฏิทินจาก JSON ที่ AI สร้าง</h3><p class="text-xs text-gray-500 mt-1">อัปโหลด PDF/ภาพให้ AI ภายนอก แล้วนำ JSON กลับมาตรวจสอบที่นี่ก่อนบันทึก</p></div><button id="wcal-ai-close" class="text-gray-400 hover:text-gray-700 text-xl">✕</button></div>
    <div class="p-5 sm:p-7 space-y-5">
      <div class="rounded-2xl border border-violet-100 bg-violet-50 p-4 text-xs text-violet-900 leading-relaxed"><b>ความปลอดภัย:</b> ระบบจะไม่ส่งข้อมูลเข้า database จาก JSON ทันที ต้องตรวจสอบรายการและกดยืนยันก่อนทุกครั้ง รายการวันที่และชื่อซ้ำจะถูกข้ามโดยไม่เขียนทับข้อมูลเดิม</div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4"><section class="rounded-2xl border border-gray-200 p-4"><div class="flex items-center justify-between gap-2 mb-2"><div><h4 class="font-semibold text-sm text-gray-800">1) Prompt สำหรับ AI</h4><p class="text-[11px] text-gray-400 mt-0.5">กดสร้าง Prompt ก่อนคัดลอก แล้วแนบเอกสารต้นฉบับให้ AI</p></div><div class="flex gap-2"><button id="wcal-ai-generate" type="button" class="text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 px-3 py-1.5 rounded-lg">⚡ สร้าง Prompt</button><button id="wcal-ai-copy" type="button" hidden disabled aria-disabled="true" class="text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg disabled:opacity-40">📋 คัดลอก</button></div></div><textarea id="wcal-ai-prompt" readonly rows="18" placeholder="กด ⚡ สร้าง Prompt ก่อนคัดลอก" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs leading-5 resize-y bg-gray-50"></textarea></section>
      <section class="rounded-2xl border border-gray-200 p-4"><h4 class="font-semibold text-sm text-gray-800">2) วาง JSON ที่ AI สร้าง</h4><p class="text-[11px] text-gray-400 mt-0.5 mb-2">รองรับ JSON ที่ครอบด้วย \`\`\`json ... \`\`\`</p><textarea id="wcal-ai-json" rows="18" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs leading-5 resize-y font-mono" placeholder="วาง JSON ที่ได้จาก AI ที่นี่"></textarea><button id="wcal-ai-parse" class="w-full mt-3 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold">🔍 ตรวจสอบ JSON และแสดงตัวอย่าง</button><p id="wcal-ai-error" class="hidden text-xs text-red-600 mt-2 whitespace-pre-wrap"></p></section></div>
      <section id="wcal-ai-preview-wrap" class="hidden rounded-2xl border border-gray-200 overflow-hidden"><div class="bg-gray-50 px-4 py-3 border-b border-gray-200"><h4 class="font-semibold text-sm text-gray-800">3) ตรวจสอบก่อนนำเข้า</h4><p id="wcal-ai-summary" class="text-xs text-gray-500 mt-0.5"></p><p class="text-[11px] text-amber-700 mt-1">หากรายการใดขึ้น “ข้อมูลไม่ครบ” ให้กด 🗑️ ลบรายการนี้ก่อนยืนยันนำเข้า</p></div><div id="wcal-ai-preview" class="p-4 space-y-2 max-h-[40vh] overflow-y-auto"></div></section>
    </div><div class="sticky bottom-0 bg-white/95 backdrop-blur border-t border-gray-100 px-5 sm:px-7 py-4 flex flex-col-reverse sm:flex-row justify-end gap-2"><button id="wcal-ai-cancel" class="px-5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button><button id="wcal-ai-apply" disabled class="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold disabled:opacity-40">✅ ยืนยันนำเข้าปฏิทิน</button></div></div>`,document.body.appendChild(o);const p=o.querySelector("#wcal-ai-prompt"),n=o.querySelector("#wcal-ai-copy"),i=$s({copyButton:n}),d=()=>o.remove();o.querySelector("#wcal-ai-close").onclick=d,o.querySelector("#wcal-ai-cancel").onclick=d,o.addEventListener("click",v=>{v.target===o&&d()}),o.querySelector("#wcal-ai-generate").onclick=()=>{p.value=Wd(e,s),i.markGenerated(),n.textContent="📋 คัดลอก",S("สร้าง Prompt ปฏิทินแล้ว","success")},n.onclick=async v=>{if(!i.isReady()){S("กรุณากด “สร้าง Prompt” ก่อนคัดลอก","warning");return}try{await navigator.clipboard.writeText(p.value),v.currentTarget.textContent="คัดลอกแล้ว ✅",setTimeout(()=>{document.body.contains(v.currentTarget)&&(v.currentTarget.textContent="📋 คัดลอก")},1500)}catch{p.select(),document.execCommand("copy"),S("คัดลอกแล้ว ✅","success")}};const a=o.querySelector("#wcal-ai-error"),u=o.querySelector("#wcal-ai-preview-wrap"),f=o.querySelector("#wcal-ai-preview"),x=o.querySelector("#wcal-ai-summary"),y=o.querySelector("#wcal-ai-apply");let b=[];const C=()=>{const v=b.filter(P=>!P.event_date||!P.label||P.end_date&&P.end_date<P.event_date),O=b.filter(P=>P.duplicate);x.textContent=`ทั้งหมด ${b.length} รายการ · ซ้ำ ${O.length} รายการ · ${v.length?`ข้อมูลไม่ครบ ${v.length} รายการ`:"พร้อมตรวจสอบและนำเข้า"}`,y.disabled=!b.length||v.length>0,f.innerHTML=b.map((P,D)=>`<div class="rounded-2xl border ${P.duplicate?"border-amber-200 bg-amber-50/50":"border-gray-200 bg-white"} p-3"><div class="flex flex-wrap items-start justify-between gap-2"><div><p class="font-bold text-sm text-gray-800">${D+1}. ${We(P.label||"ไม่พบชื่อกิจกรรม")}</p><p class="text-xs text-gray-500 mt-1">${P.event_date?bt(P.event_date,!0):"ไม่พบวันที่"}${P.end_date?` – ${bt(P.end_date,!0)}`:""} · ${We((ct[P.category]||ct.other).label)}</p><p class="text-xs text-gray-500 mt-1">ผู้รับผิดชอบ: ${We(P.responsible_unit||"—")} · สัปดาห์: ${P.week_number||"—"} · หน้า ${P.source_page||"—"}</p>${P.note?`<p class="text-[11px] text-amber-700 mt-1">หมายเหตุ AI: ${We(P.note)}</p>`:""}</div><div class="flex flex-wrap items-center gap-2"><span class="text-[11px] font-semibold px-2.5 py-1 rounded-lg ${P.duplicate?"bg-amber-100 text-amber-700":!P.event_date||!P.label?"bg-red-100 text-red-700":"bg-emerald-100 text-emerald-700"}">${P.duplicate?"รายการซ้ำ จะข้าม":!P.event_date||!P.label?"ข้อมูลไม่ครบ":"ผ่านการตรวจรูปแบบ"}</span><button type="button" class="wcal-preview-delete inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100" data-wcal-preview-delete="${D}" title="นำรายการนี้ออกจากชุดนำเข้า">🗑️ ลบรายการนี้</button></div></div></div>`).join("")};f.addEventListener("click",v=>{const O=v.target.closest("[data-wcal-preview-delete]");if(!O)return;const P=Number(O.dataset.wcalPreviewDelete);!Number.isInteger(P)||!b[P]||(b.splice(P,1),C())}),o.querySelector("#wcal-ai-parse").onclick=()=>{a.classList.add("hidden");try{const v=JSON.parse(us(o.querySelector("#wcal-ai-json").value)),O=Array.isArray(v)?v:v.events??v.calendar_events??v.items??v.data;if(!Array.isArray(O)||!O.length)throw new Error("ไม่พบรายการ events ใน JSON");const P=Number(v.academic_year??e),D=Number(v.semester??s);if(P!==Number(e)||D!==Number(s))throw new Error(`JSON ระบุภาคเรียน ${D}/${P} แต่หน้าปัจจุบันคือ ${s}/${e}`);const I=v.source_title||v.title||"ปฏิทินปฏิบัติงาน";b=O.map(R=>({...Yd(R),source_title:I,source_revision:v.source_revision||"",source_document_name:v.source_document_name||""})),b.forEach(R=>{R.duplicate=t.some(A=>A.event_date===R.event_date&&String(A.label).trim().toLowerCase()===R.label.toLowerCase())}),u.classList.remove("hidden"),C(),o.dataset.sourceTitle=I,o.dataset.sourceRevision=v.source_revision||"",o.dataset.sourceDocumentName=v.source_document_name||""}catch(v){a.textContent=`อ่าน JSON ไม่สำเร็จ: ${v.message}`,a.classList.remove("hidden"),u.classList.add("hidden"),b=[],y.disabled=!0}},y.onclick=async()=>{var v;if(!y.disabled&&confirm(`ยืนยันนำเข้ากิจกรรม ${b.length} รายการในภาคเรียน ${s}/${e}?
รายการที่ซ้ำจะถูกข้าม และข้อมูลเดิมจะไม่ถูกเขียนทับ`)){y.disabled=!0,y.textContent="กำลังบันทึก...";try{const O=await l({academicYear:e,semester:s,sourceTitle:o.dataset.sourceTitle||"ปฏิทินปฏิบัติงาน",sourceRevision:o.dataset.sourceRevision||"",sourceDocumentName:o.dataset.sourceDocumentName||"",rawPayload:JSON.parse(us(o.querySelector("#wcal-ai-json").value)),events:b,createdByTeacherId:r==null?void 0:r.id});S(`นำเข้าสำเร็จ ${(O==null?void 0:O.inserted_count)??b.length} รายการ${O!=null&&O.skipped_count?` · ข้ามรายการซ้ำ ${O.skipped_count} รายการ`:""} ✅`,"success"),d(),await((v=window._reloadWorkCalendar)==null?void 0:v.call(window))}catch(O){S(`นำเข้าไม่สำเร็จ: ${O.message}`,"error"),y.disabled=!1,y.textContent="✅ ยืนยันนำเข้าปฏิทิน"}}}}async function Bn({manager:e=!1,teacher:s=null}={}){var I,R,A,h;const{getWorkCalendarEvents:t,getAcademicTerms:r,getSystemConfig:l,createWorkCalendarEvent:o,updateWorkCalendarEvent:p,deleteWorkCalendarEvent:n,replaceWorkCalendarItems:i,importWorkCalendarEvents:d}=await he(async()=>{const{getWorkCalendarEvents:g,getAcademicTerms:m,getSystemConfig:E,createWorkCalendarEvent:w,updateWorkCalendarEvent:$,deleteWorkCalendarEvent:L,replaceWorkCalendarItems:N,importWorkCalendarEvents:M}=await import("./api-BBfYwJPH.js").then(_=>_.e$);return{getWorkCalendarEvents:g,getAcademicTerms:m,getSystemConfig:E,createWorkCalendarEvent:w,updateWorkCalendarEvent:$,deleteWorkCalendarEvent:L,replaceWorkCalendarItems:N,importWorkCalendarEvents:M}},__vite__mapDeps([0,1,2,3]));Se(e?"work-calendar":"work-calendar-view"),document.getElementById("page-title").textContent="ปฏิทินปฏิบัติงาน";const a=await l().catch(()=>({})),u=Number(a.academicYear??a.academic_year??new Date().getFullYear()+543),f=Number(a.semester??1),y=[...await r().catch(()=>[]),{academic_year:u,semester:1},{academic_year:u,semester:2},{academic_year:u,semester:f,is_current:!0}].filter((g,m,E)=>E.findIndex(w=>Number(w.academic_year)===Number(g.academic_year)&&Number(w.semester)===Number(g.semester))===m).sort((g,m)=>Number(m.academic_year)-Number(g.academic_year)||Number(m.semester)-Number(g.semester));let b=u,C=f;const c=y.map(g=>`<option value="${Number(g.academic_year)}-${Number(g.semester)}" ${Number(g.academic_year)===b&&Number(g.semester)===C?"selected":""}>ภาคเรียนที่ ${Number(g.semester)}/${Number(g.academic_year)}${g.is_current?" (ปัจจุบัน)":""}</option>`).join("");_e(`<div class="animate-fade max-w-7xl mx-auto pb-8"><div class="flex flex-wrap items-start justify-between gap-3 mb-5"><div><p class="text-xs text-gray-400 mb-1">ปฏิทินทางการของโรงเรียน · แสดงตามเดือนและตารางกิจกรรม</p><div class="flex flex-wrap items-center gap-2"><select id="wcal-term" class="border border-indigo-200 bg-indigo-50 text-indigo-700 rounded-xl px-3 py-2 text-sm font-bold outline-none">${c}</select><span id="wcal-period" class="text-xs text-gray-500"></span></div></div>${e?'<div class="flex flex-wrap gap-2"><button id="wcal-ai-import" class="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-sm">🤖 นำเข้าจาก AI JSON</button><button id="wcal-create-btn" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm">＋ เพิ่มกิจกรรม</button></div>':""}</div>
    <div class="rounded-3xl border border-sky-100 bg-sky-50 p-4 sm:p-5 mb-5"><div class="flex flex-wrap items-start gap-3"><div class="text-2xl">📅</div><div class="flex-1 min-w-[240px]"><h2 class="font-extrabold text-sky-900">ปฏิทินการปฏิบัติงานโรงเรียน</h2><p class="text-xs text-sky-700 mt-1">รูปแบบนี้ยึดโครงสร้างปฏิทินฝ่ายวิชาการ: ปฏิทินรายเดือน กิจกรรม ผู้รับผิดชอบ สัปดาห์ และวันหยุดสำคัญ</p></div><span id="wcal-source-badge" class="text-[11px] font-semibold text-sky-700 bg-white/70 border border-sky-100 rounded-full px-3 py-1.5">ยังไม่ได้ระบุเอกสารต้นทาง</span></div></div>
    <div id="wcal-summary" class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5"></div>
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 sm:p-4 mb-5"><div class="grid grid-cols-1 md:grid-cols-[1fr_180px_180px] gap-2"><input id="wcal-search" class="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-200" placeholder="🔎 ค้นหากิจกรรม ผู้รับผิดชอบ หรือหมายเหตุ"><select id="wcal-category" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white"><option value="">ทุกประเภท</option>${Object.entries(ct).map(([g,m])=>`<option value="${g}">${m.icon} ${m.label}</option>`).join("")}</select><select id="wcal-month" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white"><option value="">ทุกเดือน</option></select></div></div>
    <div id="wcal-body"><div class="flex justify-center py-16 text-gray-400 text-sm">กำลังโหลด...</div></div>
  </div>${e?`<div id="wcal-modal" class="hidden fixed inset-0 z-[80] flex items-center justify-center p-4"><div class="absolute inset-0 bg-black/40 backdrop-blur-sm" id="wcal-modal-backdrop"></div><div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto"><div class="p-5 sm:p-6"><h3 id="wcal-modal-title" class="text-lg font-bold text-gray-800 mb-4">เพิ่มกิจกรรม</h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><label class="text-xs font-semibold text-gray-500">ประเภทกิจกรรม<select id="wcal-event-type" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white">${Object.entries(Ln).map(([g,m])=>`<option value="${g}">${m}</option>`).join("")}</select></label><label class="text-xs font-semibold text-gray-500">หมวดหมู่<select id="wcal-event-category" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white">${Object.entries(ct).map(([g,m])=>`<option value="${g}">${m.icon} ${m.label}</option>`).join("")}</select></label><label class="text-xs font-semibold text-gray-500">วันที่เริ่มต้น *<input id="wcal-date" type="date" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm"></label><label class="text-xs font-semibold text-gray-500">วันที่สิ้นสุด<input id="wcal-end-date" type="date" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm"></label><label class="text-xs font-semibold text-gray-500 sm:col-span-2">ชื่อกิจกรรม *<input id="wcal-label" maxlength="180" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="เช่น เปิดเรียนภาคเรียนที่ 2/2569"></label><label class="text-xs font-semibold text-gray-500">ผู้รับผิดชอบ<input id="wcal-responsible" maxlength="180" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="ฝ่ายวิชาการ"></label><label class="text-xs font-semibold text-gray-500">สัปดาห์ที่<input id="wcal-week" type="number" min="1" max="99" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm" placeholder="เช่น 1"></label><label class="text-xs font-semibold text-gray-500 sm:col-span-2">รายละเอียด<textarea id="wcal-desc" rows="2" maxlength="800" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm resize-y"></textarea></label><label class="text-xs font-semibold text-gray-500 sm:col-span-2">หมายเหตุ/วันหยุด<textarea id="wcal-note" rows="2" maxlength="500" class="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-sm resize-y"></textarea></label><label class="sm:col-span-2 flex items-center gap-2 text-sm text-rose-700"><input id="wcal-holiday" type="checkbox" class="w-4 h-4"> ทำเครื่องหมายเป็นวันหยุด/วันสำคัญ</label></div><div class="mt-4"><p class="text-xs font-semibold text-gray-500 mb-2">Checklist เดิม (ถ้ามี)</p><div id="wcal-items-list" class="space-y-2"></div><button id="wcal-add-item" class="mt-2 text-indigo-600 text-sm font-semibold">＋ เพิ่มรายการ</button></div><div class="flex gap-3 mt-6"><button id="wcal-modal-cancel" class="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600">ยกเลิก</button><button id="wcal-modal-save" class="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold">บันทึก</button></div></div></div></div>`:""}`);let v=[],O=null;const P=async()=>{const g=document.getElementById("wcal-body");g.innerHTML='<div class="flex justify-center py-16 text-gray-400 text-sm">กำลังโหลด...</div>';try{v=(await t(b,C)).map(Ud),D()}catch(m){g.innerHTML=`<div class="text-center py-12 text-red-500 text-sm">โหลดไม่สำเร็จ: ${We(m.message)}</div>`}},D=()=>{var W,ae,X;const g=String(((W=document.getElementById("wcal-search"))==null?void 0:W.value)??"").trim().toLowerCase(),m=((ae=document.getElementById("wcal-category"))==null?void 0:ae.value)??"",E=((X=document.getElementById("wcal-month"))==null?void 0:X.value)??"",w=v.filter(q=>{const V=[q.label,q.description,q.responsible_unit,q.note,q.holiday_note].join(" ").toLowerCase();return(!g||V.includes(g))&&(!m||q.category===m)&&(!E||Ea(q.event_date)===E||Ea(q.end_date||q.event_date)===E)}),$=Gd(w.length?w:v),L=document.getElementById("wcal-month"),N=L==null?void 0:L.value;L&&(L.innerHTML=`<option value="">ทุกเดือน</option>${$.map(q=>`<option value="${q}">${We(In(q))}</option>`).join("")}`,$.includes(N)?L.value=N:E&&(L.value=E));const M=document.getElementById("wcal-summary"),_=Ls(new Date),k=v.filter(q=>(q.end_date||q.event_date)>=_).length,T=v.filter(q=>q.category==="exam").length,z=v.filter(q=>q.is_holiday||q.category==="holiday").length;M.innerHTML=[["📋",v.length,"กิจกรรมทั้งหมด","bg-indigo-50 text-indigo-700"],["⏳",k,"กิจกรรมที่ยังไม่สิ้นสุด","bg-emerald-50 text-emerald-700"],["📝",T,"รายการสอบ","bg-violet-50 text-violet-700"],["🔴",z,"วันหยุด/วันสำคัญ","bg-rose-50 text-rose-700"]].map(([q,V,ne,H])=>`<div class="rounded-2xl border border-gray-100 bg-white shadow-sm px-4 py-3 flex items-center gap-3"><span class="w-10 h-10 rounded-xl ${H} flex items-center justify-center text-lg">${q}</span><div><p class="text-xl font-extrabold text-gray-800">${V}</p><p class="text-[11px] text-gray-500">${ne}</p></div></div>`).join("");const j=v.find(q=>q.source_document_name||q.source_revision),F=document.getElementById("wcal-source-badge");F&&(F.textContent=j?`📄 ${j.source_document_name||"เอกสารฝ่ายวิชาการ"}${j.source_revision?` · ฉบับ ${j.source_revision}`:""}`:"📝 เพิ่มด้วยมือ/ข้อมูลเดิม");const U=document.getElementById("wcal-period");U&&(U.textContent=v.length?`${bt(v[0].event_date,!0)} – ${bt(v.at(-1).end_date||v.at(-1).event_date,!0)}`:"ยังไม่มีช่วงวันที่"),document.getElementById("wcal-body").innerHTML=w.length?`<div class="space-y-5">${$.map((q,V)=>Jd(q,w.filter(ne=>Cn(ne,q)),V,{manager:e})).join("")}</div>`:'<div class="rounded-3xl border border-dashed border-gray-200 bg-white text-center py-16 text-gray-400 text-sm">ไม่พบกิจกรรมตามตัวกรอง</div>'};if(window._reloadWorkCalendar=P,(I=document.getElementById("wcal-term"))==null||I.addEventListener("change",async g=>{const[m,E]=g.target.value.split("-").map(Number);b=m,C=E,await P()}),(R=document.getElementById("wcal-search"))==null||R.addEventListener("input",D),(A=document.getElementById("wcal-category"))==null||A.addEventListener("change",D),(h=document.getElementById("wcal-month"))==null||h.addEventListener("change",D),e){const g=w=>{const $=document.getElementById("wcal-items-list"),L=document.createElement("div");L.className="flex gap-2 items-center",L.innerHTML=`<input maxlength="150" value="${We(w)}" class="flex-1 border border-gray-200 rounded-xl px-3 py-1.5 text-sm"><button class="wcal-remove-item text-gray-400 hover:text-rose-500">✕</button>`,L.querySelector("button").onclick=()=>L.remove(),$.appendChild(L)},m=()=>{document.getElementById("wcal-modal").classList.add("hidden"),O=null},E=w=>{O=(w==null?void 0:w.id)??null,document.getElementById("wcal-modal-title").textContent=w?"แก้ไขกิจกรรม":"เพิ่มกิจกรรม",document.getElementById("wcal-event-type").value=(w==null?void 0:w.event_type)??"other",document.getElementById("wcal-event-category").value=(w==null?void 0:w.category)??"other",document.getElementById("wcal-date").value=(w==null?void 0:w.event_date)??"",document.getElementById("wcal-end-date").value=(w==null?void 0:w.end_date)??"",document.getElementById("wcal-label").value=(w==null?void 0:w.label)??"",document.getElementById("wcal-responsible").value=(w==null?void 0:w.responsible_unit)??"",document.getElementById("wcal-week").value=(w==null?void 0:w.week_number)??"",document.getElementById("wcal-desc").value=(w==null?void 0:w.description)??"",document.getElementById("wcal-note").value=(w==null?void 0:w.holiday_note)??(w==null?void 0:w.note)??"",document.getElementById("wcal-holiday").checked=!!(w!=null&&w.is_holiday),document.getElementById("wcal-items-list").innerHTML="",((w==null?void 0:w.work_calendar_items)??[]).forEach($=>g($.item_label)),document.getElementById("wcal-modal").classList.remove("hidden")};document.getElementById("wcal-create-btn").onclick=()=>E(),document.getElementById("wcal-modal-cancel").onclick=m,document.getElementById("wcal-modal-backdrop").onclick=m,document.getElementById("wcal-add-item").onclick=()=>g(""),document.getElementById("wcal-body").addEventListener("click",async w=>{const $=w.target.closest(".wcal-edit-btn"),L=w.target.closest(".wcal-del-btn");if($){const N=v.find(M=>Number(M.id)===Number($.dataset.evId));N&&E(N)}if(L){const N=v.find(M=>Number(M.id)===Number(L.dataset.evId));if(!N||!confirm(`ลบ “${N.label}” ใช่ไหม?`))return;try{await n(N.id),S("ลบกิจกรรมแล้ว","success"),await P()}catch(M){S(`ลบไม่สำเร็จ: ${M.message}`,"error")}}}),document.getElementById("wcal-modal-save").onclick=async()=>{const w=document.getElementById("wcal-event-type").value,$=document.getElementById("wcal-event-category").value,L=document.getElementById("wcal-date").value,N=document.getElementById("wcal-end-date").value||null,M=document.getElementById("wcal-label").value.trim();if(!L||!M)return S("กรุณากรอกวันที่และชื่อกิจกรรม","warning");if(N&&N<L)return S("วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่มต้น","warning");const _={eventType:w,eventDate:L,endDate:N,label:M,description:document.getElementById("wcal-desc").value.trim(),category:$,responsibleUnit:document.getElementById("wcal-responsible").value.trim(),weekNumber:Number(document.getElementById("wcal-week").value)||null,isHoliday:document.getElementById("wcal-holiday").checked,holidayNote:document.getElementById("wcal-note").value.trim()},k=document.getElementById("wcal-modal-save");k.disabled=!0,k.textContent="กำลังบันทึก...";try{let T;O?(T=await p(O,_),await i(O,[...document.querySelectorAll("#wcal-items-list input")].map(z=>z.value.trim()).filter(Boolean))):(T=await o({..._,academicYear:b,semester:C,createdByTeacherId:s==null?void 0:s.id}),await i(T.id,[...document.querySelectorAll("#wcal-items-list input")].map(z=>z.value.trim()).filter(Boolean))),m(),S("บันทึกกิจกรรมแล้ว","success"),await P()}catch(T){S(`บันทึกไม่สำเร็จ: ${T.message}`,"error")}finally{k.disabled=!1,k.textContent="บันทึก"}},document.getElementById("wcal-ai-import").onclick=()=>Qd({academicYear:b,semester:C,events:v,teacher:s,importEvents:w=>d(w)})}await P()}async function Zd(){return Bn({manager:!1})}async function Tn(e){return Bn({manager:!0,teacher:e})}function Xd(e){return e.filter(s=>s.category==="ศาสนา"||["AGM","AGMVOC"].includes(s.subject_group)).concat(e.filter(s=>!s.category&&!["AGM","AGMVOC","ACDMVOC"].includes(s.subject_group))).filter((s,t,r)=>r.findIndex(l=>l.id===s.id)===t)}async function jn(){Se("religion-groups"),document.getElementById("page-title").textContent="กลุ่มรายวิชาศาสนา",_e(`<div class="max-w-4xl mx-auto animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">จัดกลุ่มย่อยครูศาสนา • หัวหน้ากลุ่มย่อยจะเข้ามาเพิ่มสมาชิกในกลุ่มของตัวเอง และมี Dashboard ติดตามความคืบหน้า</p>
      </div>
      <button id="btn-add-rg"
        class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl flex items-center gap-2">
        <span class="text-base">＋</span> เพิ่มกลุ่ม
      </button>
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div id="rg-table-wrap">
        <div class="flex items-center justify-center py-16 text-gray-400">
          <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg> กำลังโหลด...
        </div>
      </div>
    </div>
  </div>`);let e=[],s=[];try{[e,s]=await Promise.all([gt(),ze()])}catch{S("โหลดข้อมูลไม่สำเร็จ","error");return}Wt(e),document.getElementById("btn-add-rg").onclick=()=>An(null,s,async()=>{const t=await gt();Wt(t)})}function Wt(e){const s=document.getElementById("rg-table-wrap");if(s){if(!e.length){s.innerHTML=`<div class="text-center py-16 text-gray-400">
      <p class="text-4xl mb-3">🕌</p>
      <p class="font-medium">ยังไม่มีกลุ่มในระบบ</p>
      <p class="text-xs mt-1">กดปุ่ม "เพิ่มกลุ่ม" เพื่อเริ่มต้น</p>
    </div>`;return}s.innerHTML=`
    <table class="w-full text-sm">
      <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
        <tr>
          <th class="px-5 py-3 text-left">ชื่อกลุ่ม</th>
          <th class="px-5 py-3 text-left">หัวหน้ากลุ่ม</th>
          <th class="px-5 py-3 text-right">จัดการ</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-50" id="rg-tbody">
        ${e.map(t=>{var l;const r=t.teachers;return`<tr class="hover:bg-gray-50 transition" data-gid="${t.id}">
            <td class="px-5 py-4 font-semibold text-gray-800">🕌 ${Y(t.name)}</td>
            <td class="px-5 py-4 text-gray-600">
              ${r?`<div class="flex items-center gap-2">
                    ${r.image_url?`<img src="${r.image_url}" class="w-7 h-7 rounded-full object-cover" />`:`<div class="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500 text-xs font-bold">${Y(((l=r.full_name)==null?void 0:l.charAt(0))??"?")}</div>`}
                    <div>
                      <span class="font-medium">${Y(r.full_name)}</span>
                      ${r.teacher_code?`<span class="block text-xs font-mono text-gray-400">${r.teacher_code}</span>`:""}
                    </div>
                  </div>`:'<span class="text-gray-300 text-xs">ยังไม่ระบุ</span>'}
            </td>
            <td class="px-5 py-4 text-right">
              <button class="rg-edit text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-3" data-gid="${t.id}">แก้ไข</button>
              <button class="rg-del text-xs text-red-400 hover:text-red-600 font-medium" data-gid="${t.id}" data-name="${Y(t.name)}">ลบ</button>
            </td>
          </tr>`}).join("")}
      </tbody>
    </table>`,s.querySelectorAll(".rg-edit").forEach(t=>{t.onclick=async()=>{const r=+t.dataset.gid,o=(await gt()).find(n=>n.id===r),p=await ze();An(o,p,async()=>{Wt(await gt())})}}),s.querySelectorAll(".rg-del").forEach(t=>{t.onclick=async()=>{const r=+t.dataset.gid,l=t.dataset.name;if(confirm(`ลบกลุ่ม "${l}" ใช่ไหม?
หัวหน้ากลุ่มย่อยจะถูกถอดบทบาทออกด้วย`))try{const p=(await gt()).find(n=>n.id===r);p!=null&&p.leader_id&&await xa(p.leader_id,null,"religion_subgroup_head"),await Dr(r),S("ลบกลุ่มแล้ว","success"),Wt(await gt())}catch(o){S("ลบไม่สำเร็จ: "+o.message,"error")}}})}}function An(e,s,t){const r=!!e,l=document.createElement("div");l.className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/50 p-4";const o=[...s].sort((n,i)=>(n.full_name??"").localeCompare(i.full_name??"","th"));l.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md">
      <div class="px-6 pt-6 pb-4 border-b border-gray-100 flex items-center justify-between">
        <h3 class="font-bold text-gray-800">${r?"แก้ไขกลุ่ม":"เพิ่มกลุ่มใหม่"}</h3>
        <button class="text-gray-400 hover:text-gray-600 text-xl" id="rg-modal-close">✕</button>
      </div>
      <div class="px-6 py-5 space-y-4">
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">ชื่อกลุ่ม <span class="text-red-400">*</span></label>
          <input id="rg-name" type="text" value="${Y((e==null?void 0:e.name)??"")}" placeholder="เช่น กลุ่มที่ 1, กลุ่มฟิกห์..."
            class="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">หัวหน้ากลุ่มย่อย</label>
          <div id="rg-leader-wrap"></div>
          <p class="text-xs text-gray-400 mt-1">ครูที่ถูกเลือกจะได้รับบทบาท "หัวหน้ากลุ่มย่อย" สามารถเข้าไปเพิ่มสมาชิกในกลุ่มของตัวเอง และมี Dashboard ติดตามความคืบหน้าของกลุ่ม</p>
        </div>
      </div>
      <div class="px-6 pb-6 flex gap-3 justify-end">
        <button id="rg-cancel" class="px-4 py-2 text-sm text-gray-500 hover:text-gray-700">ยกเลิก</button>
        <button id="rg-save" class="btn-primary px-5 py-2 text-sm text-white rounded-xl">บันทึก</button>
      </div>
    </div>`,document.body.appendChild(l);const p=La({wrap:l.querySelector("#rg-leader-wrap"),teachers:o,value:(e==null?void 0:e.leader_id)??null});l.querySelector("#rg-modal-close").onclick=()=>l.remove(),l.querySelector("#rg-cancel").onclick=()=>l.remove(),l.querySelector("#rg-save").onclick=async()=>{const n=l.querySelector("#rg-name").value.trim();if(!n){S("กรุณาระบุชื่อกลุ่ม","error");return}const i=p.getValue(),d=(e==null?void 0:e.leader_id)??null,a=l.querySelector("#rg-save");a.disabled=!0,a.textContent="กำลังบันทึก...";try{r?(await Rr(e.id,{name:n,leader_id:i}),d&&d!==+i&&await xa(d,null,"religion_subgroup_head")):await Hr({name:n,leader_id:i}),i&&await xa(+i,"religion_subgroup_head"),S(r?"บันทึกแล้ว":"เพิ่มกลุ่มแล้ว","success"),l.remove(),t()}catch(u){S("บันทึกไม่สำเร็จ: "+u.message,"error"),a.disabled=!1,a.textContent="บันทึก"}}}async function Mn(e){Se("my-religion-group"),document.getElementById("page-title").textContent="กลุ่มของฉัน",_e(`<div class="max-w-2xl mx-auto animate-fade">
    <div id="mrg-content">
      <div class="flex items-center justify-center py-16 text-gray-400">
        <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`);let s=[],t=[];try{[s,t]=await Promise.all([gt(),ze()])}catch{S("โหลดข้อมูลไม่สำเร็จ","error");return}const r=s.find(x=>x.leader_id===e.id),l=document.getElementById("mrg-content");if(!r){l.innerHTML=`<div class="text-center py-16 text-gray-400">
      <p class="text-4xl mb-3">🕌</p>
      <p class="font-medium">ยังไม่ได้รับมอบหมายกลุ่มย่อย</p>
      <p class="text-xs mt-1">ติดต่อหัวหน้ากลุ่มเพื่อกำหนดกลุ่มของคุณ</p>
    </div>`;return}const o=Xd(t),[p,n]=await Promise.all([Bt().catch(()=>[]),je().catch(()=>({}))]),i=p.find(x=>x.is_current),d=Number(n.academicYear??n.academic_year),a=Number(n.semester),u=Number.isInteger(d)&&d>0?d:Number(i==null?void 0:i.academic_year),f=[1,2].includes(a)?a:Number(i==null?void 0:i.semester);await qn(r,o,u,f,e)}async function qn(e,s,t,r,l){const o=document.getElementById("mrg-content");let p=[];try{p=await qr(e.id)}catch{S("โหลดสมาชิกไม่สำเร็จ","error");return}o.innerHTML=`
    <div class="flex items-center justify-between mb-5">
      <div>
        <h3 class="font-bold text-gray-800 text-lg">🕌 ${Y(e.name)}</h3>
        <p class="text-xs text-gray-400 mt-0.5">สมาชิกในกลุ่ม ${p.length} คน</p>
      </div>
      <button id="btn-mrg-add" class="btn-primary px-4 py-2.5 text-white text-sm font-medium rounded-xl flex items-center gap-2">
        <span class="text-base">＋</span> เพิ่มสมาชิก
      </button>
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      ${p.length?`
        <ul class="divide-y divide-gray-50">
          ${p.map(n=>{var d;const i=n.teachers;return`
            <li class="px-4 sm:px-5 py-3 flex items-center gap-3">
              ${i!=null&&i.image_url?`<img src="${i.image_url}" class="w-8 h-8 rounded-full object-cover" />`:`<div class="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500 text-xs font-bold">${Y(((d=i==null?void 0:i.full_name)==null?void 0:d.charAt(0))??"?")}</div>`}
              <div class="min-w-0 flex-1">
                <span class="font-medium text-gray-800">${Y((i==null?void 0:i.full_name)??"")}</span>
                ${i!=null&&i.teacher_code?`<span class="block text-xs font-mono text-gray-400">${i.teacher_code}</span>`:""}
              </div>
              <button type="button" class="btn-mrg-course-detail shrink-0 px-3 py-2 text-xs sm:text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-xl" data-teacher-id="${Number((i==null?void 0:i.id)??n.teacher_id)}" ${!Number.isInteger(t)||![1,2].includes(r)?"disabled":""}>
                📚 ดูรายวิชา
              </button>
            </li>`}).join("")}
        </ul>`:`
        <div class="text-center py-16 text-gray-400">
          <p class="text-4xl mb-3">👥</p>
          <p class="font-medium">ยังไม่มีสมาชิกในกลุ่ม</p>
          <p class="text-xs mt-1">กดปุ่ม "เพิ่มสมาชิก" เพื่อเริ่มต้น</p>
        </div>`}
    </div>`,document.getElementById("btn-mrg-add").onclick=()=>ti(e,s,p,async()=>{await qn(e,s,t,r,l)}),o.querySelectorAll(".btn-mrg-course-detail").forEach(n=>{const i=Number(n.dataset.teacherId);n.onclick=()=>ei(i,t,r,l)})}async function ei(e,s,t,r){const l=document.getElementById("main-content");if(!(!l||!e))try{const{renderSupervisorTeacherDetail:o}=await he(async()=>{const{renderSupervisorTeacherDetail:p}=await import("./supervisor-BZA2k5nF.js");return{renderSupervisorTeacherDetail:p}},__vite__mapDeps([48,5,0,1,2,3,19,10,20,9]));await o(l,r,e,s,t,()=>Mn(r))}catch(o){S(`เปิดรายละเอียดรายวิชาไม่สำเร็จ: ${o.message}`,"error")}}function ti(e,s,t,r){const l=document.createElement("div");l.className="fixed inset-0 z-[9000] bg-white flex flex-col",l.innerHTML=`
    <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
      <h3 class="font-bold text-gray-800 text-lg">เพิ่มสมาชิกกลุ่ม "${Y(e.name)}"</h3>
      <button class="text-gray-400 hover:text-gray-600 text-2xl leading-none" id="mrg-modal-close">✕</button>
    </div>
    <div class="flex-1 overflow-y-auto px-5 py-4">
      <div class="max-w-2xl mx-auto">
        <div id="mrg-chips" class="mb-5"></div>
        <label class="block text-xs font-medium text-gray-600 mb-1">ค้นหาครูศาสนาเพื่อเพิ่ม (ชื่อหรือรหัสครู)</label>
        <div id="mrg-member-wrap"></div>
      </div>
    </div>
    <div class="px-5 py-4 border-t border-gray-100 flex gap-3 justify-end flex-shrink-0">
      <button id="mrg-cancel" class="px-4 py-2 text-sm text-gray-500 hover:text-gray-700">ยกเลิก</button>
      <button id="mrg-save" class="btn-primary px-5 py-2 text-sm text-white rounded-xl">บันทึก</button>
    </div>`,document.body.appendChild(l);const o=Sa({wrap:l.querySelector("#mrg-member-wrap"),chipsWrap:l.querySelector("#mrg-chips"),teachers:s,value:t.map(p=>p.teacher_id)});l.querySelector("#mrg-modal-close").onclick=()=>l.remove(),l.querySelector("#mrg-cancel").onclick=()=>l.remove(),l.querySelector("#mrg-save").onclick=async()=>{const p=o.getValue(),n=l.querySelector("#mrg-save");n.disabled=!0,n.textContent="กำลังบันทึก...";try{await Gr(e.id,p),l.remove(),await r(),ai(e,s.filter(i=>p.includes(i.id)))}catch(i){S("บันทึกไม่สำเร็จ: "+i.message,"error"),n.disabled=!1,n.textContent="บันทึก"}}}function ai(e,s){const t=document.createElement("div");t.className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/50 p-4",t.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md">
      <div class="px-6 pt-6 pb-4 border-b border-gray-100">
        <h3 class="font-bold text-gray-800">✅ บันทึกสมาชิกกลุ่ม "${Y(e.name)}" แล้ว</h3>
        <p class="text-xs text-gray-400 mt-1">รายชื่อสมาชิกทั้งหมด ${s.length} คน — กรุณาตรวจสอบอีกครั้ง</p>
      </div>
      <div class="px-6 py-4 max-h-[50vh] overflow-y-auto">
        ${s.length?`<ul class="divide-y divide-gray-50">
          ${s.map(r=>{var l;return`<li class="py-2.5 flex items-center gap-3">
            ${r.image_url?`<img src="${r.image_url}" class="w-8 h-8 rounded-full object-cover" />`:`<div class="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-500 text-xs font-bold">${Y(((l=r.full_name)==null?void 0:l.charAt(0))??"?")}</div>`}
            <div>
              <span class="font-medium text-gray-800">${Y(r.full_name??"")}</span>
              ${r.teacher_code?`<span class="block text-xs font-mono text-gray-400">${r.teacher_code}</span>`:""}
            </div>
          </li>`}).join("")}
        </ul>`:'<p class="text-center text-gray-400 py-8 text-sm">ไม่มีสมาชิกในกลุ่ม</p>'}
      </div>
      <div class="px-6 pb-6 flex justify-end">
        <button id="mrg-summary-close" class="btn-primary px-5 py-2 text-sm text-white rounded-xl">ตกลง</button>
      </div>
    </div>`,document.body.appendChild(t),t.querySelector("#mrg-summary-close").onclick=()=>t.remove()}async function Nn(){Se("subject-group-requests"),document.getElementById("page-title").textContent="คำขอย้ายกลุ่มวิชา";const e=o=>o?new Date(o).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"—",s=o=>o==="sasana"?"🕌 ศาสนา":"📖 สามัญ",t={pending:{label:"🕐 รอตรวจสอบ",cls:"bg-amber-100 text-amber-700"},approved:{label:"✅ อนุมัติแล้ว",cls:"bg-emerald-100 text-emerald-700"},rejected:{label:"❌ ปฏิเสธแล้ว",cls:"bg-red-100 text-red-600"}};_e(`
  <div class="max-w-3xl mx-auto animate-fade space-y-4">
    <p class="text-xs text-gray-400">คำขอจากนักเรียนที่เห็นว่าวิชาบางวิชาถูกจัดกลุ่มสามัญ/ศาสนาผิดหลักสูตร — อนุมัติแล้วจะมีผลเฉพาะห้องที่คุณเลือกเท่านั้น</p>
    <div class="flex items-center gap-2">
      <button id="sgr-tab-pending" class="sgr-tab flex-1 py-2 rounded-xl text-sm font-semibold bg-indigo-600 text-white" data-tab="pending">รอตรวจสอบ</button>
      <button id="sgr-tab-all" class="sgr-tab flex-1 py-2 rounded-xl text-sm font-semibold bg-gray-100 text-gray-500" data-tab="all">ทั้งหมด</button>
    </div>
    <div id="sgr-list" class="space-y-3">
      <div class="text-center py-12 text-gray-400"><div class="animate-spin text-3xl mb-2">⏳</div><p class="text-sm">กำลังโหลด...</p></div>
    </div>
  </div>`);let r="pending";const l=async()=>{document.getElementById("sgr-list").innerHTML='<div class="text-center py-12 text-gray-400"><div class="animate-spin text-3xl mb-2">⏳</div><p class="text-sm">กำลังโหลด...</p></div>';const o=r==="pending"?await xs().catch(()=>[]):await Or().catch(()=>[]),p=document.getElementById("sgr-list");if(!o.length){p.innerHTML=`<div class="text-center py-16 text-gray-300"><p class="text-4xl mb-3">🔀</p><p class="text-sm">${r==="pending"?"ไม่มีคำขอรอตรวจสอบ":"ยังไม่มีคำขอ"}</p></div>`;return}p.innerHTML=o.map(n=>{var d,a;const i=t[n.status]??t.pending;return`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="font-semibold text-sm text-gray-800 truncate">${Ve(n.subject_name??"—")} <span class="text-xs text-gray-400 font-mono">${Ve(n.subject_code??"")}</span></p>
            <p class="text-xs text-gray-500 mt-0.5">${Ve(((d=n.students)==null?void 0:d.full_name)??"—")} · ${Ve(((a=n.students)==null?void 0:a.student_code)??"")} · ${Ve(n.class_level??"")}</p>
            <p class="text-xs text-gray-500 mt-1">${s(n.current_group)} → ${s(n.requested_group)}</p>
            <p class="text-[11px] text-gray-400 mt-1">${e(n.created_at)}</p>
          </div>
          <div class="flex flex-col items-end gap-2 flex-shrink-0">
            <span class="text-[11px] font-medium px-2 py-0.5 rounded-full ${i.cls}">${i.label}</span>
            ${n.status==="pending"?`<button class="sgr-review-btn text-xs font-semibold text-indigo-600 border border-indigo-200 rounded-lg px-3 py-1.5 hover:bg-indigo-50" data-id="${n.id}">ตรวจสอบ</button>`:""}
          </div>
        </div>
      </div>`}).join(""),p.querySelectorAll(".sgr-review-btn").forEach(n=>{n.addEventListener("click",()=>si(o.find(i=>i.id===Number(n.dataset.id)),l))})};document.querySelectorAll(".sgr-tab").forEach(o=>{o.addEventListener("click",()=>{r=o.dataset.tab,document.querySelectorAll(".sgr-tab").forEach(p=>{p.className=`sgr-tab flex-1 py-2 rounded-xl text-sm font-semibold ${p.dataset.tab===r?"bg-indigo-600 text-white":"bg-gray-100 text-gray-500"}`}),l()})}),await l()}function si(e,s){var l;if(!e)return;const t=document.createElement("div");t.className="fixed inset-0 z-[9000] flex items-center justify-center bg-black/50 p-4",t.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col">
      <div class="px-5 pt-5 pb-3 border-b border-gray-100 flex-shrink-0">
        <h3 class="font-bold text-gray-800">🔀 ตรวจสอบคำขอย้ายกลุ่มวิชา</h3>
        <p class="text-xs text-gray-500 mt-1">${Ve(((l=e.students)==null?void 0:l.full_name)??"—")} ขอย้าย "${Ve(e.subject_name??"")}" ${e.current_group==="sasana"?"🕌 ศาสนา":"📖 สามัญ"} → ${e.requested_group==="sasana"?"🕌 ศาสนา":"📖 สามัญ"}</p>
      </div>
      <div class="flex-1 overflow-y-auto px-5 py-4">
        <p class="text-xs text-gray-500 mb-2">เลือกห้องในระดับชั้น <b>${Ve(e.class_level??"")}</b> ที่จะให้มีผลจริง (ค่าเริ่มต้นเลือกทุกห้องที่สอนวิชารหัสเดียวกันไว้ให้แล้ว ปรับได้อิสระ):</p>
        <div id="sgr-candidates" class="space-y-1.5">
          <div class="text-center py-6 text-gray-400 text-sm">กำลังโหลดรายชื่อห้อง...</div>
        </div>
      </div>
      <div class="px-5 py-4 border-t border-gray-100 flex-shrink-0 space-y-2">
        <textarea id="sgr-comment" rows="2" placeholder="หมายเหตุ (ถ้าปฏิเสธ)" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"></textarea>
        <div class="flex gap-2">
          <button id="sgr-reject" class="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200">ปฏิเสธ</button>
          <button id="sgr-approve" class="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700">อนุมัติที่เลือก</button>
        </div>
        <button id="sgr-cancel" class="w-full text-xs text-gray-400 hover:text-gray-600">ปิด</button>
      </div>
    </div>`,document.body.appendChild(t);const r=()=>t.remove();t.querySelector("#sgr-cancel").addEventListener("click",r),Zr(e.id).then(o=>{const p=t.querySelector("#sgr-candidates");if(!o.length){p.innerHTML='<p class="text-center text-gray-400 text-sm py-4">ไม่พบห้องที่สอนวิชารหัสนี้ในระดับชั้นเดียวกัน</p>';return}p.innerHTML=o.map(n=>`
      <label class="flex items-center gap-2.5 border border-gray-100 rounded-xl px-3 py-2 cursor-pointer hover:bg-gray-50">
        <input type="checkbox" class="sgr-candidate-cb" value="${n.class_id}" checked />
        <span class="flex-1 text-sm text-gray-700">${Ve(n.class_name??"")}</span>
        <span class="text-[11px] text-gray-400">${n.student_count} คน · ${n.current_group==="sasana"?"🕌":"📖"}</span>
      </label>`).join("")}).catch(()=>{t.querySelector("#sgr-candidates").innerHTML='<p class="text-center text-red-400 text-sm py-4">โหลดรายชื่อห้องไม่สำเร็จ</p>'}),t.querySelector("#sgr-approve").addEventListener("click",async o=>{var n;const p=[...t.querySelectorAll(".sgr-candidate-cb:checked")].map(i=>Number(i.value));if(!p.length){S("เลือกอย่างน้อย 1 ห้อง","warning");return}if(confirm(`อนุมัติย้ายกลุ่มให้ ${p.length} ห้องที่เลือก?`)){o.target.disabled=!0,o.target.textContent="กำลังบันทึก...";try{await Xr(e.id,p),S("อนุมัติแล้ว ✅","success"),(n=window._refreshSubjectGroupBadge)==null||n.call(window),r(),s()}catch(i){S("บันทึกไม่สำเร็จ: "+pe(i),"error"),o.target.disabled=!1,o.target.textContent="อนุมัติที่เลือก"}}}),t.querySelector("#sgr-reject").addEventListener("click",async o=>{var n;if(!confirm("ปฏิเสธคำขอนี้?"))return;const p=t.querySelector("#sgr-comment").value.trim();o.target.disabled=!0,o.target.textContent="กำลังบันทึก...";try{await eo(e.id,p),S("ปฏิเสธคำขอแล้ว","success"),(n=window._refreshSubjectGroupBadge)==null||n.call(window),r(),s()}catch(i){S("บันทึกไม่สำเร็จ: "+pe(i),"error"),o.target.disabled=!1,o.target.textContent="ปฏิเสธ"}})}async function Dn(){Se("classroom-leaders"),document.getElementById("page-title").textContent="จัดการหัวหน้าและรองหัวหน้าห้อง",_e(`
    <div class="flex justify-center py-12 text-gray-400">
      <div class="animate-spin text-3xl mb-2">⏳</div><p class="text-sm">กำลังโหลดข้อมูลห้องเรียน...</p>
    </div>
  `);let e=[],s=[],t="manage",r="สามัญ",l="",o="",p="";const n=g=>{if(!g)return null;const m=g.match(/^(ม\.\d+|ปวช\.\d+|PR\s*\d+|อก\.\d+|อป\.\d+)/i);return m?m[1].replace(/^(PR)\s*(\d+)$/i,"PR $2").trim():null},i=g=>g?/^(PR|อก\.|อป\.)/i.test(g)?"ศาสนา":/^ปวช\./i.test(g)?"ปวช":"สามัญ":"สามัญ",d={สามัญ:["ม.1","ม.2","ม.3","ม.4","ม.5","ม.6"],ศาสนา:["PR 1","อก.1","อก.2","อก.3","อป.1","อป.2","อป.3"],ปวช:["ปวช.1","ปวช.2","ปวช.3","อก.ปวช.1","อก.ปวช.2","อก.ปวช.3"]},a=g=>e.map(m=>m.class_name).filter(m=>m&&i(m)===g).sort((m,E)=>m.localeCompare(E,"th")),u=g=>{const m=a(g),E=[...new Set(m.map($=>n($)).filter(Boolean))],w=d[g]||[];return[...new Set([...w,...E])].sort(($,L)=>$.localeCompare(L,"th"))},f=async()=>{const[g,m,E]=await Promise.all([Kt(),$t(),Er()]);s=m,e=[...new Set(g.map($=>$.class_name).filter(Boolean))].map($=>E.find(N=>N.class_name===$)||{class_name:$,head_student_id:null,vice_head_student_id:null,head_cert_url:null,vice_head_cert_url:null,show_cert:!0,notes:null})},x=g=>s.find(m=>m.id===g),y=()=>{let g=document.getElementById("hc-print-roster-styles");g||(g=document.createElement("style"),g.id="hc-print-roster-styles",document.head.appendChild(g)),g.textContent=`
      @media screen {
        #hc-print-roster-area {
          position: fixed !important;
          inset: 0 !important;
          z-index: 9000 !important;
          background-color: rgba(15, 23, 42, 0.85) !important;
          backdrop-filter: blur(4px) !important;
          overflow-y: auto !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          padding: 32px 16px !important;
        }
        .preview-sheet-wrap {
          background: white !important;
          color: black !important;
          width: 100% !important;
          max-width: 800px !important;
          padding: 40px !important;
          border-radius: 16px !important;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
          margin-top: 60px !important;
          font-family: Sarabun, sans-serif !important;
        }
        .preview-controls {
          position: fixed !important;
          top: 16px !important;
          display: flex !important;
          gap: 12px !important;
          z-index: 9001 !important;
          background: rgba(255, 255, 255, 0.1) !important;
          backdrop-filter: blur(8px) !important;
          padding: 8px 16px !important;
          border-radius: 16px !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1) !important;
        }
        .preview-btn-print {
          background: #4f46e5 !important;
          color: white !important;
          font-weight: bold !important;
          font-size: 14px !important;
          padding: 8px 16px !important;
          border-radius: 12px !important;
          transition: all 0.2s !important;
          cursor: pointer !important;
        }
        .preview-btn-print:hover {
          background: #4338ca !important;
        }
        .preview-btn-close {
          background: #ef4444 !important;
          color: white !important;
          font-weight: bold !important;
          font-size: 14px !important;
          padding: 8px 16px !important;
          border-radius: 12px !important;
          transition: all 0.2s !important;
          cursor: pointer !important;
        }
        .preview-btn-close:hover {
          background: #dc2626 !important;
        }
      }
      @media print {
        body > * { display: none !important; }
        #hc-print-roster-area {
          display: block !important;
          position: absolute !important;
          left: 0 !important; top: 0 !important;
          width: 100% !important;
          padding: 0 !important; margin: 0 !important;
          background: white !important;
          color: black !important;
          font-family: Sarabun, sans-serif !important;
        }
        #hc-print-roster-area * { visibility: visible !important; }
        .preview-controls { display: none !important; }
        .preview-sheet-wrap {
          padding: 0 !important;
          margin: 0 !important;
          box-shadow: none !important;
          border-radius: 0 !important;
          max-width: 100% !important;
        }
      }
      .roster-page-block {
        display: block !important;
        page-break-before: always !important;
        break-before: page !important;
        page-break-inside: avoid;
      }
      .roster-page-block:first-child {
        page-break-before: auto !important;
        break-before: auto !important;
      }
      .roster-title {
        font-size: 18px;
        font-weight: bold;
        text-align: center;
        margin-bottom: 15px;
      }
      .roster-table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 30px;
      }
      .roster-table th, .roster-table td {
        border: 1px solid #000000 !important;
        padding: 8px 10px !important;
        vertical-align: middle;
      }
      .roster-table th {
        background-color: #f3f4f6 !important;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        font-size: 12px;
        font-weight: bold;
      }
      .roster-table td {
        font-size: 12px;
      }
      .stu-info-wrap {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .stu-img {
        width: 40px;
        height: 52px;
        border-radius: 6px;
        border: 1px solid #ccc;
        object-fit: cover;
      }
      .stu-img-placeholder {
        width: 40px;
        height: 52px;
        border-radius: 6px;
        border: 1px solid #ccc;
        background: #f3f4f6;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        color: #9ca3af;
      }
    `;const m=document.createElement("div");m.id="hc-print-roster-area",document.body.appendChild(m);const E=e.filter(L=>!(i(L.class_name)!==r||l&&n(L.class_name)!==l||o&&L.class_name!==o)).sort((L,N)=>L.class_name.localeCompare(N.class_name,"th"));let w="ใบรายชื่อหัวหน้าและรองหัวหน้าห้องเรียน";l&&(w+=` ระดับชั้น ${l}`),o&&(w+=` ห้อง ${o}`);const $=E.map((L,N)=>{const M=x(L.head_student_id),_=x(L.vice_head_student_id),k=M!=null&&M.image_url?`<img src="${M.image_url}" class="stu-img" onError="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
           <div class="stu-img-placeholder" style="display:none;">👤</div>`:'<div class="stu-img-placeholder">👤</div>',T=_!=null&&_.image_url?`<img src="${_.image_url}" class="stu-img" onError="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
           <div class="stu-img-placeholder" style="display:none;">👤</div>`:'<div class="stu-img-placeholder">👤</div>',z=M?`<b>${Y(M.full_name)}</b><br><span style="font-size:10px;color:#6b7280;">รหัส: ${M.student_code}</span>`:'<span style="color:#9ca3af;">— ยังไม่ระบุ —</span>',j=_?`<b>${Y(_.full_name)}</b><br><span style="font-size:10px;color:#6b7280;">รหัส: ${_.student_code}</span>`:'<span style="color:#9ca3af;">— ยังไม่ระบุ —</span>';return`
        <tr>
          <td style="text-align: center; width: 45px;">${N+1}</td>
          <td style="font-weight: bold; width: 90px; text-align: center;">ห้อง ${Y(L.class_name)}</td>
          <td>
            <div class="stu-info-wrap">
              ${k}
              <div>${z}</div>
            </div>
          </td>
          <td>
            <div class="stu-info-wrap">
              ${T}
              <div>${j}</div>
            </div>
          </td>
          <td style="font-size: 11px; color: #374151;">${Y(L.notes??"")}</td>
        </tr>
      `}).join("");m.innerHTML=`
      <div class="preview-controls">
        <button class="preview-btn-print" id="pr-btn-confirm-print">🖨️ สั่งพิมพ์ / บันทึก PDF</button>
        <button class="preview-btn-close" id="pr-btn-close-preview">✕ ปิดหน้าต่าง</button>
      </div>
      <div class="preview-sheet-wrap">
        <div class="roster-page-block">
          <div class="roster-title">${w}</div>
          <table class="roster-table">
            <thead>
              <tr>
                <th style="width: 45px;">ลำดับ</th>
                <th style="width: 90px;">ห้องเรียน</th>
                <th>หัวหน้าห้อง</th>
                <th>รองหัวหน้าห้อง</th>
                <th style="width: 150px;">หมายเหตุ</th>
              </tr>
            </thead>
            <tbody>
              ${$||'<tr><td colspan="5" style="text-align:center;padding:20px;color:#9ca3af;">ไม่พบข้อมูลห้องเรียน</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `,m.querySelector("#pr-btn-confirm-print").onclick=()=>{window.print()},m.querySelector("#pr-btn-close-preview").onclick=()=>{m.remove()}},b=()=>`
      <div class="flex border-b border-gray-200">
        <button id="tab-manage" class="px-5 py-3 text-sm font-semibold border-b-2 transition-all ${t==="manage"?"border-indigo-600 text-indigo-600":"border-transparent text-gray-500 hover:text-gray-700"}">
          👑 จัดการหัวหน้า/รองหัวหน้า
        </button>
        <button id="tab-print" class="px-5 py-3 text-sm font-semibold border-b-2 transition-all ${t==="print"?"border-indigo-600 text-indigo-600":"border-transparent text-gray-500 hover:text-gray-700"}">
          🖨️ ตารางภาพรวมและสั่งพิมพ์
        </button>
      </div>
    `,C=()=>{const g=p.trim().toLowerCase(),m=e.filter(E=>!(i(E.class_name)!==r||g&&!E.class_name.toLowerCase().includes(g))).sort((E,w)=>E.class_name.localeCompare(w.class_name,"th"));return m.length===0?'<div class="col-span-full text-center py-12 text-gray-400 bg-white border border-gray-200 rounded-2xl">ไม่พบห้องเรียนที่ตรงกับตัวกรอง/ค้นหา</div>':m.map(E=>{const w=x(E.head_student_id),$=x(E.vice_head_student_id),L=w!=null&&w.image_url?`<img src="${w.image_url}" class="w-10 h-14 object-cover rounded border border-gray-200 shadow-sm student-avatar-premium" />`:'<div class="w-10 h-14 bg-gray-50 rounded border border-gray-100 flex items-center justify-center text-gray-400 text-lg student-avatar-premium-placeholder">👤</div>',N=$!=null&&$.image_url?`<img src="${$.image_url}" class="w-10 h-14 object-cover rounded border border-gray-200 shadow-sm student-avatar-premium" />`:'<div class="w-10 h-14 bg-gray-50 rounded border border-gray-100 flex items-center justify-center text-gray-400 text-lg student-avatar-premium-placeholder">👤</div>';return`
        <div class="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow transition p-5 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between border-b border-gray-50 pb-2 mb-3">
              <span class="text-base font-bold text-gray-800">ห้อง ${Y(E.class_name)}</span>
              <span class="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-2 py-0.5 rounded-full uppercase">${r}</span>
            </div>
            
            <div class="space-y-3">
              <!-- Head -->
              <div class="flex items-center gap-3">
                ${L}
                <div class="min-w-0">
                  <span class="text-[10px] text-amber-600 font-bold block">👑 หัวหน้าห้อง</span>
                  <span class="text-sm font-semibold text-gray-800 truncate block">${w?Y(w.full_name):"— ยังไม่ระบุ —"}</span>
                  ${w?`<span class="text-xs text-gray-400 font-mono">รหัส: ${w.student_code}</span>`:""}
                </div>
              </div>
              
              <!-- Vice -->
              <div class="flex items-center gap-3">
                ${N}
                <div class="min-w-0">
                  <span class="text-[10px] text-slate-500 font-bold block">🥈 รองหัวหน้าห้อง</span>
                  <span class="text-sm font-semibold text-gray-800 truncate block">${$?Y($.full_name):"— ยังไม่ระบุ —"}</span>
                  ${$?`<span class="text-xs text-gray-400 font-mono">รหัส: ${$.student_code}</span>`:""}
                </div>
              </div>
            </div>
          </div>
          
          <div class="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500 flex-wrap gap-2">
            <div>
              <p>เกียรติบัตรหัวหน้า: ${E.head_cert_url?"🟢 มีแล้ว":"🔴 ไม่มี"}</p>
              <p>เกียรติบัตรรอง: ${E.vice_head_cert_url?"🟢 มีแล้ว":"🔴 ไม่มี"}</p>
            </div>
            <button class="btn-edit-leaders px-3 py-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-xl font-bold transition flex items-center gap-1" data-room="${Y(E.class_name)}">
              ✏️ แก้ไข
            </button>
          </div>
        </div>
      `}).join("")},c=()=>{const g=e.filter(m=>!(i(m.class_name)!==r||l&&n(m.class_name)!==l||o&&m.class_name!==o)).sort((m,E)=>m.class_name.localeCompare(E.class_name,"th"));return g.length===0?'<tr><td colspan="5" class="text-center py-10 text-gray-400 text-sm">ไม่พบข้อมูลห้องเรียน</td></tr>':g.map((m,E)=>{const w=x(m.head_student_id),$=x(m.vice_head_student_id),L=w!=null&&w.image_url?`<img src="${w.image_url}" class="student-avatar-premium" />`:'<div class="student-avatar-premium-placeholder text-gray-400 text-xs">👤</div>',N=$!=null&&$.image_url?`<img src="${$.image_url}" class="student-avatar-premium" />`:'<div class="student-avatar-premium-placeholder text-gray-400 text-xs">👤</div>';return`
        <tr class="hover:bg-gray-50/50 transition border-b border-gray-100 last:border-0">
          <td class="px-4 py-3 text-center text-gray-400 font-mono">${E+1}</td>
          <td class="px-4 py-3 font-bold text-gray-800 text-center">ห้อง ${Y(m.class_name)}</td>
          <td class="px-4 py-3">
            <div class="flex items-center gap-2">
              ${L}
              <div>
                <p class="font-semibold text-gray-800 text-xs">${w?Y(w.full_name):"— ยังไม่ระบุ —"}</p>
                ${w?`<p class="text-[10px] text-gray-400 font-mono">รหัส ${w.student_code}</p>`:""}
              </div>
            </div>
          </td>
          <td class="px-4 py-3">
            <div class="flex items-center gap-2">
              ${N}
              <div>
                <p class="font-semibold text-gray-800 text-xs">${$?Y($.full_name):"— ยังไม่ระบุ —"}</p>
                ${$?`<p class="text-[10px] text-gray-400 font-mono">รหัส ${$.student_code}</p>`:""}
              </div>
            </div>
          </td>
          <td class="px-4 py-3 text-gray-600 text-xs max-w-[180px] truncate">
            ${Y(m.notes??"")}
          </td>
        </tr>
      `}).join("")},v=()=>{const g=e.filter(m=>!(i(m.class_name)!==r||l&&n(m.class_name)!==l||o&&m.class_name!==o)).length;t==="manage"?_e(`
        <div class="space-y-5 animate-fade">
          ${b()}

          <!-- Filter & Search Panel -->
          <div class="bg-white rounded-2xl border border-gray-200 p-4 flex flex-wrap gap-3 items-center justify-between">
            <div class="flex items-center gap-2 flex-wrap">
              <select id="hc-filter-category" class="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 min-w-[120px]">
                <option value="สามัญ" ${r==="สามัญ"?"selected":""}>สามัญ</option>
                <option value="ศาสนา" ${r==="ศาสนา"?"selected":""}>ศาสนา</option>
                <option value="ปวช" ${r==="ปวช"?"selected":""}>ปวช</option>
              </select>
              <input id="hc-search-classes" type="text" placeholder="ค้นหาห้องเรียน..." value="${Y(p)}"
                class="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 min-w-[180px]" />
            </div>
            <span class="text-xs text-gray-400">แสดงทั้งหมด <b class="text-gray-700 font-bold">${g}</b> ห้อง</span>
          </div>

          <!-- Cards Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" id="hc-cards-grid">
            ${C()}
          </div>
        </div>
      `):(_e(`
        <div class="space-y-5 animate-fade">
          ${b()}

          <!-- Printing filters (Aligned with QR screen) -->
          <div class="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm space-y-3">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">1. ระบบหลักสูตร</label>
                <select id="pr-filter-category" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
                  <option value="สามัญ" ${r==="สามัญ"?"selected":""}>สามัญ</option>
                  <option value="ศาสนา" ${r==="ศาสนา"?"selected":""}>ศาสนา</option>
                  <option value="ปวช" ${r==="ปวช"?"selected":""}>ปวช</option>
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">2. ระดับชั้น</label>
                <select id="pr-filter-level" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
                  <!-- เติมแบบไดนามิก -->
                </select>
              </div>
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">3. ห้องเรียน</label>
                <select id="pr-filter-class" class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">
                  <option value="">-- ทั้งระดับชั้น --</option>
                </select>
              </div>
            </div>
            
            <div class="pt-2 border-t border-gray-100 flex items-center justify-between flex-wrap gap-2">
              <span class="text-xs text-gray-400">พบข้อมูลหัวหน้า/รองหัวหน้าทั้งหมด <b class="text-gray-700">${g}</b> ห้อง</span>
              <div class="flex gap-2">
                <button id="btn-cert-settings"
                  class="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition flex items-center gap-1.5 border border-slate-200 shadow-sm">
                  ⚙️ ตั้งค่าแสดงเกียรติบัตร
                </button>
                <button id="btn-print-leaders-roster"
                  class="px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition flex items-center gap-1.5 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  ${g===0?"disabled":""}>
                  🖨️ พิมพ์ใบรายชื่อ (${g})
                </button>
              </div>
            </div>
          </div>

          <!-- Summary Table -->
          <div class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-xs text-left border-collapse">
                <thead class="bg-gray-50 border-b border-gray-200 text-gray-500 font-semibold uppercase">
                  <tr>
                    <th class="px-4 py-3 text-center w-12">ลำดับ</th>
                    <th class="px-4 py-3 text-center w-24">ห้องเรียน</th>
                    <th class="px-4 py-3">หัวหน้าห้อง</th>
                    <th class="px-4 py-3">รองหัวหน้าห้อง</th>
                    <th class="px-4 py-3 w-40">หมายเหตุ</th>
                  </tr>
                </thead>
                <tbody id="pr-table-body" class="divide-y divide-gray-100">
                  ${c()}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `),O()),D()},O=()=>{const g=document.getElementById("pr-filter-level");if(!g)return;const m=u(r);g.innerHTML=`
      <option value="">-- ทุกระดับชั้น --</option>
      ${m.map(E=>`<option value="${E}" ${E===l?"selected":""}>${E}</option>`).join("")}
    `,P()},P=()=>{const g=document.getElementById("pr-filter-class");if(!g)return;const E=a(r).filter(w=>l?n(w)===l:!0);g.innerHTML=`
      <option value="">-- ทั้งระดับชั้น (${E.length} ห้อง) --</option>
      ${E.map(w=>`<option value="${w}" ${w===o?"selected":""}>ห้อง ${w}</option>`).join("")}
    `},D=()=>{var g,m,E,w,$,L,N,M,_;(g=document.getElementById("tab-manage"))==null||g.addEventListener("click",()=>{t="manage",v()}),(m=document.getElementById("tab-print"))==null||m.addEventListener("click",()=>{t="print",v()}),(E=document.getElementById("hc-filter-category"))==null||E.addEventListener("change",k=>{r=k.target.value,v()}),(w=document.getElementById("hc-search-classes"))==null||w.addEventListener("input",k=>{p=k.target.value;const T=document.getElementById("hc-cards-grid");T&&(T.innerHTML=C()),R()}),R(),($=document.getElementById("pr-filter-category"))==null||$.addEventListener("change",k=>{r=k.target.value,l="",o="",O(),I()}),(L=document.getElementById("pr-filter-level"))==null||L.addEventListener("change",k=>{l=k.target.value,o="",P(),I()}),(N=document.getElementById("pr-filter-class"))==null||N.addEventListener("change",k=>{o=k.target.value,I()}),(M=document.getElementById("btn-print-leaders-roster"))==null||M.addEventListener("click",y),(_=document.getElementById("btn-cert-settings"))==null||_.addEventListener("click",A)},I=()=>{const g=document.getElementById("pr-table-body");g&&(g.innerHTML=c());const m=e.filter(w=>!(i(w.class_name)!==r||l&&n(w.class_name)!==l||o&&w.class_name!==o)).length,E=document.getElementById("btn-print-leaders-roster");E&&(E.disabled=m===0,E.textContent=`🖨️ พิมพ์ใบรายชื่อ (${m})`)},R=()=>{document.querySelectorAll(".btn-edit-leaders").forEach(g=>{g.addEventListener("click",()=>{const m=g.dataset.room,E=e.find(w=>w.class_name===m);E&&h(E)})})},A=()=>{const g=document.createElement("div");g.className="fixed inset-0 z-[8000] flex items-center justify-center bg-black/60 p-4 animate-fade";const m=e.some(N=>N.show_cert);g.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col">
        <!-- Header -->
        <div class="px-6 py-4 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between shrink-0">
          <div>
            <h3 class="font-bold text-gray-800 text-base">⚙️ ตั้งค่าการแสดงผลเกียรติบัตร</h3>
            <p class="text-xs text-indigo-600 font-semibold mt-0.5">เปิด-ปิดการแสดงบนหน้าพอร์ทัลของนักเรียน</p>
          </div>
          <button id="csm-modal-close" class="text-gray-400 hover:text-gray-600 text-xl font-bold p-1">✕</button>
        </div>
        
        <!-- Toggle Content -->
        <div class="px-6 py-8 flex flex-col items-center justify-center gap-4">
          <div class="text-center">
            <span class="block font-bold text-gray-800 text-base" id="csm-status-text">...</span>
            <span class="block text-xs text-gray-400 mt-1">สวิตช์ควบคุมการแสดงเกียรติบัตรสำหรับทุกห้องเรียนทั้งโรงเรียน</span>
          </div>
          <label class="relative inline-flex items-center cursor-pointer scale-125 my-2">
            <input type="checkbox" id="csm-global-toggle" class="sr-only peer" ${m?"checked":""}>
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </label>
        </div>
        
        <!-- Footer -->
        <div class="px-6 py-4 border-t border-gray-100 flex justify-end shrink-0">
          <button id="csm-btn-close" class="btn-primary px-5 py-2 text-sm text-white rounded-xl bg-indigo-600 hover:bg-indigo-700 transition">เสร็จสิ้น</button>
        </div>
      </div>
    `,document.body.appendChild(g);const E=g.querySelector("#csm-global-toggle"),w=g.querySelector("#csm-status-text"),$=N=>{w.textContent=N?"🟢 แสดงเกียรติบัตร (ทั้งโรงเรียน)":"🔴 ซ่อนเกียรติบัตร (ทั้งโรงเรียน)"};$(m),E.addEventListener("change",async()=>{const N=E.checked;E.disabled=!0,w.textContent="กำลังบันทึก...";try{await to(N),e.forEach(M=>{M.show_cert=N}),$(N),S(N?"เปิดแสดงเกียรติบัตรทั้งโรงเรียนแล้ว":"ปิดการแสดงเกียรติบัตรทั้งโรงเรียนแล้ว","success")}catch(M){S("บันทึกผิดพลาด: "+M.message,"error"),E.checked=!N,$(!N)}finally{E.disabled=!1}});const L=()=>g.remove();g.querySelector("#csm-modal-close").onclick=L,g.querySelector("#csm-btn-close").onclick=L},h=g=>{const m=document.createElement("div");m.className="fixed inset-0 z-[8000] flex items-center justify-center bg-black/60 p-4 animate-fade";let E=x(g.head_student_id),w=x(g.vice_head_student_id);m.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <!-- Header -->
        <div class="px-6 py-4 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between shrink-0">
          <div>
            <h3 class="font-bold text-gray-800 text-base">✏️ แก้ไขหัวหน้าและรองหัวหน้าห้อง</h3>
            <p class="text-xs text-indigo-600 font-semibold mt-0.5">ห้องเรียน ${g.class_name}</p>
          </div>
          <button id="ld-modal-close" class="text-gray-400 hover:text-gray-600 text-xl font-bold p-1">✕</button>
        </div>
        
        <!-- Form Body -->
        <div class="px-6 py-5 overflow-y-auto space-y-6 flex-1 text-sm">
          
          <!-- SECTION 1: Head Student -->
          <div class="bg-slate-50/50 border border-slate-200/60 rounded-2xl p-4 space-y-3">
            <h4 class="font-bold text-gray-800 text-xs uppercase tracking-wider text-amber-600 flex items-center gap-1">👑 1. หัวหน้าห้อง (Head Student)</h4>
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1">รหัสนักเรียน 5 หลัก</label>
              <input type="text" id="ld-head-code-in" placeholder="กรอกรหัส 5 หลักเพื่อค้นหา..." maxlength="5" value="${(E==null?void 0:E.student_code)??""}"
                class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-amber-200" />
            </div>
            
            <!-- Head Student Preview Card -->
            <div id="ld-head-card" class="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 min-h-[64px]">
              ${E?`
                ${E.image_url?`<img src="${E.image_url}" class="w-10 h-14 object-cover rounded student-avatar-premium" />`:'<div class="w-10 h-14 bg-gray-50 rounded flex items-center justify-center text-gray-400 student-avatar-premium-placeholder">👤</div>'}
                <div>
                  <p class="font-bold text-gray-800">${Y(E.full_name)}</p>
                  <p class="text-xs text-gray-400 font-mono mt-0.5">รหัส ${E.student_code} · ห้อง ${E.main_room||"—"}</p>
                </div>
              `:'<span class="text-xs text-gray-400 italic">ป้อนรหัส 5 หลักเพื่อตรวจสอบนักเรียน</span>'}
            </div>
            
            <!-- Head Certificate -->
            <div class="space-y-1.5">
              <label class="block text-xs font-semibold text-gray-500">ลิงก์เกียรติบัตร (รูปภาพ หรือ PDF)</label>
              <div class="flex gap-2">
                <input type="text" id="ld-head-cert-in" placeholder="https://..." value="${g.head_cert_url??""}"
                  class="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
                <label class="px-3 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-semibold text-xs hover:bg-indigo-100 transition cursor-pointer flex items-center shrink-0">
                  📁 อัปโหลด
                  <input type="file" id="ld-head-cert-file" class="hidden" accept="image/*,application/pdf" />
                </label>
              </div>
            </div>
          </div>
          
          <!-- SECTION 2: Vice Head Student -->
          <div class="bg-slate-50/50 border border-slate-200/60 rounded-2xl p-4 space-y-3">
            <h4 class="font-bold text-gray-800 text-xs uppercase tracking-wider text-slate-500 flex items-center gap-1">🥈 2. รองหัวหน้าห้อง (Vice Head Student)</h4>
            <div>
              <label class="block text-xs font-semibold text-gray-500 mb-1">รหัสนักเรียน 5 หลัก</label>
              <input type="text" id="ld-vice-code-in" placeholder="กรอกรหัส 5 หลักเพื่อค้นหา..." maxlength="5" value="${(w==null?void 0:w.student_code)??""}"
                class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
            </div>
            
            <!-- Vice Student Preview Card -->
            <div id="ld-vice-card" class="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 min-h-[64px]">
              ${w?`
                ${w.image_url?`<img src="${w.image_url}" class="w-10 h-14 object-cover rounded student-avatar-premium" />`:'<div class="w-10 h-14 bg-gray-50 rounded flex items-center justify-center text-gray-400 student-avatar-premium-placeholder">👤</div>'}
                <div>
                  <p class="font-bold text-gray-800">${Y(w.full_name)}</p>
                  <p class="text-xs text-gray-400 font-mono mt-0.5">รหัส ${w.student_code} · ห้อง ${w.main_room||"—"}</p>
                </div>
              `:'<span class="text-xs text-gray-400 italic">ป้อนรหัส 5 หลักเพื่อตรวจสอบนักเรียน</span>'}
            </div>
            
            <!-- Vice Certificate -->
            <div class="space-y-1.5">
              <label class="block text-xs font-semibold text-gray-500">ลิงก์เกียรติบัตร (รูปภาพ หรือ PDF)</label>
              <div class="flex gap-2">
                <input type="text" id="ld-vice-cert-in" placeholder="https://..." value="${g.vice_head_cert_url??""}"
                  class="flex-1 text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300" />
                <label class="px-3 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-semibold text-xs hover:bg-indigo-100 transition cursor-pointer flex items-center shrink-0">
                  📁 อัปโหลด
                  <input type="file" id="ld-vice-cert-file" class="hidden" accept="image/*,application/pdf" />
                </label>
              </div>
            </div>
          </div>
          
          <!-- SECTION 3: Notes -->
          <div class="bg-slate-50/50 border border-slate-200/60 rounded-2xl p-4 space-y-3">
            <h4 class="font-bold text-gray-800 text-xs uppercase tracking-wider text-teal-600 flex items-center gap-1">📝 3. หมายเหตุ (Remarks)</h4>
            <div>
              <textarea id="ld-notes-in" placeholder="ระบุหมายเหตุสำหรับห้องเรียนนี้..." rows="2"
                class="w-full text-sm border border-gray-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300">${g.notes??""}</textarea>
            </div>
          </div>
          
        </div>
        
        <!-- Footer -->
        <div class="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end shrink-0">
          <button id="ld-btn-cancel" class="px-4 py-2 text-sm text-gray-500 hover:text-gray-700">ยกเลิก</button>
          <button id="ld-btn-save" class="btn-primary px-5 py-2 text-sm text-white rounded-xl bg-indigo-600 hover:bg-indigo-700 transition">บันทึกข้อมูล</button>
        </div>
      </div>
    `,document.body.appendChild(m);let $=g.head_student_id,L=g.vice_head_student_id;const N=()=>{document.getElementById("ld-head-card").innerHTML='<div class="animate-spin text-lg text-indigo-500">⏳</div> <span class="text-xs text-gray-400">กำลังตรวจสอบรหัส...</span>'},M=()=>{document.getElementById("ld-vice-card").innerHTML='<div class="animate-spin text-lg text-indigo-500">⏳</div> <span class="text-xs text-gray-400">กำลังตรวจสอบรหัส...</span>'},_=j=>{const F=document.getElementById("ld-head-card");if(j){$=j.id;const U=j.image_url?`<img src="${j.image_url}" class="w-10 h-14 object-cover rounded student-avatar-premium" />`:'<div class="w-10 h-14 bg-gray-50 rounded flex items-center justify-center text-gray-400 student-avatar-premium-placeholder">👤</div>';F.innerHTML=`
          ${U}
          <div>
            <p class="font-bold text-gray-800">${Y(j.full_name)}</p>
            <p class="text-xs text-gray-400 font-mono mt-0.5">รหัส ${j.student_code} · ห้อง ${j.main_room||"—"}</p>
          </div>
        `}else $=null,F.innerHTML='<span class="text-xs text-amber-500 font-semibold">⚠️ ไม่พบข้อมูลนักเรียน หรือป้อนรหัสไม่ถูกต้อง</span>'},k=j=>{const F=document.getElementById("ld-vice-card");if(j){L=j.id;const U=j.image_url?`<img src="${j.image_url}" class="w-10 h-14 object-cover rounded student-avatar-premium" />`:'<div class="w-10 h-14 bg-gray-50 rounded flex items-center justify-center text-gray-400 student-avatar-premium-placeholder">👤</div>';F.innerHTML=`
          ${U}
          <div>
            <p class="font-bold text-gray-800">${Y(j.full_name)}</p>
            <p class="text-xs text-gray-400 font-mono mt-0.5">รหัส ${j.student_code} · ห้อง ${j.main_room||"—"}</p>
          </div>
        `}else L=null,F.innerHTML='<span class="text-xs text-amber-500 font-semibold">⚠️ ไม่พบข้อมูลนักเรียน หรือป้อนรหัสไม่ถูกต้อง</span>'};document.getElementById("ld-head-code-in").addEventListener("input",async j=>{const F=j.target.value.trim();if(F.length===5){N();const U=await Va(F).catch(()=>null);_(U)}else F.length===0&&($=null,document.getElementById("ld-head-card").innerHTML='<span class="text-xs text-gray-400 italic">ป้อนรหัส 5 หลักเพื่อตรวจสอบนักเรียน</span>')}),document.getElementById("ld-vice-code-in").addEventListener("input",async j=>{const F=j.target.value.trim();if(F.length===5){M();const U=await Va(F).catch(()=>null);k(U)}else F.length===0&&(L=null,document.getElementById("ld-vice-card").innerHTML='<span class="text-xs text-gray-400 italic">ป้อนรหัส 5 หลักเพื่อตรวจสอบนักเรียน</span>')});const T=async(j,F)=>{const U=j.files[0];if(U){F.disabled=!0,F.value="กำลังอัปโหลดไฟล์...";try{const W=U.name.split(".").pop(),ae=`certificates/${g.id}/${j.id}-${Date.now()}.${W}`;let X=U;U.type.startsWith("image/")&&(X=await Eo(U,{maxWidth:1600,quality:.88}));const{error:q}=await be.storage.from("system-assets").upload(ae,X,{upsert:!0,contentType:U.type});if(q)throw q;const{data:V}=be.storage.from("system-assets").getPublicUrl(ae);F.value=V.publicUrl}catch(W){S("อัปโหลดล้มเหลว: "+W.message,"error"),F.value=""}finally{F.disabled=!1}}};document.getElementById("ld-head-cert-file").addEventListener("change",()=>{T(document.getElementById("ld-head-cert-file"),document.getElementById("ld-head-cert-in"))}),document.getElementById("ld-vice-cert-file").addEventListener("change",()=>{T(document.getElementById("ld-vice-cert-file"),document.getElementById("ld-vice-cert-in"))});const z=()=>m.remove();document.getElementById("ld-modal-close").onclick=z,document.getElementById("ld-btn-cancel").onclick=z,document.getElementById("ld-btn-save").onclick=async()=>{const j=document.getElementById("ld-btn-save");j.disabled=!0,j.textContent="กำลังบันทึก...";const F=document.getElementById("ld-head-cert-in").value.trim(),U=document.getElementById("ld-vice-cert-in").value.trim(),W=document.getElementById("ld-notes-in").value.trim();try{await no(g.class_name,$,L,F,U,W),g.head_student_id=$,g.vice_head_student_id=L,g.head_cert_url=F,g.vice_head_cert_url=U,g.notes=W,S("บันทึกข้อมูลเรียบร้อยแล้ว","success"),z(),v()}catch(ae){S("เกิดข้อผิดพลาด: "+ae.message,"error"),j.disabled=!1,j.textContent="บันทึกข้อมูล"}}};await f(),v()}const ki=Object.freeze(Object.defineProperty({__proto__:null,renderAdminProfile:un,renderAnnouncements:vn,renderAutoscaleHistory:wn,renderClasses:Ma,renderClassroomLeaders:Dn,renderClassroomsAdmin:mn,renderCouncilRepNominationSummary:kn,renderCurriculum:ht,renderDepartments:tn,renderDeptTable:ea,renderDonations:En,renderFeedbackAdmin:Sn,renderHolidays:nn,renderHomeroom:an,renderHouseColors:$n,renderImport:rn,renderLifeSkillAdmin:ln,renderMyReligionGroup:Mn,renderOverview:ka,renderPayments:on,renderPeriods:ta,renderPrayerAdmin:cn,renderReadingAdmin:dn,renderRegisteredTeachers:Vt,renderReligionGroups:jn,renderRolePermissions:_n,renderScoreColConfig:sn,renderSettings:qa,renderStudents:en,renderSubjectGroupRequests:Nn,renderSubjectTable:Na,renderSubjects:_t,renderSupervisorAnnouncements:Pd,renderTeacherTable:Ct,renderTeachers:Xs,renderUsageStats:pn,renderWorkCalendar:Tn,renderWorkCalendarView:Zd},Symbol.toStringTag,{value:"Module"}));export{kn as A,Dn as B,Nn as C,Sn as D,En as E,Kl as F,$n as G,_n as H,Tn as I,fa as J,wn as K,vn as L,ki as M,jn as a,mn as b,pn as c,un as d,rn as e,qa as f,cn as g,dn as h,ln as i,on as j,nn as k,Vt as l,sn as m,an as n,ta as o,ht as p,tn as q,_t as r,en as s,Ma as t,Xs as u,Ul as v,ka as w,Ct as x,Na as y,ea as z};
