const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/teacher-views-smart-classroom-GeugxM8L.js","assets/ui-CUsAEER3.js","assets/api-C0Nj2Cmh.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/donation-utils-DtZioNqn.js","assets/quiz-api-D0bxCbKl.js","assets/score-qr-scanner-JY1-Vtzl.js","assets/student-face-scan-BIXnhHta.js","assets/scan-methods-BjQdjal_.js","assets/prayer-face-DTsFdvqA.js","assets/teacher-views-attendance-DtGmIE9E.js","assets/browser-JP79f-a9.js","assets/leave-time-CrS9gT63.js","assets/teacher-views-utils-R7r9WiJ2.js","assets/teacher-views-grades-CLPgylsf.js","assets/score-display-EKXBehKd.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/vocational-moral-ByXVxJ99.js","assets/teacher-views-quiz-monitor-CQ0mGzDA.js","assets/teacher-views-quiz-analytics-DgpVPtaa.js","assets/quiz-start-roster-BIf_i3Rm.js","assets/quiz-start-roster-C69CUV0e.css","assets/teacher-views-dashboard-DcALSkxk.js","assets/storage-CuUjCgvI.js","assets/lesson-plan-ai-workspace-GJ3aujMB.js","assets/council-api-UIRkBBoj.js","assets/print-overlay-BVfxEd6n.js","assets/lesson-plan-archive-CGoR5s44.js","assets/sync-BkfW4KQM.js","assets/pp5-doc-eDJURT1P.js","assets/ai-prompt-gate-D6R7FVed.js","assets/confetti-loader-BAN5Lv-C.js","assets/chat-classroom-D8ETFdJK.js","assets/student-api-_xXgDgs2.js","assets/assignment-annotations-api-Y9qfMpYa.js","assets/teacher-views-flashcards-JH7aPRwV.js","assets/teacher-views-attendance-delegate-C4Gd9e75.js"])))=>i.map(i=>d[i]);
import{a as T,g as ke,_ as Pe,h as Ot}from"./ui-CUsAEER3.js";import{b as Ve,b4 as Yt,bX as dt,bY as It,bZ as ln,b_ as dn,c as Ht,b$ as cn,c0 as ps,X as un,c1 as pn,c2 as mn,bE as xn,c3 as gn,p as gt,c4 as bn,t as Mt,c5 as fn,bU as ct,c6 as Kt,c7 as Tt,al as Rs,q as ss,r as Dt,I as yn,c8 as vn,ak as Ps,bM as hn,c9 as ns,ca as Os,cb as wn,H as Hs,cc as _n,cd as $n,ce as kn,ay as Sn,cf as En,cg as Ln,bx as Cn,ch as qn,ci as jn,cj as In,ck as Mn,cl as Tn,cm as An,cn as Bn,av as Ds,aw as Fs,co as Nn,cp as zs,aN as Rn,cq as Gs,cr as Pn,aJ as kt,cs as On,ct as Hn,cu as Dn,v as Fn,cv as zn,cw as Gn,cx as Vn,cy as ms,cz as Qn,cA as Un,cB as Wn,cC as Jn,cD as Yn,cE as xs,cF as Gt,cG as Kn,cH as gs,cI as Xn,cJ as Zn,cK as eo}from"./api-C0Nj2Cmh.js";import{b as qt}from"./browser-JP79f-a9.js";import{getCopyTemplateForClass as Xt,copySheetTemplate as to}from"./sync-BkfW4KQM.js";import{s as _t}from"./supabase-BV-W2lsh.js";import{g as so,S as no,T as oo,U as ao,V as ro}from"./regrade-menu-window-DuuFB9GJ.js";import{b as Vs}from"./pp5-doc-eDJURT1P.js";import{o as lo}from"./print-overlay-BVfxEd6n.js";import{uploadQrIssuerSignature as bs}from"./storage-CuUjCgvI.js";import{i as Qs,n as At}from"./skill-groups-BY1NTbf4.js";import{a as io,e as co}from"./score-display-EKXBehKd.js";import{c as uo}from"./ai-prompt-gate-D6R7FVed.js";import{a as os,r as po,b as mo}from"./teacher-views-grades-CLPgylsf.js";import{renderAttendanceGrid as as,renderAttendance as xo,renderLifeSkillScore as go,renderPrayerScore as bo,renderReadingScore as fo}from"./teacher-views-attendance-DtGmIE9E.js";import{l as yo,f as vo}from"./confetti-loader-BAN5Lv-C.js";import{setActiveNav as tt,setTitle as st,setContent as Fe,_htmlEsc as x,getMainContentRef as ho,setMainContentRef as fs,_currentWeek as wo,_nextPeriodMins as vt,renderSubjectVisual as ys,_transparentEdgeDarkLogo as _o,INPUT_CLS as Ze,_generateSessions as $o,_resolveGeminiKey as Us,SELECT_CLS as Bt,_dateInputValue as vs,_parseDateOnly as ko}from"./teacher-views-utils-R7r9WiJ2.js";const Vt="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-400",St="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm";function So(e){document.getElementById("main-content").innerHTML=e}function Eo(e){document.getElementById("page-title").textContent=e}function Lo(e){document.querySelectorAll("[data-nav]").forEach(t=>{const o=t.dataset.nav===e;t.classList.toggle("bg-emerald-800",o),t.classList.toggle("text-white",o),t.classList.toggle("text-emerald-200",!o)})}const Qt=["ระหว่างเรียน","กลางภาค","ปลายภาค","คะแนนพิเศษ"],Co={ระหว่างเรียน:"bg-blue-50 text-blue-700",กลางภาค:"bg-amber-50 text-amber-700",ปลายภาค:"bg-red-50 text-red-700",คะแนนพิเศษ:"bg-purple-50 text-purple-700"},qo=["คะแนนมาเรียน","คะแนนละหมาด"];function Ut(e,t){var d;(d=document.getElementById("sc-confirm-popup"))==null||d.remove();const o=document.createElement("div");o.id="sc-confirm-popup",o.className="fixed inset-0 z-[200] flex items-center justify-center p-6",o.style.background="rgba(0,0,0,0.45)",o.innerHTML=`
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
      <div class="text-3xl mb-3">🗑️</div>
      <h4 class="font-bold text-gray-800 mb-2">ยืนยันการลบ</h4>
      <p class="text-sm text-gray-500 leading-relaxed mb-5">${e}</p>
      <div class="flex gap-3">
        <button id="sc-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50">ยกเลิก</button>
        <button id="sc-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold">ลบเลย</button>
      </div>
    </div>`,document.body.appendChild(o),o.querySelector("#sc-conf-no").addEventListener("click",()=>o.remove()),o.querySelector("#sc-conf-yes").addEventListener("click",()=>{o.remove(),t()})}async function jo(e,t,o){var d;if(!(!(e!=null&&e.id)||!(o!=null&&o.course_id)))try{const S=(await Ht(e.id).catch(()=>[])).filter(u=>u.id!==t&&u.course_id===o.course_id);if(!S.length)return;const O=(await Promise.all(S.map(async u=>{const N=await dt(u.id).catch(()=>[]);return N.length?{...u,cols:N}:null}))).filter(Boolean);if(!O.length)return;(d=document.getElementById("sc-same-subj-popup"))==null||d.remove();const f=document.createElement("div");f.id="sc-same-subj-popup",f.className="fixed inset-0 z-[190] flex items-center justify-center p-6",f.style.background="rgba(0,0,0,0.45)",f.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
        <div class="bg-gradient-to-br from-indigo-500 to-purple-500 px-6 py-5 text-center">
          <div class="text-3xl mb-2">📋</div>
          <h3 class="text-white font-bold text-base">พบวิชาเดียวกันในอีกห้อง</h3>
          <p class="text-indigo-100 text-xs mt-1">ต้องการคัดลอกคอลัมน์คะแนนจากห้องที่มีอยู่แล้วไหม?</p>
        </div>
        <div class="p-5 space-y-2 max-h-60 overflow-y-auto">
          ${O.map(u=>`
          <div class="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50">
            <div class="min-w-0">
              <p class="text-sm font-semibold text-gray-800 truncate">${u.class_name}</p>
              <p class="text-xs text-gray-400">${u.cols.length} คอลัมน์</p>
            </div>
            <button class="copy-cols-btn flex-shrink-0 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold" data-src="${u.id}">คัดลอก</button>
          </div>`).join("")}
        </div>
        <div class="px-5 pb-5">
          <button id="sc-ssp-close" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50">ปิด</button>
        </div>
      </div>`,document.body.appendChild(f),f.querySelector("#sc-ssp-close").addEventListener("click",()=>f.remove()),f.querySelectorAll(".copy-cols-btn").forEach(u=>{u.addEventListener("click",async()=>{var V;const N=parseInt(u.dataset.src),R=O.find(C=>C.id===N);u.disabled=!0,u.textContent="⏳";try{const C=await dt(t).catch(()=>[]),p=new Set(C.map(G=>G.assignment_name));let j=0;for(const G of R.cols)p.has(G.assignment_name)||(await It({class_id:t,assignment_name:G.assignment_name,assignment_type:G.assignment_type,sheet_column:G.sheet_column??"",max_score:G.max_score,column_type:G.column_type??"regular",formula:G.formula??null,formula_refs:G.formula_refs??[]}),j++);T(`คัดลอก ${j} คอลัมน์จาก ${R.class_name} ✅`,"success"),f.remove(),(V=window._scReload)==null||V.call(window)}catch(C){T("คัดลอกไม่สำเร็จ: "+ke(C),"error"),u.disabled=!1,u.textContent="คัดลอก"}})})}catch{}}async function Io(e,t,o,d=null){var V,C,p;Lo("my-classes"),Eo(`คอลัมน์คะแนน — ${o}`);const _=Qs((d==null?void 0:d.skill_group)??((V=d==null?void 0:d.master_subjects)==null?void 0:V.skill_group)),S=["AGM","AGMVOC"].includes((C=d==null?void 0:d.master_subjects)==null?void 0:C.subject_group),O=!!(d!=null&&d.google_sheet_id);let f=new Set,u=new Set,N=!1;const R=async()=>{var h,E,Z,Q,n,U,H;const j=await dt(t),G=await Ve().catch(()=>({})),X=parseInt(G.academicYear??2568),ae=parseInt(G.semester??1),te=_?(await Yt(X,ae,"สามัญ").catch(()=>[])).slice(0,3).map(i=>i.name):S?qo:[];f=new Set;for(const i of te){const g=j.filter(M=>M.assignment_name===i);g.length>0&&f.add(g[0].id)}window._scoreColCache=Object.fromEntries(j.map(i=>[i.id,i])),u=new Set;const ce=j.filter(i=>(i.column_type??"regular")==="regular"),I=j.filter(i=>i.column_type==="bonus"),y=j.filter(i=>i.column_type==="derived"),m=j.filter(i=>i.column_type==="override"),P=io(I),L=ce.reduce((i,g)=>i+(Number(g.max_score)||0),0),q=y.reduce((i,g)=>i+(Number(g.max_score)||0),0),c=L+q,a=(i,g="",M=[])=>{var ye;const b=f.has(i.id),$=i.column_type??"regular",ie=M.findIndex(F=>F.id===i.id),oe=!b&&ie>0&&!f.has((ye=M[ie-1])==null?void 0:ye.id),re=!b&&ie>=0&&ie<M.length-1;return`
      <tr class="${b?"bg-emerald-50/35":"hover:bg-gray-50"}">
        <td class="px-3 py-2.5 text-center">
          ${b?'<span class="text-emerald-500 text-xs">🔒</span>':`<input type="checkbox" class="sc-row-cb w-4 h-4 rounded accent-red-500" data-id="${i.id}" />`}
        </td>
        <td class="px-3 py-2.5 text-center whitespace-nowrap">
          <button onclick="window._moveScoreCol(${i.id},'up')" ${oe?"":"disabled"}
            class="px-1.5 py-0.5 rounded text-xs ${oe?"text-gray-500 hover:bg-gray-100":"text-gray-200 cursor-default"}">▲</button>
          <button onclick="window._moveScoreCol(${i.id},'down')" ${re?"":"disabled"}
            class="px-1.5 py-0.5 rounded text-xs ${re?"text-gray-500 hover:bg-gray-100":"text-gray-200 cursor-default"}">▼</button>
        </td>
        <td class="px-4 py-2.5 font-medium text-gray-800">
          ${i.assignment_name}
          ${$==="derived"&&i.formula?`<span class="ml-1 text-[10px] text-indigo-400 font-mono">= ${i.formula}</span>`:""}
          ${g}
        </td>
        ${O?`<td class="px-4 py-2.5 text-center font-mono text-indigo-600 text-xs">${i.sheet_column??""}</td>`:""}
        <td class="px-4 py-2.5 text-center text-gray-600">${i.max_score??"—"}</td>
        <td class="px-4 py-2.5 text-right whitespace-nowrap">
          ${b?'<span class="text-xs text-emerald-700 font-medium">ระบบล็อก</span>':`${$==="regular"?`
               <button onclick="window._toggleAutoSync(${i.id})"
                 title="${i.auto_attendance_sync?"ปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติ":"เปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติ — sync ทุกครั้งที่เปิดหน้าบันทึกคะแนน ข้ามคนที่เคยแก้คะแนนด้วยมือ"}"
                 class="text-xs font-medium mr-2 px-2 py-1 rounded-lg ${i.auto_attendance_sync?"bg-emerald-50 text-emerald-700":"text-gray-400 hover:bg-gray-100"}">
                 ${i.auto_attendance_sync?"🔄 ดึงจากเช็คชื่ออัตโนมัติ":"🔄 ดึงจากเช็คชื่อ"}
               </button>`:""}
               <button onclick="window._editScoreCol(${i.id})" class="text-xs text-indigo-600 hover:text-indigo-800 font-medium mr-2">แก้ไข</button>
               <button onclick="window._deleteScoreCol(${i.id})" class="text-xs text-red-400 hover:text-red-600 font-medium">ลบ</button>`}
        </td>
      </tr>`},v=(i,g=null)=>i.length?`<table class="w-full text-sm">
        <thead class="bg-gray-50 text-xs text-gray-400 uppercase">
          <tr>
            <th class="px-3 py-2 text-center w-8">เลือก</th>
            <th class="px-3 py-2 text-center w-14">เรียง</th>
            <th class="px-4 py-2 text-left">ชื่อ</th>
            ${O?'<th class="px-4 py-2 text-center">Sheet Col</th>':""}
            <th class="px-4 py-2 text-center">คะแนนเต็ม</th>
            <th class="px-4 py-2 text-right">จัดการ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          ${i.map(M=>a(M,(g==null?void 0:g(M))??"",i)).join("")}
        </tbody>
      </table>`:'<p class="text-center py-6 text-gray-300 text-sm">ยังไม่มีคอลัมน์</p>',D=Qt.map(i=>({type:i,items:ce.filter(g=>g.assignment_type===i)}));document.getElementById("sc-content").innerHTML=`
      <!-- Summary -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-4">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-400">รวมคะแนน (นับใน 100)</p>
            <p class="text-2xl font-bold ${c>100?"text-red-600":"text-indigo-700"}">${c} คะแนน
              ${c>100?'<span class="text-sm font-normal text-red-500 ml-1">⚠️ เกิน 100</span>':""}
            </p>
          </div>
          <div class="text-xs text-gray-400 text-right">
            <p>คอลัมน์หลัก: ${ce.length} | อ้างอิง: ${y.length} | พิเศษ: ${I.length} | ปรับคะแนน: ${m.length}</p>
            <p class="mt-1">กลางภาค: ${ce.filter(i=>i.assignment_type==="กลางภาค").reduce((i,g)=>i+(Number(g.max_score)||0),0)} |
               ปลายภาค: ${ce.filter(i=>i.assignment_type==="ปลายภาค").reduce((i,g)=>i+(Number(g.max_score)||0),0)}</p>
          </div>
        </div>
      </div>

      <!-- Bulk delete bar -->
      <div id="sc-bulk-bar" class="hidden mb-3 flex items-center justify-between gap-3 bg-red-50 border border-red-100 rounded-2xl px-4 py-3">
        <p id="sc-bulk-count" class="text-sm font-semibold text-red-700">เลือก 0 รายการ</p>
        <button id="sc-bulk-delete" class="px-4 py-1.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs font-bold">🗑️ ลบที่เลือก</button>
      </div>

      <!-- Regular columns (grouped by type) -->
      ${D.map(i=>`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-4">
        <div class="flex items-center justify-between px-5 py-3 border-b border-gray-50">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-xs font-medium ${Co[i.type]??""}">${i.type}</span>
            <span class="text-xs text-gray-400">รวม ${i.items.reduce((g,M)=>g+(Number(M.max_score)||0),0)} คะแนน</span>
          </div>
          <button onclick="window._addScoreCol('${i.type}')" class="text-xs text-indigo-600 hover:text-indigo-800 font-medium">＋ เพิ่ม</button>
        </div>
        ${v(i.items)}
      </div>`).join("")}

      <!-- Derived columns -->
      <div class="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden mb-4">
        <div class="flex items-center justify-between px-5 py-3 border-b border-indigo-50 bg-indigo-50/50">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">🧮 คอลัมน์อ้างอิงสูตร</span>
            <span class="text-xs text-gray-400">นับใน 100 · คำนวณจากคอลัมน์พิเศษ</span>
          </div>
          <button onclick="window._addDerivedCol()" class="text-xs text-indigo-600 hover:text-indigo-800 font-medium">＋ เพิ่ม</button>
        </div>
        ${v(y)}
      </div>

      <!-- Override columns (ปรับคะแนน — เชื่อมกับคอลัมน์หลักไหนก็ได้ ไม่ได้จำกัดแค่กลางภาค) -->
      <div class="bg-white rounded-2xl border border-teal-100 shadow-sm overflow-hidden mb-4">
        <div class="flex items-center justify-between px-5 py-3 border-b border-teal-50 bg-teal-50/50">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-700">🔄 คอลัมน์ปรับคะแนน</span>
            <span class="text-xs text-gray-400">ไม่นับใน 100 · นักเรียนไม่เห็น · ไม่ลงเอกสาร ปพ.5</span>
          </div>
          <button onclick="window._addOverrideCol()" class="text-xs text-teal-600 hover:text-teal-800 font-medium">＋ เพิ่ม</button>
        </div>
        ${v(m,i=>{var g,M;return(i.link_column_id?` <span class="ml-1 text-[10px] text-teal-500">🔗 → ${((M=(g=window._scoreColCache)==null?void 0:g[i.link_column_id])==null?void 0:M.assignment_name)??"—"}</span>`:' <span class="ml-1 text-[10px] text-red-400">⚠️ ยังไม่ได้เชื่อมคอลัมน์</span>')+(i.override_mode==="add"?' <span class="ml-1 text-[10px] text-amber-500">➕ บวกเพิ่ม</span>':"")})}
      </div>

      <!-- Bonus columns (toggle) -->
      <div class="mb-4">
        <button id="sc-toggle-bonus"
          class="w-full flex items-center justify-between px-5 py-3 bg-white rounded-2xl border border-amber-100 shadow-sm hover:bg-amber-50/30 transition">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">⭐ คอลัมน์พิเศษ (Bonus)</span>
            <span class="text-xs text-gray-400">ไม่นับใน 100 · นักเรียนเห็นได้</span>
            ${I.length?`<span class="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold">${I.length}</span>`:""}
          </div>
          <span class="text-gray-400 text-sm">${N?"▲ ซ่อน":"▼ แสดง"}</span>
        </button>
        <div id="sc-bonus-section" class="${N?"":"hidden"} mt-2 bg-white rounded-2xl border border-amber-100 shadow-sm overflow-hidden">
          <div class="flex items-center justify-between px-5 py-3 border-b border-amber-50 bg-amber-50/30">
            <div class="text-xs text-gray-500">
              ${P.length?P.map(i=>`<span class="font-mono font-bold text-amber-700">${i.var}</span> = ${i.assignment_name}`).join(" &nbsp;|&nbsp; "):"ยังไม่มีคอลัมน์พิเศษ"}
            </div>
            <button onclick="window._addBonusCol()" class="text-xs text-amber-600 hover:text-amber-800 font-medium flex-shrink-0">＋ เพิ่ม</button>
          </div>
          ${v(I)}
        </div>
      </div>

      <!-- Form เพิ่ม/แก้ไข (regular) -->
      <div id="sc-form-wrap" class="hidden bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-4">
        <h4 id="sc-form-title" class="font-semibold text-gray-700 mb-4">เพิ่มคอลัมน์คะแนน</h4>
        <form id="sc-form" class="grid grid-cols-2 gap-3">
          <input type="hidden" id="sc-edit-id" />
          <input type="hidden" id="sc-edit-ctype" value="regular" />
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">ชื่อรายการ <span class="text-red-400">*</span></label>
            <input id="sc-name" type="text" placeholder="เช่น คะแนนเก็บ 1" class="${St}" />
          </div>
          <div id="sc-type-wrap">
            <label class="block text-xs font-medium text-gray-600 mb-1">หมวด <span class="text-red-400">*</span></label>
            <select id="sc-type" class="${Vt}">
              ${Qt.map(i=>`<option value="${i}">${i}</option>`).join("")}
            </select>
          </div>
          ${O?`
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">คอลัมน์ Sheet</label>
            <input id="sc-col" type="text" placeholder="EK" class="${St} font-mono uppercase" maxlength="4" />
          </div>`:'<input id="sc-col" type="hidden" value="" />'}
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1" id="sc-max-label">คะแนนเต็ม</label>
            <input id="sc-max" type="number" min="0" placeholder="20" class="${St}" />
          </div>
          <!-- Link column section (shown only for override) -->
          <div id="sc-link-wrap" class="col-span-2 hidden">
            <label class="block text-xs font-medium text-gray-600 mb-1">เชื่อมกับคอลัมน์หลัก <span class="text-red-400">*</span></label>
            <select id="sc-link-col" class="${Vt}">
              <option value="">— เลือกคอลัมน์ —</option>
            </select>
            <label class="block text-xs font-medium text-gray-600 mb-1 mt-3">วิธีปรับคะแนน</label>
            <select id="sc-override-mode" class="${Vt}">
              <option value="max">ใช้คะแนนที่มากกว่า (เขียนทับเฉพาะตอนคะแนนใหม่สูงกว่า)</option>
              <option value="add">บวกเพิ่มจากคะแนนตั้งต้น (คะแนนใหม่ = คะแนนตั้งต้น + คอลัมน์นี้เสมอ)</option>
            </select>
            <p id="sc-override-mode-hint" class="text-[11px] text-gray-400 mt-1">ถ้าคะแนนในคอลัมน์นี้สูงกว่าคอลัมน์ที่เลือก ระบบจะเขียนทับคะแนนจริงในคอลัมน์หลักให้อัตโนมัติทันที</p>
          </div>
          <!-- Formula section (shown only for derived) -->
          <div id="sc-formula-section" class="col-span-2 hidden">
            <div class="bg-indigo-50 rounded-xl p-3 mb-3 text-xs text-indigo-700">
              <p class="font-semibold mb-1">ตัวแปรที่ใช้ได้ (จากคอลัมน์พิเศษ):</p>
              <p id="sc-vars-hint" class="font-mono">—</p>
              <p class="mt-1 text-indigo-500">ฟังก์ชัน: MIN, MAX, AVG, SUM, ROUND, FLOOR, CEIL, ABS, SQRT, POW, IF, CLAMP</p>
              <p class="text-indigo-500">เปรียบเทียบ: &gt; &lt; &gt;= &lt;= == !=</p>
            </div>
            <label class="block text-xs font-medium text-gray-600 mb-1">สูตรคำนวณ <span class="text-red-400">*</span></label>
            <div class="flex gap-2">
              <input id="sc-formula" type="text" placeholder="เช่น MIN(A*2,10)+B หรือ IF(A>5,A,0)" class="${St} font-mono flex-1" />
              <button type="button" id="sc-test-formula" class="px-3 py-2 rounded-xl bg-indigo-100 text-indigo-700 text-xs font-medium hover:bg-indigo-200 whitespace-nowrap">ทดสอบ</button>
            </div>
            <p id="sc-formula-result" class="text-xs mt-1 hidden"></p>
          </div>
          <div class="col-span-2 flex gap-3 pt-1">
            <button type="button" id="sc-form-cancel" class="flex-1 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
            <button id="sc-save" type="submit" class="btn-primary flex-1 py-2 rounded-xl text-white text-sm font-semibold">บันทึก</button>
          </div>
        </form>
      </div>`;const W=document.getElementById("sc-bulk-bar"),Y=document.getElementById("sc-bulk-count"),s=()=>{const i=u.size;W.classList.toggle("hidden",i===0),Y.textContent=`เลือก ${i} รายการ`};document.querySelectorAll(".sc-row-cb").forEach(i=>{i.addEventListener("change",()=>{const g=parseInt(i.dataset.id);i.checked?u.add(g):u.delete(g),s()})}),(h=document.getElementById("sc-bulk-delete"))==null||h.addEventListener("click",()=>{const i=[...u].map(g=>{var M,b;return((b=(M=window._scoreColCache)==null?void 0:M[g])==null?void 0:b.assignment_name)??`ID ${g}`}).join(", ");Ut(`ลบ ${u.size} คอลัมน์:<br/><span class="font-semibold">${i}</span>`,async()=>{try{await Promise.all([...u].map(g=>ps(g))),T(`ลบ ${u.size} คอลัมน์แล้ว ✅`,"success"),u=new Set,await R()}catch(g){T("ลบไม่สำเร็จ: "+ke(g),"error")}})}),(E=document.getElementById("sc-toggle-bonus"))==null||E.addEventListener("click",()=>{N=!N,document.getElementById("sc-bonus-section").classList.toggle("hidden",!N),document.getElementById("sc-toggle-bonus").querySelector("span:last-child").textContent=N?"▲ ซ่อน":"▼ แสดง"}),(Z=document.getElementById("sc-test-formula"))==null||Z.addEventListener("click",()=>{const i=document.getElementById("sc-formula").value.trim(),g=document.getElementById("sc-formula-result");if(!i){g.classList.add("hidden");return}const M=Object.fromEntries(P.map($=>[$.var,5])),b=co(i,M);g.classList.remove("hidden"),b===null?(g.className="text-xs mt-1 text-red-500",g.textContent="⚠️ สูตรไม่ถูกต้อง"):(g.className="text-xs mt-1 text-emerald-600",g.textContent=`✅ ทดสอบด้วย ${P.map($=>`${$.var}=5`).join(", ")} → ผลลัพธ์ = ${b}`)});const l=(i,g,M=Qt[0])=>{document.getElementById("sc-edit-id").value="",document.getElementById("sc-edit-ctype").value=i,document.getElementById("sc-name").value="",document.getElementById("sc-col").value="",document.getElementById("sc-max").value="",document.getElementById("sc-type")&&(document.getElementById("sc-type").value=M),document.getElementById("sc-form-title").textContent=g;const b=i==="bonus",$=i==="derived",ie=i==="override";if(document.getElementById("sc-type-wrap").classList.toggle("hidden",b||$||ie),document.getElementById("sc-formula-section").classList.toggle("hidden",!$),document.getElementById("sc-link-wrap").classList.toggle("hidden",!ie),document.getElementById("sc-max-label").textContent=b?"คะแนนเต็ม (ไม่บังคับ)":ie?"คะแนนเต็ม (auto ตามคอลัมน์ที่เชื่อม)":"คะแนนเต็ม",document.getElementById("sc-max").readOnly=ie,$&&(document.getElementById("sc-formula").value="",document.getElementById("sc-formula-result").classList.add("hidden"),document.getElementById("sc-vars-hint").textContent=P.length?P.map(oe=>`${oe.var} = "${oe.assignment_name}"`).join("  |  "):"ยังไม่มีคอลัมน์พิเศษ — เพิ่มก่อน"),ie){const oe=document.getElementById("sc-link-col");oe.innerHTML='<option value="">— เลือกคอลัมน์ —</option>'+ce.map(re=>`<option value="${re.id}">${re.assignment_name} (${re.assignment_type??"—"} · เต็ม ${re.max_score??"—"})</option>`).join(""),oe.value="",document.getElementById("sc-override-mode").value="max",r()}document.getElementById("sc-form-wrap").classList.remove("hidden"),document.getElementById("sc-name").focus()};window._addScoreCol=i=>l("regular",`เพิ่มคอลัมน์หลัก — ${i}`,i),window._addBonusCol=()=>l("bonus","เพิ่มคอลัมน์พิเศษ (Bonus)"),window._addDerivedCol=()=>l("derived","เพิ่มคอลัมน์อ้างอิงสูตร"),window._addOverrideCol=()=>l("override","เพิ่มคอลัมน์ปรับคะแนน"),(Q=document.getElementById("sc-link-col"))==null||Q.addEventListener("change",i=>{const g=Number(i.target.value),M=ce.find(b=>b.id===g);document.getElementById("sc-max").value=(M==null?void 0:M.max_score)??""});const r=()=>{var M;const i=(M=document.getElementById("sc-override-mode"))==null?void 0:M.value,g=document.getElementById("sc-override-mode-hint");g&&(g.textContent=i==="add"?"คะแนนคอลัมน์หลักใหม่ = คะแนนตั้งต้นของนักเรียนคนนั้น + คะแนนในคอลัมน์นี้เสมอ (ไม่บวกซ้ำสะสมตอนแก้ค่าซ้ำ)":"ถ้าคะแนนในคอลัมน์นี้สูงกว่าคอลัมน์ที่เลือก ระบบจะเขียนทับคะแนนจริงในคอลัมน์หลักให้อัตโนมัติทันที")};(n=document.getElementById("sc-override-mode"))==null||n.addEventListener("change",r),window._editScoreCol=i=>{var b;const g=(b=window._scoreColCache)==null?void 0:b[i];if(!g)return;if(f.has(i)){T("คอลัมน์ระบบกลาง แก้ไขไม่ได้","warning");return}const M=g.column_type??"regular";l(M,"แก้ไขคอลัมน์",g.assignment_type),document.getElementById("sc-edit-id").value=i,document.getElementById("sc-name").value=g.assignment_name,document.getElementById("sc-col").value=g.sheet_column??"",document.getElementById("sc-max").value=g.max_score??"",M==="derived"&&g.formula&&(document.getElementById("sc-formula").value=g.formula),M==="override"&&g.link_column_id&&(document.getElementById("sc-link-col").value=String(g.link_column_id),document.getElementById("sc-override-mode").value=g.override_mode==="add"?"add":"max",r())},window._moveScoreCol=async(i,g)=>{const M=await dt(t),b=M.find(ee=>ee.id===i);if(!b)return;const $=M.filter(ee=>ee.assignment_type===b.assignment_type&&(ee.column_type??"regular")===(b.column_type??"regular")),ie=$.findIndex(ee=>ee.id===i),oe=g==="up"?ie-1:ie+1;if(oe<0||oe>=$.length||f.has($[oe].id))return;const re=$[ie],ye=$[oe],F=re.sort_order??(ie+1)*10,k=ye.sort_order??(oe+1)*10;await ln([{id:re.id,sort_order:k},{id:ye.id,sort_order:F}]),await R()},window._deleteScoreCol=i=>{var M,b;if(f.has(i)){T("คอลัมน์ระบบกลาง ลบไม่ได้","warning");return}const g=((b=(M=window._scoreColCache)==null?void 0:M[i])==null?void 0:b.assignment_name)??"คอลัมน์นี้";Ut(`ต้องการลบ <span class="font-semibold">"${g}"</span>?<br/><span class="text-xs text-red-500">คะแนนที่บันทึกไว้จะถูกลบด้วย</span>`,async()=>{try{await ps(i),T("ลบแล้ว ✅","success"),await R()}catch{T("ลบไม่สำเร็จ","error")}})},window._toggleAutoSync=async i=>{var $;const g=($=window._scoreColCache)==null?void 0:$[i];if(!g)return;const M=!g.auto_attendance_sync,b=async()=>{try{await cn(i,M),T(M?"เปิดใช้งานแล้ว — คะแนนจะดึงจากเช็คชื่อให้อัตโนมัติทุกครั้งที่เปิดหน้าบันทึกคะแนน ✅":"ปิดใช้งานแล้ว","success"),await R()}catch{T("บันทึกไม่สำเร็จ","error")}};M?Ut(`เปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติให้คอลัมน์ <span class="font-semibold">"${g.assignment_name}"</span>?<br/><span class="text-xs text-gray-500">ระบบจะคำนวณ %มาเรียนใส่ให้ทุกครั้งที่เปิดหน้านี้ — ถ้าเคยแก้คะแนนคนไหนด้วยมือไว้ก่อน จะไม่ถูกทับ</span>`,b):await b()},(U=document.getElementById("sc-form-cancel"))==null||U.addEventListener("click",()=>{document.getElementById("sc-form-wrap").classList.add("hidden")}),(H=document.getElementById("sc-form"))==null||H.addEventListener("submit",async i=>{var K,w,ne,A;i.preventDefault();const g=document.getElementById("sc-save"),M=document.getElementById("sc-edit-id").value,b=document.getElementById("sc-edit-ctype").value,$=document.getElementById("sc-name").value.trim(),ie=(((K=document.getElementById("sc-col"))==null?void 0:K.value)??"").trim().toUpperCase(),oe=((w=document.getElementById("sc-type"))==null?void 0:w.value)??"ระหว่างเรียน",re=document.getElementById("sc-max").value,ye=re&&parseFloat(re)||null,F=b==="derived"&&document.getElementById("sc-formula").value.trim()||null,k=b==="override"&&Number((ne=document.getElementById("sc-link-col"))==null?void 0:ne.value)||null,ee=b==="override"?((A=document.getElementById("sc-override-mode"))==null?void 0:A.value)==="add"?"add":"max":null;if(!$){T("กรุณากรอกชื่อรายการ","warning");return}if(b==="derived"&&!ye){T("คอลัมน์อ้างอิงสูตรต้องระบุคะแนนเต็ม","warning");return}if(b==="derived"&&!F){T("กรุณากรอกสูตรคำนวณ","warning");return}if(b==="override"&&!k){T("กรุณาเลือกคอลัมน์ที่จะเชื่อม","warning");return}const de=b==="derived"?P.map(z=>({var:z.var,col_id:z.id})):[];g.disabled=!0,g.textContent="กำลังบันทึก...";try{const z={assignment_name:$,assignment_type:b==="bonus"||b==="derived"||b==="override"?"คะแนนพิเศษ":oe,sheet_column:ie,max_score:ye,column_type:b,formula:F,formula_refs:de,link_column_id:k,override_mode:ee};M?await dn(Number(M),z):await It({...z,class_id:t}),T("บันทึกสำเร็จ","success"),document.getElementById("sc-form-wrap").classList.add("hidden"),(b==="bonus"||b==="derived")&&(N=!0),await R()}catch(z){T("บันทึกไม่สำเร็จ: "+ke(z),"error")}finally{g.disabled=!1,g.textContent="บันทึก"}})};window._scReload=R,So(`<div class="max-w-3xl mx-auto animate-fade">
    <div class="flex items-center gap-3 mb-5 flex-wrap">
      <button onclick="window._navTo?.('my-classes') || history.back()" class="text-sm text-gray-500 hover:text-emerald-600">← กลับ</button>
      <div class="flex-1 min-w-0">
        <p class="text-xs text-gray-400">${o}</p>
      </div>
      ${_?'<button id="btn-fill-lifeskill" class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 flex-shrink-0">🌱 เติมทักษะชีวิต</button>':""}
    </div>
    <div id="sc-content">
      <div class="flex justify-center py-8 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-amber-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`),await R(),(p=document.getElementById("btn-fill-lifeskill"))==null||p.addEventListener("click",async()=>{const j=document.getElementById("btn-fill-lifeskill");j.disabled=!0,j.textContent="⏳";try{const G=await Ve().catch(()=>({})),X=parseInt(G.academicYear??2568),ae=parseInt(G.semester??1),te=await Yt(X,ae,"สามัญ").catch(()=>[]);if(!te.length){T("ยังไม่มีหัวข้อทักษะชีวิต — แอดมินเพิ่มก่อน","warning");return}const ce=await dt(t),I=new Set(ce.map(m=>m.assignment_name));let y=0;for(const m of te)I.has(m.name)||(await It({class_id:t,assignment_name:m.name,assignment_type:"กลางภาค",sheet_column:m.sheet_col??"",max_score:m.max_score??20}),y++);T(y>0?`เพิ่ม ${y} คอลัมน์ ✅`:"มีคอลัมน์ทักษะชีวิตอยู่แล้ว",y>0?"success":"info"),await R()}catch{T("เติมไม่สำเร็จ","error")}finally{const G=document.getElementById("btn-fill-lifeskill");G&&(G.disabled=!1,G.textContent="🌱 เติมทักษะชีวิต")}}),setTimeout(()=>jo(e,t,d),500)}const xt="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-400",it="input-field w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm";function Ws(e){document.getElementById("main-content").innerHTML=e}function Js(e){document.getElementById("page-title").textContent=e}function Ys(e){document.querySelectorAll("[data-nav]").forEach(t=>{const o=t.dataset.nav===e;t.classList.toggle("bg-emerald-800",o),t.classList.toggle("text-white",o),t.classList.toggle("text-emerald-200",!o)})}function Zt(e){if(!e)return null;if(e instanceof Date)return new Date(e.getFullYear(),e.getMonth(),e.getDate());const t=String(e).match(/^(\d{4})-(\d{2})-(\d{2})/);if(t)return new Date(Number(t[1]),Number(t[2])-1,Number(t[3]));const o=new Date(e);return Number.isNaN(o.getTime())?null:new Date(o.getFullYear(),o.getMonth(),o.getDate())}function Nt(e){const t=Zt(e);return t?[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-"):""}function Ks(e,t){const o=Zt(t)??Zt(new Date),d=o.getDay(),_=[];for(const f of e){const u=f.span_periods??1;for(let N=0;N<u;N++)_.push({dow:f.day_of_week,pno:(f.period_no??0)+N})}if(_.sort((f,u)=>{const N=(f.dow-d+7)%7,R=(u.dow-d+7)%7;return N!==R?N-R:f.pno-u.pno}),!_.length)return[];const S=[];let O=0;for(;S.length<6;){for(const f of _){const u=new Date(o);if(u.setDate(u.getDate()+(f.dow-d+7)%7+O*7),S.push(u),S.length>=6)break}O++}return S.slice(0,6)}const Xs={ACDM:["วิชาการ","ภาษา","ชีวิต"],AGM:["ศาสนามัธยม"],ACDMVOC:["วิชาการ","ภาษา","สามัญปวช"],AGMVOC:["ศาสนาปวช"]};async function Mo(e,t,o={}){var I;if(!(t!=null&&t.id)){T("ไม่พบคอร์สวิชา จึงยังสร้างห้องเรียนไม่ได้","error");return}const d=o.cloneFrom??null;Ys(d?"my-classes":"my-courses"),Js(d?"ทำสำเนาห้องเรียน":"ลงทะเบียนรายวิชา");const _=await un().catch(()=>[]),S=await Ve().catch(()=>({})),O=S.semester_start??S.term_start_date??Nt(new Date),f=Xs[t.subject_group]??[],u=f.length===1,N=_.find(y=>y.dept_code===t.dept),R=t.grade_level,V=/^(PR|อก|อป)/i.test(R??""),C=parseInt(S.academicYear),p=parseInt(S.semester),j=d?new Set((window._classesFlat??[]).filter(y=>y.course_id===t.id&&+y.academic_year===C&&+y.semester===p).map(y=>y.class_name)):new Set,G=R?V?await pn(R).catch(()=>[]):await mn(R).catch(()=>[]):[],X=d?G.filter(y=>!j.has(y)):G,ae=d?At(o.srcSkill):"";Ws(`<div class="max-w-2xl mx-auto animate-fade">
    <div class="flex items-center gap-3 mb-6">
      <button onclick="window._goBack()" class="text-sm text-gray-500 hover:text-emerald-600">← กลับ</button>
      <h2 class="text-lg font-bold text-gray-800">${d?"📋 ทำสำเนาห้องเรียน":"ลงทะเบียนรายวิชา"}</h2>
    </div>
    <!-- คอร์สที่เลือก -->
    <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-5 flex items-center gap-4">
      <div class="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-xl">📖</div>
      <div>
        <p class="font-semibold text-emerald-900">${t.subject_name}</p>
        <p class="text-xs text-emerald-600 font-mono">${t.subject_code??"—"} · ${t.credit??"—"} หน่วยกิต · ${t.grade_level??"—"}</p>
      </div>
    </div>
    ${d?`<div class="bg-violet-50 border border-violet-200 rounded-xl px-4 py-3 mb-5 text-xs text-violet-700">
      📋 ระบบจะคัดลอกช่องคะแนนทั้งหมดจากห้องต้นฉบับให้อัตโนมัติ — นักเรียน วันเรียน และ Google Sheet ตั้งค่าได้ในขั้นตอนนี้
    </div>`:""}
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-7">
      <form id="class-form" novalidate class="space-y-5">
        <!-- Google Sheet ID -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Google Sheet ID <span class="text-gray-400 font-normal">(เว้นว่างได้)</span>
          </label>
          <input id="cls-sheet-id" type="text" placeholder="วาง ID จาก URL ของ Google Sheet"
            class="${it}" />
          <p class="text-xs text-gray-400 mt-1">URL: docs.google.com/spreadsheets/d/<b>[ID ตรงนี้]</b>/edit</p>
        </div>
        <!-- กลุ่มทักษะ -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">กลุ่มทักษะ <span class="text-red-400">*</span></label>
          ${u?`<input type="text" value="${f[0]}" class="${it} bg-gray-50" readonly />
               <input type="hidden" id="cls-skill" value="${f[0]}" />`:`<select id="cls-skill" class="${xt}">
                 <option value="">— เลือกกลุ่มทักษะ —</option>
                 ${f.map(y=>`<option value="${y}" ${y===ae?"selected":""}>${y}</option>`).join("")}
               </select>`}
        </div>
        <!-- ชั้นเรียน -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">ชั้นเรียน <span class="text-red-400">*</span></label>
          ${X.length?`<select id="cls-room" class="${xt}">
                <option value="">— เลือกห้องเรียน —</option>
                ${X.map(y=>`<option value="${y}">${y}</option>`).join("")}
               </select>`:`<input id="cls-room" type="text" placeholder="พิมพ์ชื่อห้อง เช่น PR 1/7 Ikhlas" class="${it}" autocomplete="off" />
               <p class="text-xs text-amber-500 mt-1">⚠️ ไม่พบห้อง ${R} — พิมพ์ชื่อห้องตรงๆ หรืออัปโหลดนักเรียนพร้อม column <b>religion_room</b></p>`}
        </div>
        <!-- นักเรียนในห้อง -->
        <div id="cls-students-section" class="hidden">
          <label class="block text-sm font-semibold text-gray-700 mb-2">
            นักเรียนในห้อง <span id="cls-student-count" class="text-xs text-gray-400 font-normal"></span>
          </label>
          <div id="cls-students-list" class="border border-gray-100 rounded-xl overflow-hidden max-h-52 overflow-y-auto"></div>
        </div>
        <!-- หัวหน้าห้อง -->
        <div id="cls-head-section" class="hidden">
          <label class="block text-sm font-semibold text-gray-700 mb-1">หัวหน้าห้อง
            <span class="font-normal text-gray-400 text-xs">(ไม่บังคับ — เลือกทีหลังได้ในหน้าตั้งค่าห้องเรียน)</span>
          </label>
          <select id="cls-head" class="${xt}">
            <option value="">— เลือกหัวหน้าห้อง —</option>
          </select>
          <!-- Card แสดงหัวหน้าห้องที่เลือก -->
          <div id="cls-head-card" class="hidden mt-2 flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">
            <div id="cls-head-avatar" class="w-10 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 border border-gray-200 shadow-sm flex items-center justify-center text-gray-400">
              👤
            </div>
            <div class="min-w-0">
              <p id="cls-head-name" class="font-semibold text-emerald-900 text-sm truncate"></p>
              <p id="cls-head-code" class="text-xs text-emerald-600 font-mono mt-0.5"></p>
              <p id="cls-head-room" class="text-xs text-gray-400 mt-0.5"></p>
            </div>
            <span class="ml-auto text-emerald-500 text-lg flex-shrink-0">✓</span>
          </div>
        </div>
        <!-- วันสอน 6 คาบแรก -->
        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="block text-sm font-semibold text-gray-700">วันสอน 6 คาบแรก</label>
            <button type="button" id="btn-auto-dates"
              class="text-xs text-indigo-600 hover:text-indigo-800 font-medium">
              🗓️ คำนวณจากตารางสอน
            </button>
          </div>
          <div id="auto-dates-info" class="hidden mb-2 bg-indigo-50 rounded-xl px-3 py-2 text-xs text-indigo-700"></div>
          <div class="grid grid-cols-3 gap-2">
            ${[1,2,3,4,5,6].map(y=>`
            <div>
              <p class="text-xs text-gray-400 mb-1">คาบที่ ${y}</p>
              <input id="cls-day${y}" type="date" value="${O}" class="${it} text-xs" />
            </div>`).join("")}
          </div>
        </div>
        <!-- ข้อมูล auto (แสดง readonly) -->
        <div class="bg-gray-50 rounded-xl p-4 space-y-2">
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">ข้อมูลที่ซิงค์ไปยัง Google Sheet</p>
          <div class="grid grid-cols-2 gap-2 text-xs text-gray-600">
            <div><span class="text-gray-400">รหัสวิชา:</span> ${t.subject_code??"—"}</div>
            <div><span class="text-gray-400">หน่วยกิต:</span> ${t.credit??"—"}</div>
            <div><span class="text-gray-400">ชั้นปี:</span> ${t.grade_level??"—"}</div>
            <div><span class="text-gray-400">กลุ่มสาระ:</span> ${(N==null?void 0:N.dept_name)??t.dept??"—"}</div>
            <div class="col-span-2"><span class="text-gray-400">หัวหน้าหมวด:</span> ${(N==null?void 0:N.head_name)??"—"}</div>
            <div class="col-span-2"><span class="text-gray-400">ครูผู้สอน:</span> ${(e==null?void 0:e.full_name)??"—"} ${e!=null&&e.phone?`(${e.phone})`:""}
            </div>
          </div>
        </div>
        <!-- Buttons -->
        <div class="flex gap-3 pt-2">
          <button type="button" onclick="window._goBack()"
            class="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">
            ยกเลิก
          </button>
          <button id="cls-submit" type="submit"
            class="btn-primary flex-1 py-3 rounded-xl text-white text-sm font-semibold">
            บันทึกและเปิดรายวิชา
          </button>
        </div>
      </form>
    </div>
  </div>`);let te=[];document.getElementById("cls-room").addEventListener("change",async y=>{const m=y.target.value;if(!m){document.getElementById("cls-students-section").classList.add("hidden"),document.getElementById("cls-head-section").classList.add("hidden");return}try{te=V?await xn(m):await gn(m),document.getElementById("cls-student-count").textContent=`(${te.length} คน)`,document.getElementById("cls-students-list").innerHTML=te.length?`<table class="w-full text-xs">
            <thead class="bg-gray-50 text-gray-500">
              <tr>
                <th class="px-3 py-2 text-left">รหัส</th>
                <th class="px-3 py-2 text-left">ชื่อ-สกุล</th>
                <th class="px-3 py-2 text-center">ศาสนา</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              ${te.map(q=>`
              <tr class="hover:bg-gray-50">
                <td class="px-3 py-2 font-mono text-indigo-600">${q.student_code}</td>
                <td class="px-3 py-2">
                  <div class="flex items-center gap-2">
                    ${q.image_url?`<img src="${q.image_url}" class="w-5 h-6 rounded object-cover flex-shrink-0 border border-gray-200" />`:""}
                    ${q.full_name}
                  </div>
                </td>
                <td class="px-3 py-2 text-center text-gray-400">${q.religion_room??"—"}</td>
              </tr>`).join("")}
            </tbody>
          </table>`:'<p class="text-center py-4 text-gray-400 text-sm">ไม่พบนักเรียนในห้องนี้</p>';const P=document.getElementById("cls-head");P.innerHTML='<option value="">— เลือกหัวหน้าห้อง —</option>'+te.map(q=>`<option value="${q.id}" data-code="${q.student_code}" data-room="${q.main_room??""}" data-img="${q.image_url??""}">${q.full_name} (${q.student_code})</option>`).join(""),document.getElementById("cls-students-section").classList.remove("hidden"),document.getElementById("cls-head-section").classList.remove("hidden");const L=()=>{const q=P.options[P.selectedIndex],c=document.getElementById("cls-head-card");if(!q||!q.value){c==null||c.classList.add("hidden");return}const a=q.text.split(" (")[0],v=q.dataset.code??"",D=q.dataset.room??"",W=q.dataset.img??"";document.getElementById("cls-head-name").textContent=a,document.getElementById("cls-head-code").textContent=`รหัส: ${v}`,document.getElementById("cls-head-room").textContent=D?`ห้อง: ${D}`:"";const Y=document.getElementById("cls-head-avatar");Y.innerHTML=W?`<img src="${W}" class="w-full h-full object-cover" />`:`<div class="w-full h-full flex items-center justify-center bg-gradient-to-tr from-emerald-200 to-teal-200 text-emerald-700 font-bold text-lg">${a.charAt(0)}</div>`,c==null||c.classList.remove("hidden")};P.addEventListener("change",L)}catch{T("โหลดรายชื่อนักเรียนไม่สำเร็จ","error")}});let ce=[];(I=document.getElementById("btn-auto-dates"))==null||I.addEventListener("click",async()=>{var P;const y=document.getElementById("btn-auto-dates"),m=document.getElementById("auto-dates-info");y.textContent="⏳ กำลังดึงตาราง...",y.disabled=!0;try{const L=parseInt(S.academicYear??2568),q=parseInt(S.semester??1),c=e?await gt(e.id,L,q).catch(()=>[]):[];if(!c.length){m.innerHTML='⚠️ ยังไม่มีตารางสอน — <a href="#" id="goto-schedule" class="underline text-indigo-600 font-medium">สร้างตารางสอน</a> หรือกรอกวันเองด้านล่าง',m.classList.remove("hidden"),(P=document.getElementById("goto-schedule"))==null||P.addEventListener("click",Y=>{var s;Y.preventDefault(),(s=window._navTo)==null||s.call(window,"schedule")}),y.disabled=!1,y.textContent="🗓️ คำนวณจากตารางสอน";return}const a={};c.forEach(Y=>{var l,r;const s=`${Y.subject_name??((l=Y.master_subjects)==null?void 0:l.subject_name)??"?"}|${Y.class_name??""}`;a[s]||(a[s]={label:`${Y.subject_name??((r=Y.master_subjects)==null?void 0:r.subject_name)??"?"}${Y.class_name?` — ${Y.class_name}`:""}`,entries:[]}),a[s].entries.push(Y)});const v=["อา","จ","อ","พ","พฤ","ศ"],D=Y=>{const s=[];Y.forEach(r=>{for(let h=0;h<(r.span_periods??1);h++)s.push({dow:r.day_of_week,pno:(r.period_no??0)+h})}),s.sort((r,h)=>r.dow!==h.dow?r.dow-h.dow:r.pno-h.pno);const l={};return s.forEach(r=>{l[r.dow]||(l[r.dow]=[]),l[r.dow].push(r.pno)}),Object.entries(l).map(([r,h])=>`${v[r]} คาบ ${h.join(",")}`).join(" · ")},W=document.createElement("div");W.id="dates-popup",W.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",W.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
          <div class="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="font-bold text-gray-800">🗓️ เลือกวิชาจากตารางสอน</h3>
            <button id="dates-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
          </div>
          <div class="px-5 py-4 space-y-2 max-h-72 overflow-y-auto">
            <p class="text-xs text-gray-400 mb-3">เลือกวิชาที่ต้องการคำนวณวัน 6 คาบแรก</p>
            ${Object.entries(a).map(([Y,s])=>`
            <label class="flex items-start gap-3 p-3 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/30 cursor-pointer transition">
              <input type="radio" name="dates-subj" value="${Y}" class="mt-0.5 text-indigo-600 flex-shrink-0" />
              <div>
                <p class="text-sm font-medium text-gray-800">${s.label}</p>
                <p class="text-xs text-gray-400 mt-0.5">${D(s.entries)}</p>
              </div>
            </label>`).join("")}
          </div>
          <div class="px-5 pb-5 pt-3 border-t border-gray-100 flex gap-3">
            <button id="dates-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
            <button id="dates-calc" class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">คำนวณ</button>
          </div>
        </div>`,document.body.appendChild(W),W.querySelector("#dates-close").addEventListener("click",()=>W.remove()),W.querySelector("#dates-cancel").addEventListener("click",()=>W.remove()),W.querySelector("#dates-calc").addEventListener("click",()=>{var r;const Y=(r=W.querySelector('input[name="dates-subj"]:checked'))==null?void 0:r.value;if(!Y){alert("กรุณาเลือกวิชาก่อน");return}W.remove();const s=a[Y].entries;ce=s,Ks(s,O).forEach((h,E)=>{const Z=document.getElementById(`cls-day${E+1}`);Z&&(Z.value=Nt(h))}),m.textContent=`✅ คำนวณจาก "${a[Y].label}" — ${s.length} ช่องตาราง — ตรวจสอบแล้วแก้ไขได้`,m.classList.remove("hidden")})}catch(L){m.textContent="โหลดตารางไม่สำเร็จ: "+ke(L),m.classList.remove("hidden")}finally{y.textContent="🗓️ คำนวณจากตารางสอน",y.disabled=!1}}),document.getElementById("class-form").addEventListener("submit",async y=>{y.preventDefault();const m=document.getElementById("cls-submit"),P=document.getElementById("cls-sheet-id").value.trim(),L=document.getElementById("cls-skill").value,q=document.getElementById("cls-room").value,c=document.getElementById("cls-head").value;if(!q){T("กรุณาเลือกชั้นเรียน","warning");return}m.disabled=!0,m.textContent="กำลังบันทึก...";try{const a={course_id:t.id,class_name:q,skill_group:At(L),google_sheet_id:P||null,head_student_id:c?Number(c):null,day1_date:document.getElementById("cls-day1").value||null,day2_date:document.getElementById("cls-day2").value||null,day3_date:document.getElementById("cls-day3").value||null,day4_date:document.getElementById("cls-day4").value||null,day5_date:document.getElementById("cls-day5").value||null,day6_date:document.getElementById("cls-day6").value||null},v=await bn(a,(e==null?void 0:e.id)??null);v!=null&&v.id&&ce.length&&await Promise.all(ce.map(h=>Mt(v.id,h.id).catch(()=>{}))),te.length&&(v!=null&&v.id)&&await fn(v.id,te.map(h=>h.id));const D=new Set(["คะแนนมาเรียน","คะแนนละหมาด"]),W=Qs(o.srcSkill),Y=["AGM","AGMVOC"].includes(t.subject_group??"");let s=new Set;if(W){const h=await Ve().catch(()=>({})),E=await Yt(parseInt(h.academicYear??2568),parseInt(h.semester??1),"สามัญ").catch(()=>[]);s=new Set(E.slice(0,3).map(Z=>Z.name))}let l=0;if(d&&(v!=null&&v.id)){const h=await dt(d).catch(()=>[]),E=new Set;for(const Z of h)Y&&D.has(Z.assignment_name)||W&&s.has(Z.assignment_name)||E.has(Z.assignment_name)||(E.add(Z.assignment_name),await It({class_id:v.id,assignment_name:Z.assignment_name,assignment_type:Z.assignment_type,sheet_column:Z.sheet_column,max_score:Z.max_score}),l++)}const r=d?`ทำสำเนา "${q}" สำเร็จ — นักเรียน ${te.length} คน · ช่องคะแนน ${l} ช่อง`:`เปิดรายวิชา ${q} สำเร็จ! นักเรียน ${te.length} คน`;T(r,"success"),window._goBack()}catch(a){T("บันทึกไม่สำเร็จ: "+ke(a),"error")}finally{m.disabled=!1,m.textContent="บันทึกและเปิดรายวิชา"}})}async function To(e,t){var N,R;Ys("my-classes"),Js("แก้ไขห้องเรียน");const o=t.master_subjects,d=Xs[o==null?void 0:o.subject_group]??[],_=d.length===1,S=At(t.skill_group),O=await ct(t.id).catch(()=>[]);Ws(`<div class="max-w-2xl mx-auto animate-fade">
    <div class="flex items-center gap-3 mb-6">
      <button onclick="window._navTo?.('my-classes') || history.back()"
        class="text-sm text-gray-500 hover:text-emerald-600">← กลับ</button>
      <h2 class="text-lg font-bold text-gray-800">แก้ไขห้องเรียน</h2>
    </div>
    <!-- ข้อมูลคงที่ -->
    <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-5">
      <p class="text-xs text-emerald-500 font-medium mb-1">คอร์สวิชา / ห้องเรียน (เปลี่ยนไม่ได้)</p>
      <p class="font-bold text-emerald-900">${(o==null?void 0:o.subject_name)??"—"}
        <span class="font-mono text-sm ml-2 text-emerald-600">${(o==null?void 0:o.subject_code)??""}</span>
      </p>
      <p class="text-sm text-emerald-700 mt-0.5">ห้อง: <strong>${t.class_name}</strong></p>
    </div>
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-7">
      <form id="cls-edit-form" class="space-y-5">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Google Sheet ID</label>
          <input id="ce-sheet" type="text" value="${t.google_sheet_id??""}"
            placeholder="วาง ID จาก URL ของ Google Sheet" class="${it}" />
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">กลุ่มทักษะ</label>
          ${_?`<input type="text" value="${d[0]}" class="${it} bg-gray-50" readonly />
               <input type="hidden" id="ce-skill" value="${d[0]}" />`:`<select id="ce-skill" class="${xt}">
                 <option value="">— เลือกกลุ่มทักษะ —</option>
                 ${d.map(V=>`<option value="${V}" ${V===S?"selected":""}>${V}</option>`).join("")}
               </select>`}
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">หัวหน้าห้อง</label>
          <select id="ce-head" class="${xt}">
            <option value="">— ยังไม่ระบุหัวหน้าห้อง —</option>
            ${O.map(V=>`
              <option value="${V.id}" ${Number(t.head_student_id)===Number(V.id)?"selected":""}>
                ${V.full_name} (${V.student_code})
              </option>`).join("")}
          </select>
          ${O.length?'<p class="text-xs text-gray-400 mt-1">เลือกได้จากนักเรียนที่อยู่ในห้องนี้</p>':'<p class="text-xs text-amber-500 mt-1">ยังไม่พบนักเรียนในห้องนี้ จึงยังเลือกหัวหน้าห้องไม่ได้</p>'}
        </div>
        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="block text-sm font-semibold text-gray-700">วันสอน 6 คาบแรก</label>
            <button type="button" id="ce-btn-auto-dates"
              class="text-xs px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-medium transition">
              🗓️ คำนวณจากตารางสอน
            </button>
          </div>
          <p id="ce-auto-dates-info" class="hidden text-xs text-emerald-600 mb-2"></p>
          <div class="grid grid-cols-3 gap-2">
            ${[1,2,3,4,5,6].map(V=>`
            <div>
              <p class="text-xs text-gray-400 mb-1">คาบที่ ${V}</p>
              <input id="ce-day${V}" type="date"
                value="${t[`day${V}_date`]??""}" class="${it} text-xs" />
            </div>`).join("")}
          </div>
        </div>
        <!-- ใช้ข้อมูลจากห้องอื่น (source class) -->
        <div id="ce-source-wrap" class="border-t border-gray-100 pt-4">
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            🔗 ใช้ข้อมูลจากห้องเรียนอื่น
          </label>
          <p class="text-xs text-gray-400 mb-2">
            สำหรับวิชาที่ไม่ได้สอนจริง — ปพ.5 จะดึงการเช็คชื่อและคะแนน (เฉพาะที่ครูกรอกเอง) จากห้องที่เลือก
          </p>
          <select id="ce-source-class" class="${xt}">
            <option value="">— ไม่ได้ใช้ข้อมูลจากห้องอื่น —</option>
          </select>
          <p id="ce-source-info" class="hidden text-xs text-amber-600 mt-1"></p>
        </div>
        <div class="flex gap-3 pt-2">
          <button type="button"
            onclick="window._navTo?.('my-classes') || history.back()"
            class="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">
            ยกเลิก
          </button>
          <button id="ce-submit" type="submit"
            class="btn-primary flex-1 py-3 rounded-xl text-white text-sm font-semibold">
            บันทึกการแก้ไข
          </button>
        </div>
      </form>
    </div>
  </div>`),e!=null&&e.id&&Kt(e.id,t.id).then(V=>{const C=document.getElementById("ce-source-class");if(C&&(V.forEach(p=>{const j=p.master_subjects,G=`${(j==null?void 0:j.subject_name)??"?"} (${(j==null?void 0:j.subject_code)??""}) — ${p.class_name} · ${(j==null?void 0:j.credit)??"?"} หน่วยกิต`,X=new Option(G,p.id,!1,Number(p.id)===Number(t.source_class_id));C.appendChild(X)}),t.source_class_id)){const p=V.find(j=>Number(j.id)===Number(t.source_class_id));p&&f(p)}}).catch(()=>{});const f=V=>{var G,X;const C=document.getElementById("ce-source-info");if(!C||!V)return;const p=((G=V.master_subjects)==null?void 0:G.credit)??1,j=((X=t.master_subjects)==null?void 0:X.credit)??1;p!==j?(C.textContent=`⚠️ หน่วยกิตต่างกัน (แหล่ง ${p} / วิชานี้ ${j}) — ระบบจะ remap คาบต่อสัปดาห์อัตโนมัติ`,C.classList.remove("hidden")):C.classList.add("hidden")};(N=document.getElementById("ce-source-class"))==null||N.addEventListener("change",V=>{var j;const p=V.target.selectedOptions[0];if(!(p!=null&&p.value)){(j=document.getElementById("ce-source-info"))==null||j.classList.add("hidden");return}Kt(e==null?void 0:e.id,t.id).then(G=>{const X=G.find(ae=>Number(ae.id)===Number(p.value));X&&f(X)}).catch(()=>{})});let u=[];(R=document.getElementById("ce-btn-auto-dates"))==null||R.addEventListener("click",async()=>{const V=document.getElementById("ce-btn-auto-dates"),C=document.getElementById("ce-auto-dates-info");V.textContent="⏳ กำลังดึงตาราง...",V.disabled=!0;try{const p=await Ve().catch(()=>({})),j=p.semester_start??p.term_start_date??Nt(new Date),G=parseInt(p.academicYear??2568),X=parseInt(p.semester??1),ae=e?await gt(e.id,G,X).catch(()=>[]):[];if(!ae.length){C.textContent="⚠️ ยังไม่มีตารางสอน — กรุณากรอกวันเอง",C.classList.remove("hidden");return}const te={};ae.forEach(m=>{const P=`${m.subject_name??"?"}|${m.class_name??""}`;te[P]||(te[P]={label:`${m.subject_name??"?"}${m.class_name?` — ${m.class_name}`:""}`,entries:[]}),te[P].entries.push(m)});const ce=["อา","จ","อ","พ","พฤ","ศ"],I=m=>{const P=[];m.forEach(q=>{for(let c=0;c<(q.span_periods??1);c++)P.push({dow:q.day_of_week,pno:(q.period_no??0)+c})}),P.sort((q,c)=>q.dow!==c.dow?q.dow-c.dow:q.pno-c.pno);const L={};return P.forEach(q=>{L[q.dow]||(L[q.dow]=[]),L[q.dow].push(q.pno)}),Object.entries(L).map(([q,c])=>`${ce[q]} คาบ ${c.join(",")}`).join(" · ")},y=document.createElement("div");y.id="ce-dates-popup",y.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",y.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
          <div class="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center justify-between">
            <h3 class="font-bold text-gray-800">🗓️ เลือกวิชาจากตารางสอน</h3>
            <button id="ce-dates-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
          </div>
          <div class="px-5 py-4 space-y-2 max-h-72 overflow-y-auto">
            <p class="text-xs text-gray-400 mb-3">เลือกวิชาที่ต้องการคำนวณวัน 6 คาบแรก</p>
            ${Object.entries(te).map(([m,P])=>`
            <label class="flex items-start gap-3 p-3 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/30 cursor-pointer transition">
              <input type="radio" name="ce-dates-subj" value="${m}" class="mt-0.5 flex-shrink-0" />
              <div>
                <p class="text-sm font-medium text-gray-800">${P.label}</p>
                <p class="text-xs text-gray-400 mt-0.5">${I(P.entries)}</p>
              </div>
            </label>`).join("")}
          </div>
          <div class="px-5 pb-5 pt-3 border-t border-gray-100 flex gap-3">
            <button id="ce-dates-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
            <button id="ce-dates-calc" class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">คำนวณ</button>
          </div>
        </div>`,document.body.appendChild(y),y.querySelector("#ce-dates-close").addEventListener("click",()=>y.remove()),y.querySelector("#ce-dates-cancel").addEventListener("click",()=>y.remove()),y.querySelector("#ce-dates-calc").addEventListener("click",()=>{var L;const m=(L=y.querySelector('input[name="ce-dates-subj"]:checked'))==null?void 0:L.value;if(!m){T("กรุณาเลือกวิชาก่อน","warning");return}y.remove(),u=te[m].entries,Ks(te[m].entries,j).forEach((q,c)=>{const a=document.getElementById(`ce-day${c+1}`);a&&(a.value=Nt(q))}),C.textContent=`✅ คำนวณจาก "${te[m].label}" — ตรวจสอบและแก้ไขได้`,C.classList.remove("hidden")})}catch(p){C.textContent="โหลดตารางไม่สำเร็จ: "+ke(p),C.classList.remove("hidden")}finally{V.textContent="🗓️ คำนวณจากตารางสอน",V.disabled=!1}}),document.getElementById("cls-edit-form").addEventListener("submit",async V=>{var p;V.preventDefault();const C=document.getElementById("ce-submit");C.disabled=!0,C.textContent="กำลังบันทึก...";try{const j=(p=document.getElementById("ce-source-class"))==null?void 0:p.value;await Tt(t.id,{google_sheet_id:document.getElementById("ce-sheet").value.trim()||null,skill_group:At(document.getElementById("ce-skill").value),head_student_id:document.getElementById("ce-head").value?Number(document.getElementById("ce-head").value):null,day1_date:document.getElementById("ce-day1").value||null,day2_date:document.getElementById("ce-day2").value||null,day3_date:document.getElementById("ce-day3").value||null,day4_date:document.getElementById("ce-day4").value||null,day5_date:document.getElementById("ce-day5").value||null,day6_date:document.getElementById("ce-day6").value||null,source_class_id:j?Number(j):null}),u.length&&(await Promise.all(u.map(G=>Mt(t.id,G.id).catch(()=>{}))),u=[]),T("บันทึกสำเร็จ","success"),window._navTo?window._navTo("my-classes"):history.back()}catch(j){T("บันทึกไม่สำเร็จ: "+ke(j),"error")}finally{C.disabled=!1,C.textContent="บันทึกการแก้ไข"}})}const wt=[{cls:"bg-emerald-100 text-emerald-900 font-semibold",hex:"#d1fae5",soft:"#ecfdf5",border:"#6ee7b7",dot:"#6ee7b7"},{cls:"bg-indigo-100 text-indigo-900 font-semibold",hex:"#e0e7ff",soft:"#eef2ff",border:"#a5b4fc",dot:"#a5b4fc"},{cls:"bg-amber-100 text-amber-900 font-semibold",hex:"#fef3c7",soft:"#fffbeb",border:"#fcd34d",dot:"#fcd34d"},{cls:"bg-rose-100 text-rose-900 font-semibold",hex:"#ffe4e6",soft:"#fff1f2",border:"#fda4af",dot:"#fda4af"},{cls:"bg-cyan-100 text-cyan-900 font-semibold",hex:"#cffafe",soft:"#ecfeff",border:"#67e8f9",dot:"#67e8f9"},{cls:"bg-violet-100 text-violet-900 font-semibold",hex:"#ede9fe",soft:"#f5f3ff",border:"#c4b5fd",dot:"#c4b5fd"},{cls:"bg-lime-100 text-lime-900 font-semibold",hex:"#ecfccb",soft:"#f7fee7",border:"#bef264",dot:"#bef264"},{cls:"bg-orange-100 text-orange-900 font-semibold",hex:"#ffedd5",soft:"#fff7ed",border:"#fdba74",dot:"#fdba74"},{cls:"bg-pink-100 text-pink-900 font-semibold",hex:"#fce7f3",soft:"#fdf2f8",border:"#f9a8d4",dot:"#f9a8d4"},{cls:"bg-teal-100 text-teal-900 font-semibold",hex:"#ccfbf1",soft:"#f0fdfa",border:"#5eead4",dot:"#5eead4"},{cls:"bg-sky-100 text-sky-900 font-semibold",hex:"#e0f2fe",soft:"#f0f9ff",border:"#7dd3fc",dot:"#7dd3fc"},{cls:"bg-fuchsia-100 text-fuchsia-900 font-semibold",hex:"#fae8ff",soft:"#fdf4ff",border:"#f0abfc",dot:"#f0abfc"}],jt=e=>String(e??"").trim().toLowerCase(),Zs=/^#[0-9a-f]{6}$/i;function Ao(e){let t=2166136261;for(let o=0;o<e.length;o+=1)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return t>>>0}function Bo({teacherId:e="",className:t="",subjectName:o="",fallbackId:d=""}={}){return`${jt(e)}|${Ft({className:t,subjectName:o,fallbackId:d})}`}function Ft({className:e="",subjectName:t="",fallbackId:o=""}={}){const d=jt(e),_=jt(t),S=jt(o);return d||_||S||"default"}function hs(e){const t=Zs.test(e)?e.slice(1):"e0e7ff";return{r:parseInt(t.slice(0,2),16),g:parseInt(t.slice(2,4),16),b:parseInt(t.slice(4,6),16)}}function No({r:e,g:t,b:o}){return`#${[e,t,o].map(d=>Math.max(0,Math.min(255,Math.round(d))).toString(16).padStart(2,"0")).join("")}`}function Wt(e,t,o=.5){const d=hs(e),_=hs(t);return No({r:d.r*(1-o)+_.r*o,g:d.g*(1-o)+_.g*o,b:d.b*(1-o)+_.b*o})}function zt(e){const t=Zs.test(String(e??""))?String(e).toLowerCase():"#6366f1";return{cls:"",hex:t,soft:Wt(t,"#ffffff",.86),border:Wt(t,"#ffffff",.45),dot:t,text:Wt(t,"#000000",.28)}}function Ro(e={}){const t=Bo(e),o=Ao(t)%wt.length;return{...zt(wt[o].dot),cls:wt[o].cls,idx:o,key:t}}function $t(e={},t={}){const o=Ft(e),d=t instanceof Map?t.get(o):t[o];return d?zt(d):Ro(e)}const en="pp5.teacher_schedule.v1",lt=e=>String(e??"").trim(),Po=(...e)=>e.map(lt).find(Boolean)??"",ws=e=>lt(e).toLowerCase().replace(/\s+/g,""),Oo=e=>lt(e).replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");function Ho(e,t){const o=ws(t);return o?e.find(d=>[d.subject_name,d.subject_code,d.code].some(_=>ws(_)===o))??null:null}function Do({teacher:e,subjects:t,periods:o,academicYear:d,semester:_,hasFriday:S}){const O=t.map(u=>({subject_code:u.subject_code??u.code??"",subject_name:u.subject_name??""})).filter(u=>u.subject_code||u.subject_name),f=o.map(u=>({period_no:u.period_no,time:String(u.start_time??"").slice(0,5)+"-"+String(u.end_time??"").slice(0,5)}));return["คุณเป็นผู้ช่วยแปลงภาพตารางสอนของโรงเรียนเป็น JSON สำหรับระบบ ปพ.5 ออนไลน์","ครูจะอัปโหลดภาพตารางสอนจากระบบดูแลของโรงเรียนให้คุณอ่าน ภาพอาจมีหลายวัน หลายคาบ และช่องที่รวมหลายคาบเข้าด้วยกัน","","ข้อควรตรวจสอบจากภาพ:","- ต้องอ่านทั้งตาราง ไม่ใช่เฉพาะบางช่อง","- ต้องใช้หัวคอลัมน์วันและคอลัมน์คาบ/เวลาเป็นตัวอ้างอิงทุกแถว",S?"- หากมีคาบสอนวันศุกร์ ต้องอ่านและส่งข้อมูลวันศุกร์มาด้วย ห้ามตัดคอลัมน์วันศุกร์ออก":"- ตารางระบบนี้เปิดใช้งานถึงวันพฤหัสบดี ไม่ต้องสร้างรายการวันศุกร์","- ช่องที่รวมหลายคาบต่อเนื่อง ให้ใช้ span_periods เป็นจำนวนคาบที่รวมกัน","- ช่องว่างไม่ต้องสร้างรายการ","- รายการประชุมหรือกิจกรรมพิเศษให้ใส่ subject_name เป็นชื่อประชุม/กิจกรรม, subject_id เป็น null และ class_name เป็นค่าว่างได้เมื่อไม่มีห้อง","- class_name ใช้เก็บห้องเรียน/กลุ่มเรียน/สถานที่ถ้ามี เป็นข้อมูลเสริมไม่บังคับ หากในภาพไม่มีห้องหรือสถานที่ให้ส่ง class_name หรือ location เป็นค่าว่าง โดยห้ามเดา","","กติกาสำคัญ:","- สกัดเฉพาะรายการจากภาพ ห้ามเดาชื่อวิชา ห้องเรียน วัน หรือคาบที่มองไม่เห็น","- ใช้ชื่อวิชาและรหัสวิชาจากรายการอ้างอิงเมื่อจับคู่ได้ แต่ห้ามแต่ง subject_id เอง","- ใช้ day_of_week: 0=อาทิตย์, 1=จันทร์, 2=อังคาร, 3=พุธ, 4=พฤหัส, 5=ศุกร์","- period_no ต้องตรงกับรายการคาบ/เวลาที่ระบบให้ไว้","- รวมวิชาและห้องเดียวกันคนละวันไว้ใน groups เดียวกันได้ แต่ต้องแยก sessions ตามวันและคาบ","","บริบทระบบ: ครู "+(lt(e==null?void 0:e.full_name)||"-")+" · ภาคเรียน "+_+"/"+d,"คาบที่ระบบรองรับ: "+JSON.stringify(f),"รายวิชาที่ครูมีในระบบ: "+JSON.stringify(O),"","ตอบกลับเป็น JSON โดยครอบผลลัพธ์ทั้งหมดไว้ในกล่องโค้ด Markdown ชนิด json เพียงกล่องเดียว (เปิดด้วย ```json และปิดด้วย ```) เพื่อให้ครูเห็นปุ่มคัดลอกโค้ดได้ชัดเจน ห้ามมีคำอธิบายก่อนหรือหลังกล่อง ตาม schema นี้:",JSON.stringify({schema_version:en,type:"teacher_schedule",academic_year:d,semester:_,groups:[{subject_name:"คณิตศาสตร์พื้นฐาน",class_name:"ม.6/2",teacher_name:lt(e==null?void 0:e.full_name),sessions:[{day_of_week:1,period_no:1,span_periods:2}]},{subject_name:"ประชุมครู",subject_id:null,class_name:"",location:"",teacher_name:lt(e==null?void 0:e.full_name),sessions:[{day_of_week:1,period_no:5,span_periods:1}]}]},null,2)].join(`
`)}function Fo(e,{subjects:t,periods:o,hasFriday:d}){let _;try{_=JSON.parse(Oo(e))}catch{throw new Error("JSON ไม่ถูกต้อง กรุณาคัดลอกเฉพาะโค้ด JSON และตรวจเครื่องหมายให้ครบ")}if((_==null?void 0:_.schema_version)!==en||(_==null?void 0:_.type)!=="teacher_schedule")throw new Error("ต้องเป็น JSON ตารางสอนประเภท teacher_schedule และ schema pp5.teacher_schedule.v1");if(!Array.isArray(_.groups)||!_.groups.length)throw new Error("JSON ต้องมี groups อย่างน้อย 1 กลุ่ม");const S=o.map(f=>Number(f.period_no)).filter(Number.isInteger);if(!S.length)throw new Error("ยังไม่มีรายการคาบเรียนในระบบให้ตรวจสอบ");const O=_.groups.map((f,u)=>{const N=lt(f==null?void 0:f.subject_name),R=Po(f==null?void 0:f.class_name,f==null?void 0:f.room_name,f==null?void 0:f.room,f==null?void 0:f.location,f==null?void 0:f.venue);if(!N)throw new Error(`กลุ่มที่ ${u+1} ต้องระบุชื่อวิชาหรือชื่อกิจกรรม (ห้องเรียนไม่บังคับ)`);if(!Array.isArray(f==null?void 0:f.sessions)||!f.sessions.length)throw new Error(`กลุ่มที่ ${u+1} ต้องมี sessions`);const V=Ho(t,N),C=f.sessions.map((p,j)=>{const G=Number(p==null?void 0:p.day_of_week),X=Number(p==null?void 0:p.period_no),ae=Number((p==null?void 0:p.span_periods)??1);if(!Number.isInteger(G)||G<0||G>5||!d&&G===5)throw new Error(`กลุ่มที่ ${u+1} ครั้งที่ ${j+1} มีวันเรียนไม่ถูกต้อง`);if(!Number.isInteger(X)||!S.includes(X))throw new Error(`กลุ่มที่ ${u+1} ครั้งที่ ${j+1} มีหมายเลขคาบไม่ตรงกับระบบ`);if(!Number.isInteger(ae)||ae<1||ae>4||!Array.from({length:ae},(te,ce)=>X+ce).every(te=>S.includes(te)))throw new Error(`กลุ่มที่ ${u+1} ครั้งที่ ${j+1} มี span_periods ไม่ถูกต้อง`);return{day_of_week:G,period_no:X,span_periods:ae}});return{subject_name:N,class_name:R,teacher_name:lt(f==null?void 0:f.teacher_name),subject_id:(V==null?void 0:V.id)??null,sessions:C}});return{..._,groups:O}}function zo({teacher:e,subjects:t=[],periods:o=[],academicYear:d,semester:_,cfg:S={},onImport:O}){var X;(X=document.getElementById("external-schedule-ai"))==null||X.remove();const f=S.hasFriday===!0||S.hasFriday==="true"||S.hasFriday===1||S.hasFriday==="1",u=document.createElement("div");u.id="external-schedule-ai",u.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4",u.innerHTML=['<div class="bg-white w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[94vh]">','  <div class="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center gap-3 flex-shrink-0">','    <div class="flex-1"><h3 class="font-bold text-gray-800">✨ ใช้ AI ของฉันสร้างตารางสอน</h3><p class="text-xs text-gray-400 mt-0.5">คัดลอก Prompt ไปใช้กับ AI ที่ครูเลือก แล้วนำ JSON กลับมาตรวจสอบในระบบ</p></div>','    <button type="button" data-close class="text-gray-400 hover:text-gray-600 text-xl">✕</button>',"  </div>",'  <div class="overflow-auto flex-1 px-5 py-4 space-y-4">','    <div class="rounded-xl border border-sky-200 bg-sky-50 p-4 text-xs text-sky-800 leading-relaxed">','      <p class="font-bold mb-1">📸 วิธีใช้งาน</p>','      <ol class="list-decimal pl-5 space-y-1"><li>เปิดตารางสอนจากระบบดูแลของโรงเรียน แล้วแคปหน้าจอให้เห็นตารางทั้งหมด</li><li>ภาพต้องเห็นคอลัมน์คาบ/เวลาและหัววันครบทุกวัน</li><li>ถ้าครูมีคาบสอนวันศุกร์ ต้องเห็นคอลัมน์วันศุกร์ในภาพด้วย ห้ามตัดออก</li><li>นำภาพนี้พร้อม Prompt ด้านล่างไปสั่ง AI ของครู แล้วคัดลอก JSON กลับมาวาง</li></ol>',"    </div>",'    <div class="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">⚠️ ระบบจะยังไม่บันทึกตารางจนกว่าครูจะตรวจสอบผลลัพธ์และกดบันทึกแต่ละกลุ่ม</div>','    <div class="flex items-center justify-between gap-2"><label class="text-xs font-bold text-gray-500">Prompt สำหรับนำไปใช้กับ AI</label><div class="flex gap-2"><button type="button" data-generate class="min-h-[40px] px-3 rounded-xl bg-violet-700 text-white text-xs font-bold">⚡ สร้าง Prompt</button><button type="button" data-copy hidden disabled aria-disabled="true" class="min-h-[40px] px-3 rounded-xl border border-violet-200 bg-violet-50 text-violet-700 text-xs font-bold disabled:opacity-40">📋 คัดลอก Prompt</button></div></div>','    <textarea data-prompt rows="15" readonly class="w-full border border-gray-200 rounded-xl p-3 text-[11px] leading-relaxed font-mono bg-gray-50"></textarea>','    <div class="border-t border-gray-100 pt-4">','      <div class="flex items-center justify-between gap-2 mb-2"><label class="text-xs font-bold text-gray-500">วาง JSON ที่ได้จาก AI</label><div class="flex gap-2"><button type="button" data-validate class="min-h-[40px] px-3 rounded-xl border border-violet-200 text-violet-700 text-xs font-bold">🔎 ตรวจ JSON</button><button type="button" data-import class="min-h-[40px] px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold">📥 นำเข้าเพื่อตรวจสอบ</button></div></div>','      <textarea data-json rows="12" class="w-full border border-gray-200 rounded-xl p-3 text-[11px] leading-relaxed font-mono" placeholder="วาง JSON ประเภท teacher_schedule ที่นี่"></textarea>','      <div data-result class="hidden mt-2 rounded-xl px-3 py-2 text-xs"></div>',"    </div>","  </div>","  </div>"].join(""),document.body.appendChild(u);const N=u.querySelector("[data-prompt]"),R=u.querySelector("[data-json]"),V=u.querySelector("[data-result]"),C=uo({copyButton:u.querySelector("[data-copy]")}),p=()=>u.remove(),j=(ae,te)=>{V.className=`mt-2 rounded-xl px-3 py-2 text-xs ${te?"bg-emerald-50 text-emerald-700 border border-emerald-100":"bg-red-50 text-red-700 border border-red-100"}`,V.textContent=ae},G=()=>Fo(R.value,{subjects:t,periods:o,hasFriday:f});u.querySelector("[data-close]").addEventListener("click",p),u.addEventListener("click",ae=>{ae.target===u&&p()}),u.querySelector("[data-generate]").addEventListener("click",()=>{N.value=Do({teacher:e,subjects:t,periods:o,academicYear:d,semester:_,hasFriday:f}),C.markGenerated(),T("สร้าง Prompt ตารางสอนแล้ว","success")}),u.querySelector("[data-copy]").addEventListener("click",async()=>{if(!C.isReady()){T("กรุณากด “สร้าง Prompt” ก่อนคัดลอก","warning");return}try{await navigator.clipboard.writeText(N.value),T("คัดลอก Prompt ตารางสอนแล้ว","success")}catch{N.select(),document.execCommand("copy"),T("คัดลอก Prompt ตารางสอนแล้ว","success")}}),u.querySelector("[data-validate]").addEventListener("click",()=>{try{const ae=G();j(`JSON ถูกต้อง: ${ae.groups.length} กลุ่มวิชา`,!0)}catch(ae){j(ae.message,!1)}}),u.querySelector("[data-import]").addEventListener("click",async()=>{try{const ae=G();p(),await O(ae.groups)}catch(ae){j(ae.message,!1)}})}const _s="pp5_free_timer_count",$s="pp5_timer_effect_style",Rt="pp5_timer_sound",ks="pp5_timer_break_step",Ss="pp5_timer_ambient",Es="pp5_timer_font_scale",Ls="pp5_timer_show_ambient_countdown",Et="pp5_timer_last_countdown_sec",Cs="pp5_timer_last_break_sec",Go="alarm-bell.mp3",rs=[{key:"forest-wind",label:"🌲 ลมป่า",file:"forest-wind.mp3"},{key:"calm-ocean-breeze",label:"🌊 สายลมทะเล",file:"calm-ocean-breeze.mp3"},{key:"path-to-jannah",label:"🕌 Path to Jannah",file:"path-to-jannah.mp3"},{key:"waterfall-nature",label:"💦 น้ำตกธรรมชาติ",file:"waterfall-nature.mp3"},{key:"calm",label:"🧘 สงบ",file:"calm.mp3"},{key:"meditation-01",label:"🎐 สมาธิ 01",file:"meditation-01.mp3"},{key:"meditation-02",label:"🎐 สมาธิ 02",file:"meditation-02.mp3"},{key:"nature-piano",label:"🎹 เปียโนธรรมชาติ",file:"nature-piano.mp3"},{key:"solo-piano",label:"🎹 เปียโนเดี่ยว",file:"solo-piano.mp3"},{key:"rain",label:"🌧️ เสียงฝน",file:"rain.mp3"}];function ls(e){return`/pp5online/sounds/${e}`}function tn(){var t;const e=parseInt((t=window._pp5SystemCfg)==null?void 0:t.freeTimerLimit,10);return Number.isFinite(e)?e:1}function Lt(e,t,o){o=Math.max(0,Math.min(1,o));const d=[1,3,5].map(O=>parseInt(e.slice(O,O+2),16)),_=[1,3,5].map(O=>parseInt(t.slice(O,O+2),16));return`rgb(${d.map((O,f)=>Math.round(O+(_[f]-O)*o)).join(",")})`}function Jt(e){const t=Math.max(0,Math.round(e)),o=Math.floor(t/3600),d=Math.floor(t%3600/60),_=t%60;return o>0?`${String(o).padStart(2,"0")}:${String(d).padStart(2,"0")}:${String(_).padStart(2,"0")}`:`${String(d).padStart(2,"0")}:${String(_).padStart(2,"0")}`}let nt=null;function Vo(e,t,o="sine",d=.18){if(localStorage.getItem(Rt)!=="off")try{nt=nt||new(window.AudioContext||window.webkitAudioContext),nt.state==="suspended"&&nt.resume();const _=nt.createOscillator(),S=nt.createGain();_.type=o,_.frequency.value=e,S.gain.value=d,_.connect(S),S.connect(nt.destination),_.start(),S.gain.exponentialRampToValueAtTime(1e-4,nt.currentTime+t/1e3),_.stop(nt.currentTime+t/1e3)}catch{}}const Qo=()=>Vo(880,120,"square",.12);let ht=null;function Uo(){if(localStorage.getItem(Rt)!=="off")try{ht=ht||new Audio(ls(Go)),ht.currentTime=0,ht.volume=.7,ht.play().catch(()=>{})}catch{}}let rt=null,mt=null;function at(){if(rt)try{rt.pause()}catch{}rt=null,mt=null}function Wo(e){if(mt===e){at();return}at();const t=rs.find(o=>o.key===e);if(t)try{rt=new Audio(ls(t.file)),rt.volume=.5,rt.play().catch(()=>{}),rt.addEventListener("ended",()=>{mt===e&&(mt=null,rt=null)}),mt=e}catch{}}function Jo(){const e=document.createElement("div");e.className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50",e.innerHTML=`
    <div class="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col p-6 text-center gap-4 relative animate-fade">
      <button id="tm-paywall-close" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
      <div class="text-6xl mt-4">🔒</div>
      <p class="font-bold text-gray-700 text-lg">สิทธิ์จับเวลาทดลองใช้งานครบแล้ว</p>
      <p class="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">ฟีเจอร์จับเวลาเต็มจอจำกัดการทดลองใช้ฟรี ${tn()} ครั้งสำหรับผู้ใช้ทั่วไป<br>สนับสนุนระบบเพื่อเปิดใช้งานแบบไม่จำกัด</p>
      <button id="tm-upgrade" class="mt-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition"
        style="background:linear-gradient(135deg,#f59e0b,#d97706)">⭐ ดูรายละเอียด/สนับสนุนโครงการ</button>
    </div>`,document.body.appendChild(e),e.querySelector("#tm-paywall-close").addEventListener("click",()=>e.remove()),e.querySelector("#tm-upgrade").addEventListener("click",()=>{var t;e.remove(),(t=document.getElementById("btn-donate-float"))==null||t.click()})}function Yo(e,t,o){var ae;(ae=document.getElementById("timer-setup-modal"))==null||ae.remove(),at();let d="countdown",_=localStorage.getItem($s)||"shake",S=localStorage.getItem(Rt)!=="off",O=localStorage.getItem(ks)||"60",f=localStorage.getItem(Ss)||"none",u=localStorage.getItem(Ls)==="on";const N=te=>{const ce=parseInt(localStorage.getItem(te),10);return Number.isFinite(ce)&&ce>0?ce:300};let R=Math.floor(N(Et)/60),V=N(Et)%60;const C=document.createElement("div");C.id="timer-setup-modal",C.className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50",document.body.appendChild(C);const p=[1,3,5,10,15,20],j=[{key:"countdown",icon:"⏱️",label:"นับถอยหลัง",sub:"คุมเวลากิจกรรม",grad:"linear-gradient(135deg,#10b981,#0ea5e9);"},{key:"break",icon:"☕",label:"พักเบรค",sub:"มืด→สว่างเตือนหมดเวลา",grad:"linear-gradient(135deg,#334155,#64748b);"},{key:"stopwatch",icon:"⏳",label:"นับเวลา",sub:"นับขึ้นไม่จำกัด",grad:"linear-gradient(135deg,#6366f1,#a855f7);"}];function G(){return`
      <div>
        <p class="text-xs font-semibold text-gray-500 mb-1.5">🎵 เสียงประกอบ <span class="font-normal">(คลิกเพื่อฟังตัวอย่าง คลิกซ้ำเพื่อหยุด)</span></p>
        <div class="grid grid-cols-2 gap-1.5 max-h-40 overflow-y-auto pr-1">
          <button data-ambient="none" class="tm-ambient-btn px-2 py-2 rounded-xl text-xs font-semibold transition text-left ${f==="none"?"bg-gray-700 text-white":"bg-gray-100 text-gray-600"}">🔇 ไม่มีเสียง</button>
          ${rs.map(te=>`<button data-ambient="${te.key}" class="tm-ambient-btn px-2 py-2 rounded-xl text-xs font-semibold transition text-left ${f===te.key?"bg-teal-600 text-white":"bg-gray-100 text-gray-600"}">${te.label}${mt===te.key?" ▶️":""}</button>`).join("")}
        </div>
      </div>`}function X(){var I,y;C.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden max-h-[94vh] flex flex-col">
        <div style="background:linear-gradient(135deg,#0ea5e9,#6366f1);" class="px-5 py-4 flex items-center justify-between flex-shrink-0">
          <div class="min-w-0">
            <h3 class="text-white font-bold text-base">⏱️ จับเวลา</h3>
            <p class="text-white/80 text-xs mt-0.5 truncate">${t!=null&&t.class_name?t.class_name:""}</p>
          </div>
          <button id="tm-close" class="text-white/90 hover:text-white text-3xl leading-none px-2 flex-shrink-0">&times;</button>
        </div>
        <div class="p-5 overflow-y-auto flex flex-col gap-4">

          <div class="grid grid-cols-3 gap-1.5">
            ${j.map(m=>`
              <button data-mode="${m.key}" class="tm-mode-btn py-2.5 px-1 rounded-2xl text-xs font-bold transition ${d===m.key?"text-white":"bg-gray-100 text-gray-500"}"
                style="${d===m.key?`background:${m.grad}`:""}">${m.icon}<br>${m.label}<br><span class="font-normal text-[10px] opacity-80">${m.sub}</span></button>
            `).join("")}
          </div>

          ${d!=="stopwatch"?`
          <div>
            <p class="text-xs font-semibold text-gray-500 mb-1.5">ระยะเวลา</p>
            <div class="flex flex-wrap gap-1.5">
              ${p.map(m=>`<button data-min="${m}" class="tm-preset-btn px-3 py-1.5 rounded-xl text-xs font-semibold transition ${R===m&&V===0?"bg-indigo-600 text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200"}">${m} นาที</button>`).join("")}
            </div>
            <div class="flex items-center gap-1.5 mt-2">
              <input id="tm-custom-min" type="number" min="0" max="180" value="${R}" class="w-16 px-2 py-1.5 rounded-xl border border-gray-200 text-sm text-center" />
              <span class="text-xs text-gray-500">นาที</span>
              <input id="tm-custom-sec" type="number" min="0" max="59" value="${V}" class="w-16 px-2 py-1.5 rounded-xl border border-gray-200 text-sm text-center" />
              <span class="text-xs text-gray-500">วินาที</span>
            </div>
          </div>
          `:""}

          ${d==="countdown"?`
          <div>
            <p class="text-xs font-semibold text-gray-500 mb-1.5">เอฟเฟกต์ตอนใกล้หมดเวลา</p>
            <div class="flex gap-2">
              <button data-eff="shake" class="tm-eff-btn flex-1 py-2 rounded-xl text-sm font-semibold transition ${_==="shake"?"bg-rose-500 text-white":"bg-gray-100 text-gray-600"}">📳 สั่น</button>
              <button data-eff="scale" class="tm-eff-btn flex-1 py-2 rounded-xl text-sm font-semibold transition ${_==="scale"?"bg-rose-500 text-white":"bg-gray-100 text-gray-600"}">🔍 ขยาย</button>
            </div>
          </div>
          <label class="flex items-center gap-2 text-sm text-gray-600">
            <input id="tm-sound" type="checkbox" ${S?"checked":""} class="w-4 h-4 rounded" />
            🔊 เปิดเสียงตอนนับถอยหลัง/หมดเวลา (เสียงกริ่งนาฬิกาปลุก)
          </label>
          <label class="flex items-center gap-2 text-sm text-gray-600">
            <input id="tm-show-ambient" type="checkbox" ${u?"checked":""} class="w-4 h-4 rounded" />
            🎵 แสดงตัวเลือกเสียงประกอบในโหมดนับถอยหลังด้วย
          </label>
          ${u?G():""}
          `:""}

          ${d==="break"?`
          <div>
            <p class="text-xs font-semibold text-gray-500 mb-1.5">หน่วยปรับเวลาระหว่างเบรค</p>
            <div class="flex gap-2">
              <button data-step="60" class="tm-step-btn flex-1 py-2 rounded-xl text-sm font-semibold transition ${O==="60"?"bg-slate-700 text-white":"bg-gray-100 text-gray-600"}">±1 นาที</button>
              <button data-step="30" class="tm-step-btn flex-1 py-2 rounded-xl text-sm font-semibold transition ${O==="30"?"bg-slate-700 text-white":"bg-gray-100 text-gray-600"}">±30 วินาที</button>
            </div>
          </div>
          ${G()}
          `:""}

          <button id="tm-start" class="w-full py-3.5 rounded-2xl text-white font-bold text-base shadow-lg transition active:scale-[0.98]"
            style="background:linear-gradient(135deg,#0ea5e9,#6366f1);">▶️ เริ่มจับเวลา</button>
        </div>
      </div>`,C.querySelector("#tm-close").addEventListener("click",()=>{at(),C.remove()}),C.querySelectorAll(".tm-mode-btn").forEach(m=>m.addEventListener("click",()=>{if(d=m.dataset.mode,at(),d!=="stopwatch"){const P=N(d==="break"?Cs:Et);R=Math.floor(P/60),V=P%60}X()})),C.querySelectorAll(".tm-preset-btn").forEach(m=>m.addEventListener("click",()=>{R=parseInt(m.dataset.min,10),V=0,X()})),(I=C.querySelector("#tm-custom-min"))==null||I.addEventListener("change",m=>{const P=parseInt(m.target.value,10);Number.isFinite(P)&&P>=0&&(R=P)}),(y=C.querySelector("#tm-custom-sec"))==null||y.addEventListener("change",m=>{const P=parseInt(m.target.value,10);Number.isFinite(P)&&P>=0&&(V=Math.min(59,P))}),C.querySelectorAll(".tm-eff-btn").forEach(m=>m.addEventListener("click",()=>{_=m.dataset.eff,localStorage.setItem($s,_),X()})),C.querySelectorAll(".tm-step-btn").forEach(m=>m.addEventListener("click",()=>{O=m.dataset.step,localStorage.setItem(ks,O),X()})),C.querySelectorAll(".tm-ambient-btn").forEach(m=>m.addEventListener("click",()=>{f=m.dataset.ambient,localStorage.setItem(Ss,f),f==="none"?at():Wo(f),X()}));const te=C.querySelector("#tm-sound");te&&te.addEventListener("change",m=>localStorage.setItem(Rt,m.target.checked?"on":"off"));const ce=C.querySelector("#tm-show-ambient");ce&&ce.addEventListener("change",m=>{u=m.target.checked,localStorage.setItem(Ls,u?"on":"off"),X()}),C.querySelector("#tm-start").addEventListener("click",()=>{var c,a;const m=parseInt((c=C.querySelector("#tm-custom-min"))==null?void 0:c.value,10),P=parseInt((a=C.querySelector("#tm-custom-sec"))==null?void 0:a.value,10);Number.isFinite(m)&&m>=0&&(R=m),Number.isFinite(P)&&P>=0&&(V=Math.min(59,P));const L=R*60+V;if(d!=="stopwatch"&&L<=0){T("กรุณาตั้งเวลาอย่างน้อย 1 วินาที","warning");return}if(!o){const v=parseInt(localStorage.getItem(_s)||"0",10);if(v>=tn()){Jo();return}localStorage.setItem(_s,String(v+1))}d!=="stopwatch"&&localStorage.setItem(d==="break"?Cs:Et,String(L));const q=d==="break"||d==="countdown"&&u?f:"none";at(),C.remove(),Ko(d,d==="stopwatch"?0:L,{effectStyle:_,breakStepSec:parseInt(O,10),ambient:q})})}X(),C.addEventListener("click",te=>{te.target===C&&(at(),C.remove())})}function Ko(e,t,{effectStyle:o,breakStepSec:d,ambient:_}){var I,y;(I=document.getElementById("timer-fullscreen-overlay"))==null||I.remove();let S=t,O=t,f=0,u=!1,N=!1,R=null,V=-1,C=parseFloat(localStorage.getItem(Es))||1,p=null;if(_&&_!=="none"){const m=rs.find(P=>P.key===_);if(m)try{p=new Audio(ls(m.file)),p.loop=!0,p.volume=.45,p.play().catch(()=>{})}catch{}}const j=document.createElement("div");j.id="timer-fullscreen-overlay",j.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:background-color .6s linear;",j.innerHTML=`
    <style>
      @keyframes tm-shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }
      @keyframes tm-scale { 0%,100%{transform:scale(1)} 50%{transform:scale(1.08)} }
      .tm-digits { font-variant-numeric:tabular-nums; font-weight:800; letter-spacing:2px; transition:color .6s linear; }
      #tm-size-slider { -webkit-appearance:none; width:120px; height:4px; border-radius:2px; background:rgba(255,255,255,.3); }
      #tm-size-slider::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%; background:#fff; cursor:pointer; }
      #tm-size-slider::-moz-range-thumb { width:18px; height:18px; border-radius:50%; background:#fff; border:none; cursor:pointer; }
    </style>
    <button id="tm-exit" style="position:absolute;top:20px;right:24px;background:rgba(255,255,255,.15);border:none;color:inherit;width:44px;height:44px;border-radius:14px;font-size:22px;cursor:pointer;">✕</button>
    <div style="position:absolute;top:28px;left:24px;display:flex;align-items:center;gap:8px;color:inherit;opacity:.85;">
      <span style="font-size:13px;">🔠</span>
      <input id="tm-size-slider" type="range" min="0.5" max="1.8" step="0.1" value="${C}" />
    </div>
    <div id="tm-digits" class="tm-digits" style="font-size:calc(min(28vw,220px) * ${C});line-height:1;">${Jt(e==="stopwatch"?0:O)}</div>
    <div id="tm-sub" style="margin-top:12px;font-size:18px;opacity:.75;"></div>
    <div id="tm-mode-controls" style="display:none;margin-top:28px;gap:16px;align-items:center;"></div>
  `,document.body.appendChild(j);try{(y=j.requestFullscreen)==null||y.call(j)}catch{}const G=j.querySelector("#tm-digits"),X=j.querySelector("#tm-sub");j.querySelector("#tm-size-slider").addEventListener("input",m=>{C=parseFloat(m.target.value),localStorage.setItem(Es,String(C)),G.style.fontSize=`calc(min(28vw,220px) * ${C})`});function ae(){var m;if(R&&cancelAnimationFrame(R),p)try{p.pause()}catch{}document.fullscreenElement&&((m=document.exitFullscreen)==null||m.call(document).catch(()=>{})),j.remove()}if(j.querySelector("#tm-exit").addEventListener("click",ae),e==="break"){const m=j.querySelector("#tm-mode-controls");m.style.display="flex";const P=d===30?"30 วิ":"1 นาที";m.innerHTML=`
      <button id="tm-minus" style="background:rgba(0,0,0,.15);border:none;padding:12px 22px;border-radius:16px;font-weight:700;font-size:16px;cursor:pointer;color:inherit;">− ${P}</button>
      <button id="tm-plus" style="background:rgba(0,0,0,.15);border:none;padding:12px 22px;border-radius:16px;font-weight:700;font-size:16px;cursor:pointer;color:inherit;">+ ${P}</button>
    `,m.querySelector("#tm-minus").addEventListener("click",()=>{O=Math.max(0,O-d)}),m.querySelector("#tm-plus").addEventListener("click",()=>{O+=d,S=Math.max(S,O)}),X.textContent="พักเบรค — จอสว่างเต็มที่ = หมดเวลาพัก"}else if(e==="stopwatch"){const m=j.querySelector("#tm-mode-controls");m.style.display="flex",m.innerHTML=`
      <button id="tm-pause" style="background:rgba(0,0,0,.15);border:none;padding:12px 26px;border-radius:16px;font-weight:700;font-size:16px;cursor:pointer;color:inherit;">⏸️ หยุดชั่วคราว</button>
    `;const P=m.querySelector("#tm-pause");P.addEventListener("click",()=>{N=!N,P.textContent=N?"▶️ เล่นต่อ":"⏸️ หยุดชั่วคราว"}),j.style.backgroundColor="#1e293b",G.style.color="#ffffff",X.textContent="นับเวลา"}else X.textContent="นับถอยหลัง";let te=performance.now();function ce(m){const P=(m-te)/1e3;if(te=m,e==="stopwatch"){N||(f+=P,G.textContent=Jt(f)),R=requestAnimationFrame(ce);return}if(!u){O=Math.max(0,O-P);const L=Math.ceil(O),q=S>0?O/S:0,c=1-q;if(G.textContent=Jt(O),e==="break")j.style.backgroundColor=Lt("#0f172a","#fef9c3",c),G.style.color=Lt("#94a3b8","#1e293b",c),G.style.animation="";else{let a;if(q>.3?a=Lt("#f59e0b","#10b981",(q-.3)/.7):q>.1?a=Lt("#ef4444","#f59e0b",(q-.1)/.2):a="#ef4444",j.style.backgroundColor=a,G.style.color="#ffffff",q<=.3){const v=1-Math.min(1,q/.3),D=Math.max(.18,.9-v*.7);G.style.animation=`${o==="shake"?"tm-shake":"tm-scale"} ${D}s ease-in-out infinite`}else G.style.animation="";L!==V&&(V=L,L>0&&L<=3&&Qo())}O<=0&&(u=!0,G.textContent="00:00",G.style.animation="",e==="break"?(j.style.backgroundColor="#fef9c3",G.style.color="#1e293b",X.textContent="หมดเวลาพักเบรคแล้ว"):(X.textContent="⏰ หมดเวลา!",Uo(),yo().then(()=>vo("mid")).catch(()=>{})))}R=requestAnimationFrame(ce)}R=requestAnimationFrame(ce)}const Xo="pp5_exam_docs_pending_class_id";async function Zo(e,t,o){var S,O;(S=document.getElementById("teacher-regrade-preview-modal"))==null||S.remove();const d=document.createElement("div");d.id="teacher-regrade-preview-modal",d.className="fixed inset-0 z-[240] flex items-center justify-center bg-black/55 p-4",d.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[88vh] flex flex-col overflow-hidden">
    <div class="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3">
      <div class="min-w-0">
        <p class="text-[11px] font-bold text-pink-600">📤 ส่งเข้าระบบแก้ค้างเก่า</p>
        <h3 class="mt-1 font-extrabold text-gray-800 truncate">กำลังตรวจสอบรายชื่อนักเรียน...</h3>
        <p class="text-xs text-gray-400 mt-1">${x(((O=e.master_subjects)==null?void 0:O.subject_name)??"")} · ห้อง ${x(e.class_name??"")}</p>
      </div>
      <button data-regrade-preview-close type="button" class="w-9 h-9 flex-shrink-0 rounded-xl border border-gray-200 text-gray-400 hover:text-gray-700">✕</button>
    </div>
    <div class="flex-1 overflow-y-auto p-5 text-center text-sm text-gray-400">กำลังคำนวณเกรดจากข้อมูลล่าสุด...</div>
  </div>`,document.body.appendChild(d);const _=()=>d.remove();d.querySelector("[data-regrade-preview-close]").addEventListener("click",_),d.addEventListener("click",f=>{f.target===d&&_()});try{const f=await ao(e.id);if(f.already_submitted||(t==null?void 0:t.status)==="submitted"){_(),T("ห้องเรียนนี้ส่งเข้าระบบแก้ค้างเก่าแล้ว","info");return}const u=Array.isArray(f.students)?f.students:[],N=d.querySelector(".flex-1");N.className="flex-1 overflow-y-auto p-5 space-y-4",N.innerHTML=`
      <div class="rounded-xl border ${u.length?"border-amber-200 bg-amber-50":"border-emerald-200 bg-emerald-50"} p-3">
        <p class="text-sm font-bold ${u.length?"text-amber-800":"text-emerald-800"}">
          ${u.length?`พบ ${u.length} คนที่มีผลการเรียนไม่ปกติ`:"ไม่พบผู้เรียนที่มีผลการเรียนไม่ปกติ"}
        </p>
        <p class="text-xs mt-1 ${u.length?"text-amber-700":"text-emerald-700"}">
          ระบบจะส่งสรุปของห้องนี้เข้าระบบแก้ค้างเก่า และบันทึกสถานะการส่งไว้ที่การ์ดวิชา
        </p>
      </div>
      ${u.length?`<div class="rounded-xl border border-gray-200 overflow-hidden">
        <div class="bg-gray-50 px-3 py-2 text-xs font-bold text-gray-600">รายชื่อนักเรียนที่ต้องตรวจสอบ</div>
        <div class="divide-y divide-gray-100 max-h-64 overflow-y-auto">
          ${u.map((R,V)=>`<div class="px-3 py-2.5 flex items-center justify-between gap-3 text-sm">
            <div class="min-w-0"><span class="text-xs text-gray-400 mr-2">${V+1}.</span><span class="font-semibold text-gray-800">${x(R.full_name??"ไม่ระบุชื่อ")}</span><span class="block ml-5 text-[11px] text-gray-400">รหัส ${x(R.student_code??"—")}</span></div>
            <span class="flex-shrink-0 px-2 py-1 rounded-lg text-xs font-bold ${R.special_result?"bg-orange-100 text-orange-700":"bg-red-100 text-red-700"}">${x(R.grade_failed_at??"0")}</span>
          </div>`).join("")}
        </div>
      </div>`:""}
      <div class="rounded-xl bg-blue-50 border border-blue-100 px-3 py-2.5 text-xs text-blue-800">
        ℹ️ การส่งจะใช้ข้อมูลเกรดล่าสุดจากฐานข้อมูล และจะไม่ส่งซ้ำรายการเดิม
      </div>
      <div class="flex gap-2 pt-1">
        <button data-regrade-preview-cancel type="button" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        <button data-regrade-preview-submit type="button" class="flex-1 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold">ยืนยันส่งข้อมูล</button>
      </div>`,N.querySelector("[data-regrade-preview-cancel]").addEventListener("click",_),N.querySelector("[data-regrade-preview-submit]").addEventListener("click",async R=>{const V=R.currentTarget;V.disabled=!0,V.textContent="กำลังส่งข้อมูล...";try{const C=await ro(e.id,[]);_(),T(`ส่งข้อมูลสำเร็จ ✅ พบ ${C.total_failing??u.length} คน · เพิ่มรายการใหม่ ${C.submitted??0} คน`,"success"),await(o==null?void 0:o(C))}catch(C){T("ส่งข้อมูลไม่สำเร็จ: "+ke(C),"error"),V.disabled=!1,V.textContent="ยืนยันส่งข้อมูล"}})}catch(f){d.querySelector(".flex-1").innerHTML=`<div class="text-center py-8"><p class="text-3xl mb-2">⚠️</p><p class="text-sm text-red-600">ตรวจสอบข้อมูลไม่สำเร็จ</p><p class="text-xs text-gray-400 mt-1">${x(ke(f))}</p><button data-regrade-preview-error-close type="button" class="mt-4 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600">ปิด</button></div>`,d.querySelector("[data-regrade-preview-error-close]").addEventListener("click",_)}}function sn(e){window._pendingExamDocClassId=String(e);try{sessionStorage.setItem(Xo,String(e))}catch{}if(typeof window._navTo=="function"){window._navTo("exam-docs");return}T("ไม่พบเมนูเอกสารช่วงสอบ กรุณาเปิดจากหน้าเมนครู","warning")}async function nn(e,t){var d,_,S,O,f;const o=(d=window._classCache)==null?void 0:d[t];if(o){tt("my-classes"),st("จัดการนักเรียน","class-students"),Fe(`<div class="flex justify-center py-12 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-sky-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลดรายชื่อนักเรียน...
  </div>`);try{const[u,N]=await Promise.all([$n(t),Ve().catch(()=>({}))]),R=`classRosterView_${t}`,V=localStorage.getItem(R)||"table",C=u.filter(c=>c.is_active).length,p=o.master_subjects??{},j=["AGM","AGMVOC"].includes(p.subject_group),G=p.subject_group==="ACDMVOC",X=N.showStudentHouseColor!=="false",ae=N.showStudentSportsShirtSize!=="false",te=["ข.ร.","ข.ส.","ม.ส.","ข.ป."],ce=c=>`
      <select data-special-enrollment="${c.enrollment_id}" onclick="event.stopPropagation()"
        class="border border-gray-200 rounded-lg px-1.5 py-1 text-xs bg-white text-gray-600">
        <option value="" ${c.special_result?"":"selected"}>ปกติ</option>
        ${te.map(a=>`<option value="${a}" ${c.special_result===a?"selected":""}>${a}</option>`).join("")}
      </select>`,I=c=>j?c.main_room||c.religion_room||"—":c.religion_room||c.main_room||"—",y=c=>`
      ${X?`<span class="inline-flex px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium">สี: ${x(c.house_color||"—")}</span>`:""}
      ${ae?`<span class="inline-flex px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[11px] font-medium">เสื้อ: ${x(c.sports_shirt_size||"—")}</span>`:""}`,m=(c,a="w-12 h-16")=>c.image_url?`<img src="${x(c.image_url)}" class="${a} rounded-2xl object-cover bg-gray-100 border border-gray-100 shadow-sm" loading="lazy" />`:`<div class="${a} rounded-2xl bg-sky-100 text-sky-700 border border-sky-100 shadow-sm flex items-center justify-center font-bold">${x((c.full_name||"?").trim().slice(0,1))}</div>`,P=u.map((c,a)=>`
      <tr class="student-status-target cursor-pointer transition ${c.is_active?"bg-white hover:bg-emerald-50/40":"bg-gray-50 text-gray-400 hover:bg-gray-100"}"
        data-enrollment-id="${c.enrollment_id}" data-next="${c.is_active?"false":"true"}" data-name="${x(c.full_name)}">
        <td class="px-3 py-2 text-center text-xs text-gray-400">${a+1}</td>
        <td class="px-3 py-2">${m(c)}</td>
        <td class="px-3 py-2 font-mono text-sm">${x(c.student_code)}</td>
        <td class="px-3 py-2">
          <p class="font-semibold text-gray-800 ${c.is_active?"":"line-through text-gray-400"}">${x(c.full_name)}</p>
          <p class="text-xs text-gray-400">${x(I(c))}</p>
          <div class="mt-1 flex flex-wrap gap-1">${y(c)}</div>
        </td>
        ${X?`<td class="px-3 py-2 text-center text-sm text-gray-600">${x(c.house_color||"—")}</td>`:""}
        ${ae?`<td class="px-3 py-2 text-center text-sm text-gray-600">${x(c.sports_shirt_size||"—")}</td>`:""}
        ${G?`<td class="px-3 py-2 text-center">${ce(c)}</td>`:""}
        <td class="px-3 py-2 text-center">
          <span class="inline-flex px-3 py-1 rounded-full text-xs font-semibold ${c.is_active?"bg-emerald-100 text-emerald-700":"bg-gray-200 text-gray-500"}">
            ${c.is_active?"กำลังเรียน":"ไม่เรียน"}
          </span>
        </td>
      </tr>`).join(""),L=u.map(c=>`
      <button type="button"
        class="student-status-target text-left rounded-2xl border p-4 transition ${c.is_active?"border-emerald-300 bg-white shadow-[0_0_0_3px_rgba(16,185,129,0.12),0_8px_20px_rgba(16,185,129,0.12)] hover:shadow-[0_0_0_4px_rgba(16,185,129,0.18),0_10px_24px_rgba(16,185,129,0.16)]":"border-gray-300 bg-gray-50 opacity-80 hover:opacity-100"}"
        data-enrollment-id="${c.enrollment_id}" data-next="${c.is_active?"false":"true"}" data-name="${x(c.full_name)}">
        <div class="flex items-start justify-between gap-3">
          ${m(c,"w-20 h-28")}
          <span class="px-2 py-1 rounded-full text-[11px] font-semibold ${c.is_active?"bg-emerald-100 text-emerald-700":"bg-gray-200 text-gray-500"}">
            ${c.is_active?"กำลังเรียน":"ไม่เรียน"}
          </span>
        </div>
        <p class="mt-3 font-bold text-gray-800 ${c.is_active?"":"line-through text-gray-400"}">${x(c.full_name)}</p>
        <p class="text-xs font-mono text-sky-700 mt-0.5">${x(c.student_code)}</p>
        <p class="text-xs text-gray-400 mt-0.5">${x(I(c))}</p>
        <div class="mt-2 flex flex-wrap gap-1">${y(c)}</div>
      </button>`).join("");Fe(`<div class="animate-fade">
      <div id="students-back-placeholder" class="hidden"></div>
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
        <div class="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="text-sm font-semibold text-gray-700">ทั้งหมด ${u.length} คน · กำลังเรียน ${C} คน</p>
            <p class="text-xs text-gray-400 mt-0.5">ปิดสถานะเมื่อนักเรียนออกกลางคัน ระบบจะไม่ดึงไปเช็คชื่อ/ใบรายชื่อ</p>
          </div>
          <div class="flex flex-wrap gap-2">
            <div class="inline-flex rounded-xl border border-gray-200 bg-gray-50 p-1">
              <button class="student-view-toggle px-2.5 py-1.5 rounded-lg text-xs font-semibold ${V==="table"?"bg-white text-sky-700 shadow":"text-gray-400"}" data-view="table" title="มุมมองตาราง">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M3 14h18M10 6h4M10 18h4M3 6h4M3 18h4M17 6h4M17 18h4"/></svg>
              </button>
              <button class="student-view-toggle px-2.5 py-1.5 rounded-lg text-xs font-semibold ${V==="grid"?"bg-white text-sky-700 shadow":"text-gray-400"}" data-view="grid" title="มุมมองกริด">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
              </button>
            </div>
            <button id="students-sync-enroll" class="px-3 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700" title="รีเฟรชรายชื่อนักเรียนในห้องนี้ตามข้อมูลล่าสุด">🔄 รีเฟรชรายชื่อ</button>
            <button id="students-add" class="px-3 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700">＋ เพิ่มนักเรียน</button>
            <button id="students-roster" class="px-3 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700">🖨️ สร้างใบรายชื่อ</button>
            <button id="students-print-qr" class="px-3 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700">🖨️ พิมพ์ QR Code</button>
          </div>
        </div>
        ${u.length?V==="grid"?`
          <div class="p-4 grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            ${L}
          </div>`:`
          <div class="overflow-auto">
            <table class="w-full text-sm">
              <thead class="bg-gray-50 text-gray-500">
                <tr>
                  <th class="px-3 py-2 text-center w-12">#</th>
                  <th class="px-3 py-2 text-left w-16">รูป</th>
                  <th class="px-3 py-2 text-left w-28">รหัส</th>
                  <th class="px-3 py-2 text-left">นักเรียน</th>
                  ${X?'<th class="px-3 py-2 text-center w-24">ประจำสี</th>':""}
                  ${ae?'<th class="px-3 py-2 text-center w-28">ไซด์เสื้อ</th>':""}
                  ${G?'<th class="px-3 py-2 text-center w-24">สถานะพิเศษ</th>':""}
                  <th class="px-3 py-2 text-center w-28">สถานะ</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-50">${P}</tbody>
            </table>
          </div>`:`
          <div class="p-12 text-center text-gray-400">
            <p class="text-4xl mb-3">👥</p>
            <p class="font-medium">ยังไม่มีนักเรียนในรายวิชานี้</p>
          </div>`}
      </div>
    </div>`);const q=()=>{var c;return((c=window._loadClassTab)==null?void 0:c.call(window,"students"))??window._openStudentManager(t)};document.querySelectorAll("[data-special-enrollment]").forEach(c=>{c.addEventListener("change",async()=>{try{await kn(c.dataset.specialEnrollment,c.value),T("บันทึกสถานะพิเศษแล้ว","success")}catch(a){T("บันทึกไม่สำเร็จ: "+ke(a),"error")}})}),(_=document.getElementById("students-roster"))==null||_.addEventListener("click",()=>window._openRosterPicker(t)),(S=document.getElementById("students-print-qr"))==null||S.addEventListener("click",()=>{window._pendingQRClassId=t,window._navTo("student-qr-print")}),(O=document.getElementById("students-sync-enroll"))==null||O.addEventListener("click",async c=>{var D;const a=c.currentTarget,v=a.textContent;a.disabled=!0,a.textContent="กำลังรีเฟรช...";try{await Sn(),T("รีเฟรชรายชื่อสำเร็จ","success"),((D=window._loadClassTab)==null?void 0:D.call(window,"students"))??window._openStudentManager(t)}catch{T("รีเฟรชไม่สำเร็จ","error"),a.disabled=!1,a.textContent=v}}),document.querySelectorAll(".student-view-toggle").forEach(c=>{c.addEventListener("click",()=>{localStorage.setItem(R,c.dataset.view),q()})}),document.querySelectorAll(".student-status-target").forEach(c=>{c.addEventListener("click",()=>{var W;const a=c.dataset.next==="true",v=c.dataset.name||"นักเรียน";(W=document.getElementById("student-status-confirm"))==null||W.remove();const D=document.createElement("div");D.id="student-status-confirm",D.className="fixed inset-0 z-[95] bg-white flex flex-col",a?D.innerHTML=`<div class="flex-1 flex items-center justify-center p-6">
            <div class="w-full max-w-md text-center">
              <div class="mx-auto mb-5 w-20 h-20 rounded-full flex items-center justify-center text-4xl bg-emerald-100 text-emerald-700">
                ✓
              </div>
              <h3 class="text-2xl font-bold text-gray-800">เปิดสถานะกำลังเรียน?</h3>
              <p class="mt-3 text-gray-500">${x(v)}</p>
              <p class="mt-2 text-sm text-gray-400">นักเรียนจะกลับมาอยู่ในเช็คชื่อ/ใบรายชื่อของรายวิชานี้</p>
              <div class="mt-8 grid grid-cols-2 gap-3">
                <button id="student-status-cancel" class="py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50">ยกเลิก</button>
                <button id="student-status-ok" class="py-3 rounded-xl text-white font-semibold bg-emerald-600 hover:bg-emerald-700">ยืนยัน</button>
              </div>
            </div>
          </div>`:D.innerHTML=`<div class="flex-1 flex items-center justify-center p-6">
            <div class="w-full max-w-md text-center">
              <div class="mx-auto mb-5 w-20 h-20 rounded-full flex items-center justify-center text-4xl bg-red-50 text-red-500 border border-red-100 shadow-sm">
                🗑️
              </div>
              <h3 class="text-2xl font-bold text-gray-900">ลบนักเรียนออกจากห้องเรียนนี้?</h3>
              <p class="mt-3 text-gray-800 font-semibold text-lg">${x(v)}</p>
              <p class="mt-2 text-sm text-gray-400">นักเรียนจะถูกลบออกจากรายวิชานี้ และระบบซิงก์หรือปุ่มรีเฟรชจะไม่เพิ่มกลับมาอีก<br/>หากต้องการนำกลับ สามารถใช้ปุ่ม “เพิ่มนักเรียน” ได้ภายหลัง</p>
              <div class="mt-8 grid grid-cols-2 gap-3">
                <button id="student-status-cancel" class="py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50">ยกเลิก</button>
                <button id="student-status-ok" class="py-3 rounded-xl text-white font-semibold bg-red-600 hover:bg-red-700">ยืนยันการลบ</button>
              </div>
            </div>
          </div>`,document.body.appendChild(D),D.querySelector("#student-status-cancel").addEventListener("click",()=>D.remove()),D.querySelector("#student-status-ok").addEventListener("click",async()=>{try{a?(await En(c.dataset.enrollmentId,!0),T("เปิดสถานะกำลังเรียนแล้ว","success")):(await Ln(c.dataset.enrollmentId),T("ลบนักเรียนออกจากห้องเรียนนี้แล้ว","success")),D.remove(),q()}catch(Y){T("ดำเนินการไม่สำเร็จ: "+ke(Y),"error")}})})}),(f=document.getElementById("students-add"))==null||f.addEventListener("click",()=>{var h;(h=document.getElementById("add-student-modal"))==null||h.remove();const c=document.createElement("div");c.id="add-student-modal",c.className="fixed inset-0 z-[90] bg-white flex flex-col animate-fade",c.innerHTML=`
        <div class="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h3 class="text-xl font-bold text-gray-800">เพิ่มนักเรียนเข้ารายวิชา (หลายคน)</h3>
            <p class="text-xs text-gray-500 mt-1">${x(p.subject_name||"")} · ${x(o.class_name||"")}</p>
          </div>
          <button id="add-student-close" class="px-5 py-2.5 bg-sky-600 text-white rounded-xl text-sm font-semibold hover:bg-sky-700 shadow transition">เสร็จสิ้น</button>
        </div>
        <div class="flex-1 overflow-auto p-5 max-w-2xl w-full mx-auto space-y-6">
          <div class="bg-gray-50 border border-gray-200 rounded-3xl p-6">
            <label class="block text-sm font-bold text-gray-700 mb-2">ยิงบาร์โค้ด หรือกรอกรหัสนักเรียนเพื่อเพิ่มทันที</label>
            <div class="flex gap-2">
              <input id="add-student-code" class="${Ze} text-lg font-mono flex-1 bg-white" placeholder="กรอกรหัสแล้วกด Enter" autocomplete="off" autofocus />
              <button id="add-student-search-btn" class="px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 shadow-sm transition">เพิ่ม</button>
            </div>
            <div id="add-student-status" class="mt-3 text-sm"></div>
          </div>
          
          <!-- รายชื่อนักเรียนที่เพิ่งเพิ่มเข้ามา -->
          <div class="border-t border-gray-100 pt-4">
            <h4 class="text-sm font-bold text-gray-700 mb-3">นักเรียนที่เพิ่มสำเร็จในรอบนี้ (<span id="added-count">0</span> คน)</h4>
            <div id="added-students-list" class="space-y-2">
              <p class="text-xs text-gray-400 italic">ยังไม่มีการเพิ่มในรอบนี้</p>
            </div>
          </div>
        </div>`,document.body.appendChild(c);const a=c.querySelector("#add-student-code"),v=c.querySelector("#add-student-search-btn"),D=c.querySelector("#add-student-status"),W=c.querySelector("#added-students-list"),Y=c.querySelector("#added-count");let s=[];function l(){if(Y.textContent=s.length,!s.length){W.innerHTML='<p class="text-xs text-gray-400 italic">ยังไม่มีการเพิ่มในรอบนี้</p>';return}W.innerHTML=s.map((E,Z)=>`
          <div class="flex items-center gap-3 p-3 bg-emerald-50/50 border border-emerald-100 rounded-2xl animate-fade">
            <span class="text-xs font-bold text-emerald-600 bg-emerald-100 w-5 h-5 flex items-center justify-center rounded-full">${s.length-Z}</span>
            <div class="flex-1">
              <p class="text-sm font-bold text-gray-800">${x(E.full_name)}</p>
              <p class="text-xs font-mono text-gray-500">${x(E.student_code)} · ${x(I(E))}</p>
            </div>
            <span class="text-xs text-emerald-600 font-bold">✓ เพิ่มแล้ว</span>
          </div>
        `).join("")}const r=async()=>{const E=a.value.trim();if(E){D.innerHTML='<span class="text-gray-400">กำลังค้นหาและเพิ่ม...</span>',a.disabled=!0,v.disabled=!0;try{const Z=await Cn(E);if(!Z){D.innerHTML='<span class="text-red-500 font-medium">⚠️ ไม่พบนักเรียนรหัสนี้</span>';return}await qn(t,Z.id),s.unshift(Z),l(),D.innerHTML=`<span class="text-emerald-600 font-medium">✓ เพิ่ม ${x(Z.full_name)} สำเร็จ!</span>`,a.value=""}catch(Z){D.innerHTML=`<span class="text-red-500 font-medium">⚠️ ${Z.message||"เกิดข้อผิดพลาด"}</span>`}finally{a.disabled=!1,v.disabled=!1,a.focus()}}};c.querySelector("#add-student-close").addEventListener("click",()=>{c.remove(),q()}),v.addEventListener("click",r),a.addEventListener("keydown",E=>{E.key==="Enter"&&(E.preventDefault(),r())}),setTimeout(()=>a.focus(),50)})}catch(u){T("โหลดรายชื่อนักเรียนไม่สำเร็จ: "+ke(u),"error"),Je(e)}}}async function Je(e){var t;if(tt("my-classes"),st("ห้องเรียนของฉัน","classes"),!(e!=null&&e.id)){Fe(`<div class="max-w-md mx-auto text-center py-16 text-gray-400">
      <p class="text-4xl mb-3">⚠️</p>
      <p class="font-medium text-gray-600">ไม่พบข้อมูลครู กรุณาลองรีเฟรชหน้าใหม่</p>
    </div>`);return}Fe(`<div class="flex justify-center py-12 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-emerald-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);try{const[o,d,_,S,O]=await Promise.all([Ht((e==null?void 0:e.id)??null),Ve().catch(()=>({})),e!=null&&e.id?ns(e.id).catch(()=>[]):Promise.resolve([]),Rs().catch(()=>[]),so().catch(()=>({}))]),f=Object.fromEntries(S.map(s=>[s.id,s])),u=parseInt(d.academicYear??2568),N=parseInt(d.semester??1),[R,V,C]=await Promise.all([e!=null&&e.id?gt(e.id,u,N).catch(()=>[]):Promise.resolve([]),e!=null&&e.id?ss(e.id).catch(()=>[]):Promise.resolve([]),Dt().catch(()=>[])]),p={};V.forEach(s=>{p[s.class_id]||(p[s.class_id]=[]),p[s.class_id].push(s.teacher_schedule_id)});const j=Object.fromEntries(R.map(s=>[s.id,s])),G=Object.fromEntries(C.map(s=>[s.period_no,s])),X=Object.fromEntries((_??[]).map(s=>[s.room_key,s.color_hex])),ae=s=>s.academic_year==null||+s.academic_year===u&&+s.semester===N,te=o.filter(ae),ce=no(O),I=ce?await oo(te.map(s=>s.id)).catch(()=>[]):[],y=new Map((I??[]).map(s=>[Number(s.class_id),s])),m=te.map(s=>s.id).filter(Boolean),P=[...new Set(te.map(s=>{var l;return s.course_id??((l=s.master_subjects)==null?void 0:l.id)}).filter(Boolean))],L=wo(d.semester_start),[q,c]=await Promise.all([m.length?(async()=>{const s=[];for(let r=0;;r+=1e3){const{data:h,error:E}=await _t.from("class_students").select("class_id").in("class_id",m).range(r,r+1e3-1);if(E)throw E;if(s.push(...h??[]),(h??[]).length<1e3)break}return s})().catch(s=>(console.warn("[renderMyClasses] โหลดจำนวนนักเรียนไม่สำเร็จ",s),[])):Promise.resolve([]),P.length?_t.from("course_syllabus_items").select("course_id, week_start, week_end, topic, source_json").in("course_id",P).order("week_start",{ascending:!0}).then(({data:s,error:l})=>{if(l)throw l;return s??[]}).catch(s=>(console.warn("[renderMyClasses] โหลดกำหนดการสอนไม่สำเร็จ",s),[])):Promise.resolve([])]),a=q.reduce((s,l)=>(s[l.class_id]=(s[l.class_id]||0)+1,s),{}),v=new Map;c.forEach(s=>{v.has(s.course_id)||v.set(s.course_id,[]),v.get(s.course_id).push(s)}),window._classCache=Object.fromEntries(te.map(s=>[s.id,s])),window._classesFlat=te;const D=new Map;te.forEach(s=>{const l=s.master_subjects??{},r=[s.course_id??l.id??"",l.subject_code??"",l.subject_name??"",l.subject_group??""],h=r.some(Boolean)?r.join("|"):`class-${s.id}`;D.has(h)||D.set(h,{key:h,masterSubject:l,classes:[]}),D.get(h).classes.push(s)});const W=[...D.values()].map(s=>({...s,classes:s.classes.sort((l,r)=>{const h=vt(l.id,p,j,G),E=vt(r.id,p,j,G);return h!==E?h-E:String(l.class_name??"").localeCompare(String(r.class_name??""),"th")})})).sort((s,l)=>{var E,Z;const r=Math.min(...s.classes.map(Q=>vt(Q.id,p,j,G))),h=Math.min(...l.classes.map(Q=>vt(Q.id,p,j,G)));return r!==1/0&&h!==1/0&&r!==h?r-h:String(((E=s.masterSubject)==null?void 0:E.subject_name)??"").localeCompare(String(((Z=l.masterSubject)==null?void 0:Z.subject_name)??""),"th")});Fe(`<div class="animate-fade">
      ${te.length?`
      <div class="space-y-5">
        ${W.map(s=>{const l=s.masterSubject??{};return`
          <section class="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
            <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-mono rounded-full">${l.subject_code??"—"}</span>
                  <h3 class="font-bold text-gray-800 text-base">${l.subject_name??"—"}</h3>
                </div>
                <p class="text-xs text-gray-400 mt-1">${s.classes.length} ห้องเรียนในคอร์สนี้</p>
              </div>
              <div class="flex-shrink-0 w-20 h-20 -mr-1 -mb-2 rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 flex items-end justify-end p-1 text-6xl drop-shadow-sm overflow-visible" aria-label="ไอคอนประจำวิชา">${ys(l,d,"max-w-full max-h-full object-contain")}</div>
            </div>
            <div class="grid gap-3 p-4" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));">
        ${s.classes.map(r=>{var re,ye,F;const h=r.master_subjects,E=Xt(d,r),Z=["AGM","AGMVOC"].includes(h==null?void 0:h.subject_group),Q={teacherId:e==null?void 0:e.id,className:r.class_name,subjectName:h==null?void 0:h.subject_name,fallbackId:r.id},n=$t(Q,X);window._classColorCache||(window._classColorCache={}),window._classColorCache[r.id]=n;const U=Z?{text:"กลุ่มวิชาศาสนา",cls:"bg-amber-50 text-amber-700"}:r.skill_group?{text:`กลุ่มทักษะ: ${r.skill_group}`,cls:"bg-blue-50 text-blue-700"}:null,H=r.classroom_id?f[r.classroom_id]:null,i=vt(r.id,p,j,G),g=r.course_id??(h==null?void 0:h.id),M=(v.get(g)??[]).find(k=>{var de;const ee=((de=k.source_json)==null?void 0:de.week_type)??"teaching";return L>0&&L>=Number(k.week_start)&&L<=Number(k.week_end??k.week_start)&&ee!=="break"}),b=(re=M==null?void 0:M.topic)==null?void 0:re.trim(),$=(()=>{if(!(p[r.id]??[]).length)return`<button onclick="event.stopPropagation();window._openCombinedEdit(${r.id},'schedule')"
                class="text-[11px] text-indigo-500 hover:text-indigo-700 font-medium hover:underline transition">🔗 เชื่อมตารางสอน</button>`;if(i===1/0)return'<span class="text-[11px] text-gray-400">📅 ไม่พบข้อมูลตาราง</span>';if(i<=0)return'<span class="text-[11px] text-emerald-600 font-semibold">🟢 กำลังสอนอยู่</span>';if(i<60)return`<span class="text-[11px] text-emerald-600">⏱ สอนในอีก ${Math.round(i)} นาที</span>`;const k=Math.floor(i/60),ee=Math.round(i%60);return k<24?`<span class="text-[11px] text-blue-600">⏱ สอนในอีก ${k} ชม. ${ee} นาที</span>`:`<span class="text-[11px] text-gray-500">⏱ สอนในอีก ${Math.floor(k/24)} วัน</span>`})(),ie=ce?y.get(Number(r.id)):null,oe=ce?(ie==null?void 0:ie.status)==="submitted"?`<div class="mt-3 pt-2.5 border-t border-white/60 flex items-center justify-between gap-2">
                  <span class="text-[11px] font-semibold text-emerald-700">✅ ส่งแก้ค้างเก่าแล้ว${ie.submitted_at?` · ${new Date(ie.submitted_at).toLocaleDateString("th-TH")}`:""}</span>
                  <span class="text-[10px] text-gray-400">${Number(ie.failing_count??0)} คน</span>
                </div>`:`<div class="mt-3 pt-2.5 border-t border-white/60 flex items-center justify-between gap-2">
                  <span class="text-[11px] font-semibold text-amber-700">⏳ ยังไม่ส่งแก้ค้างเก่า</span>
                  <button type="button" data-card-regrade-submit="${r.id}" class="px-2.5 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 text-white text-[10px] font-bold shadow-sm" onclick="event.stopPropagation()">📤 ส่งข้อมูล</button>
                </div>`:"";return`
          <div class="relative overflow-hidden rounded-2xl border shadow-sm hover:shadow-md transition cursor-pointer group"
               style="background:${n.soft}; border-color:${n.border}"
               onclick="window._openClassDetail(${r.id})">
            <div class="relative p-4">
              <div class="pointer-events-none absolute right-3 bottom-3 w-20 h-20 flex items-end justify-end text-6xl opacity-75 drop-shadow-md" aria-label="ไอคอนประจำวิชา">${ys(h,d,"max-w-full max-h-full object-contain")}</div>
              <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div class="w-full min-w-0 sm:flex-1 sm:pr-20">
                  <div class="flex items-center gap-1.5 mb-1.5 flex-wrap">
                    <span class="px-2 py-0.5 bg-white/80 text-emerald-700 text-xs font-mono rounded-full">${(h==null?void 0:h.subject_code)??"—"}</span>
                    ${(h==null?void 0:h.credit)!=null?`<span class="px-2 py-0.5 bg-white/80 text-gray-500 text-xs rounded-full">${h.credit} หน่วยกิต</span>`:""}
                    ${U?`<span class="px-2 py-0.5 ${U.cls} text-xs rounded-full">${U.text}</span>`:""}
                    ${r.google_sheet_id?'<span class="px-2 py-0.5 bg-white/80 text-green-700 text-xs rounded-full">✓ Sheet</span>':""}
                  </div>
                  <h3 class="break-words font-bold text-gray-800 text-base" style="overflow-wrap:anywhere">${(h==null?void 0:h.subject_name)??"—"}</h3>
                  <p class="break-words text-sm text-gray-500 mt-0.5">ห้อง: <span class="font-semibold" style="color:${n.text};overflow-wrap:anywhere">${r.class_name}</span>
                    ${H?`<span class="ml-2 text-[11px] text-gray-400">📍 ${H.building} ${H.room_number}</span>`:""}
                  </p>
                  <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500">
                    <span>👥 นักเรียน ${a[r.id]??0} คน</span>
                    ${b?`<span class="min-w-0 truncate" title="${x(b)}">📘 สัปดาห์ ${L}: ${x(b)}</span>`:L>0?`<span class="text-gray-400">📘 ยังไม่มีหัวข้อสัปดาห์ ${L}</span>`:""}
                  </div>
                </div>
                <div class="flex flex-wrap items-start justify-end gap-1 self-end flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity sm:self-start">
                  <button onclick="event.stopPropagation();window._openClassDashboard(${r.id})"
                    class="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-white/70 rounded-lg transition text-sm" title="Dashboard ห้องเรียน">📈</button>
                  <button onclick="event.stopPropagation();window._openExamDocsForClass(${r.id})"
                    class="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-white/70 rounded-lg transition text-sm" title="เอกสารสอบ">🧾</button>
                  <button onclick="event.stopPropagation();window._copyClass(${r.id},'${((ye=r.class_name)==null?void 0:ye.replace(/'/g,"\\'"))||""}')"
                    class="p-1.5 text-gray-400 hover:text-violet-600 hover:bg-white/70 rounded-lg transition text-sm" title="ทำสำเนาห้องเรียน">📋</button>
                  <button onclick="event.stopPropagation();window._openCombinedEdit(${r.id})"
                    class="p-1.5 text-gray-500 hover:text-indigo-600 hover:bg-white/70 rounded-lg transition text-sm" title="แก้ไข">✏️</button>
                  <button onclick="event.stopPropagation();window._deleteClass(${r.id},'${((F=r.class_name)==null?void 0:F.replace(/'/g,"\\'"))||""}')"
                    class="p-1.5 text-red-300 hover:text-red-500 hover:bg-white/70 rounded-lg transition text-sm" title="ลบ">🗑️</button>
                </div>
              </div>
              <div class="mt-3 pt-2.5 border-t border-white/60 flex items-center justify-between gap-2">
                ${$}
                <button type="button" onclick="event.stopPropagation();window._openSmartClassroom(${r.id})"
                  class="flex-shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-white shadow-sm hover:brightness-105 transition"
                  style="background:linear-gradient(135deg,#a9781a,#e6c988);">👑 Smart Classroom</button>
              </div>
              ${oe}
            </div>
          </div>`}).join("")}
            </div>
          </section>`}).join("")}
    </div>`:`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-16 text-center text-gray-400">
        <p class="text-4xl mb-3">🏫</p>
        <p class="font-medium">ยังไม่มีห้องเรียน</p>
        <p class="text-xs mt-1">ไปที่ "คอร์สวิชาของฉัน" แล้วกด "＋ห้อง"</p>
      </div>`}
    </div>`),document.querySelectorAll("[data-card-regrade-submit]").forEach(s=>{s.addEventListener("click",()=>{var r;const l=(r=window._classCache)==null?void 0:r[Number(s.dataset.cardRegradeSubmit)];l&&Zo(l,y.get(Number(l.id)),()=>Je(e))})}),window._openPP5Doc=s=>Vs(s),window._openExamDocsForClass=s=>sn(s),window._openClassDetail=s=>is(e,s,{classes:o,scheduleMap:j,linksByClass:p,periodMap:G,classrooms:S,copyCfg:d}),window._openSmartClassroom=s=>{Pe(()=>import("./teacher-views-smart-classroom-GeugxM8L.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33])).then(l=>l.renderSmartClassroom(e,s))},window._openClassDashboard=async s=>{var h;const l=(h=window._classCache)==null?void 0:h[s];if(!l)return;const{openClassDashboard:r}=await Pe(async()=>{const{openClassDashboard:E}=await import("./teacher-views-dashboard-DcALSkxk.js");return{openClassDashboard:E}},__vite__mapDeps([24,2,3,4,5]));r(s,l,window._pp5DonorTierIndex??0,window._pp5SystemCfg??{})},window._openCombinedEdit=(s,l="info")=>{var h;const r=(h=window._classCache)==null?void 0:h[s];r&&rn(e,r,S,R,p,G,j,()=>Je(e),l)},window._assignClassroom=s=>{var Q,n,U;const l=(Q=window._classCache)==null?void 0:Q[s];if(!l)return;const r=[...new Set(S.map(H=>H.building))];(n=document.getElementById("assign-room-modal"))==null||n.remove();const h=document.createElement("div");h.id="assign-room-modal",h.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4",h.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
          <h3 class="font-bold text-gray-800 mb-1">📍 ระบุห้องสอน</h3>
          <p class="text-xs text-gray-400 mb-4">${l.class_name} · ${((U=l.master_subjects)==null?void 0:U.subject_name)??""}</p>
          <div class="space-y-3">
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">อาคาร</label>
              <select id="arm-building" class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white">
                <option value="">— เลือกอาคาร —</option>
                ${r.map(H=>`<option value="${H}">${H}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-gray-600 mb-1">ห้อง</label>
              <select id="arm-room" class="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white">
                <option value="">— เลือกอาคารก่อน —</option>
              </select>
            </div>
            <div class="flex gap-3 pt-1">
              <button id="arm-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="arm-save" class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">บันทึก</button>
            </div>
          </div>
        </div>`,document.body.appendChild(h);const E=h.querySelector("#arm-building"),Z=h.querySelector("#arm-room");if(l.classroom_id&&f[l.classroom_id]){const H=f[l.classroom_id];E.value=H.building,E.dispatchEvent(new Event("change"))}E.addEventListener("change",()=>{const H=E.value,i=S.filter(g=>g.building===H);Z.innerHTML='<option value="">— เลือกห้อง —</option>'+i.map(g=>{const M=g.name?`${g.room_number} — ${g.name}`:g.room_number,b=g.id===l.classroom_id?"selected":"";return`<option value="${g.id}" ${b}>${M}</option>`}).join("")}),h.querySelector("#arm-cancel").addEventListener("click",()=>h.remove()),h.querySelector("#arm-save").addEventListener("click",async()=>{var g;const H=h.querySelector("#arm-save"),i=Z.value?parseInt(Z.value):null;H.disabled=!0,H.textContent="⏳";try{await Os(s,i),(g=window._classCache)!=null&&g[s]&&(window._classCache[s].classroom_id=i),T("บันทึกห้องสอนแล้ว ✅","success"),h.remove(),Je(e)}catch(M){T("บันทึกไม่สำเร็จ: "+ke(M),"error"),H.disabled=!1,H.textContent="บันทึก"}})},window._openAttendance=s=>{var r;const l=(r=window._classCache)==null?void 0:r[s];l&&as(e,l)},window._openGrades=s=>{var r;const l=(r=window._classCache)==null?void 0:r[s];l&&os(e,l)},window._openScoreCols=(s,l)=>{var h;const r=(h=window._classCache)==null?void 0:h[s];Io(e,s,l,r)},window._editClass=s=>{var r;const l=(r=window._classCache)==null?void 0:r[s];l&&To(e,l)},window._deleteClass=async(s,l)=>{if(await Ot({title:`ลบห้องเรียน "${l}"?`,message:"การลบห้องเรียนจะไม่สามารถย้อนกลับได้",detail:"ข้อมูลนักเรียน รายชื่อ เช็คชื่อ และคะแนนทั้งหมดในห้องนี้จะถูกลบถาวร",confirmText:"ลบห้องเรียน"}))try{await Ps(s),T(`ลบ "${l}" แล้ว`,"success"),Je(e)}catch(h){T("ลบไม่สำเร็จ: "+ke(h),"error")}},window._copyClass=s=>{var E;const l=(E=window._classCache)==null?void 0:E[s];if(!l)return;const r=l.master_subjects??{},h={id:l.course_id,subject_name:r.subject_name??"—",subject_code:r.subject_code??"",credit:r.credit??"",grade_level:r.grade_level??"",dept:r.dept??l.dept??"",subject_group:r.subject_group??""};Mo(e,h,{cloneFrom:s,srcSkill:l.skill_group??""})};const Y=async(s,l,r="landscape",h="all")=>{try{const[E,Z,Q]=await Promise.all([Ve().catch(()=>({})),ct(s.id),l==="score"?dt(s.id):Promise.resolve([])]),n=h==="ชาย"||h==="หญิง"?h:"ทั้งหมด",U=n==="ทั้งหมด"?Z:Z.filter(w=>String(w.gender||"").trim()===n);if(!U.length){T(`ไม่พบนักเรียน${n==="ทั้งหมด"?"":n}ในห้องนี้`,"warning");return}const H=s.master_subjects??{},i=["ACDMVOC","AGMVOC"].includes(H.subject_group),g=i?E.porworCollegeName||E.samaiSchoolName||"โรงเรียน":E.samaiSchoolName||E.porworCollegeName||"โรงเรียน",M=i?E.porworLogoBwUrl||E.porworLogoUrl||E.samaiLogoBwUrl||E.samaiLogoUrl||"":E.samaiLogoBwUrl||E.samaiLogoUrl||E.porworLogoBwUrl||E.porworLogoUrl||"",b=await _o(M),$=l==="score"?"ใบรายชื่อนักเรียนสำหรับบันทึกคะแนน":"ใบรายชื่อนักเรียนสำหรับเช็คชื่อ",ie=r!=="portrait",oe=ie?"297mm":"210mm",re=ie?"210mm":"297mm",ye=Q.map(w=>{const ne=w.assignment_name||"-";return`
          <th class="score-col ${ne.length>8||Q.length>(ie?10:6)?"long":""}">
            <div class="score-label" title="${x(ne)}">${x(ne)}</div>
            <small>/${x(w.max_score??"")}</small>
          </th>`}).join(""),F=Q.map(()=>'<td class="score-cell"></td>').join(""),k=Array.from({length:12},(w,ne)=>`<th class="check-col">${ne+1}</th>`).join(""),ee=Array.from({length:12},()=>'<td class="check-cell"></td>').join(""),de=U.map((w,ne)=>`
          <tr>
            <td class="no">${ne+1}</td>
            <td class="code">${x(w.student_code)}</td>
            <td class="name">${x(w.full_name)}</td>
            ${l==="score"?F:ee}
            <td class="note"></td>
          </tr>`).join(""),K=`<!doctype html>
<html lang="th">
<head>
  <meta charset="utf-8" />
  <title>${x($)} - ${x(H.subject_name||"")}</title>
  <style>
    @page { size: A4 ${ie?"landscape":"portrait"}; margin: 10mm; }
    * { box-sizing: border-box; }
    body { font-family: "Sarabun", "TH Sarabun New", Arial, sans-serif; color: #111827; margin: 0; background: #f3f4f6; }
    .page { width: ${oe}; min-height: ${re}; margin: 12px auto; padding: 10mm; background: white; }
    .header { display: grid; grid-template-columns: 70px 1fr 150px; align-items: center; gap: 12px; margin-bottom: 10px; }
    .logo-wrap { width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; background: transparent; }
    .logo { width: 58px; height: 58px; object-fit: contain; filter: grayscale(1) contrast(1.18); }
    .school { text-align: center; line-height: 1.3; }
    .school h1 { margin: 0; font-size: 20px; }
    .school h2 { margin: 3px 0 0; font-size: 16px; font-weight: 700; }
    .meta { font-size: 12px; line-height: 1.7; }
    .meta strong { display: inline-block; min-width: 66px; }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: ${ie?"11px":"10px"}; }
    th, td { border: 1px solid #111827; padding: 3px 4px; vertical-align: middle; }
    th { background: #f3f4f6; font-weight: 700; text-align: center; }
    .no { width: 28px; text-align: center; }
    .code { width: 62px; text-align: center; font-family: monospace; }
    .name { width: ${ie?"150px":"120px"}; }
    .check-col, .check-cell { width: ${ie?"34px":"24px"}; height: 22px; text-align: center; }
    .score-col, .score-cell { width: ${ie?"58px":"42px"}; text-align: center; }
    .score-col { height: 46px; vertical-align: bottom; }
    .score-label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.15; }
    .score-col.long { height: 72px; padding: 2px 1px; }
    .score-col.long .score-label {
      width: 66px;
      max-width: 66px;
      margin: 0 auto 2px;
      transform: rotate(-28deg);
      transform-origin: 50% 100%;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .score-col small { display: block; color: #6b7280; font-weight: 400; }
    .note { width: 70px; }
    .signature { display: flex; justify-content: flex-end; margin-top: 18px; font-size: 12px; }
    .signature div { width: 220px; text-align: center; line-height: 2; }
    @media print {
      body { background: white; }
      .page { margin: 0; box-shadow: none; width: auto; min-height: auto; padding: 0; }
    }
  </style>
</head>
<body>
  <main class="page">
    <section class="header">
      <div class="logo-wrap">${b?`<img class="logo" src="${x(b)}" />`:""}</div>
      <div class="school">
        <h1>${x(g)}</h1>
        <h2>${x($)}${n==="ทั้งหมด"?"":` (${x(n)})`}</h2>
      </div>
      <div class="meta">
        <div><strong>ภาคเรียน</strong> ${x(E.semester||"")}/${x(E.academicYear||"")}</div>
        <div><strong>ห้อง</strong> ${x(s.class_name||"")}</div>
        <div><strong>รายชื่อ</strong> ${x(n)}</div>
        <div><strong>จำนวน</strong> ${U.length} คน</div>
      </div>
    </section>
    <section class="meta" style="margin-bottom:8px">
      <div><strong>รายวิชา</strong> ${x(H.subject_name||"")}</div>
      <div><strong>รหัสวิชา</strong> ${x(H.subject_code||"")}</div>
      <div><strong>ครูผู้สอน</strong> ${x((e==null?void 0:e.full_name)||"")}</div>
    </section>
    <table>
      <thead>
        <tr>
          <th class="no">#</th>
          <th class="code">รหัส</th>
          <th class="name">ชื่อ-นามสกุล</th>
          ${l==="score"?ye:k}
          <th class="note">หมายเหตุ</th>
        </tr>
      </thead>
      <tbody>${de}</tbody>
    </table>
    <section class="signature">
      <div>
        ลงชื่อ ........................................ ครูผู้สอน<br />
        (${x((e==null?void 0:e.full_name)||"")})
      </div>
    </section>
  </main>
</body>
</html>`;lo(K)}catch(E){T("สร้างใบรายชื่อไม่สำเร็จ: "+ke(E),"error")}};window._openRosterPicker=s=>{var Z,Q,n;const l=(Z=window._classCache)==null?void 0:Z[s];if(!l)return;(Q=document.getElementById("roster-picker-modal"))==null||Q.remove();const r=document.createElement("div");r.id="roster-picker-modal",r.className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40",r.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <h3 class="font-bold text-gray-800 text-base mb-1">สร้างใบรายชื่อ</h3>
        <p class="text-xs text-gray-400 mb-4">${x(((n=l.master_subjects)==null?void 0:n.subject_name)||"")} · ${x(l.class_name||"")}</p>
        <div class="mb-4 rounded-xl border border-gray-100 bg-gray-50 p-3">
          <p class="text-xs font-semibold text-gray-500 mb-2">แนวหน้ากระดาษ</p>
          <div class="grid grid-cols-2 gap-2">
            <label class="cursor-pointer">
              <input class="hidden roster-orientation" type="radio" name="roster-orientation" value="portrait" />
              <span class="roster-orientation-card block text-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-600">แนวตั้ง</span>
            </label>
            <label class="cursor-pointer">
              <input class="hidden roster-orientation" type="radio" name="roster-orientation" value="landscape" checked />
              <span class="roster-orientation-card block text-center rounded-lg border border-indigo-500 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700">แนวนอน</span>
            </label>
          </div>
        </div>
        <div class="mb-4 rounded-xl border border-gray-100 bg-gray-50 p-3">
          <p class="text-xs font-semibold text-gray-500 mb-2">รายชื่อนักเรียนที่ต้องการพิมพ์</p>
          <div class="grid grid-cols-3 gap-2">
            <label class="cursor-pointer">
              <input class="hidden roster-gender" type="radio" name="roster-gender" value="all" checked />
              <span class="roster-gender-card block text-center rounded-lg border border-violet-500 bg-violet-50 px-2 py-2 text-sm font-semibold text-violet-700">ทั้งหมด</span>
            </label>
            <label class="cursor-pointer">
              <input class="hidden roster-gender" type="radio" name="roster-gender" value="ชาย" />
              <span class="roster-gender-card block text-center rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm font-semibold text-gray-600">ชาย</span>
            </label>
            <label class="cursor-pointer">
              <input class="hidden roster-gender" type="radio" name="roster-gender" value="หญิง" />
              <span class="roster-gender-card block text-center rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm font-semibold text-gray-600">หญิง</span>
            </label>
          </div>
        </div>
        <div class="grid gap-3">
          <button id="btn-roster-att" class="py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700">✅ สร้างใบเช็คชื่อ</button>
          <button id="btn-roster-score" class="py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">📝 สร้างใบบันทึกคะแนน</button>
          <button id="btn-roster-close" class="py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        </div>
      </div>`,document.body.appendChild(r);const h=()=>{var U;return((U=r.querySelector(".roster-orientation:checked"))==null?void 0:U.value)||"landscape"},E=()=>{var U;return((U=r.querySelector(".roster-gender:checked"))==null?void 0:U.value)||"all"};r.querySelectorAll(".roster-orientation").forEach(U=>{U.addEventListener("change",()=>{r.querySelectorAll(".roster-orientation-card").forEach(H=>{H.className="roster-orientation-card block text-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-600"}),U.nextElementSibling.className="roster-orientation-card block text-center rounded-lg border border-indigo-500 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700"})}),r.querySelectorAll(".roster-gender").forEach(U=>{U.addEventListener("change",()=>{r.querySelectorAll(".roster-gender-card").forEach(H=>{H.className="roster-gender-card block text-center rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm font-semibold text-gray-600"}),U.nextElementSibling.className="roster-gender-card block text-center rounded-lg border border-violet-500 bg-violet-50 px-2 py-2 text-sm font-semibold text-violet-700"})}),r.querySelector("#btn-roster-close").addEventListener("click",()=>r.remove()),r.addEventListener("click",U=>{U.target===r&&r.remove()}),r.querySelector("#btn-roster-att").addEventListener("click",()=>{const U=h(),H=E();r.remove(),Y(l,"attendance",U,H)}),r.querySelector("#btn-roster-score").addEventListener("click",()=>{const U=h(),H=E();r.remove(),Y(l,"score",U,H)})},window._openStudentManager=s=>nn(e,s),window._openClassCopyModal=s=>{var U,H;const l=(U=window._classCache)==null?void 0:U[s];if(!l)return;const r=Xt(d,l);if(!(r!=null&&r.id)){T("ยังไม่ได้ตั้งค่าไฟล์ต้นฉบับสำหรับกลุ่มวิชานี้","warning");return}(H=document.getElementById("class-copy-modal"))==null||H.remove();const h=l.master_subjects??{},E=`${h.subject_name||"ปพ5"}_${l.class_name||""}_${(e==null?void 0:e.full_name)||""}`.replace(/\s+/g," ").trim(),Z=(e==null?void 0:e.login_email)||(e==null?void 0:e.auth_email)||"",Q=document.createElement("div");Q.id="class-copy-modal",Q.className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/40",Q.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <h3 class="font-bold text-gray-800 text-base mb-1">🔗 ทำสำเนาชีทสำหรับรายวิชานี้</h3>
        <p class="text-xs text-gray-400 mb-4">${x(r.label||"")} · ${x(h.subject_name||"")} · ${x(l.class_name||"")}</p>
        <label class="block text-sm font-semibold text-gray-700 mb-1">ตั้งชื่อไฟล์สำเนา</label>
        <input id="copy-file-name" class="${Ze}" value="${x(E)}" />
        <label class="block text-sm font-semibold text-gray-700 mt-3 mb-1">อีเมลที่จะให้สิทธิ์ไฟล์</label>
        <input id="copy-target-email" type="email" class="${Ze}" value="${x(Z)}" placeholder="teacher@example.com" />
        <p class="text-xs text-gray-400 mt-2">ระบบจะสร้างสำเนาในบัญชีผู้ดูแลและแชร์สิทธิ์แก้ไขให้ email นี้ พร้อมบันทึก Sheet ID กลับเข้ารายวิชาอัตโนมัติ</p>
        <div id="copy-result" class="hidden mt-4 rounded-xl bg-emerald-50 border border-emerald-100 p-3 text-sm"></div>
        <div class="flex gap-3 mt-5">
          <button id="copy-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="copy-go" class="flex-1 py-2.5 rounded-xl bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600">สร้างสำเนา</button>
        </div>
      </div>`,document.body.appendChild(Q),Q.querySelector("#copy-cancel").addEventListener("click",()=>Q.remove()),Q.addEventListener("click",i=>{i.target===Q&&Q.remove()});const n=i=>{const g=_sheetCopyUrl(r.id);Q.querySelector("#copy-result").innerHTML=`
          <div class="rounded-xl bg-amber-50 border border-amber-100 p-3">
            <p class="font-semibold text-amber-800 mb-1">ใช้วิธีทำสำเนาด้วย Google แทน</p>
            <p class="text-xs text-amber-700 mb-3">${x(i||"หากสร้างอัตโนมัติไม่สำเร็จ ให้กดปุ่มด้านล่างเพื่อทำสำเนา แล้วนำลิงก์ไฟล์ใหม่มาวาง")}</p>
            <a href="${g}" target="_blank" rel="noopener noreferrer"
              class="block w-full py-2 rounded-lg bg-blue-600 text-white text-center text-sm font-semibold hover:bg-blue-700">
              เปิดหน้าทำสำเนาของ Google
            </a>
            <label class="block text-xs font-semibold text-gray-600 mt-3 mb-1">วางลิงก์หรือ ID ของไฟล์ที่ทำสำเนาเสร็จแล้ว</label>
            <input id="manual-sheet-id" class="${Ze}" placeholder="https://docs.google.com/spreadsheets/d/..." />
            <button id="manual-save-sheet" class="mt-3 w-full py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700">
              บันทึก Sheet ID เข้ารายวิชา
            </button>
          </div>`,Q.querySelector("#copy-result").classList.remove("hidden"),Q.querySelector("#manual-save-sheet").addEventListener("click",async()=>{const M=Q.querySelector("#manual-sheet-id"),b=_extractSheetId(M.value);if(!b){T("กรุณาวางลิงก์หรือ Sheet ID ของไฟล์สำเนา","warning");return}try{await Tt(l.id,{google_sheet_id:b}),l.google_sheet_id=b,T("บันทึก Sheet ID เข้ารายวิชาแล้ว","success"),Q.remove(),Je(e)}catch($){T("บันทึก Sheet ID ไม่สำเร็จ: "+ke($),"error")}})};Q.querySelector("#copy-go").addEventListener("click",async()=>{const i=Q.querySelector("#copy-go"),g=Q.querySelector("#copy-file-name").value.trim()||E||"สำเนาไฟล์ ปพ.5",M=Q.querySelector("#copy-target-email").value.trim();i.disabled=!0,i.textContent="กำลังสร้าง...";try{const b=await to(r.id,g,M),$=b.newSheetId;if(!$)throw new Error("GAS ไม่ได้ส่ง Sheet ID กลับมา");await Tt(l.id,{google_sheet_id:$}),l.google_sheet_id=$;const ie=b.url||_sheetUrl($);Q.querySelector("#copy-result").innerHTML=`
            <p class="font-semibold text-emerald-800 mb-2">สร้างไฟล์สำเนาและบันทึกเข้ารายวิชาแล้ว</p>
            <button id="copy-open" class="w-full py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700">เปิดไฟล์สำเนา</button>`,Q.querySelector("#copy-result").classList.remove("hidden"),Q.querySelector("#copy-open").addEventListener("click",()=>window.open(ie,"_blank")),i.textContent="สร้างแล้ว",T("สร้างสำเนาและบันทึก Sheet ID แล้ว","success"),setTimeout(()=>Je(e),900)}catch(b){i.disabled=!1,i.textContent="สร้างสำเนา",T("สร้างอัตโนมัติไม่สำเร็จ เปิดวิธีทำสำเนาด้วย Google แทน","warning"),n(ke(b))}})},window._openSheetToolsModal=s=>{var E,Z,Q;const l=(E=window._classCache)==null?void 0:E[s];if(!(l!=null&&l.google_sheet_id))return;(Z=document.getElementById("sheet-tools-modal"))==null||Z.remove();const r=_sheetUrl(l.google_sheet_id),h=document.createElement("div");h.id="sheet-tools-modal",h.className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/40",h.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <h3 class="font-bold text-gray-800 text-base mb-1">จัดการ Google Sheet</h3>
        <p class="text-xs text-gray-400 mb-4">${x(((Q=l.master_subjects)==null?void 0:Q.subject_name)||"")} · ${x(l.class_name||"")}</p>
        <div class="space-y-2">
          <button id="btn-share-sheet" class="w-full text-left px-4 py-3 rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-sm font-semibold">🔓 เปิดสิทธิ์ให้ทุกคนที่มีลิงก์ดูชีทได้</button>
          <button id="btn-open-sheet" class="w-full text-left px-4 py-3 rounded-xl border border-blue-100 bg-blue-50 text-blue-800 hover:bg-blue-100 text-sm font-semibold">📊 เปิดชีท</button>
          <button id="btn-copy-sheet" class="w-full text-left px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-sm font-semibold">🔗 คัดลอกลิงก์ชีท</button>
          <button id="btn-open-sync" class="w-full text-left px-4 py-3 rounded-xl border border-teal-100 bg-teal-50 text-teal-800 hover:bg-teal-100 text-sm font-semibold">🔗 Sync ข้อมูลไปชีท</button>
        </div>
        <button id="btn-sheet-tools-close" class="mt-4 w-full py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
      </div>`,document.body.appendChild(h),h.querySelector("#btn-sheet-tools-close").addEventListener("click",()=>h.remove()),h.addEventListener("click",n=>{n.target===h&&h.remove()}),h.querySelector("#btn-open-sheet").addEventListener("click",()=>window.open(r,"_blank")),h.querySelector("#btn-copy-sheet").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(r),T("คัดลอกลิงก์ชีทแล้ว","success")}catch{T("คัดลอกไม่สำเร็จ","error")}}),h.querySelector("#btn-share-sheet").addEventListener("click",async()=>{const n=h.querySelector("#btn-share-sheet");n.disabled=!0,n.textContent="⏳ กำลังเปิดสิทธิ์...";try{const{shareSheetForView:U}=await Pe(async()=>{const{shareSheetForView:H}=await import("./sync-BkfW4KQM.js");return{shareSheetForView:H}},__vite__mapDeps([30,1,5]));await U(l.google_sheet_id),T("ส่งคำสั่งเปิดสิทธิ์แล้ว กรุณารอสักครู่แล้วลองเปิดลิงก์","success"),n.textContent="✅ ส่งคำสั่งเปิดสิทธิ์แล้ว"}catch(U){n.disabled=!1,n.textContent="🔓 เปิดสิทธิ์ให้ทุกคนที่มีลิงก์ดูชีทได้",T("เปิดสิทธิ์ไม่สำเร็จ: "+ke(U),"error")}}),h.querySelector("#btn-open-sync").addEventListener("click",()=>{h.remove(),window._openSyncModal(s)})},window._openSyncModal=s=>{var h,E;const l=(h=window._classCache)==null?void 0:h[s];if(!l)return;(E=document.getElementById("sync-modal"))==null||E.remove();const r=document.createElement("div");r.id="sync-modal",r.className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/40",r.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
          <h3 class="font-bold text-gray-800 text-base mb-1">🔗 Sync ไปยัง Google Sheet</h3>
          <p class="text-xs text-gray-400 mb-4">ห้อง: ${l.class_name} · Sheet: ✓</p>
          <div class="space-y-3 mb-5">
            <label class="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" id="sync-opt-info" checked
                class="mt-0.5 w-4 h-4 rounded accent-violet-600" />
              <div>
                <p class="text-sm font-medium text-gray-700">ข้อมูลรายวิชา</p>
                <p class="text-xs text-gray-400">ชื่อวิชา รหัส หน่วยกิต ครู วันสอน หัวหน้าห้อง</p>
              </div>
            </label>
            <label class="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" id="sync-opt-att" checked
                class="mt-0.5 w-4 h-4 rounded accent-teal-600" />
              <div>
                <p class="text-sm font-medium text-gray-700">เช็คชื่อ</p>
                <p class="text-xs text-gray-400">ม / ข / ส / ก / ป — คอลัมน์ N เป็นต้นไป</p>
              </div>
            </label>
            <label class="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" id="sync-opt-score" checked
                class="mt-0.5 w-4 h-4 rounded accent-indigo-600" />
              <div>
                <p class="text-sm font-medium text-gray-700">คะแนน</p>
                <p class="text-xs text-gray-400">คะแนนย่อยตามคอลัมน์ที่ตั้งค่าไว้</p>
              </div>
            </label>
          </div>
          <div id="sync-progress" class="hidden mb-3 text-xs text-teal-600 font-medium"></div>
          <div class="flex gap-3">
            <button id="btn-sync-cancel"
              class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50">
              ยกเลิก
            </button>
            <button id="btn-sync-go"
              class="flex-1 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition">
              🔗 Sync ที่เลือก
            </button>
          </div>
        </div>`,document.body.appendChild(r),r.querySelector("#btn-sync-cancel").addEventListener("click",()=>r.remove()),r.addEventListener("click",Z=>{Z.target===r&&r.remove()}),r.querySelector("#btn-sync-go").addEventListener("click",async()=>{var F,k,ee,de,K;const Z=r.querySelector("#sync-opt-info").checked,Q=r.querySelector("#sync-opt-att").checked,n=r.querySelector("#sync-opt-score").checked;if(!Z&&!Q&&!n){T("เลือกอย่างน้อย 1 รายการ","warning");return}const U=r.querySelector("#btn-sync-go"),H=r.querySelector("#sync-progress");U.disabled=!0,U.textContent="⏳ กำลัง Sync...",H.classList.remove("hidden");const{syncClassInfo:i,syncAttendance:g,syncScores:M}=await Pe(async()=>{const{syncClassInfo:w,syncAttendance:ne,syncScores:A}=await import("./sync-BkfW4KQM.js");return{syncClassInfo:w,syncAttendance:ne,syncScores:A}},__vite__mapDeps([30,1,5])),{getDepartments:b,getTeachers:$,getScoreColumns:ie,getStudentScores:oe,getTeacherById:re}=await Pe(async()=>{const{getDepartments:w,getTeachers:ne,getScoreColumns:A,getStudentScores:z,getTeacherById:le}=await import("./api-C0Nj2Cmh.js").then(xe=>xe.f0);return{getDepartments:w,getTeachers:ne,getScoreColumns:A,getStudentScores:z,getTeacherById:le}},__vite__mapDeps([2,3,4,5])),ye=[];try{if(Z){H.textContent="📋 Sync ข้อมูลรายวิชา...";const[w,ne,A]=await Promise.all([b().catch(()=>[]),$().catch(()=>[]),(F=l.master_subjects)!=null&&F.teacher_id?re(l.master_subjects.teacher_id).catch(()=>null):Promise.resolve(null)]),z=A??e,le=w.find(Le=>{var Te;return Le.dept_name===((Te=l.master_subjects)==null?void 0:Te.dept)}),xe=le!=null&&le.teacher_code?ne.find(Le=>Le.teacher_code===le.teacher_code):null,qe=(le==null?void 0:le.head_name)||(xe==null?void 0:xe.full_name)||"";await i(l.google_sheet_id,l,{full_name:(z==null?void 0:z.full_name)??"",phone:(z==null?void 0:z.phone)??""},{headStudentName:((k=l.students)==null?void 0:k.full_name)??"",deptName:((ee=l.master_subjects)==null?void 0:ee.dept)??"",headDeptName:qe})}}catch(w){ye.push("รายวิชา: "+ke(w))}try{if(Q){H.textContent="✅ Sync เช็คชื่อ...";const w=((de=l.master_subjects)==null?void 0:de.credit)??1,ne=((K=l.master_subjects)==null?void 0:K.subject_group)==="ACDMVOC",A=ne?await wn(l.id).catch(()=>[]):[],z=$o(l,w,A.length?A:null,ne),[le,xe]=await Promise.all([ct(s),getClassAttendanceAll(s)]),qe={};for(const Le of xe)qe[Le.student_id]||(qe[Le.student_id]={}),qe[Le.student_id][Le.session_number]=Le.status;await g(l.google_sheet_id,z,qe,le)}}catch(w){ye.push("เช็คชื่อ: "+ke(w))}try{if(n){H.textContent="📝 Sync คะแนน...";const[w,ne,A]=await Promise.all([ie(s),oe(s),ct(s)]);w.length&&await M(l.google_sheet_id,w,ne,A)}}catch(w){ye.push("คะแนน: "+ke(w))}r.remove(),ye.length?T(`Sync บางส่วนไม่สำเร็จ:
`+ye.join(`
`),"error"):T(`Sync สำเร็จ — ${l.class_name}`,"success")})}}catch(o){console.error("[renderMyClasses] โหลดข้อมูลห้องเรียนไม่สำเร็จ",o);const d=x((o==null?void 0:o.message)||"ไม่ทราบสาเหตุ");Fe(`<div class="max-w-xl mx-auto mt-10 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
      <p class="text-3xl mb-3">⚠️</p>
      <h3 class="font-bold text-red-700">โหลดข้อมูลห้องเรียนไม่สำเร็จ</h3>
      <p class="mt-2 text-sm text-red-600 break-words">${d}</p>
      <button id="retry-my-classes" class="mt-5 px-5 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700">ลองใหม่</button>
    </div>`),(t=document.getElementById("retry-my-classes"))==null||t.addEventListener("click",()=>Je(e)),T("โหลดข้อมูลห้องเรียนไม่สำเร็จ: "+ke(o),"error")}}async function is(e,t,o={}){tt("my-classes"),st("ห้องเรียน"),Fe(`<div class="flex justify-center py-12 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-emerald-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);try{const[d,_,S]=await Promise.all([o.classes?Promise.resolve(o.classes):Ht((e==null?void 0:e.id)??null),Ve().catch(()=>({})),Rs().catch(()=>[])]),O=d,f=O.find(a=>a.id===t);if(!f){o.supervisorMode||Je(e);return}const u=f.master_subjects??{},N=Object.fromEntries(S.map(a=>[a.id,a])),R=f.classroom_id?N[f.classroom_id]:null;window._classCache=Object.fromEntries(O.map(a=>[a.id,a]));const V=parseInt(_.academicYear??2568),C=parseInt(_.semester??1),[p,j,G]=await Promise.all([e!=null&&e.id?gt(e.id,V,C).catch(()=>[]):Promise.resolve([]),e!=null&&e.id?ss(e.id).catch(()=>[]):Promise.resolve([]),Dt().catch(()=>[])]),X={};j.forEach(a=>{X[a.class_id]||(X[a.class_id]=[]),X[a.class_id].push(a.teacher_schedule_id)});const ae=Object.fromEntries(p.map(a=>[a.id,a])),te=Object.fromEntries(G.map(a=>[a.period_no,a])),I=(!o.supervisorMode&&(e!=null&&e.id)?await yn(e.id).catch(()=>[]):[]).some(a=>a.package_type==="donation"&&a.status==="approved"),y=Xt(_,f),m=["AGM","AGMVOC"].includes(u.subject_group),P=f.google_sheet_id?`<button onclick="window._openSheetToolsModal(${t})" class="btn-action teal">⚙️ จัดการชีท</button>`:y!=null&&y.id?`<button onclick="window._openClassCopyModal(${t})" class="btn-action amber">🔗 ทำสำเนาชีท</button>`:"";Fe(`
    <div class="animate-fade">

      <!-- ── Sticky top bar (mobile-first) ── -->
      <div class="bg-white border-b border-gray-100 shadow-sm -mx-4 px-4 sm:-mx-6 sm:px-6 mb-4 sticky top-0 z-10">

        <!-- Row 1: breadcrumb + class info -->
        <div class="flex items-center gap-2 py-3">
          <button onclick="window._backToClasses()"
            class="flex-shrink-0 text-gray-400 hover:text-gray-700 transition p-1 -ml-1 rounded-lg hover:bg-gray-100"
            aria-label="กลับ">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-gray-800 text-sm leading-tight truncate">${x(u.subject_name??"—")}</p>
            <p class="text-xs text-gray-500 truncate">
              <span class="font-mono text-emerald-600">${x(u.subject_code??"")}</span>
              <span class="mx-1">·</span>${x(f.class_name??"")}${R?` · 📍 ${x(R.building)} ${x(R.room_number)}`:""}
            </p>
          </div>
          <!-- badges desktop only -->
          <div class="hidden sm:flex items-center gap-1.5 flex-shrink-0">
            ${f.skill_group?`<span class="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full">${x(f.skill_group)}</span>`:""}
            ${m?'<span class="px-2 py-0.5 bg-amber-50 text-amber-700 text-xs rounded-full">ศาสนา</span>':""}
            ${f.google_sheet_id?'<span class="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded-full">✓ Sheet</span>':""}
          </div>
        </div>

        <!-- Row 2: action button groups (scrollable on mobile) -->
        <div class="flex gap-2 pb-3 overflow-x-auto no-scrollbar">
          <button onclick="window._openActionGroupPopup('docs')"
            class="cd-action-btn flex-shrink-0 px-3 py-2 bg-violet-600 text-white text-xs font-semibold rounded-lg hover:bg-violet-700 transition flex items-center gap-1.5">
            📄 <span>เอกสาร</span>
          </button>
          <button onclick="window._openActionGroupPopup('tools')"
            class="cd-action-btn flex-shrink-0 px-3 py-2 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
            style="background:linear-gradient(135deg,#f59e0b,#ec4899);">
            🛠️ <span>เครื่องมือห้องเรียน</span>
          </button>
          <button onclick="window._openActionGroupPopup('assist')"
            class="cd-action-btn flex-shrink-0 px-3 py-2 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
            style="background:linear-gradient(135deg,#6366f1,#06b6d4);">
            🤖 <span>ผู้ช่วยครู</span>
          </button>
          <button onclick="window._openSmartClassroom(${t})"
            class="cd-action-btn flex-shrink-0 px-3 py-2 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
            style="background:linear-gradient(135deg,#a9781a,#e6c988);">
            👑 <span>Smart Classroom</span>
          </button>
          <button onclick="window._openClassroomChat(${t})"
            class="cd-action-btn flex-shrink-0 px-3 py-2 text-white text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
            style="background:linear-gradient(135deg,#f59e0b,#b45309);">
            🏫 <span>แชทห้องเรียน</span>
          </button>

          <div class="flex-shrink-0 w-px bg-gray-200 my-0.5"></div>
          <button onclick="window._openCombinedEdit2(${t})"
            class="cd-action-btn flex-shrink-0 px-3 py-2 border border-gray-200 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-50 transition flex items-center gap-1.5">
            ✏️ <span>แก้ไข</span>
          </button>
          <button onclick="event.stopPropagation();window._deleteClass(${t},'${(f.class_name??"").replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')"
            class="cd-action-btn flex-shrink-0 px-3 py-2 border border-red-100 text-red-400 text-xs font-semibold rounded-lg hover:bg-red-50 transition flex items-center gap-1.5">
            🗑️ <span>ลบ</span>
          </button>
        </div>

        <template id="cd-group-tpl-docs">
          <button onclick="window._closeActionGroupPopup();window._openPP5Doc(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">💾 ปพ.5</button>
          <button onclick="window._closeActionGroupPopup();window._openExamDocsForClass(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">🧾 เอกสารสอบ</button>
          ${f.google_sheet_id?`
          <button onclick="window._closeActionGroupPopup();window._openSheetToolsModal(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">⚙️ จัดการชีท</button>`:y!=null&&y.id?`
          <button onclick="window._closeActionGroupPopup();window._openClassCopyModal(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">🔗 ทำสำเนาชีท</button>`:""}
        </template>
        <template id="cd-group-tpl-tools">
          <button onclick="window._closeActionGroupPopup();window._openRandomPickerModal(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">🎲 สุ่มรายชื่อ</button>
          <button onclick="window._closeActionGroupPopup();window._openTimerModal(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">⏱️ จับเวลา</button>
        </template>
        <template id="cd-group-tpl-assist">
          <button onclick="window._closeActionGroupPopup();window._openClassFlashcardsModal(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">🃏 บัตรคำศัพท์</button>
          <button onclick="window._closeActionGroupPopup();window._openPromptGenModal(${t})" class="w-full text-left px-3 py-3 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-700 flex items-center gap-2.5 transition">✍️ Prompt AI</button>
        </template>

        <!-- Row 3: tabs -->
        <div class="flex border-t border-gray-100">
          <button class="cd-tab active-tab flex-1 py-3 text-sm font-semibold text-indigo-600 border-b-2 border-indigo-500 -mb-px text-center" data-tab="students">
            <span class="hidden sm:inline">👥 จัดการนักเรียน</span>
            <span class="sm:hidden">👥 นักเรียน</span>
          </button>
          <button class="cd-tab flex-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 transition text-center" data-tab="attendance">
            <span class="hidden sm:inline">✅ เช็คชื่อ</span>
            <span class="sm:hidden">✅ เช็คชื่อ</span>
          </button>
          <button class="cd-tab flex-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 transition text-center" data-tab="grades">
            <span class="hidden sm:inline">📝 คะแนน</span>
            <span class="sm:hidden">📝 คะแนน</span>
          </button>
        </div>
      </div>

      <!-- Tab content -->
      <div id="cd-tab-content" class="min-h-96"></div>
    </div>
    <style>
      .no-scrollbar::-webkit-scrollbar { display: none; }
      .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    </style>`);const L=()=>document.getElementById("cd-tab-content");window._backToClasses=()=>{Je(e)};const q={docs:{title:"📄 เอกสาร",grad:"linear-gradient(135deg,#7c3aed,#6366f1)"},tools:{title:"🛠️ เครื่องมือห้องเรียน",grad:"linear-gradient(135deg,#f59e0b,#ec4899)"},assist:{title:"🤖 ผู้ช่วยครู",grad:"linear-gradient(135deg,#6366f1,#06b6d4)"}};window._closeActionGroupPopup=()=>{var a;return(a=document.getElementById("cd-action-popup"))==null?void 0:a.remove()},window._openActionGroupPopup=a=>{window._closeActionGroupPopup();const v=document.getElementById(`cd-group-tpl-${a}`),D=q[a];if(!v||!D)return;const W=document.createElement("div");W.id="cd-action-popup",W.className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50 animate-fade",W.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden">
          <div style="background:${D.grad}" class="px-4 py-3 flex items-center justify-between">
            <h3 class="text-white font-bold text-sm">${D.title}</h3>
            <button id="cd-action-popup-close" class="text-white/90 hover:text-white text-2xl leading-none px-1">&times;</button>
          </div>
          <div class="p-2 flex flex-col gap-0.5">${v.innerHTML}</div>
        </div>`,document.body.appendChild(W),W.querySelector("#cd-action-popup-close").addEventListener("click",window._closeActionGroupPopup),W.addEventListener("click",Y=>{Y.target===W&&window._closeActionGroupPopup()})},window._openPP5Doc=a=>Vs(a),window._openExamDocsForClass=a=>sn(a),o.supervisorMode||(window._openStudentManager=a=>nn(e,a)),window._openCombinedEdit2=a=>{var D;const v=(D=window._classCache)==null?void 0:D[a];v&&rn(e,v,S,p,X,te,ae,()=>is(e,a))},window._openRandomPickerModal=async a=>{var D;const v=(D=window._classCache)==null?void 0:D[a];if(v)try{const W=await ct(a);if(!W.length){T("ห้องนี้ยังไม่มีนักเรียน","warning");return}const Y=W.map((s,l)=>({...s,seat_no:l+1}));await an(a,v,Y,I)}catch{T("โหลดรายชื่อนักเรียนไม่สำเร็จ","error")}},window._openTimerModal=a=>{var D;const v=(D=window._classCache)==null?void 0:D[a];v&&Yo(a,v,I)},window._openSmartClassroom=a=>{Pe(()=>import("./teacher-views-smart-classroom-GeugxM8L.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33])).then(v=>v.renderSmartClassroom(e,a))},window._openClassroomChat=a=>{var D;const v=(D=window._classCache)==null?void 0:D[a];Pe(()=>import("./chat-classroom-D8ETFdJK.js"),__vite__mapDeps([34,2,3,4,5,35,36,15,1,17,25])).then(W=>W.openTeacherClassroomChat(e,a,v==null?void 0:v.class_name))},window._openClassFlashcardsModal=async a=>{var D;if((D=window._classCache)!=null&&D[a])try{const W=await vn(e.id);ea(e,a,W)}catch(W){T("โหลดชุดบัตรคำไม่สำเร็จ: "+ke(W),"error")}},window._openPromptGenModal=async a=>{var D;const v=(D=window._classCache)==null?void 0:D[a];v&&await on(e,a,v,window._pp5SystemCfg??{})},window._deleteClass=async(a,v)=>{if(await Ot({title:`ลบห้องเรียน "${v}"?`,message:"การลบห้องเรียนจะไม่สามารถย้อนกลับได้",detail:"ข้อมูลนักเรียน รายชื่อ เช็คชื่อ และคะแนนทั้งหมดในห้องนี้จะถูกลบถาวร",confirmText:"ลบห้องเรียน"}))try{await Ps(a),T(`ลบ "${v}" แล้ว`,"success"),Je(e)}catch{T("ลบไม่สำเร็จ","error")}},window._loadClassTab=async a=>c(a);const c=async a=>{document.querySelectorAll(".cd-tab").forEach(W=>{const Y=W.dataset.tab===a;W.className=Y?"cd-tab active-tab flex-1 py-3 text-sm font-semibold text-indigo-600 border-b-2 border-indigo-500 -mb-px text-center":"cd-tab flex-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-700 transition text-center"});const v=document.getElementById("cd-tab-content");if(!v)return;v.innerHTML=`<div class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-emerald-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>`;const D=ho();fs(v);try{a==="students"?await window._openStudentManager(t):a==="attendance"?await as(e,f):a==="grades"&&await os(e,f)}catch(W){console.error(W),v.innerHTML='<div class="p-6 text-red-400 text-sm">โหลดข้อมูลไม่สำเร็จ</div>'}finally{fs(D)}tt("my-classes"),st("ห้องเรียน")};document.querySelectorAll(".cd-tab").forEach(a=>a.addEventListener("click",()=>c(a.dataset.tab))),c(o.defaultTab??"students")}catch(d){console.error(d),T("โหลดข้อมูลไม่สำเร็จ","error")}}const qs=[{value:"none",label:"ไม่จำ — สุ่มอิสระทุกครั้ง (มีโอกาสซ้ำ)"},{value:"session",label:"จำเฉพาะตอนนี้ — รีเซ็ตอัตโนมัติเมื่อปิดหน้าต่างนี้"},{value:"cycle",label:"จำจนครบทุกคน แล้ววนรอบใหม่อัตโนมัติ"},{value:"manual",label:"จำตลอดไป จนกว่าจะกดรีเซ็ตเอง"}];function js(e){const t=["#f59e0b","#ec4899","#10b981","#6366f1","#ef4444","#06b6d4","#8b5cf6"];e.style.position="relative",e.style.overflow="hidden";for(let o=0;o<26;o++){const d=document.createElement("div"),_=t[Math.floor(Math.random()*t.length)],S=Math.random()*100,O=1.1+Math.random()*.7,f=Math.random()*.25,u=Math.random()*360;d.style.cssText=`position:absolute;top:-12px;left:${S}%;width:7px;height:13px;background:${_};opacity:0.9;border-radius:2px;transform:rotate(${u}deg);pointer-events:none;animation:rp-confetti-fall ${O}s ${f}s ease-in forwards;`,e.appendChild(d),setTimeout(()=>d.remove(),(O+f)*1e3+250)}}function ea(e,t,o){var S;(S=document.getElementById("class-flashcards-modal"))==null||S.remove();const d=document.createElement("div");d.id="class-flashcards-modal",d.className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4";let _="";!o||o.length===0?_=`
      <div class="text-center py-8 text-gray-500">
        <p class="text-4xl mb-2">🃏</p>
        <p class="text-sm font-medium">คุณครูยังไม่มีชุดบัตรคำศัพท์เลยครับ</p>
        <p class="text-xs text-gray-400 mt-1">สามารถสร้างชุดบัตรคำศัพท์ใหม่ได้ที่เมนู "บัตรคำศัพท์" ในเมนูหลัก</p>
      </div>
    `:_=`
      <div class="grid gap-3 max-h-[60vh] overflow-y-auto pr-1 w-full">
        ${o.map(O=>`
          <button class="select-deck-btn w-full text-left p-4 rounded-2xl border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50/30 transition flex items-center justify-between gap-3 group"
            data-deck-id="${O.id}">
            <div>
              <p class="font-bold text-gray-800 text-sm group-hover:text-indigo-700 transition">${x(O.title)}</p>
              ${O.description?`<p class="text-xs text-gray-400 mt-0.5 line-clamp-1">${x(O.description)}</p>`:""}
            </div>
            <span class="text-xs text-indigo-600 font-semibold shrink-0 group-hover:translate-x-1 transition duration-200">เล่นเลย →</span>
          </button>
        `).join("")}
      </div>
    `,d.innerHTML=`
    <div class="bg-white w-full max-w-md rounded-3xl shadow-2xl flex flex-col p-6 relative animate-fade">
      <button id="cf-modal-close" class="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition text-lg">✕</button>
      
      <div class="mb-4">
        <h3 class="text-lg font-bold text-gray-800 flex items-center gap-2">🃏 เลือกชุดบัตรคำศัพท์</h3>
        <p class="text-xs text-gray-400 mt-0.5">เลือกชุดบัตรคำศัพท์ที่คุณครูต้องการนำมาจัดกิจกรรมในห้องเรียนนี้</p>
      </div>

      ${_}
    </div>
  `,document.body.appendChild(d),d.querySelector("#cf-modal-close").addEventListener("click",()=>d.remove()),d.addEventListener("click",O=>{O.target===d&&d.remove()}),d.querySelectorAll(".select-deck-btn").forEach(O=>{O.addEventListener("click",()=>{const f=O.dataset.deckId,u=o.find(N=>N.id===f);u&&(d.remove(),Pe(()=>import("./teacher-views-flashcards-JH7aPRwV.js"),__vite__mapDeps([37,1,2,3,4,5,15])).then(N=>{N.renderFlashcardPlay(e,u,t)}))})})}function ta(e){var t;return((t=String((e==null?void 0:e.donationSpecialFeatures)??"").split(`
`).map(o=>{const d=o.split("|");return{text:d[1]??"",minTier:parseInt(d[2])||1}}).find(o=>o.text.includes("Prompt")))==null?void 0:t.minTier)??1}const Is=[{value:"บรรยาย",label:"บรรยาย (Lecture)"},{value:"กิจกรรมกลุ่ม",label:"กิจกรรมกลุ่ม (Group Activity)"},{value:"โครงงานเป็นฐาน",label:"โครงงานเป็นฐาน (Project-based)"},{value:"สืบเสาะหาความรู้",label:"สืบเสาะหาความรู้ (Inquiry-based)"},{value:"other",label:"อื่นๆ (พิมพ์เอง)"}],Ms={th:"ภาษาไทย",en:"ภาษาอังกฤษ (English)",ar:"ภาษาอาหรับ (العربية)","ms-rumi":"ภาษามลายู อักษรรูมี (Bahasa Melayu, Rumi)","ms-jawi":"ภาษามลายูปัตตานี อักษรยาวี (Jawi)"},Ts=[{key:"worksheet",text:"ใบงาน/ใบกิจกรรม",imageFormat:"กระดาษ A4 แนวตั้ง พร้อมพิมพ์แจกนักเรียนได้จริง",imageContent:"ใบงาน/ใบกิจกรรมที่มีคำสั่งชัดเจนและเว้นที่ว่างให้กรอกคำตอบ"},{key:"slides",text:"โครงร่างสไลด์นำเสนอ",imageFormat:"สไลด์นำเสนอ อัตราส่วน 16:9",imageContent:"สไลด์นำเสนอแต่ละแผ่น มีข้อความหลักและภาพประกอบที่เหมาะกับเนื้อหาคาบนี้"},{key:"questions",text:"คำถามกระตุ้นความคิด/อภิปราย",imageFormat:"โปสเตอร์/การ์ดคำถามขนาด A4 สำหรับติดในห้องเรียนหรือเปิดฉาย",imageContent:"คำถามกระตุ้นความคิดอย่างน้อย 5 ข้อ เรียงลำดับจากง่ายไปยาก จัดวางให้อ่านง่ายน่าสนใจ"},{key:"rubric",text:"เกณฑ์ให้คะแนน (Rubric)",imageFormat:"ตารางขนาด A4 จัดวางเป็นตารางอ่านง่าย",imageContent:"เกณฑ์การให้คะแนน (Rubric) แบบ 4 ระดับคุณภาพ พร้อมคำอธิบายแต่ละระดับ"},{key:"game",text:"เกม/กิจกรรมเสริมท้ายคาบ",imageFormat:"การ์ด/กระดานกิจกรรมขนาด A4 พร้อมพิมพ์ใช้งานได้จริง",imageContent:"อุปกรณ์/การ์ดเกมหรือกระดานกิจกรรมเสริมท้ายคาบ เพื่อทบทวนเนื้อหา ใช้เวลาไม่เกิน 10 นาที"}],sa={บรรยาย:[],กิจกรรมกลุ่ม:["worksheet","rubric","game"],โครงงานเป็นฐาน:["worksheet","rubric","questions"],สืบเสาะหาความรู้:["questions","worksheet"],other:[]};function na({subjectName:e,subjectCode:t,gradeLevel:o,className:d,studentCount:_,avgPct:S,topic:O,format:f,periods:u,minutesPerPeriod:N,isReligionSubj:R,mediaItems:V,langKey:C,langLabel:p}){const j=u*N,G=u>1?`${u} คาบต่อเนื่อง (คาบละ ${N} นาที รวม ${j} นาที)`:`1 คาบ (${N} นาที)`,X=C==="ms-jawi"?" (เขียนด้วยอักขระยาวี Jawi เท่านั้น ห้ามใช้อักษรรูมี)":"",ae=R?["คุณคือผู้ช่วยครูอิสลามศึกษาไทย ช่วยออกแบบแผนการจัดการเรียนรู้รายคาบ","ตามหลักสูตรอิสลามศึกษา พุทธศักราช 2551"]:["คุณคือผู้ช่วยครูไทย ช่วยออกแบบแผนการจัดการเรียนรู้รายคาบ","ตามหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551 (ฉบับปรับปรุง พ.ศ. 2560)"];return ae.push("","บริบทวิชา:",`- วิชา: ${e} (รหัส ${t})`,`- ระดับชั้น: ${o}   ห้อง: ${d}`,`- จำนวนนักเรียน: ${_} คน`),S!=null&&ae.push(`- คะแนนเฉลี่ยสะสมของห้องนี้ในขณะนี้: ${S}% (ใช้พิจารณาความยาก-ง่ายของกิจกรรม)`),ae.push("",`หัวข้อที่จะสอนคาบนี้: ${O}`,`รูปแบบการสอนที่ต้องการ: ${f}`,`ระยะเวลา: ${G}`,"",`คำสั่งต่อไปนี้เขียนเป็นภาษาไทยเพื่อให้คุณเข้าใจชัดเจน แต่เนื้อหาที่สร้างขึ้นจริงทั้งหมด (แผนการสอน, ใบงาน, สื่อ, ข้อความในภาพ) ต้องเป็น${p}${X}`,"","กรุณาออกแบบแผนการจัดการเรียนรู้ที่ประกอบด้วย:","1. จุดประสงค์การเรียนรู้ (ด้านความรู้ K / ทักษะ P / เจตคติ A)","2. สาระสำคัญ (Key Concept)",`3. กิจกรรมการเรียนรู้ แบ่งเป็น 3 ขั้น พร้อมระบุเวลาแต่ละขั้นตอนชัดเจน (รวม ${j} นาที)${u>1?" — หากมีมากกว่า 1 คาบ กรุณาแบ่งกิจกรรมเป็นรายคาบให้ชัดเจน (คาบที่ 1: ..., คาบที่ 2: ...)":""}:`,"   - นำเข้าสู่บทเรียน","   - กิจกรรมหลัก","   - สรุป/wrap-up","4. สื่อ/อุปกรณ์ที่ต้องใช้","5. วิธีการวัดและประเมินผลในคาบ","6. งาน/การบ้าน (ถ้ามี)","7. หมายเหตุสำหรับครู — สิ่งที่ต้องเตรียมหรือระวังเป็นพิเศษ",`8. เขียนคำสั่งสร้างภาพ (Image Generation Prompt) เป็นภาษาไทย แยกไว้ในกล่องโค้ดของตัวเอง สำหรับสร้างภาพสรุปแผนการจัดการเรียนรู้ทั้งหมดนี้ (ข้อความที่ปรากฏจริงในภาพเป็น${p}${X}) ให้อยู่ในภาพเดียวหน้าเดียว (One-Page Lesson Plan) ขนาดกระดาษ A4 จัดวางให้อ่านง่าย ครบทุกหัวข้อสำคัญ (จุดประสงค์, สาระสำคัญ, กิจกรรม 3 ขั้น, สื่อ/อุปกรณ์, การวัดประเมินผล) ก่อนกล่องโค้ดนี้ให้เขียนคำแนะนำสั้นๆ (เป็นภาษาไทย) บอกครูว่าให้คัดลอกคำสั่งไปวางในโหมดสร้างรูปภาพของ AI (แนะนำ: ChatGPT โหมดสร้างรูปภาพ) เพื่อสร้างเป็นไฟล์ภาพจริง`,"","หมายเหตุสำคัญ: หากเนื้อหาวิชานี้เกี่ยวข้องกับสมการ สูตร หรือสัญลักษณ์ทางคณิตศาสตร์/วิทยาศาสตร์ กรุณาเขียนด้วยรูปแบบ LaTeX เสมอ (เช่น $y = mx + b$ หรือสมการซับซ้อนใช้ $$...$$) เพื่อให้สมการถูกต้องแม่นยำและอ่านง่าย ห้ามพิมพ์สมการเป็นข้อความธรรมดาที่อาจอ่านผิดเพี้ยน"),V!=null&&V.length&&(ae.push("",`สื่อ/เอกสารประกอบเพิ่มเติม (นอกเหนือจากแผนการสอน) — ห้ามเขียนเนื้อหาเป็นข้อความอ่านตรงๆ แต่ให้เขียนเป็น "คำสั่งสร้างภาพ" (Image Generation Prompt) เป็นภาษาไทย สำหรับป้อนให้ AI สร้างรูปภาพต่อ (ข้อความที่ปรากฏจริงในภาพให้เป็น${p}${X}) เพื่อให้ได้ไฟล์ภาพพร้อมใช้งานจริง โดยมีกติกาดังนี้:`,"- แต่ละรายการด้านล่างให้เขียนคำสั่งสร้างภาพแยกเป็นคนละกล่องโค้ด (code block) ต่อ 1 รายการ ไม่ปนกัน","- ออกแบบจำนวนภาพ/หน้าให้เหมาะสมกับเนื้อหา สูงสุดไม่เกิน 10 ภาพต่อกล่องโค้ด 1 กล่อง","- ถ้ารายการใดต้องใช้มากกว่า 10 ภาพ ให้แบ่งเป็นกล่องโค้ดใหม่ต่อจากกัน กล่องละไม่เกิน 10 ภาพ",'- ภายในกล่องโค้ดเดียวกัน ให้ระบุคำสั่งของแต่ละภาพแยกกันให้ครบและชัดเจน (เช่น "ภาพที่ 1: ...", "ภาพที่ 2: ...")',"- แต่ละคำสั่งต้องอธิบายรายละเอียดกราฟิก เค้าโครง และข้อความที่ต้องปรากฏในภาพให้ชัดเจนพอที่ AI สร้างภาพจะสร้างออกมาได้ตรงตามต้องการ","- ก่อนกล่องโค้ดแรกของแต่ละรายการ ให้เขียนคำแนะนำสั้นๆ (เป็นภาษาไทย) บอกครูว่าให้คัดลอกคำสั่งไปวางในโหมดสร้างรูปภาพของ AI (แนะนำ: ChatGPT โหมดสร้างรูปภาพ) เพื่อสร้างเป็นไฟล์ภาพจริง","","รายการที่ต้องการ:"),V.forEach((te,ce)=>ae.push(`${ce+1}. ${te.text} — รูปแบบภาพ: ${te.imageFormat} — เนื้อหาที่ต้องปรากฏ: ${te.imageContent}`))),ae.join(`
`)}function Ct(e){return x(e).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")}function oa(e){const t=String(e??"").split(`
`);let o="",d=!1,_=[],S=null;const O=()=>{S&&(o+=`</${S}>`,S=null)};for(const f of t){const u=f.replace(/\r$/,"");if(u.trim().startsWith("```")){d?(o+=`<pre>${x(_.join(`
`))}</pre>`,_=[],d=!1):(O(),d=!0);continue}if(d){_.push(u);continue}const N=u.match(/^(#{1,3})\s+(.*)$/);if(N){O();const C=N[1].length;o+=`<h${C}>${Ct(N[2])}</h${C}>`;continue}const R=u.match(/^\s*[-*]\s+(.*)$/);if(R){S!=="ul"&&(O(),o+="<ul>",S="ul"),o+=`<li>${Ct(R[1])}</li>`;continue}const V=u.match(/^\s*\d+[.)]\s+(.*)$/);if(V){S!=="ol"&&(O(),o+="<ol>",S="ol"),o+=`<li>${Ct(V[1])}</li>`;continue}O(),o+=u.trim()?`<p>${Ct(u)}</p>`:"<p>&nbsp;</p>"}return O(),d&&_.length&&(o+=`<pre>${x(_.join(`
`))}</pre>`),o}function As(e){return String(e??"").replace(/[\\/:*?"<>|]/g," ").trim().slice(0,60)||"เอกสาร"}function aa(e,t){const d=`<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>แผนการจัดการเรียนรู้</title>
    <style>
      body{font-family:'TH Sarabun New','Angsana New',Tahoma,sans-serif;font-size:16pt;line-height:1.6;}
      h1{font-size:22pt;} h2{font-size:19pt;} h3{font-size:17pt;}
      pre{font-family:'Courier New',monospace;font-size:12pt;background:#f5f5f5;padding:10px;border:1px solid #ccc;white-space:pre-wrap;}
    </style></head><body>${oa(e)}</body></html>`,_=new Blob(["\uFEFF",d],{type:"application/msword"}),S=URL.createObjectURL(_),O=document.createElement("a");O.href=S,O.download=t,document.body.appendChild(O),O.click(),O.remove(),URL.revokeObjectURL(S)}async function on(e,t,o,d){var ce;(ce=document.getElementById("prompt-gen-modal"))==null||ce.remove();const _=(o==null?void 0:o.master_subjects)??{},S=window._pp5DonorTierIndex??0,O=ta(d),f=["AGM","AGMVOC"].includes(_.subject_group),u=d==null?void 0:d.freePromptAiLimit;let N=1;if(u!==void 0&&u!==""){const I=parseInt(u,10);Number.isFinite(I)&&(N=I)}const R=parseInt(localStorage.getItem("pp5_free_promptai_count")||"0",10),V=N>0&&R<N,C=S<O,p=document.createElement("div");if(p.id="prompt-gen-modal",p.className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4",C&&!V){p.innerHTML=`
      <div class="bg-white w-full max-w-sm rounded-3xl shadow-2xl flex flex-col p-6 text-center gap-4 relative animate-fade">
        <button id="pg-close" class="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition text-lg">✕</button>
        <div class="text-6xl mt-4">🔒</div>
        <p class="font-bold text-gray-800 text-lg">ฟีเจอร์สำหรับผู้สนับสนุนระดับ ${O}+</p>
        <p class="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">✍️ ระบบสร้าง Prompt เฉพาะครั้งสอนสำหรับใช้กับ AI ส่วนตัว<br>ทดลองใช้ฟรีครบ ${N} ครั้งแล้ว<br>สนับสนุนโครงการเพื่อใช้งานต่อแบบไม่จำกัด</p>
        <button id="pg-upgrade" class="mt-2 px-6 py-3 rounded-2xl text-white font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,#f59e0b,#d97706)">⭐ ดูรายละเอียดระดับ</button>
      </div>`,document.body.appendChild(p),p.querySelector("#pg-close").addEventListener("click",()=>p.remove()),p.querySelector("#pg-upgrade").addEventListener("click",()=>{var I;p.remove(),(I=document.getElementById("btn-donate-float"))==null||I.click()}),p.addEventListener("click",I=>{I.target===p&&p.remove()});return}p.innerHTML=`
    <div class="bg-white w-full max-w-lg rounded-3xl shadow-2xl flex flex-col max-h-[90vh] relative animate-fade">
      <div class="flex items-center gap-3 px-6 pt-6 pb-3 flex-shrink-0">
        <div class="flex-1 min-w-0">
          <h3 class="text-lg font-bold text-gray-800 flex items-center gap-2">✍️ สร้าง Prompt สำหรับ AI</h3>
          <p class="text-xs text-gray-400 mt-0.5">นำ Prompt ที่ได้ไปวางใน ChatGPT / Gemini / Claude ของคุณครูเองได้เลย</p>
          ${C?`<span class="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">✨ ทดลองใช้งานฟรี (ครั้งที่ ${R+1}/${N})</span>`:""}
        </div>
        <button id="pg-close" class="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition text-lg">✕</button>
      </div>
      <div class="px-6 pb-6 overflow-y-auto" id="pg-body">
        <div class="flex justify-center py-10 text-gray-400 text-sm">กำลังโหลดข้อมูลห้องเรียน...</div>
      </div>
    </div>`,document.body.appendChild(p),p.querySelector("#pg-close").addEventListener("click",()=>p.remove()),p.addEventListener("click",I=>{I.target===p&&p.remove()});const j=p.querySelector("#pg-body");let G=0,X=null;try{const[I,y]=await Promise.all([ct(t).catch(()=>[]),Tn(t).catch(()=>({columns:[],scores:[]}))]);G=I.length;const m=(y.columns??[]).reduce((P,L)=>P+(L.max_score??0),0);if(m>0&&G>0){const P=(y.scores??[]).reduce((L,q)=>L+(q.final_score??0),0);X=Math.round(P/G/m*100)}}catch{}const ae=()=>{j.innerHTML=`
      <div class="bg-gray-50 rounded-2xl p-4 mb-4 text-xs text-gray-600 space-y-1">
        <p><strong class="text-gray-800">${x(_.subject_name??"—")}</strong> (${x(_.subject_code??"—")})</p>
        <p>ระดับชั้น ${x(_.grade_level??"—")} · ห้อง ${x(o.class_name??"—")} · นักเรียน ${G} คน</p>
        ${X!=null?`<p>คะแนนเฉลี่ยสะสมปัจจุบัน: <strong class="text-emerald-600">${X}%</strong></p>`:""}
      </div>
      <div class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1.5">หัวข้อที่จะสอนคาบนี้ <span class="text-red-400">*</span></label>
          <textarea id="pg-topic" rows="2" class="${Ze} resize-none" placeholder="เช่น สมการกำลังสอง, การสังเคราะห์แสง"></textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1.5">รูปแบบการสอนที่ต้องการ</label>
          <select id="pg-format" class="${Bt}">
            ${Is.map(L=>`<option value="${L.value}">${x(L.label)}</option>`).join("")}
          </select>
          <input id="pg-format-other" class="${Ze} mt-2 hidden" placeholder="พิมพ์รูปแบบที่ต้องการ" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1.5">จำนวนคาบ</label>
            <input id="pg-periods" type="number" min="1" max="10" value="1" class="${Ze}" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-gray-600 mb-1.5">นาทีต่อคาบ</label>
            <input id="pg-minutes" type="number" min="10" max="180" value="50" class="${Ze}" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1.5">สื่อ/เอกสารประกอบที่ต้องการให้ AI ช่วยออกแบบเพิ่มเติม (เลือกได้หลายรายการ)</label>
          <p class="text-xs text-gray-400 mb-1.5">รายการที่เลือกจะได้เป็น "คำสั่งสร้างภาพ" ให้นำไปวางในโหมดสร้างรูปภาพของ AI ต่อ (แนะนำ: ChatGPT โหมดสร้างรูปภาพ) เพื่อสร้างเป็นไฟล์ภาพจริง</p>
          <div id="pg-media" class="space-y-1.5">
            ${Ts.map(L=>`
              <label class="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" class="pg-media-cb rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" value="${L.key}" />
                ${x(L.text)}
              </label>`).join("")}
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1.5">ภาษาที่ต้องการให้ AI ตอบ</label>
          <select id="pg-lang" class="${Bt}">
            ${Object.entries(Ms).map(([L,q])=>`<option value="${L}">${x(q)}</option>`).join("")}
          </select>
        </div>
        <button id="pg-generate" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg transition">
          ✨ สร้าง Prompt
        </button>
      </div>`;const I=j.querySelector("#pg-format"),y=j.querySelector("#pg-format-other"),m=()=>[...j.querySelectorAll(".pg-media-cb")],P=()=>{const L=sa[I.value]??[];m().forEach(q=>{q.checked=L.includes(q.value)})};P(),I.addEventListener("change",()=>{y.classList.toggle("hidden",I.value!=="other"),P()}),j.querySelector("#pg-generate").addEventListener("click",()=>{var s;const L=j.querySelector("#pg-topic").value.trim();if(!L){T("กรุณาระบุหัวข้อที่จะสอนก่อนครับ","warning");return}const q=I.value==="other"?y.value.trim()||"ไม่ระบุ":((s=Is.find(l=>l.value===I.value))==null?void 0:s.label)??I.value,c=Math.max(1,parseInt(j.querySelector("#pg-periods").value,10)||1),a=Math.max(1,parseInt(j.querySelector("#pg-minutes").value,10)||50),v=m().filter(l=>l.checked).map(l=>Ts.find(r=>r.key===l.value)).filter(Boolean),D=j.querySelector("#pg-lang").value,W=Ms[D],Y=na({subjectName:_.subject_name??"—",subjectCode:_.subject_code??"—",gradeLevel:_.grade_level??"—",className:o.class_name??"—",studentCount:G,avgPct:X,topic:L,format:q,periods:c,minutesPerPeriod:a,isReligionSubj:f,mediaItems:v,langKey:D,langLabel:W});C&&localStorage.setItem("pp5_free_promptai_count",String(R+1)),te(Y,L)})},te=(I,y)=>{j.innerHTML=`
      <p class="text-xs text-gray-500 mb-2">คัดลอกข้อความด้านล่างไปวางใน ChatGPT / Gemini / Claude ของคุณครูได้เลยครับ</p>
      <textarea id="pg-output" readonly rows="14" class="w-full text-xs font-mono border border-gray-200 rounded-2xl p-3 bg-gray-50 text-gray-700 resize-none">${x(I)}</textarea>
      <div class="flex gap-2 mt-3">
        <button id="pg-copy" class="flex-1 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg transition">📋 คัดลอก Prompt</button>
        <button id="pg-back" class="px-4 py-3 rounded-2xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold transition">← แก้ไข</button>
      </div>
      <div class="mt-5 pt-4 border-t border-gray-100">
        <p class="text-xs font-semibold text-gray-700 mb-1">📄 ขั้นตอนถัดไป (ถ้าต้องการ): ดาวน์โหลดเป็นไฟล์ Word</p>
        <p class="text-xs text-gray-400 mb-2">พอ AI ตอบกลับมาแล้ว วางคำตอบทั้งหมดที่ได้ลงในช่องนี้ แล้วกดดาวน์โหลด — จะได้ไฟล์ Word (.doc) ที่เปิดแก้ไขต่อได้เลย</p>
        <textarea id="pg-ai-response" rows="8" class="${Ze} resize-y font-mono text-xs" placeholder="วางคำตอบจาก ChatGPT / Gemini / Claude ที่นี่..."></textarea>
        <button id="pg-download-word" class="w-full mt-2 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition">📄 ดาวน์โหลดเป็นไฟล์ Word (.doc)</button>
      </div>`,j.querySelector("#pg-copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(I),T("คัดลอก Prompt แล้วครับ","success")}catch{T("คัดลอกไม่สำเร็จ กรุณาเลือกข้อความแล้วคัดลอกเองครับ","error")}}),j.querySelector("#pg-back").addEventListener("click",ae),j.querySelector("#pg-download-word").addEventListener("click",()=>{const m=j.querySelector("#pg-ai-response").value.trim();if(!m){T("กรุณาวางคำตอบจาก AI ก่อนดาวน์โหลดครับ","warning");return}const P=`แผนการสอน_${As(_.subject_code)}_${As(y)}.doc`;aa(m,P),T("ดาวน์โหลดไฟล์ Word แล้วครับ","success")})};ae()}async function ra(e,t,o,d={}){return on(e,t,o,d)}async function an(e,t,o,d){var De,Ue,ft,ds,cs,us;let _="anonymous";try{_=((Ue=(De=(await _t.auth.getUser()).data)==null?void 0:De.user)==null?void 0:Ue.id)||_}catch{}const S=new Intl.DateTimeFormat("en",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit"}).formatToParts(new Date),O=`${(ft=S.find(B=>B.type==="year"))==null?void 0:ft.value}-${(ds=S.find(B=>B.type==="month"))==null?void 0:ds.value}`,f=`pp5_free_random_count_${_}_${O}`,u=(cs=window._pp5SystemCfg)==null?void 0:cs.freeRandomPickerLimit;let N=10;if(u!==void 0&&u!==""){const B=parseInt(u,10);Number.isFinite(B)&&(N=Math.max(10,B))}const R=()=>Math.max(0,parseInt(localStorage.getItem(f)||"0",10)||0),V=()=>localStorage.setItem(f,String(R()+1));(us=document.getElementById("random-picker-modal"))==null||us.remove();const C=()=>{b.innerHTML=`
      <div class="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col p-6 text-center gap-4 relative animate-fade">
        <button id="rp-paywall-close" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
        <div class="text-6xl mt-4">🔒</div>
        <p class="font-bold text-gray-700 text-lg">สิทธิ์สุ่มทดลองใช้งานครบแล้ว</p>
        <p class="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">ครูทั่วไปใช้การสุ่มได้ ${N} ครั้งต่อเดือน ครบแล้วจะเริ่มนับใหม่เดือนหน้า<br>สนับสนุนระบบเพื่อเปิดใช้งานแบบไม่จำกัด</p>
        <button id="rp-upgrade" class="mt-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition"
          style="background:linear-gradient(135deg,#f59e0b,#d97706)">⭐ ดูรายละเอียด/สนับสนุนโครงการ</button>
      </div>`,b.querySelector("#rp-paywall-close").addEventListener("click",()=>b.remove()),b.querySelector("#rp-upgrade").addEventListener("click",()=>{var B;b.remove(),(B=document.getElementById("btn-donate-float"))==null||B.click()})};let p;try{p=await Mn(e)}catch{p={mode:"none",picked_student_ids:[]}}let j=p.mode||"none",G=new Set((p.picked_student_ids||[]).map(Number)),X=new Set;const ae=new Map(o.map(B=>[B.id,B]));let te=Array.isArray(p.groups)?p.groups.map(B=>({no:B.no,items:(B.student_ids||[]).map(J=>ae.get(J)).filter(Boolean)})):null,ce="pick";const I=localStorage.getItem("pp5_rp_pick_method");let y=I==="wheel"?"wheel":localStorage.getItem("pp5_rp_effect")||"classic";["classic","grid","elimination","slot","wheel"].includes(y)||(y="classic"),I&&(I==="wheel"&&localStorage.setItem("pp5_rp_effect","wheel"),localStorage.removeItem("pp5_rp_pick_method"));let m=!1,P="all",L=null,q=!1,c=!1,a=0,v=localStorage.getItem("pp5_random_wheel_sound")!=="0";const D="pp5_random_wheel_duration_seconds",W=Number(localStorage.getItem(D));let Y=Number.isFinite(W)&&W>=2&&W<=12?W:5.2,s=null,l=!1;const r=`pp5_random_wheel_activities_${e}`,h=`pp5_random_wheel_remove_drawn_${e}`;let E=localStorage.getItem(h)==="1";const Z=B=>`${Number.isInteger(B)?B:B.toFixed(1)} วินาที`,Q=["ตอบคำถาม","สอนเพื่อน","เล่าเรื่อง","ร้องเพลง","เต้น 1 ท่า","วาดรูป"];let n=(()=>{try{const B=localStorage.getItem(r);if(B===null)return[...Q];const J=JSON.parse(B);return Array.isArray(J)?J.filter(pe=>typeof pe=="string").slice(0,30):[...Q]}catch{return[...Q]}})();function U(){const B=window.AudioContext||window.webkitAudioContext;if(!B)return null;try{s??(s=new B)}catch{return null}return s}function H(B,J,pe){const we=B.createOscillator(),se=B.createGain();we.type="triangle",we.frequency.setValueAtTime(1180-pe*420,J),se.gain.setValueAtTime(1e-4,J),se.gain.exponentialRampToValueAtTime(.026-pe*.006,J+.003),se.gain.exponentialRampToValueAtTime(1e-4,J+.045),we.connect(se),se.connect(B.destination),we.start(J),we.stop(J+.05)}function i(B,J){if(!v)return;const pe=U();pe&&(async()=>{try{await pe.resume()}catch{return}if(!v)return;const we=Math.min(64,Math.max(22,Math.round(J*1.25))),se=Array.from({length:we-1},(Se,he)=>{const ue=(he+1)/(we-1);return .5+3.2*ue*ue}),me=se.reduce((Se,he)=>Se+he,0),ge=pe.currentTime+.025,Ee=B/1e3;let be=ge;H(pe,be,0);for(let Se=1;Se<we;Se++)be+=Ee*.9*se[Se-1]/me,H(pe,be,Se/(we-1))})()}function g(){if(!v)return;const B=U();B&&(async()=>{try{await B.resume()}catch{return}if(!v)return;const J=B.currentTime+.02;[659.25,783.99,987.77,1318.51].forEach((pe,we)=>{const se=J+we*.105,me=B.createOscillator(),ge=B.createGain();me.type="sine",me.frequency.setValueAtTime(pe,se),ge.gain.setValueAtTime(1e-4,se),ge.gain.exponentialRampToValueAtTime(.065,se+.015),ge.gain.exponentialRampToValueAtTime(1e-4,se+.42),me.connect(ge),ge.connect(B.destination),me.start(se),me.stop(se+.44)})})()}const M=[{key:"classic",icon:"🎯",label:"คลาสสิก"},{key:"grid",icon:"🔦",label:"กริด"},{key:"elimination",icon:"💥",label:"ตัดออก"},{key:"slot",icon:"🎰",label:"สล็อต"},{key:"wheel",icon:"🎡",label:"วงล้อ"}],b=document.createElement("div");b.id="random-picker-modal",b.className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50",b.innerHTML=`
    <style>
      @keyframes rp-confetti-fall { to { transform: translateY(320px) rotate(540deg); opacity: 0; } }
      @keyframes rp-pop { 0% { transform: scale(0.7); opacity:0; } 60% { transform: scale(1.08); opacity:1; } 100% { transform: scale(1); opacity:1; } }
      @keyframes rp-wheel-burst { 0% { transform:translate(-50%,-50%) scale(.35) rotate(0);opacity:0; } 12% { opacity:1; } 100% { transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.8) rotate(var(--spin));opacity:0; } }
      .rp-pop { animation: rp-pop 0.45s cubic-bezier(.2,1.4,.4,1) both; }
      .rp-wheel-winner-card { animation:rp-pop .48s cubic-bezier(.2,1.4,.4,1) both; }
      .rp-grid-tile { position:relative; aspect-ratio:3/4; border-radius:10px; overflow:hidden; transition:transform .07s,box-shadow .07s; }
      .rp-grid-tile.rp-active { transform:scale(1.12); box-shadow:0 0 0 3px #f59e0b,0 0 14px rgba(245,158,11,.6); z-index:2; }
      .rp-grid-tile.rp-winner { transform:scale(1.18); box-shadow:0 0 0 4px #10b981,0 0 22px rgba(16,185,129,.65); z-index:3; animation:rp-pop .45s cubic-bezier(.2,1.4,.4,1) both; }
      .rp-elim-tile { position:relative; aspect-ratio:3/4; border-radius:8px; overflow:hidden; transition:opacity .22s,transform .22s; }
      .rp-elim-tile.rp-eliminated { opacity:.12; transform:scale(.85); }
      .rp-elim-tile.rp-last { box-shadow:0 0 0 3px #f59e0b,0 0 12px rgba(245,158,11,.5); z-index:1; }
      .rp-elim-tile.rp-winner { box-shadow:0 0 0 4px #10b981,0 0 20px rgba(16,185,129,.65); animation:rp-pop .45s cubic-bezier(.2,1.4,.4,1) both; z-index:2; }
      .rp-reel { transition:border-color .3s,box-shadow .3s; }
      .rp-reel.rp-locked { border-color:#f59e0b!important; box-shadow:0 0 10px rgba(245,158,11,.4)!important; }
      .rp-reel.rp-winner-reel { border-color:#10b981!important; box-shadow:0 0 20px rgba(16,185,129,.55)!important; }
      .rp-wheel-svg { transform-box:view-box;transform-origin:center center;will-change:transform; }
      @media (prefers-reduced-motion: reduce) { .rp-wheel-svg { transition-duration:1.4s!important; } .rp-wheel-burst-piece { animation-duration:1.1s!important; } }
    </style>
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden max-h-[94vh] flex flex-col">
      <div style="background:linear-gradient(135deg,#f59e0b,#ec4899);" class="px-5 py-4 flex items-center justify-between flex-shrink-0">
        <div class="min-w-0">
          <h3 class="text-white font-bold text-base">🎲 สุ่มในห้องเรียน</h3>
          <p class="text-white/80 text-xs mt-0.5 truncate">${x(t.class_name||"")} · ทั้งหมด ${o.length} คน</p>
        </div>
        <button id="rp-close" class="text-white/90 hover:text-white text-3xl leading-none px-2 flex-shrink-0">&times;</button>
      </div>
      <div class="flex border-b border-gray-100 flex-shrink-0">
        <button class="rp-tab flex-1 px-1 py-2.5 text-xs sm:text-sm font-semibold leading-tight transition" data-mode="pick">🎯 สุ่มรายชื่อ</button>
        <button class="rp-tab flex-1 px-1 py-2.5 text-xs sm:text-sm font-semibold leading-tight transition" data-mode="activities" aria-label="กิจกรรมในห้องเรียน">✨ กิจกรรมในห้องเรียน</button>
        <button class="rp-tab flex-1 px-1 py-2.5 text-xs sm:text-sm font-semibold leading-tight transition" data-mode="group">👥 สุ่มจัดกลุ่ม</button>
      </div>
      <div id="rp-body" class="p-5 overflow-y-auto flex-1"></div>
    </div>`,document.body.appendChild(b),b.addEventListener("click",B=>{B.target===b&&b.remove()}),b.querySelector("#rp-close").addEventListener("click",()=>b.remove());const $=b.querySelector("#rp-body"),ie=[...b.querySelectorAll(".rp-tab")],oe=B=>{ce=B,ie.forEach(J=>{const pe=J.dataset.mode===B;J.className=`rp-tab flex-1 py-2.5 text-sm font-semibold transition ${pe?"text-white":"text-gray-500 hover:text-gray-700"}`,J.style.background=pe?"linear-gradient(135deg,#f59e0b,#ec4899)":""}),B==="pick"?K():B==="activities"?Le("activities"):Re()};ie.forEach(B=>B.addEventListener("click",()=>{m||oe(B.dataset.mode)}));const re=()=>`
    <div class="mb-3 flex gap-1.5" role="group" aria-label="เลือกรูปแบบสุ่มรายชื่อ">
      ${M.map(B=>{const J=B.key===y;return`<button type="button" data-eff="${B.key}" aria-pressed="${J}" class="rp-eff min-w-0 flex-1 rounded-xl border py-2 text-center leading-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${J?"border-amber-400 bg-amber-50 text-amber-700":"border-gray-200 text-gray-500 hover:bg-gray-50"}"><span class="block text-base">${B.icon}</span><span class="mt-0.5 block truncate text-[9px] font-semibold">${B.label}</span></button>`}).join("")}
    </div>`;function ye(){$.querySelectorAll(".rp-eff").forEach(B=>B.addEventListener("click",()=>{m||(y=B.dataset.eff,localStorage.setItem("pp5_rp_effect",y),y==="wheel"?Le("students"):K())}))}const F=()=>j==="none"?new Set:j==="session"?X:G,k=async B=>{if(j!=="none"){if(j==="session"){X.add(B);return}G.add(B);try{await xs(e,{mode:j,pickedStudentIds:[...G]})}catch{}}},ee=async()=>{G=new Set,X=new Set;try{await Gt(e)}catch{}T("รีเซ็ตการสุ่มแล้ว","success"),ce==="pick"&&K()},de=async B=>{if(B!==j){j=B,G=new Set,X=new Set;try{await xs(e,{mode:B,pickedStudentIds:[]})}catch{}K()}};function K(){if(y==="wheel"){Le("students");return}const B=A(),J=F(),pe=B.filter(be=>!J.has(be.id)),we=B.length-pe.length,se=z(),me=(be,Se)=>{const he=`hsl(${be.id*47%360},60%,55%)`,ue=be.image_url?`<img src="${x(be.image_url)}" class="w-full h-full object-cover" />`:`<div class="w-full h-full flex items-center justify-center font-bold text-white text-sm" style="background:${he}">${x((be.full_name??"?").charAt(0))}</div>`;return`<div class="${Se}" data-id="${be.id}">${ue}<div class="absolute bottom-0 left-0 right-0 text-[8px] text-white text-center truncate px-0.5 pb-0.5" style="background:rgba(0,0,0,.45)">ที่ ${be.seat_no??""}</div></div>`},ge=(be,Se=!1)=>`<div id="rp-reel-${be}" class="rp-reel rounded-2xl border-2 border-gray-200 bg-white" style="width:${Se?104:86}px;height:${Se?148:124}px;flex-shrink:0;"><div class="rp-reel-inner flex flex-col items-center justify-center h-full p-2 gap-1" style="transition:opacity .06s ease;"><div class="flex-1 w-full rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center text-gray-300 text-2xl font-bold">?</div><div class="text-[9px] font-bold text-gray-500 truncate w-full text-center leading-none">—</div><div class="text-[8px] text-gray-400 leading-none mt-0.5">·</div></div></div>`,Ee=()=>y==="grid"?`
        <div id="rp-stage" class="rounded-2xl border-2 border-dashed overflow-hidden mb-4 transition-all" style="border-color:#fde68a;background:rgba(254,243,199,.4);">
          <p id="rp-hint" class="text-xs text-gray-400 text-center pt-3 pb-1.5">กดปุ่มด้านล่างเพื่อเริ่มสุ่ม</p>
          <div id="rp-grid" class="grid gap-1 px-2 pb-2" style="grid-template-columns:repeat(auto-fill,minmax(54px,1fr))">
            ${pe.map(be=>me(be,"rp-grid-tile")).join("")}
          </div>
        </div>`:y==="elimination"?`
        <div id="rp-stage" class="rounded-2xl border-2 border-dashed overflow-hidden mb-4 transition-all" style="border-color:#fde68a;background:rgba(254,243,199,.4);">
          <div class="flex items-center justify-between pt-2.5 pb-1 px-3">
            <p id="rp-hint" class="text-xs text-gray-400">กดปุ่มด้านล่างเพื่อเริ่มสุ่ม</p>
            <span id="rp-elim-counter" class="text-xs font-bold text-gray-500">${pe.length} คน</span>
          </div>
          <div id="rp-elim-grid" class="grid gap-1 px-2 pb-2 overflow-y-auto" style="grid-template-columns:repeat(auto-fill,minmax(48px,1fr));max-height:210px;">
            ${pe.map(be=>me(be,"rp-elim-tile")).join("")}
          </div>
        </div>`:y==="slot"?`
        <div id="rp-stage" class="rounded-2xl border-2 border-dashed py-4 px-4 text-center mb-4 transition-all" style="border-color:#fde68a;background:rgba(254,243,199,.4);">
          <p id="rp-hint" class="text-xs text-gray-400 mb-4">กดปุ่มด้านล่างเพื่อเริ่มสุ่ม</p>
          <div class="flex justify-center items-center gap-2">
            ${ge(0)}
            <div class="font-bold text-amber-300 text-lg leading-none">✦</div>
            ${ge(1,!0)}
            <div class="font-bold text-amber-300 text-lg leading-none">✦</div>
            ${ge(2)}
          </div>
        </div>`:`
        <div id="rp-stage" class="rounded-2xl border-2 border-dashed py-6 px-4 text-center mb-4 transition-all" style="border-color:#fde68a;background:rgba(254,243,199,.4);">
          <p id="rp-hint" class="text-xs text-gray-400 mb-3">กดปุ่มด้านล่างเพื่อเริ่มสุ่ม</p>
          <div id="rp-avatar" class="mx-auto mb-3 w-28 h-36 rounded-3xl overflow-hidden bg-gray-200 items-center justify-center" style="display:none;opacity:0;box-shadow:0 8px 24px rgba(0,0,0,.18),0 2px 6px rgba(0,0,0,.10);"></div>
          <p id="rp-name" class="text-2xl sm:text-3xl font-extrabold text-gray-700 truncate px-2">—</p>
          <p id="rp-code" class="text-xs text-gray-400 mt-1 font-mono"></p>
        </div>`;$.innerHTML=`
      ${re()}
      <div class="mb-3">
        <p class="mb-2 text-xs font-semibold text-gray-600">รายชื่อที่จะสุ่ม</p>
        <div class="flex gap-2" role="group" aria-label="เลือกกลุ่มนักเรียน">
          <button type="button" data-wheel-pool="all" aria-pressed="${P==="all"}" class="flex-1 rounded-xl border px-2 py-2 text-xs font-semibold ${P==="all"?"border-pink-300 bg-pink-50 text-pink-700":"border-gray-200 text-gray-500"}">ทั้งห้อง · ${o.length}</button>
          <button type="button" data-wheel-pool="present" aria-pressed="${P==="present"}" class="flex-1 rounded-xl border px-2 py-2 text-xs font-semibold ${P==="present"?"border-pink-300 bg-pink-50 text-pink-700":"border-gray-200 text-gray-500"}">✅ มาเรียนวันนี้${P==="present"&&L?` · ${B.length}`:""}</button>
        </div>
        <p class="mt-1.5 text-[11px] leading-5 text-gray-500">${x(P==="present"?se:`ทั้งห้อง ${o.length} คน`)} · นับสถานะมาเรียนและมาสาย</p>
      </div>
      <div class="flex items-center gap-2 mb-3">
        <select id="rp-mode" class="${Bt} flex-1 text-xs">
          ${qs.map(be=>`<option value="${be.value}" ${be.value===j?"selected":""}>${be.label}</option>`).join("")}
        </select>
        <button id="rp-reset" class="flex-shrink-0 px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-500 hover:bg-gray-50">🔄 รีเซ็ต</button>
      </div>
      ${j!=="none"?`<p id="rp-counter" class="text-[11px] text-gray-400 mb-3">สุ่มไปแล้ว ${we} / ${B.length} คน${pe.length===0&&B.length?" — ครบทุกคนแล้ว!":""}</p>`:""}
      ${Ee()}
      <button id="rp-go" class="w-full py-3.5 rounded-2xl text-white font-bold text-base shadow-lg transition active:scale-[0.98]" style="background:linear-gradient(135deg,#f59e0b,#ec4899);">🎲 สุ่มเลย!</button>`,ye(),le(),$.querySelector("#rp-mode").addEventListener("change",be=>de(be.target.value)),$.querySelector("#rp-reset").addEventListener("click",()=>{m||ee()}),$.querySelector("#rp-go").addEventListener("click",()=>bt())}const w=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok"}).format(new Date);async function ne(){c=!0,q=!1;try{const B=await gs(e,w());L=new Set(B.filter(J=>["present","late"].includes(J.status)).map(J=>Number(J.student_id)))}catch{L=new Set,q=!0}finally{c=!1}}const A=()=>P==="present"?L?o.filter(B=>L.has(Number(B.id))):[]:o,z=()=>L===null?c?"กำลังโหลดข้อมูลเช็กชื่อวันนี้…":"เลือก “มาเรียนวันนี้” เพื่อโหลดข้อมูลเช็กชื่อ":q?"โหลดข้อมูลเช็กชื่อไม่สำเร็จ กด “มาเรียนวันนี้” อีกครั้งเพื่อลองใหม่":L.size===0?"วันนี้ยังไม่มีข้อมูลเช็กชื่อในห้องนี้":`มีนักเรียนมา/สายวันนี้ ${A().length} คน`,le=()=>{$.querySelectorAll("[data-wheel-pool]").forEach(B=>B.addEventListener("click",async()=>{m||(P=B.dataset.wheelPool,P==="present"&&!c&&(L===null||q)&&(L=null,c=!0,y==="wheel"?Le("students"):K(),await ne()),ce==="pick"&&(y==="wheel"?Le("students"):K()))}))};function xe(B){if(!B.length)return'<div class="flex aspect-square w-full items-center justify-center rounded-full border border-gray-200 bg-gray-50 px-8 text-center text-sm leading-6 text-gray-500">ยังไม่มีตัวเลือกในวงล้อ</div>';const J=180,pe=166,we=B.length>12?115:105,se=360/B.length,me=["#fce7f3","#ffffff","#fbcfe8","#ffffff","#f9a8d4","#ffffff"],ge=(be,Se)=>{const he=be*Math.PI/180;return[J+Se*Math.cos(he),J+Se*Math.sin(he)]},Ee=B.map((be,Se)=>{const he=-90+Se*se,ue=he+se,[ve,fe]=ge(he,pe),[_e,$e]=ge(ue,pe),[Ie,je]=ge(he+se/2,we),We=B.length===1?"":`M ${J} ${J} L ${ve.toFixed(2)} ${fe.toFixed(2)} A ${pe} ${pe} 0 ${se>180?1:0} 1 ${_e.toFixed(2)} ${$e.toFixed(2)} Z`,Ge=he+se/2+90,pt=Ge>90&&Ge<270?Ge+180:Ge,Ke=String(be.wheelLabel??be.label??"").slice(0,B.length>12?7:13);return B.length===1?`<circle cx="${J}" cy="${J}" r="${pe}" fill="${me[Se%me.length]}" stroke="white" stroke-width="2"/><text x="${J}" y="${J-100}" text-anchor="middle" dominant-baseline="middle" transform="rotate(0 ${J} ${J-100})" font-size="14" font-weight="700" fill="#3f2936">${x(Ke)}</text>`:`<path d="${We}" fill="${me[Se%me.length]}" stroke="white" stroke-width="2"/><text x="${Ie.toFixed(2)}" y="${je.toFixed(2)}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${pt.toFixed(1)} ${Ie.toFixed(2)} ${je.toFixed(2)})" font-size="${B.length>16?8:B.length>10?9:11}" font-weight="700" fill="#3f2936">${x(Ke)}</text>`}).join("");return`<svg id="rp-wheel-svg" class="rp-wheel-svg block h-full w-full rounded-full border-2 border-white drop-shadow-md" viewBox="0 0 360 360" role="img" aria-label="วงล้อสุ่ม ${B.length} ตัวเลือก" style="transform:rotate(${a}deg);transition:transform 4.8s cubic-bezier(.12,.72,.15,1)">${Ee}</svg>`}function qe(B,J){var Se;(Se=document.getElementById("rp-wheel-winner"))==null||Se.remove();const pe=J==="students",we=pe?B.value:null,se=pe?we.full_name:B.value,me=document.createElement("div");me.id="rp-wheel-winner",me.className="fixed inset-0 z-[10010] flex items-center justify-center overflow-hidden bg-slate-950/65 p-5 backdrop-blur-[2px]",me.innerHTML=`
      <div class="pointer-events-none absolute inset-0" aria-hidden="true"></div>
      <section role="dialog" aria-modal="true" aria-labelledby="rp-wheel-winner-title" class="rp-wheel-winner-card relative z-10 w-full max-w-sm overflow-hidden rounded-3xl border border-pink-100 bg-white px-6 py-7 text-center shadow-2xl">
        <div class="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-amber-400 via-pink-500 to-violet-500"></div>
        <p class="text-sm font-bold text-pink-700">🎉 ยินดีด้วย!</p>
        <h2 id="rp-wheel-winner-title" class="mt-1 text-2xl font-extrabold leading-tight text-slate-900">${pe?"ผู้โชคดีคือ":"กิจกรรมที่ได้คือ"}</h2>
        ${pe?`<div class="mx-auto mt-5 h-28 w-28 overflow-hidden rounded-full border-4 border-pink-100 bg-pink-50 shadow-lg">${we.image_url?`<img src="${x(we.image_url)}" alt="" class="h-full w-full object-cover"/>`:`<div class="flex h-full w-full items-center justify-center bg-pink-100 text-4xl font-extrabold text-pink-700">${x((se||"?").charAt(0))}</div>`}</div>`:'<div class="mx-auto mt-5 flex h-28 w-28 items-center justify-center rounded-full bg-amber-50 text-5xl shadow-inner" aria-hidden="true">✨</div>'}
        <p class="mt-4 break-words text-3xl font-extrabold leading-tight text-slate-900">${x(se)}</p>
        ${pe&&we.seat_no?`<p class="mt-1 text-sm font-semibold text-slate-500">เลขที่ ${x(we.seat_no)}</p>`:""}
        <button type="button" data-wheel-winner-close class="mt-6 min-h-12 w-full rounded-xl bg-pink-600 px-5 py-3 text-base font-bold text-white shadow-lg shadow-pink-200 transition hover:bg-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2">รับทราบ</button>
      </section>`,document.body.appendChild(me);const ge=["#f59e0b","#ec4899","#10b981","#6366f1","#ef4444","#06b6d4","#8b5cf6","#f97316"],Ee=me.firstElementChild;for(let he=0;he<64;he++){const ue=document.createElement("i"),ve=Math.random()*Math.PI*2,fe=130+Math.random()*340,_e=Math.random()*220;ue.className="rp-wheel-burst-piece absolute left-1/2 top-1/2 h-3 w-2 rounded-sm",ue.style.cssText=`--dx:${Math.cos(ve)*fe}px;--dy:${Math.sin(ve)*fe+90}px;--spin:${360+Math.random()*720}deg;background:${ge[he%ge.length]};animation:rp-wheel-burst ${1.4+Math.random()*.8}s ${_e}ms cubic-bezier(.18,.68,.28,1) both;`,Ee.appendChild(ue)}const be=()=>{var he;me.remove(),(he=$.querySelector("#rp-wheel-spin"))==null||he.focus()};me.querySelector("[data-wheel-winner-close]").addEventListener("click",be),me.addEventListener("click",he=>{he.target===me&&be()}),me.addEventListener("keydown",he=>{he.key==="Escape"&&be()}),me.querySelector("[data-wheel-winner-close]").focus()}function Le(B){var ge,Ee,be,Se,he,ue,ve,fe,_e;const J=P==="present"?L?o.filter($e=>L.has(Number($e.id))):[]:o,pe=J.filter($e=>!F().has($e.id)),we=pe.length||!["cycle","session"].includes(j)?pe:J,se=B==="students"?we.map($e=>({kind:"student",value:$e,label:$e.full_name,wheelLabel:$e.seat_no?`ที่ ${$e.seat_no}`:$e.full_name})):n.map(($e,Ie)=>({kind:"activity",value:$e,label:$e,wheelLabel:$e,index:Ie})),me=L===null?"เลือก “มาเรียนวันนี้” เพื่อโหลดข้อมูลเช็กชื่อ":q?"โหลดข้อมูลเช็กชื่อไม่สำเร็จ ลองใหม่ได้":L.size===0?"วันนี้ยังไม่มีข้อมูลเช็กชื่อในห้องนี้":`มีนักเรียนมา/สายวันนี้ ${o.filter($e=>L.has(Number($e.id))).length} คน`;$.innerHTML=`
      ${B==="students"?re():'<h4 class="mb-3 text-sm font-bold text-gray-800">✨ วงล้อกิจกรรมในห้องเรียน</h4>'}
      ${B==="students"?`
        <div class="mb-3 flex items-center gap-2">
          <select id="rp-mode" class="${Bt} min-w-0 flex-1 text-xs">
            ${qs.map($e=>`<option value="${$e.value}" ${$e.value===j?"selected":""}>${$e.label}</option>`).join("")}
          </select>
          <button id="rp-reset" type="button" class="flex-shrink-0 rounded-xl border border-gray-200 px-3 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500">🔄 รีเซ็ต</button>
        </div>
        ${j!=="none"?`<p class="mb-2 text-[11px] text-gray-400">สุ่มไปแล้ว ${J.length-pe.length} / ${J.length} คน</p>`:""}
        <div class="mb-4">
          <p class="mb-2 text-xs font-semibold text-gray-600">รายชื่อที่จะหมุน</p>
          <div class="flex gap-2" role="group" aria-label="เลือกกลุ่มนักเรียน">
            <button type="button" data-wheel-pool="all" aria-pressed="${P==="all"}" class="flex-1 rounded-xl border px-2 py-2 text-xs font-semibold ${P==="all"?"border-pink-300 bg-pink-50 text-pink-700":"border-gray-200 text-gray-500"}">ทั้งห้อง · ${o.length}</button>
            <button type="button" data-wheel-pool="present" aria-pressed="${P==="present"}" class="flex-1 rounded-xl border px-2 py-2 text-xs font-semibold ${P==="present"?"border-pink-300 bg-pink-50 text-pink-700":"border-gray-200 text-gray-500"}">✅ มาเรียนวันนี้</button>
          </div>
          <p class="mt-1.5 text-[11px] leading-5 text-gray-500">${x(P==="present"?me:j==="none"?`ทั้งห้อง ${o.length} คน`:`เหลือ ${pe.length} คนที่ยังไม่ถูกสุ่มตามโหมดจำชื่อ`)} · นับสถานะมาเรียนและมาสาย</p>
        </div>`:`
        <div class="mb-3">
          <button id="rp-wheel-settings-toggle" type="button" aria-expanded="${l}" class="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-gray-200 px-3 py-2.5 text-left text-sm font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500">
            <span>⚙️ ตั้งค่าตัวเลือกกิจกรรม <span class="font-normal text-gray-500">(${n.length}/30)</span></span>
            <span aria-hidden="true">${l?"ซ่อน ▲":"แก้ไข ▼"}</span>
          </button>
          ${l?`<section class="mt-2 rounded-xl border border-gray-200 p-3" aria-label="ตั้งค่าตัวเลือกกิจกรรม">
          <form id="rp-wheel-activity-form" class="mt-2 flex gap-2">
            <input id="rp-wheel-activity-input" type="text" maxlength="48" class="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-100" placeholder="เพิ่มกิจกรรม เช่น ตอบคำถาม" ${n.length>=30?"disabled":""}/>
            <button type="submit" class="rounded-xl bg-pink-600 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50" ${n.length>=30?"disabled":""}>เพิ่ม</button>
          </form>
          <ul class="mt-2 max-h-28 space-y-1 overflow-y-auto">${n.map(($e,Ie)=>`<li class="flex items-center justify-between gap-2 text-xs text-gray-700"><span class="min-w-0 truncate">${x($e)}</span><button type="button" data-remove-wheel-activity="${Ie}" aria-label="ลบ ${x($e)}" class="rounded-lg px-2 py-1 text-gray-400 hover:bg-gray-100 hover:text-red-600">ลบ</button></li>`).join("")||'<li class="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">ไม่มีตัวเลือกเหลือ เปิดเพิ่มรายการหรือคืนค่าเริ่มต้นได้ที่นี่</li>'}</ul>
          <button id="rp-wheel-restore-defaults" type="button" class="mt-2 min-h-10 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50">↩ คืนค่ากิจกรรมเริ่มต้น (${Q.length} รายการ)</button>
          <label class="mt-3 flex cursor-pointer items-start gap-2 border-t border-gray-100 pt-3 text-xs text-gray-700">
            <input id="rp-wheel-remove-drawn" type="checkbox" class="mt-0.5 h-4 w-4 accent-pink-600" ${E?"checked":""} ${m?"disabled":""}/>
            <span><span class="font-semibold">สุ่มแล้วตัดกิจกรรมออกจากวงล้อ</span><span class="mt-0.5 block text-[11px] leading-5 text-gray-500">ปิดไว้หากต้องการให้กิจกรรมเดิมสุ่มซ้ำได้</span></span>
          </label>
          <p class="mt-1 text-[10px] text-gray-400">เก็บรายการไว้ในเบราว์เซอร์ของอุปกรณ์นี้</p>
          </section>`:""}
        </div>`}
      <div class="relative mx-auto mb-3 aspect-square w-full max-w-[320px] p-1">
        ${xe(se)}
        ${se.length?'<div aria-hidden="true" class="absolute left-1/2 top-0 z-10 h-0 w-0 -translate-x-1/2 border-x-[13px] border-t-[25px] border-x-transparent border-t-slate-900"></div><div aria-hidden="true" class="absolute left-1/2 top-1/2 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-pink-600 shadow"></div>':""}
      </div>
      <div class="mb-2 flex justify-end">
        <button id="rp-wheel-sound" type="button" aria-pressed="${v}" class="rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500" ${m?"disabled":""}>${v?"🔊 เสียงเปิด":"🔇 เสียงปิด"}</button>
      </div>
      <div class="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-gray-50 px-3 py-2">
        <label for="rp-wheel-duration" class="whitespace-nowrap text-xs font-semibold text-gray-700">ระยะเวลาหมุน</label>
        <input id="rp-wheel-duration" type="range" min="2" max="12" step="0.5" value="${Y}" aria-label="กำหนดระยะเวลาหมุนวงล้อ 2 ถึง 12 วินาที" class="min-w-[120px] flex-1 accent-pink-600" ${m?"disabled":""}/>
        <output id="rp-wheel-duration-value" for="rp-wheel-duration" class="min-w-[62px] text-right text-xs font-bold tabular-nums text-pink-700">${Z(Y)}</output>
      </div>
      <p id="rp-wheel-result" role="status" aria-live="polite" class="mb-3 min-h-7 text-center text-lg font-bold text-gray-800">${se.length?`พร้อมหมุน · ${se.length} ตัวเลือก`:B==="students"?"ไม่มีรายชื่อให้สุ่ม":"กิจกรรมหมดแล้ว · เปิดตั้งค่าเพื่อเพิ่มหรือคืนค่ารายการ"}</p>
      <button id="rp-wheel-spin" type="button" class="w-full rounded-xl bg-pink-600 px-4 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-pink-700 active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-50" ${!se.length||B==="students"&&P==="present"&&(L===null||q||c)?"disabled":""}>${B==="students"?"🎡 หมุนวงล้อสุ่มรายชื่อ":"✨ หมุนวงล้อกิจกรรม"}</button>`,B==="students"?(ye(),(ge=$.querySelector("#rp-mode"))==null||ge.addEventListener("change",$e=>de($e.target.value)),(Ee=$.querySelector("#rp-reset"))==null||Ee.addEventListener("click",()=>{m||ee()})):((be=$.querySelector("#rp-wheel-settings-toggle"))==null||be.addEventListener("click",()=>{m||(l=!l,Le("activities"))}),(Se=$.querySelector("#rp-wheel-restore-defaults"))==null||Se.addEventListener("click",()=>{m||(n=[...Q],l=!0,localStorage.setItem(r,JSON.stringify(n)),Le("activities"),T("คืนค่ากิจกรรมเริ่มต้นแล้ว","success"))})),le(),(he=$.querySelector("#rp-wheel-activity-form"))==null||he.addEventListener("submit",$e=>{var We;$e.preventDefault();const Ie=$.querySelector("#rp-wheel-activity-input"),je=Ie.value.trim();if(!je){Ie.focus();return}if(n.some(Ge=>Ge.toLocaleLowerCase()===je.toLocaleLowerCase())){T("มีรายการนี้ในวงล้อแล้ว","warning");return}n.length>=30||(n=[...n,je],localStorage.setItem(r,JSON.stringify(n)),Le("activities"),(We=$.querySelector("#rp-wheel-activity-input"))==null||We.focus())}),$.querySelectorAll("[data-remove-wheel-activity]").forEach($e=>$e.addEventListener("click",()=>{m||(n.splice(Number($e.dataset.removeWheelActivity),1),localStorage.setItem(r,JSON.stringify(n)),Le("activities"))})),(ue=$.querySelector("#rp-wheel-remove-drawn"))==null||ue.addEventListener("change",$e=>{m||(E=$e.currentTarget.checked,localStorage.setItem(h,E?"1":"0"))}),(ve=$.querySelector("#rp-wheel-sound"))==null||ve.addEventListener("click",$e=>{m||(v=!v,localStorage.setItem("pp5_random_wheel_sound",v?"1":"0"),$e.currentTarget.setAttribute("aria-pressed",String(v)),$e.currentTarget.textContent=v?"🔊 เสียงเปิด":"🔇 เสียงปิด")}),(fe=$.querySelector("#rp-wheel-duration"))==null||fe.addEventListener("input",$e=>{m||(Y=Number($e.currentTarget.value),localStorage.setItem(D,String(Y)),$.querySelector("#rp-wheel-duration-value").textContent=Z(Y))}),(_e=$.querySelector("#rp-wheel-spin"))==null||_e.addEventListener("click",()=>Te(se,B))}function Te(B,J){var Ge,pt;if(m||!B.length)return;if(!d&&R()>=N){C();return}let pe=B,we=!1;if(J==="students"){const ot=(P==="present"?o.filter(Xe=>L==null?void 0:L.has(Number(Xe.id))):o).filter(Xe=>!F().has(Xe.id));if(ot.length)pe=ot.map(Xe=>B.find(yt=>yt.value.id===Xe.id)).filter(Boolean);else if(j==="manual"){T("สุ่มครบทุกคนแล้ว — กดรีเซ็ตในแท็บสุ่มรายชื่อเพื่อเริ่มรอบใหม่","warning");return}else["cycle","session"].includes(j)&&(pe=B,we=!0)}if(!pe.length){T("ไม่มีตัวเลือกให้สุ่ม","warning");return}m=!0;const se=Math.floor(Math.random()*pe.length),me=pe[se],ge=B,Ee=ge.indexOf(me),be=360/ge.length,Se=-90+(Ee+.5)*be,he=a,ve=(((-90-Se)%360+360)%360-he%360+360)%360;a+=360*5+ve;const fe=$.querySelector("#rp-wheel-svg"),_e=$.querySelector("#rp-wheel-spin"),$e=$.querySelector("#rp-wheel-result"),Ie=a;(Ge=$.querySelector("#rp-wheel-duration"))==null||Ge.setAttribute("disabled",""),_e.disabled=!0,(pt=$.querySelector("#rp-wheel-sound"))==null||pt.setAttribute("disabled",""),_e.textContent="กำลังหมุน...",$e.textContent="วงล้อกำลังหมุน";const je=Y*1e3;i(je,ge.length);const We=()=>new Promise(Ke=>{if(!fe){setTimeout(Ke,je);return}let ot=!1;const Xe=()=>{ot||(ot=!0,fe.style.transform=`rotate(${Ie}deg)`,Ke())};try{const yt=fe.animate([{transform:`rotate(${he}deg)`},{transform:`rotate(${Ie}deg)`}],{duration:je,easing:"cubic-bezier(.12,.72,.15,1)",fill:"forwards"});yt.onfinish=()=>{Xe(),yt.cancel()},yt.oncancel=Xe,setTimeout(Xe,je+250)}catch{fe.style.transition=`transform ${je}ms cubic-bezier(.12,.72,.15,1)`,fe.style.transform=`rotate(${he}deg)`,fe.getBoundingClientRect().width,requestAnimationFrame(()=>{fe.style.transform=`rotate(${Ie}deg)`}),setTimeout(Xe,je)}});(async()=>{if(await We(),we){G=new Set,X=new Set;try{await Gt(e)}catch{}}J==="students"&&await k(me.value.id);const Ke=J==="students"?`🎉 ${me.value.full_name}`:`🎉 ${me.value}`;if(J==="activities"&&E){const ot=n.indexOf(me.value);ot>=0&&(n.splice(ot,1),localStorage.setItem(r,JSON.stringify(n)))}$e.textContent=Ke,d||V(),m=!1,_e.disabled=!1,_e.textContent="🎡 หมุนอีกครั้ง",J==="students"&&ce==="pick"&&y==="wheel"?(Le("students"),$.querySelector("#rp-wheel-result").textContent=Ke):J==="activities"&&ce==="activities"&&(Le("activities"),$.querySelector("#rp-wheel-result").textContent=Ke),qe(me,J),g()})()}function bt(){if(m)return;if(!d&&R()>=N){C();return}if(P==="present"&&(L===null||q||c)){T("กำลังโหลดหรือโหลดรายชื่อมาเรียนวันนี้ไม่สำเร็จ","warning");return}const B=A();let J=B.filter(ge=>!F().has(ge.id)),pe=!1;if(J.length===0){if(!B.length){T("ไม่มีรายชื่อในกลุ่มที่เลือกให้สุ่ม","warning");return}if(j==="manual"){T('สุ่มครบทุกคนแล้ว — กดปุ่ม "รีเซ็ต" เพื่อเริ่มรอบใหม่',"warning");return}J=B,pe=j==="cycle"||j==="session"}m=!0;const we=$.querySelector("#rp-go");we.disabled=!0,we.textContent="🎰 กำลังสุ่ม...";const se=J[Math.floor(Math.random()*J.length)],me=async()=>{if(pe){G=new Set,X=new Set;try{await Gt(e)}catch{}}await k(se.id),d||V(),setTimeout(()=>{m=!1;const ge=A(),Ee=F(),be=ge.length-ge.filter(ue=>!Ee.has(ue.id)).length,Se=$.querySelector("#rp-counter");if(Se){const ue=ge.length-be;Se.textContent=`สุ่มไปแล้ว ${be} / ${ge.length} คน${ue===0&&ge.length?" — ครบทุกคนแล้ว!":""}`}const he=$.querySelector("#rp-go");if(he)if(y==="classic")he.disabled=!1,he.textContent="🎲 สุ่มอีกครั้ง";else{he.disabled=!1,he.textContent="🔁 สุ่มใหม่";const ue=he.cloneNode(!0);he.replaceWith(ue),ue.addEventListener("click",()=>K())}},900)};y==="grid"?Be(J,se,me):y==="elimination"?Ne(J,se,me):y==="slot"?ze(J,se,me):He(J,se,me)}function Qe(B,J){B.style.transition="opacity 0.2s ease",B.style.opacity="0",setTimeout(()=>{B.style.borderStyle="solid",B.style.borderColor="#10b981",B.style.boxShadow="0 0 0 6px rgba(16,185,129,.12), 0 0 30px rgba(16,185,129,.25)",B.innerHTML=`<div class="py-5 px-4 text-center">
        <p class="text-xs text-gray-400 mb-3">🎉 ได้คนนี้แหละ!</p>
        <div class="mx-auto mb-3 w-28 h-36 rounded-3xl overflow-hidden bg-gray-200 rp-pop" style="box-shadow:0 8px 24px rgba(0,0,0,.18);">${J.image_url?`<img src="${x(J.image_url)}" class="w-full h-full object-cover" />`:`<div class="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-400">${x((J.full_name??"?").charAt(0))}</div>`}</div>
        <p class="text-2xl sm:text-3xl font-extrabold text-gray-700 truncate px-2 rp-pop">${x(J.full_name)}</p>
        <p class="text-xs text-gray-400 mt-1 font-mono">${J.seat_no?`เลขที่ ${J.seat_no}`:""}</p>
      </div>`,B.style.opacity="1",js(B)},220)}function He(B,J,pe){const we=$.querySelector("#rp-stage"),se=$.querySelector("#rp-name"),me=$.querySelector("#rp-code"),ge=$.querySelector("#rp-hint"),Ee=$.querySelector("#rp-avatar");se.classList.remove("rp-pop"),Ee==null||Ee.classList.remove("rp-pop"),we.style.borderStyle="dashed",we.style.borderColor="#fbbf24",we.style.boxShadow="none";const be=(ve,fe=!1)=>{Ee&&(Ee.style.display="flex",Ee.style.transition=fe?"opacity 0.06s ease":"opacity 0.3s ease",Ee.style.opacity="0",setTimeout(()=>{Ee.innerHTML=ve.image_url?`<img src="${ve.image_url}" class="w-full h-full object-cover" />`:`<div class="w-full h-full flex items-center justify-center text-3xl font-bold text-gray-400">${(ve.full_name??"?").charAt(0)}</div>`,Ee.style.opacity="1"},fe?30:80))};be(B[Math.floor(Math.random()*B.length)],!0);let Se=0,he=55;const ue=()=>{const ve=B[Math.floor(Math.random()*B.length)];se.textContent=ve.full_name,me.textContent=ve.seat_no?`เลขที่ ${ve.seat_no}`:"",be(ve,!0),Se++,Se<26?(he=Math.min(he*1.13,420),setTimeout(ue,he)):(se.textContent=J.full_name,me.textContent=J.seat_no?`เลขที่ ${J.seat_no}`:"",be(J,!1),Ee==null||Ee.classList.add("rp-pop"),se.classList.add("rp-pop"),we.style.borderStyle="solid",we.style.borderColor="#10b981",we.style.boxShadow="0 0 0 6px rgba(16,185,129,.12), 0 0 30px rgba(16,185,129,.25)",ge&&(ge.textContent="🎉 ได้คนนี้แหละ!"),js(we),pe())};ue()}function Be(B,J,pe){const we=$.querySelector("#rp-stage"),se=$.querySelector("#rp-hint"),me=$.querySelector("#rp-grid");if(!me)return He(B,J,pe);let ge=[...me.querySelectorAll(".rp-grid-tile")],Ee=ge.find(ve=>Number(ve.dataset.id)===J.id);if(!Ee){const ve=`hsl(${J.id*47%360},60%,55%)`,fe=Math.floor(Math.random()*ge.length);ge[fe].dataset.id=J.id,ge[fe].innerHTML=(J.image_url?`<img src="${x(J.image_url)}" class="w-full h-full object-cover" />`:`<div class="w-full h-full flex items-center justify-center font-bold text-white text-sm" style="background:${ve}">${x((J.full_name??"?").charAt(0))}</div>`)+`<div class="absolute bottom-0 left-0 right-0 text-[8px] text-white text-center truncate px-0.5 pb-0.5" style="background:rgba(0,0,0,.45)">ที่ ${J.seat_no??""}</div>`,Ee=ge[fe]}se&&(se.textContent="กำลังสุ่ม..."),we.style.borderColor="#fbbf24";let be=null,Se=0,he=38;const ue=()=>{be==null||be.classList.remove("rp-active");const ve=ge[Math.floor(Math.random()*ge.length)];ve.classList.add("rp-active"),be=ve,Se++,Se<36?(he=Math.min(he*1.1,520),setTimeout(ue,he)):(be==null||be.classList.remove("rp-active"),Ee.classList.add("rp-winner"),se&&(se.textContent=`🎉 ที่ ${J.seat_no??""} ${J.full_name}`),Ee.scrollIntoView({behavior:"smooth",block:"nearest"}),setTimeout(()=>{Qe(we,J),pe()},900))};ue()}function Ne(B,J,pe){const we=$.querySelector("#rp-stage"),se=$.querySelector("#rp-hint"),me=$.querySelector("#rp-elim-grid"),ge=$.querySelector("#rp-elim-counter");if(!me)return He(B,J,pe);se&&(se.textContent="กำลังตัดออก...");const Ee=B.filter(fe=>fe.id!==J.id).sort(()=>Math.random()-.5),be=Ee.length;let Se=B.length,he=0;const ue=fe=>fe<.55?50:fe<.8?50+(fe-.55)/.25*260:310+Math.pow((fe-.8)/.2,2)*1400,ve=()=>{if(he>=be){const _e=me.querySelector(`[data-id="${J.id}"]`);_e==null||_e.classList.remove("rp-last"),_e==null||_e.classList.add("rp-winner"),_e==null||_e.scrollIntoView({behavior:"smooth",block:"nearest"}),se&&(se.textContent=`🎉 ที่ ${J.seat_no??""} ${J.full_name}`),ge&&(ge.textContent="เหลือ 1 คน!"),setTimeout(()=>{Qe(we,J),pe()},900);return}const fe=me.querySelector(`[data-id="${Ee[he].id}"]`);fe==null||fe.classList.remove("rp-last"),fe==null||fe.classList.add("rp-eliminated"),Se--,ge&&(ge.textContent=`เหลือ ${Se} คน`),Se<=4&&me.querySelectorAll(".rp-elim-tile:not(.rp-eliminated)").forEach(_e=>_e.classList.add("rp-last")),he++,setTimeout(ve,ue(he/(be||1)))};ve()}function ze(B,J,pe){const we=$.querySelector("#rp-stage"),se=$.querySelector("#rp-hint"),me=[$.querySelector("#rp-reel-0"),$.querySelector("#rp-reel-1"),$.querySelector("#rp-reel-2")];if(!me[0])return He(B,J,pe);se&&(se.textContent="กำลังหมุน..."),we.style.borderColor="#fbbf24";const ge=[B[Math.floor(Math.random()*B.length)],J,B[Math.floor(Math.random()*B.length)]],Ee=[18,28,22],be=[!1,!1,!1],Se=(fe,_e)=>{const $e=fe.querySelector(".rp-reel-inner");$e&&($e.style.opacity="0",setTimeout(()=>{const Ie=`hsl(${_e.id*47%360},60%,55%)`;$e.innerHTML=`<div class="flex-1 w-full rounded-xl overflow-hidden">${_e.image_url?`<img src="${x(_e.image_url)}" class="w-full h-full object-cover" />`:`<div class="w-full h-full flex items-center justify-center font-bold text-white text-xl" style="background:${Ie}">${x((_e.full_name??"?").charAt(0))}</div>`}</div><div class="text-[9px] font-bold text-gray-600 truncate w-full text-center leading-none mt-1">${x(_e.full_name)}</div><div class="text-[8px] text-gray-400 leading-none mt-0.5">${_e.seat_no?`ที่ ${_e.seat_no}`:"·"}</div>`,$e.style.opacity="1"},30))};let he=0,ue=50;const ve=()=>{he++,me.forEach((fe,_e)=>{be[_e]||(he===Ee[_e]?(be[_e]=!0,setTimeout(()=>{Se(fe,ge[_e]),fe.classList.add(_e===1?"rp-winner-reel":"rp-locked"),_e===1&&(se&&(se.textContent="🎉 ได้คนนี้แหละ!"),setTimeout(()=>{Qe(we,J),pe()},900))},200)):Se(fe,B[Math.floor(Math.random()*B.length)]))}),be[1]||(ue=he<12?50:Math.min(50*Math.pow(1.09,he-12),450),setTimeout(ve,ue))};ve()}const Ye=["#f59e0b","#ec4899","#6366f1","#10b981","#06b6d4","#ef4444","#8b5cf6","#f97316"],Ce=()=>{const B=te.map(J=>({no:J.no,student_ids:J.items.map(pe=>pe.id)}));Xn(e,B).catch(()=>{})},Me=(B,J)=>{const pe=Number(B);let we=null;if(te.forEach(se=>{const me=se.items.findIndex(ge=>ge.id===pe);me!==-1&&(we=se.items.splice(me,1)[0])}),we||(we=ae.get(pe)),!!we){if(J){const se=te.find(me=>me.no===J);se&&se.items.push(we)}Ae(),Ce()}};function Ae(){const B=new Set(te.flatMap(se=>se.items.map(me=>me.id))),J=o.filter(se=>!B.has(se.id)),pe=(se,me)=>`
      <div class="relative">
        <select data-move="${se.id}" class="w-full appearance-none text-xs font-medium border border-gray-200 rounded-xl pl-3 pr-7 py-1.5 bg-gray-50 text-gray-600 hover:border-gray-300 focus:border-indigo-400 focus:bg-white outline-none transition cursor-pointer">
          <option value="0" ${me===0?"selected":""}>ยังไม่จัดกลุ่ม</option>
          ${te.map(ge=>`<option value="${ge.no}" ${ge.no===me?"selected":""}>ย้ายไปกลุ่มที่ ${ge.no}</option>`).join("")}
        </select>
        <span class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-[9px]">▾</span>
      </div>`,we=(se,me,ge)=>`
      <div class="py-1.5 px-1.5 -mx-1.5 rounded-xl hover:bg-gray-50 transition-colors">
        <div class="flex items-center gap-2.5 min-w-0">
          ${se.image_url?`<img src="${x(se.image_url)}" class="w-8 h-11 rounded-xl object-cover flex-shrink-0" style="box-shadow:0 2px 8px rgba(0,0,0,.15),0 0 0 2px #fff;" />`:`<div class="w-8 h-11 rounded-xl flex-shrink-0 flex items-center justify-center text-white text-sm font-bold" style="background:linear-gradient(160deg,${ge},${ge}cc);box-shadow:0 2px 8px rgba(0,0,0,.15),0 0 0 2px #fff;">${x((se.full_name??"?").charAt(0))}</div>`}
          <span class="text-sm font-medium text-gray-700 truncate flex-1 min-w-0">${x(se.full_name)}</span>
        </div>
        <div class="mt-1.5 pl-[calc(2rem+0.625rem)]">${pe(se,me)}</div>
      </div>`;$.innerHTML=`
      <div class="flex items-center justify-between gap-2 mb-1 px-0.5">
        <p class="text-xs text-gray-400 flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>บันทึกอัตโนมัติทุกการเปลี่ยนแปลง
        </p>
        <button id="rp-group-regen" class="px-3.5 py-1.5 rounded-full border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition flex-shrink-0">🎲 จัดกลุ่มใหม่</button>
      </div>
      ${J.length?`
      <div class="mt-3 rounded-2xl border border-amber-200/70 p-3.5" style="background:linear-gradient(135deg,#fffbeb,#fff7ed);">
        <div class="flex items-center gap-2 mb-1.5">
          <span class="w-5 h-5 rounded-full bg-amber-400 text-white flex items-center justify-center text-[10px] flex-shrink-0">!</span>
          <p class="text-xs font-bold text-amber-700">ยังไม่ได้จัดกลุ่ม (${J.length} คน)</p>
        </div>
        <div>${J.map(se=>we(se,0,"#94a3b8")).join("")}</div>
      </div>`:""}
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-3">
        ${te.map((se,me)=>{const ge=Ye[me%Ye.length];return`
          <div class="rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden bg-white">
            <div class="px-3.5 py-2.5 text-white flex items-center justify-between" style="background:linear-gradient(135deg,${ge},${ge}dd);">
              <span class="text-sm font-bold flex items-center gap-2">
                <span class="w-6 h-6 rounded-full bg-white/25 flex items-center justify-center text-xs font-extrabold flex-shrink-0">${se.no}</span>
                กลุ่มที่ ${se.no}
              </span>
              <span class="text-[11px] font-semibold bg-white/20 px-2 py-0.5 rounded-full flex-shrink-0">${se.items.length} คน</span>
            </div>
            <div class="p-2.5 divide-y divide-gray-50">
              ${se.items.length?se.items.map(Ee=>we(Ee,se.no,ge)).join(""):`
                <div class="flex flex-col items-center justify-center py-6 text-gray-300">
                  <span class="text-2xl mb-1">🪄</span>
                  <span class="text-xs">ยังไม่มีใครในกลุ่มนี้</span>
                </div>`}
            </div>
          </div>`}).join("")}
      </div>
    `,$.querySelector("#rp-group-regen").addEventListener("click",async()=>{await Ot({title:"จัดกลุ่มใหม่?",message:"การจัดกลุ่มปัจจุบันจะถูกล้างทั้งหมด แล้วเริ่มสุ่มใหม่",confirmText:"จัดกลุ่มใหม่"})&&(te=null,Kn(e).catch(()=>{}),Oe())}),$.querySelectorAll("[data-move]").forEach(se=>{se.addEventListener("change",()=>Me(se.dataset.move,Number(se.value)))})}function Oe(){let B="all",J=null,pe=new Set(o.map(ue=>ue.id)),we="count";const se=()=>B==="present"?J?o.filter(ue=>J.has(ue.id)):[]:B==="manual"?o.filter(ue=>pe.has(ue.id)):o;$.innerHTML=`
      <div class="mb-3">
        <p class="text-xs font-semibold text-gray-500 mb-1.5">นักเรียนที่จะจัดกลุ่ม</p>
        <div class="flex gap-1.5">
          <button data-pool="all" class="rp-pool-btn flex-1 py-2 rounded-xl border text-xs font-semibold transition">👥 ทั้งห้อง</button>
          <button data-pool="present" class="rp-pool-btn flex-1 py-2 rounded-xl border text-xs font-semibold transition">✅ มาวันนี้</button>
          <button data-pool="manual" class="rp-pool-btn flex-1 py-2 rounded-xl border text-xs font-semibold transition">✍️ เลือกเอง</button>
        </div>
        <p id="rp-pool-info" class="text-[11px] text-gray-400 mt-1.5"></p>
        <div id="rp-pool-manual-list" class="hidden mt-2 max-h-40 overflow-y-auto border border-gray-100 rounded-xl p-2"></div>
      </div>
      <div id="rp-count-section"></div>
      <button id="rp-group-go" class="w-full py-3.5 rounded-2xl text-white font-bold text-base shadow-lg transition active:scale-[0.98] mb-4"
        style="background:linear-gradient(135deg,#f59e0b,#ec4899);">🎲 จัดกลุ่มเลย!</button>
    `;const me=ue=>{const ve=[...ue];for(let fe=ve.length-1;fe>0;fe--){const _e=Math.floor(Math.random()*(fe+1));[ve[fe],ve[_e]]=[ve[_e],ve[fe]]}return ve},ge=(ue,ve)=>{const fe=me(ue);if(!fe.length)return[];if(we==="count"){const Ie=Math.min(ve,fe.length),je=Array.from({length:Ie},()=>[]);return fe.forEach((We,Ge)=>je[Ge%Ie].push(We)),je}const _e=Math.min(ve,fe.length),$e=[];for(let Ie=0;Ie<fe.length;Ie+=_e)$e.push(fe.slice(Ie,Ie+_e));return $e},Ee=()=>{const ue=se(),fe=new Set(ue.map(je=>je.gender).filter(Boolean)).size>1,_e=$.querySelector("#rp-count-section");_e.innerHTML=`
        <div class="flex items-center gap-2 mb-3">
          <button class="rp-gmode-btn flex-1 py-2 rounded-xl border text-xs font-semibold transition" data-gmode="count">📦 กำหนดจำนวนกลุ่ม</button>
          <button class="rp-gmode-btn flex-1 py-2 rounded-xl border text-xs font-semibold transition" data-gmode="size">👤 กำหนดคนต่อกลุ่ม</button>
        </div>
        <div class="flex items-center gap-2 mb-3">
          <input id="rp-gnum" type="number" min="1" max="${Math.max(1,ue.length)}" value="4"
            class="${Ze} w-24 flex-shrink-0 text-center font-bold text-lg" />
          <span id="rp-gnum-label" class="text-xs text-gray-400">กลุ่ม (จากทั้งหมด ${ue.length} คน)</span>
        </div>
        ${fe?`
        <label class="flex items-start gap-2.5 mb-4 px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50/60 cursor-pointer">
          <input id="rp-gender-split" type="checkbox" class="mt-0.5 w-4 h-4 rounded accent-pink-500" />
          <span class="text-xs text-gray-600 leading-relaxed">⚧ <strong>แยกกลุ่มตามเพศ</strong> — แต่ละกลุ่มจะมีนักเรียนเพศเดียวกันเท่านั้น (ไม่ติ๊ก = คละเพศได้ในกลุ่มเดียวกัน)</span>
        </label>`:""}
      `;const $e=[..._e.querySelectorAll(".rp-gmode-btn")],Ie=je=>{we=je,$e.forEach(Ge=>{const pt=Ge.dataset.gmode===je;Ge.className=`rp-gmode-btn flex-1 py-2 rounded-xl border text-xs font-semibold transition ${pt?"border-pink-300 bg-pink-50 text-pink-700":"border-gray-200 text-gray-500 hover:bg-gray-50"}`});const We=_e.querySelector("#rp-gnum-label");We.textContent=je==="count"?`กลุ่ม (จากทั้งหมด ${ue.length} คน)`:`คน/กลุ่ม (จากทั้งหมด ${ue.length} คน)`,_e.querySelector("#rp-gnum").value=4};$e.forEach(je=>je.addEventListener("click",()=>Ie(je.dataset.gmode))),Ie("count")},be=()=>{const ue=$.querySelector("#rp-pool-info"),ve=se().length;B==="all"?ue.textContent=`ทั้งห้อง ${o.length} คน`:B==="present"?ue.textContent=J===null?"กำลังโหลดข้อมูลเช็คชื่อวันนี้...":`มาเรียนวันนี้ ${ve} คน${ve===0?" (ยังไม่ได้เช็คชื่อวันนี้ หรือทุกคนขาด/ลา)":""}`:ue.textContent=`เลือกไว้ ${ve} คน`},Se=()=>{const ue=$.querySelector("#rp-pool-manual-list");ue.innerHTML=`
        <div class="flex justify-end gap-2 mb-1.5">
          <button id="rp-manual-all" type="button" class="text-[11px] text-indigo-500 hover:underline">เลือกทั้งหมด</button>
          <button id="rp-manual-none" type="button" class="text-[11px] text-gray-400 hover:underline">ไม่เลือกเลย</button>
        </div>
        ${o.map(ve=>`
          <label class="flex items-center gap-2 py-1 px-1 rounded-lg hover:bg-gray-50 cursor-pointer">
            <input type="checkbox" class="rp-manual-cb w-3.5 h-3.5 rounded" data-sid="${ve.id}" ${pe.has(ve.id)?"checked":""} />
            <span class="text-xs text-gray-700 truncate">${x(ve.full_name)}</span>
          </label>
        `).join("")}
      `,ue.querySelector("#rp-manual-all").addEventListener("click",()=>{pe=new Set(o.map(ve=>ve.id)),Se(),be(),Ee()}),ue.querySelector("#rp-manual-none").addEventListener("click",()=>{pe=new Set,Se(),be(),Ee()}),ue.querySelectorAll(".rp-manual-cb").forEach(ve=>{ve.addEventListener("change",()=>{const fe=parseInt(ve.dataset.sid,10);ve.checked?pe.add(fe):pe.delete(fe),be(),Ee()})})},he=async ue=>{if(B=ue,$.querySelectorAll(".rp-pool-btn").forEach(ve=>{const fe=ve.dataset.pool===ue;ve.className=`rp-pool-btn flex-1 py-2 rounded-xl border text-xs font-semibold transition ${fe?"border-amber-300 bg-amber-50 text-amber-700":"border-gray-200 text-gray-500 hover:bg-gray-50"}`}),$.querySelector("#rp-pool-manual-list").classList.toggle("hidden",ue!=="manual"),ue==="manual"&&Se(),ue==="present"&&J===null){be();try{const ve=new Date(Date.now()+252e5).toISOString().slice(0,10),fe=await gs(e,ve);J=new Set(fe.filter(_e=>_e.status==="present"||_e.status==="late").map(_e=>_e.student_id))}catch{J=new Set}}be(),Ee()};$.querySelectorAll(".rp-pool-btn").forEach(ue=>ue.addEventListener("click",()=>he(ue.dataset.pool))),he("all"),$.querySelector("#rp-group-go").addEventListener("click",()=>{var Ie;if(!d&&R()>=N){C();return}const ue=se();if(!ue.length){T("ยังไม่มีนักเรียนในกลุ่มที่เลือกไว้","warning");return}d||V();const ve=Math.max(1,parseInt($.querySelector("#rp-gnum").value,10)||1),fe=!!((Ie=$.querySelector("#rp-gender-split"))!=null&&Ie.checked);let _e;fe?_e=[ue.filter(je=>je.gender==="ชาย"),ue.filter(je=>je.gender==="หญิง"),ue.filter(je=>je.gender!=="ชาย"&&je.gender!=="หญิง")].filter(je=>je.length):_e=[ue];let $e=1;te=_e.flatMap(je=>ge(je,ve).map(We=>({no:$e++,items:We}))),Ae(),Ce()})}function Re(){te?Ae():Oe()}oe("pick")}async function rn(e,t,o,d,_,S,O,f,u="info"){var U,H;(U=document.getElementById("combined-edit-modal"))==null||U.remove();const[N,R,V,C]=await Promise.all([ct(t.id).catch(()=>[]),Ve().catch(()=>({})),jn(t.id).catch(()=>[]),In(t.class_name).catch(()=>null)]);let p=V.map(i=>i.students).filter(Boolean);const j=i=>i?"cem-tab px-4 py-2.5 text-sm font-semibold text-indigo-600 border-b-2 border-indigo-500 -mb-px":"cem-tab px-4 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-700 transition",G="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200",X=[...new Set(o.map(i=>i.building))].sort(),ae=t.classroom_id?o.find(i=>i.id===t.classroom_id):null,te=_[t.id]??[],ce=["","จ","อ","พ","พฤ","ศ","ส","อา"],I=document.createElement("div");I.id="combined-edit-modal",I.className="fixed inset-0 z-[500] flex items-center justify-center bg-black/50 p-4",I.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col">
      <div class="flex items-center justify-between px-6 pt-5 pb-0 flex-shrink-0">
        <h3 class="font-bold text-gray-800 text-base">✏️ แก้ไขห้องเรียน</h3>
        <button id="cem-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
      </div>
      <p class="text-xs text-gray-400 px-6 pb-3 flex-shrink-0">${x(((H=t.master_subjects)==null?void 0:H.subject_name)??"")} · ${x(t.class_name??"")}</p>
      <div class="flex border-b border-gray-100 px-6 flex-shrink-0">
        <button class="${j(!0)}" data-cem="info">ข้อมูลพื้นฐาน</button>
        <button class="${j(!1)}" data-cem="schedule">ตารางสอน</button>
        <button class="${j(!1)}" data-cem="room">ห้องสอน</button>
      </div>
      <div id="cem-content" class="flex-1 overflow-y-auto px-6 py-4"></div>
      <div class="px-6 py-4 border-t border-gray-100 flex-shrink-0">
        <button id="cem-cancel" class="w-full py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
      </div>
    </div>`,document.body.appendChild(I);let y=!1,m=!1,P=null,L=!1;const q=i=>{const g=I.querySelector("#cem-info-status");if(!g)return;const M={dirty:{cls:"text-amber-500",text:"● มีการเปลี่ยนแปลง"},saving:{cls:"text-indigo-500",text:"⏳ กำลังบันทึก..."},saved:{cls:"text-emerald-600",text:"✅ บันทึกแล้ว"},error:{cls:"text-red-500",text:"⚠️ บันทึกไม่สำเร็จ"}},b=M[i]??M.saved;g.className=`text-xs font-medium ${b.cls}`,g.textContent=b.text,g.classList.remove("hidden")},c=async()=>{var i,g,M,b,$,ie,oe;if(I.querySelector("#cem-classname")){m=!0,q("saving");try{const re=(i=I.querySelector("#cem-source-class"))==null?void 0:i.value;await Tt(t.id,{class_name:I.querySelector("#cem-classname").value.trim()||t.class_name,skill_group:I.querySelector("#cem-skillgroup").value.trim()||null,google_sheet_id:I.querySelector("#cem-sheetid").value.trim()||null,head_student_id:I.querySelector("#cem-head").value?Number(I.querySelector("#cem-head").value):null,day1_date:((g=I.querySelector("#cem-day1"))==null?void 0:g.value)||null,day2_date:((M=I.querySelector("#cem-day2"))==null?void 0:M.value)||null,day3_date:((b=I.querySelector("#cem-day3"))==null?void 0:b.value)||null,day4_date:(($=I.querySelector("#cem-day4"))==null?void 0:$.value)||null,day5_date:((ie=I.querySelector("#cem-day5"))==null?void 0:ie.value)||null,day6_date:((oe=I.querySelector("#cem-day6"))==null?void 0:oe.value)||null,source_class_id:re?Number(re):null}),y=!1,L=!0,q("saved")}catch{q("error")}finally{m=!1}}},a=(i=!1)=>{y=!0,q("dirty"),clearTimeout(P),P=setTimeout(c,i?0:800)},v=()=>{const i=N.map(g=>`<option value="${g.id}" data-code="${x(g.student_code)}" data-img="${x(g.image_url??"")}" data-room="${x(g.main_room??"")}"
         ${Number(t.head_student_id)===Number(g.id)?"selected":""}>
         ${x(g.full_name)} (${x(g.student_code)})</option>`).join("");return`
    <div class="space-y-4">
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">ชื่อห้อง / ระดับชั้น</label>
        <input id="cem-classname" type="text" value="${x(t.class_name??"")}" class="${G}" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">กลุ่มทักษะ</label>
        <input id="cem-skillgroup" type="text" value="${x(t.skill_group??"")}" placeholder="เช่น วิชาการ, ภาษา, ชีวิต" class="${G}" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">Google Sheet ID</label>
        <input id="cem-sheetid" type="text" value="${x(t.google_sheet_id??"")}" placeholder="ID จาก URL ของ Sheet" class="${G} font-mono" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">หัวหน้าห้อง</label>
        <select id="cem-head" class="${G} bg-white">
          <option value="">— ยังไม่ระบุ —</option>
          ${i}
        </select>
        ${N.length===0?'<p class="text-xs text-amber-500 mt-1">ยังไม่มีนักเรียนในห้อง จึงยังเลือกหัวหน้าไม่ได้</p>':""}
        <!-- Card หัวหน้าห้อง -->
        <div id="cem-head-card" class="hidden mt-2 flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
          <div id="cem-head-avatar" class="w-10 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200 shadow-sm"></div>
          <div>
            <p id="cem-head-name" class="font-semibold text-gray-800 text-sm"></p>
            <p id="cem-head-code" class="text-xs text-gray-400"></p>
            <p id="cem-head-room" class="text-xs text-gray-400"></p>
          </div>
        </div>
      </div>
      <div>
        <div class="flex items-center justify-between mb-2">
          <label class="block text-xs font-semibold text-gray-600">วันสอน 6 คาบแรก</label>
          <button type="button" id="cem-auto-dates"
            class="text-xs px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-medium transition">
            🗓️ คำนวณจากตารางสอน
          </button>
        </div>
        <p id="cem-dates-info" class="hidden text-xs text-emerald-600 mb-2"></p>
        <div class="grid grid-cols-3 gap-2">
          ${[1,2,3,4,5,6].map(g=>`
          <div>
            <p class="text-xs text-gray-400 mb-1">คาบที่ ${g}</p>
            <input id="cem-day${g}" type="date" value="${t[`day${g}_date`]??""}"
              class="w-full border border-gray-200 rounded-xl px-2.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          </div>`).join("")}
        </div>
      </div>
      <!-- ใช้ข้อมูลจากห้องเรียนอื่น -->
      <div class="border-t border-gray-100 pt-3">
        <label class="block text-xs font-semibold text-gray-600 mb-1">🔗 ใช้ข้อมูลจากห้องเรียนอื่น</label>
        <p class="text-xs text-gray-400 mb-2">สำหรับวิชาที่ไม่ได้สอนจริง — ปพ.5 จะดึงการเช็คชื่อและคะแนน (เฉพาะที่กรอกเอง) จากห้องที่เลือก</p>
        <select id="cem-source-class" class="${G} text-xs">
          <option value="">— ไม่ได้ใช้ข้อมูลจากห้องอื่น —</option>
        </select>
        <p id="cem-source-info" class="hidden text-xs text-amber-600 mt-1"></p>
      </div>
      <!-- มอบหมายเช็คชื่อแทนครู -->
      <div class="border-t border-gray-100 pt-3">
        <label class="flex items-center justify-between gap-3 cursor-pointer">
          <span>
            <span class="block text-xs font-semibold text-gray-600">🙋 มอบหมายเช็คชื่อแทนครู</span>
            <span class="block text-[11px] text-gray-400 mt-0.5">เลือกนักเรียนที่จะให้เช็คชื่อแทนได้เอง — เฉพาะช่วงเวลาที่กำลังสอนคาบนี้จริง</span>
          </span>
          <input id="cem-attendance-delegate" type="checkbox" class="w-5 h-5 flex-shrink-0" ${t.attendance_delegate_enabled?"checked":""} />
        </label>
        <p id="cem-attendance-delegate-status" class="hidden text-xs font-medium mt-1.5"></p>

        <div class="mt-3 space-y-2">
          <div id="cem-delegate-chips" class="flex flex-wrap gap-1.5"></div>
          <div id="cem-delegate-suggest" class="flex flex-wrap gap-1.5"></div>
          <div class="relative">
            <input id="cem-delegate-search" type="text" placeholder="พิมพ์รหัสหรือชื่อนักเรียนในห้องนี้เพื่อเพิ่ม..."
              class="${G} text-xs" autocomplete="off"
              ${N.length===0?"disabled":""} />
            <div id="cem-delegate-results" class="hidden absolute z-20 left-0 right-0 top-full mt-1 max-h-52 overflow-y-auto bg-white border border-gray-200 rounded-xl shadow-lg"></div>
          </div>
          ${N.length===0?'<p class="text-xs text-amber-500">ยังไม่มีนักเรียนในห้อง จึงยังมอบหมายไม่ได้</p>':""}
        </div>
      </div>
      <p id="cem-info-status" class="hidden text-xs font-medium text-emerald-600"></p>
    </div>`},D=new Set(te),W=new Set(te);e!=null&&e.id&&Kt(e.id,t.id).then(i=>{const g=I.querySelector("#cem-source-class");if(!g)return;i.forEach(b=>{const $=b.master_subjects,ie=`${($==null?void 0:$.subject_name)??"?"} (${($==null?void 0:$.subject_code)??""}) — ${b.class_name} · ${($==null?void 0:$.credit)??"?"} หน่วยกิต`,oe=new Option(ie,b.id,!1,Number(b.id)===Number(t.source_class_id));g.appendChild(oe)});const M=b=>{var ye,F;const $=I.querySelector("#cem-source-info");if(!$)return;const ie=i.find(k=>Number(k.id)===Number(b));if(!ie){$.classList.add("hidden");return}const oe=((ye=ie.master_subjects)==null?void 0:ye.credit)??1,re=((F=t.master_subjects)==null?void 0:F.credit)??1;oe!==re?($.textContent=`⚠️ หน่วยกิตต่างกัน (แหล่ง ${oe} / วิชานี้ ${re}) — ระบบจะ remap คาบต่อสัปดาห์อัตโนมัติ`,$.classList.remove("hidden")):$.classList.add("hidden")};t.source_class_id&&M(t.source_class_id),g.addEventListener("change",()=>{M(g.value),a(!0)})}).catch(()=>{});const Y={};Object.entries(_).forEach(([i,g])=>{g.forEach(M=>{Y[M]||(Y[M]=[]),Y[M].push(Number(i))})});const s=Object.fromEntries((window._classesFlat??[]).map(i=>[i.id,i])),l=()=>{const i=d.filter(k=>!k.is_free);if(!i.length)return'<p class="text-sm text-gray-400 text-center py-8">ยังไม่มีตารางสอน กรุณาสร้างตารางสอนก่อน</p>';const M=R.hasFriday==="true"?6:5,b=Array.from({length:M},(k,ee)=>ee),$=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัส","ศุกร์"],ie=["bg-red-50","bg-yellow-50","bg-pink-50","bg-green-50","bg-orange-50","bg-purple-50"],oe={};i.forEach(k=>{oe[`${k.day_of_week}-${k.period_no}`]=k;const ee=k.span_periods??1;for(let de=1;de<ee;de++)oe[`${k.day_of_week}-${k.period_no+de}`]={...k,_secondary:!0}});const re=Object.values(S).sort((k,ee)=>k.period_no-ee.period_no),ye=k=>W.has(k)?"selected":(Y[k]??[]).filter(de=>de!==t.id).length?"other":"none",F=(k,ee)=>{const de=k.subject_name?x(k.subject_name):"",K=k.class_name?x(k.class_name):"";return ee==="selected"?`<div class="w-full h-full flex flex-col justify-center items-center gap-0.5 px-1 py-2 text-center
          bg-emerald-100" style="min-height:52px;border-left:4px solid #10b981">
          <p class="font-extrabold text-[11px] leading-tight text-emerald-800 break-words w-full">${de}</p>
          ${K?`<p class="text-[10px] font-semibold text-emerald-600 leading-tight w-full">${K}</p>`:""}
        </div>`:ee==="other"?`<div class="w-full h-full flex flex-col justify-center items-center gap-0.5 px-1 py-2 text-center
          bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
          style="min-height:52px;border-left:3px solid #60a5fa"
          title="คลิกเพื่อเชื่อมร่วมกับ: ${(Y[k.id]??[]).filter(A=>A!==t.id).map(A=>{var z;return((z=s[A])==null?void 0:z.class_name)??`ห้อง ${A}`}).join(", ")}">
          <p class="font-bold text-[11px] leading-tight text-blue-600 break-words w-full">${de}</p>
          ${K?`<p class="text-[10px] text-blue-400 leading-tight w-full">${K}</p>`:""}
          <p class="text-[9px] text-blue-400 mt-0.5">+เชื่อมร่วม</p>
        </div>`:`<div class="w-full h-full flex flex-col justify-center items-center gap-0.5 px-1 py-2 text-center
        bg-white hover:bg-emerald-50 hover:border-l-4 hover:border-emerald-400 transition-all"
        style="min-height:52px;border-left:3px solid #e5e7eb">
        <p class="font-bold text-[11px] leading-tight text-gray-500 break-words w-full">${de}</p>
        ${K?`<p class="text-[10px] text-gray-400 leading-tight w-full">${K}</p>`:""}
      </div>`};return`
      <p class="text-xs text-gray-400 mb-2">คลิกคาบที่ต้องการเชื่อมโยง — กดบันทึกเพื่อยืนยัน</p>
      <div class="overflow-auto rounded-xl border border-gray-100" style="max-height:55vh">
        <table class="w-full text-xs border-collapse" style="min-width:300px">
          <thead class="sticky top-0 z-10">
            <tr class="bg-gray-50">
              <th class="border border-gray-100 px-2 py-2 text-center text-gray-400 w-16 font-medium text-[10px]">คาบ</th>
              ${b.map(k=>`<th class="border border-gray-100 px-1 py-2 text-center font-semibold text-gray-700 text-[11px] ${ie[k]}">${$[k]}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${re.map(k=>{var ee;return`
            <tr>
              <td class="border border-gray-100 px-1 py-2 text-center bg-gray-50 align-middle">
                <p class="font-bold text-gray-700 text-[10px]">คาบ ${k.period_no}</p>
                <p class="text-[9px] text-gray-400">${((ee=k.start_time)==null?void 0:ee.slice(0,5))??""}</p>
              </td>
              ${b.map(de=>{const K=`${de}-${k.period_no}`,w=oe[K];if(w!=null&&w._secondary)return"";if(!w)return'<td class="border border-gray-100 p-0" style="min-width:56px;height:1px"></td>';const ne=w.span_periods??1,A=ye(w.id);return`<td class="border border-gray-100 p-0 cursor-pointer cem-srow"
                  data-sid="${w.id}" data-state="${A}"
                  style="min-width:56px;height:1px" ${ne>1?`rowspan="${ne}"`:""}>
                  ${F(w,A)}
                </td>`}).join("")}
            </tr>`}).join("")}
          </tbody>
        </table>
      </div>`},r=i=>{const g=parseInt(i.dataset.sid),M=d.find(re=>re.id===g);if(!M)return;const b=(Y[g]??[]).filter(re=>re!==t.id),$=W.has(g)?"selected":b.length?"other":"none";i.dataset.state=$;const ie=M.subject_name?x(M.subject_name):"",oe=M.class_name?x(M.class_name):"";if($==="selected")i.innerHTML=`<div class="w-full h-full flex flex-col justify-center items-center gap-0.5 px-1 py-2 text-center bg-emerald-100" style="min-height:52px;border-left:4px solid #10b981">
        <p class="font-extrabold text-[11px] leading-tight text-emerald-800 break-words w-full">${ie}</p>
        ${oe?`<p class="text-[10px] font-semibold text-emerald-600 leading-tight w-full">${oe}</p>`:""}
      </div>`;else if($==="other"){const re=b.map(ye=>{var F;return((F=s[ye])==null?void 0:F.class_name)??`ห้อง ${ye}`}).join(", ");i.innerHTML=`<div class="w-full h-full flex flex-col justify-center items-center gap-0.5 px-1 py-2 text-center bg-gray-100 opacity-50" style="min-height:52px;border-left:3px solid #9ca3af" title="ใช้กับ: ${re}">
        <p class="font-bold text-[11px] leading-tight text-gray-400 break-words w-full">${ie}</p>
        ${oe?`<p class="text-[10px] text-gray-400 leading-tight w-full">${oe}</p>`:""}
      </div>`}else i.innerHTML=`<div class="w-full h-full flex flex-col justify-center items-center gap-0.5 px-1 py-2 text-center bg-white hover:bg-emerald-50 transition-all" style="min-height:52px;border-left:3px solid #e5e7eb">
        <p class="font-bold text-[11px] leading-tight text-gray-500 break-words w-full">${ie}</p>
        ${oe?`<p class="text-[9px] text-gray-400 leading-tight">${oe}</p>`:""}
      </div>`},h=()=>{I.querySelectorAll(".cem-srow").forEach(i=>{i.addEventListener("click",async()=>{const g=parseInt(i.dataset.sid),M=i.dataset.state,b=d.find($=>$.id===g);if(b)if(M==="other"){const ie=(Y[g]??[]).filter(F=>F!==t.id).map(F=>{var k;return((k=s[F])==null?void 0:k.class_name)??`ห้อง ${F}`}).join(", "),oe=S[b.period_no],re=oe!=null&&oe.start_time?oe.start_time.slice(0,5):`คาบ ${b.period_no}`,ye=document.createElement("div");ye.className="fixed inset-0 z-[600] flex items-center justify-center bg-black/50 p-4",ye.innerHTML=`
            <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-6 text-center">
              <div class="text-2xl mb-2">🔗</div>
              <p class="font-bold text-gray-800 mb-1">คาบนี้ใช้กับห้องอื่นอยู่</p>
              <p class="text-sm text-gray-500 mb-1">${ce[b.day_of_week]} ${re} · ${x(b.subject_name??"")}</p>
              <p class="text-xs text-gray-500 mb-1">เชื่อมอยู่กับ: <b>${ie}</b></p>
              <p class="text-xs text-emerald-600 mb-4">สามารถเชื่อมร่วมกันได้ เช่น กรณีสอนสองห้องพร้อมกัน</p>
              <div class="flex gap-3">
                <button class="cfm-cancel flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600">ยกเลิก</button>
                <button class="cfm-ok flex-1 py-2.5 rounded-xl bg-emerald-500 text-white text-sm font-semibold">เชื่อมร่วมกัน</button>
              </div>
            </div>`,document.body.appendChild(ye),ye.querySelector(".cfm-cancel").addEventListener("click",()=>ye.remove()),ye.querySelector(".cfm-ok").addEventListener("click",async()=>{ye.remove();try{await Mt(t.id,g),W.add(g),D.add(g),L=!0,r(i),T(`เชื่อมร่วมกับ ${ie} แล้ว ✅`,"success")}catch(F){T("เชื่อมไม่สำเร็จ: "+ke(F),"error")}})}else if(M==="selected")try{await Fn(t.id,g),W.delete(g),D.delete(g),L=!0,r(i),T("ยกเลิกการเชื่อมแล้ว","info")}catch($){T("ยกเลิกไม่สำเร็จ: "+ke($),"error")}else try{await Mt(t.id,g),W.add(g),D.add(g),L=!0,r(i),T("เชื่อมตารางสอนแล้ว ✅","success")}catch($){T("เชื่อมไม่สำเร็จ: "+ke($),"error")}})})},E=()=>`
    <div class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">อาคาร</label>
        <select id="cem-building" class="${G} bg-white">
          <option value="">— ไม่ระบุ —</option>
          ${X.map(i=>`<option value="${i}" ${(ae==null?void 0:ae.building)===i?"selected":""}>${i}</option>`).join("")}
        </select>
      </div>
      <div>
        <label class="block text-xs font-semibold text-gray-600 mb-1">ห้อง</label>
        <select id="cem-room" class="${G} bg-white">
          <option value="">— เลือกอาคารก่อน —</option>
        </select>
      </div>
    </div>`,Z=()=>{var ne;const i=I.querySelector("#cem-head"),g=I.querySelector("#cem-head-card"),M=()=>{const A=i==null?void 0:i.options[i.selectedIndex];if(!(A!=null&&A.value)){g==null||g.classList.add("hidden");return}const z=A.text.split(" (")[0],le=A.dataset.img??"";I.querySelector("#cem-head-name").textContent=z,I.querySelector("#cem-head-code").textContent=`รหัส: ${A.dataset.code??""}`,I.querySelector("#cem-head-room").textContent=A.dataset.room?`ห้อง: ${A.dataset.room}`:"";const xe=I.querySelector("#cem-head-avatar");xe.innerHTML=le?`<img src="${le}" class="w-full h-full object-cover" />`:`<div class="w-full h-full flex items-center justify-center bg-gradient-to-tr from-emerald-200 to-teal-200 text-emerald-700 font-bold text-lg">${z.charAt(0)}</div>`,g==null||g.classList.remove("hidden")};i==null||i.addEventListener("change",()=>{M(),a(!0)}),i!=null&&i.value&&M();const b=I.querySelector("#cem-attendance-delegate"),$=I.querySelector("#cem-attendance-delegate-status"),ie=(A,z)=>{$&&($.textContent=A,$.className=`text-xs font-medium mt-1.5 ${z}`,$.classList.remove("hidden"))};b==null||b.addEventListener("change",async()=>{const A=b.checked;b.disabled=!0,ie("⏳ กำลังบันทึก...","text-indigo-500"),Pe(()=>import("./teacher-views-attendance-delegate-C4Gd9e75.js"),__vite__mapDeps([38,2,3,4,5,6,1,15])).then(z=>z.toggleAttendanceDelegateForClass(e,t.id,A,le=>{t.attendance_delegate_enabled=le,b.checked=le,ie(le?"✅ เปิดใช้งานแล้ว":"● ปิดใช้งานแล้ว",le?"text-emerald-600":"text-gray-400")}).catch(()=>{b.checked=!A}).finally(()=>{b.disabled=!1,b.checked!==!!t.attendance_delegate_enabled&&(b.checked=!!t.attendance_delegate_enabled)}))});const oe=I.querySelector("#cem-delegate-chips"),re=I.querySelector("#cem-delegate-suggest"),ye=I.querySelector("#cem-delegate-search"),F=I.querySelector("#cem-delegate-results"),k=()=>new Set(p.map(A=>A.id)),ee=()=>{oe&&(oe.innerHTML=p.length?p.map(A=>`
          <span class="delegate-chip inline-flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-xs font-semibold text-emerald-700" data-sid="${A.id}">
            ${A.image_url?`<img src="${x(A.image_url)}" class="w-5 h-5 rounded-full object-cover" />`:`<span class="w-5 h-5 rounded-full bg-emerald-200 flex items-center justify-center text-[10px]">${x((A.full_name??"?").charAt(0))}</span>`}
            ${x(A.full_name)}
            <button type="button" class="delegate-remove-btn text-emerald-400 hover:text-red-500 ml-0.5" data-sid="${A.id}">✕</button>
          </span>`).join(""):'<p class="text-xs text-gray-300">ยังไม่ได้มอบหมายใคร</p>')},de=()=>{if(!re)return;const A=k(),z=[],le=(xe,qe)=>{if(!xe||A.has(Number(xe)))return;const Le=N.find(Te=>Number(Te.id)===Number(xe));!Le||z.some(Te=>Te.id===Le.id)||z.push({id:Le.id,full_name:Le.full_name,label:qe})};le(C==null?void 0:C.head_student_id,"หัวหน้าห้อง"),le(C==null?void 0:C.vice_head_student_id,"รองหัวหน้าห้อง"),le(t.head_student_id,"หัวหน้าห้องในฟอร์มนี้"),re.innerHTML=z.map(xe=>`
        <button type="button" class="delegate-add-suggest-btn inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-dashed border-gray-300 text-xs text-gray-500 hover:border-emerald-300 hover:text-emerald-600" data-sid="${xe.id}">
          ➕ ${x(xe.full_name)} <span class="text-gray-300">(${x(xe.label)})</span>
        </button>`).join("")},K=async A=>{const z=N.find(le=>Number(le.id)===Number(A));if(!(!z||k().has(z.id))){p=[...p,z],ee(),de();try{await Yn(t.id,z.id)}catch(le){p=p.filter(xe=>xe.id!==z.id),ee(),de(),T("เพิ่มไม่สำเร็จ: "+ke(le),"error")}}},w=async A=>{const z=p.find(le=>Number(le.id)===Number(A));p=p.filter(le=>Number(le.id)!==Number(A)),ee(),de();try{await Jn(t.id,Number(A))}catch(le){z&&(p=[...p,z]),ee(),de(),T("ลบไม่สำเร็จ: "+ke(le),"error")}};oe==null||oe.addEventListener("click",A=>{const z=A.target.closest(".delegate-remove-btn");z&&w(z.dataset.sid)}),re==null||re.addEventListener("click",A=>{const z=A.target.closest(".delegate-add-suggest-btn");z&&K(z.dataset.sid)}),ye==null||ye.addEventListener("input",()=>{const A=ye.value.trim().toLowerCase();if(!A){F.classList.add("hidden"),F.innerHTML="";return}const z=k(),le=N.filter(xe=>!z.has(xe.id)&&(String(xe.student_code??"").toLowerCase().includes(A)||String(xe.full_name??"").toLowerCase().includes(A))).slice(0,8);F.innerHTML=le.length?le.map(xe=>`
          <button type="button" class="delegate-result-btn w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-emerald-50 text-xs" data-sid="${xe.id}">
            ${xe.image_url?`<img src="${x(xe.image_url)}" class="w-6 h-6 rounded-full object-cover" />`:'<span class="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center">👤</span>'}
            <span class="font-semibold text-gray-700">${x(xe.full_name)}</span>
            <span class="text-gray-400">${x(xe.student_code)}</span>
          </button>`).join(""):'<p class="text-xs text-gray-300 px-3 py-2">ไม่พบนักเรียนที่ตรงกัน</p>',F.classList.remove("hidden")}),F==null||F.addEventListener("click",A=>{const z=A.target.closest(".delegate-result-btn");z&&(K(z.dataset.sid),ye.value="",F.classList.add("hidden"),F.innerHTML="")}),ee(),de(),["cem-classname","cem-skillgroup","cem-sheetid"].forEach(A=>{var z;(z=I.querySelector(`#${A}`))==null||z.addEventListener("input",()=>a())}),[1,2,3,4,5,6].forEach(A=>{var z;(z=I.querySelector(`#cem-day${A}`))==null||z.addEventListener("change",()=>a(!0))}),(ne=I.querySelector("#cem-auto-dates"))==null||ne.addEventListener("click",async()=>{const A=I.querySelector("#cem-auto-dates"),z=I.querySelector("#cem-dates-info");A.textContent="⏳",A.disabled=!0;try{const le=parseInt(R.academicYear??2568),xe=parseInt(R.semester??1),qe=R.semester_start??R.term_start_date??vs(new Date),Le=e?await gt(e.id,le,xe).catch(()=>[]):[];if(!Le.length){z.textContent="⚠️ ยังไม่มีตารางสอน — กรุณากรอกวันเอง",z.classList.remove("hidden");return}const Te={};Le.filter(Be=>!Be.is_free).forEach(Be=>{const Ne=`${Be.subject_name??"?"}|${Be.class_name??""}`;Te[Ne]||(Te[Ne]={label:`${Be.subject_name??"?"}${Be.class_name?` — ${Be.class_name}`:""}`,entries:[]}),Te[Ne].entries.push(Be)});const bt=["อา","จ","อ","พ","พฤ","ศ","ส"],Qe=Be=>{const Ne={};return Be.forEach(ze=>{Ne[ze.day_of_week]||(Ne[ze.day_of_week]=[]),Ne[ze.day_of_week].push(ze.period_no)}),Object.entries(Ne).map(([ze,Ye])=>`${bt[ze]} คาบ ${Ye.join(",")}`).join(" · ")},He=document.createElement("div");He.className="fixed inset-0 z-[600] flex items-center justify-center bg-black/50 p-4",He.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
            <div class="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center justify-between">
              <h3 class="font-bold text-gray-800">🗓️ เลือกวิชาจากตารางสอน</h3>
              <button class="ce-close text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div class="px-5 py-4 space-y-2 max-h-72 overflow-y-auto">
              <p class="text-xs text-gray-400 mb-3">เลือกวิชาที่ต้องการคำนวณวัน 6 คาบแรก</p>
              ${Object.entries(Te).map(([Be,Ne])=>`
              <label class="flex items-start gap-3 p-3 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/30 cursor-pointer transition">
                <input type="radio" name="cem-dates-subj" value="${x(Be)}" class="mt-0.5 flex-shrink-0" />
                <div>
                  <p class="text-sm font-medium text-gray-800">${x(Ne.label)}</p>
                  <p class="text-xs text-gray-400 mt-0.5">${Qe(Ne.entries)}</p>
                </div>
              </label>`).join("")}
            </div>
            <div class="px-5 pb-5 pt-3 border-t border-gray-100 flex gap-3">
              <button class="ce-close flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="cem-calc-btn" class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">คำนวณ</button>
            </div>
          </div>`,document.body.appendChild(He),He.querySelectorAll(".ce-close").forEach(Be=>Be.addEventListener("click",()=>He.remove())),He.querySelector("#cem-calc-btn").addEventListener("click",()=>{var Oe;const Be=(Oe=He.querySelector('input[name="cem-dates-subj"]:checked'))==null?void 0:Oe.value;if(!Be){T("กรุณาเลือกวิชาก่อน","warning");return}He.remove();const Ne=Te[Be];if(!Ne)return;const ze=ko(qe)??new Date,Ye=ze.getDay(),Ce=[];Ne.entries.forEach(Re=>{const De=Re.span_periods??1;for(let Ue=0;Ue<De;Ue++)Ce.push({dow:Re.day_of_week,pno:(Re.period_no??0)+Ue})}),Ce.sort((Re,De)=>{const Ue=(Re.dow-Ye+7)%7,ft=(De.dow-Ye+7)%7;return Ue!==ft?Ue-ft:Re.pno-De.pno});const Me=[];let Ae=0;for(;Me.length<6;){for(const Re of Ce){const De=new Date(ze);if(De.setDate(De.getDate()+(Re.dow-Ye+7)%7+Ae*7),Me.push(De),Me.length>=6)break}Ae++}Me.slice(0,6).forEach((Re,De)=>{const Ue=I.querySelector(`#cem-day${De+1}`);Ue&&(Ue.value=vs(Re))}),a(!0),z.textContent=`✅ คำนวณจาก "${Ne.label}" — ตรวจสอบและแก้ไขได้`,z.classList.remove("hidden")})}catch(le){z.textContent="โหลดตารางไม่สำเร็จ: "+ke(le),z.classList.remove("hidden")}finally{A.textContent="🗓️ คำนวณจากตารางสอน",A.disabled=!1}})},Q=i=>{if(m){T("กำลังบันทึกข้อมูล รอสักครู่...","warning");return}if(y){T("มีข้อมูลที่ยังไม่ถูกบันทึก กรุณารอระบบบันทึกก่อน","warning");return}I.querySelectorAll(".cem-tab").forEach(M=>{M.className=j(M.dataset.cem===i)});const g=I.querySelector("#cem-content");if(i==="info")g.innerHTML=v(),Z();else if(i==="schedule")g.innerHTML=l(),h();else{g.innerHTML=E();const M=g.querySelector("#cem-building"),b=g.querySelector("#cem-room"),$=ie=>{const oe=o.filter(re=>re.building===ie);b.innerHTML='<option value="">— เลือกห้อง —</option>'+oe.map(re=>`<option value="${re.id}" ${re.id===t.classroom_id?"selected":""}>${re.room_number}${re.name?` — ${re.name}`:""}</option>`).join("")};ae!=null&&ae.building&&$(ae.building),M.addEventListener("change",()=>$(M.value)),b.addEventListener("change",async()=>{const ie=b.value?parseInt(b.value):null;await Os(t.id,ie).catch(()=>{}),L=!0,T("บันทึกห้องสอนแล้ว ✅","success")})}},n=async()=>{(y||m)&&(clearTimeout(P),await c().catch(()=>{})),I.remove(),L&&f&&f()};Q(u),I.querySelectorAll(".cem-tab").forEach(i=>i.addEventListener("click",()=>Q(i.dataset.cem))),I.querySelector("#cem-close").addEventListener("click",n),I.querySelector("#cem-cancel").addEventListener("click",n),I.addEventListener("click",i=>{i.target===I&&n()})}async function la(e){tt("schedule"),st("ตารางสอน","schedule");const t=await Ve().catch(()=>({})),o=parseInt(t.academicYear??2568),d=parseInt(t.semester??1);await ut(e,o,d,t)}async function ut(e,t,o,d=null){var L,q,c;tt("schedule"),st("ตารางสอน","schedule");const _=d??await Ve().catch(()=>({})),S=_.hasFriday===!0||_.hasFriday==="true",O=_.scheduleVisionEnabled==="true",f=Us(_,e),[u,N,R,V,C,p]=await Promise.all([Dt().catch(()=>[]),e?Hs(e.id).catch(()=>[]):Promise.resolve([]),e?gt(e.id,t,o).catch(()=>[]):Promise.resolve([]),e?ns(e.id).catch(()=>[]):Promise.resolve([]),e?ss(e.id).catch(()=>[]):Promise.resolve([]),e?Ht(e.id).catch(()=>[]):Promise.resolve([])]),j=Object.fromEntries((V??[]).map(a=>[a.room_key,a.color_hex])),G=S||R.some(a=>Number(a.day_of_week)===5),X=Object.fromEntries(p.map(a=>[a.id,a])),ae={};C.forEach(a=>{ae[a.teacher_schedule_id]||(ae[a.teacher_schedule_id]=X[a.class_id])});const te=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัส","ศุกร์"],ce=["bg-red-50","bg-yellow-50","bg-pink-50","bg-green-50","bg-orange-50","bg-purple-50","bg-blue-50"],I=G?6:5,y=Array.from({length:I},(a,v)=>v),m={};for(const a of R)m[`${a.day_of_week}-${a.period_no}`]=a,(a.span_periods??1)>1&&(m[`${a.day_of_week}-${a.period_no+1}`]={...a,_secondary:!0});const P=(a={},v=null)=>{var W;const D=a!=null&&a.id?ae[a.id]:null;return $t({teacherId:e==null?void 0:e.id,className:(D==null?void 0:D.class_name)??a.class_name,subjectName:((W=D==null?void 0:D.master_subjects)==null?void 0:W.subject_name)??a.subject_name??(v==null?void 0:v.subject_name),fallbackId:(D==null?void 0:D.id)??a.subject_id??(v==null?void 0:v.id)},j)};Fe(`<div class="max-w-full animate-fade">
    <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">ภาค ${o} / ${t} — คลิกช่องเพื่อกำหนดวิชา</p>
      </div>
      <div class="flex gap-2">
        <button id="btn-external-schedule-ai"
          class="px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 transition flex items-center gap-2">
          ✨ ใช้ AI ของฉัน
        </button>
        ${O&&f?`
        <button id="btn-upload-schedule"
          class="px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-medium hover:bg-violet-700 transition flex items-center gap-2">
          🤖 อัปโหลดรูปตาราง
        </button>`:""}
        <button id="btn-clear-schedule"
          class="px-4 py-2 rounded-xl border border-red-200 text-red-500 text-sm font-medium hover:bg-red-50 transition">
          ล้างตาราง
        </button>
      </div>
    </div>

    <!-- ลิงค์ตารางสอนโรงเรียน -->
    <div class="mb-4 bg-sky-50 border border-sky-200 rounded-2xl px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
      <div class="min-w-0">
        <p class="text-sm font-semibold text-sky-800">📅 ตารางสอนของโรงเรียน</p>
        <p class="text-xs text-sky-600 mt-0.5 leading-relaxed">เปิดดูตารางสอนจากระบบโรงเรียน แล้วแคปหน้าจอให้เห็นตารางทั้งหมด รวมคอลัมน์คาบ/เวลาและทุกวัน หากมีคาบวันศุกร์ต้องเห็นวันศุกร์ด้วย จากนั้นเลือก "✨ ใช้ AI ของฉัน" เพื่อรับ Prompt ไปใช้กับ AI ที่ครูเลือก</p>
      </div>
      <a href="https://azizstan.net/regist2/Schedule/ByTeacher" target="_blank" rel="noopener"
         class="flex-shrink-0 px-4 py-2 bg-sky-600 text-white rounded-xl font-bold text-sm hover:bg-sky-700 transition whitespace-nowrap">
        เปิดตารางสอน ↗
      </a>
    </div>

    <!-- ตารางสอน -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-auto">
      <table class="w-full text-xs border-collapse" style="min-width:520px">
        <thead>
          <tr class="bg-gray-50">
            <th class="border border-gray-100 px-3 py-2.5 text-center text-gray-500 w-24 font-medium">คาบ / เวลา</th>
            ${y.map(a=>`
            <th class="border border-gray-100 px-3 py-2.5 text-center font-semibold text-gray-700 ${ce[a]}">
              ${te[a]}
            </th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${u.map(a=>{var v,D;return`
          <tr class="hover:bg-gray-50/50">
            <td class="border border-gray-100 px-3 py-2 text-center bg-gray-50">
              <p class="font-bold text-gray-700">คาบ ${a.period_no}</p>
              <p class="text-[10px] text-gray-400">${(v=a.start_time)==null?void 0:v.slice(0,5)}–${(D=a.end_time)==null?void 0:D.slice(0,5)}</p>
            </td>
            ${y.map(W=>{const Y=`${W}-${a.period_no}`,s=m[Y];if(s!=null&&s._secondary)return"";const l=s?N.find(H=>H.id===s.subject_id):null,r=(s==null?void 0:s.span_periods)??1,h=(s==null?void 0:s.subject_name)??(l==null?void 0:l.subject_name)??null,E=(s==null?void 0:s.class_name)??null,Z=(s==null?void 0:s.teacher_name)??null,Q=String((s==null?void 0:s.note)??"").trim(),n=/ปัญหา|ชน|ซ้ำ|ไม่ตรง|ไม่ชัด|อ่านไม่ออก|ต้องยืนยัน|ตรวจสอบ/i.test(Q)?Q:"",U=P(s,l);return`<td class="border border-gray-100 p-0 cursor-pointer
                hover:bg-indigo-50/30 transition-colors schedule-cell"
                style="height:1px"
                data-dow="${W}" data-period="${a.period_no}"
                ${r>1?`rowspan="${r}"`:""}>
                ${h?`
                <div class="w-full h-full rounded-none flex flex-col justify-center items-center
                  gap-1 px-2 py-2 text-center" title="${n?x(`ปัญหา: ${n}`):""}" style="min-height:64px;background:${U.soft};color:${U.text};border-left:4px solid ${n?"#f43f5e":U.dot}">
                  <p class="font-extrabold leading-tight text-sm break-words w-full">${h}</p>
                  ${E?`<p class="text-[11px] font-semibold opacity-90 leading-tight w-full">${E}</p>`:""}
                  ${Z?`<p class="text-[10px] opacity-65 leading-tight w-full">${Z}</p>`:""}
                  ${n?`<p class="text-[10px] font-bold text-rose-600 leading-tight w-full">⚠ ${x(n)}</p>`:""}
                </div>`:`
                <div class="w-full h-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" style="min-height:52px">
                  <span class="text-indigo-200 text-2xl">＋</span>
                </div>`}
              </td>`}).join("")}
          </tr>`}).join("")}
        </tbody>
      </table>
    </div>

  </div>`),document.querySelectorAll(".schedule-cell").forEach(a=>{a.addEventListener("click",()=>{const v=parseInt(a.dataset.dow),D=parseInt(a.dataset.period),W=`${v}-${D}`,Y=m[W];Y!=null&&Y._secondary||ia({teacher:e,dow:v,period:D,periods:u,subjects:N,entry:Y,academicYear:t,semester:o,roomColorMap:j,onSave:async s=>{await Zn({teacher_id:e.id,...s}),await ut(e,t,o,_)},onDelete:async()=>{Y&&await eo(Y.id),await ut(e,t,o,_)}})})}),(L=document.getElementById("btn-clear-schedule"))==null||L.addEventListener("click",async()=>{confirm("ยืนยันล้างตารางสอนทั้งหมด?")&&(await _n(e.id,t,o),await ut(e,t,o,_),T("ล้างตารางแล้ว","success"))}),(q=document.getElementById("btn-external-schedule-ai"))==null||q.addEventListener("click",()=>{zo({teacher:e,subjects:N,periods:u,academicYear:t,semester:o,cfg:_,onImport:a=>es(e,N,u,t,o,f,_,a)})}),(c=document.getElementById("btn-upload-schedule"))==null||c.addEventListener("click",()=>{es(e,N,u,t,o,f,_)})}async function ia({teacher:e,dow:t,period:o,periods:d,subjects:_,entry:S,academicYear:O,semester:f,roomColorMap:u={},onSave:N,onDelete:R}){var W,Y;(W=document.getElementById("sched-popup"))==null||W.remove();const V=await Ds().catch(()=>[]),C=await Fs().catch(()=>[]),p=[...new Set([...V,...C])].sort(),j=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัส","ศุกร์"],G=d.map(s=>s.period_no),X=d.find(s=>s.period_no===o),ae=(S==null?void 0:S.subject_name)??(S!=null&&S.subject_id?((Y=_.find(s=>s.id===S.subject_id))==null?void 0:Y.subject_name)??"":"");let te=ae,ce=(S==null?void 0:S.class_name)??"",I=(S==null?void 0:S.teacher_name)??"",y=$t({teacherId:e==null?void 0:e.id,className:ce,subjectName:ae,fallbackId:S==null?void 0:S.subject_id},u).dot,m=!1;const P=_.map(s=>`<option value="${s.subject_name}">`).join(""),L=p.map(s=>`<option value="${s}">`).join(""),q=j.map((s,l)=>`<option value="${l}">${s}</option>`).join(""),c=G.map(s=>`<option value="${s}">คาบ ${s}</option>`).join("");let a=S?[{day_of_week:S.day_of_week,period_no:S.period_no,span_periods:S.span_periods??1}]:[{day_of_week:t,period_no:o,span_periods:1}];const v=document.createElement("div");v.id="sched-popup",v.className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4",document.body.appendChild(v);function D(){var l,r,h;const s=zt(y);v.innerHTML=`
      <div class="bg-white w-full sm:max-w-sm sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col max-h-[90vh]">
        <!-- Header -->
        <div class="px-5 pt-5 pb-3 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <div>
            <h3 class="font-bold text-gray-800">กำหนดวิชา</h3>
            <p class="text-xs text-gray-400">${j[t]} คาบ ${o}${X?` (${(l=X.start_time)==null?void 0:l.slice(0,5)}–${(r=X.end_time)==null?void 0:r.slice(0,5)})`:""}</p>
          </div>
          <button id="sp-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <!-- Card body -->
        <div class="overflow-auto flex-1 px-5 py-4">
          <div class="border-2 rounded-xl overflow-hidden" style="border-color:${s.dot}">
            <!-- Subject info -->
            <div class="px-4 py-3 flex items-start gap-3" style="background:${s.dot}18">
              <div class="relative flex-shrink-0 mt-0.5">
                <button id="sp-color" type="button"
                  class="w-11 h-11 rounded-full border-4 border-white shadow-md ring-2 ring-gray-200"
                  style="background:${s.dot}" title="เลือกสีรายวิชา"></button>
                ${m?`
                <div class="absolute left-0 top-14 z-[310] w-72 rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl">
                  <p class="text-xs font-bold text-gray-500 mb-2">สีรายวิชา</p>
                  <div class="grid grid-cols-6 gap-2">
                    ${wt.map(E=>`
                    <button type="button"
                      class="sp-color-option w-8 h-8 rounded-full border-2 ${E.dot.toLowerCase()===y.toLowerCase()?"border-gray-800":"border-white"} shadow-sm"
                      style="background:${E.dot}"
                      data-color="${E.dot}"
                      title="เลือกสี"></button>`).join("")}
                  </div>
                </div>`:""}
              </div>
              <div class="flex-1 space-y-1.5 min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] text-gray-400 w-12 flex-shrink-0">วิชา</span>
                  <input id="sp-subj-name" list="sp-subj-list" class="flex-1 border border-gray-200 rounded-lg px-2 py-1 text-xs font-semibold"
                    value="${x(te)}" placeholder="ชื่อวิชา" />
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] text-gray-400 w-12 flex-shrink-0">ห้อง</span>
                  <input id="sp-class" list="sp-room-list" class="flex-1 border border-gray-200 rounded-lg px-2 py-1 text-xs"
                    value="${x(ce)}" placeholder="ชั้น/ห้อง เช่น ม.6/2" />
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="text-[10px] text-gray-400 w-12 flex-shrink-0">ครู</span>
                  <input id="sp-teacher" class="flex-1 border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-500"
                    value="${x(I)}" placeholder="ชื่อครู (ไม่บังคับ)" />
                  <button id="sp-hide-teacher" type="button" class="text-[11px] text-gray-400 hover:text-gray-600 whitespace-nowrap">ไม่แสดง</button>
                </div>
              </div>
            </div>
            <!-- Sessions -->
            <div id="sp-sessions" class="px-4 pt-3 pb-2 space-y-1.5">
              ${a.map((E,Z)=>`
              <div class="flex items-center gap-1.5 sp-sess-row" data-si="${Z}">
                <select class="sp-dow border border-gray-100 rounded-lg px-2 py-1 text-xs bg-white flex-1" data-si="${Z}">
                  ${q}
                </select>
                <select class="sp-period border border-gray-100 rounded-lg px-2 py-1 text-xs bg-white flex-1" data-si="${Z}">
                  ${c}
                </select>
                <select class="sp-span border border-gray-100 rounded-lg px-2 py-1 text-xs bg-white" data-si="${Z}">
                  <option value="1">1 คาบ</option>
                  <option value="2">2 คาบ</option>
                  <option value="3">3 คาบ</option>
                  <option value="4">4 คาบ</option>
                </select>
                <button type="button" class="sp-del-sess text-red-300 hover:text-red-500 text-base" data-si="${Z}">✕</button>
              </div>`).join("")}
              <button id="sp-add-sess" type="button"
                class="w-full py-1.5 rounded-lg border border-dashed border-gray-200 text-[11px] text-gray-400 hover:border-indigo-300 hover:text-indigo-400 transition">
                + เพิ่มคาบ
              </button>
            </div>
            <!-- Footer -->
            <div class="px-4 pb-3 flex gap-2">
              <button id="sp-save" type="button"
                class="flex-1 py-2 rounded-xl text-xs font-semibold text-white transition"
                style="background:${s.dot}">บันทึก</button>
              ${S?`<button id="sp-delete" type="button"
                class="py-2 px-3 rounded-xl border border-red-200 text-xs text-red-400 hover:bg-red-50">ลบ</button>`:""}
            </div>
          </div>
          <datalist id="sp-subj-list">${P}</datalist>
          <datalist id="sp-room-list">${L}</datalist>
        </div>
        <!-- Global cancel -->
        <div class="px-5 pb-5 pt-2 border-t border-gray-100 flex-shrink-0">
          <button id="sp-cancel" class="w-full py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        </div>
      </div>`,a.forEach((E,Z)=>{const Q=v.querySelector(`.sp-sess-row[data-si="${Z}"]`);Q&&(Q.querySelector(".sp-dow").value=E.day_of_week??t,Q.querySelector(".sp-period").value=E.period_no??o,Q.querySelector(".sp-span").value=E.span_periods??1)}),v.querySelector("#sp-close").addEventListener("click",()=>v.remove()),v.querySelector("#sp-cancel").addEventListener("click",()=>v.remove()),v.querySelector("#sp-subj-name").addEventListener("input",E=>{te=E.target.value}),v.querySelector("#sp-class").addEventListener("input",E=>{ce=E.target.value}),v.querySelector("#sp-teacher").addEventListener("input",E=>{I=E.target.value}),v.querySelector("#sp-color").addEventListener("click",()=>{m=!m,D()}),v.querySelector("#sp-hide-teacher").addEventListener("click",()=>{I="",v.querySelector("#sp-teacher").value=""}),v.querySelectorAll(".sp-color-option").forEach(E=>E.addEventListener("click",()=>{y=E.dataset.color,m=!1,D()})),v.querySelectorAll(".sp-dow").forEach(E=>E.addEventListener("change",()=>{a[+E.dataset.si].day_of_week=+E.value})),v.querySelectorAll(".sp-period").forEach(E=>E.addEventListener("change",()=>{a[+E.dataset.si].period_no=+E.value})),v.querySelectorAll(".sp-span").forEach(E=>E.addEventListener("change",()=>{a[+E.dataset.si].span_periods=+E.value})),v.querySelectorAll(".sp-del-sess").forEach(E=>E.addEventListener("click",()=>{a.splice(+E.dataset.si,1),a.length||a.push({day_of_week:t,period_no:o,span_periods:1}),D()})),v.querySelector("#sp-add-sess").addEventListener("click",()=>{a.push({day_of_week:t,period_no:G[0]??o,span_periods:1}),D()}),(h=v.querySelector("#sp-delete"))==null||h.addEventListener("click",async()=>{v.remove(),await R()}),v.querySelector("#sp-save").addEventListener("click",async()=>{var U,H,i,g;const E=v.querySelector("#sp-subj-name").value.trim()||null,Z=v.querySelector("#sp-class").value.trim()||null,Q=v.querySelector("#sp-teacher").value.trim()||null,n=((U=_.find(M=>M.subject_name===E))==null?void 0:U.id)??null;if(Z||E||n)try{await zs({teacher_id:e.id,room_key:Ft({className:Z,subjectName:E,fallbackId:n}),class_name:Z,color_hex:y})}catch(M){T("บันทึกสีไม่ได้: "+ke(M),"warning")}v.remove(),await N({day_of_week:((H=a[0])==null?void 0:H.day_of_week)??t,period_no:((i=a[0])==null?void 0:i.period_no)??o,span_periods:((g=a[0])==null?void 0:g.span_periods)??1,subject_id:n,subject_name:E,class_name:Z,teacher_name:Q,note:null,academic_year:O,semester:f})})}D()}async function es(e,t,o,d,_,S,O,f=[]){var I;(I=document.getElementById("vision-upload"))==null||I.remove();const u=await Ds().catch(()=>[]),N=await Fs().catch(()=>[]),R=[...new Set([...u,...N])].sort(),V=e!=null&&e.id?await ns(e.id).catch(()=>[]):[],C=Object.fromEntries((V??[]).map(y=>[y.room_key,y.color_hex])),p=document.createElement("div");p.id="vision-upload",p.className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4",p.innerHTML=`
    <div class="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col max-h-[92vh]">
      <div class="px-5 pt-5 pb-4 border-b border-gray-100 flex items-center gap-3 flex-shrink-0">
        <div class="flex-1">
          <h3 class="font-bold text-gray-800">🤖 ${f.length?"ตรวจสอบตารางสอนจาก AI":"วิเคราะห์รูปตารางสอน"}</h3>
          <p class="text-xs text-gray-400 mt-0.5">${f.length?"ตรวจรายการจาก JSON แล้วบันทึกทุกคาบพร้อมกันได้":"อัปโหลดรูปตารางสอน → AI จะเติมข้อมูลลงตารางให้"}</p>
        </div>
        <button id="vision-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
      </div>
      <div class="overflow-auto flex-1 px-5 py-4 space-y-3">

        <!-- ลิงค์ดูตารางสอนโรงเรียน -->
        <div class="bg-sky-50 border border-sky-200 rounded-xl p-3 space-y-2">
          <div class="flex items-center justify-between gap-3">
            <p class="text-xs font-semibold text-sky-800">📅 ตารางสอนของโรงเรียน</p>
            <a href="https://azizstan.net/regist2/Schedule/ByTeacher" target="_blank" rel="noopener"
               class="flex-shrink-0 px-3 py-1.5 bg-sky-600 text-white rounded-lg font-bold text-[11px] hover:bg-sky-700 transition">
              เปิดตารางสอน ↗
            </a>
          </div>
          <p class="text-xs text-sky-700 leading-relaxed">ระบบมีเครื่องมือช่วยกรอกตารางสอนอัตโนมัติ — เปิดตารางสอนจากระบบโรงเรียน แล้วแคปให้เห็นตารางทั้งหมด หากมีคาบสอนวันศุกร์ต้องเห็นคอลัมน์วันศุกร์ด้วย จากนั้นอัปโหลดที่นี่เพื่อให้ AI เติมข้อมูล</p>
        </div>

        <!-- คำแนะนำแคปหน้าจอ -->
        <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 space-y-1.5">
          <p class="font-semibold">📸 วิธีแคปหน้าจอให้ถูกต้อง</p>
          <ul class="space-y-1 leading-relaxed">
            <li>• ให้เห็น <b>คอลัมน์ซ้ายสุด</b> (คาบ / ช่วงเวลา) ครบทุกคาบ</li>
            <li>• ให้เห็น <b>หัววันครบทุกวัน</b> และถ้าครูมีคาบสอนวันศุกร์ ต้องเห็น <b>คอลัมน์วันศุกร์</b> ด้วย</li>
            <li>• แคปเฉพาะ<b>ส่วนตาราง</b> ตัดส่วนหัวหน้าเว็บออก</li>
          </ul>
          <div class="mt-2 pt-2 border-t border-amber-200">
            <p class="font-semibold text-amber-900">⚠️ หลัง AI ดึงข้อมูลเสร็จ — ตรวจสอบตารางของแต่ละห้องให้ถูกต้อง แล้ว<u>กดบันทึกทันที</u></p>
          </div>
        </div>

        <!-- format hint -->
        <div class="bg-violet-50 border border-violet-200 rounded-xl p-3 text-xs text-violet-700">
          💡 แต่ละช่องตารางมี 3 บรรทัด: <b>ชื่อวิชา</b> (ตัวหนา) / <b>ชั้น/ห้อง</b> / <b>ชื่อครู</b>
        </div>

        <label id="vision-label"
          class="flex flex-col items-center gap-3 border-2 border-dashed border-violet-200
                 rounded-xl py-8 cursor-pointer hover:bg-violet-50 hover:border-violet-400 transition">
          <span class="text-5xl">📷</span>
          <span class="text-sm font-medium text-gray-600">แตะเพื่อเลือกรูปตาราง</span>
          <span class="text-xs text-gray-400">JPG, PNG — ควรชัดเจนและครบทั้งตาราง</span>
          <input type="file" id="vision-file" accept="image/*" class="sr-only" />
        </label>
        <div id="vision-preview" class="hidden">
          <img id="vision-img" class="w-full rounded-xl max-h-40 object-contain border border-gray-100" />
        </div>
        <p id="vision-status" class="text-sm text-center text-gray-400 hidden"></p>
        <div id="vision-result" class="hidden space-y-3">
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            ผลการวิเคราะห์ — แก้ไขได้ก่อนบันทึก
          </p>
          <div id="vision-groups" class="space-y-3"></div>
          <button id="vision-add-group"
            class="w-full py-2 rounded-xl border-2 border-dashed border-gray-200
                   text-xs text-gray-400 hover:border-indigo-300 hover:text-indigo-500 transition">
            + เพิ่มกลุ่มวิชาใหม่
          </button>
        </div>
      </div>
      <div class="px-5 pb-5 pt-3 border-t border-gray-100 flex gap-3 flex-shrink-0">
        <button id="vision-cancel" class="flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ปิด</button>
        <button id="vision-analyze" class="flex-1 py-3 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 disabled:opacity-50" disabled>
          🔍 วิเคราะห์
        </button>
        <button id="vision-save" class="hidden flex-1 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 font-bold hover:bg-gray-50">
          ✕ ปิด
        </button>
      </div>
    </div>`,document.body.appendChild(p),p.querySelector("#vision-cancel").addEventListener("click",()=>p.remove()),p.querySelector("#vision-close").addEventListener("click",()=>p.remove());let j=null,G="image/jpeg",X=Array.isArray(f)?f.map(y=>({...y,sessions:(y.sessions??[]).map(m=>({...m}))})):[];const ae=["อาทิตย์","จันทร์","อังคาร","พุธ","พฤหัส","ศุกร์"],te=o.map(y=>y.period_no);function ce(){const y=p.querySelector("#vision-groups");if(!y)return;const m=ae.map((c,a)=>`<option value="${a}">${c}</option>`).join(""),P=te.map(c=>`<option value="${c}">คาบ ${c}</option>`).join(""),L=t.map(c=>`<option value="${c.subject_name}">`).join(""),q=R.map(c=>`<option value="${c}">`).join("");y.innerHTML="",X.forEach((c,a)=>{const v=c.color_hex?zt(c.color_hex):$t({teacherId:e==null?void 0:e.id,className:c.class_name,subjectName:c.subject_name,fallbackId:c.subject_id},C),D=document.createElement("div");D.className="border-2 rounded-xl overflow-hidden vg-card",D.style.borderColor=v.dot,D.innerHTML=`
        <!-- Group header -->
        <div class="px-4 py-3 flex items-start gap-3" style="background:${v.dot}18">
          <button type="button" class="vg-color w-8 h-8 rounded-full flex-shrink-0 border-2 border-white shadow mt-0.5"
            style="background:${v.dot}" title="สีประจำห้อง" data-gi="${a}"></button>
          <div class="flex-1 space-y-1.5 min-w-0">
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] text-gray-400 w-12 flex-shrink-0">วิชา/กิจกรรม</span>
              <input list="subj-list-${a}" class="vg-subj-name flex-1 border border-gray-200 rounded-lg px-2 py-1 text-xs font-semibold"
                value="${c.subject_name??""}" placeholder="ชื่อวิชาหรือกิจกรรม" data-gi="${a}" />
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] text-gray-400 w-12 flex-shrink-0">ห้อง (ถ้ามี)</span>
              <input list="room-list-${a}" class="vg-class flex-1 border border-gray-200 rounded-lg px-2 py-1 text-xs"
                value="${c.class_name??""}" placeholder="ชั้น/ห้อง (ไม่บังคับ)" data-gi="${a}" />
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] text-gray-400 w-12 flex-shrink-0">ครู</span>
              <input class="vg-teacher flex-1 border border-gray-200 rounded-lg px-2 py-1 text-xs text-gray-500"
                value="${c.teacher_name??""}" placeholder="ชื่อครู (ไม่บังคับ)" data-gi="${a}" />
              <button type="button" class="vg-hide-teacher text-[11px] text-gray-400 hover:text-gray-600 whitespace-nowrap" data-gi="${a}">
                ไม่แสดงชื่อครู
              </button>
            </div>
            <div class="flex items-center gap-1.5 pt-1">
              <span class="text-[10px] text-gray-400 w-12 flex-shrink-0">สี</span>
              <div class="flex flex-wrap gap-1.5">
                ${wt.map(W=>`
                <button type="button"
                  class="vg-color-option w-5 h-5 rounded-full border-2 ${W.dot.toLowerCase()===v.dot.toLowerCase()?"border-gray-700":"border-white"} shadow-sm"
                  style="background:${W.dot}"
                  data-gi="${a}"
                  data-color="${W.dot}"
                  title="เลือกสี"></button>`).join("")}
              </div>
            </div>
          </div>
        </div>
        <!-- Sessions -->
        <div class="px-4 pt-3 pb-2 space-y-1.5 vg-sessions" data-gi="${a}">
          ${c.sessions.map((W,Y)=>`
          <div class="flex items-center gap-1.5 vs-row" data-gi="${a}" data-si="${Y}">
            <select class="vs-dow border border-gray-100 rounded-lg px-2 py-1 text-xs bg-white flex-1" data-gi="${a}" data-si="${Y}">
              ${m}
            </select>
            <select class="vs-period border border-gray-100 rounded-lg px-2 py-1 text-xs bg-white flex-1" data-gi="${a}" data-si="${Y}">
              ${P}
            </select>
            <select class="vs-span border border-gray-100 rounded-lg px-2 py-1 text-xs bg-white" data-gi="${a}" data-si="${Y}">
              <option value="1">1 คาบ</option>
              <option value="2">2 คาบ</option>
              <option value="3">3 คาบ</option>
              <option value="4">4 คาบ</option>
            </select>
            <button type="button" class="vs-del text-red-300 hover:text-red-500 text-base" data-gi="${a}" data-si="${Y}">✕</button>
          </div>`).join("")}
          <button type="button" class="vg-add-session w-full py-1.5 rounded-lg border border-dashed border-gray-200
            text-[11px] text-gray-400 hover:border-indigo-300 hover:text-indigo-400 transition" data-gi="${a}">
            + เพิ่มคาบ
          </button>
        </div>
        <!-- ลบกลุ่มได้ แต่บันทึกทั้งตารางพร้อมกันจากปุ่มด้านล่าง -->
        <div class="px-4 pb-3 flex justify-end">
          <button type="button" class="vg-del-group py-2 px-3 rounded-xl border border-red-200 text-xs text-red-400 hover:bg-red-50 transition" data-gi="${a}">
            ลบกลุ่มนี้
          </button>
        </div>
        <datalist id="subj-list-${a}">${L}</datalist>
        <datalist id="room-list-${a}">${q}</datalist>`,y.appendChild(D),c.sessions.forEach((W,Y)=>{const s=D.querySelector(`.vs-row[data-gi="${a}"][data-si="${Y}"]`);s&&(s.querySelector(".vs-dow").value=W.day_of_week??0,s.querySelector(".vs-period").value=W.period_no??1,s.querySelector(".vs-span").value=W.span_periods??1)})}),y.querySelectorAll(".vg-subj-name").forEach(c=>c.addEventListener("input",()=>{X[+c.dataset.gi].subject_name=c.value})),y.querySelectorAll(".vg-class").forEach(c=>c.addEventListener("input",()=>{X[+c.dataset.gi].class_name=c.value})),y.querySelectorAll(".vg-teacher").forEach(c=>c.addEventListener("input",()=>{X[+c.dataset.gi].teacher_name=c.value})),y.querySelectorAll(".vg-hide-teacher").forEach(c=>c.addEventListener("click",()=>{const a=+c.dataset.gi;X[a].teacher_name="";const v=y.querySelector(`.vg-teacher[data-gi="${a}"]`);v&&(v.value="")})),y.querySelectorAll(".vg-color-option").forEach(c=>c.addEventListener("click",()=>{X[+c.dataset.gi].color_hex=c.dataset.color,ce()})),y.querySelectorAll(".vg-del-group").forEach(c=>c.addEventListener("click",()=>{X.splice(+c.dataset.gi,1),ce()})),y.querySelectorAll(".vs-dow").forEach(c=>c.addEventListener("change",()=>{X[+c.dataset.gi].sessions[+c.dataset.si].day_of_week=+c.value})),y.querySelectorAll(".vs-period").forEach(c=>c.addEventListener("change",()=>{X[+c.dataset.gi].sessions[+c.dataset.si].period_no=+c.value})),y.querySelectorAll(".vs-span").forEach(c=>c.addEventListener("change",()=>{X[+c.dataset.gi].sessions[+c.dataset.si].span_periods=+c.value})),y.querySelectorAll(".vs-del").forEach(c=>c.addEventListener("click",()=>{const a=X[+c.dataset.gi];a.sessions.splice(+c.dataset.si,1),a.sessions.length||X.splice(+c.dataset.gi,1),ce()})),y.querySelectorAll(".vg-add-session").forEach(c=>c.addEventListener("click",()=>{X[+c.dataset.gi].sessions.push({day_of_week:0,period_no:te[0]??1,span_periods:1}),ce()}))}X.length&&(p.querySelector("#vision-result").classList.remove("hidden"),p.querySelector("#vision-save").classList.remove("hidden"),p.querySelector("#vision-analyze").classList.add("hidden"),p.querySelector("#vision-status").textContent="✅ นำเข้าข้อมูลจาก AI ภายนอกแล้ว — กรุณาตรวจสอบก่อนบันทึก",p.querySelector("#vision-status").classList.remove("hidden"),p.querySelector("#vision-save").textContent="💾 บันทึกตารางทั้งหมด",ce()),p.querySelector("#vision-file").addEventListener("change",y=>{const m=y.target.files[0];if(!m)return;G=m.type||"image/jpeg";const P=new FileReader;P.onload=L=>{j=L.target.result.split(",")[1],p.querySelector("#vision-img").src=L.target.result,p.querySelector("#vision-preview").classList.remove("hidden"),p.querySelector("#vision-analyze").disabled=!1,p.querySelector("#vision-label").classList.add("hidden")},P.readAsDataURL(m)}),p.querySelector("#vision-analyze").addEventListener("click",async()=>{var P,L,q,c,a;if(!j)return;const y=p.querySelector("#vision-analyze"),m=p.querySelector("#vision-status");y.disabled=!0,y.textContent="⏳ กำลังวิเคราะห์...",m.textContent="กำลังส่งรูปไป Gemini AI...",m.classList.remove("hidden");try{const v=t.map(Q=>`"${Q.subject_name}" (id:${Q.id})`).join(", "),W=`วิเคราะห์ตารางสอนในภาพนี้อย่างละเอียด
แต่ละช่องในตารางอาจมีชื่อวิชา/กิจกรรม, ชั้น/ห้องเรียน และชื่อครู โดยห้องเรียนอาจไม่มีสำหรับการประชุมหรือกิจกรรมพิเศษ
คาบเรียน: ${o.map(Q=>{var n,U;return`คาบ ${Q.period_no}: ${(n=Q.start_time)==null?void 0:n.slice(0,5)}-${(U=Q.end_time)==null?void 0:U.slice(0,5)}`}).join(", ")}
วันเรียน: 0=อาทิตย์,1=จันทร์,2=อังคาร,3=พุธ,4=พฤหัส,5=ศุกร์
วิชาที่ครูสอน (อาจตรงกับในตาราง): ${v||"ไม่ระบุ"}

สำคัญ: จัดกลุ่มตามวิชา+ห้องเรียน เช่น MATH ม.5/Ash-Shafi'i ที่สอนหลายวัน ให้อยู่ในกลุ่มเดียวกัน

ตอบกลับเป็น JSON array โดยครอบผลลัพธ์ทั้งหมดไว้ในกล่องโค้ด Markdown ชนิด json เพียงกล่องเดียว (เปิดด้วย \`\`\`json และปิดด้วย \`\`\`) เพื่อให้ครูเห็นปุ่มคัดลอกโค้ดได้ชัดเจน ห้ามมีข้อความก่อนหรือหลังกล่อง:
[{
  "subject_name": "MATH",
  "class_name": "M.5 Ash-Shafi'i",
  "teacher_name": "Hambali Waji",
  "subject_id": null,
  "sessions": [
    {"day_of_week":0,"period_no":1,"span_periods":2},
    {"day_of_week":1,"period_no":3,"span_periods":1}
  ]
}]
- subject_id: ใส่ id ถ้า subject_name ตรงกับวิชาในรายการ ถ้าไม่ตรงให้ null
- หากเป็นการประชุมหรือกิจกรรมพิเศษ ให้ใส่ชื่อใน subject_name, ตั้ง subject_id เป็น null และตั้ง class_name เป็นค่าว่างได้เมื่อไม่มีห้อง ห้ามเดาห้อง
- span_periods: 1,2,3,4 ตามจำนวนช่องที่รวมกัน (merged cells)
- ช่องว่างไม่ต้องใส่`,{data:Y,error:s}=await _t.functions.invoke("gemini-proxy",{body:{keyType:"schedule",dept:e.dept??"",prompt:W,imageBase64:j,imageMimeType:G}});if(s)throw new Error(s.message??"Edge Function error");if(Y!=null&&Y.error)throw new Error(`Gemini: ${Y.error.message??Y.error.status}`);const l=((a=(c=(q=(L=(P=Y.candidates)==null?void 0:P[0])==null?void 0:L.content)==null?void 0:q.parts)==null?void 0:c[0])==null?void 0:a.text)??"",r=l.match(/```json\s*([\s\S]*?)```/)||l.match(/(\[[\s\S]*?\])/),h=r?r[1]??r[0]:null;if(!h)throw console.error("Raw:",l),new Error("AI ตอบกลับในรูปแบบที่ไม่ถูกต้อง");X=JSON.parse(h).map(Q=>({...Q,class_name:[Q.class_name,Q.room_name,Q.room,Q.location,Q.venue].map(n=>String(n??"").trim()).find(Boolean)??"",sessions:(Q.sessions??[]).map(n=>({...n}))})),ce(),p.querySelector("#vision-result").classList.remove("hidden"),p.querySelector("#vision-save").classList.remove("hidden");const Z=X.reduce((Q,n)=>Q+n.sessions.length,0);p.querySelector("#vision-save").textContent="💾 บันทึกตารางทั้งหมด",m.textContent=`✅ พบ ${X.length} กลุ่มวิชา ${Z} คาบ — ตรวจสอบแล้วบันทึกพร้อมกันได้`}catch(v){console.error("Vision error:",v);const D=v.message??"ไม่ทราบสาเหตุ";m.innerHTML=`
        <span class="text-red-500 font-medium">❌ ${D}</span>
        <br/><span class="text-gray-400 text-xs">ปัญหานี้ต้องให้แอดมินแก้ไข</span>`;const W="vision-err-feedback";if(!p.querySelector(`#${W}`)){const Y=document.createElement("button");Y.id=W,Y.className="mt-2 w-full py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition",Y.textContent="📨 แจ้งปัญหานี้ให้แอดมิน",Y.addEventListener("click",()=>{var s;p.remove(),(s=window._openFeedbackWidget)==null||s.call(window,`[ตารางสอน AI] ${D}`)}),m.after(Y)}}finally{y.disabled=!1,y.textContent="🔍 วิเคราะห์อีกครั้ง"}}),p.querySelector("#vision-add-group").addEventListener("click",()=>{X.push({subject_name:"",class_name:"",teacher_name:"",subject_id:null,sessions:[{day_of_week:0,period_no:te[0]??1,span_periods:1}]}),p.querySelector("#vision-result").classList.remove("hidden"),p.querySelector("#vision-save").classList.remove("hidden"),p.querySelector("#vision-save").textContent="💾 บันทึกตารางทั้งหมด",ce()}),p.querySelector("#vision-save").addEventListener("click",async()=>{var a;const y=p.querySelector("#vision-status"),m=p.querySelector("#vision-save"),P=[],L=new Set;for(const[v,D]of X.entries()){const W=String(D.subject_name??"").trim(),Y=String(D.class_name??"").trim();if(!W||!((a=D.sessions)!=null&&a.length)){T(`กลุ่มที่ ${v+1} ต้องมีชื่อวิชาหรือกิจกรรม และคาบสอนอย่างน้อย 1 คาบ (ห้องเรียนไม่บังคับ)`,"warning");return}for(const s of D.sessions){const l=Number(s.day_of_week),r=Number(s.period_no),h=Number(s.span_periods??1);if(!Number.isInteger(l)||l<0||l>5||!te.includes(r)||!Number.isInteger(h)||h<1||h>4||Array.from({length:h},(E,Z)=>r+Z).some(E=>!te.includes(E))){T(`ข้อมูลวัน/คาบ/ช่วงคาบในกลุ่มที่ ${v+1} ไม่ถูกต้อง`,"warning");return}for(let E=0;E<h;E++){const Z=`${l}-${r+E}`;if(L.has(Z)){T(`มีคาบสอนซ้ำกันที่วัน${ae[l]} คาบ ${r+E} กรุณาตรวจสอบก่อนบันทึก`,"warning");return}L.add(Z)}P.push({teacher_id:e.id,subject_id:D.subject_id??null,subject_name:W,class_name:Y,teacher_name:null,day_of_week:l,period_no:r,span_periods:h,academic_year:d,semester:_})}}if(!P.length){T("ยังไม่มีคาบสอนให้บันทึก","warning");return}const q=document.createElement("div");q.className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",q.innerHTML=`<section role="dialog" aria-modal="true" aria-labelledby="schedule-name-choice-title" class="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
      <div class="text-center">
        <div class="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">🗓️</div>
        <h3 id="schedule-name-choice-title" class="text-lg font-extrabold text-gray-800">ต้องการแสดงชื่อครูในตารางสอนหรือไม่?</h3>
        <p class="mt-2 text-sm leading-relaxed text-gray-500">กำลังจะบันทึก ${P.length} คาบของภาค ${_}/${d} พร้อมกัน เลือกการแสดงชื่อก่อนยืนยัน</p>
      </div>
      <div class="mt-5 grid gap-2 sm:grid-cols-2">
        <button type="button" data-show-teacher="yes" class="rounded-xl bg-indigo-600 px-3 py-3 text-sm font-bold text-white hover:bg-indigo-700">แสดงชื่อครู</button>
        <button type="button" data-show-teacher="no" class="rounded-xl border border-gray-200 px-3 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50">ไม่แสดงชื่อครู</button>
      </div>
      <button type="button" data-cancel class="mt-2 w-full rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-400 hover:bg-gray-50">ยกเลิก</button>
    </section>`,document.body.appendChild(q);const c=()=>q.remove();q.querySelector("[data-cancel]").addEventListener("click",c),q.addEventListener("click",v=>{v.target===q&&c()}),q.querySelectorAll("[data-show-teacher]").forEach(v=>v.addEventListener("click",async()=>{const D=v.dataset.showTeacher==="yes";c(),m.disabled=!0,m.textContent="⏳ กำลังบันทึกทั้งตาราง...";let W=!1;try{const Y=P.map(s=>{var l,r;return{...s,teacher_name:D&&(((r=(l=X.find(h=>{var E,Z;return((E=h.subject_name)==null?void 0:E.trim())===s.subject_name&&((Z=h.class_name)==null?void 0:Z.trim())===s.class_name}))==null?void 0:l.teacher_name)==null?void 0:r.trim())||e.full_name)||null}});await Nn(Y),W=!0,await Promise.all(X.filter(s=>String(s.class_name??"").trim()).map(s=>{const l=s.color_hex??$t({teacherId:e.id,className:s.class_name,subjectName:s.subject_name,fallbackId:s.subject_id},C).dot;return zs({teacher_id:e.id,room_key:Ft({className:s.class_name,subjectName:s.subject_name,fallbackId:s.subject_id}),class_name:s.class_name.trim(),color_hex:l}).catch(r=>T("บันทึกสีห้องบางรายการไม่ได้: "+ke(r),"warning"))})),y.textContent=`✅ บันทึกตารางสอนแล้ว ${Y.length} คาบ — ${D?"แสดงชื่อครู":"ซ่อนชื่อครู"}`,p.remove(),T(`บันทึกตารางสอนทั้งหมด ${Y.length} คาบเรียบร้อย`,"success"),await ut(e,d,_,O).catch(s=>T("บันทึกแล้ว แต่โหลดตารางใหม่ไม่สำเร็จ: "+ke(s),"warning"))}catch(Y){T(W?"บันทึกตารางสอนแล้ว แต่ส่วนเสริมบางรายการไม่สำเร็จ: "+ke(Y):"บันทึกตารางสอนไม่สำเร็จ: "+ke(Y),"error"),W||(m.disabled=!1,m.textContent="💾 ลองบันทึกตารางทั้งหมดอีกครั้ง")}}))})}async function da(e,t){var N,R,V;const o=await Ve().catch(()=>({})),d=parseInt(o.academicYear??2568),_=parseInt(o.semester??1),S=o.scheduleVisionEnabled==="true",O=Us(o,e);tt("schedule"),st("สร้างตารางสอน","schedule"),Fe(`<div class="max-w-2xl mx-auto animate-fade">
    <div class="text-center mb-8">
      <div class="w-16 h-16 bg-gradient-to-tr from-indigo-400 to-violet-400 text-white
                  text-3xl rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
        🗓️
      </div>
      <h2 class="text-2xl font-bold text-gray-800">สร้างตารางสอน</h2>
      <p class="text-gray-500 text-sm mt-1">ภาค ${_} / ${d}</p>
    </div>

    ${S&&O?`
    <div class="bg-violet-50 border border-violet-200 rounded-2xl p-6 mb-4">
      <div class="flex items-start gap-4">
        <div class="text-4xl flex-shrink-0">🤖</div>
        <div class="flex-1">
          <h3 class="font-bold text-violet-900 mb-1">แนะนำ: อัปโหลดรูปตาราง</h3>
          <p class="text-sm text-violet-700 mb-3">
            แคปหน้าจอตารางสอนที่โรงเรียนออกให้ แล้วให้ AI อ่านข้อมูลเติมลงตารางให้อัตโนมัติ
            จากนั้นตรวจสอบและแก้ไขได้
          </p>
          <button id="btn-open-vision"
            class="px-5 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition">
            📷 อัปโหลดรูปตาราง
          </button>
        </div>
      </div>
    </div>
    <div class="text-center text-gray-400 text-sm mb-4">— หรือ —</div>`:""}

    <div class="bg-white border border-gray-100 rounded-2xl p-6">
      <h3 class="font-bold text-gray-800 mb-2">กรอกตารางเอง</h3>
      <p class="text-sm text-gray-500 mb-4">คลิกช่องตารางเพื่อเลือกวิชาที่สอนในแต่ละคาบ</p>
      <button id="btn-open-grid"
        class="w-full py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition">
        ✏️ เปิดตารางสอน
      </button>
    </div>

    <div class="mt-6 text-center">
      <button id="btn-skip-schedule"
        class="text-sm text-gray-400 hover:text-gray-600 underline">
        ข้ามไปก่อน (กรอกทีหลังในเมนูตารางสอน)
      </button>
    </div>
  </div>`);const f=e?await Hs(e.id).catch(()=>[]):[],u=await Dt().catch(()=>[]);(N=document.getElementById("btn-open-vision"))==null||N.addEventListener("click",()=>{es(e,f,u,d,_,O,o)}),(R=document.getElementById("btn-open-grid"))==null||R.addEventListener("click",()=>{ut(e,d,_,o)}),(V=document.getElementById("btn-skip-schedule"))==null||V.addEventListener("click",()=>{t&&t()})}const Pt=[{group:"ชื่อแท็บภาษา",fields:[["label","ชื่อแท็บ (แสดงบนปุ่มแท็บทุกจุด)"]]},{group:"หัวตาราง",fields:[["tableTitle","ชื่อตาราง มาตรฐาน/ตัวชี้วัด"],["tableHint","คำอธิบายตาราง (hint)"]]},{group:"คอลัมน์",fields:[["colsBasic","คอลัมน์พื้นฐาน (คั่นด้วย | )"],["colsExtra","คอลัมน์เพิ่มเติม (คั่นด้วย | )"],["tplBasic","ชื่อปุ่มเทมเพลตพื้นฐาน"],["tplExtra","ชื่อปุ่มเทมเพลตเพิ่มเติม"],["rowHeader","หัวคอลัมน์ข้อ/ลำดับ"]]},{group:"คำอธิบายรายวิชา",fields:[["descLabel","Label ช่องคำอธิบายรายวิชา"],["descPlaceholder","Placeholder คำอธิบายรายวิชา"]]},{group:"ผู้ลงนาม",fields:[["signerLabel","Label ผู้ลงนาม"],["signerPlaceholder","Placeholder ผู้ลงนาม"],["signerHint","คำใต้ช่องผู้ลงนาม"]]},{group:"จุดประสงค์วัดผล",fields:[["objTitle","หัวข้อจุดประสงค์"],["between","ป้ายระหว่างภาค"],["mid","ป้ายกลางภาค"],["final","ป้ายปลายภาค"],["pickerTitleBetween","ชื่อ dialog — ระหว่างภาค"],["pickerTitleMid","ชื่อ dialog — กลางภาค"],["pickerTitleFinal","ชื่อ dialog — ปลายภาค"]]},{group:"ส่วนช่วยเติมข้อมูล",fields:[["helpTitle","หัวข้อแผง AI"],["helpSub","คำอธิบายแผง AI"],["topicLabel","Label บท/เรื่อง"],["topicPlaceholder","Placeholder บท/เรื่อง"],["btnCurriculum","ปุ่มค้นหลักสูตร"],["btnAI","ปุ่ม AI ร่าง"],["btnImg","ปุ่มอ่านรูป"]]},{group:"ข้อความปุ่ม/Toast",fields:[["save","ปุ่มบันทึก"],["close","ปุ่มปิด"],["addTopic","ปุ่มเพิ่มบท"],["addCol","ปุ่มเพิ่มคอลัมน์"],["addRow","ปุ่มเพิ่มแถว"],["delRow","ปุ่มลบแถว"],["pickerOk","ปุ่ม OK ใน dialog"],["pickerCancel","ปุ่มยกเลิก ใน dialog"],["toastSaved","Toast บันทึกสำเร็จ"],["toastSearchEmpty","Toast ไม่พบในหลักสูตรแกนกลาง"],["toastAIDone","Toast AI ร่างสำเร็จ"],["toastImgDone","Toast อ่านรูปสำเร็จ"],["noOpts","ข้อความเมื่อยังไม่มีข้อ"],["notSelected","ข้อความยังไม่เลือก"]]}];function Bs(e,t){var _,S,O;const o={...t,...e},d={};for(const{fields:f}of Pt)for(const[u]of f)u==="colsBasic"?d[u]=(o.colsBasic??[]).join(" | "):u==="colsExtra"?d[u]=(o.colsExtra??[]).join(" | "):u==="pickerTitleBetween"?d[u]=((_=o.pickerTitles)==null?void 0:_.between)??"":u==="pickerTitleMid"?d[u]=((S=o.pickerTitles)==null?void 0:S.mid)??"":u==="pickerTitleFinal"?d[u]=((O=o.pickerTitles)==null?void 0:O.final)??"":d[u]=o[u]??"";return d}function ca(e){const t={};for(const{fields:o}of Pt)for(const[d]of o){const _=String(e[d]??"").trim();d==="colsBasic"?t.colsBasic=_.split("|").map(S=>S.trim()).filter(Boolean):d==="colsExtra"?t.colsExtra=_.split("|").map(S=>S.trim()).filter(Boolean):d==="pickerTitleBetween"?(t.pickerTitles=t.pickerTitles??{},t.pickerTitles.between=_):d==="pickerTitleMid"?(t.pickerTitles=t.pickerTitles??{},t.pickerTitles.mid=_):d==="pickerTitleFinal"?(t.pickerTitles=t.pickerTitles??{},t.pickerTitles.final=_):t[d]=_}return t}async function ua(e,t=!1){tt("course-doc-lang"),st("ตั้งค่าคำอธิบายรายวิชา (ต่อภาษา)"),Fe(`<div class="flex justify-center py-12 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-emerald-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`);const o=["th","jawi","ar","rumi"],d={th:"ภาษาไทย",jawi:"يَاوِي (Jawi)",ar:"العربية",rumi:"Rumi (Melayu)"},_={th:"ltr",jawi:"rtl",ar:"rtl",rumi:"ltr"},[S,O]=await Promise.all([hn().catch(()=>[]),t?Pe(()=>import("./api-C0Nj2Cmh.js").then(C=>C.f0),__vite__mapDeps([2,3,4,5])).then(C=>C.getTeachers()).catch(()=>[]):Promise.resolve([])]),f=Object.fromEntries(S.map(C=>[C.lang_key,C])),u=t?o:o.filter(C=>{const p=f[C];return p&&(e==null?void 0:e.id)&&(p.editor_teacher_ids??[]).includes(e.id)});if(!u.length){Fe(`<div class="max-w-lg mx-auto text-center py-20 text-gray-400">
      <p class="text-4xl mb-4">🔒</p>
      <p class="font-medium">ยังไม่มีสิทธิ์แก้ไขภาษาใด</p>
      <p class="text-xs mt-1">ขอสิทธิ์จากแอดมินเพื่อแก้ไขภาษาที่รับผิดชอบ</p>
    </div>`);return}let N=u[0];const R=C=>{var p,j,G;return((j=(p=f[C])==null?void 0:p.settings)==null?void 0:j.label)||((G=COURSE_DOC_LANGS[C])==null?void 0:G.label)||d[C]||C},V=()=>{var P,L;const C=u.map(q=>`
      <button class="cdl-tab px-4 py-2 rounded-xl text-sm font-semibold transition whitespace-nowrap
        ${q===N?"bg-emerald-600 text-white shadow":"bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}"
        data-lang="${q}" dir="${_[q]}">${R(q)}</button>`).join(""),p=f[N]??{settings:{},editor_teacher_ids:[]},j=COURSE_DOC_LANGS[N]??{},G=Bs(p.settings??{},j),X=_[N],ae=f.th??{},te=Bs(ae.settings??{},COURSE_DOC_LANGS.th??{}),ce=N!=="th",I=Pt.map(({group:q,fields:c})=>`
      <div class="mb-5">
        <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">${q}</p>
        ${ce?`
        <div class="flex items-center gap-3 px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-t-xl">
          <span class="w-44 flex-shrink-0"></span>
          <span class="flex-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">ภาษาไทย (อ้างอิง)</span>
          <span class="flex-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wider" dir="${X}">${R(N)}</span>
        </div>`:""}
        <div class="bg-white rounded-xl ${ce?"rounded-tl-none rounded-tr-none":""} border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-50">
          ${c.map(([a,v])=>`
          <div class="flex items-start gap-3 px-4 py-3">
            <label class="w-44 flex-shrink-0 text-xs text-gray-500 pt-1.5 leading-tight">${v}</label>
            ${ce?`
            <div class="flex-1 text-sm text-gray-400 bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-100 select-none" dir="ltr">
              ${x(String(te[a]??"—"))}
            </div>`:""}
            <input id="cdl-${a}" type="text" dir="${X}"
              class="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
              value="${x(String(G[a]??""))}"
              placeholder="${x(String(j[a]??""))}" />
          </div>`).join("")}
        </div>
      </div>`).join(""),y=p.editor_teacher_ids??[],m=t?`
      <div class="mb-5">
        <p class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">ผู้มีสิทธิ์แก้ไขภาษานี้</p>
        <div class="bg-white rounded-xl border border-gray-200 shadow-md p-4">
          <p class="text-xs text-gray-400 mb-3">เลือกครูที่จะให้แก้ไข <span dir="${X}" class="font-semibold text-emerald-700">${R(N)}</span></p>
          <div class="max-h-48 overflow-y-auto space-y-1" id="cdl-editors">
            ${O.filter(q=>q.id!==(e==null?void 0:e.id)).map(q=>`
              <label class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer text-sm">
                <input type="checkbox" class="cdl-editor-cb" value="${q.id}" ${y.includes(q.id)?"checked":""}/>
                <span class="font-medium text-gray-800">${x(q.full_name)}</span>
                <span class="text-xs text-gray-400">${x(q.teacher_code??"")} · ${x(q.dept??"—")}</span>
              </label>`).join("")}
          </div>
          <button id="cdl-save-editors"
            class="mt-3 px-4 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition">
            💾 บันทึกผู้มีสิทธิ์
          </button>
        </div>
      </div>`:"";Fe(`<div class="animate-fade">
      <div class="flex items-center justify-between mb-5">
        <div>
          <h2 class="text-lg font-bold text-gray-800">⚙️ ตั้งค่าคำอธิบายรายวิชา (ต่อภาษา)</h2>
          <p class="text-xs text-gray-400 mt-0.5">ค่าที่ตั้งจะ override ค่าเริ่มต้นในระบบ</p>
        </div>
        <button id="cdl-save-settings"
          class="btn-primary px-5 py-2.5 text-white text-sm font-medium rounded-xl flex items-center gap-2">
          💾 บันทึก
        </button>
      </div>

      <!-- แท็บภาษา -->
      <div class="flex gap-2 flex-wrap mb-6">${C}</div>

      ${I}
      ${m}
    </div>`),document.querySelectorAll(".cdl-tab").forEach(q=>{q.addEventListener("click",()=>{N=q.dataset.lang,V()})}),(P=document.getElementById("cdl-save-settings"))==null||P.addEventListener("click",async()=>{var v;const q={};for(const{fields:D}of Pt)for(const[W]of D)q[W]=((v=document.getElementById(`cdl-${W}`))==null?void 0:v.value)??"";const c=ca(q),a=document.getElementById("cdl-save-settings");a.disabled=!0,a.textContent="กำลังบันทึก...";try{const D=await An(N,c,e==null?void 0:e.id);f[N]={...f[N],...D},T(`บันทึกการตั้งค่า ${R(N)} สำเร็จ`,"success")}catch(D){T("บันทึกไม่สำเร็จ: "+ke(D),"error")}a.disabled=!1,a.innerHTML="💾 บันทึก"}),(L=document.getElementById("cdl-save-editors"))==null||L.addEventListener("click",async()=>{const q=[...document.querySelectorAll(".cdl-editor-cb:checked")].map(a=>Number(a.value)),c=document.getElementById("cdl-save-editors");c.disabled=!0,c.textContent="กำลังบันทึก...";try{const a=await Bn(N,q);f[N]={...f[N],...a},T(`อัปเดตผู้มีสิทธิ์ ${R(N)} สำเร็จ`,"success")}catch(a){T("บันทึกไม่สำเร็จ: "+ke(a),"error")}c.disabled=!1,c.textContent="💾 บันทึกผู้มีสิทธิ์"})};V()}async function pa(e){tt("announcements-view"),st("ประกาศ","announcement");const{getAllAnnouncementsForTeacher:t,getMyAcks:o,ackAnnouncement:d,getSupervisorComments:_,getSystemConfig:S,getTeacherBusyPeriodsOnDate:O,incrementAnnouncementView:f,incrementAnnouncementLike:u,getAnnouncementCommentsBulk:N,addAnnouncementComment:R,deleteAnnouncementComment:V}=await Pe(async()=>{const{getAllAnnouncementsForTeacher:n,getMyAcks:U,ackAnnouncement:H,getSupervisorComments:i,getSystemConfig:g,getTeacherBusyPeriodsOnDate:M,incrementAnnouncementView:b,incrementAnnouncementLike:$,getAnnouncementCommentsBulk:ie,addAnnouncementComment:oe,deleteAnnouncementComment:re}=await import("./api-C0Nj2Cmh.js").then(ye=>ye.f0);return{getAllAnnouncementsForTeacher:n,getMyAcks:U,ackAnnouncement:H,getSupervisorComments:i,getSystemConfig:g,getTeacherBusyPeriodsOnDate:M,incrementAnnouncementView:b,incrementAnnouncementLike:$,getAnnouncementCommentsBulk:ie,addAnnouncementComment:oe,deleteAnnouncementComment:re}},__vite__mapDeps([2,3,4,5]));let C=null;try{C=await S()}catch{}Fe(`<div class="animate-fade max-w-2xl mx-auto">
    <!-- Tab bar -->
    <div class="flex gap-1 bg-gray-100 rounded-2xl p-1 mb-6">
      <button id="ann-tab-announce" data-tab="announce"
        class="ann-tab flex-1 py-2 rounded-xl text-sm font-semibold transition bg-white shadow-sm text-gray-800">
        📢 ประกาศ
      </button>
      <button id="ann-tab-myann" data-tab="myann"
        class="ann-tab flex-1 py-2 rounded-xl text-sm font-semibold transition text-gray-500 hover:text-gray-700">
        ✏️ ประกาศของฉัน
      </button>
      <button id="ann-tab-comments" data-tab="comments"
        class="ann-tab flex-1 py-2 rounded-xl text-sm font-semibold transition text-gray-500 hover:text-gray-700">
        💬 บันทึก
      </button>
    </div>
    <div id="ann-panel-announce">
      <div class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
    <div id="ann-panel-myann" class="hidden"></div>
    <div id="ann-panel-comments" class="hidden">
      <div class="flex justify-center py-12 text-gray-400">
        <svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg> กำลังโหลด...
      </div>
    </div>
  </div>`);const p=n=>String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),j=n=>new Date(n).toLocaleDateString("th-TH",{dateStyle:"long"}),G=n=>n?new Date(n).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"}):"",X=n=>new Date(new Date(n).getTime()+7*36e5).toISOString().slice(0,10),ae={dept_head:"หัวหน้ากลุ่มสาระ",registrar_samai:"หัวหน้าฝ่ายทะเบียน (สามัญ)",registrar_religion:"หัวหน้าฝ่ายทะเบียน (ศาสนา)",registrar_pvch:"หัวหน้าฝ่ายทะเบียน (ปวช)",academic_samai:"หัวหน้าฝ่ายวิชาการ (สามัญ)",academic_religion:"หัวหน้าฝ่ายวิชาการ (ศาสนา)",academic_pvch:"หัวหน้าฝ่ายวิชาการ (ปวช)"},te=n=>n?n.startsWith("academic")?"bg-blue-100 text-blue-700":n.startsWith("registrar")?"bg-violet-100 text-violet-700":n==="dept_head"?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-600":"bg-gray-100 text-gray-600",ce={general:"ทั่วไป",profile:"โปรไฟล์",schedule:"ตารางสอน",dates:"วันสอน",attendance:"เช็คชื่อ",scores:"คะแนน"},I=[{key:"pinned",label:"📌 ปักหมุด",color:"from-amber-400 to-orange-400",filter:n=>n.priority>0},{key:"academic",label:"🎓 ฝ่ายวิชาการ",color:"from-blue-400 to-indigo-400",filter:n=>n.priority===0&&(n.creator_role??"").startsWith("academic")},{key:"registrar",label:"📋 ฝ่ายทะเบียน",color:"from-violet-400 to-purple-400",filter:n=>n.priority===0&&(n.creator_role??"").startsWith("registrar")},{key:"dept_head",label:"🏫 หัวหน้ากลุ่มสาระ",color:"from-emerald-400 to-teal-400",filter:n=>n.priority===0&&n.creator_role==="dept_head"},{key:"admin",label:"⚙️ ทั่วไป",color:"from-gray-300 to-gray-400",filter:n=>n.priority===0&&!n.creator_role}],y=n=>{if(!n)return"";const U=Math.ceil((new Date(n)-new Date)/864e5);return U<0?`<span class="px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-[11px] font-bold">⛔ หมดเขต ${G(n)}</span>`:U<=3?`<span class="px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full text-[11px] font-bold">⚠️ ภายใน ${G(n)}</span>`:`<span class="px-2 py-0.5 bg-sky-100 text-sky-600 rounded-full text-[11px] font-semibold">📅 ภายใน ${G(n)}</span>`};let m="announce";document.querySelectorAll(".ann-tab").forEach(n=>{n.addEventListener("click",()=>{m=n.dataset.tab,document.querySelectorAll(".ann-tab").forEach(U=>{const H=U.dataset.tab===m;U.className=`ann-tab flex-1 py-2 rounded-xl text-sm font-semibold transition ${H?"bg-white shadow-sm text-gray-800":"text-gray-500 hover:text-gray-700"}`}),document.getElementById("ann-panel-announce").classList.toggle("hidden",m!=="announce"),document.getElementById("ann-panel-myann").classList.toggle("hidden",m!=="myann"),document.getElementById("ann-panel-comments").classList.toggle("hidden",m!=="comments"),m==="myann"&&!L&&a()})});const P={general:{label:"ทั่วไป",icon:"📢",hasDeadline:!1},deadline:{label:"กำหนดส่งงาน/สอบ",icon:"⏰",hasDeadline:!0},learning_doc:{label:"เอกสารประกอบการเรียน",icon:"📄",hasDeadline:!1},exercise_doc:{label:"เอกสารแบบฝึกเพิ่มเติม",icon:"📝",hasDeadline:!1},exam_prep:{label:"เอกสารแนวข้อสอบ",icon:"📋",hasDeadline:!1}};let L=!1,q=[];const c=(n,U)=>{var g;const H=P[n.ann_type]??{label:n.ann_type,icon:"📢"},i=(n.target_class_ids??[]).map(M=>{var b;return((b=U.find($=>$.id===M))==null?void 0:b.class_name)??`#${M}`}).join(", ");return`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 space-y-2" data-myann-id="${n.id}">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap mb-1">
            <span class="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full font-medium">${H.icon} ${H.label}</span>
            ${n.priority>0?'<span class="text-xs px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full font-medium">📌 ปักหมุด</span>':""}
            ${n.is_active?"":'<span class="text-xs px-2 py-0.5 bg-gray-100 text-gray-400 rounded-full">ซ่อน</span>'}
          </div>
          <p class="font-semibold text-gray-800">${p(n.title)}</p>
          ${n.body?`<p class="text-sm text-gray-500 mt-1 line-clamp-2">${p(n.body)}</p>`:""}
          ${n.file_url?`<a href="${p(n.file_url)}" target="_blank" class="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline mt-1">📎 ไฟล์แนบ</a>`:""}
          ${(g=n.attachment_urls)!=null&&g.length?`<div class="flex flex-wrap gap-1.5 mt-1">${n.attachment_urls.map(M=>`<a href="${p(M.url)}" target="_blank" rel="noopener" class="text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100">📎 ${p(M.name)}</a>`).join("")}</div>`:""}
          <p class="text-xs text-gray-400 mt-2">ห้อง: ${p(i)||"—"}</p>
        </div>
        <div class="flex gap-1 flex-shrink-0">
          <button onclick="window._editMyAnn(${n.id})" class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-indigo-600 transition" title="แก้ไข">✏️</button>
          <button onclick="window._togglePinMyAnn(${n.id},${n.priority})" class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-amber-500 transition" title="${n.priority>0?"เลิกปักหมุด":"ปักหมุด"}">📌</button>
          <button onclick="window._deleteMyAnn(${n.id})" class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-red-500 transition" title="ลบ">🗑️</button>
        </div>
      </div>
    </div>`},a=async()=>{L=!0;const n=document.getElementById("ann-panel-myann");if(n){n.innerHTML='<div class="flex justify-center py-8 text-gray-400"><svg class="animate-spin h-5 w-5 mr-2 text-indigo-400" viewBox="0 0 24 24" fill="none"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg> กำลังโหลด...</div>';try{const{getTeacherOwnAnnouncements:U,getMyClasses:H,getTeacherPackageAccess:i}=await Pe(async()=>{const{getTeacherOwnAnnouncements:$,getMyClasses:ie,getTeacherPackageAccess:oe}=await import("./api-C0Nj2Cmh.js").then(re=>re.f0);return{getTeacherOwnAnnouncements:$,getMyClasses:ie,getTeacherPackageAccess:oe}},__vite__mapDeps([2,3,4,5])),[g,M,b]=await Promise.all([U(e.id),H(e.id).catch(()=>[]),i(e.id).catch(()=>({hasSemester:!1}))]);q=M,D(g,b.hasSemester)}catch(U){n.innerHTML=`<p class="text-sm text-red-500 text-center py-8">โหลดไม่สำเร็จ: ${U.message}</p>`}}},v=3,D=(n,U=!1)=>{var M;const H=document.getElementById("ann-panel-myann");if(!H)return;const i=U||n.length<v,g=U?'<span class="text-xs text-emerald-600 font-medium">✨ ไม่จำกัด</span>':`<span class="text-xs text-gray-400">${n.length}/${v} (ฟรี)</span>`;H.innerHTML=`
    <div class="space-y-3">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-2">
          <h3 class="font-semibold text-gray-700">ประกาศของฉัน (${n.length})</h3>
          ${g}
        </div>
        <button id="btn-create-myann"
          class="px-4 py-2 text-sm rounded-xl font-semibold transition ${i?"bg-indigo-600 text-white hover:bg-indigo-700":"bg-gray-100 text-gray-400 cursor-not-allowed"}">
          + สร้างประกาศ
        </button>
      </div>
      ${!U&&n.length>=v?`
      <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
        <span class="text-2xl flex-shrink-0">⭐</span>
        <div>
          <p class="text-sm font-semibold text-amber-800">ใช้ครบ ${v} ประกาศแล้ว</p>
          <p class="text-xs text-amber-600 mt-1">อัพเกรดเป็นแพ็กเกจโดเนทเพื่อสร้างประกาศได้ไม่จำกัด</p>
        </div>
      </div>`:""}
      ${n.length?n.map(b=>c(b,q)).join(""):`
      <div class="text-center py-12 text-gray-400">
        <p class="text-3xl mb-2">📢</p>
        <p class="text-sm">ยังไม่มีประกาศ กดปุ่ม "สร้างประกาศ" เพื่อเริ่มต้น</p>
      </div>`}
    </div>`,(M=document.getElementById("btn-create-myann"))==null||M.addEventListener("click",()=>{if(!i){T(`ใช้ครบ ${v} ประกาศแล้ว — อัพเกรดเพื่อใช้งานไม่จำกัด`,"warning");return}l()})},W=(n,U=[])=>q.map(H=>{var i;return`<label class="flex items-center gap-2 text-xs cursor-pointer hover:text-indigo-700 py-0.5">
        <input type="checkbox" name="myann-cls-${n}" value="${H.id}"
          ${U.includes(H.id)?"checked":""} class="rounded text-indigo-600 flex-shrink-0" />
        <span class="truncate">${p(H.class_name)}</span>
        <span class="text-gray-300 truncate">${p(((i=H.master_subjects)==null?void 0:i.subject_name)??"")}</span>
      </label>`}).join(""),Y=(n,U=[],H="",i=[])=>`
    <div class="myann-entry border border-gray-200 rounded-xl p-3 space-y-2" data-entry="${n}" data-kept='${p(JSON.stringify(i)).replace(/'/g,"&#39;")}'>
      <div class="flex items-center justify-between">
        <span class="text-xs font-semibold text-indigo-600">ชุดที่ ${n+1}</span>
        ${n>0?`<button type="button" class="myann-remove-entry text-red-400 hover:text-red-600 text-sm px-2" data-entry="${n}">✕ ลบ</button>`:""}
      </div>
      <div>
        <p class="text-xs font-semibold text-gray-600 mb-1">ห้องเรียน <span class="text-red-400">*</span></p>
        <div class="border border-gray-100 rounded-lg p-2 max-h-28 overflow-y-auto space-y-0.5">
          ${W(n,U)||'<p class="text-xs text-gray-400">ยังไม่มีห้องเรียน</p>'}
        </div>
      </div>
      <div>
        <p class="text-xs font-semibold text-gray-600 mb-1">แนบไฟล์ (เลือกได้หลายไฟล์ ไม่บังคับ)</p>
        <div class="myann-kept-files flex flex-wrap gap-1.5 mb-1.5" data-entry="${n}"></div>
        <input name="myann-files-${n}" type="file" multiple
          class="w-full text-xs" />
      </div>
      <div>
        <p class="text-xs font-semibold text-gray-600 mb-1">หรือลิงก์ไฟล์ (เช่น Google Drive)</p>
        <input name="myann-file-${n}" type="url" value="${p(H)}"
          placeholder="https://drive.google.com/..."
          class="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-200" />
      </div>
    </div>`,s=n=>{n.querySelectorAll(".myann-entry").forEach(U=>{const H=U.dataset.entry,i=JSON.parse(U.dataset.kept||"[]"),g=n.querySelector(`.myann-kept-files[data-entry="${H}"]`);g&&(g.innerHTML=i.map((M,b)=>`
        <span class="inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600">
          📎 ${p(M.name)}
          <button type="button" class="myann-remove-file text-indigo-400 hover:text-red-500 font-bold" data-entry="${H}" data-i="${b}">✕</button>
        </span>`).join(""),g.querySelectorAll(".myann-remove-file").forEach(M=>M.addEventListener("click",()=>{const b=JSON.parse(U.dataset.kept||"[]");b.splice(parseInt(M.dataset.i,10),1),U.dataset.kept=JSON.stringify(b),s(n)})))})},l=(n=null)=>{var g;let U=1;const H=document.createElement("div");H.className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 p-4",H.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[92vh] flex flex-col">
      <div class="flex items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100 flex-shrink-0">
        <h3 class="font-bold text-gray-800">${n?"✏️ แก้ไขประกาศ":"📢 สร้างประกาศใหม่"}</h3>
        <button id="myann-close" class="text-gray-400 hover:text-gray-600 text-xl">✕</button>
      </div>
      <div class="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        <!-- ข้อมูลร่วมทุกชุด -->
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">ประเภทประกาศ</label>
          <select id="myann-type" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200">
            ${Object.entries(P).map(([M,b])=>`<option value="${M}" ${(n==null?void 0:n.ann_type)===M?"selected":""}>${b.icon} ${b.label}</option>`).join("")}
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">หัวข้อ <span class="text-red-400">*</span></label>
          <input id="myann-title" type="text" value="${p((n==null?void 0:n.title)??"")}"
            placeholder="ระบุหัวข้อประกาศ" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-gray-600 mb-1">รายละเอียด</label>
          <textarea id="myann-body" rows="2"
            placeholder="รายละเอียดเพิ่มเติม (ถ้ามี)"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 resize-none">${p((n==null?void 0:n.body)??"")}</textarea>
        </div>
        <div id="myann-deadline-wrap" class="${((n==null?void 0:n.ann_type)??"general")==="deadline"?"":"hidden"}">
          <label class="block text-xs font-semibold text-gray-600 mb-1">⏰ วันและเวลากำหนดส่ง/สอบ <span class="text-red-400">*</span></label>
          <input id="myann-deadline" type="datetime-local"
            value="${n!=null&&n.deadline_at?new Date(n.deadline_at).toISOString().slice(0,16):""}"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        </div>
        <div class="flex items-center gap-3">
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input id="myann-pin" type="checkbox" ${(n==null?void 0:n.priority)>0?"checked":""} class="rounded text-amber-500" />
            <span>📌 ปักหมุด</span>
          </label>
          <label class="flex items-center gap-2 text-sm cursor-pointer">
            <input id="myann-active" type="checkbox" ${!n||n!=null&&n.is_active?"checked":""} class="rounded text-emerald-500" />
            <span>เผยแพร่ทันที</span>
          </label>
        </div>
        <!-- ชุดห้อง+ไฟล์ -->
        <div class="border-t border-gray-100 pt-3">
          <div class="flex items-center justify-between mb-2">
            <p class="text-xs font-semibold text-gray-700">📋 ห้องเรียน + ลิงก์ (แต่ละชุดสร้างประกาศแยก)</p>
            ${n?"":`<button type="button" id="myann-add-entry"
              class="flex items-center gap-1 text-xs px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg font-semibold hover:bg-indigo-100 transition">
              ＋ เพิ่มชุด
            </button>`}
          </div>
          <div id="myann-entries" class="space-y-3">
            ${Y(0,(n==null?void 0:n.target_class_ids)??[],(n==null?void 0:n.file_url)??"",(n==null?void 0:n.attachment_urls)??[])}
          </div>
        </div>
      </div>
      <div class="px-6 py-4 border-t border-gray-100 flex gap-3 flex-shrink-0">
        <button id="myann-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        <button id="myann-save" class="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">
          ${n?"บันทึก":"สร้างประกาศ"}
        </button>
      </div>
    </div>`,document.body.appendChild(H),s(H),H.querySelector("#myann-close").addEventListener("click",()=>H.remove()),H.querySelector("#myann-cancel").addEventListener("click",()=>H.remove()),H.querySelector("#myann-type").addEventListener("change",M=>{H.querySelector("#myann-deadline-wrap").classList.toggle("hidden",M.target.value!=="deadline")}),(g=H.querySelector("#myann-add-entry"))==null||g.addEventListener("click",()=>{const M=H.querySelector("#myann-entries"),b=document.createElement("div");b.innerHTML=Y(U),M.appendChild(b.firstElementChild),U++,i(),s(H)});const i=()=>{H.querySelectorAll(".myann-remove-entry").forEach(M=>{M.onclick=()=>{var $;const b=Number(M.dataset.entry);($=H.querySelector(`.myann-entry[data-entry="${b}"]`))==null||$.remove()}})};i(),H.querySelector("#myann-save").addEventListener("click",async()=>{const M=H.querySelector("#myann-title").value.trim(),b=H.querySelector("#myann-body").value.trim(),$=H.querySelector("#myann-type").value,ie=H.querySelector("#myann-pin").checked,oe=H.querySelector("#myann-active").checked,re=$==="deadline"&&H.querySelector("#myann-deadline").value||null;if(!M){T("กรุณาระบุหัวข้อ","warning");return}if($==="deadline"&&!re){T("กรุณาระบุวันและเวลา","warning");return}const ye=[...H.querySelectorAll(".myann-entry")].map(k=>{var A,z;const ee=Number(k.dataset.entry),de=[...k.querySelectorAll(`input[name="myann-cls-${ee}"]:checked`)].map(le=>Number(le.value)),K=((A=k.querySelector(`input[name="myann-file-${ee}"]`))==null?void 0:A.value.trim())??"",w=JSON.parse(k.dataset.kept||"[]"),ne=[...((z=k.querySelector(`input[name="myann-files-${ee}"]`))==null?void 0:z.files)??[]];return{classIds:de,fileUrl:K,keptFiles:w,newFiles:ne}}).filter(k=>k.classIds.length>0);if(!ye.length){T("กรุณาเลือกอย่างน้อย 1 ห้องในแต่ละชุด","warning");return}const F=H.querySelector("#myann-save");F.disabled=!0,F.textContent="กำลังบันทึก...";try{const{createAnnouncement:k,updateAnnouncement:ee}=await Pe(async()=>{const{createAnnouncement:w,updateAnnouncement:ne}=await import("./api-C0Nj2Cmh.js").then(A=>A.f0);return{createAnnouncement:w,updateAnnouncement:ne}},__vite__mapDeps([2,3,4,5])),{uploadAssignmentFile:de}=await Pe(async()=>{const{uploadAssignmentFile:w}=await import("./storage-CuUjCgvI.js");return{uploadAssignmentFile:w}},__vite__mapDeps([25,3]));if(n){const{classIds:w,fileUrl:ne,keptFiles:A,newFiles:z}=ye[0],le=[];for(const qe of z)le.push(await de(qe,`class-${w[0]}/announcements`));const xe=[...A,...le];await ee(n.id,{title:M,body:b,isActive:oe,priority:ie?1:0,annType:$,targetClassIds:w,fileUrl:ne,attachmentUrls:xe.length?xe:null,deadlineAt:re})}else await Promise.all(ye.map(async({classIds:w,fileUrl:ne,newFiles:A})=>{const z=[];for(const le of A)z.push(await de(le,`class-${w[0]}/announcements`));return k({title:M,body:b,isActive:oe,priority:ie?1:0,teacherId:e.id,annType:$,targetClassIds:w,fileUrl:ne,attachmentUrls:z.length?z:null,deadlineAt:re})}));H.remove();const K=n?1:ye.length;T(`บันทึก ${K} ประกาศสำเร็จ ✅`,"success"),L=!1,a()}catch(k){T("บันทึกไม่สำเร็จ: "+ke(k),"error"),F.disabled=!1,F.textContent=n?"บันทึก":"สร้างประกาศ"}})};window._editMyAnn=async n=>{const{getTeacherOwnAnnouncements:U}=await Pe(async()=>{const{getTeacherOwnAnnouncements:g}=await import("./api-C0Nj2Cmh.js").then(M=>M.f0);return{getTeacherOwnAnnouncements:g}},__vite__mapDeps([2,3,4,5])),i=(await U(e.id).catch(()=>[])).find(g=>g.id===n);i&&l(i)},window._togglePinMyAnn=async(n,U)=>{const{updateAnnouncement:H}=await Pe(async()=>{const{updateAnnouncement:i}=await import("./api-C0Nj2Cmh.js").then(g=>g.f0);return{updateAnnouncement:i}},__vite__mapDeps([2,3,4,5]));await H(n,{priority:U>0?0:1}).catch(()=>{}),L=!1,a()},window._deleteMyAnn=async n=>{if(!confirm("ลบประกาศนี้?"))return;const{deleteAnnouncement:U}=await Pe(async()=>{const{deleteAnnouncement:H}=await import("./api-C0Nj2Cmh.js").then(i=>i.f0);return{deleteAnnouncement:H}},__vite__mapDeps([2,3,4,5]));await U(n).catch(()=>{}),T("ลบประกาศแล้ว","success"),L=!1,a()};const r=n=>n?new Date(n+"T00:00:00").toLocaleDateString("th-TH",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):"",h={yes:{label:"✅ สนใจเข้าร่วมแน่นอน",bg:"bg-emerald-600",ring:"ring-emerald-300"},maybe:{label:"🤔 ไม่แน่ใจ",bg:"bg-amber-500",ring:"ring-amber-300"},no:{label:"❌ ไม่สนใจ",bg:"bg-gray-400",ring:"ring-gray-300"}},E=(n,U,H=null,i=!1,g=0)=>{var re,ye,F;const M=n.requires_ack,b=!!U,$=n.ann_type==="training",ie=U?new Date(U).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"}):"",oe=!n.is_active;return`
    <div class="bg-white rounded-2xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow
      ${M&&!b&&!oe?"border-rose-200":oe?"border-dashed border-gray-200":"border-gray-100"}
      ${oe?"opacity-60":""}" data-ann-id="${n.id}">
      <div class="h-1 bg-gradient-to-r ${n.priority>0?"from-amber-400 to-orange-400":oe?"from-gray-200 to-gray-300":((re=I.find(k=>k.filter(n)))==null?void 0:re.color)??"from-gray-300 to-gray-400"}"></div>
      <div class="p-5">
        <div class="flex items-start gap-4">
          <div class="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0
            ${M&&!b&&!oe?"bg-rose-50":oe?"bg-gray-50":"bg-indigo-50"}">
            ${n.priority>0?"📌":M?b?"✅":"🔔":oe?"📄":"📢"}
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 flex-wrap mb-1">
              <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${te(n.creator_role)}">
                ${p(ae[n.creator_role]??"แอดมิน")}
              </span>
              ${(ye=n.teachers)!=null&&ye.full_name?`<span class="text-[11px] text-gray-500 font-medium">${p(n.teachers.full_name)}</span>`:""}
              ${oe?'<span class="px-2 py-0.5 bg-gray-100 text-gray-400 rounded-full text-[11px]">ยกเลิกแล้ว</span>':""}
              ${n.priority>0?'<span class="px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-[11px] font-bold">⭐ ปักหมุด</span>':""}
              ${M?'<span class="px-2 py-0.5 bg-rose-100 text-rose-600 rounded-full text-[11px] font-bold">🔔 ต้องรับทราบ</span>':""}
              ${y(n.due_date)}
            </div>
            <h3 class="text-base font-bold text-gray-800 mb-1.5">${p(n.title)}</h3>
            ${n.body?`<p class="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap mb-2">${p(n.body)}</p>`:""}
            ${n.file_url?`<img src="${p(n.file_url)}" class="w-full rounded-xl border border-gray-100 mb-2 cursor-pointer" onclick="window.open('${p(n.file_url)}','_blank')" />`:""}
            ${$&&n.event_date?`
              <div class="mt-3 mb-2 bg-violet-50 border border-violet-100 rounded-xl p-3 space-y-1.5">
                <p class="text-xs font-semibold text-violet-700">🎓 ข้อมูลการอบรม</p>
                <p class="text-sm text-gray-700">📅 ${r(n.event_date)}</p>
                ${(F=n.event_periods)!=null&&F.length?`<p class="text-sm text-gray-700">🕐 คาบที่ ${n.event_periods.sort((k,ee)=>k-ee).join(", ")}</p>`:""}
                ${n.event_location?`<p class="text-sm text-gray-700">📍 ${p(n.event_location)}</p>`:""}
              </div>`:""}
            <span class="text-[11px] text-gray-400">${j(n.created_at)}</span>
            ${$&&!oe?`
              <div class="mt-3">
                <p class="text-xs font-semibold text-gray-500 mb-2">คุณจะเข้าร่วมไหม?</p>
                <div class="flex flex-wrap gap-2">
                  ${Object.entries(h).map(([k,ee])=>`
                    <button class="ann-rsvp-btn px-3 py-2 rounded-xl text-sm font-semibold transition border-2
                      ${H===k?`${ee.bg} text-white ring-2 ${ee.ring} border-transparent`:"bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300"}"
                      data-ann-id="${n.id}" data-rsvp="${k}">${ee.label}</button>
                  `).join("")}
                </div>
              </div>`:""}
            ${M&&!oe?`
              <div class="mt-3">
                ${b?`<span class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-semibold border border-emerald-200">
                      ✅ รับทราบแล้ว · ${ie}
                    </span>`:`<button class="ann-ack-btn px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-sm font-bold transition shadow-sm"
                      data-id="${n.id}">🔔 กดรับทราบ</button>`}
              </div>`:""}
            <div class="mt-3 pt-3 border-t border-gray-50 flex items-center gap-2">
              <button class="ann-like-btn flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${i?"bg-rose-50 text-rose-600":"bg-gray-50 text-gray-500 hover:bg-rose-50 hover:text-rose-500"}" data-id="${n.id}">
                <span class="ann-like-icon">${i?"❤️":"🤍"}</span><span class="ann-like-count">${n.like_count??0}</span>
              </button>
              <button class="ann-comment-toggle-btn flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 transition" data-id="${n.id}">
                💬<span class="ann-comment-count">${g}</span>
              </button>
              <span class="text-[11px] text-gray-400 ml-auto">👁️ เข้าดูแล้ว ${n.view_count??0} คน</span>
            </div>
            <div class="ann-comment-section hidden mt-3 pt-3 border-t border-gray-50" data-id="${n.id}">
              <div class="ann-comment-list space-y-2 mb-2 text-sm text-gray-400">กำลังโหลด...</div>
              <div class="flex gap-2">
                <input type="text" class="ann-comment-input flex-1 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-300" placeholder="แสดงความคิดเห็น..." data-id="${n.id}" maxlength="500" />
                <button class="ann-comment-send-btn px-3 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition flex-shrink-0" data-id="${n.id}">ส่ง</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`},Z=async()=>{const n=document.getElementById("ann-panel-announce");if(!n)return;let U,H,i;try{const{getMyRsvpsForTeacher:w}=await Pe(async()=>{const{getMyRsvpsForTeacher:ne}=await import("./api-C0Nj2Cmh.js").then(A=>A.f0);return{getMyRsvpsForTeacher:ne}},__vite__mapDeps([2,3,4,5]));[U,H,i]=await Promise.all([t(),e!=null&&e.id?o(e.id).catch(()=>[]):Promise.resolve([]),e!=null&&e.id?w(e.id).catch(()=>[]):Promise.resolve([])])}catch{n.innerHTML='<p class="text-red-400 text-sm p-4">โหลดไม่สำเร็จ</p>';return}if(e!=null&&e.id&&C){const w=parseInt(C.academicYear??2568),ne=parseInt(C.semester??1),A=U.filter(z=>{var le;return z.ann_type==="training"&&z.event_date&&((le=z.event_periods)==null?void 0:le.length)});if(A.length){const z=await Promise.all(A.map(xe=>O(e.id,xe.event_date,w,ne).catch(()=>[]))),le=Object.fromEntries(A.map((xe,qe)=>[xe.id,z[qe]]));U=U.filter(xe=>{var Le;if(xe.ann_type!=="training"||!((Le=xe.event_periods)!=null&&Le.length))return!0;const qe=le[xe.id]??[];return(xe.schedule_filter??"all")==="any"?xe.event_periods.some(Te=>!qe.includes(Te)):!xe.event_periods.some(Te=>qe.includes(Te))})}}const g=Object.fromEntries(H.map(w=>[w.announcement_id,w.acked_at])),M=Object.fromEntries((i??[]).map(w=>[w.announcement_id,w.response])),b={};try{(await N(U.map(ne=>ne.id))).forEach(ne=>{var A;(b[A=ne.announcement_id]??(b[A]=[])).push(ne)})}catch{}const $=`pp5_ann_liked_${(e==null?void 0:e.id)??"anon"}`,ie=`pp5_ann_viewed_${(e==null?void 0:e.id)??"anon"}`;let oe,re;try{oe=new Set(JSON.parse(localStorage.getItem($)||"[]"))}catch{oe=new Set}try{re=new Set(JSON.parse(localStorage.getItem(ie)||"[]"))}catch{re=new Set}const ye=U.map(w=>w.id).filter(w=>!re.has(w));if(ye.length&&(e!=null&&e.id)){ye.forEach(w=>{re.add(w),f(w)});try{localStorage.setItem(ie,JSON.stringify([...re]))}catch{}ye.forEach(w=>{const ne=U.find(A=>A.id===w);ne&&(ne.view_count=(ne.view_count??0)+1)})}const F=U.filter(w=>w.is_active),k=U.filter(w=>!w.is_active);if(!U.length){n.innerHTML=`<div class="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center text-gray-400">
        <div class="text-5xl mb-4">📭</div>
        <p class="font-semibold text-gray-500">ยังไม่มีประกาศในขณะนี้</p>
      </div>`;return}const ee=I.map(w=>({...w,items:F.filter(w.filter)})).filter(w=>w.items.length);let de="";ee.length?de+=ee.map(w=>`
        <div class="mb-5">
          <div class="flex items-center gap-2 mb-3">
            <span class="text-sm font-bold text-gray-700">${w.label}</span>
            <span class="px-2 py-0.5 bg-gray-100 text-gray-500 text-[11px] rounded-full font-semibold">${w.items.length}</span>
            <div class="flex-1 h-px bg-gray-100 ml-1"></div>
          </div>
          <div class="space-y-3">${w.items.map(ne=>E(ne,g[ne.id],M[ne.id]??null,oe.has(ne.id),(b[ne.id]||[]).length)).join("")}</div>
        </div>`).join(""):de+=`<div class="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center text-gray-400 mb-5">
        <div class="text-4xl mb-3">📭</div><p class="font-semibold text-gray-500">ยังไม่มีประกาศที่แสดงอยู่ในขณะนี้</p>
      </div>`,k.length&&(de+=`<details class="mt-2">
        <summary class="cursor-pointer text-xs text-gray-400 font-semibold py-2 px-1 hover:text-gray-600 transition select-none list-none flex items-center gap-1">
          <span>▸</span> ประวัติประกาศที่ผ่านมา (${k.length} รายการ)
        </summary>
        <div class="space-y-3 mt-3">${k.map(w=>E(w,g[w.id],null,oe.has(w.id),(b[w.id]||[]).length)).join("")}</div>
      </details>`),n.innerHTML=de,n.querySelectorAll(".ann-ack-btn").forEach(w=>{w.addEventListener("click",async()=>{if(e!=null&&e.id){w.disabled=!0,w.textContent="กำลังบันทึก...";try{await d(Number(w.dataset.id),e.id),await Z()}catch{T("บันทึกไม่สำเร็จ","error"),w.disabled=!1,w.textContent="🔔 กดรับทราบ"}}})}),n.querySelectorAll(".ann-rsvp-btn").forEach(w=>{w.addEventListener("click",async()=>{if(!(e!=null&&e.id))return;const{upsertAnnouncementRsvp:ne}=await Pe(async()=>{const{upsertAnnouncementRsvp:le}=await import("./api-C0Nj2Cmh.js").then(xe=>xe.f0);return{upsertAnnouncementRsvp:le}},__vite__mapDeps([2,3,4,5])),A=Number(w.dataset.annId),z=w.dataset.rsvp;w.classList.contains("bg-emerald-600")||w.classList.contains("bg-amber-500")||w.classList.contains("bg-gray-400");try{await ne(A,e.id,z);const{showToast:le}=await Pe(async()=>{const{showToast:qe}=await import("./ui-CUsAEER3.js").then(Le=>Le.u);return{showToast:qe}},[]);le({yes:"บันทึก: สนใจเข้าร่วม ✅",maybe:"บันทึก: ไม่แน่ใจ 🤔",no:"บันทึก: ไม่สนใจ ❌"}[z]??"บันทึกแล้ว","success"),await Z()}catch{T("บันทึกไม่สำเร็จ","error")}})}),n.querySelectorAll(".ann-like-btn").forEach(w=>{w.addEventListener("click",()=>{if(!(e!=null&&e.id))return;const ne=Number(w.dataset.id),A=oe.has(ne),z=A?-1:1;u(ne,z),A?oe.delete(ne):oe.add(ne);try{localStorage.setItem($,JSON.stringify([...oe]))}catch{}const le=w.querySelector(".ann-like-count"),xe=w.querySelector(".ann-like-icon");le.textContent=Math.max(0,(parseInt(le.textContent,10)||0)+z),xe.textContent=A?"🤍":"❤️",w.className=`ann-like-btn flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${A?"bg-gray-50 text-gray-500 hover:bg-rose-50 hover:text-rose-500":"bg-rose-50 text-rose-600"}`})});const K=(w,ne)=>{const A=b[ne]??[];w.innerHTML=A.length?A.map(z=>{var le,xe;return`
          <div class="flex items-start gap-2">
            <div class="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold flex-shrink-0">${p((((le=z.teachers)==null?void 0:le.full_name)??"?").charAt(0))}</div>
            <div class="flex-1 min-w-0 bg-gray-50 rounded-xl px-3 py-1.5">
              <p class="text-[11px] font-semibold text-gray-700">${p(((xe=z.teachers)==null?void 0:xe.full_name)??"ครู")}</p>
              <p class="text-xs text-gray-600 whitespace-pre-wrap break-words">${p(z.comment_text)}</p>
            </div>
          </div>`}).join(""):'<p class="text-xs text-gray-400">ยังไม่มีความคิดเห็น เป็นคนแรกได้เลย!</p>'};n.querySelectorAll(".ann-comment-toggle-btn").forEach(w=>{w.addEventListener("click",()=>{const ne=Number(w.dataset.id),A=n.querySelector(`.ann-comment-section[data-id="${ne}"]`);if(!A)return;const z=A.classList.contains("hidden");A.classList.toggle("hidden"),z&&K(A.querySelector(".ann-comment-list"),ne)})}),n.querySelectorAll(".ann-comment-send-btn").forEach(w=>{const ne=async()=>{if(!(e!=null&&e.id))return;const z=Number(w.dataset.id),le=n.querySelector(`.ann-comment-input[data-id="${z}"]`),xe=le.value.trim();if(xe){w.disabled=!0;try{const qe=await R(z,e.id,xe);(b[z]??(b[z]=[])).push(qe),le.value="";const Le=n.querySelector(`.ann-comment-section[data-id="${z}"]`);K(Le.querySelector(".ann-comment-list"),z);const Te=n.querySelector(`.ann-comment-toggle-btn[data-id="${z}"] .ann-comment-count`);Te&&(Te.textContent=b[z].length)}catch(qe){T("ส่งความคิดเห็นไม่สำเร็จ: "+ke(qe),"error")}w.disabled=!1}};w.addEventListener("click",ne);const A=n.querySelector(`.ann-comment-input[data-id="${w.dataset.id}"]`);A==null||A.addEventListener("keydown",z=>{z.key==="Enter"&&ne()})})},Q=async()=>{const n=document.getElementById("ann-panel-comments");if(!n)return;if(!(e!=null&&e.id)){n.innerHTML='<p class="text-gray-400 text-sm p-4">ไม่พบข้อมูลครู</p>';return}let U;try{U=await _(e.id)}catch{n.innerHTML='<p class="text-red-400 text-sm p-4">โหลดไม่สำเร็จ</p>';return}if(!U.length){n.innerHTML=`<div class="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center text-gray-400">
        <div class="text-5xl mb-4">💬</div>
        <p class="font-semibold text-gray-500">ยังไม่มีความคิดเห็น / บันทึก</p>
      </div>`;return}const H=[],i=new Map;for(const b of U){const $=b.round_id?`round__${b.round_id}__${b.supervisor_id}`:`noround__${b.supervisor_id}__${X(b.created_at)}`;if(!i.has($)){const ie={key:$,supervisor:b.teachers,date:b.created_at,roundEvent:b.work_calendar_events??null,items:[]};i.set($,ie),H.push(ie)}i.get($).items.push(b)}const g=b=>b?b.startsWith("academic")?"bg-blue-100 text-blue-700":b.startsWith("registrar")?"bg-violet-100 text-violet-700":b==="dept_head"?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-600":"bg-gray-100 text-gray-600",M=b=>b?b.startsWith("academic")?"from-blue-400 to-indigo-400":b.startsWith("registrar")?"from-violet-400 to-purple-400":b==="dept_head"?"from-emerald-400 to-teal-400":"from-gray-300 to-gray-400":"from-gray-300 to-gray-400";n.innerHTML='<div class="space-y-4">'+H.map(b=>{var F,k;const $=(F=b.supervisor)==null?void 0:F.position,ie=((k=b.supervisor)==null?void 0:k.full_name)??"หัวหน้า",oe=ae[$]??"ผู้บังคับบัญชา",re=b.roundEvent,ye=re?`<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-700">
             ${re.event_type==="inspection"&&re.round_number?`ตรวจครั้งที่ ${re.round_number}`:re.label}
           </span>`:"";return`
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden hover:shadow-md transition-shadow">
        <div class="h-1 bg-gradient-to-r ${M($)}"></div>
        <div class="p-5">
          <div class="flex items-center gap-2 flex-wrap mb-3">
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${g($)}">${p(oe)}</span>
            <span class="text-sm font-semibold text-gray-700">${p(ie)}</span>
            ${ye}
            <span class="text-[11px] text-gray-400 ml-auto">${j(b.date)}</span>
          </div>
          ${re!=null&&re.label&&re.event_type!=="inspection"?`<p class="text-xs text-indigo-600 mb-2 -mt-1">📅 ${p(re.label)}</p>`:""}
          <div class="space-y-2">
            ${b.items.map(ee=>`
              <div class="flex items-start gap-2.5">
                <span class="flex-shrink-0 px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md text-[11px] font-semibold mt-0.5">${p(ce[ee.metric]??ee.metric)}</span>
                <p class="text-sm text-gray-700 leading-relaxed">${p(ee.comment)}</p>
              </div>`).join("")}
          </div>
        </div>
      </div>`}).join("")+"</div>"};await Promise.all([Z(),Q()])}function ts(e){return new Promise(t=>{var _;(_=document.getElementById("qr-receipt-prompt-modal"))==null||_.remove();const o=document.createElement("div");o.id="qr-receipt-prompt-modal",o.className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40",o.innerHTML=`
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden text-center">
        <div class="px-6 pt-7 pb-5">
          <div class="mx-auto mb-3 w-14 h-14 rounded-full bg-amber-50 border-2 border-amber-100 flex items-center justify-center text-2xl">🧾</div>
          <h3 class="text-base font-bold text-gray-900 mb-1.5">พิมพ์ QR Code เรียบร้อยแล้ว</h3>
          <p class="text-sm text-gray-500 leading-relaxed">ต้องการพิมพ์ใบเสร็จรับ QR Code ต่อเลยหรือไม่? (${e} ใบ)</p>
        </div>
        <div class="px-6 pb-6 grid grid-cols-2 gap-3">
          <button id="qr-receipt-prompt-no" class="py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 active:scale-[0.97] transition-all">ไม่ต้อง</button>
          <button id="qr-receipt-prompt-yes" class="py-3 rounded-2xl text-sm font-bold text-white shadow-lg bg-indigo-600 hover:bg-indigo-700 active:scale-[0.97] transition-all">🧾 พิมพ์ใบเสร็จ</button>
        </div>
      </div>
    `,document.body.appendChild(o);const d=S=>{o.remove(),t(S)};o.querySelector("#qr-receipt-prompt-yes").addEventListener("click",()=>d(!0)),o.querySelector("#qr-receipt-prompt-no").addEventListener("click",()=>d(!1))})}function Ns(e,t,o,d=null){var S,O,f,u;const _=d!=null&&d.url?`<span style="display:inline-flex;flex-direction:column;align-items:center;gap:1px">
         <img src="${x(d.url)}" style="height:22px;object-fit:contain" />
         <span style="font-size:8px;color:#374151">${x(d.name||"ผู้ออกให้")}${d.title?" · "+x(d.title):""}</span>
       </span>`:"<span>ผู้ออกให้: .................. (ลงชื่อ)</span>";return`
    <div class="receipt-half">
      <div style="text-align: center; font-weight: bold; font-size: 11px; color: #4338ca; margin-bottom: 6px;">${o}</div>
      <table style="width: 100%; font-size: 10px; border-collapse: collapse;">
        <tr><td style="padding: 1.5px 0; color: #6b7280;">เลขที่ใบเสร็จ:</td><td style="text-align: right; font-weight: bold;">QR-${String(e.receipt_no).padStart(6,"0")}</td></tr>
        <tr><td style="padding: 1.5px 0; color: #6b7280;">วันที่:</td><td style="text-align: right;">${new Date(e.created_at).toLocaleDateString("th-TH",{dateStyle:"long"})}</td></tr>
        <tr><td style="padding: 1.5px 0; color: #6b7280;">ชื่อ-สกุล:</td><td style="text-align: right;">${x(((S=e.students)==null?void 0:S.full_name)||"-")}</td></tr>
        <tr><td style="padding: 1.5px 0; color: #6b7280;">รหัสนักเรียน:</td><td style="text-align: right;">${x(((O=e.students)==null?void 0:O.student_code)||"-")}</td></tr>
        <tr><td style="padding: 1.5px 0; color: #6b7280;">ห้อง:</td><td style="text-align: right;">${x(((f=e.students)==null?void 0:f.main_room)||"-")}</td></tr>
        <tr><td style="padding: 1.5px 0; color: #6b7280;">เหตุผล:</td><td style="text-align: right; font-weight: bold;">${x(e.reason)}</td></tr>
        <tr><td style="padding: 1.5px 0; color: #6b7280;">ค่าธรรมเนียม:</td><td style="text-align: right; font-weight: bold;">${x(t)} บาท</td></tr>
        <tr><td style="padding: 1.5px 0; color: #6b7280;">ออกให้โดย:</td><td style="text-align: right;">${x(((u=e.teachers)==null?void 0:u.full_name)||"แอดมิน")}</td></tr>
      </table>
      <div style="margin-top: 6px; padding-top: 6px; border-top: 1px dashed #d1d5db; font-size: 9px; color: #6b7280; display: flex; justify-content: space-between; align-items: flex-end; gap: 6px;">
        <span>ผู้รับ: .................. (ลงชื่อ)</span>
        ${_}
      </div>
    </div>
  `}async function et(e,t,o,d,_,S=[],O="5",f=null){let u=document.getElementById("qr-print-media-styles");u||(u=document.createElement("style"),u.id="qr-print-media-styles",document.head.appendChild(u)),u.textContent=`
    @media print {
      body > * { display: none !important; }
      #print-qr-area {
        display: block !important;
        position: absolute;
        left: 0; top: 0;
        width: 100% !important;
        padding: 0 !important; margin: 0 !important;
        background: white !important;
      }
      /* ไม่ override display แบบ เป็น initial เพราะจะทำให้ div เป็น inline และ page-break ไม่ทำงาน */
      #print-qr-area * { visibility: visible; }
      .print-room-block {
        display: block !important;   /* จำเป็นมากเพื่อให้ page-break ทำงาน */
        page-break-before: always !important;
        break-before: page !important;
        page-break-inside: avoid;
      }
      .print-room-block:first-child {
        page-break-before: auto !important;
        break-before: auto !important;
      }
      .print-room-header {
        font-family: Sarabun, sans-serif;
        font-size: 14px;
        font-weight: bold;
        color: #1f2937;
        padding: 0 0 8px 0;
        margin-bottom: 10px;
        border-bottom: 2px solid #e5e7eb;
        display: flex !important;
        justify-content: space-between;
        align-items: center;
      }
      .print-grid {
        display: grid !important;
        grid-template-columns: repeat(${t}, minmax(0, 1fr)) !important;
        gap: 10px !important;
        width: 100% !important;
      }
      .qr-print-card {
        border: 1px solid #9ca3af !important;
        border-radius: 8px !important;
        padding: 8px !important;
        page-break-inside: avoid !important;
        break-inside: avoid !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: space-between !important;
        background: white !important;
      }
      .qr-print-card canvas { width: 100% !important; height: auto !important; }
      .receipt-grid {
        display: grid !important;
        grid-template-columns: repeat(1, minmax(0, 1fr)) !important;
        gap: 10px !important;
        width: 100% !important;
      }
      .qr-receipt-slip {
        display: flex !important;
        align-items: stretch !important;
        border: 1px solid #9ca3af !important;
        border-radius: 8px !important;
        padding: 10px !important;
        page-break-inside: avoid !important;
        break-inside: avoid !important;
        background: white !important;
        font-family: Sarabun, sans-serif !important;
      }
      .receipt-half {
        flex: 1 1 50%;
        min-width: 0;
      }
      .receipt-cut-line-v {
        width: 0;
        border-left: 1px dashed #9ca3af;
        margin: 0 10px;
      }
    }
  `;const N=document.createElement("div");N.id="print-qr-area",N.className="hidden",document.body.appendChild(N),N.innerHTML=e.map((R,V)=>`
    <div class="print-room-block" style="padding: 0; margin: 0;">
      ${R.hideHeader?"":`
        <div class="print-room-header">
          <span>📋 ห้องเรียน: ${x(R.className)}</span>
          <span style="font-size: 11px; font-weight: normal; color: #6b7280;">${x(R.countLabel||`${R.students.length} คน`)}</span>
        </div>
      `}
      <div class="print-grid">
        ${R.students.map((C,p)=>`
          <div class="qr-print-card">
            <div style="width: 100%; aspect-ratio: 1/1; display: flex; align-items: center; justify-content: center; overflow: hidden; margin-bottom: 5px;">
              <canvas id="print-canvas-${C.id}-${p}-r${V}" style="width: 100%; max-width: 100%; height: auto;"></canvas>
            </div>
            <div style="width: 100%; text-align: left; font-family: Sarabun, sans-serif; font-size: 11px;">
              <p style="font-weight: bold; color: black; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${x(C.full_name)}</p>
              ${o?`<p style="color: #4b5563; margin: 2px 0 0 0; font-size: 9px;">รหัส: ${x(C.student_code||"-")}</p>`:""}
              <div style="display: flex; justify-content: space-between; margin-top: 3px; font-size: 9px; color: #4b5563;">
                ${_?`<span>ห้อง: ${x(C._roomName||R.className)}</span>`:""}
                ${d?`<span>เลขที่: ${C.seat_no}</span>`:""}
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("")+(S.length===0?"":`
    <div class="print-room-block">
      <div class="receipt-grid">
        ${S.map(R=>`
          <div class="qr-receipt-slip">
            ${Ns(R,O,"🏫 ต้นขั้ว (โรงเรียนเก็บ)",f)}
            <div class="receipt-cut-line-v"></div>
            ${Ns(R,O,"🎓 มอบให้นักเรียน",f)}
          </div>
        `).join("")}
      </div>
    </div>
  `);for(let R=0;R<e.length;R++)for(let V=0;V<e[R].students.length;V++){const C=e[R].students[V],p=document.getElementById(`print-canvas-${C.id}-${V}-r${R}`);p&&await qt.toCanvas(p,C.student_code||"",{width:250,margin:1,color:{dark:"#000000",light:"#ffffff"}})}window.print(),N.remove()}async function ma(e,t=null,o={}){var _,S,O,f,u,N;const d=!e||!!o.isQrManager;tt("student-qr-print"),st("พิมพ์ QR Code นักเรียน"),Fe(`
    <div class="flex justify-center py-12 text-gray-400">
      <svg class="animate-spin h-6 w-6 text-indigo-400 mr-3" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg> กำลังโหลดข้อมูลห้องเรียนทั้งหมด...
    </div>
  `);try{const R=await Rn(),V=await Ve().catch(()=>({})),C=((S=(_=V.qrReissueFee)==null?void 0:_.trim)==null?void 0:S.call(_))||"5",p=((f=(O=V.qrReissueDoneMessage)==null?void 0:O.trim)==null?void 0:f.call(O))||"ทำบัตร QR Code ให้เรียบร้อยแล้วครับ มารับได้ที่ห้องปกครอง";let j={name:((u=V.qrIssuerSignatureName)==null?void 0:u.trim())||"",title:((N=V.qrIssuerSignatureTitle)==null?void 0:N.trim())||"",url:V.qrIssuerSignatureUrl||""};const{data:G}=await _t.from("classes").select("id, class_name, master_subjects ( id, grade_level, subject_group )").order("class_name").limit(1e4),X=new Map;for(const F of G||[]){const k=F.class_name||"";k&&!X.has(k)&&X.set(k,F)}const ae=F=>{const k=F==="ศาสนา";return[...new Set(R.map(de=>k?de.religion_room:de.main_room).filter(Boolean))].sort((de,K)=>de.localeCompare(K,"th")).map(de=>{const K=X.get(de);return{id:(K==null?void 0:K.id)||null,class_name:de,_meta:K||null}})},te=F=>{const k=F.match(/^(ม\.\d+|ปวช\.\d+|PR\s*\d+|อก\.\d+|อป\.\d+)/i);return k?k[1].replace(/^(PR)\s*(\d+)$/i,"PR $2").trim():null},ce=F=>{var ee;const k=((ee=F._meta)==null?void 0:ee.master_subjects)??F.master_subjects;return k?Array.isArray(k)?k.length>0?k[0]:null:k:null},I=F=>{const k=ce(F);return(k==null?void 0:k.grade_level)||te(F.class_name||"")||"อื่น ๆ"},y=F=>{const k=ce(F),ee=(k==null?void 0:k.subject_group)||"",de=F.class_name||"";return["AGM"].includes(ee)||/^(PR|อก\.|อป\.)/i.test(de)?"ศาสนา":["ACDMVOC","AGMVOC"].includes(ee)||/^ปวช\./i.test(de)?"ปวช":"สามัญ"},m={สามัญ:["ม.1","ม.2","ม.3","ม.4","ม.5","ม.6"],ศาสนา:["PR 1","อก.1","อก.2","อก.3","อป.1","อป.2","อป.3"],ปวช:["ปวช.1","ปวช.2","ปวช.3","อก.ปวช.1","อก.ปวช.2","อก.ปวช.3"]},P=F=>{const k=ae(F),ee=[...new Set(k.map(K=>I(K)).filter(Boolean))],de=m[F]||[];return[...new Set([...de,...ee])].sort((K,w)=>K.localeCompare(w,"th"))};let L="สามัญ",q="",c="",a=null,v=parseInt(localStorage.getItem("qr_print_cols")||"4"),D=localStorage.getItem("qr_print_show_code")!=="false",W=localStorage.getItem("qr_print_show_seat")!=="false",Y=localStorage.getItem("qr_print_show_room")!=="false",s="all",l=parseInt(localStorage.getItem("qr_print_individual_repeat")||"4");(!Number.isFinite(l)||l<1)&&(l=4);let r=[],h=[],E="ทำหาย";const Z=()=>{if(a==="individual"&&r.length>0)oe();else if(a==="class"&&c)re();else if(a==="level"&&q)ye();else{const F=document.getElementById("qr-preview-section");F&&F.classList.add("hidden")}};if(t){const F=G==null?void 0:G.find(k=>k.id==t);F&&(L=y(F),q=I(F),c=F.id)}const Q=()=>{var ze,Ye;const F=["สามัญ","ศาสนา","ปวช"].map(Ce=>`
        <option value="${Ce}" ${Ce===L?"selected":""}>${Ce}</option>
      `).join("");Fe(`
        <div class="max-w-5xl mx-auto space-y-6">
          <div class="mb-4">
            <h3 class="text-lg font-bold text-gray-800">🖨️ พิมพ์การ์ด QR Code นักเรียน</h3>
            <p class="text-xs text-gray-400 mt-0.5">เลือกห้องเรียนเพื่อพิมพ์เป็นห้องเดียว หรือเลือกระดับชั้นแล้วกด "พิมพ์ทั้งระดับชั้น" เพื่อสร้างไฟล์แต่ละห้องแยกหน้าสำหรับร้านพิมพ์</p>
          </div>

          <!-- แถบสลับ พิมพ์ QR / ประวัติ -->
          <div class="flex gap-2 bg-gray-100 p-1 rounded-2xl w-fit">
            <button type="button" id="qr-page-tab-print" data-tab="print"
              class="px-4 py-2 rounded-xl text-sm font-bold transition bg-white text-indigo-600 shadow-sm">
              🖨️ พิมพ์ QR Code
            </button>
            <button type="button" id="qr-page-tab-history" data-tab="history"
              class="px-4 py-2 rounded-xl text-sm font-bold transition text-gray-500 hover:text-gray-700">
              🧾 ประวัติ
            </button>
            ${d?`
            <button type="button" id="qr-page-tab-requests" data-tab="requests"
              class="px-4 py-2 rounded-xl text-sm font-bold transition text-gray-500 hover:text-gray-700 relative">
              🙋 คำขอใหม่
              <span id="qr-requests-badge" class="hidden absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center"></span>
            </button>`:""}
          </div>

          <div id="qr-tab-print" class="space-y-6">
          <!-- พิมพ์รายบุคคล -->
          <div class="bg-white border border-indigo-100 rounded-3xl p-5 shadow-sm space-y-4">
            <div class="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <h4 class="font-bold text-gray-800 text-sm">👤 พิมพ์ / บันทึก QR รายบุคคล</h4>
                <p class="text-xs text-gray-400 mt-0.5">ใช้กรณีนักเรียนทำหาย ค้นหาทีละคนหรือกรอกรหัสหลายคน แล้วพิมพ์รวมในหน้าเดียว</p>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-xs text-gray-500 font-semibold">เหตุผล:</span>
                <select id="qr-reissue-reason" class="border border-gray-300 rounded-xl px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-indigo-500">
                  <option value="ทำหาย" ${E==="ทำหาย"?"selected":""}>ทำหาย</option>
                  <option value="ชำรุด" ${E==="ชำรุด"?"selected":""}>ชำรุด</option>
                  <option value="อื่นๆ" ${E==="อื่นๆ"?"selected":""}>อื่นๆ</option>
                </select>
                <span class="text-xs text-gray-500 font-semibold ml-2">จำนวนซ้ำ:</span>
                <input id="qr-individual-repeat" type="number" min="1" max="40" value="${l}"
                  class="w-20 border border-gray-300 rounded-xl px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-indigo-500" />
                <span class="text-xs text-gray-400">ใบ</span>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
              <input id="qr-individual-search" type="search"
                class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-500 transition"
                placeholder="ค้นหาด้วยรหัสนักเรียน ชื่อ-สกุล หรือห้องเรียน..." />
              <button id="qr-individual-clear" type="button"
                class="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs transition">
                ล้างทั้งหมด
              </button>
            </div>
            <div id="qr-individual-results" class="hidden border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100"></div>
            <div class="space-y-2">
              <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">กรอกรหัสหลายคน</label>
              <div class="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
                <textarea id="qr-individual-code-bulk" rows="3"
                  class="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:border-indigo-500 transition resize-y font-mono"
                  placeholder="เช่น 23001 23005 23018&#10;หรือ 23020, 23021"></textarea>
                <button id="qr-individual-add-codes" type="button"
                  class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition self-stretch">
                  เพิ่มจากรหัส
                </button>
              </div>
              <p class="text-[11px] text-gray-400">คั่นรหัสด้วยเว้นวรรค ลูกน้ำ หรือขึ้นบรรทัดใหม่ ระบบจะตัดรหัสซ้ำให้อัตโนมัติ</p>
            </div>
            <div id="qr-individual-selected" class="hidden border border-indigo-100 rounded-2xl overflow-hidden"></div>
          </div>

          <!-- ตัวกรองห้องเรียน -->
          <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">1. ระบบหลักสูตร</label>
                <select id="qr-filter-category" class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-500 transition">
                  ${F}
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">2. ระดับชั้น</label>
                <select id="qr-filter-level" class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-500 transition">
                  <!-- เติมแบบไดนามิก -->
                </select>
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">3. ห้องเรียน (หรือพิมพ์ทั้งชั้น)</label>
                <select id="qr-filter-class" class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-500 transition">
                  <option value="">-- เลือกห้องเรียน --</option>
                </select>
              </div>
            </div>

            <!-- ปุ่มพิมพ์ทั้งระดับชั้น -->
            <div class="pt-2 border-t border-gray-100 flex items-center justify-between flex-wrap gap-3">
              <div class="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                <span>📚</span>
                <span id="qr-level-info">เลือกระดับชั้นเพื่อดูตัวเลือกพิมพ์ทั้งชั้น</span>
              </div>
              <button id="btn-print-whole-level"
                class="hidden px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5">
                📚 พิมพ์ทั้งระดับชั้น (แยกหน้าต่อห้อง)
              </button>
            </div>
          </div>

          <!-- แผงตั้งค่าจัดพิมพ์ (Persistent Settings Card) -->
          <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <h4 class="font-bold text-gray-800 text-sm">🎛️ ตั้งค่ากระดาษสั่งพิมพ์</h4>
                <button type="button" id="btn-qr-issuer-sig" class="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 border border-indigo-200 rounded-lg px-2 py-1">✍️ ตั้งค่าลายเซ็นผู้ออกให้</button>
              </div>
              <div class="flex flex-wrap gap-4 items-center text-xs text-gray-600">
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" id="show-seat" ${W?"checked":""} class="rounded text-indigo-600 focus:ring-indigo-500" />
                  แสดงเลขที่
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" id="show-code" ${D?"checked":""} class="rounded text-indigo-600 focus:ring-indigo-500" />
                  แสดงเลขประจำตัว
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" id="show-room" ${Y?"checked":""} class="rounded text-indigo-600 focus:ring-indigo-500" />
                  แสดงห้องเรียน
                </label>
              </div>
            </div>

            <div class="flex flex-wrap gap-3 items-center shrink-0">
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500 font-semibold">เลือกเพศ:</span>
                <select id="select-print-gender" class="border border-gray-300 rounded-xl px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-indigo-500">
                  <option value="all" ${s==="all"?"selected":""}>ทั้งหมด</option>
                  <option value="ชาย" ${s==="ชาย"?"selected":""}>ชาย 👦</option>
                  <option value="หญิง" ${s==="หญิง"?"selected":""}>หญิง 👧</option>
                </select>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500 font-semibold">จำนวนคอลัมน์:</span>
                <select id="select-print-cols" class="border border-gray-300 rounded-xl px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-indigo-500">
                  <option value="3" ${v===3?"selected":""}>3 คอลัมน์</option>
                  <option value="4" ${v===4?"selected":""}>4 คอลัมน์</option>
                  <option value="5" ${v===5?"selected":""}>5 คอลัมน์</option>
                  <option value="6" ${v===6?"selected":""}>6 คอลัมน์</option>
                </select>
              </div>
            </div>
          </div>

          <!-- พื้นที่แสดงผลพรีวิว -->
          <div id="qr-preview-section" class="hidden space-y-6">
            <!-- จัดการด้วย _renderPreviewPanel -->
          </div>
          </div>

          <div id="qr-tab-history" class="hidden"></div>
          ${d?'<div id="qr-tab-requests" class="hidden"></div>':""}
        </div>
      `);const k=document.getElementById("qr-filter-category"),ee=document.getElementById("qr-filter-level"),de=document.getElementById("qr-filter-class"),K=document.getElementById("qr-level-info"),w=document.getElementById("btn-print-whole-level"),ne=document.getElementById("qr-individual-search"),A=document.getElementById("qr-individual-results"),z=document.getElementById("qr-individual-repeat"),le=document.getElementById("qr-individual-clear"),xe=document.getElementById("qr-individual-code-bulk"),qe=document.getElementById("qr-individual-add-codes"),Le=document.getElementById("qr-reissue-reason");Le.addEventListener("change",()=>{E=Le.value}),(ze=document.getElementById("btn-qr-issuer-sig"))==null||ze.addEventListener("click",()=>{ba(j,Ce=>{j=Ce})});const Te="px-4 py-2 rounded-xl text-sm font-bold transition bg-white text-indigo-600 shadow-sm",bt="px-4 py-2 rounded-xl text-sm font-bold transition text-gray-500 hover:text-gray-700 relative",Qe={print:{btn:document.getElementById("qr-page-tab-print"),panel:document.getElementById("qr-tab-print")},history:{btn:document.getElementById("qr-page-tab-history"),panel:document.getElementById("qr-tab-history")},requests:{btn:document.getElementById("qr-page-tab-requests"),panel:document.getElementById("qr-tab-requests")}},He=Ce=>{Object.entries(Qe).forEach(([Me,Ae])=>{!Ae.btn||!Ae.panel||(Ae.btn.className=Me===Ce?Te:bt,Ae.panel.classList.toggle("hidden",Me!==Ce))}),Ce==="history"&&xa(Qe.history.panel,{cols:v,showCode:D,showSeat:W,showRoom:Y,qrReissueFee:C,qrIssuer:j,isAdmin:!e}),Ce==="requests"&&d&&fa(Qe.requests.panel,{teacher:e,cols:v,showCode:D,showSeat:W,showRoom:Y,qrReissueDoneMessage:p,qrReissueFee:C,qrIssuer:j})};Qe.print.btn.addEventListener("click",()=>He("print")),Qe.history.btn.addEventListener("click",()=>He("history")),(Ye=Qe.requests.btn)==null||Ye.addEventListener("click",()=>He("requests")),d&&window._pendingQRTab==="requests"&&(window._pendingQRTab=null,He("requests")),d&&Gs({limit:500}).then(Ce=>{const Me=Ce.filter(Oe=>!Oe.printed_at).length,Ae=document.getElementById("qr-requests-badge");Ae&&Me>0&&(Ae.textContent=String(Me),Ae.classList.remove("hidden"))}).catch(()=>{}),ne.addEventListener("input",()=>$(ne.value.trim())),le.addEventListener("click",()=>{var Ce;r=[],h=[],a=null,ne.value="",xe.value="",A.classList.add("hidden"),M(),(Ce=document.getElementById("qr-preview-section"))==null||Ce.classList.add("hidden")}),qe.addEventListener("click",()=>{const Ce=i(xe.value);if(!Ce.length){T("กรุณากรอกรหัสนักเรียนอย่างน้อย 1 รหัส","warning");return}const Me=new Map(R.map(Re=>[String(Re.student_code||"").trim(),Re])),Ae=[],Oe=[];for(const Re of Ce){const De=Me.get(Re);De?Ae.push(De):Oe.push(Re)}h=Oe,Ae.length>0?(g(Ae),xe.value=Oe.join(`
`),T(`เพิ่มรายชื่อสำหรับพิมพ์ ${Ae.length} คน`,"success")):(M(),T("ไม่พบรหัสนักเรียนที่ระบุ","warning"))}),z.addEventListener("change",()=>{const Ce=Math.max(1,Math.min(40,parseInt(z.value)||4));l=Ce,z.value=String(Ce),localStorage.setItem("qr_print_individual_repeat",String(l)),M(),Z()}),document.getElementById("show-seat").addEventListener("change",Ce=>{W=Ce.target.checked,localStorage.setItem("qr_print_show_seat",W),Z()}),document.getElementById("show-code").addEventListener("change",Ce=>{D=Ce.target.checked,localStorage.setItem("qr_print_show_code",D),Z()}),document.getElementById("show-room").addEventListener("change",Ce=>{Y=Ce.target.checked,localStorage.setItem("qr_print_show_room",Y),Z()}),document.getElementById("select-print-gender").addEventListener("change",Ce=>{s=Ce.target.value,Z()}),document.getElementById("select-print-cols").addEventListener("change",Ce=>{v=parseInt(Ce.target.value),localStorage.setItem("qr_print_cols",v),Z()});const Be=()=>{L=k.value;const Ce=P(L);ee.innerHTML=`
          <option value="">-- เลือกระดับชั้น --</option>
          ${Ce.map(Me=>`<option value="${Me}" ${Me===q?"selected":""}>${Me}</option>`).join("")}
        `,Ne()},Ne=()=>{q=ee.value;const Me=ae(L).filter(Oe=>q?I(Oe)===q:!0).sort((Oe,Re)=>(Oe.class_name||"").localeCompare(Re.class_name||"","th"));de.innerHTML=`
          <option value="">-- เลือกห้องเรียน (${Me.length} ห้อง) --</option>
          ${Me.map(Oe=>`
            <option value="${x(Oe.class_name)}" ${Oe.class_name===c?"selected":""}>${x(Oe.class_name)}</option>
          `).join("")}
        `,q&&Me.length>0?(K.textContent=`ระดับ ${q} มีทั้งหมด ${Me.length} ห้อง`,w.textContent=`📚 พิมพ์ทั้งระดับ ${q} (${Me.length} ห้อง แยกหน้า)`,w.classList.remove("hidden")):(K.textContent="เลือกระดับชั้นเพื่อดูตัวเลือกพิมพ์ทั้งชั้น",w.classList.add("hidden"));const Ae=de.value;Ae?(c=Ae,a="class",re()):(a=null,document.getElementById("qr-preview-section").classList.add("hidden"))};k.addEventListener("change",()=>{q="",c="",a=null,Be()}),ee.addEventListener("change",()=>{c="",a=null,Ne()}),de.addEventListener("change",()=>{c=de.value,c?(a="class",re()):(a=null,document.getElementById("qr-preview-section").classList.add("hidden"))}),w.addEventListener("click",()=>{a="level",ye()}),Be()},n=F=>F?L==="ศาสนา"?F.religion_room||F.main_room||"ไม่ระบุห้อง":F.main_room||F.religion_room||"ไม่ระบุห้อง":"ไม่ระบุห้อง",U=F=>{const k=n(F),ee=L==="ศาสนา",K=R.filter(w=>(ee?w.religion_room:w.main_room)===k).sort((w,ne)=>(w.student_code||"").localeCompare(ne.student_code||"")).findIndex(w=>String(w.id)===String(F.id));return K>=0?K+1:""},H=()=>{const F=new Map(R.map(k=>[String(k.id),k]));return r.map(k=>F.get(String(k))).filter(Boolean)},i=F=>{const k=new Set;return String(F||"").split(/[\s,，;；|]+/).map(ee=>ee.trim()).filter(Boolean).filter(ee=>k.has(ee)?!1:(k.add(ee),!0))},g=F=>{const k=[...r],ee=new Set(k.map(String));for(const de of F){const K=String(de.id);ee.has(K)||(ee.add(K),k.push(K))}r=k,a=r.length>0?"individual":null,M(),r.length>0&&oe()},M=()=>{var de;const F=document.getElementById("qr-individual-selected");if(!F)return;const k=H();if(k.length===0&&h.length===0){F.classList.add("hidden"),F.innerHTML="";return}const ee=k.length*l;F.classList.remove("hidden"),F.innerHTML=`
        ${k.length>0?`
          <div class="bg-indigo-50 px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <p class="text-xs font-bold text-indigo-900">รายการที่เลือก ${k.length} คน</p>
              <p class="text-[11px] text-indigo-700 mt-0.5">พิมพ์รวม ${ee} ใบ เมื่อใช้จำนวนซ้ำ ${l} ใบ/คน</p>
            </div>
            <button type="button" id="qr-individual-clear-selected"
              class="px-3 py-1.5 rounded-lg bg-white border border-indigo-100 text-indigo-700 hover:bg-indigo-100 text-xs font-bold">
              ล้างรายชื่อ
            </button>
          </div>
          <div class="divide-y divide-indigo-50 bg-white">
            ${k.map(K=>{const w=K.main_room||K.religion_room||"ไม่ระบุห้อง";return`
                <div class="px-4 py-3 flex items-center justify-between gap-3">
                  <div class="min-w-0">
                    <p class="text-sm font-bold text-gray-800 truncate">${x(K.full_name||"ไม่ระบุชื่อ")}</p>
                    <p class="text-xs text-gray-400 font-mono truncate">${x(K.student_code||"-")} · ${x(w)}</p>
                  </div>
                  <button type="button" data-remove-id="${K.id}"
                    class="qr-individual-remove px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-red-50 text-gray-500 hover:text-red-600 text-xs font-bold">
                    ลบ
                  </button>
                </div>
              `}).join("")}
          </div>
        `:""}
        ${h.length>0?`
          <div class="bg-amber-50 border-t border-amber-100 px-4 py-3">
            <p class="text-xs font-bold text-amber-800">ไม่พบรหัส ${h.length} รายการ</p>
            <p class="text-[11px] text-amber-700 font-mono mt-1 break-words">${x(h.join(", "))}</p>
          </div>
        `:""}
      `,(de=F.querySelector("#qr-individual-clear-selected"))==null||de.addEventListener("click",()=>{var K;r=[],h=[],a=null,M(),(K=document.getElementById("qr-preview-section"))==null||K.classList.add("hidden")}),F.querySelectorAll(".qr-individual-remove").forEach(K=>{K.addEventListener("click",()=>{var w;r=r.filter(ne=>String(ne)!==String(K.dataset.removeId)),a=r.length>0?"individual":null,M(),r.length>0?oe():(w=document.getElementById("qr-preview-section"))==null||w.classList.add("hidden")})})},b=F=>[F.student_code,F.full_name,F.main_room,F.religion_room].filter(Boolean).join(" ").toLowerCase(),$=F=>{const k=document.getElementById("qr-individual-results");if(!k)return;const ee=F.toLowerCase();if(!ee){k.classList.add("hidden"),k.innerHTML="";return}const de=R.filter(K=>b(K).includes(ee)).sort((K,w)=>(K.student_code||"").localeCompare(w.student_code||"")).slice(0,20);if(k.classList.remove("hidden"),!de.length){k.innerHTML='<div class="px-4 py-4 text-center text-xs text-gray-400 bg-gray-50">ไม่พบนักเรียนที่ตรงกับคำค้นหา</div>';return}k.innerHTML=de.map(K=>{const w=K.main_room||K.religion_room||"ไม่ระบุห้อง";return`
          <button type="button" data-student-id="${K.id}"
            class="qr-individual-pick w-full px-4 py-3 text-left bg-white hover:bg-indigo-50 transition flex items-center justify-between gap-3">
            <span class="min-w-0">
              <span class="block text-sm font-bold text-gray-800 truncate">${x(K.full_name||"ไม่ระบุชื่อ")}</span>
              <span class="block text-xs text-gray-400 font-mono truncate">${x(K.student_code||"-")} · ${x(w)}</span>
            </span>
            <span class="text-xs font-bold text-indigo-600 flex-shrink-0">${r.includes(String(K.id))?"เพิ่มแล้ว":"เพิ่ม"}</span>
          </button>
        `}).join(""),k.querySelectorAll(".qr-individual-pick").forEach(K=>{K.addEventListener("click",()=>{const w=K.dataset.studentId||"",ne=R.find(z=>String(z.id)===String(w)),A=document.getElementById("qr-individual-search");ne&&(h=[],g([ne])),k.classList.add("hidden"),A&&(A.value="")})})},ie=async F=>{const k=await qt.toDataURL(F.student_code||"",{width:1e3,margin:2,color:{dark:"#000000",light:"#ffffff"}}),ee=document.createElement("a"),de=String(F.student_code||F.id||"student").replace(/[^\w-]+/g,"_");ee.href=k,ee.download=`qr-${de}.png`,document.body.appendChild(ee),ee.click(),ee.remove()},oe=async()=>{var w,ne;const F=document.getElementById("qr-preview-section"),k=H();if(!F||k.length===0)return;a="individual",F.classList.remove("hidden");const ee=k.flatMap(A=>{const z=n(A),le=U(A);return Array.from({length:l},(xe,qe)=>({...A,seat_no:le,_roomName:z,_print_copy:qe+1}))}),de=k[0],K=ee.length;F.innerHTML=`
        <div class="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 text-xs text-indigo-800 leading-relaxed flex items-start gap-2">
          <span class="text-base">💡</span>
          <div>
            <p class="font-bold">พิมพ์รายบุคคลสำหรับกรณี QR Code หาย</p>
            <p class="opacity-90">เลือกไว้ ${k.length} คน วางซ้ำ ${l} ใบ/คน รวม ${K} ใบ และตอนพิมพ์จะไม่ใส่หัวกระดาษชื่อชั้นเรียน</p>
          </div>
        </div>

        <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
          <div class="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">รายบุคคล</p>
              <h4 class="font-extrabold text-gray-800 text-base mt-1">${k.length===1?x(de.full_name||"ไม่ระบุชื่อ"):`พร้อมพิมพ์ ${k.length} คน`}</h4>
              <p class="text-xs text-gray-400 font-mono mt-0.5">${k.length===1?x(de.student_code||"-"):`รวม ${K} ใบ`}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="btn-print-individual-qr" class="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition">
                🖨️ พิมพ์ / บันทึก PDF (${K} ใบ)
              </button>
              ${k.length===1?`
                <button id="btn-download-individual-qr" class="px-4 py-2.5 rounded-xl bg-gray-900 hover:bg-gray-950 text-white font-bold text-xs shadow-md transition">
                  ⬇️ ดาวน์โหลด PNG
                </button>
              `:""}
            </div>
          </div>
          <div class="grid gap-3 p-4 border border-dashed border-gray-200 bg-gray-50/50 rounded-3xl" style="grid-template-columns: repeat(${v}, minmax(0, 1fr));">
            ${ee.map((A,z)=>`
              <div class="bg-white border border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-between text-center shadow-sm">
                <div class="w-full aspect-square flex items-center justify-center bg-gray-50/50 rounded-xl overflow-hidden mb-2 p-1">
                  <canvas id="individual-copy-canvas-${z}" class="w-full h-full max-w-full max-h-full object-contain"></canvas>
                </div>
                <div class="text-left w-full min-w-0 font-sans">
                  <p class="text-[11px] font-bold text-gray-800 truncate">${x(A.full_name)}</p>
                  ${D?`<p class="text-[9px] text-gray-400 mt-0.5">รหัส: ${x(A.student_code||"-")}</p>`:""}
                  <div class="flex items-center justify-between mt-1 text-[9px] text-gray-400">
                    ${Y?`<span>ห้อง: ${x(A._roomName)}</span>`:""}
                    ${W&&A.seat_no?`<span>เลขที่: ${A.seat_no}</span>`:""}
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `,ee.forEach((A,z)=>{const le=document.getElementById(`individual-copy-canvas-${z}`);le&&qt.toCanvas(le,A.student_code||"",{width:160,margin:1.5,color:{dark:"#111827",light:"#FFFFFF"}},xe=>{xe&&console.error("Individual QR error:",xe)})}),(w=document.getElementById("btn-print-individual-qr"))==null||w.addEventListener("click",async()=>{const A=document.getElementById("btn-print-individual-qr");A.disabled=!0,A.textContent="กำลังบันทึก...";let z=[];try{z=await Promise.all(k.map(le=>Pn({studentId:le.id,teacherId:e==null?void 0:e.id,reason:E})))}catch(le){console.error("Failed to log QR reissue:",le),T("บันทึกสถิติการออก QR ใหม่ไม่สำเร็จ: "+ke(le),"warning")}A.disabled=!1,A.textContent=`🖨️ พิมพ์ / บันทึก PDF (${K} ใบ)`,await et([{className:"รายบุคคล",countLabel:`${k.length} คน · ${K} ใบ`,students:ee,hideHeader:!0}],v,D,W,Y,[]),z.length>0&&(T(`บันทึกสถิติออก QR ใหม่ ${z.length} คนแล้ว (${E})`,"success"),await ts(z.length)&&await et([],v,D,W,Y,z,C,j))}),(ne=document.getElementById("btn-download-individual-qr"))==null||ne.addEventListener("click",async()=>{await ie(de)})},re=async()=>{a="class";const F=document.getElementById("qr-preview-section");if(F){F.classList.remove("hidden");try{const k=L==="ศาสนา",ee=c,de=R.filter(w=>(k?w.religion_room:w.main_room)===c).sort((w,ne)=>(w.student_code||"").localeCompare(ne.student_code||"")).map((w,ne)=>({...w,seat_no:ne+1}));if(de.length===0){F.innerHTML=`
            <div class="bg-white border border-gray-200 rounded-3xl p-8 text-center shadow-sm">
              <p class="text-4xl mb-2">👥</p>
              <p class="text-sm font-semibold text-gray-500">ไม่มีนักเรียนที่เปิดใช้งานในห้องเรียนนี้</p>
            </div>
          `;return}const K=de.filter(w=>s==="all"?!0:w.gender===s);F.innerHTML=`
          <!-- ข้อแนะนำก่อนพิมพ์ -->
          <div class="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 text-xs text-indigo-800 leading-relaxed flex items-start gap-2">
            <span class="text-base">💡</span>
            <div>
              <p class="font-bold">แนะนำการพิมพ์ (บันทึกเป็น PDF / สั่งพิมพ์สติกเกอร์):</p>
              <p class="opacity-90">ในหน้าต่างพรีวิวพิมพ์ของเบราว์เซอร์ ให้เปิด <strong>"Background graphics"</strong> และปิด <strong>"Headers and footers"</strong> และเลือก <strong>Paper size: A4</strong> เพื่อให้ได้ผลดีที่สุด แต่ละห้องเรียนจะอยู่บนหน้ากระดาษของตัวเองอัตโนมัติ</p>
            </div>
          </div>

          <!-- Live Preview -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">พรีวิวการจัดวาง — ${x(ee)} (${K.length} คน)</p>
              <button id="btn-trigger-print" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5" ${K.length===0?'disabled style="opacity: 0.5; cursor: not-allowed;"':""}>
                🖨️ สั่งพิมพ์ห้องนี้ (Print)
              </button>
            </div>
            <div id="qr-live-grid" class="grid gap-3 p-4 border border-dashed border-gray-200 bg-gray-50/50 rounded-3xl" style="${K.length===0?"":`grid-template-columns: repeat(${v}, minmax(0, 1fr));`}">
              ${K.length===0?`
                <div class="col-span-full py-12 text-center text-xs text-gray-400 font-semibold bg-white border border-gray-100 rounded-2xl">ไม่มีนักเรียนเพศที่เลือกในห้องเรียนนี้</div>
              `:K.map(w=>`
                <div class="bg-white border border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-between text-center shadow-sm">
                  <div class="w-full aspect-square flex items-center justify-center bg-gray-50/50 rounded-xl overflow-hidden mb-2 p-1">
                    <canvas id="live-canvas-${w.id}" class="w-full h-full max-w-full max-h-full object-contain"></canvas>
                  </div>
                  <div class="text-left w-full min-w-0 font-sans">
                    <p class="text-[11px] font-bold text-gray-800 truncate">${x(w.full_name)}</p>
                    ${D?`<p class="text-[9px] text-gray-400 mt-0.5">รหัส: ${x(w.student_code||"-")}</p>`:""}
                    <div class="flex items-center justify-between mt-1 text-[9px] text-gray-400">
                      ${Y?`<span>ห้อง: ${x(ee)}</span>`:""}
                      ${W?`<span>เลขที่: ${w.seat_no}</span>`:""}
                    </div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `,K.forEach(w=>{const ne=document.getElementById(`live-canvas-${w.id}`);ne&&qt.toCanvas(ne,w.student_code||"",{width:160,margin:1.5,color:{dark:"#111827",light:"#FFFFFF"}},A=>{A&&console.error("Live QR error:",A)})}),K.length>0&&document.getElementById("btn-trigger-print").addEventListener("click",async()=>{await et([{className:ee,students:K}],v,D,W,Y)})}catch(k){console.error(k),F.innerHTML='<div class="p-6 text-red-400 text-sm text-center">เกิดข้อผิดพลาดในการโหลดรายชื่อนักเรียน</div>'}}},ye=async()=>{a="level";const F=document.getElementById("qr-filter-level"),k=document.getElementById("qr-preview-section");if(!q||!k)return;const de=ae(L).filter(K=>I(K)===q).sort((K,w)=>(K.class_name||"").localeCompare(w.class_name||"","th"));if(de.length!==0){k.classList.remove("hidden"),k.innerHTML=`
        <div class="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">
          <div class="flex flex-col items-center gap-4">
            <svg class="animate-spin h-8 w-8 text-emerald-500" viewBox="0 0 24 24" fill="none">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            <p class="text-sm font-bold text-gray-700">กำลังจัดเตรียมรายชื่อนักเรียนทุกห้องในระดับ ${x(q)}...</p>
            <p class="text-xs text-gray-400" id="qr-level-progress">กำลังจัดเตรียม 0 / ${de.length} ห้อง</p>
          </div>
        </div>
      `;try{const K=[],w=L==="ศาสนา";for(let A=0;A<de.length;A++){const z=de[A],le=document.getElementById("qr-level-progress");le&&(le.textContent=`กำลังจัดเตรียม ${A+1} / ${de.length} ห้อง — ${z.class_name}`);const xe=R.filter(qe=>(w?qe.religion_room:qe.main_room)===z.class_name).filter(qe=>s==="all"||qe.gender===s).sort((qe,Le)=>(qe.student_code||"").localeCompare(Le.student_code||"")).map((qe,Le)=>({...qe,seat_no:Le+1}));xe.length>0&&K.push({className:z.class_name,students:xe})}if(K.length===0){k.innerHTML='<div class="bg-white border border-gray-200 rounded-3xl p-8 text-center text-gray-400 text-sm">ไม่พบนักเรียนในระดับชั้นนี้</div>';return}const ne=K.reduce((A,z)=>A+z.students.length,0);k.innerHTML=`
          <div class="bg-white border border-emerald-200 rounded-3xl p-6 shadow-sm space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h4 class="font-bold text-gray-800 text-base">📚 พร้อมพิมพ์ทั้งระดับ ${x(q)}</h4>
                <p class="text-sm text-gray-500 mt-1">${K.length} ห้อง · ${ne} คน · แต่ละห้องจะแยกหน้ากระดาษ</p>
              </div>
              <button id="btn-confirm-whole-level-print" class="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2">
                🖨️ พิมพ์ / บันทึก PDF ทั้ง ${x(q)}
              </button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${K.map(A=>`
                <div class="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-center">
                  <p class="text-sm font-bold text-gray-800">${x(A.className)}</p>
                  <p class="text-xs text-gray-500 mt-0.5">${A.students.length} คน</p>
                </div>
              `).join("")}
            </div>
          </div>
        `,document.getElementById("btn-confirm-whole-level-print").addEventListener("click",async()=>{await et(K,v,D,W,Y)})}catch(K){console.error(K),k.innerHTML=`<div class="p-6 text-red-400 text-sm text-center">เกิดข้อผิดพลาด: ${K.message}</div>`}}};Q()}catch(R){console.error(R),T("โหลดข้อมูลล้มเหลว: "+ke(R),"error")}}async function xa(e,{cols:t,showCode:o,showSeat:d,showRoom:_,qrReissueFee:S,qrIssuer:O,isAdmin:f}){var ce;if(!e||e.dataset.loaded)return;e.dataset.loaded="1",e.innerHTML=`
    <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-3">
      <div>
        <h4 class="font-bold text-gray-800 text-sm">🧾 ประวัตินักเรียนที่มาติดต่อออก QR Code ใหม่</h4>
        <p class="text-xs text-gray-400 mt-0.5">${f?"ค้นหา ออก QR ซ้ำ ออกใบเสร็จซ้ำ แก้ไขเหตุผล หรือลบรายการได้":"ค้นหา หรือออก QR / ใบเสร็จซ้ำได้ (แก้ไข/ลบได้เฉพาะแอดมิน)"}</p>
      </div>
      <input id="qr-reissue-search" type="search"
        class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-500 transition"
        placeholder="ค้นหาชื่อ รหัส หรือห้อง..." />
      <div id="qr-reissue-summary" class="grid grid-cols-2 gap-2"></div>
      <div id="qr-reissue-history" class="bg-gray-50/50 rounded-2xl px-3">
        <p class="text-xs text-gray-400 text-center py-6">กำลังโหลด...</p>
      </div>
    </div>
  `;let u=[],N="",R=null,V={reason:"ทำหาย",note:""};const C=()=>{const I=e.querySelector("#qr-reissue-history");if(!I)return;const y=N.trim().toLowerCase(),m=y?u.filter(L=>{const q=L.students||{};return String(q.full_name||"").toLowerCase().includes(y)||String(q.student_code||"").toLowerCase().includes(y)||String(q.main_room||"").toLowerCase().includes(y)}):u,P=e.querySelector("#qr-reissue-summary");if(P){const L=Number(S)||0;P.innerHTML=`
        <div class="bg-indigo-50 rounded-xl px-3 py-2 text-center">
          <p class="text-[10px] text-indigo-500 font-bold">จำนวนรายการ${y?" (ที่กรอง)":""}</p>
          <p class="text-base font-extrabold text-indigo-700">${m.length}</p>
        </div>
        <div class="bg-amber-50 rounded-xl px-3 py-2 text-center">
          <p class="text-[10px] text-amber-600 font-bold">ยอดค่าธรรมเนียมรวม (${L} บาท/ใบ)</p>
          <p class="text-base font-extrabold text-amber-700">${(m.length*L).toLocaleString("th-TH")} บาท</p>
        </div>`}I.innerHTML=m.length?`
      <div class="divide-y divide-gray-100">
        ${m.map(L=>{var q,c,a,v,D,W;return L.id===R?`
          <div class="py-3 space-y-2">
            <p class="font-bold text-gray-700 text-xs">${x(((q=L.students)==null?void 0:q.full_name)||"-")} <span class="font-normal text-gray-400">(${x(((c=L.students)==null?void 0:c.student_code)||"-")})</span></p>
            <div class="flex flex-wrap gap-2 items-center">
              <select id="reissue-edit-reason" class="border border-gray-300 rounded-xl px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-indigo-500">
                <option value="ทำหาย" ${V.reason==="ทำหาย"?"selected":""}>ทำหาย</option>
                <option value="ชำรุด" ${V.reason==="ชำรุด"?"selected":""}>ชำรุด</option>
                <option value="อื่นๆ" ${V.reason==="อื่นๆ"?"selected":""}>อื่นๆ</option>
              </select>
              <input id="reissue-edit-note" type="text" placeholder="หมายเหตุ (ถ้ามี)" value="${x(V.note||"")}"
                class="flex-1 min-w-[140px] border border-gray-300 rounded-xl px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-indigo-500" />
              <button type="button" data-action="save-edit" data-log-id="${L.id}" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">บันทึก</button>
              <button type="button" data-action="cancel-edit" class="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs">ยกเลิก</button>
            </div>
          </div>
        `:`
          <div class="flex items-center justify-between gap-3 py-2.5 text-xs flex-wrap">
            <div class="min-w-0">
              <p class="font-bold text-gray-700 truncate">${x(((a=L.students)==null?void 0:a.full_name)||"-")} <span class="font-normal text-gray-400">(${x(((v=L.students)==null?void 0:v.student_code)||"-")})</span></p>
              <p class="text-gray-400 mt-0.5">เลขที่ QR-${String(L.receipt_no).padStart(6,"0")} · ${x(L.reason)}${L.note?` (${x(L.note)})`:""} · ห้อง ${x(((D=L.students)==null?void 0:D.main_room)||"-")} · ออกโดย ${x(((W=L.teachers)==null?void 0:W.full_name)||"แอดมิน")} · ${new Date(L.created_at).toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"2-digit"})}</p>
            </div>
            <div class="flex gap-1.5 shrink-0">
              <button type="button" data-action="reprint-qr" data-log-id="${L.id}" title="ออก QR Code" class="px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[11px]">🖨️ QR</button>
              <button type="button" data-action="reprint-receipt" data-log-id="${L.id}" title="ออกใบเสร็จ" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-[11px]">🧾 ใบเสร็จ</button>
              ${f?`
                <button type="button" data-action="edit" data-log-id="${L.id}" title="แก้ไข" class="px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-[11px]">✏️ แก้ไข</button>
                <button type="button" data-action="delete" data-log-id="${L.id}" title="ลบ" class="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px]">🗑️ ลบ</button>
              `:""}
            </div>
          </div>
        `}).join("")}
      </div>
    `:`
      <p class="text-xs text-gray-400 text-center py-6">${u.length?"ไม่พบรายการที่ค้นหา":"ยังไม่มีประวัติการออก QR ใหม่"}</p>
    `},p=async()=>{const I=e.querySelector("#qr-reissue-history");if(I){I.innerHTML='<p class="text-xs text-gray-400 text-center py-6">กำลังโหลด...</p>';try{u=await Vn({limit:300}),C()}catch(y){console.error("Failed to load QR reissue history:",y),I.innerHTML='<p class="text-xs text-red-400 text-center py-6">โหลดประวัติไม่สำเร็จ</p>'}}},j=async I=>{const y=I.students;if(!(y!=null&&y.id)){T("ไม่พบข้อมูลนักเรียนสำหรับรายการนี้","warning");return}await et([{className:"รายบุคคล",countLabel:"1 ใบ",students:[{id:y.id,full_name:y.full_name,student_code:y.student_code,seat_no:null,_roomName:y.main_room}],hideHeader:!0}],t,o,d,_,[])},G=async I=>{await et([],t,o,d,_,[I],S,O)},X=async I=>{var y;if(f)try{const m=await Gn(I,{reason:V.reason,note:((y=V.note)==null?void 0:y.trim())||null});u=u.map(P=>P.id===I?m:P),R=null,C(),T("บันทึกการแก้ไขแล้ว","success")}catch(m){console.error("Failed to update QR reissue log:",m),T("บันทึกไม่สำเร็จ: "+ke(m),"error")}},ae=async I=>{var P;if(!f)return;const y=u.find(L=>L.id===I);if(await Ot({title:"ลบประวัตินี้?",message:`ลบรายการออก QR ใหม่ของ ${((P=y==null?void 0:y.students)==null?void 0:P.full_name)||"นักเรียน"} (เลขที่ QR-${String((y==null?void 0:y.receipt_no)??0).padStart(6,"0")})`,detail:"ลบแล้วไม่สามารถกู้คืนได้ สถิติรายการนี้จะหายไปถาวร",confirmText:"ลบเลย"}))try{await zn(I),u=u.filter(L=>L.id!==I),C(),T("ลบประวัติแล้ว","success")}catch(L){console.error("Failed to delete QR reissue log:",L),T("ลบไม่สำเร็จ: "+ke(L),"error")}},te=e.querySelector("#qr-reissue-history");te.addEventListener("click",I=>{const y=I.target.closest("[data-action]");if(!y)return;const m=y.dataset.logId,P=u.find(L=>L.id===m);y.dataset.action==="reprint-qr"&&P?j(P):y.dataset.action==="reprint-receipt"&&P?G(P):y.dataset.action==="delete"&&m&&f?ae(m):y.dataset.action==="edit"&&P&&f?(R=m,V={reason:P.reason,note:P.note||""},C()):y.dataset.action==="cancel-edit"?(R=null,C()):y.dataset.action==="save-edit"&&m&&f&&X(m)}),te.addEventListener("change",I=>{I.target.id==="reissue-edit-reason"&&(V.reason=I.target.value)}),te.addEventListener("input",I=>{I.target.id==="reissue-edit-note"&&(V.note=I.target.value)}),(ce=e.querySelector("#qr-reissue-search"))==null||ce.addEventListener("input",I=>{N=I.target.value,C()}),p()}function ga(e){if(!e||e.dataset.bound)return;e.dataset.bound="1";const t=e.getContext("2d");t.lineWidth=2.5,t.lineCap="round",t.lineJoin="round",t.strokeStyle="#111827";let o=!1,d=null;const _=u=>{const N=e.getBoundingClientRect(),R=u.touches?u.touches[0]:u;return{x:(R.clientX-N.left)*(e.width/N.width),y:(R.clientY-N.top)*(e.height/N.height)}},S=u=>{u.preventDefault(),o=!0,d=_(u)},O=u=>{if(!o)return;u.preventDefault();const N=_(u);t.beginPath(),t.moveTo(d.x,d.y),t.lineTo(N.x,N.y),t.stroke(),d=N},f=()=>{o=!1};e.addEventListener("mousedown",S),e.addEventListener("mousemove",O),window.addEventListener("mouseup",f),e.addEventListener("touchstart",S,{passive:!1}),e.addEventListener("touchmove",O,{passive:!1}),e.addEventListener("touchend",f)}function ba(e,t){var _;(_=document.getElementById("qr-issuer-sig-modal"))==null||_.remove();const o=document.createElement("div");o.id="qr-issuer-sig-modal",o.className="fixed inset-0 z-[230] flex items-center justify-center p-4 bg-black/50",o.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-4 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between">
        <p class="font-bold text-gray-800 text-sm">✍️ ลายเซ็นผู้ออกให้บัตร QR Code</p>
        <button type="button" id="qr-sig-close" class="text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
      </div>
      <p class="text-[11px] text-gray-400">ชื่อ/ตำแหน่ง/ลายเซ็นนี้จะพิมพ์ลงใบเสร็จออก QR ใหม่ทุกใบอัตโนมัติ แทนต้องเซ็นสดด้วยปากกา</p>
      <div class="flex gap-2">
        <input id="qr-sig-name" type="text" value="${x((e==null?void 0:e.name)||"")}" placeholder="ชื่อ-สกุล เช่น นายฮัมบาลีย์ วาจิ" class="flex-1 min-w-0 border border-gray-300 rounded-xl px-3 py-2 text-xs bg-white focus:outline-none focus:border-indigo-500" />
      </div>
      <input id="qr-sig-title" type="text" value="${x((e==null?void 0:e.title)||"")}" placeholder="ตำแหน่ง เช่น ครูฝ่ายปกครอง (ไม่บังคับ)" class="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs bg-white focus:outline-none focus:border-indigo-500" />
      <button type="button" id="qr-sig-save-info" class="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">บันทึกชื่อ-ตำแหน่ง</button>

      <div class="pt-2 border-t border-gray-100">
        <p class="text-[11px] font-bold text-gray-500 mb-1.5">ลายเซ็นปัจจุบัน</p>
        <div id="qr-sig-preview">
          ${e!=null&&e.url?`<img src="${x(e.url)}" class="h-14 border border-gray-200 rounded-lg bg-white p-1" />`:'<p class="text-[11px] text-gray-400">ยังไม่มีลายเซ็น</p>'}
        </div>
      </div>

      <div>
        <p class="text-[11px] font-bold text-gray-500 mb-1.5">วาดลายเซ็นใหม่</p>
        <canvas id="qr-sig-canvas" width="400" height="150" class="w-full border border-dashed border-gray-300 rounded-xl bg-white" style="height:120px;touch-action:none;cursor:crosshair"></canvas>
        <div class="flex gap-2 mt-2">
          <button type="button" id="qr-sig-clear" class="flex-1 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50">ล้าง</button>
          <button type="button" id="qr-sig-save-drawn" class="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">บันทึกลายเซ็นที่วาด</button>
        </div>
      </div>

      <div>
        <p class="text-[11px] font-bold text-gray-500 mb-1.5">หรืออัปโหลดรูปลายเซ็น</p>
        <div class="flex items-center gap-2">
          <input type="file" accept="image/*" id="qr-sig-file" class="flex-1 min-w-0 text-[11px]" />
          <button type="button" id="qr-sig-upload" class="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold flex-shrink-0">อัปโหลด</button>
        </div>
      </div>
    </div>`,document.body.appendChild(o),o.addEventListener("click",S=>{S.target===o&&o.remove()}),o.querySelector("#qr-sig-close").addEventListener("click",()=>o.remove()),ga(o.querySelector("#qr-sig-canvas"));const d=S=>{o.querySelector("#qr-sig-preview").innerHTML=S?`<img src="${x(S)}" class="h-14 border border-gray-200 rounded-lg bg-white p-1" />`:'<p class="text-[11px] text-gray-400">ยังไม่มีลายเซ็น</p>'};o.querySelector("#qr-sig-save-info").addEventListener("click",async()=>{const S=o.querySelector("#qr-sig-name").value.trim(),O=o.querySelector("#qr-sig-title").value.trim();try{await Promise.all([kt("qrIssuerSignatureName",S),kt("qrIssuerSignatureTitle",O)]),e={...e,name:S,title:O},t(e),T("บันทึกชื่อ-ตำแหน่งแล้ว ✅","success")}catch(f){T("บันทึกไม่สำเร็จ: "+ke(f),"error")}}),o.querySelector("#qr-sig-clear").addEventListener("click",()=>{const S=o.querySelector("#qr-sig-canvas");S.getContext("2d").clearRect(0,0,S.width,S.height)}),o.querySelector("#qr-sig-save-drawn").addEventListener("click",async()=>{const S=o.querySelector("#qr-sig-canvas"),O=await new Promise(u=>S.toBlob(u,"image/png"));if(!O){T("ยังไม่มีลายเซ็นให้บันทึก","warning");return}const f=o.querySelector("#qr-sig-save-drawn");f.disabled=!0,f.textContent="กำลังบันทึก...";try{const u=await bs(O);await kt("qrIssuerSignatureUrl",u),e={...e,url:u},t(e),d(u),T("บันทึกลายเซ็นแล้ว ✅","success")}catch(u){T("บันทึกไม่สำเร็จ: "+ke(u),"error")}finally{f.disabled=!1,f.textContent="บันทึกลายเซ็นที่วาด"}}),o.querySelector("#qr-sig-upload").addEventListener("click",async()=>{var f;const S=(f=o.querySelector("#qr-sig-file").files)==null?void 0:f[0];if(!S){T("กรุณาเลือกไฟล์รูปลายเซ็น","warning");return}const O=o.querySelector("#qr-sig-upload");O.disabled=!0,O.textContent="กำลังอัปโหลด...";try{const u=await bs(S);await kt("qrIssuerSignatureUrl",u),e={...e,url:u},t(e),d(u),T("อัปโหลดลายเซ็นแล้ว ✅","success")}catch(u){T("อัปโหลดไม่สำเร็จ: "+ke(u),"error")}finally{O.disabled=!1,O.textContent="อัปโหลด"}})}async function fa(e,{teacher:t,cols:o,showCode:d,showSeat:_,showRoom:S,qrReissueDoneMessage:O,qrReissueFee:f="5",qrIssuer:u=null}){var c,a,v,D,W,Y;if(!e||e.dataset.loaded)return;e.dataset.loaded="1";const N=!t;e.innerHTML=`
    <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-3">
      <div>
        <h4 class="font-bold text-gray-800 text-sm">🙋 คำขอทำบัตร QR Code ใหม่จากนักเรียน</h4>
        <p class="text-xs text-gray-400 mt-0.5">กด "ทำเสร็จแล้ว" เพื่อพิมพ์บัตรและบันทึกเข้าประวัติ หรือติ๊กเลือกหลายคนแล้วทำพร้อมกันได้ แล้วทำเครื่องหมายเมื่อนักเรียนมารับ/ชำระค่าปรับ</p>
      </div>
      <input id="qr-requests-search" type="search"
        class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-500 transition"
        placeholder="ค้นหาชื่อ รหัส หรือห้อง..." />
      <label class="flex items-center gap-2 text-xs text-gray-500 px-1 select-none">
        <input type="checkbox" id="qr-requests-select-all" class="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500">
        เลือกทั้งหมด (ที่ยังไม่ทำ)
      </label>
      <div id="qr-requests-bulk-bar" class="hidden sticky top-0 z-10 flex items-center justify-between gap-2 bg-indigo-50 border border-indigo-200 rounded-xl px-3 py-2">
        <span id="qr-requests-bulk-count" class="text-xs font-bold text-indigo-700"></span>
        <button type="button" id="qr-requests-bulk-fulfill" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] flex-shrink-0">🖨️ ทำเสร็จแล้วพร้อมกัน</button>
      </div>
      <div id="qr-requests-list" class="bg-gray-50/50 rounded-2xl px-3">
        <p class="text-xs text-gray-400 text-center py-6">กำลังโหลด...</p>
      </div>
    </div>
    ${N?`
    <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-3 mt-6">
      <div>
        <h4 class="font-bold text-gray-800 text-sm">👥 มอบสิทธิ์ครูจัดการหน้านี้</h4>
        <p class="text-xs text-gray-400 mt-0.5">ครูที่ได้รับสิทธิ์จะเห็นเมนู "พิมพ์/คำขอ QR Code" เหมือนแอดมิน และได้รับแจ้งเตือนคำขอใหม่ด้วย</p>
      </div>
      <div class="flex gap-2">
        <input id="qr-manager-search" type="search"
          class="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-500 transition"
          placeholder="ค้นหาชื่อหรือรหัสครู..." />
      </div>
      <div id="qr-manager-search-results" class="hidden border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100"></div>
      <div id="qr-manager-list" class="pt-2 border-t border-gray-100"><p class="text-xs text-gray-400 text-center py-4">กำลังโหลด...</p></div>
    </div>`:""}
  `;let R=[],V="";const C=new Set,p=()=>{const s=e.querySelector("#qr-requests-bulk-bar"),l=e.querySelector("#qr-requests-bulk-count");if(!s||!l)return;C.size>0?(s.classList.remove("hidden"),l.textContent=`เลือกไว้ ${C.size} คน`):s.classList.add("hidden");const r=R.filter(E=>!E.printed_at).map(E=>E.id),h=e.querySelector("#qr-requests-select-all");h&&(h.checked=r.length>0&&r.every(E=>C.has(E)))},j=()=>{const s=e.querySelector("#qr-requests-list");if(!s)return;const l=V.trim().toLowerCase(),r=l?R.filter(Q=>{const n=Q.students||{};return String(n.full_name||"").toLowerCase().includes(l)||String(n.student_code||"").toLowerCase().includes(l)||String(n.main_room||"").toLowerCase().includes(l)}):R,h=r.filter(Q=>!Q.printed_at),E=r.filter(Q=>Q.printed_at);for(const Q of[...C])h.some(n=>n.id===Q)||C.delete(Q);const Z=(Q,n)=>{var U,H,i;return`
      <div class="py-3 flex items-start gap-2 ${n?"bg-amber-50/60 -mx-3 px-3 rounded-xl":""}">
        ${n?`<input type="checkbox" data-select-id="${Q.id}" class="mt-1 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 flex-shrink-0" ${C.has(Q.id)?"checked":""}>`:'<span class="w-3.5 flex-shrink-0"></span>'}
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between gap-3 flex-wrap">
            <div class="min-w-0">
              <p class="font-bold text-gray-700 text-xs truncate">${x(((U=Q.students)==null?void 0:U.full_name)||"-")} <span class="font-normal text-gray-400">(${x(((H=Q.students)==null?void 0:H.student_code)||"-")})</span></p>
              <p class="text-gray-400 text-[11px] mt-0.5">ห้อง ${x(((i=Q.students)==null?void 0:i.main_room)||"-")} · แจ้งเมื่อ ${new Date(Q.requested_at).toLocaleString("th-TH",{day:"numeric",month:"short",year:"2-digit",hour:"2-digit",minute:"2-digit"})}</p>
            </div>
            ${n?"":'<span class="text-[11px] font-bold text-emerald-600 flex-shrink-0">✅ ทำเสร็จแล้ว</span>'}
          </div>
          <div class="flex flex-wrap gap-1.5 mt-2">
            ${n?`<button type="button" data-action="fulfill" data-id="${Q.id}" class="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px]">🖨️ ทำเสร็จแล้ว (พิมพ์บัตร)</button>`:""}
            ${Q.printed_at?`<button type="button" data-action="toggle-pickup" data-id="${Q.id}" class="px-2.5 py-1.5 rounded-lg font-bold text-[11px] border ${Q.picked_up_at?"bg-emerald-50 border-emerald-200 text-emerald-700":"bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-50"}">🤝 ${Q.picked_up_at?"รับ QR Code แล้ว":"ยืนยันรับ QR Code แล้ว"}</button>`:""}
            <button type="button" data-action="toggle-fine" data-id="${Q.id}" class="px-2.5 py-1.5 rounded-lg font-bold text-[11px] border ${Q.fine_paid_at?"bg-emerald-50 border-emerald-200 text-emerald-700":"bg-white border-gray-200 text-gray-500 hover:bg-gray-50"}">💰 ${Q.fine_paid_at?"ชำระค่าปรับแล้ว":"ชำระค่าปรับหรือยัง"}</button>
            <button type="button" data-action="delete" data-id="${Q.id}" class="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px]">🗑️ ลบ</button>
          </div>
        </div>
      </div>`};s.innerHTML=r.length?`<div class="divide-y divide-gray-100">${[...h,...E].map(Q=>Z(Q,!Q.printed_at)).join("")}</div>`:`
      <p class="text-xs text-gray-400 text-center py-6">${R.length?"ไม่พบรายการที่ค้นหา":"ยังไม่มีคำขอจากนักเรียน"}</p>
    `,p()},G=async()=>{const s=e.querySelector("#qr-requests-list");s&&(s.innerHTML='<p class="text-xs text-gray-400 text-center py-6">กำลังโหลด...</p>');try{R=await Gs({limit:500}),j()}catch(l){console.error("Failed to load QR reissue requests:",l),s&&(s.innerHTML='<p class="text-xs text-red-400 text-center py-6">โหลดรายการไม่สำเร็จ</p>')}},X=s=>{var E,Z;const l=R.find(Q=>Q.id===s);if(!((E=l==null?void 0:l.students)!=null&&E.id)){T("ไม่พบข้อมูลนักเรียนสำหรับคำขอนี้","warning");return}(Z=document.getElementById("qr-fulfill-modal"))==null||Z.remove();let r=parseInt(localStorage.getItem("qr_print_individual_repeat")||"4");(!Number.isFinite(r)||r<1)&&(r=4);const h=document.createElement("div");h.id="qr-fulfill-modal",h.className="fixed inset-0 z-[220] flex items-center justify-center p-4 bg-black/50",h.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-4">
        <div>
          <p class="font-bold text-gray-800 text-sm">🖨️ ทำบัตร QR Code ให้ ${x(l.students.full_name||"-")}</p>
          <p class="text-xs text-gray-400 mt-0.5">รหัส ${x(l.students.student_code||"-")} · ห้อง ${x(l.students.main_room||"-")}</p>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">เหตุผล</label>
          <select id="qr-fulfill-reason" class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-500">
            <option value="ทำหาย" selected>ทำหาย</option>
            <option value="ชำรุด">ชำรุด</option>
            <option value="อื่นๆ">อื่นๆ</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">จำนวนซ้ำ (ใบ)</label>
          <input id="qr-fulfill-repeat" type="number" min="1" max="40" value="${r}" class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-500" />
        </div>
        <div class="flex gap-2 pt-1">
          <button id="qr-fulfill-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="qr-fulfill-ok" class="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold">🖨️ พิมพ์ + บันทึก</button>
        </div>
      </div>`,document.body.appendChild(h),h.addEventListener("click",Q=>{Q.target===h&&h.remove()}),h.querySelector("#qr-fulfill-cancel").addEventListener("click",()=>h.remove()),h.querySelector("#qr-fulfill-ok").addEventListener("click",async()=>{const Q=h.querySelector("#qr-fulfill-reason").value,n=Math.max(1,Math.min(40,parseInt(h.querySelector("#qr-fulfill-repeat").value)||1));localStorage.setItem("qr_print_individual_repeat",String(n));const U=h.querySelector("#qr-fulfill-ok");U.disabled=!0,U.textContent="กำลังดำเนินการ...";try{const H=await ms({requestId:s,studentId:l.students.id,teacherId:(t==null?void 0:t.id)??null,reason:Q,feedbackId:l.feedback_id,message:O}),i=Array.from({length:n},(g,M)=>({id:l.students.id,full_name:l.students.full_name,student_code:l.students.student_code,seat_no:null,_roomName:l.students.main_room,_print_copy:M+1}));await et([{className:"รายบุคคล",countLabel:`${n} ใบ`,students:i,hideHeader:!0}],o,d,_,S,[]),h.remove(),T("ทำเสร็จแล้ว บันทึกเข้าประวัติ + แจ้งนักเรียนแล้ว ✅","success"),await G(),H&&await ts(1)&&await et([],o,d,_,S,[H],f,u)}catch(H){U.disabled=!1,U.textContent="🖨️ พิมพ์ + บันทึก",T("บันทึกไม่สำเร็จ: "+ke(H),"error")}})},ae=()=>{var h;const s=R.filter(E=>{var Z;return C.has(E.id)&&((Z=E.students)==null?void 0:Z.id)});if(!s.length)return;(h=document.getElementById("qr-fulfill-modal"))==null||h.remove();let l=parseInt(localStorage.getItem("qr_print_individual_repeat")||"4");(!Number.isFinite(l)||l<1)&&(l=4);const r=document.createElement("div");r.id="qr-fulfill-modal",r.className="fixed inset-0 z-[220] flex items-center justify-center p-4 bg-black/50",r.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-4">
        <div>
          <p class="font-bold text-gray-800 text-sm">🖨️ ทำบัตร QR Code ให้ ${s.length} คนพร้อมกัน</p>
          <p class="text-xs text-gray-400 mt-0.5">${s.map(E=>x(E.students.full_name||"-")).join(", ")}</p>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">เหตุผล (ใช้ร่วมกันทุกคน)</label>
          <select id="qr-fulfill-reason" class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-500">
            <option value="ทำหาย" selected>ทำหาย</option>
            <option value="ชำรุด">ชำรุด</option>
            <option value="อื่นๆ">อื่นๆ</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">จำนวนซ้ำต่อคน (ใบ)</label>
          <input id="qr-fulfill-repeat" type="number" min="1" max="40" value="${l}" class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-500" />
        </div>
        <div class="flex gap-2 pt-1">
          <button id="qr-fulfill-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
          <button id="qr-fulfill-ok" class="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold">🖨️ พิมพ์ + บันทึกทั้งหมด</button>
        </div>
      </div>`,document.body.appendChild(r),r.addEventListener("click",E=>{E.target===r&&r.remove()}),r.querySelector("#qr-fulfill-cancel").addEventListener("click",()=>r.remove()),r.querySelector("#qr-fulfill-ok").addEventListener("click",async()=>{const E=r.querySelector("#qr-fulfill-reason").value,Z=Math.max(1,Math.min(40,parseInt(r.querySelector("#qr-fulfill-repeat").value)||1));localStorage.setItem("qr_print_individual_repeat",String(Z));const Q=r.querySelector("#qr-fulfill-ok");Q.disabled=!0,Q.textContent="กำลังดำเนินการ...";try{const n=await Promise.all(s.map(H=>ms({requestId:H.id,studentId:H.students.id,teacherId:(t==null?void 0:t.id)??null,reason:E,feedbackId:H.feedback_id,message:O}))),U=s.flatMap(H=>Array.from({length:Z},(i,g)=>({id:H.students.id,full_name:H.students.full_name,student_code:H.students.student_code,seat_no:null,_roomName:H.students.main_room,_print_copy:g+1})));await et([{className:"คำขอทำบัตรใหม่ (หลายคน)",countLabel:`${s.length} คน · ${U.length} ใบ`,students:U,hideHeader:!0}],o,d,_,S,[]),r.remove(),C.clear(),T(`ทำเสร็จแล้ว ${s.length} คน บันทึกเข้าประวัติ + แจ้งนักเรียนทุกคนแล้ว ✅`,"success"),await G(),n.length&&await ts(n.length)&&await et([],o,d,_,S,n,f,u)}catch(n){Q.disabled=!1,Q.textContent="🖨️ พิมพ์ + บันทึกทั้งหมด",T("บันทึกไม่สำเร็จ: "+ke(n),"error")}})},te=async(s,l)=>{const r=R.find(E=>E.id===s),h=r!=null&&r[l]?null:new Date().toISOString();try{await Qn(s,l,h),r[l]=h,j(),l==="picked_up_at"&&T(h?"ยืนยันรับ QR Code แล้ว ปิดการแจ้งเตือนของนักเรียนแล้ว":"ยกเลิกการยืนยันรับ QR Code แล้ว","success")}catch(E){T("บันทึกไม่สำเร็จ: "+ke(E),"error")}},ce=async s=>{if(confirm("ลบคำขอนี้?"))try{await Un(s),R=R.filter(l=>l.id!==s),j(),T("ลบแล้ว","success")}catch(l){T("ลบไม่สำเร็จ: "+ke(l),"error")}};if((c=e.querySelector("#qr-requests-search"))==null||c.addEventListener("input",s=>{V=s.target.value,j()}),(a=e.querySelector("#qr-requests-list"))==null||a.addEventListener("click",s=>{const l=s.target.closest("[data-action]");if(!l)return;const r=parseInt(l.dataset.id);l.dataset.action==="fulfill"?X(r):l.dataset.action==="toggle-pickup"?te(r,"picked_up_at"):l.dataset.action==="toggle-fine"?te(r,"fine_paid_at"):l.dataset.action==="delete"&&ce(r)}),(v=e.querySelector("#qr-requests-list"))==null||v.addEventListener("change",s=>{const l=s.target.closest("[data-select-id]");if(!l)return;const r=parseInt(l.dataset.selectId);l.checked?C.add(r):C.delete(r),p()}),(D=e.querySelector("#qr-requests-select-all"))==null||D.addEventListener("change",s=>{const l=R.filter(r=>!r.printed_at).map(r=>r.id);s.target.checked?l.forEach(r=>C.add(r)):l.forEach(r=>C.delete(r)),j()}),(W=e.querySelector("#qr-requests-bulk-fulfill"))==null||W.addEventListener("click",()=>ae()),G(),!N)return;let I=[];const y=()=>{const s=e.querySelector("#qr-manager-list");s&&(s.innerHTML=I.length?I.map(l=>{var r,h;return`
      <div class="flex items-center justify-between gap-2 py-2 text-xs">
        <span class="font-semibold text-gray-700">${x(((r=l.teachers)==null?void 0:r.full_name)||"-")} <span class="font-normal text-gray-400">(${x(((h=l.teachers)==null?void 0:h.teacher_code)||"-")})</span></span>
        <button type="button" data-revoke="${l.profile_id}" class="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold text-[11px]">ยกเลิกสิทธิ์</button>
      </div>`}).join(""):`
      <p class="text-xs text-gray-400 text-center py-4">ยังไม่มีครูที่ได้รับสิทธิ์</p>
    `)},m=async()=>{try{I=await Wn(),y()}catch{const s=e.querySelector("#qr-manager-list");s&&(s.innerHTML='<p class="text-xs text-red-400 text-center py-4">โหลดไม่สำเร็จ</p>')}};(Y=e.querySelector("#qr-manager-list"))==null||Y.addEventListener("click",async s=>{const l=s.target.closest("[data-revoke]");if(l)try{await On(l.dataset.revoke),await m(),T("ยกเลิกสิทธิ์แล้ว","success")}catch(r){T("ยกเลิกไม่สำเร็จ: "+ke(r),"error")}});const P=e.querySelector("#qr-manager-search"),L=e.querySelector("#qr-manager-search-results");let q=null;P==null||P.addEventListener("input",()=>{clearTimeout(q);const s=P.value.trim();if(!s){L.classList.add("hidden"),L.innerHTML="";return}q=setTimeout(async()=>{try{const l=await Hn(s);L.classList.toggle("hidden",!l.length),L.innerHTML=l.map(r=>`
          <button type="button" data-grant="${r.profile_id}" data-name="${x(r.full_name)}" class="w-full flex items-center justify-between gap-2 px-3 py-2 text-xs hover:bg-gray-50 text-left">
            <span class="font-semibold text-gray-700">${x(r.full_name)} <span class="font-normal text-gray-400">(${x(r.teacher_code||"-")})</span></span>
            <span class="text-indigo-600 font-bold">+ มอบสิทธิ์</span>
          </button>`).join("")}catch{}},300)}),L==null||L.addEventListener("click",async s=>{const l=s.target.closest("[data-grant]");if(l)try{await Dn(l.dataset.grant),P.value="",L.classList.add("hidden"),L.innerHTML="",await m(),T(`มอบสิทธิ์ให้ ${l.dataset.name} แล้ว ✅`,"success")}catch(r){T("มอบสิทธิ์ไม่สำเร็จ: "+ke(r),"error")}}),m()}const Aa=Object.freeze(Object.defineProperty({__proto__:null,_openRandomPickerModal:an,openClassPromptGenModal:ra,renderAnnouncementsView:pa,renderAttendance:xo,renderAttendanceGrid:as,renderClassDetail:is,renderCourseDocLangConfig:ua,renderGrades:po,renderGradesGrid:os,renderLifeSkillScore:go,renderMyClasses:Je,renderPrayerScore:bo,renderReadingScore:fo,renderRequests:mo,renderSchedule:la,renderScheduleBuilder:da,renderScheduleGrid:ut,renderStudentQRPrint:ma},Symbol.toStringTag,{value:"Module"}));export{an as _,ua as a,To as b,Mo as c,Io as d,is as e,pa as f,Je as g,la as h,da as i,ra as j,$t as k,Yo as o,ut as r,Aa as t};
