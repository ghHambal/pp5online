const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/teacher-views-BetX4UHd.js","assets/ui-CUsAEER3.js","assets/api-C0Nj2Cmh.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/academic-term-switcher-CUxLpy7p.js","assets/sync-BkfW4KQM.js","assets/print-overlay-BVfxEd6n.js","assets/teacher-views-utils-R7r9WiJ2.js","assets/vocational-moral-ByXVxJ99.js","assets/teacher-views-classes-TXNGZMLL.js","assets/browser-JP79f-a9.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/pp5-doc-eDJURT1P.js","assets/score-display-EKXBehKd.js","assets/storage-CuUjCgvI.js","assets/ai-prompt-gate-D6R7FVed.js","assets/teacher-views-grades-CLPgylsf.js","assets/score-qr-scanner-JY1-Vtzl.js","assets/student-face-scan-BIXnhHta.js","assets/scan-methods-BjQdjal_.js","assets/prayer-face-DTsFdvqA.js","assets/teacher-views-attendance-DtGmIE9E.js","assets/leave-time-CrS9gT63.js","assets/confetti-loader-BAN5Lv-C.js"])))=>i.map(i=>d[i]);
import{g as le,_ as U}from"./ui-CUsAEER3.js";import{b as W,L as ce,X as te,W as pe,az as ue,b5 as fe,eb as oe,ec as xe,bV as ge,ed as be,ee as ve,ef as ye,eg as me}from"./api-C0Nj2Cmh.js";import{b as he}from"./pp5-doc-eDJURT1P.js";import"./supabase-BV-W2lsh.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";import"./score-display-EKXBehKd.js";import"./print-overlay-BVfxEd6n.js";import"./teacher-views-utils-R7r9WiJ2.js";import"./vocational-moral-ByXVxJ99.js";let T={};async function $e(t){if(T[t])return T[t];const o=await ve(t).catch(()=>[]);return T[t]=o.map(e=>e.phrase),T[t]}(()=>{if(document.getElementById("sv-styles"))return;const t=document.createElement("style");t.id="sv-styles",t.textContent=`
    .sv-tab-btn{padding:6px 14px;border-radius:20px;border:1px solid #d1d5db;background:#fff;font-size:12px;cursor:pointer;font-family:inherit;}
    .sv-tab-btn.active{background:#1d4ed8;color:#fff;border-color:#1d4ed8;}
    .sv-tab-btn:hover:not(.active){background:#f3f4f6;}
    @media(min-width:640px){.sv-donuts{grid-template-columns:repeat(4,1fr)!important;}}
    .sv-metric-card{border-radius:12px;padding:14px 16px;cursor:pointer;transition:box-shadow .15s;border:1.5px solid transparent;}
    .sv-metric-card:hover{box-shadow:0 4px 12px rgba(0,0,0,.12);border-color:#6366f1;}
    .sv-row:hover{background:#f9fafb;}
    .sv-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:9000;display:flex;align-items:center;justify-content:center;}
    .sv-popup{background:#fff;border-radius:16px;width:min(560px,96vw);max-height:80vh;overflow-y:auto;padding:24px;position:relative;}
    .sv-cls-row{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;margin-bottom:4px;background:#f9fafb;font-size:13px;}
    .sv-cls-row:hover{background:#e0f2fe;cursor:pointer;}
  `,document.head.appendChild(t)})();const we={dept_head:"หัวหน้ากลุ่มสาระ",religion_group_head:"หัวหน้ากลุ่ม (ศาสนา)",religion_subgroup_head:"หัวหน้ากลุ่มย่อย (ศาสนา)",registrar_samai:"หัวหน้าฝ่ายทะเบียน (สามัญ)",registrar_religion:"หัวหน้าฝ่ายทะเบียน (ศาสนา)",registrar_pvch:"หัวหน้าฝ่ายทะเบียน (ปวช)",academic_samai:"หัวหน้าวิชาการสามัญ",academic_religion:"หัวหน้าวิชาการศาสนา",academic_pvch:"หัวหน้าวิชาการปวช",house_color_admin:"ผู้รับผิดชอบสีนักเรียน",classroom_leaders_admin:"ผู้ดูแลหัวหน้า/รองหัวหน้า"};function F(t){const o={ok:["#d1fae5","#065f46","✓"],warn:["#fef3c7","#92400e","⚠"],none:["#fee2e2","#991b1b","✗"],na:["#f3f4f6","#6b7280","–"]},[e,s,n]=o[t]??o.na;return`<span style="display:inline-block;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:700;background:${e};color:${s};">${n}</span>`}function ke(t,o,e,s){const a=2*Math.PI*36,r=t/100*a;return`<div style="text-align:center;">
    <svg width="88" height="88" viewBox="0 0 88 88">
      <circle cx="44" cy="44" r="36" fill="none" stroke="#e5e7eb" stroke-width="10"/>
      <circle cx="44" cy="44" r="36" fill="none" stroke="${o}" stroke-width="10"
        stroke-dasharray="${r.toFixed(1)} ${a.toFixed(1)}"
        stroke-dashoffset="${(a/4).toFixed(1)}"
        stroke-linecap="round" transform="rotate(-90 44 44)"/>
      <text x="44" y="44" text-anchor="middle" dominant-baseline="middle"
        style="font-size:14px;font-weight:700;fill:#111;">${t}%</text>
    </svg>
    <div style="font-size:12px;font-weight:600;color:#374151;margin-top:2px;">${e}</div>
    <div style="font-size:11px;color:#6b7280;">${s}</div>
  </div>`}function Z(t,o,e={}){var r;const s=(r=o.positions)!=null&&r.length?o.positions:[o.position].filter(Boolean);if(!s.length)return t;let n=[],i=!1;for(const d of s)if(d==="dept_head")i=!0,n.push(...t.filter(l=>l.dept===o.dept));else if(d==="religion_group_head")i=!0,n.push(...t.filter(l=>["AGM","AGMVOC"].includes(l.subject_group)));else if(d==="religion_subgroup_head"){i=!0;const l=e.religionGroupMemberIds??[];n.push(...t.filter(c=>l.includes(c.id)))}else d==="academic_samai"||d==="registrar_samai"?(i=!0,n.push(...t.filter(l=>!["AGM","AGMVOC","ACDMVOC"].includes(l.subject_group)))):d==="academic_religion"||d==="registrar_religion"?(i=!0,n.push(...t.filter(l=>["AGM","AGMVOC"].includes(l.subject_group)))):(d==="academic_pvch"||d==="registrar_pvch")&&(i=!0,n.push(...t.filter(l=>l.subject_group==="ACDMVOC")));if(!i)return t;const a=new Set;return n.filter(d=>a.has(d.id)?!1:(a.add(d.id),!0))}function C(t){return t.dept??"—"}function ne(t,o){var s;if(!t||t==="—")return"—";const e=D.filter(n=>n.dept_code===t);if(!e.length)return t;if(e.length===1)return`${e[0].dept_name} (${t})`;if(o){const i=((s=o.filter(r=>C(r)===t)[0])==null?void 0:s.category)??null,a=e.find(r=>r.category===i);if(a)return`${a.dept_name} (${t})`}return`${e[0].dept_name} (${t})`}let _=null,E=1,H="",L=[],g=null,D=[],R=null,K=!1,w=null;async function _e(t,o,e=!1){var r,d,l;if(w=null,!o){t.innerHTML='<div style="padding:40px;text-align:center;color:#dc2626;">โหลดข้อมูลครูไม่สำเร็จ กรุณาปิดหน้าต่างนี้แล้วลองใหม่</div>';return}g=o,R=t,K=e;const s=(r=o==null?void 0:o.positions)!=null&&r.length?o.positions:[o==null?void 0:o.position].filter(Boolean),n=s.map(c=>we[c]??"หัวหน้า").join(", "),i=e?"แอดมิน (ดูทั้งหมด)":n||"หัวหน้า";let a=[];t.innerHTML=`<div id="sv-root" style="padding:20px;max-width:1100px;margin:0 auto;">
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap;">
      <div style="flex:1;min-width:220px;">
        <h2 style="font-size:18px;font-weight:700;margin:0;">Dashboard ติดตามความคืบหน้า</h2>
        <p style="color:#6b7280;font-size:13px;margin:2px 0 0;">${i}${o.dept&&!e?" — "+o.dept:""}<span style="color:#9ca3af;"> — ${o.full_name}</span></p>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:#4b5563;white-space:nowrap;">
        ภาคเรียน
        <select id="sv-term-select" aria-label="เลือกภาคเรียน" style="padding:8px 10px;border:1px solid #d1d5db;border-radius:10px;background:#fff;font:inherit;color:#111827;">
          <option>กำลังโหลด...</option>
        </select>
      </label>
    </div>
    <p id="sv-term-label" style="margin:0 0 12px;color:#6b7280;font-size:12px;"></p>
    <div id="sv-loading" style="text-align:center;padding:40px;color:#6b7280;">⏳ กำลังโหลดข้อมูล...</div>
    <div id="sv-dash" style="display:none;"></div>
  </div>`;try{const[c,x,$,y]=await Promise.all([W().catch(()=>({})),ce().catch(()=>[]),te(),pe()]);D=$;const m=x.find(p=>p.is_current),k=Number(c.academicYear??c.academic_year),S=Number(c.semester),u=Number.isInteger(k)&&k>0?k:Number((m==null?void 0:m.academic_year)??((d=x[0])==null?void 0:d.academic_year)),f=[1,2].includes(S)?S:Number((m==null?void 0:m.semester)??((l=x[0])==null?void 0:l.semester));if(!Number.isInteger(u)||u<=0||![1,2].includes(f))throw new Error("ไม่พบข้อมูลภาคเรียนปัจจุบันในระบบ");a=x.filter(p=>Number.isInteger(Number(p.academic_year))&&[1,2].includes(Number(p.semester))).map(p=>({year:Number(p.academic_year),semester:Number(p.semester)})),a.some(p=>p.year===u&&p.semester===f)||a.push({year:u,semester:f}),a=[...new Map(a.map(p=>[`${p.year}/${p.semester}`,p])).values()].sort((p,b)=>b.year-p.year||b.semester-p.semester);const v={};if(!e&&s.includes("religion_subgroup_head"))try{const b=(await ue()).find(h=>h.leader_id===o.id),M=b?await fe(b.id):[];v.religionGroupMemberIds=M.map(h=>h.teacher_id)}catch{v.religionGroupMemberIds=[]}const ae=e?null:Z(y,o,v).map(p=>p.id),N=document.getElementById("sv-term-select");N.innerHTML=a.map(p=>`<option value="${`${p.year}/${p.semester}`}" ${p.year===u&&p.semester===f?"selected":""}>${p.semester}/${p.year}</option>`).join("");let O=0;const Q=async(p,b)=>{const M=++O,h=document.getElementById("sv-loading"),G=document.getElementById("sv-dash"),J=document.getElementById("sv-term-label");if(!(!h||!G||!J)){h.style.display="",h.innerHTML="⏳ กำลังโหลดข้อมูล...",G.style.display="none",J.textContent=`ข้อมูลภาคเรียน ${b}/${p}`;try{if(L=await oe(p,b,ae),M!==O)return;const V=e?L:Z(L,o,v);h.style.display="none",Ee(G,V,o)}catch(V){if(M!==O)return;h.innerHTML=`<div style="color:#dc2626;">โหลดไม่สำเร็จ: ${V.message}</div>`}}};N.addEventListener("change",()=>{const[p,b]=N.value.split("/").map(Number);Number.isInteger(p)&&[1,2].includes(b)&&Q(p,b)}),await Q(u,f)}catch(c){document.getElementById("sv-loading").innerHTML=`<div style="color:#dc2626;">โหลดไม่สำเร็จ: ${c.message}</div>`}}async function Ge(t,o,e,s,n,i){var a;R=t,g=o,K=!1,w=typeof i=="function"?i:null,t.innerHTML='<div style="padding:48px 16px;text-align:center;color:#6b7280;">⏳ กำลังโหลดรายละเอียดครูและภาพรวม ปพ.5...</div>';try{const[r,d]=await Promise.all([oe(s,n,[e]),te().catch(()=>[])]);D=d;const l=r.find(c=>Number(c.id)===Number(e));if(!l)throw new Error("ไม่พบข้อมูลรายวิชาของครูในภาคเรียนนี้");I(l)}catch(r){t.innerHTML=`<div style="max-width:860px;margin:0 auto;padding:24px 20px;">
      <button id="sv-group-detail-back" style="border:0;background:none;color:#6b7280;font-size:14px;cursor:pointer;padding:8px 0;">← กลับกลุ่มของฉัน</button>
      <div id="sv-group-detail-error" style="padding:36px 12px;text-align:center;color:#dc2626;"></div>
    </div>`,t.querySelector("#sv-group-detail-error").textContent=`โหลดรายละเอียดไม่สำเร็จ: ${String((r==null?void 0:r.message)??r)}`,(a=t.querySelector("#sv-group-detail-back"))==null||a.addEventListener("click",()=>{const d=w;w=null,d==null||d()})}}function Ee(t,o,e){var m,k,S;const s=o.length,n=s?Math.round(o.filter(u=>u.profileStatus==="ok").length/s*100):0,i=s?Math.round(o.filter(u=>u.attStatus==="ok").length/s*100):0,a=s?Math.round(o.filter(u=>u.scoreStatus==="ok").length/s*100):0,r=s?Math.round(o.filter(u=>u.scheduleStatus==="ok").length/s*100):0,d=(m=e.positions)!=null&&m.length?e.positions:[e.position].filter(Boolean),l=d.includes("dept_head"),c=d.some(u=>u!=="dept_head"),x=!d.includes("religion_subgroup_head")&&(!l||c),$=[...new Set(o.map(C))].sort();t.style.display="",t.innerHTML=`
    <!-- Donuts -->
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:24px;" class="sv-donuts">
      ${["#6366f1","#f59e0b","#0ea5e9","#10b981"].map((u,f)=>`
        <div style="background:#fff;border-radius:12px;border:1px solid #e5e7eb;padding:16px;display:flex;justify-content:center;">
          ${ke([n,r,i,a][f],u,["โปรไฟล์ครู","ตารางสอน","เช็คชื่อ (ทันปัจจุบัน)","ลงคะแนน"][f],`${o.filter(v=>[v.profileStatus,v.scheduleStatus,v.attStatus,v.scoreStatus][f]==="ok").length}/${s} คน`)}
        </div>`).join("")}
    </div>
    <!-- Dept tabs + add member button -->
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">
      ${x?`<div style="display:flex;gap:6px;flex-wrap:wrap;" id="sv-tabs">
        <button class="sv-tab-btn active" data-dept="">ทั้งหมด (${s})</button>
        ${$.map(u=>`<button class="sv-tab-btn" data-dept="${u}">${ne(u,o)} (${o.filter(f=>C(f)===u).length})</button>`).join("")}
      </div>`:"<div></div>"}
      ${l?`
        <button id="sv-add-member"
          style="margin-left:auto;padding:6px 14px;border:1.5px dashed #6366f1;border-radius:20px;background:#f5f3ff;color:#6366f1;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;white-space:nowrap;">
          + เพิ่มสมาชิกกลุ่ม
        </button>`:""}
    </div>
    <!-- Search -->
    <div style="margin-bottom:12px;">
      <input id="sv-search" type="text" placeholder="🔍 ค้นหาชื่อ รหัส กลุ่มสาระ สถานะ..."
        value="${H}"
        style="width:100%;box-sizing:border-box;padding:8px 14px;border:1.5px solid #e5e7eb;border-radius:10px;font-size:13px;font-family:inherit;outline:none;transition:border-color .15s;"
        onfocus="this.style.borderColor='#6366f1'" onblur="this.style.borderColor='#e5e7eb'"/>
    </div>
    <!-- Table -->
    <div style="background:#fff;border-radius:12px;border:1px solid #e5e7eb;overflow:hidden;" id="sv-tbl">
      ${B(j(o))}
    </div>`;let y="";t.querySelectorAll(".sv-tab-btn").forEach(u=>{u.addEventListener("click",()=>{t.querySelectorAll(".sv-tab-btn").forEach(f=>f.classList.remove("active")),u.classList.add("active"),y=u.dataset.dept,document.getElementById("sv-tbl").innerHTML=B(j(y?o.filter(f=>C(f)===y):o)),P(t,o)})}),(k=t.querySelector("#sv-search"))==null||k.addEventListener("input",u=>{H=u.target.value;const f=y?o.filter(v=>C(v)===y):o;document.getElementById("sv-tbl").innerHTML=B(j(f)),P(t,o)}),P(t,o),(S=t.querySelector("#sv-add-member"))==null||S.addEventListener("click",()=>Se(e))}async function Se(t){const o=X();o.innerHTML=`<div class="sv-popup">
    <button style="position:absolute;top:12px;right:12px;border:none;background:none;font-size:20px;cursor:pointer;" onclick="this.closest('.sv-overlay').remove()">✕</button>
    <h3 style="font-size:15px;font-weight:700;margin-bottom:4px;">+ เพิ่มสมาชิกกลุ่ม${t.dept?" "+t.dept:""}</h3>
    <p style="font-size:12px;color:#6b7280;margin-bottom:12px;">เลือกครูที่ยังไม่ได้ระบุกลุ่มสาระเพื่อเพิ่มเข้ากลุ่ม</p>
    <div id="sv-unassigned-list">⏳ กำลังโหลด...</div>
  </div>`,document.body.appendChild(o),o.addEventListener("click",n=>{n.target===o&&o.remove()});const e=L.filter(n=>!n.dept&&n.id!==(g==null?void 0:g.id)),s=o.querySelector("#sv-unassigned-list");if(!e.length){s.innerHTML='<div style="color:#9ca3af;font-size:13px;">ไม่มีครูที่รอกำหนดกลุ่มสาระ</div>';return}s.innerHTML=e.map(n=>`
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-bottom:1px solid #f3f4f6;font-size:13px;">
      <div>
        <span style="font-weight:600;">${n.full_name}</span>
        ${n.isRegistered?"":'<span style="color:#d97706;font-size:11px;margin-left:6px;">ยังไม่ลงทะเบียน</span>'}
        <div style="font-size:11px;color:#6b7280;">${n.category??"—"}</div>
      </div>
      <button class="sv-assign-btn" data-tid="${n.id}" data-name="${n.full_name}"
        style="padding:4px 12px;border:1px solid #6366f1;border-radius:8px;color:#6366f1;background:#f5f3ff;font-size:11px;cursor:pointer;font-family:inherit;">
        + เพิ่ม
      </button>
    </div>`).join(""),s.querySelectorAll(".sv-assign-btn").forEach(n=>{n.onclick=async()=>{if(await Te(`เพิ่ม "${n.dataset.name}" เข้ากลุ่ม ${t.dept}?`)){n.disabled=!0,n.textContent="⏳";try{await xe(parseInt(n.dataset.tid),t.dept);const a=L.find(r=>r.id===parseInt(n.dataset.tid));a&&(a.dept=t.dept),n.textContent="✓ เพิ่มแล้ว",n.style.background="#d1fae5",n.style.color="#065f46"}catch(a){n.disabled=!1,n.textContent="+ เพิ่ม",q({icon:"❌",title:"เพิ่มสมาชิกไม่สำเร็จ",body:le(a),type:"error"})}}}})}function j(t){let o=t;if(H.trim()){const e=H.trim().toLowerCase();o=o.filter(s=>(s.full_name??"").toLowerCase().includes(e)||(s.dept??"").toLowerCase().includes(e)||(s.category??"").toLowerCase().includes(e)||(ne(s.dept)??"").toLowerCase().includes(e))}return _?[...o].sort((e,s)=>{let n,i;switch(_){case"name":n=e.full_name??"",i=s.full_name??"";break;case"dept":n=e.dept??"",i=s.dept??"";break;case"profile":n=e.profileStatus==="ok"?1:0,i=s.profileStatus==="ok"?1:0;break;case"dates":n=e.datesOk??0,i=s.datesOk??0;break;case"att":n=e.daysSinceAtt??999,i=s.daysSinceAtt??999;break;case"score":n=e.scorePct??-1,i=s.scorePct??-1;break;case"schedule":n=e.scheduleCount??-1,i=s.scheduleCount??-1;break}return n<i?-E:n>i?E:0}):[...o].sort((e,s)=>ee(e)-ee(s))}function ee(t){if(!t.isRegistered)return-1;const o={ok:2,warn:1,none:0},e=[t.profileStatus,t.scheduleStatus,t.attStatus,t.scoreStatus].map(s=>o[s]).filter(s=>s!==void 0);return e.length?e.reduce((s,n)=>s+n,0)/e.length:2}function z(t,o){const e=_===t;return`<th class="sv-th-sort" data-col="${t}"
    style="padding:10px 12px;text-align:center;font-size:12px;cursor:pointer;user-select:none;white-space:nowrap;
      ${e?"color:#6366f1;":"color:#374151;"}">
    ${o}<span style="opacity:.5;">${e?E===1?" ↑":" ↓":" ↕"}</span></th>`}function B(t){if(!t.length)return'<div style="text-align:center;padding:24px;color:#9ca3af;">ไม่พบข้อมูลครู</div>';const o=(e,s)=>e.isRegistered?`class="sv-cell" data-tid="${e.id}" data-pop="${s}" style="padding:10px 12px;text-align:center;cursor:pointer;"`:'style="padding:10px 12px;text-align:center;"';return`<table style="width:100%;border-collapse:collapse;">
    <thead><tr style="background:#f9fafb;border-bottom:2px solid #e5e7eb;">
      <th class="sv-th-sort" data-col="name" style="padding:10px 12px;text-align:left;font-size:13px;cursor:pointer;user-select:none;">
        ครูผู้สอน${_==="name"?E===1?" ↑":" ↓":'<span style="opacity:.4;"> ↕</span>'}
      </th>
      ${z("profile","โปรไฟล์")}
      ${z("dates","วันสอน")}
      ${z("schedule","ตารางสอน")}
      ${z("att","เช็คชื่อ")}
      ${z("score","คะแนน")}
      <th style="padding:10px;"></th>
    </tr></thead>
    <tbody>${t.map(e=>{const s=e.attStatus==="na"?"–":e.lastAtt?`${e.daysSinceAtt}ว.ที่แล้ว`:"ยังไม่บันทึก",n=e.daysSinceAtt<=7?"#059669":e.daysSinceAtt<=14?"#d97706":"#dc2626",i=e.isRegistered?"":'<span style="display:inline-block;padding:1px 6px;border-radius:10px;font-size:10px;background:#fef3c7;color:#92400e;margin-left:4px;">ยังไม่ลงทะเบียน</span>',a=e.image_url?`<img src="${e.image_url}" style="width:34px;height:34px;border-radius:50%;object-fit:cover;flex-shrink:0;">`:'<div style="width:34px;height:34px;border-radius:50%;background:#e5e7eb;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">👤</div>';return`<tr class="sv-row" data-tid="${e.id}" style="border-bottom:1px solid #f3f4f6;${e.isRegistered?"":"background:#fffbeb;"}">
        <td style="padding:8px 12px;">
          <div style="display:flex;align-items:center;gap:10px;">
            ${a}
            <div>
              <div style="font-weight:600;font-size:13px;">${e.full_name??"—"}${i}</div>
              <div style="font-size:11px;color:#6b7280;">${e.dept??"—"} · ${e.category??"—"}</div>
            </div>
          </div>
        </td>
        <td ${o(e,"profile")}>${e.isRegistered?F(e.profileStatus):'<span style="color:#9ca3af;font-size:12px;">–</span>'}</td>
        <td ${o(e,"dates")}>
          ${e.isRegistered?`<span style="font-size:12px;font-weight:600;color:${e.datesOk===e.classCount&&e.classCount>0?"#059669":"#dc2626"};">${e.datesOk}/${e.classCount}</span>`:'<span style="color:#9ca3af;">–</span>'}</td>
        <td ${o(e,"schedule")}>
          ${e.isRegistered?`${F(e.scheduleStatus)}<div style="font-size:10px;color:${e.scheduleCount>0?"#059669":"#dc2626"};margin-top:2px;">${e.scheduleCount??0} คาบ</div>`:'<span style="color:#9ca3af;">–</span>'}
        </td>
        <td ${o(e,"att")}>
          ${e.isRegistered?`${F(e.attStatus)}<div style="font-size:10px;color:${n};margin-top:2px;">${s}</div>`:'<span style="color:#9ca3af;">–</span>'}
        </td>
        <td ${o(e,"score")}>
          ${e.isRegistered?`<span style="font-weight:700;color:${e.scorePct===null?"#9ca3af":e.scorePct>=80?"#059669":e.scorePct>=40?"#d97706":"#dc2626"};">${e.scorePct!==null?e.scorePct+"%":"–"}</span>`:'<span style="color:#9ca3af;">–</span>'}
        </td>
        <td style="padding:10px 12px;text-align:center;white-space:nowrap;">
          <div style="display:flex;gap:6px;justify-content:center;">
            <button class="sv-comment-btn" data-tid="${e.id}" title="แสดงความคิดเห็น"
              style="padding:4px 10px;border:1px solid #d1d5db;border-radius:6px;background:#f9fafb;font-size:13px;cursor:pointer;">💬</button>
            <button class="sv-detail-btn" data-tid="${e.id}"
              style="padding:4px 12px;border:1px solid #d1d5db;border-radius:6px;background:#f9fafb;font-size:12px;cursor:pointer;">ดู →</button>
          </div>
        </td>
      </tr>`}).join("")}
    </tbody>
  </table>`}function P(t,o){t.querySelectorAll(".sv-detail-btn").forEach(e=>{e.addEventListener("click",s=>{s.stopPropagation();const n=o.find(i=>i.id===parseInt(e.dataset.tid));n&&I(n)})}),t.querySelectorAll(".sv-comment-btn").forEach(e=>{e.addEventListener("click",s=>{s.stopPropagation();const n=o.find(i=>i.id===parseInt(e.dataset.tid));n&&Le(n)})}),t.querySelectorAll(".sv-cell[data-pop]").forEach(e=>{e.addEventListener("click",s=>{s.stopPropagation();const n=o.find(i=>i.id===parseInt(e.dataset.tid));n&&ze(e,n,e.dataset.pop)})}),t.querySelectorAll(".sv-th-sort").forEach(e=>{e.addEventListener("click",()=>{const s=e.dataset.col;_===s?E*=-1:(_=s,E=1),document.getElementById("sv-tbl").innerHTML=B(j(o)),P(t,o)})})}function ze(t,o,e){var c;const s=document.getElementById("sv-cell-popup"),n=(s==null?void 0:s.dataset.anchor)===`${o.id}-${e}`;if(s&&(s.remove(),document.removeEventListener("click",A),n))return;const i=document.createElement("div");i.id="sv-cell-popup",i.dataset.anchor=`${o.id}-${e}`,i.style.cssText="position:fixed;z-index:9200;background:#fff;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.18);padding:14px;width:min(280px,90vw);max-height:min(400px,70vh);overflow-y:auto;font-size:12px;line-height:1.6;",i.innerHTML=Ce(o,e),document.body.appendChild(i);const a=t.getBoundingClientRect(),r=i.getBoundingClientRect();let d=a.left+a.width/2-r.width/2;d=Math.max(8,Math.min(d,window.innerWidth-r.width-8));let l=a.bottom+6;l+r.height>window.innerHeight-8&&(l=Math.max(8,a.top-r.height-6)),i.style.left=`${d}px`,i.style.top=`${l}px`,(c=i.querySelector(".sv-pop-action"))==null||c.addEventListener("click",()=>{i.remove(),document.removeEventListener("click",A),e==="profile"?de(o):e==="schedule"?re(o):I(o)}),setTimeout(()=>document.addEventListener("click",A),0)}function A(t){const o=document.getElementById("sv-cell-popup");o&&!o.contains(t.target)&&(o.remove(),document.removeEventListener("click",A))}function Ce(t,o){const e=i=>{var a;return`${i.class_name}${(a=i.master_subjects)!=null&&a.subject_code?" ("+i.master_subjects.subject_code+")":""}`},s=i=>`<button class="sv-pop-action"
    style="margin-top:10px;width:100%;padding:6px;border:1px solid #6366f1;border-radius:8px;background:#f5f3ff;color:#6366f1;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;">${i}</button>`,n=(i,a,r)=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:2px 0;">
    <span style="color:#6b7280;">${i}</span><span style="font-weight:600;color:${r};">${a}</span>
  </div>`;if(o==="profile")return`<div style="font-weight:700;margin-bottom:6px;">👤 โปรไฟล์</div>
      ${n("📱 เบอร์โทร",t.phone||"✗ ยังไม่ระบุ",t.phone?"#059669":"#dc2626")}
      ${n("📷 รูปโปรไฟล์",t.image_url?"มีแล้ว":"✗ ยังไม่ระบุ",t.image_url?"#059669":"#dc2626")}
      ${s("ดูโปรไฟล์เต็ม →")}`;if(o==="dates"){const i=t.myClasses.filter(a=>!a.hasDate);return`<div style="font-weight:700;margin-bottom:6px;">📅 วันสอน — ${t.datesOk}/${t.classCount} ห้อง</div>
      ${i.length?i.map(a=>`<div style="padding:2px 0;color:#dc2626;">✗ ${e(a)}</div>`).join(""):'<div style="color:#059669;">✓ ครบทุกห้องแล้ว</div>'}
      ${s("ดูรายห้อง →")}`}if(o==="schedule")return`<div style="font-weight:700;margin-bottom:6px;">🗓 ตารางสอน</div>
      <div>${t.scheduleCount>0?`ตั้งตารางสอนแล้ว <strong style="color:#059669;">${t.scheduleCount}</strong> คาบ/สัปดาห์`:'<span style="color:#dc2626;">✗ ยังไม่ได้ตั้งตารางสอน</span>'}</div>
      ${s("ดูตารางสอน →")}`;if(o==="att")return`<div style="font-weight:700;margin-bottom:6px;">✅ เช็คชื่อ</div>
      ${[...t.myClasses].sort((a,r)=>(r.daysSinceAtt??9999)-(a.daysSinceAtt??9999)).map(a=>{const r=a.attChecked?`${a.daysSinceAtt} วันที่แล้ว`:"ยังไม่บันทึก",d=a.attChecked?a.daysSinceAtt<=7?"#059669":a.daysSinceAtt<=14?"#d97706":"#dc2626":"#dc2626";return n(e(a),r,d)}).join("")}
      ${s("ดูรายห้อง →")}`;if(o==="score"){const i=[...t.myClasses].sort((a,r)=>(a.scorePct??-1)-(r.scorePct??-1));return`<div style="font-weight:700;margin-bottom:6px;">📝 คะแนน — รวม ${t.scorePct!==null?t.scorePct+"%":"–"}</div>
      ${i.map(a=>{const r=a.scorePct,d=r===null?"#9ca3af":r>=80?"#059669":r>=40?"#d97706":"#dc2626";return n(e(a),r!==null?r+"%":"–",d)}).join("")}
      ${s("ดูรายห้อง →")}`}return""}function Le(t){const o=X();o.innerHTML=`<div class="sv-popup">
    <button id="sv-pop-close" style="position:absolute;top:12px;right:12px;border:none;background:none;font-size:20px;cursor:pointer;color:#6b7280;">✕</button>
    <h3 style="font-size:15px;font-weight:700;margin-bottom:12px;">💬 ความคิดเห็น — ${t.full_name}</h3>
    ${se()}
  </div>`,document.body.appendChild(o),o.querySelector("#sv-pop-close").onclick=()=>o.remove(),o.addEventListener("click",e=>{e.target===o&&o.remove()}),ie(t)}function I(t){var a;const o=R;if(!o)return;const e=r=>r?"":"box-shadow:0 0 0 2px #ef4444,0 0 8px rgba(239,68,68,.4);",s=(r,d,l)=>`<span style="display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:12px;border:1.5px solid ${l?"#d1d5db":"#ef4444"};color:${l?"#374151":"#ef4444"};${l?"":"box-shadow:0 0 6px rgba(239,68,68,.25);"}">
      ${r} ${l||d+" (ยังไม่ระบุ)"}
    </span>`,n=t.myClasses.map(r=>{const d=r.master_subjects??{},l=r.day1_date;return`<div class="sv-class-card" data-cid="${r.id}" style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:14px 16px;margin-bottom:10px;cursor:pointer;transition:box-shadow .15s;">
      <div style="display:flex;justify-content:space-between;align-items:start;">
        <div style="flex:1;">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
            <span style="background:#e0f2fe;color:#0369a1;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:700;">${d.subject_code??""}</span>
            ${l?"":'<span style="background:#fee2e2;color:#dc2626;border-radius:6px;padding:2px 8px;font-size:11px;">✗ ยังไม่ระบุวันสอน</span>'}
          </div>
          <div style="font-weight:700;font-size:14px;margin-bottom:2px;">${d.subject_name??""}</div>
          <div style="font-size:12px;color:#6b7280;">🏫 ${r.class_name}</div>
        </div>
        <div style="display:flex;gap:6px;margin-left:8px;">
          <button class="sv-pp5-cls" data-cid="${r.id}"
            style="padding:4px 10px;background:#6366f1;color:#fff;border:none;border-radius:8px;font-size:11px;cursor:pointer;white-space:nowrap;">
            📋 ดูภาพรวม ปพ.5
          </button>
        </div>
      </div>
    </div>`}).join("")||`<div style="color:#9ca3af;font-size:13px;padding:16px 0;">ยังไม่มีห้องเรียน${t.isRegistered?"":" (ครูยังไม่ได้ลงทะเบียน)"}</div>`;o.innerHTML=`
    <div style="max-width:860px;margin:0 auto;padding:20px;">
      <button id="sv-back" style="border:none;background:none;color:#6b7280;font-size:13px;cursor:pointer;margin-bottom:16px;display:flex;align-items:center;gap:4px;">← กลับ Dashboard</button>

      <!-- Profile card — คลิกได้ -->
      <div id="sv-profile-area" style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:16px;margin-bottom:16px;cursor:pointer;transition:box-shadow .15s;"
        title="คลิกเพื่อดูโปรไฟล์เต็ม">
        <div style="display:flex;gap:14px;align-items:start;">
          <div style="width:56px;height:56px;border-radius:50%;overflow:hidden;flex-shrink:0;${e(t.image_url)}">
            ${t.image_url?`<img src="${t.image_url}" style="width:100%;height:100%;object-fit:cover;">`:'<div style="width:100%;height:100%;background:#e5e7eb;display:flex;align-items:center;justify-content:center;font-size:22px;">👤</div>'}
          </div>
          <div style="flex:1;">
            <div style="font-size:16px;font-weight:700;margin-bottom:6px;">${t.full_name??"—"}
              ${t.isRegistered?"":'<span style="background:#fef3c7;color:#92400e;border-radius:8px;padding:1px 8px;font-size:11px;margin-left:6px;">ยังไม่ลงทะเบียน</span>'}
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${s("📱","เบอร์โทร",t.phone)}
              ${s("🏫","กลุ่มสาระ",t.dept)}
              ${s("👤","ประเภท",t.category)}
              ${s("📧","อีเมล",t.login_email)}
            </div>
          </div>
          <span style="font-size:11px;color:#6b7280;flex-shrink:0;margin-top:4px;">ดูโปรไฟล์ →</span>
        </div>
      </div>

      <!-- Class cards -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <div style="font-weight:700;font-size:14px;color:#374151;">
          📚 รายวิชาที่รับผิดชอบ (${t.classCount} ห้อง)
        </div>
        <button id="sv-view-schedule"
          style="padding:5px 14px;background:${t.scheduleCount>0?"#f59e0b":"#e5e7eb"};color:${t.scheduleCount>0?"#fff":"#9ca3af"};border:none;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:5px;font-family:inherit;">
          🗓 ตารางสอน${t.scheduleCount>0?" ("+t.scheduleCount+" คาบ)":" (ยังไม่มี)"}
        </button>
      </div>
      <div id="sv-class-list">${n}</div>

      <!-- Comment section -->
      ${se()}
    </div>`,document.getElementById("sv-back").onclick=()=>{if(w){const r=w;w=null,r()}else _e(R,g,K)};const i=document.getElementById("sv-profile-area");i.addEventListener("mouseenter",()=>i.style.boxShadow="0 4px 12px rgba(0,0,0,.1)"),i.addEventListener("mouseleave",()=>i.style.boxShadow=""),i.onclick=()=>de(t),document.querySelectorAll(".sv-class-card").forEach(r=>{r.addEventListener("mouseenter",()=>r.style.boxShadow="0 4px 12px rgba(0,0,0,.1)"),r.addEventListener("mouseleave",()=>r.style.boxShadow=""),r.addEventListener("click",()=>{const d=t.myClasses.find(l=>l.id===parseInt(r.dataset.cid));d&&Me(t,d)})}),(a=document.getElementById("sv-view-schedule"))==null||a.addEventListener("click",async()=>{const r=document.getElementById("sv-view-schedule");r.disabled=!0,r.textContent="⏳ กำลังโหลด...";try{await re(t)}finally{r.disabled=!1,r.innerHTML=`🗓 ตารางสอน${t.scheduleCount>0?" ("+t.scheduleCount+" คาบ)":" (ยังไม่มี)"}`}}),document.querySelectorAll(".sv-pp5-cls").forEach(r=>{r.addEventListener("click",d=>{d.stopPropagation(),he(parseInt(r.dataset.cid))})}),ie(t)}function q({icon:t="✅",title:o="",body:e="",type:s="success"}){const n=document.getElementById("sv-popup-overlay");n&&n.remove();const i={success:{bg:"#f0fdf4",border:"#bbf7d0",title:"#15803d",icon:"#22c55e"},error:{bg:"#fef2f2",border:"#fecaca",title:"#b91c1c",icon:"#ef4444"},warning:{bg:"#fffbeb",border:"#fde68a",title:"#92400e",icon:"#f59e0b"}},a=i[s]??i.success,r=document.createElement("div");r.id="sv-popup-overlay",r.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);",r.innerHTML=`
    <div style="background:#fff;border-radius:20px;box-shadow:0 20px 60px rgba(0,0,0,.25);padding:32px 28px;width:min(360px,90vw);text-align:center;animation:sv-pop-in .2s cubic-bezier(.34,1.56,.64,1);">
      <style>@keyframes sv-pop-in{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}</style>
      <div style="width:56px;height:56px;border-radius:50%;background:${a.bg};border:2px solid ${a.border};display:flex;align-items:center;justify-content:center;font-size:26px;margin:0 auto 16px;">${t}</div>
      ${o?`<div style="font-size:16px;font-weight:700;color:${a.title};margin-bottom:8px;">${o}</div>`:""}
      ${e?`<div style="font-size:13px;color:#6b7280;line-height:1.6;margin-bottom:20px;">${e}</div>`:""}
      <button id="sv-popup-ok"
        style="padding:10px 32px;border:none;border-radius:12px;background:${a.icon};color:#fff;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;transition:opacity .15s;"
        onmouseover="this.style.opacity='.85'" onmouseout="this.style.opacity='1'">ตกลง</button>
    </div>`,document.body.appendChild(r);const d=()=>r.remove();return document.getElementById("sv-popup-ok").onclick=d,r.addEventListener("click",l=>{l.target===r&&d()}),r}async function Y(t){const o=document.getElementById("sv-past-comments");if(!o)return;const e={general:"ทั่วไป",profile:"โปรไฟล์",dates:"วันสอน",attendance:"เช็คชื่อ",scores:"คะแนน"};try{const s=await ye(t);o.innerHTML=s.length?s.map(n=>`
      <div style="background:#f9fafb;border-radius:8px;padding:8px 12px;margin-bottom:6px;font-size:12px;display:flex;justify-content:space-between;align-items:start;">
        <div>
          <span style="background:#e0e7ff;color:#3730a3;border-radius:6px;padding:1px 6px;font-size:10px;margin-right:6px;">${e[n.metric]??n.metric}</span>
          ${n.notify_teacher?'<span style="color:#6366f1;font-size:10px;">🔔 </span>':""}
          <strong>${(g==null?void 0:g.id)===n.supervisor_id?"ฉัน":"หัวหน้า"}</strong>: ${n.comment}
          <div style="color:#9ca3af;font-size:10px;margin-top:2px;">${new Date(n.created_at).toLocaleString("th")}</div>
        </div>
        ${n.supervisor_id===(g==null?void 0:g.id)?`<button data-cid="${n.id}" class="sv-del-c"
          style="border:none;background:none;color:#dc2626;cursor:pointer;font-size:14px;flex-shrink:0;">✕</button>`:""}
      </div>`).join(""):'<div style="color:#9ca3af;font-size:12px;">ยังไม่มีความเห็น</div>',o.querySelectorAll(".sv-del-c").forEach(n=>{n.onclick=async()=>{await me(parseInt(n.dataset.cid)),await Y(t)}})}catch{}}function se(){return`
  <div style="background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:16px;margin-top:16px;">
    <div style="font-weight:700;font-size:14px;margin-bottom:10px;">💬 ความคิดเห็น / บันทึก</div>
    <div id="sv-past-comments" style="margin-bottom:12px;max-height:200px;overflow-y:auto;"></div>
    <button id="sv-open-comment-ui"
      style="width:100%;padding:10px;border:1.5px dashed #6366f1;border-radius:10px;background:#f5f3ff;color:#6366f1;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;">
      + แสดงความคิดเห็น
    </button>
    <div id="sv-comment-ui" style="display:none;margin-top:12px;">
      <div style="font-size:12px;color:#374151;font-weight:600;margin-bottom:8px;">เลือกหัวข้อ (เลือกได้หลายข้อ):</div>
      <div id="sv-cat-rows" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
        ${["general:ทั่วไป","profile:โปรไฟล์","schedule:ตารางสอน","dates:วันสอน","attendance:เช็คชื่อ","scores:คะแนน"].map(t=>{const[o,e]=t.split(":");return`<div class="sv-cat-row" data-cat="${o}"
            style="display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:10px;border:1.5px solid #e5e7eb;cursor:pointer;transition:all .15s;">
            <div class="sv-cat-label" style="min-width:80px;font-size:13px;font-weight:600;color:#374151;padding-top:6px;">${e}</div>
            <div class="sv-cat-right" style="display:none;flex:1;flex-direction:column;gap:6px;">
              <div class="sv-phrase-chips" style="display:flex;flex-wrap:wrap;gap:5px;min-height:10px;"></div>
              <textarea class="sv-cat-textarea" data-cat="${o}" rows="2" maxlength="500"
                placeholder="พิมพ์ความคิดเห็นสำหรับ ${e}..."
                style="border:1px solid #d1d5db;border-radius:8px;padding:6px 8px;font-size:12px;font-family:inherit;resize:none;width:100%;box-sizing:border-box;"></textarea>
            </div>
          </div>`}).join("")}
      </div>
      <div style="margin-bottom:10px;">
        <label style="display:block;font-size:12px;color:#374151;font-weight:600;margin-bottom:5px;">📅 อ้างอิงกิจกรรม (ปฏิทินปฏิบัติงาน)</label>
        <select id="sv-round-select"
          style="width:100%;border:1.5px solid #e5e7eb;border-radius:10px;padding:7px 10px;font-size:12px;font-family:inherit;color:#374151;background:#f9fafb;">
          <option value="">— ไม่อ้างอิงกิจกรรม —</option>
        </select>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:4px;">
        <label style="display:flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
          <input id="sv-notify-chk" type="checkbox" checked/>
          🔔 แจ้งเตือนครู
        </label>
        <button id="sv-save-comment"
          style="padding:7px 18px;background:#059669;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;">
          บันทึกทั้งหมด
        </button>
      </div>
    </div>
  </div>`}function ie(t){document.getElementById("sv-open-comment-ui").onclick=async()=>{document.getElementById("sv-comment-ui").style.display="",document.getElementById("sv-open-comment-ui").style.display="none";const e=document.getElementById("sv-round-select");if(e&&e.options.length<=1)try{const s=await W(),n=(s==null?void 0:s.academic_year)??new Date().getFullYear()+543,i=(s==null?void 0:s.semester)??1,a=await ge(n,i),r={inspection:"🔍",deadline:"⏰",meeting:"📅",other:"📌"};a.forEach(d=>{const l=document.createElement("option");l.value=d.id;const c=d.event_type==="inspection"&&d.round_number?` ครั้งที่ ${d.round_number}`:"",x=new Date(d.event_date+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"short"});l.textContent=`${r[d.event_type]??"📌"}${c} ${d.label} (${x})`,e.appendChild(l)})}catch{}};const o="box-shadow:0 0 0 2px #059669,0 0 8px rgba(5,150,105,.3);border-color:#059669;background:#f0fdf4;";document.querySelectorAll(".sv-cat-row").forEach(e=>{e.onclick=async s=>{if(s.target.tagName==="TEXTAREA"||s.target.closest(".sv-phrase-chips"))return;const n=e.querySelector(".sv-cat-right"),i=e.querySelector("textarea");if(e.dataset.selected==="1")e.dataset.selected="0",e.style.cssText="display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:10px;border:1.5px solid #e5e7eb;cursor:pointer;transition:all .15s;",n.style.display="none";else{e.dataset.selected="1",e.style.cssText=`display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:10px;cursor:pointer;transition:all .15s;${o}`,n.style.display="flex",i.focus();const r=e.dataset.cat,d=e.querySelector(".sv-phrase-chips");if(!d.children.length){const l=await $e(r);d.innerHTML=l.map(c=>`<span class="sv-phrase-chip"
              style="padding:3px 10px;border-radius:20px;border:1px solid #d1d5db;background:#f9fafb;font-size:11px;cursor:pointer;color:#374151;transition:all .1s;"
              onmouseover="this.style.background='#e0f2fe';this.style.borderColor='#0ea5e9'"
              onmouseout="this.style.background='#f9fafb';this.style.borderColor='#d1d5db'">
              ${c}
            </span>`).join(""),d.querySelectorAll(".sv-phrase-chip").forEach((c,x)=>{c.addEventListener("click",$=>{$.stopPropagation();const y=i.value.trim();i.value=y?y+" "+l[x]:l[x],i.focus(),c.style.background="#d1fae5",c.style.borderColor="#059669",setTimeout(()=>{c.style.background="#f9fafb",c.style.borderColor="#d1d5db"},400)})})}}}}),document.getElementById("sv-save-comment").onclick=async()=>{var r;const e=document.getElementById("sv-notify-chk").checked,s=parseInt((r=document.getElementById("sv-round-select"))==null?void 0:r.value)||null,i=[...document.querySelectorAll('.sv-cat-row[data-selected="1"]')].map(d=>({cat:d.dataset.cat,txt:d.querySelector("textarea").value.trim()})).filter(d=>d.txt);if(!i.length){q({icon:"⚠️",title:"กรุณากรอกความคิดเห็น",body:"เลือกหัวข้อและพิมพ์ความคิดเห็นอย่างน้อย 1 หัวข้อก่อนบันทึก",type:"warning"});return}const a=document.getElementById("sv-save-comment");a.disabled=!0,a.textContent="⏳ กำลังบันทึก...";try{for(const{cat:d,txt:l}of i)await be(g.id,t.id,d,l,e,s);document.getElementById("sv-comment-ui").style.display="none",document.getElementById("sv-open-comment-ui").style.display="",document.querySelectorAll(".sv-cat-row").forEach(d=>{d.dataset.selected="0",d.style.cssText="display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border-radius:10px;border:1.5px solid #e5e7eb;cursor:pointer;transition:all .15s;",d.querySelector("textarea").style.display="none",d.querySelector("textarea").value=""}),await Y(t.id),q({icon:"✅",title:"บันทึกสำเร็จ",body:`บันทึกความคิดเห็น ${i.length} หัวข้อเรียบร้อยแล้ว${e?" · แจ้งเตือนครูแล้ว 🔔":""}`,type:"success"})}catch(d){q({icon:"❌",title:"บันทึกไม่สำเร็จ",body:d.message??"เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง",type:"error"})}finally{a.disabled=!1,a.textContent="บันทึกทั้งหมด"}},Y(t.id)}async function re(t){var r,d,l;(r=document.getElementById("sv-sched-overlay"))==null||r.remove();const o=document.createElement("div");o.id="sv-sched-overlay",o.style.cssText="position:fixed;inset:0;z-index:9500;background:#f9fafb;display:flex;flex-direction:column;overflow:hidden;",o.innerHTML=`
    <div style="background:#fff;border-bottom:1px solid #e5e7eb;padding:0 20px;height:56px;display:flex;align-items:center;gap:12px;flex-shrink:0;box-shadow:0 1px 3px rgba(0,0,0,.08);">
      <button id="sv-sched-back" style="border:none;background:none;color:#6b7280;font-size:13px;cursor:pointer;display:flex;align-items:center;gap:5px;padding:6px 0;font-family:inherit;font-weight:600;">← กลับ</button>
      <div style="width:1px;height:20px;background:#e5e7eb;flex-shrink:0;"></div>
      <div>
        <div style="font-size:13px;font-weight:700;color:#111827;">🗓 ตารางสอน — ${t.full_name}</div>
        <div style="font-size:11px;color:#6b7280;margin-top:1px;">
          ${t.scheduleCount>0?`สอน <strong style="color:#059669;">${t.scheduleCount}</strong> คาบ/สัปดาห์`:"ยังไม่ได้ตั้งตารางสอน"}
        </div>
      </div>
    </div>
    <div id="sv-sched-scroll" style="flex:1;overflow-y:auto;">
      <div id="sv-sched-content"></div>
    </div>`,document.body.appendChild(o),o.querySelector("#sv-sched-back").addEventListener("click",()=>o.remove());const e=document.getElementById("sv-sched-content"),{renderScheduleGrid:s}=await U(async()=>{const{renderScheduleGrid:c}=await import("./teacher-views-BetX4UHd.js");return{renderScheduleGrid:c}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25])),{setMainContentRef:n,getMainContentRef:i}=await U(async()=>{const{setMainContentRef:c,getMainContentRef:x}=await import("./teacher-views-utils-R7r9WiJ2.js");return{setMainContentRef:c,getMainContentRef:x}},__vite__mapDeps([9,1])),a=i();n(e);try{const c=await W().catch(()=>({})),x=parseInt(c.academicYear??2568),$=parseInt(c.semester??1);await s({id:t.id,full_name:t.full_name},x,$,c),(d=e.querySelector("#btn-clear-schedule"))==null||d.remove(),(l=e.querySelector("#btn-upload-schedule"))==null||l.remove(),e.style.pointerEvents="none"}finally{n(a)}}function Ie(t){const o=t.dept;if(!o)return null;const e=D.filter(n=>n.dept_code===o);return e.length?e.length===1?e[0].dept_name:(e.find(n=>n.category===t.category)??e[0]).dept_name:o}function de(t){const o=X(),e=n=>n?"":"box-shadow:0 0 0 2px #ef4444,0 0 8px rgba(239,68,68,.4);border-radius:8px;",s=Ie(t);o.innerHTML=`<div class="sv-popup" style="width:min(480px,96vw);">
    <button id="sv-pop-close" style="position:absolute;top:12px;right:12px;border:none;background:none;font-size:20px;cursor:pointer;color:#6b7280;">✕</button>
    <h3 style="font-size:16px;font-weight:700;margin-bottom:16px;">👤 โปรไฟล์ครู</h3>
    <div style="display:flex;gap:14px;align-items:center;margin-bottom:20px;">
      <div style="width:72px;height:72px;border-radius:50%;overflow:hidden;flex-shrink:0;${e(t.image_url)}">
        ${t.image_url?`<img src="${t.image_url}" style="width:100%;height:100%;object-fit:cover;">`:'<div style="width:100%;height:100%;background:#e5e7eb;display:flex;align-items:center;justify-content:center;font-size:28px;">📷</div>'}
      </div>
      <div>
        <div style="font-size:18px;font-weight:700;">${t.full_name??"—"}</div>
        <div style="font-size:12px;color:#6b7280;">${t.isRegistered?t.login_email??"":"⚠ ยังไม่ลงทะเบียน"}</div>
      </div>
    </div>
    <div style="display:grid;gap:10px;">
      ${[["📱 เบอร์โทรศัพท์",t.phone],["🏫 กลุ่มสาระ",s],["👤 ประเภท",t.category],["📚 กลุ่มวิชา",t.subject_group],["📧 อีเมลเข้าสู่ระบบ",t.login_email]].map(([n,i])=>`
        <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border-radius:8px;${e(i)}background:${i?"#f9fafb":"#fff5f5"};">
          <span style="font-size:13px;color:#374151;">${n}</span>
          <span style="font-size:13px;font-weight:600;color:${i?"#059669":"#dc2626"};">${i||"✗ ยังไม่ระบุ"}</span>
        </div>`).join("")}
    </div>
  </div>`,document.body.appendChild(o),o.querySelector("#sv-pop-close").onclick=()=>o.remove(),o.addEventListener("click",n=>{n.target===o&&o.remove()})}function Me(t,o){var s;(s=document.getElementById("sv-fab-back"))==null||s.remove();const e=document.createElement("button");e.id="sv-fab-back",e.style.cssText=`position:fixed;top:12px;left:12px;z-index:9100;
    background:#1d4ed8;color:#fff;border:none;border-radius:24px;
    padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;
    box-shadow:0 4px 12px rgba(0,0,0,.25);font-family:inherit;`,e.textContent="← กลับ",e.onclick=()=>{e.remove(),I(t)},document.body.appendChild(e),window._svBackToDetail=()=>{var n;(n=document.getElementById("sv-fab-back"))==null||n.remove(),I(t),window._svBackToDetail=null},window._supervisorClassView=!0,window.dispatchEvent(new CustomEvent("teacher-nav",{detail:{view:"class-detail-sv",classId:o.id}}))}function X(){const t=document.createElement("div");return t.className="sv-overlay",t}function Te(t,o="ตกลง",e="ยกเลิก"){return new Promise(s=>{const n=document.createElement("div");n.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:99999;display:flex;align-items:center;justify-content:center;",n.innerHTML=`<div style="background:#fff;border-radius:16px;padding:24px 28px;width:min(360px,90vw);text-align:center;box-shadow:0 8px 32px rgba(0,0,0,.2);">
      <div style="font-size:14px;font-weight:600;color:#111827;line-height:1.6;margin-bottom:20px;">${t}</div>
      <div style="display:flex;gap:10px;justify-content:center;">
        <button id="sv-cfm-cancel"
          style="flex:1;max-width:120px;padding:9px 0;border:1.5px solid #d1d5db;border-radius:10px;background:#fff;color:#374151;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;">
          ${e}
        </button>
        <button id="sv-cfm-ok"
          style="flex:1;max-width:120px;padding:9px 0;border:none;border-radius:10px;background:#1d4ed8;color:#fff;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;">
          ${o}
        </button>
      </div>
    </div>`,document.body.appendChild(n),n.querySelector("#sv-cfm-ok").onclick=()=>{n.remove(),s(!0)},n.querySelector("#sv-cfm-cancel").onclick=()=>{n.remove(),s(!1)},n.addEventListener("click",i=>{i.target===n&&(n.remove(),s(!1))})})}export{_e as renderSupervisorDashboard,Ge as renderSupervisorTeacherDetail};
