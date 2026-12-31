import{b as ne,L as ie}from"./api-C0Nj2Cmh.js";import{c as oe,a as Q,b as X,r as de}from"./academic-term-switcher-CUxLpy7p.js";import{a as y}from"./ui-CUsAEER3.js";import{g as ce,i as I,f as k,a as pe,b as be,c as me,p as J,s as xe,d as W,e as ee,r as ue,T as E,h as te,j as fe,k as ve,l as he,u as ge,m as ye}from"./teacher-feedback-api-IUAJO8g1.js";import"./supabase-BV-W2lsh.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";const l=w=>String(w??"").replace(/[&<>"']/g,v=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[v]),O=w=>{if(!w)return"—";try{return new Date(w).toLocaleString("th-TH",{dateStyle:"medium",timeStyle:"short"})}catch{return String(w)}},$e=w=>{if(!w)return"—";try{return new Date(w).toLocaleDateString("th-TH",{dateStyle:"medium"})}catch{return String(w)}},_=(w,v=18,T=1.75)=>`<svg width="${v}" height="${v}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${T}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${w}</svg>`,u={shield:_('<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',20),inbox:_('<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',17),chart:_('<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',17),sliders:_('<line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="17" y2="17"/><circle cx="9" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',17),users:_('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',17),lock:_('<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',14),eyeOff:_('<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',14),search:_('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',16),refresh:_('<path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>',16),book:_('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',14),alert:_('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',15),close:_('<path d="M18 6 6 18M6 6l12 12"/>',19),chevron:_('<path d="m9 18 6-6-6-6"/>',16,2),check:_('<path d="m5 12 5 5L20 7"/>',16,2.2),plus:_('<path d="M12 5v14M5 12h14"/>',16,2),save:_('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',15)},we=[{key:"received",label:"รับเรื่อง"},{key:"reviewing",label:"ตรวจสอบ"},{key:"action_taken",label:"ดำเนินการ"},{key:"closed",label:"ปิดเรื่อง"}],P={received:"bg-sky-50 text-sky-800 border-sky-200",reviewing:"bg-amber-50 text-amber-800 border-amber-200",action_taken:"bg-teal-50 text-teal-800 border-teal-200",closed:"bg-emerald-50 text-emerald-800 border-emerald-200"},_e={received:0,reviewing:1,action_taken:2,closed:3};function Se(w){document.querySelectorAll("[data-nav]").forEach(v=>{const T=v.dataset.nav==="teacher-feedback";w==="admin"?(v.classList.toggle("bg-indigo-800",T),v.classList.toggle("text-white",T),v.classList.toggle("text-indigo-200",!T)):(v.classList.toggle("bg-emerald-800",T),v.classList.toggle("text-white",T),v.classList.toggle("text-emerald-200",!T))})}function U(w){const v=Number(w);return Number.isFinite(v)?v>=4.2?"#0D7A5F":v>=3.4?"#0284C7":v>=2.6?"#B45309":"#DC2626":"#94A3B8"}function se(w,v){if(v)return`<img src="${l(v)}" alt="" class="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0">`;const T=String(w??"ค").trim().charAt(0)||"ค";return`<div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-sm flex items-center justify-center shrink-0">${l(T)}</div>`}async function Ae({host:w="admin",access:v=null}={}){Se(w);const T=document.getElementById("page-title");T&&(T.textContent="ประเมินครูและร้องเรียน");const j=document.getElementById("main-content");if(!j)return;j.innerHTML=`<div class="max-w-6xl mx-auto space-y-4 pb-10">
    <div class="h-24 rounded-2xl bg-slate-200/70 animate-pulse"></div>
    <div class="grid grid-cols-2 lg:grid-cols-6 gap-3">${Array.from({length:6},()=>'<div class="h-20 rounded-2xl bg-slate-200/60 animate-pulse"></div>').join("")}</div>
    <div class="h-64 rounded-2xl bg-slate-200/50 animate-pulse"></div>
  </div>`;let S=v;if(!S)try{S=await ce()}catch(t){j.innerHTML=`<div class="max-w-2xl mx-auto mt-6 rounded-2xl border ${I(t)?"border-amber-200 bg-amber-50":"border-red-200 bg-red-50"} p-6">
        <h2 class="text-lg font-bold ${I(t)?"text-amber-900":"text-red-900"}">ไม่สามารถเปิดระบบประเมินครูและร้องเรียนได้</h2>
        <p class="text-sm mt-2 ${I(t)?"text-amber-800":"text-red-800"}">${l(k(t))}</p>
        ${I(t)?`<p class="text-xs text-amber-800 mt-3 font-mono bg-white/80 border border-amber-200 rounded-xl px-3 py-2 break-all">${l(ye)}</p>`:""}
      </div>`;return}const A=[];if(S!=null&&S.can_manage_complaints&&A.push({id:"complaints",icon:u.inbox,label:"ร้องเรียนและติดตาม"}),S!=null&&S.can_view_evaluations&&A.push({id:"evaluations",icon:u.chart,label:"ผลประเมินการสอน"}),S!=null&&S.is_admin&&(A.push({id:"settings",icon:u.sliders,label:"ตั้งค่าและกลุ่มทดสอบ"}),A.push({id:"managers",icon:u.users,label:"มอบสิทธิ์ผู้รับผิดชอบ"})),!A.length){j.innerHTML=`<div class="max-w-xl mx-auto mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center">
      <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-3">${u.lock}</div>
      <h2 class="text-lg font-bold text-slate-900">ยังไม่มีสิทธิ์เข้าถึงหน้านี้</h2>
      <p class="text-sm text-slate-500 mt-2">เฉพาะแอดมินหรือครูที่ได้รับมอบสิทธิ์เท่านั้นที่สามารถดูผลประเมินและจัดการเรื่องร้องเรียนได้</p>
    </div>`;return}const e={activeTab:A[0].id,complaintStatus:"open",complaintSearch:"",complaintData:null,complaintLoading:!1,terms:[],currentTermKey:"",selectedTermKey:"",evalView:"teacher",evalSearch:"",evalOnlyVisible:!1,evalData:null,evalLoading:!1,adminData:null,adminLoading:!1,draftSettings:null,teacherQuery:"",teacherResults:[],teacherSearching:!1,searchTimer:null},ae=async()=>{const[t,s]=await Promise.all([ne().catch(()=>({})),ie().catch(()=>[])]),m=oe(s,t),r=Q(X(t));e.terms=m,e.currentTermKey=r,e.selectedTermKey=m.some(n=>Q(n)===r)?r:Q(m[0]??X(t))},z=()=>{j.innerHTML=`<div class="max-w-6xl mx-auto space-y-5 pb-10" style="font-family:'Noto Sans Thai','Sarabun',sans-serif;font-variant-numeric:tabular-nums">
      <section class="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="flex items-start gap-3 min-w-0">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="background:#ECFDF5;color:#0D7A5F">${u.shield}</div>
            <div class="min-w-0">
              <h2 class="text-[17px] sm:text-xl font-bold text-slate-900 leading-tight" style="text-wrap:balance">ศูนย์ประเมินและเรื่องร้องเรียน</h2>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                ${S.is_admin?"จัดการเรื่องร้องเรียน ดูผลประเมินภาพรวม ตั้งค่าการแสดงผล และมอบสิทธิ์ครูผู้รับผิดชอบ":"ดูและติดตามข้อมูลเฉพาะส่วนที่แอดมินมอบสิทธิ์ไว้ให้"}
              </p>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5 text-[11px] font-semibold">
            ${S.can_manage_complaints?'<span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">เรื่องร้องเรียน</span>':""}
            ${S.can_view_evaluations?'<span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">ผลประเมิน</span>':""}
            ${S.is_admin?'<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">ผู้ดูแลระบบ</span>':""}
          </div>
        </div>
        <div class="flex gap-1.5 overflow-x-auto bg-slate-100 p-1 rounded-xl" role="tablist">
          ${A.map(t=>`<button type="button" role="tab" aria-selected="${e.activeTab===t.id}" data-tfb-tab="${t.id}"
            class="shrink-0 inline-flex items-center gap-1.5 min-h-[42px] px-3.5 rounded-lg text-sm font-semibold transition ${e.activeTab===t.id?"bg-white text-slate-900 shadow-sm":"text-slate-600 hover:text-slate-900"}">${t.icon}<span>${t.label}</span></button>`).join("")}
        </div>
      </section>
      <div id="tfb-panel"></div>
    </div>`,j.querySelectorAll("[data-tfb-tab]").forEach(t=>{t.addEventListener("click",()=>{const s=t.dataset.tfbTab;s!==e.activeTab&&(e.activeTab=s,z(),G())})})},M=()=>j.querySelector("#tfb-panel"),G=async()=>{e.activeTab==="complaints"?await H():e.activeTab==="evaluations"?(e.terms.length||await ae(),await Z()):e.activeTab==="settings"?(await D(),C()):e.activeTab==="managers"&&(await D(),V())},H=async()=>{const t=M();if(t){e.complaintLoading=!0,Y();try{e.complaintData=await pe({status:e.complaintStatus==="all"?null:e.complaintStatus,search:e.complaintSearch.trim()||null,limit:300})}catch(s){t.innerHTML=`<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">${l(k(s))}</div>`;return}finally{e.complaintLoading=!1}Y()}},Y=()=>{var f,x,g;const t=M();if(!t)return;const s=((f=e.complaintData)==null?void 0:f.counts)??{total:0,open:0,received:0,reviewing:0,action_taken:0,closed:0,urgent_open:0},m=((x=e.complaintData)==null?void 0:x.items)??[],r=[["open","เปิดอยู่",s.open],["urgent","เร่งด่วน",s.urgent_open],["received",E.received,s.received],["reviewing",E.reviewing,s.reviewing],["action_taken",E.action_taken,s.action_taken],["closed",E.closed,s.closed],["all","ทั้งหมด",s.total]],n=(i,o,c="default")=>{const a=o??0;return`<div class="rounded-2xl border p-3.5 sm:p-4 ${c==="urgent"&&a>0?"border-red-200 bg-red-50 text-red-800":c==="ok"?"border-emerald-200 bg-emerald-50/70 text-emerald-900":"border-slate-200 bg-white text-slate-900"}">
        <p class="text-xs font-medium opacity-75">${i}</p>
        <p class="text-2xl font-bold mt-1">${a}</p>
      </div>`};t.innerHTML=`<div class="space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        ${n("เร่งด่วน (เปิดอยู่)",s.urgent_open,"urgent")}
        ${n("เปิดอยู่ทั้งหมด",s.open)}
        ${n(E.received,s.received)}
        ${n(E.reviewing,s.reviewing)}
        ${n(E.action_taken,s.action_taken)}
        ${n(E.closed,s.closed,"ok")}
      </div>

      <section class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div class="p-4 border-b border-slate-100 space-y-3">
          <div class="flex flex-wrap gap-2 items-center">
            <div class="relative flex-1 min-w-[200px]">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">${u.search}</span>
              <input id="tfb-c-search" type="search" value="${l(e.complaintSearch)}"
                placeholder="ค้นหาเลขรับเรื่อง, ครู, วิชา, รายละเอียด..."
                class="w-full min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3.5 text-base sm:text-sm text-slate-900 focus:bg-white focus:border-emerald-600 focus:outline-none">
            </div>
            <button type="button" id="tfb-c-refresh" class="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              ${u.refresh}<span>รีเฟรช</span>
            </button>
          </div>
          <div class="flex gap-1.5 overflow-x-auto sm:flex-wrap pb-0.5">
            ${r.map(([i,o,c])=>`<button type="button" data-tfb-c-filter="${i}"
              class="shrink-0 inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-full text-xs font-semibold border transition ${e.complaintStatus===i?"bg-slate-900 text-white border-slate-900":"bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}"><span>${o}</span><span class="px-1.5 py-0.5 rounded-full text-[11px] ${e.complaintStatus===i?"bg-white/20 text-white":"bg-slate-100 text-slate-600"}">${c??0}</span></button>`).join("")}
          </div>
          <p class="flex items-center gap-1.5 text-xs text-slate-500">${u.lock}<span>เรื่องร้องเรียนที่บัญชีของคุณเป็นผู้ถูกร้องเรียนจะถูกซ่อนอัตโนมัติ</span></p>
        </div>

        <div class="divide-y divide-slate-100">
          ${e.complaintLoading?'<div class="p-10 text-center text-sm text-slate-400">กำลังโหลดรายการเรื่องร้องเรียน...</div>':m.length?m.map(i=>{var p,$,h;const o=P[i.status]||"bg-slate-100 text-slate-700 border-slate-200",c=i.is_urgent&&i.status!=="closed",a=i.subject_name?`${i.subject_name}${i.class_name?` (${i.class_name})`:""}${i.teacher_name?` · ${i.teacher_name}`:""}`:"เรื่องทั่วไป",b=i.privacy==="anonymous"?`${u.eyeOff}<span>ไม่ระบุตัวตน</span>`:`${u.lock}<span>${l(((p=i.student)==null?void 0:p.full_name)??"นักเรียน")} (${l((($=i.student)==null?void 0:$.student_code)??"—")}${(h=i.student)!=null&&h.main_room?` · ${l(i.student.main_room)}`:""})</span>`;return`<button type="button" data-tfb-open-case="${i.id}"
                class="w-full text-left p-4 hover:bg-slate-50 transition flex flex-col sm:flex-row sm:items-start gap-3 ${c?"bg-red-50/60":""}">
                <div class="flex-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-xs font-bold text-slate-800">${l(i.ticket_code)}</span>
                    ${c?`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">${u.alert}<span>เร่งด่วน</span></span>`:""}
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${o}">${l(E[i.status]||i.status)}</span>
                    <span class="text-xs font-semibold text-slate-700">${l(te[i.topic]||i.topic)}</span>
                  </div>
                  <p class="text-sm text-slate-800 mt-1.5 line-clamp-2 leading-relaxed">${l(i.detail_preview)}</p>
                  <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span class="inline-flex items-center gap-1">${u.book}<span>${l(a)}</span></span>
                    <span class="inline-flex items-center gap-1">${b}</span>
                  </div>
                </div>
                <div class="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1 text-xs text-slate-500">
                  <span>${l(O(i.created_at))}</span>
                  <span class="inline-flex items-center gap-0.5 font-semibold" style="color:#0D7A5F"><span>เปิดจัดการ</span>${u.chevron}</span>
                </div>
              </button>`}).join(""):`<div class="p-12 text-center text-slate-400">
                <div class="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-2 text-slate-500">${u.inbox}</div>
                <p class="text-sm font-semibold text-slate-700">ไม่พบเรื่องร้องเรียนในเงื่อนไขนี้</p>
              </div>`}
        </div>
      </section>
    </div>`,t.querySelectorAll("[data-tfb-c-filter]").forEach(i=>{i.addEventListener("click",()=>{e.complaintStatus=i.dataset.tfbCFilter,H()})}),(g=t.querySelector("#tfb-c-refresh"))==null||g.addEventListener("click",H);const d=t.querySelector("#tfb-c-search");if(d){let i=null;d.addEventListener("input",()=>{e.complaintSearch=d.value,clearTimeout(i),i=setTimeout(H,280)}),d.addEventListener("keydown",o=>{o.key==="Enter"&&(clearTimeout(i),e.complaintSearch=d.value,H())})}t.querySelectorAll("[data-tfb-open-case]").forEach(i=>{i.addEventListener("click",()=>le(Number(i.dataset.tfbOpenCase)))})},le=async t=>{var r;(r=document.getElementById("tfb-case-modal"))==null||r.remove();const s=document.createElement("div");s.id="tfb-case-modal",s.className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-slate-950/55 sm:p-6",s.innerHTML=`<div class="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden" style="font-family:'Noto Sans Thai','Sarabun',sans-serif">
      <div class="p-8 text-center text-sm text-slate-400">กำลังโหลดรายละเอียดเคส...</div>
    </div>`,s.addEventListener("click",n=>{n.target===s&&s.remove()}),document.body.appendChild(s);const m=async()=>{var i,o,c,a,b;let n;try{n=await he(t)}catch(p){s.querySelector("div").innerHTML=`<div class="p-6 space-y-4">
          <p class="text-sm text-red-700">${l(k(p))}</p>
          <button type="button" data-close class="min-h-[44px] px-4 rounded-xl border border-slate-200 text-sm font-semibold">ปิด</button>
        </div>`,(i=s.querySelector("[data-close]"))==null||i.addEventListener("click",()=>s.remove());return}const d=n.complaint,f=n.updates??[],x=_e[d.status]??0,g=s.querySelector("div");g.innerHTML=`
        <div class="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3 bg-slate-50/70">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono text-sm font-bold text-slate-900">${l(d.ticket_code)}</span>
              ${d.is_urgent&&d.status!=="closed"?`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">${u.alert}<span>เร่งด่วน</span></span>`:""}
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${P[d.status]||""}">${l(E[d.status]||d.status)}</span>
            </div>
            <h3 class="text-base font-bold text-slate-900 mt-1">${l(te[d.topic]||d.topic)}</h3>
          </div>
          <button type="button" data-close aria-label="ปิด" class="w-10 h-10 rounded-xl text-slate-500 hover:bg-slate-200/70 flex items-center justify-center shrink-0">${u.close}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 space-y-5">
          <div class="grid grid-cols-4 gap-1.5">
            ${we.map((p,$)=>`<div class="text-center">
              <div class="h-1.5 rounded-full ${$<=x?"bg-emerald-600":"bg-slate-200"}"></div>
              <span class="block mt-1.5 text-[11px] font-semibold ${$<=x?"text-slate-900":"text-slate-400"}">${p.label}</span>
            </div>`).join("")}
          </div>

          <div class="grid sm:grid-cols-2 gap-3 text-xs">
            <div class="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
              <p class="text-slate-500 font-semibold">รายวิชา / ครู</p>
              <p class="text-slate-900 font-semibold mt-1 text-sm">${l(d.subject_name?`${d.subject_name}${d.class_name?` (${d.class_name})`:""}`:"เรื่องทั่วไป ไม่ระบุรายวิชา")}</p>
              ${d.teacher_name?`<p class="text-slate-600 mt-0.5">${l(d.teacher_name)}${d.teacher_code?` (${l(d.teacher_code)})`:""}</p>`:""}
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
              <p class="text-slate-500 font-semibold">ผู้แจ้งเรื่อง</p>
              ${d.privacy==="anonymous"?`<p class="text-slate-900 font-semibold mt-1 text-sm inline-flex items-center gap-1.5">${u.eyeOff}<span>ไม่ระบุตัวตน</span></p><p class="text-slate-500 mt-0.5">ระบบไม่เปิดเผยชื่อผู้แจ้ง</p>`:`<p class="text-slate-900 font-semibold mt-1 text-sm inline-flex items-center gap-1.5">${u.lock}<span>${l(((o=d.student)==null?void 0:o.full_name)??"นักเรียน")}</span></p><p class="text-slate-600 mt-0.5">รหัส ${l(((c=d.student)==null?void 0:c.student_code)??"—")}${(a=d.student)!=null&&a.main_room?` · ${l(d.student.main_room)}`:""}</p>`}
            </div>
          </div>

          <div>
            <p class="text-xs font-bold text-slate-500 mb-1.5">รายละเอียดเหตุการณ์ (${l(O(d.created_at))})</p>
            <div class="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">${l(d.detail)}</div>
          </div>

          <div>
            <p class="text-xs font-bold text-slate-500 mb-2">ประวัติการติดตามและบันทึก (${f.length})</p>
            <div class="space-y-2.5 border-l-2 border-slate-200 pl-4 ml-1">
              ${f.map(p=>`<div class="relative rounded-xl p-3 border ${p.is_internal?"bg-amber-50 border-amber-200":"bg-slate-50 border-slate-200"}">
                <span class="absolute -left-[22px] top-4 w-2.5 h-2.5 rounded-full ${p.is_internal?"bg-amber-500":"bg-emerald-600"} ring-4 ring-white"></span>
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="font-bold text-slate-800">${l(p.author)}</span>
                    ${p.status?`<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold border ${P[p.status]||""}">${l(E[p.status]||p.status)}</span>`:""}
                    ${p.is_internal?'<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-200 text-amber-950">โน้ตภายใน</span>':'<span class="px-2 py-0.5 rounded-full text-[11px] bg-emerald-100 text-emerald-900">นักเรียนเห็น</span>'}
                  </div>
                  <span class="text-slate-500">${l(O(p.created_at))}</span>
                </div>
                ${p.message?`<p class="text-sm text-slate-800 mt-1.5 whitespace-pre-wrap">${l(p.message)}</p>`:""}
              </div>`).join("")}
            </div>
          </div>

          <form id="tfb-update-form" class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <p class="text-sm font-bold text-slate-900">อัปเดตสถานะ / บันทึกข้อความ</p>
            <div class="grid sm:grid-cols-2 gap-3">
              <label class="text-xs font-semibold text-slate-700">เปลี่ยนสถานะ
                <select name="status" class="mt-1 w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-base sm:text-sm">
                  ${Object.entries(E).map(([p,$])=>`<option value="${p}" ${p===d.status?"selected":""}>${$}</option>`).join("")}
                </select>
              </label>
              <label class="flex items-start gap-2.5 text-xs text-slate-700 sm:pt-5 cursor-pointer">
                <input type="checkbox" name="is_internal" class="mt-0.5 h-4 w-4 rounded border-slate-300 accent-amber-600">
                <span><strong>บันทึกเป็นโน้ตภายในเท่านั้น</strong><span class="block text-slate-500">ไม่แสดงให้นักเรียนเห็น</span></span>
              </label>
            </div>
            <label class="block text-xs font-semibold text-slate-700">ข้อความอัปเดต / ตอบกลับ
              <textarea name="message" rows="3" maxlength="2000" placeholder="เช่น รับเรื่องแล้ว กำลังประสานงานตรวจสอบ..."
                class="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm focus:border-emerald-600 focus:outline-none"></textarea>
            </label>
            <div class="flex justify-end gap-2">
              <button type="button" data-close class="min-h-[44px] px-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50">ปิด</button>
              <button type="submit" class="min-h-[44px] px-5 rounded-xl text-white text-sm font-bold" style="background:#0D7A5F">บันทึกอัปเดต</button>
            </div>
          </form>
        </div>`,g.querySelectorAll("[data-close]").forEach(p=>p.addEventListener("click",()=>s.remove())),(b=g.querySelector("#tfb-update-form"))==null||b.addEventListener("submit",async p=>{p.preventDefault();const $=p.currentTarget,h=$.querySelector('button[type="submit"]'),L=$.status.value,q=$.message.value.trim(),R=$.is_internal.checked;if(L===d.status&&!q){y("กรุณาเปลี่ยนสถานะหรือพิมพ์ข้อความอัปเดตก่อนบันทึก","warning");return}h.disabled=!0;try{await ge({id:t,status:L!==d.status?L:null,message:q||null,isInternal:R}),y("บันทึกอัปเดตเรื่องร้องเรียนแล้ว","success"),await Promise.all([m(),H()])}catch(K){y(k(K),"error"),h.disabled=!1}})};await m()},Z=async()=>{const t=M();if(!t)return;e.evalLoading=!0,N();const[s,m]=e.selectedTermKey.split(":").map(Number);try{e.evalData=await be({academicYear:Number.isFinite(s)?s:null,semester:Number.isFinite(m)?m:null})}catch(r){t.innerHTML=`<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">${l(k(r))}</div>`;return}finally{e.evalLoading=!1}N()},N=()=>{var o,c;const t=M();if(!t)return;const s=e.evalData,m=(s==null?void 0:s.totals)??{responses:0,students:0,classes:0,classes_with_responses:0,classes_visible:0},r=(s==null?void 0:s.min_responses)??5,n=(s==null?void 0:s.questions)??[],d=new Map(n.map(a=>[String(a.id),a.text])),f=e.evalView==="teacher"?(s==null?void 0:s.teachers)??[]:(s==null?void 0:s.classes)??[],x=e.evalSearch.trim().toLowerCase(),g=f.filter(a=>e.evalOnlyVisible&&!a.visible?!1:x?[a.teacher_name,a.teacher_dept,a.subject_name,a.subject_code,a.class_name].some(b=>String(b??"").toLowerCase().includes(x)):!0);t.innerHTML=`<div class="space-y-4">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="rounded-2xl border border-slate-200 bg-white p-4">
          <p class="text-xs font-medium text-slate-500">แบบประเมินที่ส่ง</p>
          <p class="text-2xl font-bold mt-1" style="color:#0D7A5F">${m.responses}</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-4">
          <p class="text-xs font-medium text-slate-500">นักเรียนที่ร่วมประเมิน</p>
          <p class="text-2xl font-bold mt-1 text-slate-900">${m.students}</p>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-4">
          <p class="text-xs font-medium text-slate-500">ห้องที่มีผู้ตอบ</p>
          <p class="text-2xl font-bold mt-1 text-slate-900">${m.classes_with_responses} <span class="text-sm font-medium text-slate-400">/ ${m.classes}</span></p>
        </div>
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p class="text-xs font-medium text-emerald-800">ครบเกณฑ์แสดงผล (≥ ${r} คน)</p>
          <p class="text-2xl font-bold mt-1 text-emerald-900">${m.classes_visible}</p>
        </div>
      </div>

      <section class="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div class="p-4 border-b border-slate-100 space-y-3">
          <div class="flex flex-wrap items-center gap-2 justify-between">
            <div class="flex flex-wrap items-center gap-2">
              <select id="tfb-e-term" aria-label="เลือกภาคเรียน" class="min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                ${de(e.terms,e.selectedTermKey,e.currentTermKey)}
              </select>
              <div class="inline-flex rounded-xl bg-slate-100 p-1">
                <button type="button" data-tfb-e-view="teacher" class="min-h-[34px] px-3 rounded-lg text-xs font-bold transition ${e.evalView==="teacher"?"bg-white text-slate-900 shadow-sm":"text-slate-600"}">รายครู</button>
                <button type="button" data-tfb-e-view="class" class="min-h-[34px] px-3 rounded-lg text-xs font-bold transition ${e.evalView==="class"?"bg-white text-slate-900 shadow-sm":"text-slate-600"}">รายวิชา / ห้อง</button>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer ml-1">
                <input type="checkbox" id="tfb-e-visible-only" ${e.evalOnlyVisible?"checked":""} class="h-4 w-4 rounded border-slate-300 accent-emerald-700">
                เฉพาะที่ครบเกณฑ์
              </label>
            </div>
            <div class="relative w-full sm:w-64">
              <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">${u.search}</span>
              <input id="tfb-e-search" type="search" value="${l(e.evalSearch)}"
                placeholder="ค้นหาครู, วิชา, ห้อง..."
                class="w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-base sm:text-sm focus:bg-white focus:border-emerald-600 focus:outline-none">
            </div>
          </div>
          <p class="flex items-center gap-1.5 text-xs text-slate-500">${u.lock}<span>ไม่แสดงชื่อผู้ประเมิน และซ่อนคะแนนจนกว่าจะมีผู้ตอบครบ ${r} คน</span></p>
        </div>

        <div class="divide-y divide-slate-100">
          ${e.evalLoading?'<div class="p-10 text-center text-sm text-slate-400">กำลังโหลดผลประเมิน...</div>':g.length?g.map(a=>{const b=e.evalView==="teacher"?a.teacher_name||"ไม่ระบุครูผู้สอน":`${a.subject_name||"ไม่ระบุชื่อวิชา"} (${a.class_name||"—"})`,p=e.evalView==="teacher"?`${a.teacher_dept?`กลุ่มสาระ ${a.teacher_dept} · `:""}${a.classes} ห้องเรียน`:`${a.subject_code?`${a.subject_code} · `:""}${a.teacher_name||"ไม่ระบุครูผู้สอน"}`,$=a.enrolled>0?Math.min(100,Math.round(a.responses/a.enrolled*100)):0,h=a.visible&&a.scores?Object.entries(a.scores):[];return`<div class="p-4 sm:p-5 space-y-3">
                <div class="flex flex-wrap items-start justify-between gap-3">
                  <div class="min-w-0">
                    <h3 class="font-bold text-slate-900 text-sm sm:text-base">${l(b)}</h3>
                    <p class="text-xs text-slate-500 mt-0.5">${l(p)} · ตอบแล้ว ${a.responses}/${a.enrolled} คน (${$}%)</p>
                  </div>
                  ${a.visible?`<div class="flex items-center gap-3">
                        <div class="text-right">
                          <span class="text-2xl font-bold" style="color:${U(a.overall)}">${a.overall!=null?Number(a.overall).toFixed(2):"—"}</span>
                          <span class="text-xs text-slate-400">/ 5.00</span>
                        </div>
                        <button type="button" data-tfb-comments="${e.evalView==="teacher"?`teacher:${a.teacher_id}`:`class:${a.class_id}`}" data-title="${l(b)}"
                          class="min-h-[38px] px-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-bold hover:bg-emerald-100">
                          ข้อเสนอแนะ (${a.comments??0})
                        </button>
                      </div>`:`<span class="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                        รอครบ ${r} คน (${a.responses})
                      </span>`}
                </div>
                ${a.visible&&h.length?`<div class="grid sm:grid-cols-2 gap-2.5 pt-1">
                  ${h.map(([L,q])=>{const R=d.get(String(L))||`คำถาม #${L}`,K=Math.max(0,Math.min(100,Number(q)/5*100));return`<div class="rounded-xl bg-slate-50 border border-slate-100 p-2.5">
                      <div class="flex items-center justify-between gap-2 text-xs">
                        <span class="text-slate-700 line-clamp-1" title="${l(R)}">${l(R)}</span>
                        <span class="font-bold shrink-0" style="color:${U(q)}">${Number(q).toFixed(2)}</span>
                      </div>
                      <div class="mt-1.5 h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div class="h-full rounded-full" style="width:${K}%;background:${U(q)}"></div>
                      </div>
                    </div>`}).join("")}
                </div>`:""}
              </div>`}).join(""):'<div class="p-12 text-center text-slate-400 text-sm">ไม่พบรายการที่ตรงกับเงื่อนไข</div>'}
        </div>
      </section>
    </div>`,(o=t.querySelector("#tfb-e-term"))==null||o.addEventListener("change",a=>{e.selectedTermKey=a.target.value,Z()}),t.querySelectorAll("[data-tfb-e-view]").forEach(a=>{a.addEventListener("click",()=>{e.evalView=a.dataset.tfbEView,N()})}),(c=t.querySelector("#tfb-e-visible-only"))==null||c.addEventListener("change",a=>{e.evalOnlyVisible=a.target.checked,N()});const i=t.querySelector("#tfb-e-search");i&&i.addEventListener("input",()=>{var b;e.evalSearch=i.value,N();const a=(b=M())==null?void 0:b.querySelector("#tfb-e-search");a&&(a.focus(),a.setSelectionRange(a.value.length,a.value.length))}),t.querySelectorAll("[data-tfb-comments]").forEach(a=>{a.addEventListener("click",()=>{const[b,p]=a.dataset.tfbComments.split(":");re(b==="teacher"?{teacherId:Number(p)}:{classId:Number(p)},a.dataset.title)})})},re=async(t,s)=>{var d,f;const[m,r]=e.selectedTermKey.split(":").map(Number);(d=document.getElementById("tfb-comments-modal"))==null||d.remove();const n=document.createElement("div");n.id="tfb-comments-modal",n.className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center bg-slate-950/55 sm:p-4",n.innerHTML=`<div class="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden" style="font-family:'Noto Sans Thai','Sarabun',sans-serif">
      <div class="p-6 text-center text-sm text-slate-400">กำลังโหลดข้อเสนอแนะ...</div>
    </div>`,n.addEventListener("click",x=>{x.target===n&&n.remove()}),document.body.appendChild(n);try{const x=await ve({...t,academicYear:m,semester:r}),g=x.comments??[];n.querySelector("div").innerHTML=`
        <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div>
            <h3 class="font-bold text-slate-900">ข้อเสนอแนะแบบไม่ระบุตัวตน</h3>
            <p class="text-xs text-slate-500 mt-0.5">${l(s)} · ผู้ตอบ ${x.responses} คน</p>
          </div>
          <button type="button" data-close aria-label="ปิด" class="w-10 h-10 rounded-xl text-slate-500 hover:bg-slate-100 flex items-center justify-center">${u.close}</button>
        </div>
        <div class="flex-1 overflow-y-auto p-5 space-y-3">
          ${x.visible?g.length?g.map(i=>`<div class="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p class="text-sm text-slate-800 whitespace-pre-wrap">${l(i.text)}</p>
                  <p class="text-xs text-slate-500 mt-2">${l(i.subject_name||"")}${i.class_name?` (${l(i.class_name)})`:""} · ${l($e(i.date))}</p>
                </div>`).join(""):'<p class="text-sm text-slate-400 text-center py-8">ยังไม่มีข้อความข้อเสนอแนะเพิ่มเติม</p>':`<p class="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-4">ยังแสดงข้อเสนอแนะไม่ได้ เพราะมีผู้ตอบน้อยกว่าเกณฑ์ขั้นต่ำ (${x.min_responses} คน)</p>`}
        </div>`,(f=n.querySelector("[data-close]"))==null||f.addEventListener("click",()=>n.remove())}catch(x){n.querySelector("div").innerHTML=`<div class="p-6 text-sm text-red-700">${l(k(x))}</div>`}},D=async()=>{const t=M();if(t){e.adminLoading=!0,t.innerHTML='<div class="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">กำลังโหลดข้อมูลการตั้งค่า...</div>';try{e.adminData=await me();const s=e.adminData.settings;e.draftSettings={student_button_visible:!!s.student_button_visible,evaluation_enabled:!!s.evaluation_enabled,complaint_enabled:!!s.complaint_enabled,min_report_responses:Number(s.min_report_responses)||5,test_student_codes:[...s.test_student_codes??[]]}}catch(s){t.innerHTML=`<div class="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">${l(k(s))}</div>`}finally{e.adminLoading=!1}}},C=()=>{var d,f,x,g,i;const t=M();if(!t||!e.adminData||!e.draftSettings)return;const s=e.draftSettings,m=new Map((e.adminData.test_students??[]).map(o=>[o.code,o])),r=e.adminData.questions??[],n=(o,c,a,b)=>`<div class="flex items-center justify-between gap-4 py-3.5">
      <div class="min-w-0">
        <p class="font-semibold text-sm text-slate-900">${c}</p>
        <p class="text-xs text-slate-500 mt-0.5">${a}</p>
      </div>
      <button type="button" role="switch" aria-checked="${b}" data-tfb-switch="${o}"
        class="shrink-0 inline-flex items-center gap-2 min-h-[40px] rounded-full px-3 text-xs font-bold transition ${b?"bg-emerald-50 text-emerald-800 border border-emerald-200":"bg-slate-100 text-slate-600 border border-slate-200"}">
        <span class="relative inline-flex h-5 w-9 items-center rounded-full transition ${b?"bg-emerald-600":"bg-slate-400"}">
          <span class="inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${b?"translate-x-4":"translate-x-0.5"}"></span>
        </span>
        ${b?"เปิด":"ปิด"}
      </button>
    </div>`;t.innerHTML=`<div class="space-y-5">
      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div>
          <h3 class="text-base font-bold text-slate-900">การแสดงปุ่มให้นักเรียนเห็นและเกณฑ์ความเป็นส่วนตัว</h3>
          <p class="text-xs text-slate-500 mt-0.5">เมื่อปิดปุ่มสำหรับนักเรียนทั่วไป นักเรียนที่อยู่ในรายชื่อกลุ่มทดสอบด้านล่างจะยังเห็นปุ่มและใช้งานจริงได้</p>
        </div>

        <div class="divide-y divide-slate-100 border-y border-slate-100">
          ${n("student_button_visible","แสดงปุ่ม “ประเมินการสอนและแจ้งเรื่อง” ให้นักเรียนทุกคนเห็น","เมื่อเปิด นักเรียนทุกคนจะเห็นการ์ดทางเข้าในหน้าหลักและหน้ารายวิชา",s.student_button_visible)}
          ${n("evaluation_enabled","เปิดรับแบบประเมินการสอน","อนุญาตให้นักเรียนส่งคะแนนประเมินและข้อเสนอแนะรายวิชา",s.evaluation_enabled)}
          ${n("complaint_enabled","เปิดรับเรื่องร้องเรียน / ขอความช่วยเหลือ","อนุญาตให้นักเรียนส่งเรื่องร้องเรียนและติดตามสถานะด้วยเลขรับเรื่อง",s.complaint_enabled)}
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <label class="text-sm font-semibold text-slate-800" for="tfb-min-resp">จำนวนผู้ตอบขั้นต่ำก่อนแสดงผลประเมิน (คน)</label>
          <input id="tfb-min-resp" type="number" min="1" max="50" value="${s.min_report_responses}"
            class="w-24 min-h-[42px] rounded-xl border border-slate-300 px-3 text-base sm:text-sm font-bold text-center">
          <span class="text-xs text-slate-500">เพื่อปกป้องตัวตนของนักเรียนที่ตอบ</span>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
          <div>
            <h4 class="text-sm font-bold text-slate-900">รายชื่อรหัสนักเรียนทดสอบ (Pilot Allowlist)</h4>
            <p class="text-xs text-slate-600 mt-0.5">พิมพ์หรือวางรหัสนักเรียนได้หลายคน คั่นด้วยเครื่องหมายจุลภาค (,), เว้นวรรค หรือขึ้นบรรทัดใหม่</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-2">
            <textarea id="tfb-test-input" rows="2" placeholder="เช่น 69001, 69002 หรือวางหลายบรรทัด..."
              class="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm focus:border-emerald-600 focus:outline-none"></textarea>
            <button type="button" id="tfb-test-add" class="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold">
              ${u.plus}<span>เพิ่มรหัส</span>
            </button>
          </div>

          <div class="space-y-2">
            <p class="text-xs font-semibold text-slate-600">รหัสที่เลือกไว้ (${s.test_student_codes.length} คน)</p>
            ${s.test_student_codes.length?`<div class="flex flex-wrap gap-2">
                  ${s.test_student_codes.map(o=>{const c=m.get(o);let a="bg-white border-slate-300 text-slate-800",b="ยังไม่บันทึก (รอตรวจสอบ)";return c&&(c.found?c.has_account?(a="bg-emerald-50 border-emerald-200 text-emerald-900",b=`${c.full_name}${c.main_room?` · ${c.main_room}`:""}`):(a="bg-amber-50 border-amber-200 text-amber-800",b=`${c.full_name} · ยังไม่มีบัญชีล็อกอิน`):(a="bg-red-50 border-red-200 text-red-800",b="ไม่พบรหัสนี้")),`<span class="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs ${a}">
                      <span><strong class="font-mono">${l(o)}</strong> <span class="opacity-80">· ${l(b)}</span></span>
                      <button type="button" data-tfb-remove-code="${l(o)}" aria-label="ลบรหัส ${l(o)}" class="w-5 h-5 flex items-center justify-center rounded-md hover:bg-black/5 opacity-70 hover:opacity-100">${_('<path d="M18 6 6 18M6 6l12 12"/>',13,2)}</button>
                    </span>`}).join("")}
                </div>`:'<p class="text-xs text-slate-400 bg-white border border-dashed border-slate-200 rounded-xl p-3">ยังไม่มีรหัสนักเรียนทดสอบ</p>'}
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p class="text-xs text-slate-500">${(d=e.adminData.settings)!=null&&d.updated_at?`อัปเดตล่าสุด: ${l(O(e.adminData.settings.updated_at))}`:""}</p>
          <button type="button" id="tfb-save-settings" class="inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-xl text-white text-sm font-bold" style="background:#0D7A5F">
            ${u.save}<span>บันทึกการตั้งค่า</span>
          </button>
        </div>
      </section>

      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div>
          <h3 class="text-base font-bold text-slate-900">หัวข้อคำถามแบบประเมินการสอน</h3>
          <p class="text-xs text-slate-500 mt-0.5">คำถามที่เปิดใช้งานจะแสดงให้นักเรียนให้คะแนน 1–5 (หรือเลือก “ยังประเมินไม่ได้”)</p>
        </div>
        <div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
          ${r.map(o=>`<div class="p-3.5 flex flex-wrap sm:flex-nowrap items-center gap-3 ${o.is_active?"bg-white":"bg-slate-50 opacity-75"}">
            <input type="number" value="${o.sort_order}" data-q-order="${o.id}" title="ลำดับ"
              class="w-16 min-h-[40px] rounded-lg border border-slate-200 px-2 text-xs text-center">
            <input type="text" value="${l(o.text)}" data-q-text="${o.id}" maxlength="300"
              class="flex-1 min-w-[200px] min-h-[40px] rounded-lg border border-slate-200 px-3 text-base sm:text-sm">
            <label class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 shrink-0 cursor-pointer">
              <input type="checkbox" data-q-active="${o.id}" ${o.is_active?"checked":""} class="h-4 w-4 rounded border-slate-300 accent-emerald-700">
              เปิดใช้
            </label>
            <button type="button" data-q-save="${o.id}" class="shrink-0 min-h-[40px] px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">
              บันทึก
            </button>
          </div>`).join("")}
        </div>
        <form id="tfb-new-question-form" class="flex flex-col sm:flex-row gap-2">
          <input name="question_text" type="text" maxlength="300" placeholder="เพิ่มหัวข้อคำถามใหม่ เช่น ครูแจ้งเกณฑ์การให้คะแนนชัดเจน..."
            class="flex-1 min-h-[44px] rounded-xl border border-slate-300 px-3.5 text-base sm:text-sm focus:border-emerald-600 focus:outline-none">
          <button type="submit" class="shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl text-white text-sm font-bold" style="background:#0D7A5F">
            ${u.plus}<span>เพิ่มคำถาม</span>
          </button>
        </form>
      </section>
    </div>`,t.querySelectorAll("[data-tfb-switch]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.tfbSwitch;e.draftSettings[c]=!e.draftSettings[c],C()})}),(f=t.querySelector("#tfb-min-resp"))==null||f.addEventListener("change",o=>{e.draftSettings.min_report_responses=Math.max(1,Math.min(50,Number(o.target.value)||5))}),(x=t.querySelector("#tfb-test-add"))==null||x.addEventListener("click",()=>{const o=t.querySelector("#tfb-test-input"),c=J(o==null?void 0:o.value);if(!c.length){y("กรุณากรอกรหัสนักเรียนอย่างน้อย 1 รหัส","warning");return}const a=new Set(e.draftSettings.test_student_codes);let b=0;for(const p of c)a.has(p)||(e.draftSettings.test_student_codes.push(p),a.add(p),b++);o&&(o.value=""),y(b>0?`เพิ่ม ${b} รหัสแล้ว (อย่าลืมกด "บันทึกการตั้งค่า")`:"รหัสที่กรอกมีอยู่ในรายการแล้ว",b>0?"info":"warning"),C()}),t.querySelectorAll("[data-tfb-remove-code]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.tfbRemoveCode;e.draftSettings.test_student_codes=e.draftSettings.test_student_codes.filter(a=>a!==c),C()})}),(g=t.querySelector("#tfb-save-settings"))==null||g.addEventListener("click",async o=>{var p,$;const c=o.currentTarget,a=((p=t.querySelector("#tfb-test-input"))==null?void 0:p.value)??"",b=J(a);if(b.length){const h=new Set(e.draftSettings.test_student_codes);for(const L of b)h.has(L)||(e.draftSettings.test_student_codes.push(L),h.add(L))}e.draftSettings.min_report_responses=Number(($=t.querySelector("#tfb-min-resp"))==null?void 0:$.value)||5,c.disabled=!0;try{e.adminData=await xe({studentButtonVisible:e.draftSettings.student_button_visible,evaluationEnabled:e.draftSettings.evaluation_enabled,complaintEnabled:e.draftSettings.complaint_enabled,testStudentCodes:e.draftSettings.test_student_codes,minReportResponses:e.draftSettings.min_report_responses});const h=e.adminData.settings;e.draftSettings={student_button_visible:!!h.student_button_visible,evaluation_enabled:!!h.evaluation_enabled,complaint_enabled:!!h.complaint_enabled,min_report_responses:Number(h.min_report_responses)||5,test_student_codes:[...h.test_student_codes??[]]},y("บันทึกการตั้งค่าเรียบร้อยแล้ว","success"),C()}catch(h){y(k(h),"error"),c.disabled=!1}}),t.querySelectorAll("[data-q-save]").forEach(o=>{o.addEventListener("click",async()=>{var $,h,L;const c=Number(o.dataset.qSave),a=(($=t.querySelector(`[data-q-text="${c}"]`))==null?void 0:$.value)??"",b=!!((h=t.querySelector(`[data-q-active="${c}"]`))!=null&&h.checked),p=(L=t.querySelector(`[data-q-order="${c}"]`))==null?void 0:L.value;o.disabled=!0;try{await W({id:c,questionText:a,isActive:b,sortOrder:p}),y("บันทึกคำถามแล้ว","success"),await D(),C()}catch(q){y(k(q),"error"),o.disabled=!1}})}),(i=t.querySelector("#tfb-new-question-form"))==null||i.addEventListener("submit",async o=>{o.preventDefault();const c=o.currentTarget,a=c.question_text.value.trim();if(a.length<3){y("กรุณาพิมพ์คำถามอย่างน้อย 3 ตัวอักษร","warning");return}const b=c.querySelector('button[type="submit"]');b.disabled=!0;try{await W({questionText:a,isActive:!0}),y("เพิ่มหัวข้อคำถามใหม่แล้ว","success"),await D(),C()}catch(p){y(k(p),"error"),b.disabled=!1}})},B=async t=>{const s=t.trim();if(e.teacherQuery=t,!s){e.teacherResults=[],e.teacherSearching=!1,F();return}e.teacherSearching=!0,F();try{e.teacherResults=await fe(s)}catch(m){e.teacherResults=[],y(k(m),"error")}finally{e.teacherSearching=!1}F()},F=()=>{var m;const t=(m=M())==null?void 0:m.querySelector("#tfb-teacher-results");if(!t)return;const s=e.teacherQuery.trim();if(!s){t.innerHTML='<p class="text-xs text-slate-400 p-4 text-center">พิมพ์คำค้นด้านบนเพื่อค้นหาครูและมอบสิทธิ์</p>';return}if(e.teacherSearching){t.innerHTML='<p class="text-xs text-slate-400 p-4 text-center">กำลังค้นหา...</p>';return}if(!e.teacherResults.length){t.innerHTML=`<p class="text-xs text-slate-500 p-4 text-center">ไม่พบครูที่ตรงกับ “${l(s)}”</p>`;return}t.innerHTML=`<div class="divide-y divide-slate-100">
      ${e.teacherResults.map(r=>{const n=[r.teacher_code,r.dept_name||r.dept,r.subject_group,r.position].filter(Boolean).join(" · ");return`<div class="p-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div class="flex items-center gap-3 min-w-0">
            ${se(r.full_name,r.image_url)}
            <div class="min-w-0">
              <p class="font-bold text-sm text-slate-900 truncate">${l(r.full_name)}</p>
              <p class="text-xs text-slate-500 truncate">${l(n||"—")}</p>
            </div>
          </div>
          ${r.has_account?`<div class="flex flex-wrap items-center gap-2.5 shrink-0">
                <label class="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" data-gr-eval="${l(r.profile_id)}" ${r.is_manager?r.can_view_evaluations?"checked":"":"checked"} class="h-4 w-4 rounded border-slate-300 accent-emerald-700">
                  ผลประเมิน
                </label>
                <label class="inline-flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" data-gr-comp="${l(r.profile_id)}" ${r.is_manager?r.can_manage_complaints?"checked":"":"checked"} class="h-4 w-4 rounded border-slate-300 accent-amber-600">
                  ร้องเรียน
                </label>
                <button type="button" data-tfb-grant="${l(r.profile_id)}"
                  class="min-h-[38px] px-3.5 rounded-xl text-xs font-bold text-white transition" style="background:${r.is_manager?"#0D7A5F":"#0F172A"}">
                  ${r.is_manager?"อัปเดตสิทธิ์":"+ เพิ่มสิทธิ์"}
                </button>
              </div>`:'<span class="shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">ยังไม่มีบัญชีล็อกอิน</span>'}
        </div>`}).join("")}
    </div>`,t.querySelectorAll("[data-tfb-grant]").forEach(r=>{r.addEventListener("click",async()=>{var x,g;const n=r.dataset.tfbGrant,d=!!((x=t.querySelector(`[data-gr-eval="${n}"]`))!=null&&x.checked),f=!!((g=t.querySelector(`[data-gr-comp="${n}"]`))!=null&&g.checked);if(!d&&!f){y("กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ","warning");return}r.disabled=!0;try{await ee({profileId:n,canViewEvaluations:d,canManageComplaints:f}),y("บันทึกสิทธิ์ครูผู้รับผิดชอบแล้ว","success"),await D(),V(),e.teacherQuery.trim()&&B(e.teacherQuery)}catch(i){y(k(i),"error"),r.disabled=!1}})})},V=()=>{const t=M();if(!t||!e.adminData)return;const s=e.adminData.managers??[];t.innerHTML=`<div class="space-y-5">
      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <div>
          <h3 class="text-base font-bold text-slate-900">ค้นหาและเพิ่มสิทธิ์ครูผู้รับผิดชอบ</h3>
          <p class="text-xs text-slate-500 mt-0.5">พิมพ์หลายคำคั่นด้วยช่องว่างได้ ค้นจากชื่อ รหัสครู กลุ่มสาระ แผนก/ฝ่าย ตำแหน่ง username อีเมล หรือเบอร์โทร</p>
        </div>
        <div class="relative">
          <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">${u.search}</span>
          <input id="tfb-teacher-search" type="search" autocomplete="off" value="${l(e.teacherQuery)}"
            placeholder="พิมพ์ชื่อ, รหัสครู, กลุ่มสาระ, ตำแหน่ง หรือเบอร์โทร..."
            class="w-full min-h-[46px] rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-base sm:text-sm focus:bg-white focus:border-emerald-600 focus:outline-none">
        </div>
        <div id="tfb-teacher-results" class="rounded-xl border border-slate-200 bg-white overflow-hidden"></div>
      </section>

      <section class="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <div>
          <h3 class="text-base font-bold text-slate-900">ครูที่ได้รับมอบสิทธิ์ทั้งหมด (${s.length} คน)</h3>
          <p class="text-xs text-slate-500 mt-0.5">ครูที่มีสิทธิ์จะเห็นเมนู “ประเมินครูและร้องเรียน” และจะไม่เห็นเรื่องร้องเรียนที่ตนเองเป็นผู้ถูกร้องเรียน</p>
        </div>
        ${s.length?`<div class="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              ${s.map(r=>{const n=r.teacher,d=(n==null?void 0:n.full_name)||"บัญชีครู",f=[n==null?void 0:n.teacher_code,n==null?void 0:n.dept,n==null?void 0:n.subject_group].filter(Boolean).join(" · ");return`<div class="p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                  <div class="flex items-center gap-3 min-w-0">
                    ${se(d,n==null?void 0:n.image_url)}
                    <div class="min-w-0">
                      <p class="font-bold text-sm text-slate-900 truncate">${l(d)}</p>
                      <p class="text-xs text-slate-500 truncate">${l(f||r.profile_id)}</p>
                    </div>
                  </div>
                  <div class="flex flex-wrap items-center gap-2 shrink-0">
                    <label class="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg bg-emerald-50 text-emerald-900 text-xs font-semibold cursor-pointer">
                      <input type="checkbox" data-mgr-eval="${l(r.profile_id)}" ${r.can_view_evaluations?"checked":""} class="h-4 w-4 rounded border-emerald-300 accent-emerald-700">
                      ดูผลประเมิน
                    </label>
                    <label class="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg bg-amber-50 text-amber-900 text-xs font-semibold cursor-pointer">
                      <input type="checkbox" data-mgr-comp="${l(r.profile_id)}" ${r.can_manage_complaints?"checked":""} class="h-4 w-4 rounded border-amber-300 accent-amber-600">
                      จัดการร้องเรียน
                    </label>
                    <button type="button" data-tfb-save-mgr="${l(r.profile_id)}" class="min-h-[36px] px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">บันทึก</button>
                    <button type="button" data-tfb-revoke="${l(r.profile_id)}" data-name="${l(d)}" class="min-h-[36px] px-3 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold">ถอดสิทธิ์</button>
                  </div>
                </div>`}).join("")}
            </div>`:'<div class="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-400">ยังไม่มีครูที่ได้รับมอบสิทธิ์เพิ่มเติม (แอดมินเข้าถึงได้อยู่แล้ว)</div>'}
      </section>
    </div>`,F();const m=t.querySelector("#tfb-teacher-search");m==null||m.addEventListener("input",()=>{clearTimeout(e.searchTimer);const r=m.value;e.searchTimer=setTimeout(()=>B(r),250)}),t.querySelectorAll("[data-tfb-save-mgr]").forEach(r=>{r.addEventListener("click",async()=>{var x,g;const n=r.dataset.tfbSaveMgr,d=!!((x=t.querySelector(`[data-mgr-eval="${n}"]`))!=null&&x.checked),f=!!((g=t.querySelector(`[data-mgr-comp="${n}"]`))!=null&&g.checked);if(!d&&!f){y('กรุณาเลือกสิทธิ์อย่างน้อย 1 รายการ หรือกด "ถอดสิทธิ์"',"warning");return}r.disabled=!0;try{await ee({profileId:n,canViewEvaluations:d,canManageComplaints:f}),y("อัปเดตสิทธิ์เรียบร้อยแล้ว","success"),await D(),V()}catch(i){y(k(i),"error"),r.disabled=!1}})}),t.querySelectorAll("[data-tfb-revoke]").forEach(r=>{r.addEventListener("click",async()=>{const n=r.dataset.tfbRevoke,d=r.dataset.name;if(confirm(`ยืนยันถอดสิทธิ์ของ ${d} ออกจากระบบประเมินครูและร้องเรียน?`)){r.disabled=!0;try{await ue(n),y(`ถอดสิทธิ์ ${d} แล้ว`,"success"),await D(),V(),e.teacherQuery.trim()&&B(e.teacherQuery)}catch(f){y(k(f),"error"),r.disabled=!1}}})})};z(),await G()}export{Ae as renderTeacherFeedbackDashboard};
