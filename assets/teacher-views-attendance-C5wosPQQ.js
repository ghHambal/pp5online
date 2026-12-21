const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/api-BBfYwJPH.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/student-views-BsIbLJHf.js","assets/ui-D2xtpMx_.js","assets/score-display-EKXBehKd.js","assets/student-api-C7Fv412H.js","assets/assignment-annotations-api-Y9qfMpYa.js","assets/teacher-views-utils-7AywJzCq.js","assets/student-leave-api-B0soX194.js","assets/student-leave-proof-viewer-CLeWY8s4.js","assets/student-password-reset-api-Ath5foA7.js","assets/theme-D09NJWAW.js","assets/quiz-api-D0bxCbKl.js","assets/leave-time-CrS9gT63.js","assets/storage-CuUjCgvI.js","assets/browser-JP79f-a9.js","assets/regrade-menu-window-DuuFB9GJ.js","assets/certificate-engine-Bn4Xdc-e.js","assets/print-overlay-BVfxEd6n.js","assets/academic-term-switcher-ZxlugAbI.js","assets/prayer-face.js_v_10.22-BmSEMyIq.js","assets/student-council-qr-scanner.js_v_10.22-DvOhEYli.js","assets/scan-methods-_XCMfEFx.js"])))=>i.map(i=>d[i]);
import{a as z,h as je,g as ne,_ as pe,n as rt}from"./ui-D2xtpMx_.js";import{cM as we,c as _e,cH as ot,cb as he,bU as Ve,cN as De,cO as We,cP as Ke,cQ as lt,af as Ue,cR as Ye,cS as dt,cT as it,cU as Oe,cL as Le,b as Se,cV as ct,cW as ut,cX as xt,cY as pt,cZ as He,c_ as mt,b4 as bt,c3 as Je,c$ as gt,bE as ft,d0 as yt,b8 as ht,d1 as vt,d2 as wt,d3 as $t,d4 as Ge}from"./api-BBfYwJPH.js";import{s as me}from"./supabase-BV-W2lsh.js";import{b as Ee}from"./browser-JP79f-a9.js";import{f as kt}from"./leave-time-CrS9gT63.js";import{_htmlEsc as G,_fmtDate as ue,ATT_STATUS as ce,setActiveNav as be,setTitle as ge,setContent as oe,_generateSessions as ve,ATT_CYCLE as Ce,applyReadingGradesFromConfig as _t,_dateInputValue as Ze,_readingGrade as St}from"./teacher-views-utils-7AywJzCq.js";import{o as Lt}from"./student-face-scan-BWOquq1n.js";import{a as Et}from"./scan-methods-_XCMfEFx.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";import"./prayer-face-DVBpGE1n.js";const Pe=Object.keys(ce);function Ct({classData:t,students:r,sessions:d,holidaySet:w,attMap:x,saveClassId:v,saveSessN:j,onSaved:q}){var _;const C=d.filter(c=>!w.has(c.ds));if(!C.length){z("ไม่มีคาบที่ใช้เช็คชื่อได้ในห้องนี้","warning");return}const a=document.createElement("div");a.className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-3 sm:p-5",a.innerHTML=`
    <section class="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[94vh] flex flex-col overflow-hidden">
      <header class="px-5 py-4 border-b flex items-start justify-between gap-4">
        <div><h2 class="text-xl font-bold text-gray-900">🤖 ช่วยเช็คชื่อด้วย AI</h2>
          <p class="text-sm text-gray-500 mt-1">เลือกหลายคาบและนักเรียน → คัดลอกคำสั่งไปให้ AI → วางผลเพื่อตรวจรายคนก่อนบันทึก</p></div>
        <button type="button" data-close class="text-gray-500 hover:text-gray-800 text-2xl leading-none" aria-label="ปิด">×</button>
      </header>
      <div class="p-5 overflow-y-auto space-y-5">
        <section>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 class="font-semibold text-gray-700">เลือกคาบเรียน <span data-session-count class="text-gray-400 font-normal"></span></h3>
            <div class="flex gap-3 text-sm"><button type="button" data-session-all class="text-emerald-700 font-semibold">เลือกทุกคาบ</button><button type="button" data-session-none class="text-gray-500">ล้างที่เลือก</button></div>
          </div>
          <div data-sessions class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1 max-h-40 overflow-y-auto rounded-lg border p-3">
            ${C.map((c,e)=>`<label class="flex items-center gap-2 py-1 text-sm"><input data-session type="checkbox" value="${c.n}" ${e===0?"checked":""} class="rounded text-emerald-600"><span>คาบ ${c.n} · ${G(ue(c.date))} (${G(c.ds)})</span></label>`).join("")}
          </div>
          <div class="text-sm text-gray-500 mt-2">${G(((_=t.master_subjects)==null?void 0:_.subject_name)??"วิชา")} · ${G(t.class_name??"")}</div>
        </section>

        <section>
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-semibold text-gray-800">เลือกนักเรียน <span data-count class="text-gray-400 font-normal"></span></h3>
            <div class="flex gap-3 text-sm"><button type="button" data-select-all class="text-emerald-700 font-semibold">เลือกทั้งหมด</button><button type="button" data-select-none class="text-gray-500">ล้างที่เลือก</button></div>
          </div>
          <div data-roster class="grid sm:grid-cols-2 gap-x-5 gap-y-1 max-h-44 overflow-y-auto rounded-lg border p-3">
            ${r.map(c=>`<label class="flex items-center gap-2 py-1 text-sm"><input data-student type="checkbox" value="${G(c.id)}" checked class="rounded text-emerald-600"><span>${G(c.student_code??"")} · ${G(c.full_name??"")}</span></label>`).join("")}
          </div>
        </section>

        <label class="block text-sm font-semibold text-gray-700">ข้อมูลที่ใช้ประกอบการเช็คชื่อ
          <textarea data-evidence rows="3" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 font-normal" placeholder="เช่น จากภาพใบเช็คชื่อที่แนบให้ AI: เครื่องหมาย ✓ คือมา, ข คือขาด, ส คือสาย"></textarea>
        </label>
        <div class="flex flex-wrap items-center gap-3">
          <button type="button" data-copy-prompt class="rounded-lg bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 font-semibold">✨ คัดลอกคำสั่งให้ AI</button>
          <span class="text-xs text-gray-500">นำคำสั่งไปใช้กับ AI พร้อมแนบหลักฐาน แล้วขอผลเป็น JSON ตามรูปแบบที่ระบุ</span>
        </div>
        <textarea data-prompt readonly rows="5" class="hidden w-full rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 font-mono text-xs"></textarea>
        <label class="block text-sm font-semibold text-gray-700">วางผลจากกล่องโค้ด AI (JSON)
          <textarea data-json rows="5" class="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 font-mono text-sm" placeholder='&#96;&#96;&#96;json&#10;[{"student_code":"26056","session_number":1,"status":"present"}]&#10;&#96;&#96;&#96;'></textarea>
        </label>
        <div class="flex items-center gap-3">
          <button type="button" data-preview class="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 font-semibold">🔎 ตรวจผลและแสดงตัวอย่าง</button>
          <span data-error class="text-sm text-red-600"></span>
        </div>
        <section data-preview-panel class="hidden space-y-3">
          <div class="flex flex-wrap justify-between items-center gap-2"><h3 class="font-bold text-gray-800">ตัวอย่างสถานะรายคน</h3><span data-preview-summary class="text-sm text-gray-500"></span></div>
          <div class="max-h-72 overflow-auto border rounded-lg">
            <table class="w-full text-sm"><thead class="sticky top-0 bg-gray-100"><tr><th class="p-2">คาบ / วันที่</th><th class="p-2 text-left">รหัส / ชื่อ</th><th class="p-2">สถานะเดิม</th><th class="p-2">สถานะที่จะบันทึก</th></tr></thead><tbody data-preview-rows></tbody></table>
          </div>
          <label data-overwrite-row class="hidden flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900"><input data-overwrite type="checkbox" class="mt-0.5"><span>อนุญาตเขียนทับสถานะเดิมในคาบที่เลือก เฉพาะรายการที่ครูเลือกสถานะใหม่</span></label>
        </section>
      </div>
      <footer class="px-5 py-4 border-t flex justify-end gap-2">
        <button type="button" data-close class="px-4 py-2 rounded-lg border text-gray-600">ปิด</button>
        <button type="button" data-save disabled class="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold disabled:opacity-40">ตรวจและบันทึกเช็คชื่อ</button>
      </footer>
    </section>`,document.body.append(a);const i=c=>a.querySelector(c),S=()=>[...a.querySelectorAll("[data-student]")],O=()=>[...a.querySelectorAll("[data-session]")],L=()=>O().filter(c=>c.checked).map(c=>C.find(e=>e.n===Number(c.value))).filter(Boolean),I=()=>S().filter(c=>c.checked).map(c=>r.find(e=>String(e.id)===c.value)).filter(Boolean),m=()=>{i("[data-count]").textContent=`(${I().length}/${r.length} คน)`},u=()=>{i("[data-session-count]").textContent=`(${L().length}/${C.length} คาบ)`},p=()=>{i("[data-preview-panel]").classList.add("hidden"),i("[data-save]").disabled=!0},y=()=>a.remove();a.querySelectorAll("[data-close]").forEach(c=>c.addEventListener("click",y)),a.addEventListener("click",c=>{c.target===a&&y()}),S().forEach(c=>c.addEventListener("change",()=>{m(),p()})),i("[data-select-all]").addEventListener("click",()=>{S().forEach(c=>{c.checked=!0}),m(),p()}),i("[data-select-none]").addEventListener("click",()=>{S().forEach(c=>{c.checked=!1}),m(),p()}),O().forEach(c=>c.addEventListener("change",()=>{u(),p()})),i("[data-session-all]").addEventListener("click",()=>{O().forEach(c=>{c.checked=!0}),u(),p()}),i("[data-session-none]").addEventListener("click",()=>{O().forEach(c=>{c.checked=!1}),u(),p()}),i("[data-json]").addEventListener("input",p),m(),u(),i("[data-copy-prompt]").addEventListener("click",async()=>{var E;const c=I(),e=L();if(!c.length){z("เลือกนักเรียนอย่างน้อย 1 คนก่อน","warning");return}if(!e.length){z("เลือกคาบเรียนอย่างน้อย 1 คาบก่อน","warning");return}const l=c.map(o=>String(o.student_code??""));if(new Set(l).size!==l.length||l.some(o=>!o)){z("รหัสนักเรียนว่างหรือซ้ำ ทำให้ AI ระบุคนไม่ชัดเจน","error");return}const h=i("[data-evidence]").value.trim(),b=c.map(o=>({student_code:String(o.student_code??""),name:o.full_name??""})),R=e.map(o=>({session_number:o.n,date:o.ds})),A="`".repeat(3),Q=`ช่วยประเมินสถานะการเข้าเรียนจากหลักฐานที่แนบ โดยใช้ข้อมูลประกอบต่อไปนี้เท่านั้น: ${h||"(ครูจะให้คำอธิบายพร้อมหลักฐาน โดยระบุให้ชัดว่าหลักฐานตรงกับวันหรือคาบใด)"}
วิชา: ${((E=t.master_subjects)==null?void 0:E.subject_name)??""} ห้อง: ${t.class_name??""}
คาบที่ต้องประเมิน:
${JSON.stringify(R,null,2)}
รายชื่อนักเรียนที่ต้องประเมิน:
${JSON.stringify(b,null,2)}

คืนคำตอบเป็น JSON array เท่านั้น หนึ่งรายการต่อรหัสนักเรียนและคาบ ในรูปแบบ [{"student_code":"รหัส","session_number":1,"status":"present"}] โดย session_number ต้องเป็นเลขคาบจากรายการที่เลือก ใช้ status ได้เฉพาะ present=มา, absent=ขาด, late=สาย, excused=ลากิจ, sick=ป่วย; ถ้าหลักฐานระบุไม่ได้ให้ใช้ null ห้ามเดาหรืออนุมาน ห้ามใส่รหัสหรือคาบนอกบัญชีที่ให้มา

บังคับรูปแบบคำตอบ: ใส่ JSON ทั้งหมดไว้ใน Markdown code block ที่เปิดด้วย ${A}json และปิดด้วย ${A} เท่านั้น ห้ามมีข้อความ คำอธิบาย หรืออักขระใดอยู่นอก code block ตัวอย่าง:
${A}json
[{"student_code":"26056","session_number":1,"status":"present"}]
${A}`;try{await navigator.clipboard.writeText(Q),z("คัดลอกคำสั่งแล้ว แนบหลักฐานให้ AI และขอคำตอบเป็น JSON ได้เลย","success")}catch{i("[data-prompt]").value=Q,i("[data-prompt]").classList.remove("hidden"),i("[data-prompt]").focus(),i("[data-prompt]").select(),z("คัดลอกคำสั่งจากช่องสีม่วงด้วยตนเอง แล้วนำไปให้ AI","warning")}}),i("[data-preview]").addEventListener("click",()=>{const c=i("[data-error]");c.textContent="",i("[data-save]").disabled=!0,i("[data-preview-panel]").classList.add("hidden");const e=I();if(!e.length){c.textContent="เลือกนักเรียนอย่างน้อย 1 คน";return}const l=L();if(!l.length){c.textContent="เลือกคาบเรียนอย่างน้อย 1 คาบ";return}const h=e.map(g=>String(g.student_code??""));if(h.some(g=>!g)||new Set(h).size!==h.length){c.textContent="รายชื่อที่เลือกมีรหัสว่างหรือซ้ำ จึงแยกผลรายคนไม่ได้";return}let b;try{const g=i("[data-json]").value.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");b=JSON.parse(g)}catch{c.textContent="JSON ไม่ถูกต้อง กรุณาตรวจรูปแบบแล้วลองใหม่";return}if(!Array.isArray(b)){c.textContent="ผลลัพธ์ต้องเป็น JSON array";return}const R=new Map(e.map(g=>[String(g.student_code??""),g])),A=new Map(l.map(g=>[g.n,g])),Q=new Map,E=[];if(b.forEach(g=>{const T=String((g==null?void 0:g.student_code)??""),s=Number(g==null?void 0:g.session_number),n=A.get(s),f=`${s}::${T}`;if(!R.has(T)){E.push(`ไม่พบรหัส ${T||"(ว่าง)"}`);return}if(!n){E.push(`คาบ ${(g==null?void 0:g.session_number)??"(ว่าง)"} ไม่ได้เลือกหรือไม่มีในห้อง`);return}if(Q.has(f)){E.push(`รหัส ${T} คาบ ${s} ซ้ำ`);return}if(g.status!==null&&g.status!==""&&!Pe.includes(g.status)){E.push(`สถานะของ ${T} ไม่ถูกต้อง`);return}Q.set(f,{status:g.status||null,session:n})}),E.length){c.textContent=E.slice(0,3).join(" · ");return}if(!b.length){c.textContent="ไม่พบผลประเมิน";return}const o=l.flatMap(g=>e.map(T=>{var M;const s=String(T.student_code??""),n=`${g.n}::${s}`,f=Q.get(n);return{student:T,session:g,key:n,proposed:(f==null?void 0:f.status)??null,hasResult:Q.has(n),current:((M=x[T.id])==null?void 0:M[g.n])??null}})),$=o.map(g=>{var F;const{student:T,session:s,key:n,proposed:f,hasResult:M,current:V}=g,Y=V?`${((F=ce[V])==null?void 0:F.label)??V} (${V})`:"ยังไม่บันทึก",H=f??"";return`<tr class="border-t"><td class="p-2 text-center whitespace-nowrap">คาบ ${s.n}<br><span class="text-xs text-gray-500">${G(s.ds)}</span></td><td class="p-2">${G(T.student_code??"")} · ${G(T.full_name??"")}</td><td class="p-2 text-center">${G(Y)}</td><td class="p-2"><select data-proposal data-code="${G(T.student_code??"")}" data-session-number="${s.n}" class="w-full rounded border border-gray-300 px-2 py-1"><option value="">ไม่เปลี่ยนแปลง${M?" (AI ระบุไม่ชัด)":" (ไม่มีผลจาก AI)"}</option>${Pe.map(P=>`<option value="${P}" ${H===P?"selected":""}>${ce[P].label} · ${P}</option>`).join("")}</select></td></tr>`}).join("");i("[data-preview-rows]").innerHTML=$,i("[data-preview-summary]").textContent=`${l.length} คาบ · ${e.length} คน · ได้ผล ${Q.size}/${o.length} รายการ · ไม่มีผล/ไม่ชัดเจนจะไม่เปลี่ยนข้อมูลเดิม`;const k=o.some(g=>g.current!=null);i("[data-overwrite-row]").classList.toggle("hidden",!k),i("[data-overwrite]").checked=!1,i("[data-preview-panel]").classList.remove("hidden"),i("[data-save]").disabled=!0;const B=()=>{const g=[...a.querySelectorAll("[data-proposal]")].some(T=>{var n;const s=R.get(T.dataset.code);return T.value&&T.value!==(((n=x[s==null?void 0:s.id])==null?void 0:n[Number(T.dataset.sessionNumber)])??"")});i("[data-save]").disabled=!g};a.querySelectorAll("[data-proposal]").forEach(g=>g.addEventListener("change",B)),i("[data-overwrite]").addEventListener("change",B),B()}),i("[data-save]").addEventListener("click",async()=>{const c=I(),e=new Map(c.map(R=>[String(R.student_code??""),R])),l=[...a.querySelectorAll("[data-proposal]")].map(R=>{var o;const A=e.get(R.dataset.code),Q=C.find($=>$.n===Number(R.dataset.sessionNumber));if(!A||!Q)return null;const E=((o=x[A.id])==null?void 0:o[Q.n])??null;return R.value&&R.value!==E?{student:A,session:Q,status:R.value,current:E}:null}).filter(Boolean);if(!l.length){z("ไม่มีสถานะใหม่ที่ต้องบันทึก","warning");return}const h=l.filter(R=>R.current);if(h.length&&!i("[data-overwrite]").checked){z("มีสถานะเดิม กรุณาติ๊กอนุญาตเขียนทับก่อนบันทึก","warning");return}if(await je({title:"ตรวจยืนยันการบันทึกเช็คชื่อ",message:`จะบันทึก ${l.length} รายการ ใน ${new Set(l.map(R=>R.session.n)).size} คาบ${h.length?` และเขียนทับสถานะเดิม ${h.length} รายการ`:""}`,detail:"ระบบจะบันทึกเฉพาะสถานะที่แสดงในตัวอย่างและครูตรวจแล้ว ส่วนที่ AI ระบุไม่ชัดหรือไม่มีผลจะคงข้อมูลเดิม",confirmText:"บันทึกเช็คชื่อ"}))try{await we(l.map(R=>({class_id:v,student_id:R.student.id,session_number:j(R.session.n),check_date:R.session.ds,status:R.status}))),z(`บันทึกเช็คชื่อสำเร็จ ${l.length} คน`,"success"),y(),q==null||q()}catch(R){z("บันทึกไม่สำเร็จ: "+ne(R),"error")}})}const ke=`
  <svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 4.5 13 3H8L6.5 4.5H4A2.5 2.5 0 0 0 1.5 7v10A2.5 2.5 0 0 0 4 19.5h16A2.5 2.5 0 0 0 22.5 17V7A2.5 2.5 0 0 0 20 4.5h-5.5Z"/>
    <circle cx="12" cy="12" r="4"/>
  </svg>
`,Me=`
  <svg aria-hidden="true" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 4.5 13 3H8L6.5 4.5H4A2.5 2.5 0 0 0 1.5 7v10A2.5 2.5 0 0 0 4 19.5h16A2.5 2.5 0 0 0 22.5 17V7A2.5 2.5 0 0 0 20 4.5h-5.5Z"/>
    <circle cx="12" cy="12" r="4"/>
  </svg>
`;async function xe(t,r){var x,v,j,q,C,a,i,S;be("attendance"),ge("เช็คชื่อ","attendance");const d=r.master_subjects,w=(d==null?void 0:d.credit)??1;oe(`<div class="flex justify-center py-12 text-gray-400">
    <svg class="animate-spin h-6 w-6 text-emerald-400 mr-3" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลดข้อมูล...
  </div>`);try{const{getSystemConfig:O,getClassSessionDOWs:L}=await pe(async()=>{const{getSystemConfig:N,getClassSessionDOWs:W}=await import("./api-BBfYwJPH.js").then(U=>U.e$);return{getSystemConfig:N,getClassSessionDOWs:W}},__vite__mapDeps([0,1,2,3])),I=await O().catch(()=>({})),m=I.academicYear??I.academic_year??new Date().getFullYear()+543,u=I.semester??1,p=r.source_class_id??null,[y,_,c,e,l,h,b]=await Promise.all([Ve(r.id),De(p??r.id),We(m,u),L(r.id).catch(()=>[]),Ke(r.id).catch(()=>[]),lt(r.id,{week:"current"}).catch(()=>[]),Ue([r.id]).catch(()=>[])]),R=b.length;let A=await Ye(r.id).catch(()=>3),Q=await dt(r.id).catch(()=>2);const E=(d==null?void 0:d.subject_group)==="ACDMVOC",o=ve(r,w,e.length?e:null,E),$=new Set(c),k={};l.forEach(N=>{k[N.student_id]=N});const B={};h.forEach(N=>{B[N.student_id]=(B[N.student_id]||0)+1});const g={},T=new Map;if(p){const{getMyClasses:N}=await pe(async()=>{const{getMyClasses:J}=await import("./api-BBfYwJPH.js").then(te=>te.e$);return{getMyClasses:J}},__vite__mapDeps([0,1,2,3])),W=E&&e.length?e.length:Math.max(1,Math.round(w*2));let U=W;try{const J=E?await L(p).catch(()=>[]):[];if(J.length)U=J.length;else{const se=(await N(null).catch(()=>[])).find(ae=>Number(ae.id)===Number(p));(x=se==null?void 0:se.master_subjects)!=null&&x.credit&&(U=Math.max(1,Math.round(se.master_subjects.credit*2)))}}catch{}const D=o.length;for(let J=1;J<=D;J++){const te=Math.floor((J-1)/W),se=(J-1)%W,ae=te*U+se+1;T.set(J,ae);for(const ee of _)ee.session_number===ae&&(g[ee.student_id]||(g[ee.student_id]={}),g[ee.student_id][J]=ee.status)}}else for(const N of _)g[N.student_id]||(g[N.student_id]={}),g[N.student_id][N.session_number]=N.status;const s=p??r.id,n=N=>T.get(N)??N,f=_.filter(N=>{const W=o.find(U=>U.n===N.session_number);return W&&$.has(W.ds)}),M=38,V=160,Y="border border-gray-200 text-center text-xs select-none",H="sticky left-0 z-20 bg-white border border-gray-200",F="sticky z-20 bg-white border border-gray-200";oe(`
    <div class="flex flex-col h-screen overflow-hidden animate-fade">
      <!-- Top bar -->
      <div class="flex items-center gap-3 px-4 py-3 bg-white border-b shadow-sm flex-shrink-0">
        <button onclick="if(window._backToClasses)window._backToClasses();else window._navTo('my-classes')"
          class="text-sm text-emerald-600 hover:text-emerald-800 font-medium flex items-center gap-1">
          ← กลับ
        </button>
        <div class="flex-1 min-w-0">
          <h2 class="font-bold text-gray-800 truncate">${(d==null?void 0:d.subject_name)??"—"}</h2>
          <p class="text-xs text-gray-400">${r.class_name} · ${w} หน่วยกิต · ${o.length} คาบ/เทอม</p>
        </div>
        <div class="flex gap-2 text-xs flex-shrink-0 items-center">
          <span class="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-lg hidden sm:inline">ม=มา</span>
          <span class="px-2 py-1 bg-red-50 text-red-600 rounded-lg hidden sm:inline">ข=ขาด</span>
          <span class="px-2 py-1 bg-amber-50 text-amber-500 rounded-lg hidden sm:inline">ส=สาย</span>
          <span class="px-2 py-1 bg-blue-50 text-blue-500 rounded-lg hidden sm:inline">ก=กิจ</span>
          <span class="px-2 py-1 bg-orange-50 text-orange-500 rounded-lg hidden sm:inline">ป=ป่วย</span>
          <button id="btn-att-stats"
            class="px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-medium
                   hover:bg-indigo-700 transition flex items-center gap-1">
            📊 <span class="hidden sm:inline">สถิติ</span>
          </button>
          <button id="btn-att-check-all"
            class="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-medium
                   hover:bg-emerald-700 transition flex items-center gap-1">
            ✅ <span class="hidden sm:inline">เช็คทั้งหมด</span>
          </button>
          <button id="btn-att-ai"
            class="px-3 py-1.5 bg-violet-600 text-white rounded-lg font-medium
                   hover:bg-violet-700 transition flex items-center gap-1"
            title="ให้ AI ช่วยอ่านหลักฐาน แล้วตรวจสถานะรายคนก่อนบันทึก">
            🤖 <span class="hidden sm:inline">AI เช็คชื่อ</span>
          </button>
          <button id="btn-leave-quota"
            class="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-100 rounded-lg font-semibold
                   hover:bg-amber-100 transition flex items-center gap-1">
            🚪 <span class="hidden sm:inline">โควต้า</span> <span id="leave-quota-label">${Object.keys(k).length+R}/${A}</span>
          </button>
          <button id="btn-att-import-studentcare-bulk"
            class="px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-medium
                   hover:bg-indigo-700 transition flex items-center gap-1"
            title="นำเข้าเช็คชื่อจากระบบดูแลทีเดียวหลายวัน (ต้องกดส่งจากหน้าระบบดูแลของแต่ละวันมาก่อน)">
            📥 <span class="hidden sm:inline">ระบบดูแล (หลายวัน)</span>
          </button>
          <button id="btn-att-studentcare-help" type="button"
            class="px-2 py-1.5 text-indigo-500 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition flex items-center"
            title="วิธีติดตั้งปุ่มดึงเช็คชื่อจากระบบดูแล (ครั้งแรกเท่านั้น)">
            ❓
          </button>
        </div>
      </div>
      ${f.length>0?`
      <!-- Holiday attendance banner -->
      <div class="flex items-center justify-between gap-3 px-4 py-2 bg-red-50 border-b border-red-100 text-xs text-red-700 flex-shrink-0">
        <span>⚠️ พบข้อมูลเช็คชื่อ ${f.length} รายการในคาบที่ตรงกับวันหยุด (คอลัมน์สีแดง)</span>
        <button id="btn-clear-holiday-att"
          class="px-3 py-1.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition flex-shrink-0">
          🗑️ ลบข้อมูลนี้
        </button>
      </div>`:""}
      <!-- Saving indicator -->
      <div id="att-saving" class="hidden fixed top-16 right-4 z-50
        bg-emerald-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg">
        💾 กำลังบันทึก...
      </div>
      <!-- Grid wrapper -->
      <div class="flex-1 overflow-auto" id="att-grid-wrap">
        ${y.length?`<table class="border-collapse text-xs" style="min-width: max-content">
          <thead>
            <!-- Row 1: dates (clickable) -->
            <tr style="position:sticky;top:0;z-index:30">
              <th class="${H} bg-emerald-50/60" style="width:32px"></th>
              <th class="${F} bg-emerald-50/60" style="left:32px;width:72px"></th>
              <th class="${F} bg-emerald-50/60 text-left px-2" style="left:104px;min-width:${V}px">
                <span class="text-[10px] text-emerald-600 font-medium">✏️ กดวันที่เพื่อเช็คชื่อ</span>
              </th>
              ${o.map(N=>{const W=$.has(N.ds);return`<th class="${Y} p-0 cursor-pointer att-date-th ${W?"bg-red-100 hover:bg-red-200":"bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200"}"
                  data-open-session="${N.n}" data-date="${N.ds}"
                  style="width:${M}px;min-width:${M}px" title="คลิกเพื่อเช็คชื่อ ${N.ds}">
                  <div class="flex flex-col items-center justify-center py-1 gap-0 ${W?"text-red-400":"text-emerald-700"}">
                    <span class="text-[9px] leading-none">${W?"🔴":"✏️"}</span>
                    <span class="text-[11px] font-semibold leading-tight">${ue(N.date)}</span>
                  </div>
                </th>`}).join("")}
            </tr>
            <!-- Row 2: session numbers -->
            <tr style="position:sticky;top:24px;z-index:30">
              <th class="${H} bg-gray-100 font-semibold text-gray-500" style="width:32px">#</th>
              <th class="${F} bg-gray-100 font-semibold text-gray-500" style="left:32px;width:72px">รหัส</th>
              <th class="${F} bg-gray-100 font-semibold text-gray-500 text-left px-2"
                style="left:104px;min-width:${V}px">ชื่อ-นามสกุล</th>
              ${o.map(N=>{const W=$.has(N.ds);return`<th class="${Y} ${W?"bg-red-50 text-red-300":"bg-gray-100 text-gray-500"}"

                  style="width:${M}px;min-width:${M}px">${N.n}</th>`}).join("")}
            </tr>
          </thead>
          <tbody>
            ${y.map((N,W)=>{const U=(N.full_name??"?").charAt(0);return`<tr class="hover:bg-gray-50 transition" data-sid="${N.id}">
                <td class="${H} text-center text-gray-400" style="width:32px">${W+1}</td>
                <td class="${F} text-center font-mono text-gray-600" style="left:32px;width:72px">${N.student_code}</td>
                <td class="${F} px-2 student-name-cell cursor-pointer hover:bg-emerald-50"
                  style="left:104px;min-width:${V}px" title="คลิกดูสถิติรายบุคคล">
                  <div class="flex items-center gap-1.5 py-1">
                    ${N.image_url?`<img src="${N.image_url}" class="w-8 h-8 object-cover rounded border flex-shrink-0" />`:'<div class="w-8 h-8 rounded border bg-gray-100 flex items-center justify-center flex-shrink-0 text-sm">👤</div>'}
                    <div class="flex flex-col min-w-0">
                      <span class="text-gray-800 text-xs truncate max-w-[105px] font-semibold">${N.full_name}</span>
                      ${jt(N,k,B,Q)}
                    </div>
                  </div>
                </td>
                ${o.map(D=>{var ae;const J=((ae=g[N.id])==null?void 0:ae[D.n])??null,te=J?ce[J]:null;return`<td class="border border-gray-100 text-center cursor-pointer select-none
                    att-cell ${$.has(D.ds)?"bg-red-50":"hover:bg-gray-100"} ${te?te.bg:""}"
                    data-sid="${N.id}" data-session="${D.n}" data-date="${D.ds}"
                    style="width:${M}px;min-width:${M}px;height:32px">
                    ${te?`<span class="${te.color}">${te.label}</span>`:""}
                  </td>`}).join("")}
              </tr>`}).join("")}
          </tbody>
        </table>`:`<div class="p-16 text-center text-gray-400">
               <p class="text-4xl mb-3">👦</p>
               <p>ยังไม่มีนักเรียนในห้องนี้</p>
             </div>`}
      </div>
    </div>`);const P=document.getElementById("att-grid-wrap");if(!P)return;(v=document.getElementById("btn-att-stats"))==null||v.addEventListener("click",()=>{At(r,y,o,g,$)}),(j=document.getElementById("btn-att-check-all"))==null||j.addEventListener("click",()=>{if(!o.length){z("ห้องนี้ยังไม่มีคาบเรียนให้เช็คชื่อ","warning");return}Tt({students:y,sessions:o,attMap:g,holidaySet:$,saveClassId:s,saveSessN:n,onDone:()=>xe(t,r)})}),(q=document.getElementById("btn-att-ai"))==null||q.addEventListener("click",()=>{Ct({classData:r,students:y,sessions:o,holidaySet:$,attMap:g,saveClassId:s,saveSessN:n,onSaved:()=>xe(t,r)})});const K=()=>{qt(r,A,Q,()=>{xe(t,r)})};(C=document.getElementById("btn-leave-quota"))==null||C.addEventListener("click",K),(a=document.getElementById("btn-att-studentcare-help"))==null||a.addEventListener("click",Mt),(i=document.getElementById("btn-att-import-studentcare-bulk"))==null||i.addEventListener("click",async()=>{const N=qe(y,r);if(!N){z("หาห้องเรียนหลักของนักเรียนกลุ่มนี้ไม่เจอ","error");return}const W=nt(y,r,N),U=(window._pp5DonorTierIndex??0)>=2,D=Te(t==null?void 0:t.id,N,U);if(!D.allowed){Ie(D.claimedRoom,N);return}!U&&!D.claimedRoom&&Ae(t==null?void 0:t.id,N);let J;try{J=await it(N,W)}catch(ae){z("ดึงข้อมูลไม่สำเร็จ: "+ne(ae),"error");return}if(!J.length){z(`ยังไม่มีข้อมูลจากระบบดูแลสำหรับห้อง ${N} เลย — ไปกดส่งข้อมูลจากหน้าระบบดูแลก่อน`,"warning");return}const te={};J.forEach(ae=>{var ee;(te[ee=ae.check_date]??(te[ee]=[])).push(ae)});const se=Object.keys(te).sort().map(ae=>{const ee=o.filter(le=>le.ds===ae).map(le=>le.n),de={};te[ae].forEach(le=>{(!de[le.student_code]||le.main_room===N)&&(de[le.student_code]=le)});const ie=y.map(le=>({student:le,staged:de[le.student_code]})).filter(le=>le.staged),fe=ee.length?ie.some(({student:le})=>ee.some($e=>{var Be;return((Be=g[le.id])==null?void 0:Be[$e])!=null})):!1;return{date:ae,ns:ee,matched:ie,isHoliday:$.has(ae),hasExisting:fe}}).filter(ae=>ae.matched.length>0);if(!se.length){z("มีข้อมูลจากระบบดูแล แต่ไม่ตรงกับรหัสนักเรียนในห้องนี้เลยสักคน","error");return}Ot(se,async ae=>{const ee=[];if(ae.forEach(de=>{de.ns.forEach(ie=>{de.matched.forEach(({student:fe,staged:le})=>{ee.push({class_id:s,student_id:fe.id,session_number:n(ie),check_date:de.date,status:le.status})})})}),!!ee.length)try{await we(ee),z(`นำเข้าและบันทึกสำเร็จ ${ee.length} รายการ (${ae.length} วัน) ✅`,"success"),xe(t,r)}catch(de){z("บันทึกไม่สำเร็จ: "+ne(de),"error")}})}),P.addEventListener("click",N=>{N.target.closest(".btn-leave-quota-badge")&&K()}),(S=document.getElementById("btn-clear-holiday-att"))==null||S.addEventListener("click",async()=>{const N=[...new Set(f.map(U=>{var D;return(D=o.find(J=>J.n===U.session_number))==null?void 0:D.ds}).filter(Boolean))].sort();await je({title:"ลบข้อมูลเช็คชื่อในวันหยุด",message:`พบข้อมูลเช็คชื่อ ${f.length} รายการ ในคาบที่ตรงกับวันหยุดโรงเรียน (${N.join(", ")})`,detail:"คาบเหล่านี้ถูกล็อกไม่ให้แก้ไข ข้อมูลเก่าที่ค้างอยู่จะถูกลบออกถาวรและไม่สามารถกู้คืนได้",confirmText:"ลบข้อมูลนี้"})&&(await Promise.all(f.map(U=>Oe(r.id,U.student_id,U.session_number,null,null))),z(`ลบข้อมูลเช็คชื่อในวันหยุดเรียบร้อย ${f.length} รายการ`,"success"),xe(t,r))}),P.addEventListener("click",N=>{var J;if(N.target.closest(".btn-request-leave")||N.target.closest(".leave-badge"))return;const W=N.target.closest(".student-name-cell");if(!W)return;const U=parseInt((J=W.closest("[data-sid]"))==null?void 0:J.dataset.sid),D=y.find(te=>te.id===U);D&&Wt(D,y.indexOf(D)+1,o,g,$,r)}),P.addEventListener("click",async N=>{var de;const W=N.target.closest(".att-cell");if(!W)return;const U=parseInt(W.dataset.sid),D=parseInt(W.dataset.session),J=W.dataset.date;if($.has(J)){z("วันหยุดโรงเรียน — ไม่สามารถเช็คชื่อได้","warning");return}const te=((de=g[U])==null?void 0:de[D])??null,se=Ce[(Ce.indexOf(te)+1)%Ce.length];g[U]||(g[U]={}),g[U][D]=se;const ae=se?ce[se]:null;Object.values(ce).forEach(ie=>W.classList.remove(ie.bg)),ae&&W.classList.add(ae.bg),W.innerHTML=ae?`<span class="${ae.color}">${ae.label}</span>`:"";const ee=document.getElementById("att-saving");ee==null||ee.classList.remove("hidden");try{await Oe(s,U,n(D),J,se)}catch(ie){z("บันทึกไม่สำเร็จ: "+ne(ie),"error")}finally{ee==null||ee.classList.add("hidden")}}),P.addEventListener("click",N=>{const W=N.target.closest(".att-date-th[data-open-session]");if(!W)return;const U=parseInt(W.dataset.openSession),D=W.dataset.date;if($.has(D)){z("วันหยุดโรงเรียน — ไม่สามารถเช็คชื่อได้","warning");return}if(!o.find(se=>se.n===U))return;window._preSelectClass=r.id,window._preSelectDate=D,window._preSelectSessN=U;const te=o.filter(se=>se.ds===D);Ne(t,r,y,g,U,D,te,$,s,n)}),window._leaveTimerInterval&&(clearInterval(window._leaveTimerInterval),window._leaveTimerInterval=null),window._overdueQueue=window._overdueQueue||[],window._isProcessingOverdue=!1,window._notifiedOverdueLeaves=window._notifiedOverdueLeaves||new Set;const Z=()=>{const N=document.querySelectorAll(".leave-timer");if(N.length===0)return;const W=new Date;N.forEach(async U=>{const D=U.closest(".leave-badge");if(!D)return;const J=D.dataset.start,te=parseInt(D.dataset.duration),se=D.dataset.leaveId,ae=D.dataset.name,ee=kt(J,te,W);if(ee.isOverdue){if(U.innerHTML=ee.timerText,!D.classList.contains("bg-red-100")){D.classList.remove("bg-amber-100","text-amber-700"),D.classList.add("bg-red-100","text-red-700","animate-pulse");const ie=D.querySelector("span");ie&&(ie.textContent="เลยเวลา"),window._notifiedOverdueLeaves.has(se)||(window._notifiedOverdueLeaves.add(se),window._overdueQueue.push({leaveId:se,studentName:ae,classId:r.id,teacherId:t.id}),X())}ee.isBeyondLimit&&D.classList.remove("animate-pulse")}else U.innerHTML=ee.timerText})},X=async()=>{if(window._isProcessingOverdue||window._overdueQueue.length===0)return;window._isProcessingOverdue=!0;const N=window._overdueQueue.shift(),W=document.getElementById("overdue-check-modal");W&&W.remove();const U=document.createElement("div");U.id="overdue-check-modal",U.className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 animate-fade",U.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center space-y-4">
          <div class="text-4xl text-amber-500 animate-bounce">🚪⌛</div>
          <h3 class="text-lg font-bold text-gray-800">นักเรียนหมดเวลาขออนุญาตแล้ว</h3>
          <p class="text-sm text-gray-500 leading-relaxed">
            นักเรียน <strong class="text-gray-800">${G(N.studentName)}</strong> ครบกำหนดเวลาขออนุญาตออกจากห้องแล้ว เดินทางกลับเข้าห้องเรียนแล้วหรือยัง?
          </p>
          <div class="grid grid-cols-2 gap-3 pt-2">
            <button id="btn-overdue-yes" class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-md transition-all">
              ✅ กลับเข้าห้องแล้ว
            </button>
            <button id="btn-overdue-no" class="px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl font-bold text-xs transition-all">
              ❌ ยังไม่กลับเข้าห้อง
            </button>
          </div>
        </div>
      `,document.body.appendChild(U),U.querySelector("#btn-overdue-yes").addEventListener("click",async()=>{try{await Le(N.leaveId,"returned"),z(`บันทึกการกลับห้องของ ${N.studentName} เรียบร้อย`,"success"),U.remove(),window._isProcessingOverdue=!1,xe(t,r),X()}catch(D){z("บันทึกผิดพลาด: "+ne(D),"error"),window._isProcessingOverdue=!1}}),U.querySelector("#btn-overdue-no").addEventListener("click",async()=>{try{await Le(N.leaveId,"overdue"),z(`บันทึกประวัติการเลยเวลาของ ${N.studentName} แล้ว`,"info"),U.remove(),window._isProcessingOverdue=!1,xe(t,r),X()}catch(D){z("บันทึกผิดพลาด: "+ne(D),"error"),window._isProcessingOverdue=!1}})};window._leaveTimerInterval=setInterval(Z,1e3),setTimeout(Z,100),P.addEventListener("click",async N=>{const W=N.target.closest(".btn-request-leave");if(!W)return;const U=parseInt(W.dataset.sid),D=W.dataset.name,J=W.dataset.img||"";if(Object.keys(k).length+R>=A){z(`โควต้า ${A} คนถูกใช้งานหรือจองคิวครบแล้ว`,"warning");return}Xe(t,r,U,D,J,k,A,()=>xe(t,r),null,R)}),P.addEventListener("click",async N=>{const W=N.target.closest(".leave-badge");if(!W)return;const U=W.dataset.leaveId,D=W.dataset.name,J=W.dataset.reason;if(await je({title:"นักเรียนกลับเข้าห้องเรียน?",message:`ยืนยันว่านักเรียน "${D}" (ออกนอกห้องด้วยเหตุผล: ${J}) กลับเข้าห้องเรียนเรียบร้อยแล้ว`,confirmText:"กลับเข้าห้องแล้ว"}))try{await Le(U,"returned"),z(`บันทึกการกลับห้องของ ${D} เรียบร้อย`,"success"),xe(t,r)}catch(se){z("บันทึกไม่สำเร็จ: "+ne(se),"error")}})}catch(O){z("โหลดข้อมูลไม่สำเร็จ: "+ne(O),"error")}}function jt(t,r,d,w){const x=r[t.id],v=d[t.id]||0,j=v>=w;return x?`
      <div class="mt-0.5 flex items-center">
        <span class="leave-badge cursor-pointer inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${x.status==="overdue"?"bg-red-100 text-red-700 animate-pulse":"bg-amber-100 text-amber-700"}"
          data-leave-id="${x.id}" data-sid="${t.id}" data-name="${G(t.full_name)}" data-reason="${G(x.reason)}" data-start="${x.created_at}" data-duration="${x.allowed_duration}" title="ขออนุญาตออกนอกห้อง: ${x.reason} (คลิกเพื่อบันทึกกลับห้อง)">
          🚪 <span>${x.status==="overdue"?"เลยเวลา":"ออกห้อง"}</span> <span class="leave-timer font-mono text-[9px]">--:--</span>
        </span>
      </div>
    `:j?`
      <div class="mt-0.5 flex items-center">
        <button type="button" class="btn-leave-quota-badge inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-400 border border-gray-100 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition cursor-pointer" title="นักเรียนใช้สิทธิ์ออกนอกห้องครบ ${w} ครั้งแล้วในสัปดาห์นี้ (คลิกเพื่อปรับโควต้า)">
          ✓ ออกแล้ว (${v}/${w})
        </button>
      </div>
    `:`
      <div class="mt-0.5 flex items-center gap-1">
        <button type="button" class="btn-request-leave text-[9px] text-gray-500 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300 rounded px-1 py-0.5 bg-gray-50 hover:bg-indigo-50 transition font-medium"
          data-sid="${t.id}" data-name="${G(t.full_name)}" data-img="${t.image_url||""}">
          🚪 ขอออกห้อง
        </button>
        <span class="text-[9px] text-gray-400 font-mono" title="ใช้สิทธิ์ออกนอกห้องไปแล้ว ${v} จาก ${w} ครั้งในสัปดาห์นี้">${v}/${w}</span>
      </div>
    `}function qt(t,r,d,w){var q,C,a;(q=document.getElementById("leave-quota-modal"))==null||q.remove();const x=document.createElement("div");x.id="leave-quota-modal",x.className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4",x.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-4 animate-fade">
      <div class="flex items-center justify-between border-b pb-3">
        <div>
          <h3 class="font-bold text-gray-800 text-sm">🚪 ตั้งค่าโควต้าออกนอกห้อง</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">${G(t.class_name||"ห้องเรียนนี้")}</p>
        </div>
        <button id="btn-leave-quota-close" class="text-gray-400 hover:text-gray-700 text-lg">✕</button>
      </div>
      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">จำนวนนักเรียนที่อนุญาตให้อยู่นอกห้องพร้อมกัน</label>
        <div class="flex items-center gap-2">
          <input type="number" id="input-leave-quota" min="1" max="30" value="${r}"
            class="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-indigo-500" />
          <span class="text-xs text-gray-500 font-medium">คน</span>
        </div>
        <div class="grid grid-cols-4 gap-2">
          ${[1,2,3,5].map(i=>`
            <button type="button" class="btn-leave-quota-preset px-3 py-2 rounded-xl border text-xs font-bold ${i===r?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}"
              data-value="${i}">${i} คน</button>
          `).join("")}
        </div>
      </div>
      <div class="space-y-2 border-t pt-3">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">จำนวนครั้งสูงสุดต่อสัปดาห์ (ต่อนักเรียน 1 คน)</label>
        <div class="flex items-center gap-2">
          <input type="number" id="input-leave-quota-per-week" min="1" max="14" value="${d}"
            class="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-indigo-500" />
          <span class="text-xs text-gray-500 font-medium">ครั้ง/สัปดาห์</span>
        </div>
        <div class="grid grid-cols-4 gap-2">
          ${[1,2,3,5].map(i=>`
            <button type="button" class="btn-leave-quota-week-preset px-3 py-2 rounded-xl border text-xs font-bold ${i===d?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}"
              data-value="${i}">${i} ครั้ง</button>
          `).join("")}
        </div>
      </div>
      <button id="btn-save-leave-quota" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all">
        บันทึกโควต้า
      </button>
    </div>
  `,document.body.appendChild(x);const v=x.querySelector("#input-leave-quota"),j=x.querySelector("#input-leave-quota-per-week");(C=x.querySelector("#btn-leave-quota-close"))==null||C.addEventListener("click",()=>x.remove()),x.querySelectorAll(".btn-leave-quota-preset").forEach(i=>{i.addEventListener("click",()=>{v.value=i.dataset.value})}),x.querySelectorAll(".btn-leave-quota-week-preset").forEach(i=>{i.addEventListener("click",()=>{j.value=i.dataset.value})}),(a=x.querySelector("#btn-save-leave-quota"))==null||a.addEventListener("click",async()=>{const i=parseInt(v.value,10);if(!Number.isFinite(i)||i<1||i>30){z("กรุณาระบุโควต้าคนออกพร้อมกันระหว่าง 1-30 คน","warning");return}const S=parseInt(j.value,10);if(!Number.isFinite(S)||S<1||S>14){z("กรุณาระบุจำนวนครั้งต่อสัปดาห์ระหว่าง 1-14 ครั้ง","warning");return}try{await Promise.all([ct(t.id,i),ut(t.id,S)]),z(`บันทึกโควต้าออกนอกห้องเป็น ${i} คน / ${S} ครั้งต่อสัปดาห์แล้ว`,"success"),x.remove(),w==null||w(i,S)}catch(O){z("บันทึกโควต้าไม่สำเร็จ: "+ne(O),"error")}})}function Tt({students:t,sessions:r,attMap:d,holidaySet:w,saveClassId:x,saveSessN:v,onDone:j}){var y,_,c;(y=document.getElementById("bulk-checkall-modal"))==null||y.remove();const q=r[0].ds,C=r[r.length-1].ds;let a=null,i=[];const S=document.createElement("div");S.id="bulk-checkall-modal",S.className="fixed inset-0 z-[85] flex items-center justify-center bg-black/50 p-4",S.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-4 animate-fade">
      <div class="flex items-center justify-between border-b pb-3">
        <div>
          <h3 class="font-bold text-gray-800 text-sm">✅ เช็คชื่อทั้งหมด</h3>
          <p class="text-[11px] text-gray-400 mt-0.5">เติมเฉพาะช่องที่ยังไม่ได้เช็คชื่อ — ช่องที่เช็คไว้แล้วจะไม่ถูกเปลี่ยน</p>
        </div>
        <button id="btn-bulk-checkall-close" class="text-gray-400 hover:text-gray-700 text-lg">✕</button>
      </div>
      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">ช่วงวันที่</label>
        <div class="flex items-center gap-2">
          <input type="date" id="bulk-checkall-from" min="${q}" max="${C}" value="${q}"
            class="flex-1 border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-500" />
          <span class="text-gray-400 text-xs flex-shrink-0">ถึง</span>
          <input type="date" id="bulk-checkall-to" min="${q}" max="${C}" value="${C}"
            class="flex-1 border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-indigo-500" />
        </div>
        <button id="btn-bulk-checkall-fullterm" type="button" class="text-[11px] text-indigo-500 hover:text-indigo-700 font-medium">เลือกทั้งเทอม</button>
      </div>
      <div class="space-y-2 border-t pt-3">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">เช็คเป็นสถานะ</label>
        <div class="grid grid-cols-5 gap-1.5">
          ${Object.entries(ce).map(([e,l])=>`
            <button type="button" data-status="${e}"
              class="bulk-checkall-status-btn py-2.5 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 transition">
              <span class="${l.color} text-base">${l.label}</span>
            </button>
          `).join("")}
        </div>
      </div>
      <div id="bulk-checkall-preview" class="text-xs text-center text-gray-500 bg-gray-50 rounded-xl py-2.5 px-3 leading-relaxed"></div>
      <button id="btn-bulk-checkall-confirm" disabled
        class="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-md transition-all">
        ยืนยันเช็คชื่อทั้งหมด
      </button>
    </div>
  `,document.body.appendChild(S);const O=S.querySelector("#bulk-checkall-from"),L=S.querySelector("#bulk-checkall-to"),I=S.querySelector("#bulk-checkall-preview"),m=S.querySelector("#btn-bulk-checkall-confirm"),u=S.querySelectorAll(".bulk-checkall-status-btn"),p=()=>{var R;const e=O.value,l=L.value;if(!e||!l||e>l){i=[],I.textContent="กรุณาเลือกช่วงวันที่ให้ถูกต้อง",m.disabled=!0;return}const h=r.filter(A=>A.ds>=e&&A.ds<=l&&!w.has(A.ds));i=[];const b=new Set;if(a)for(const A of t)for(const Q of h)(((R=d[A.id])==null?void 0:R[Q.n])??null)==null&&(i.push({class_id:x,student_id:A.id,session_number:v(Q.n),check_date:Q.ds,status:a}),b.add(A.id));h.length?a?i.length?(I.innerHTML=`จะเช็คชื่อ <b class="text-gray-700">${i.length}</b> ช่องว่าง
        (${b.size} นักเรียน × ${h.length} คาบ) เป็น
        <span class="${ce[a].color}">${ce[a].label}</span>`,m.disabled=!1):(I.textContent="ไม่มีช่องว่างในช่วงวันที่นี้แล้ว (เช็คครบทุกคนทุกคาบแล้ว)",m.disabled=!0):(I.textContent=`พบ ${h.length} คาบในช่วงนี้ — กรุณาเลือกสถานะที่ต้องการเช็ค`,m.disabled=!0):(I.textContent="ไม่มีคาบเรียนในช่วงวันที่นี้ (อาจตรงกับวันหยุดทั้งหมด)",m.disabled=!0)};(_=S.querySelector("#btn-bulk-checkall-close"))==null||_.addEventListener("click",()=>S.remove()),O.addEventListener("change",p),L.addEventListener("change",p),(c=S.querySelector("#btn-bulk-checkall-fullterm"))==null||c.addEventListener("click",()=>{O.value=q,L.value=C,p()}),u.forEach(e=>{e.addEventListener("click",()=>{a=e.dataset.status,u.forEach(l=>l.classList.remove("border-emerald-500","bg-emerald-50")),e.classList.add("border-emerald-500","bg-emerald-50"),p()})}),m.addEventListener("click",async()=>{if(i.length){m.disabled=!0,m.textContent="กำลังบันทึก...";try{await we(i),z(`เช็คชื่อทั้งหมดสำเร็จ ${i.length} ช่อง ✅`,"success"),S.remove(),j==null||j()}catch(e){z("บันทึกไม่สำเร็จ: "+ne(e),"error"),m.disabled=!1,m.textContent="ยืนยันเช็คชื่อทั้งหมด"}}}),p()}function Xe(t,r,d,w,x,v,j,q,C=null,a=0){var e;const i=document.getElementById("leave-request-modal");i&&i.remove();const S=["🚽 ไปห้องน้ำ","💊 ไปห้องพยาบาล","🏢 ไปฝ่ายปกครอง/ธุรการ","✏️ อื่นๆ"],O=[5,10,15,30];let L=S[0],I=10;const m=document.createElement("div");m.id="leave-request-modal",m.className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/50 p-4",m.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-4 animate-fade">
      <div class="flex items-center justify-between border-b pb-3">
        <h3 class="font-bold text-gray-800 text-sm">🚪 ขออนุญาตออกนอกห้องเรียน</h3>
        <button id="btn-leave-close" class="text-gray-400 hover:text-gray-700 text-lg">✕</button>
      </div>
      <div class="rounded-2xl border border-amber-100 bg-amber-50 px-3 py-2 text-xs text-amber-800 flex items-center justify-between gap-3">
        <span class="font-semibold">${C?"คำขอนี้จองคิวไว้แล้ว":"โควต้านอกห้องตอนนี้"}</span>
        <span class="font-extrabold">ออก ${Object.keys(v).length} · รอ ${a}/${j} คน</span>
      </div>
      
      <!-- ข้อมูลและรูปนักเรียน -->
      <div class="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
        <div class="w-12 h-16 rounded-xl overflow-hidden bg-gray-150 border border-gray-250 flex-shrink-0">
          ${x?`<img src="${G(x)}" class="w-full h-full object-cover" />`:'<div class="w-full h-full flex items-center justify-center text-xl font-bold text-gray-400 bg-gray-200">👤</div>'}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">นักเรียนผู้ขออนุญาต</p>
          <h4 class="font-extrabold text-gray-800 text-sm truncate mt-0.5">${G(w)}</h4>
        </div>
      </div>
      
      <!-- เหตุผล -->
      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">1. เหตุผลของการขออนุญาต</label>
        <div class="grid grid-cols-2 gap-2">
          ${S.map((l,h)=>`
            <button class="btn-reason text-xs font-semibold px-3 py-2 border rounded-xl transition text-center
              ${h===0?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-gray-400"}"
              data-reason="${l}">${l}
            </button>
          `).join("")}
        </div>
        <input type="text" id="input-custom-reason" class="hidden w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500" placeholder="กรุณาระบุเหตุผลการขออนุญาต..." />
      </div>
      
      <!-- เวลาที่อนุญาต -->
      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">2. ระยะเวลาที่อนุญาต</label>
        <div class="grid grid-cols-5 gap-1.5">
          ${O.map(l=>`
            <button class="btn-duration text-[11px] font-semibold py-2 border rounded-xl transition text-center
              ${l===10?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-gray-400"}"
              data-duration="${l}">${l} น.
            </button>
          `).join("")}
          <button class="btn-duration text-[11px] font-semibold py-2 border rounded-xl transition text-center bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            data-duration="custom">ระบุเอง...
          </button>
        </div>
        <div id="div-custom-duration" class="hidden flex items-center gap-2 mt-2">
          <input type="number" id="input-custom-duration" min="1" max="180" class="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500" placeholder="ระบุนาที (เช่น 20)..." />
          <span class="text-xs text-gray-500 font-medium">นาที</span>
        </div>
      </div>
      
      <div class="${C?"grid grid-cols-2 gap-2":""}">
      ${C?'<button id="btn-leave-reject" type="button" class="w-full py-3 border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold rounded-xl transition-all">ปฏิเสธคำขอ</button>':""}
      <button id="btn-leave-submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all">
        🚪 อนุมัติให้ออกนอกห้อง
      </button>
      </div>
    </div>
  `,document.body.appendChild(m);const u=m.querySelector("#input-custom-reason");m.querySelectorAll(".btn-reason").forEach(l=>{l.addEventListener("click",()=>{m.querySelectorAll(".btn-reason").forEach(h=>{h.className="btn-reason text-xs font-semibold px-3 py-2 border rounded-xl bg-white text-gray-600 border-gray-200 hover:border-gray-400 text-center"}),l.className="btn-reason text-xs font-semibold px-3 py-2 border rounded-xl bg-indigo-600 text-white border-indigo-600 text-center",L=l.dataset.reason,L==="✏️ อื่นๆ"?(u.classList.remove("hidden"),u.focus()):u.classList.add("hidden")})});const p=m.querySelector("#div-custom-duration"),y=m.querySelector("#input-custom-duration");m.querySelectorAll(".btn-duration").forEach(l=>{l.addEventListener("click",()=>{m.querySelectorAll(".btn-duration").forEach(b=>{b.className="btn-duration text-[11px] font-semibold py-2 border rounded-xl bg-white text-gray-600 border-gray-200 hover:border-gray-400 text-center"}),l.className="btn-duration text-[11px] font-semibold py-2 border rounded-xl bg-indigo-600 text-white border-indigo-600 text-center";const h=l.dataset.duration;h==="custom"?(p.classList.remove("hidden"),y.focus()):(p.classList.add("hidden"),I=parseInt(h))})}),m.querySelector("#btn-leave-close").addEventListener("click",()=>m.remove());const _=m.querySelector("#btn-leave-submit"),c=_.textContent;_.addEventListener("click",async()=>{if(_.disabled)return;let l=L;if(L==="✏️ อื่นๆ"&&(l=u.value.trim(),!l)){z("กรุณาระบุเหตุผลในการขออนุญาต","warning");return}let h=I;const b=m.querySelector(".btn-duration.bg-indigo-600");if(b&&b.dataset.duration==="custom"){const R=parseInt(y.value.trim());if(isNaN(R)||R<=0){z("กรุณาระบุระยะเวลากรอกเป็นจำนวนนาทีที่ถูกต้อง (มากกว่า 0)","warning");return}h=R}try{_.disabled=!0,_.textContent="กำลังบันทึก...",_.classList.add("opacity-70","cursor-not-allowed"),C?await He(C.id,"approved",l,h,t.id):await mt(d,r.id,t.id,l,h,j),m.remove(),q(),rt({title:"อนุมัติใบอนุญาตสำเร็จ 🟢",message:`ได้ออกใบอนุญาตออกนอกห้องเรียนให้แก่ <strong>${G(w)}</strong> เป็นเวลา <strong>${h} นาที</strong> เรียบร้อยแล้ว`,confirmText:"ตกลง"})}catch(R){z("การขออนุญาตล้มเหลว: "+ne(R),"error"),_.disabled=!1,_.textContent=c,_.classList.remove("opacity-70","cursor-not-allowed")}}),(e=m.querySelector("#btn-leave-reject"))==null||e.addEventListener("click",async l=>{const h=l.currentTarget;if(!h.disabled){h.disabled=!0,h.textContent="กำลังบันทึก...";try{await He(C.id,"rejected",null,null,t.id),m.remove(),q(),z(`ปฏิเสธคำขอของ ${w} แล้ว คืนโควต้าให้คิวเรียบร้อย`,"success")}catch(b){z(`บันทึกไม่สำเร็จ: ${ne(b)}`,"error"),h.disabled=!1,h.textContent="ปฏิเสธคำขอ"}}})}async function ls(t,r,d,w=()=>{}){const[x,v,j]=await Promise.all([Ke(r.id),Ue([r.id]),Ye(r.id)]),q=Object.fromEntries(x.map(a=>[a.student_id,a])),C=d.students??{};Xe(t,r,Number(d.student_id),C.full_name||"นักเรียน",C.image_url||"",q,j,w,d,v.length)}function At(t,r,d,w,x){const v=document.getElementById("att-stats-modal");v&&v.remove();const j=t.master_subjects,q=d.filter(c=>!x.has(c.ds)),C=q.length,a=["present","absent","late","excused","sick"],i=r.map((c,e)=>{var R;const l={present:0,absent:0,late:0,excused:0,sick:0,noRecord:0};for(const A of q){const Q=((R=w[c.id])==null?void 0:R[A.n])??null;Q&&l[Q]!==void 0?l[Q]++:Q||l.noRecord++}const h=l.present+l.late,b=C>0?(h/C*100).toFixed(1):"0.0";return{student:c,no:e+1,...l,attended:h,pct:parseFloat(b)}}),S=i.length?(i.reduce((c,e)=>c+e.pct,0)/i.length).toFixed(1):"0.0",O={};for(const c of q){const e=new Date(c.date),l=e.getDay()||7,h=new Date(e);h.setDate(e.getDate()-l+1);const b=Ze(h);O[b]||(O[b]={label:`${ue(h)}`,sessions:[]}),O[b].sessions.push(c)}const L=Object.entries(O).sort(([c],[e])=>c.localeCompare(e)),I=c=>c>=80?"text-emerald-600":c>=60?"text-amber-500":"text-red-600",m=c=>c>=80?"bg-emerald-50":c>=60?"bg-amber-50":"bg-red-50",u=document.createElement("div");u.id="att-stats-modal",u.className="fixed inset-0 z-[80] bg-white flex flex-col",u.innerHTML=`
    <!-- Header -->
    <div class="flex items-center gap-3 px-4 py-3 border-b bg-white shadow-sm flex-shrink-0">
      <button id="stats-close" class="text-gray-400 hover:text-gray-700 text-xl">✕</button>
      <div class="flex-1 min-w-0">
        <h2 class="font-bold text-gray-800">📊 สถิติการมาเรียน</h2>
        <p class="text-xs text-gray-400">${(j==null?void 0:j.subject_name)??"—"} · ${t.class_name} · ${C} คาบที่เรียน</p>
      </div>
      <!-- Summary badges -->
      <div class="hidden sm:flex gap-2 text-xs">
        <span class="px-2 py-1 bg-indigo-50 text-indigo-700 rounded-lg font-medium">
          เฉลี่ย ${S}%
        </span>
        <span class="px-2 py-1 ${m(parseFloat(S))} ${I(parseFloat(S))} rounded-lg font-medium">
          ${parseFloat(S)>=80?"✓ ดี":parseFloat(S)>=60?"⚠ ปานกลาง":"✗ ต่ำ"}
        </span>
      </div>
    </div>
    <!-- Tabs -->
    <div class="flex gap-0 border-b bg-white flex-shrink-0 px-4">
      ${[["sem","รายภาคเรียน"],["week","รายสัปดาห์"],["session","รายคาบ"]].map(([c,e],l)=>`
        <button class="stats-tab px-4 py-3 text-sm font-medium border-b-2 transition
          ${l===0?"border-indigo-600 text-indigo-600":"border-transparent text-gray-500 hover:text-gray-700"}"
          data-tab="${c}">${e}
        </button>`).join("")}
    </div>
    <!-- Content -->
    <div class="flex-1 overflow-auto" id="stats-content"></div>`,document.body.appendChild(u);const p=()=>{const c=[...i].sort((e,l)=>e.pct-l.pct);document.getElementById("stats-content").innerHTML=`
      <!-- Class summary cards -->
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4">
        ${[["มาเรียน",i.reduce((e,l)=>e+l.present,0),"bg-emerald-100 text-emerald-700"],["ขาด",i.reduce((e,l)=>e+l.absent,0),"bg-red-100 text-red-700"],["สาย",i.reduce((e,l)=>e+l.late,0),"bg-amber-100 text-amber-700"],["ลากิจ",i.reduce((e,l)=>e+l.excused,0),"bg-blue-100 text-blue-700"],["ลาป่วย",i.reduce((e,l)=>e+l.sick,0),"bg-orange-100 text-orange-700"]].map(([e,l,h])=>`
          <div class="${h} rounded-xl p-3 text-center">
            <p class="text-2xl font-bold">${l}</p>
            <p class="text-xs mt-0.5">${e}</p>
          </div>`).join("")}
      </div>
      <!-- Student table -->
      <div class="px-4 pb-6">
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-gray-50 text-xs text-gray-500 sticky top-0">
              <tr>
                <th class="px-3 py-3 text-left">#</th>
                <th class="px-3 py-3 text-left">ชื่อ-นามสกุล</th>
                <th class="px-3 py-3 text-center bg-emerald-50 text-emerald-700">มา</th>
                <th class="px-3 py-3 text-center bg-red-50 text-red-600">ขาด</th>
                <th class="px-3 py-3 text-center bg-amber-50 text-amber-500">สาย</th>
                <th class="px-3 py-3 text-center bg-blue-50 text-blue-500">กิจ</th>
                <th class="px-3 py-3 text-center bg-orange-50 text-orange-500">ป่วย</th>
                <th class="px-3 py-3 text-center">ไม่บันทึก</th>
                <th class="px-3 py-3 text-center font-semibold">% มา</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              ${c.map(e=>`
                <tr class="hover:bg-gray-50 transition">
                  <td class="px-3 py-2.5 text-gray-400 text-xs">${e.no}</td>
                  <td class="px-3 py-2.5">
                    <div class="flex items-center gap-2">
                      ${e.student.image_url?`<img src="${e.student.image_url}" class="w-6 h-6 rounded object-cover flex-shrink-0"/>`:'<span class="text-sm flex-shrink-0">👤</span>'}
                      <span class="truncate max-w-[140px] text-gray-800">${e.student.full_name}</span>
                    </div>
                  </td>
                  <td class="px-3 py-2.5 text-center text-emerald-600 font-medium">${e.present}</td>
                  <td class="px-3 py-2.5 text-center text-red-600 font-medium">${e.absent||"—"}</td>
                  <td class="px-3 py-2.5 text-center text-amber-500 font-medium">${e.late||"—"}</td>
                  <td class="px-3 py-2.5 text-center text-blue-500 font-medium">${e.excused||"—"}</td>
                  <td class="px-3 py-2.5 text-center text-orange-500 font-medium">${e.sick||"—"}</td>
                  <td class="px-3 py-2.5 text-center text-gray-400 text-xs">${e.noRecord||"—"}</td>
                  <td class="px-3 py-2.5 text-center">
                    <span class="font-bold text-sm ${I(e.pct)}">${e.pct}%</span>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`},y=()=>{document.getElementById("stats-content").innerHTML=`
      <div class="p-4 space-y-4">
        ${L.map(([c,e],l)=>{const h=e.sessions,b=ue(h[h.length-1].date),A=r.map(o=>{var k;const $={present:0,absent:0,late:0,excused:0,sick:0};for(const B of h){const g=((k=w[o.id])==null?void 0:k[B.n])??null;g&&$[g]!==void 0&&$[g]++}return $}).reduce((o,$)=>(a.forEach(k=>o[k]=(o[k]||0)+$[k]),o),{}),Q=h.length*r.length,E=Q>0?((A.present+A.late)/Q*100).toFixed(1):"0.0";return`
            <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <p class="font-semibold text-gray-800">สัปดาห์ที่ ${l+1}</p>
                  <p class="text-xs text-gray-400">${e.label} – ${b} · ${h.length} คาบ</p>
                </div>
                <span class="text-lg font-bold ${I(parseFloat(E))}">${E}%</span>
              </div>
              <!-- Mini bar chart -->
              <div class="flex gap-1 h-6 rounded-lg overflow-hidden">
                ${[[A.present||0,"bg-emerald-500"],[A.late||0,"bg-amber-400"],[A.absent||0,"bg-red-500"],[A.excused||0,"bg-blue-400"],[A.sick||0,"bg-orange-400"]].filter(([o])=>o>0).map(([o,$])=>`<div class="${$}" style="flex:${o}" title="${o}"></div>`).join("")}
              </div>
              <div class="flex gap-3 mt-2 text-xs text-gray-500 flex-wrap">
                <span class="text-emerald-600">มา ${A.present||0}</span>
                <span class="text-red-500">ขาด ${A.absent||0}</span>
                <span class="text-amber-500">สาย ${A.late||0}</span>
                <span class="text-blue-500">กิจ ${A.excused||0}</span>
                <span class="text-orange-500">ป่วย ${A.sick||0}</span>
              </div>
            </div>`}).join("")}
      </div>`},_=()=>{document.getElementById("stats-content").innerHTML=`
      <div class="p-4">
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
          <table class="w-full text-xs">
            <thead class="bg-gray-50 text-gray-500 sticky top-0">
              <tr>
                <th class="px-3 py-3 text-left">คาบ</th>
                <th class="px-3 py-3 text-left">วันที่</th>
                <th class="px-3 py-3 text-center text-emerald-700">มา</th>
                <th class="px-3 py-3 text-center text-red-600">ขาด</th>
                <th class="px-3 py-3 text-center text-amber-500">สาย</th>
                <th class="px-3 py-3 text-center text-blue-500">กิจ</th>
                <th class="px-3 py-3 text-center text-orange-500">ป่วย</th>
                <th class="px-3 py-3 text-center">%มา</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              ${q.map(c=>{var h;const e={present:0,absent:0,late:0,excused:0,sick:0};for(const b of r){const R=((h=w[b.id])==null?void 0:h[c.n])??null;R&&e[R]!==void 0&&e[R]++}const l=r.length?((e.present+e.late)/r.length*100).toFixed(0):"0";return`
                  <tr class="hover:bg-gray-50">
                    <td class="px-3 py-2 text-gray-500">${c.n}</td>
                    <td class="px-3 py-2 font-mono text-gray-700">${ue(c.date)}</td>
                    <td class="px-3 py-2 text-center text-emerald-600 font-medium">${e.present}</td>
                    <td class="px-3 py-2 text-center text-red-600 font-medium">${e.absent||"—"}</td>
                    <td class="px-3 py-2 text-center text-amber-500 font-medium">${e.late||"—"}</td>
                    <td class="px-3 py-2 text-center text-blue-500 font-medium">${e.excused||"—"}</td>
                    <td class="px-3 py-2 text-center text-orange-500 font-medium">${e.sick||"—"}</td>
                    <td class="px-3 py-2 text-center font-bold ${I(parseInt(l))}">${l}%</td>
                  </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`};p(),u.querySelectorAll(".stats-tab").forEach(c=>{c.addEventListener("click",()=>{u.querySelectorAll(".stats-tab").forEach(l=>{l.classList.replace("border-indigo-600","border-transparent"),l.classList.replace("text-indigo-600","text-gray-500")}),c.classList.replace("border-transparent","border-indigo-600"),c.classList.replace("text-gray-500","text-indigo-600");const e=c.dataset.tab;e==="sem"&&p(),e==="week"&&y(),e==="session"&&_()})}),u.querySelector("#stats-close").addEventListener("click",()=>u.remove())}function ds(t,r,d,w,x=null){const{cls:v,ms:j,sessionNumber:q,checkDate:C,period:a}=r??{};if(!(t!=null&&t.id)||!(v!=null&&v.id)||!Number.isFinite(Number(q))||!C)throw new Error("ข้อมูลคาบเรียนสำหรับเช็คชื่อไม่ครบ");const i={};for(const O of w??[])Number(O.session_number)===Number(q)&&(i[O.student_id]||(i[O.student_id]={}),i[O.student_id][q]=O.status);const S={n:Number(q),ds:C};Ne(t,{...v,master_subjects:j},d??[],i,Number(q),C,[S],new Set,v.id,O=>O,{delegateMode:!0,period:a,onClose:x})}async function It(t,r,d,w={}){var h;const x=r.master_subjects,v=(x==null?void 0:x.credit)??1,j=await Se().catch(()=>({})),q=j.academicYear??j.academic_year??new Date().getFullYear()+543,C=j.semester??1,a=r.source_class_id??null,[i,S,O,L]=await Promise.all([Ve(r.id),De(a??r.id),We(q,C),he(r.id).catch(()=>[])]),I=(x==null?void 0:x.subject_group)==="ACDMVOC",m=ve(r,v,L.length?L:null,I),u=new Set(O),p={},y=new Map;if(a){const b=I&&L.length?L.length:Math.max(1,Math.round(v*2));let R=b;try{const Q=I?await he(a).catch(()=>[]):[];if(Q.length)R=Q.length;else{const o=(await _e((t==null?void 0:t.id)??null).catch(()=>[])).find($=>Number($.id)===Number(a));(h=o==null?void 0:o.master_subjects)!=null&&h.credit&&(R=Math.max(1,Math.round(o.master_subjects.credit*2)))}}catch{}const A=m.length;for(let Q=1;Q<=A;Q++){const E=Math.floor((Q-1)/b),o=(Q-1)%b,$=E*R+o+1;y.set(Q,$);for(const k of S)k.session_number===$&&(p[k.student_id]||(p[k.student_id]={}),p[k.student_id][Q]=k.status)}}else for(const b of S)p[b.student_id]||(p[b.student_id]={}),p[b.student_id][b.session_number]=b.status;const _=m.find(b=>Number(b.n)===Number(d));if(!_)throw new Error("ไม่พบคาบเรียนที่เลือก");if(u.has(_.ds))throw new Error("คาบนี้ตรงกับวันหยุดโรงเรียน");const c=m.filter(b=>b.ds===_.ds),e=a??r.id,l=b=>y.get(b)??b;Ne(t,r,i,p,_.n,_.ds,c,u,e,l,w)}async function is(t){var x,v,j;(x=document.getElementById("att-scan-setup-modal"))==null||x.remove();const r=document.createElement("div");r.id="att-scan-setup-modal",r.className="fixed inset-0 z-[190] flex items-end sm:items-center justify-center bg-black/50 p-4",r.innerHTML=`
    <div class="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
      <div class="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h3 class="font-extrabold text-gray-800 text-base flex items-center gap-2">
            <span class="w-8 h-8 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">${Me}</span>
            <span>สแกน QR เช็คชื่อ</span>
          </h3>
          <p class="text-xs text-gray-400 mt-0.5">เลือกห้องและคาบ แล้วระบบจะเปิดฟอร์มเช็คชื่อเดิมพร้อมกล้องสแกน</p>
        </div>
        <button id="att-scan-setup-close" class="text-gray-400 hover:text-gray-700 text-2xl leading-none">&times;</button>
      </div>
      <div id="att-scan-setup-body" class="p-5">
        <div class="flex items-center justify-center py-10 text-gray-400 text-sm">
          <svg class="animate-spin h-5 w-5 text-emerald-400 mr-2" viewBox="0 0 24 24" fill="none">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
          </svg>
          กำลังโหลดห้องเรียน...
        </div>
      </div>
    </div>
  `,document.body.appendChild(r);const d=()=>r.remove();r.addEventListener("click",q=>{q.target===r&&d()}),(v=r.querySelector("#att-scan-setup-close"))==null||v.addEventListener("click",d);const w=r.querySelector("#att-scan-setup-body");try{const q=await _e((t==null?void 0:t.id)??null).catch(()=>[]);if(!q.length){w.innerHTML='<div class="py-10 text-center text-gray-400 text-sm">ยังไม่มีห้องเรียนสำหรับเช็คชื่อ</div>';return}w.innerHTML=`
      <div class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-gray-500 mb-1.5">ห้องเรียน / วิชา</label>
          <select id="att-scan-class" class="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm bg-white focus:outline-none focus:border-emerald-500">
            ${q.map(L=>{var I;return`<option value="${L.id}">${G(L.class_name)} — ${G(((I=L.master_subjects)==null?void 0:I.subject_name)??"—")}</option>`}).join("")}
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-gray-500 mb-1.5">คาบที่จะเช็ค</label>
          <select id="att-scan-session" class="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm bg-white focus:outline-none focus:border-emerald-500">
            <option value="">กำลังโหลดคาบ...</option>
          </select>
        </div>
        <div id="att-scan-session-hint" class="text-[11px] text-gray-400 bg-gray-50 border border-gray-100 rounded-2xl px-3 py-2"></div>
        <button id="att-scan-start" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-sm font-extrabold shadow-md transition flex items-center justify-center gap-2">
          ${ke}
          <span>เปิดฟอร์มและเริ่มสแกน</span>
        </button>
      </div>
    `;const C=w.querySelector("#att-scan-class"),a=w.querySelector("#att-scan-session"),i=w.querySelector("#att-scan-session-hint");let S=[];const O=async()=>{var _,c;const L=q.find(e=>String(e.id)===String(C.value));if(a.innerHTML='<option value="">กำลังโหลดคาบ...</option>',i.textContent="",!L)return;const I=await he(L.id).catch(()=>[]),m=((_=L.master_subjects)==null?void 0:_.credit)??1,u=((c=L.master_subjects)==null?void 0:c.subject_group)==="ACDMVOC";S=ve(L,m,I.length?I:null,u);const p=Ze(new Date),y=S.find(e=>e.ds===p)||S.find(e=>e.ds>p)||S[0];a.innerHTML=S.map(e=>`
        <option value="${e.n}" ${(y==null?void 0:y.n)===e.n?"selected":""}>
          คาบที่ ${e.n} · ${ue(e.date)}${e.ds===p?" · วันนี้":""}
        </option>
      `).join(""),i.textContent=y?`ระบบจะโหลดข้อมูลเช็คชื่อเดิมของคาบที่ ${y.n} ก่อนเปิดกล้อง`:"ไม่พบคาบเรียนสำหรับห้องนี้"};C.addEventListener("change",O),a.addEventListener("change",()=>{const L=S.find(I=>String(I.n)===String(a.value));i.textContent=L?`ระบบจะโหลดข้อมูลเช็คชื่อเดิมของคาบที่ ${L.n} ก่อนเปิดกล้อง`:""}),await O(),(j=w.querySelector("#att-scan-start"))==null||j.addEventListener("click",async()=>{const L=q.find(u=>String(u.id)===String(C.value)),I=parseInt(a.value,10);if(!L||!I){z("กรุณาเลือกห้องและคาบที่จะเช็ค","warning");return}const m=w.querySelector("#att-scan-start");m.disabled=!0,m.textContent="กำลังเปิดฟอร์ม...";try{d(),await It(t,L,I,{autoOpenScanner:!0})}catch(u){z(u.message||"เปิดสแกนเช็คชื่อไม่สำเร็จ","error")}finally{m.disabled=!1,m.innerHTML=`${ke}<span>เปิดฟอร์มและเริ่มสแกน</span>`}})}catch(q){w.innerHTML=`<div class="py-10 text-center text-red-400 text-sm">โหลดข้อมูลไม่สำเร็จ: ${G(ne(q))}</div>`}}function Mt(){var d;(d=document.getElementById("stc-install-modal"))==null||d.remove();const t=document.createElement("div");t.id="stc-install-modal",t.className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-4",t.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[85vh] flex flex-col">
      <div class="px-4 py-3 border-b flex items-center justify-between flex-shrink-0">
        <h3 class="font-bold text-gray-800 text-sm">🔗 ติดตั้งปุ่มเชื่อมกับระบบดูแล</h3>
        <button id="stc-install-close" class="text-gray-400 hover:text-gray-700 text-lg leading-none">✕</button>
      </div>
      <div class="overflow-y-auto flex-1 px-4 py-4 space-y-5 text-sm text-gray-600">
        <p class="text-[11px] text-center bg-amber-50 text-amber-700 rounded-lg px-3 py-2">ใช้ได้ฟรี 1 ห้องเรียนต่อครู 1 คน — ห้องเพิ่มเติมต้องสนับสนุนระบบระดับ 2 ขึ้นไป</p>
        <div class="text-center space-y-2">
          <p class="text-xs font-bold text-indigo-600">① ดึงจากระบบดูแล เข้า pp5</p>
          <p class="text-xs"><b>ลากปุ่มนี้</b> ไปวางที่แถบบุ๊กมาร์กของเบราว์เซอร์ (ทำครั้งเดียว)</p>
          <a
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold shadow-lg"
            style="cursor:grab"
            href="javascript:(function(){var s=document.createElement('script');s.src='https://ghhambal.github.io/pp5online/js/studentcare-bridge.js?v='+Date.now();document.body.appendChild(s);})();"
            onclick="alert('อย่ากดปุ่มนี้ตรงๆ นะครับ — ให้ลาก (drag) ปุ่มนี้ไปวางที่แถบบุ๊กมาร์กด้านบนของเบราว์เซอร์แทน'); return false;"
          >📥 ส่งเช็คชื่อเข้า pp5</a>
        </div>
        <ol class="space-y-1.5 text-xs list-decimal list-inside">
          <li>เปิดหน้าระบบดูแล เลือกห้อง/วันที่ ติ๊กสถานะนักเรียนตามปกติ</li>
          <li>กดปุ่มบุ๊กมาร์กที่ลากไว้ — รอข้อความแจ้งผลมุมขวาล่าง</li>
          <li>ทำซ้ำได้หลายวันตามต้องการ ข้อมูลจะถูกเก็บรอไว้</li>
          <li>กลับมาที่นี่ กดปุ่ม "ระบบดูแล (หลายวัน)" เพื่อเลือกวันที่นำเข้า</li>
        </ol>

        <div class="border-t border-gray-100 pt-4 text-center space-y-2">
          <p class="text-xs font-bold text-purple-600">② ส่งจาก pp5 กลับเข้าระบบดูแล</p>
          <p class="text-xs"><b>ลากปุ่มนี้</b> ไปวางที่แถบบุ๊กมาร์กด้วยเช่นกัน (ทำครั้งเดียว)</p>
          <a
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold shadow-lg"
            style="cursor:grab"
            href="javascript:(function(){var s=document.createElement('script');s.src='https://ghhambal.github.io/pp5online/js/studentcare-bridge-push.js?v='+Date.now();document.body.appendChild(s);})();"
            onclick="alert('อย่ากดปุ่มนี้ตรงๆ นะครับ — ให้ลาก (drag) ปุ่มนี้ไปวางที่แถบบุ๊กมาร์กด้านบนของเบราว์เซอร์แทน'); return false;"
          >📤 ส่งจาก pp5 เข้าระบบดูแล</a>
        </div>
        <ol class="space-y-1.5 text-xs list-decimal list-inside">
          <li>ในหน้าเช็คชื่อ pp5-online เปิดคาบที่ต้องการ กดปุ่ม "ส่งไประบบดูแล"</li>
          <li>เปิดหน้าระบบดูแล เลือกห้อง/วันที่เดียวกัน กดปุ่มบุ๊กมาร์กที่ลากไว้</li>
          <li>สคริปต์จะติ๊กสถานะให้อัตโนมัติ — <b>ตรวจสอบให้ดีก่อนกดปุ่ม "บันทึกข้อมูล" ของระบบดูแลเอง</b> (ไม่บันทึกให้อัตโนมัติ)</li>
        </ol>
        <p class="text-[11px] text-gray-400 text-center">ไม่เห็นแถบบุ๊กมาร์ก? กด ⌘/Ctrl+Shift+B เพื่อเปิดก่อน</p>
      </div>
    </div>`,document.body.appendChild(t);const r=()=>t.remove();t.querySelector("#stc-install-close").onclick=r,t.onclick=w=>{w.target===t&&r()}}function Nt(t,r){var j;(j=document.getElementById("stc-import-preview"))==null||j.remove();const d={present:"มา",absent:"ขาด",late:"สาย",excused:"ลากิจ",sick:"ลาป่วย"},w={present:"text-emerald-600",absent:"text-red-600",late:"text-amber-500",excused:"text-blue-500",sick:"text-orange-500"},x=document.createElement("div");x.id="stc-import-preview",x.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4",x.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[80vh] flex flex-col">
      <div class="px-4 py-3 border-b flex items-center justify-between flex-shrink-0">
        <h3 class="font-bold text-gray-800 text-sm">📥 ข้อมูลจากระบบดูแล (${t.length} คน)</h3>
        <button id="stc-preview-close" class="text-gray-400 hover:text-gray-700 text-lg leading-none">✕</button>
      </div>
      <div class="overflow-y-auto flex-1 px-4 py-2 space-y-1">
        ${t.map(({student:q,staged:C})=>`
          <div class="flex items-center justify-between gap-2 py-1.5 border-b border-gray-50 text-xs">
            <span class="text-gray-700 truncate">${G(q.full_name)}</span>
            <span class="font-bold flex-shrink-0 ${w[C.status]??"text-gray-500"}">${d[C.status]??C.status}</span>
          </div>`).join("")}
      </div>
      <div class="px-4 py-3 border-t flex-shrink-0 flex gap-2">
        <button id="stc-preview-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold">ยกเลิก</button>
        <button id="stc-preview-apply" class="flex-1 py-2.5 rounded-xl btn-primary text-white text-sm font-semibold">นำไปใช้</button>
      </div>
    </div>`,document.body.appendChild(x);const v=()=>x.remove();x.querySelector("#stc-preview-close").onclick=v,x.querySelector("#stc-preview-cancel").onclick=v,x.onclick=q=>{q.target===x&&v()},x.querySelector("#stc-preview-apply").onclick=()=>{r(),v()}}const Rt={present:"มา",absent:"ขาด",late:"สาย",excused:"ลากิจ",sick:"ลาป่วย"},Bt={present:"text-emerald-600",absent:"text-red-600",late:"text-amber-500",excused:"text-blue-500",sick:"text-orange-500"};function Ot(t,r){var x;(x=document.getElementById("stc-bulk-import-preview"))==null||x.remove();const d=document.createElement("div");d.id="stc-bulk-import-preview",d.className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4",d.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col">
      <div class="px-4 py-3 border-b flex items-center justify-between flex-shrink-0">
        <h3 class="font-bold text-gray-800 text-sm">📥 ข้อมูลจากระบบดูแล (${t.length} วัน)</h3>
        <button id="stc-bulk-preview-close" class="text-gray-400 hover:text-gray-700 text-lg leading-none">✕</button>
      </div>
      <p class="px-4 pt-2 text-xs text-gray-400">เลือกวันที่ต้องการนำเข้า — กด "ดูรายชื่อ" เพื่อตรวจก่อนบันทึก ข้อมูลของวันที่มีอยู่แล้วจะถูกเขียนทับ</p>
      <div class="overflow-y-auto flex-1 px-4 py-2 space-y-1.5 mt-1">
        ${t.map((v,j)=>`
        <div class="rounded-xl border ${v.ns.length===0?"border-gray-100 opacity-50":"border-gray-100"} overflow-hidden">
          <label class="flex items-center gap-2 py-2 px-2 text-xs cursor-pointer hover:bg-gray-50">
            <input type="checkbox" class="stc-bulk-date-cb" data-idx="${j}" ${v.ns.length===0?"disabled":"checked"} />
            <span class="flex-1 text-gray-700 font-medium">${ue(v.date)}</span>
            <span class="text-gray-400">${v.matched.length} คน</span>
            ${v.ns.length===0?'<span class="text-red-400 font-bold">ไม่มีคาบ</span>':""}
            ${v.isHoliday?'<span class="text-amber-500 font-bold">วันหยุด</span>':""}
            ${v.hasExisting?'<span class="text-orange-500 font-bold">มีข้อมูลแล้ว</span>':""}
            <button type="button" class="stc-bulk-date-toggle text-indigo-500 font-bold flex-shrink-0" data-idx="${j}">ดูรายชื่อ ▾</button>
          </label>
          <div class="stc-bulk-date-detail hidden border-t border-gray-50 px-2 py-2 space-y-1 max-h-56 overflow-y-auto" data-detail-idx="${j}">
            ${v.matched.map(({student:q,staged:C})=>`
              <div class="flex items-center gap-2 py-1 text-xs">
                ${q.image_url?`<img src="${q.image_url}" class="w-7 h-9 rounded-md object-cover border border-gray-200 shadow-sm flex-shrink-0" />`:'<div class="w-7 h-9 rounded-md bg-gray-100 flex-shrink-0"></div>'}
                <span class="flex-1 text-gray-700 truncate">${G(q.full_name)}</span>
                <span class="font-bold flex-shrink-0 ${Bt[C.status]??"text-gray-500"}">${Rt[C.status]??C.status}</span>
              </div>`).join("")}
          </div>
        </div>`).join("")}
      </div>
      <div class="px-4 py-3 border-t flex-shrink-0 flex gap-2">
        <button id="stc-bulk-preview-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold">ยกเลิก</button>
        <button id="stc-bulk-preview-apply" class="flex-1 py-2.5 rounded-xl btn-primary text-white text-sm font-semibold">บันทึกที่เลือก</button>
      </div>
    </div>`,document.body.appendChild(d);const w=()=>d.remove();d.querySelector("#stc-bulk-preview-close").onclick=w,d.querySelector("#stc-bulk-preview-cancel").onclick=w,d.onclick=v=>{v.target===d&&w()},d.querySelectorAll(".stc-bulk-date-toggle").forEach(v=>{v.addEventListener("click",()=>{const j=d.querySelector(`.stc-bulk-date-detail[data-detail-idx="${v.dataset.idx}"]`);if(!j)return;const q=j.classList.toggle("hidden");v.textContent=q?"ดูรายชื่อ ▾":"ซ่อนรายชื่อ ▴"})}),d.querySelector("#stc-bulk-preview-apply").onclick=()=>{const v=Array.from(d.querySelectorAll(".stc-bulk-date-cb:checked")).map(j=>t[Number(j.dataset.idx)]);w(),r(v)}}function Ne(t,r,d,w,x,v,j,q=new Set,C=null,a=S=>S,i={}){var h,b,R,A,Q;const S=document.getElementById("att-form-modal");S&&S.remove();const O=[{key:"present",label:"มา",labelAll:"มาทุกคน",color:"bg-emerald-500 text-white",bulkCls:"bg-emerald-50 text-emerald-700 hover:bg-emerald-100"},{key:"absent",label:"ขาด",labelAll:"ขาดทุกคน",color:"bg-red-500 text-white",bulkCls:"bg-red-50 text-red-600 hover:bg-red-100"},{key:"late",label:"สาย",labelAll:"สายทุกคน",color:"bg-amber-400 text-white",bulkCls:"bg-amber-50 text-amber-600 hover:bg-amber-100"},{key:"excused",label:"ลากิจ",labelAll:"ลากิจทุกคน",color:"bg-blue-400 text-white",bulkCls:"bg-blue-50 text-blue-600 hover:bg-blue-100"},{key:"sick",label:"ลาป่วย",labelAll:"ลาป่วยทุกคน",color:"bg-orange-400 text-white",bulkCls:"bg-orange-50 text-orange-600 hover:bg-orange-100"}],L=i.delegateMode===!0,I=!L&&j.length>1;let m=I;const u=document.createElement("div");u.id="att-form-modal",u.className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/50 p-4",u.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col">
      <!-- Header -->
      <div class="px-4 py-3 border-b flex-shrink-0 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <h3 class="font-bold text-gray-800 text-sm">${L?"เช็คชื่อแทนครู":"เช็คชื่อ"} — คาบที่ ${x}</h3>
            <p class="text-xs text-gray-400">${v} · ${r.class_name}${L&&((h=i.period)!=null&&h.period_no)?` · คาบเรียนที่ ${i.period.period_no}`:""}</p>
          </div>
          <button id="att-modal-close"
            class="text-gray-400 hover:text-gray-700 text-lg leading-none flex-shrink-0">✕</button>
        </div>
        <div class="flex items-center flex-wrap gap-1.5 ${L?"hidden":""}">
          <button id="btn-att-show-checkin-qr"
            class="text-xs px-3 py-1.5 bg-emerald-600 text-white rounded-xl font-bold flex items-center gap-1.5 hover:bg-emerald-700 active:scale-[0.98] transition shadow-sm"
            title="สร้าง QR สำหรับให้นักเรียนสแกนเพื่อเช็คชื่อคาบนี้">
            ▦ <span>แสดง QR เช็กชื่อ</span>
          </button>
          <button id="btn-att-scan-qr"
            class="text-xs px-3 py-1.5 bg-slate-900 text-white rounded-xl
                   font-bold flex items-center gap-1.5 hover:bg-slate-800 active:scale-[0.98] transition shadow-sm"
            title="สแกน QR Code ของนักเรียนเพื่อเช็คชื่อ">
            ${ke}
            <span>สแกน QR</span>
          </button>
          <button id="btn-att-import-studentcare"
            class="text-xs px-3 py-1.5 bg-indigo-600 text-white rounded-xl
                   font-bold flex items-center gap-1.5 hover:bg-indigo-700 active:scale-[0.98] transition shadow-sm"
            title="ดึงข้อมูลเช็คชื่อที่ส่งมาจากระบบดูแล (ต้องกดส่งจากหน้าระบบดูแลก่อน)">
            📥 <span>ระบบดูแล</span>
          </button>
          <button id="btn-att-export-studentcare"
            class="text-xs px-3 py-1.5 bg-purple-600 text-white rounded-xl
                   font-bold flex items-center gap-1.5 hover:bg-purple-700 active:scale-[0.98] transition shadow-sm"
            title="ส่งเช็คชื่อของวันนี้ไปรอให้บุ๊กมาร์กฝั่งระบบดูแลติ๊กให้อัตโนมัติ">
            📤 <span>ส่งไประบบดูแล</span>
          </button>
          ${I?`
          <!-- Toggle ทุกคาบ (ปุ่มสี) -->
          <button id="att-sync-btn"
            class="text-xs px-2.5 py-1.5 rounded-lg font-medium transition-all
                   bg-emerald-500 text-white shadow-sm"
            title="คลิกเพื่อเปิด/ปิดการบันทึกทุกคาบในวันนี้">
            ✓ ทุกคาบ (${j.length})
          </button>`:""}
          <!-- Bulk dropdown -->
          ${L?"":`<div class="relative" id="bulk-wrap">
            <button id="att-bulk-btn"
              class="text-xs px-2.5 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg
                     font-medium flex items-center gap-1 hover:bg-emerald-200 transition">
              <span id="bulk-label">✓ ทุกคน</span>
              <span class="opacity-60">▾</span>
            </button>
            <div id="att-bulk-dd"
              class="hidden absolute right-0 top-full mt-1 bg-white border border-gray-200
                     rounded-xl shadow-xl z-30 py-1 min-w-[130px]">
              ${O.map(E=>`
                <button class="bulk-opt w-full text-left text-xs px-3 py-2 font-medium
                  transition rounded-lg ${E.bulkCls}"
                  data-bulk="${E.key}" data-color="${E.color}" data-all-label="${E.labelAll}">
                  ${E.labelAll}
                </button>`).join("")}
            </div>
          </div>`}
        </div>
      </div>
      <!-- Student list -->
      <div class="overflow-y-auto flex-1 px-4 py-2 space-y-1">
        ${d.map((E,o)=>{var B;const $=((B=w[E.id])==null?void 0:B[x])??null,k=$;return`<div class="flex items-center gap-1.5 py-1.5 border-b border-gray-50" data-modal-sid="${E.id}">
            <span class="text-gray-400 text-xs w-5 text-right flex-shrink-0">${o+1}</span>
            ${E.image_url?`<img src="${E.image_url}" class="w-7 h-7 rounded object-cover flex-shrink-0" />`:'<div class="w-7 h-7 rounded bg-gray-100 flex items-center justify-center text-xs flex-shrink-0">👤</div>'}
            <span class="flex-1 text-sm text-gray-800 truncate min-w-0">${E.full_name}</span>
            <div class="flex gap-0.5 flex-shrink-0" data-att-touched="${!L&&$?"1":"0"}">
              ${O.map(g=>`
                <button class="att-modal-status text-xs px-1.5 py-1 rounded-lg border transition font-medium
                  ${k===g.key?g.color:"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}"
                  data-modal-sid="${E.id}" data-status="${g.key}" data-color="${g.color}">
                  ${g.label}
                </button>`).join("")}
            </div>
          </div>`}).join("")}
      </div>
      <!-- Save button -->
      <div class="px-5 py-4 border-t flex-shrink-0">
        <button id="att-modal-save"
          class="btn-primary w-full py-3 text-white font-semibold text-sm rounded-xl">
          💾 บันทึกการเช็คชื่อ
        </button>
      </div>
    </div>`,document.body.appendChild(u),(b=u.querySelector("#btn-att-show-checkin-qr"))==null||b.addEventListener("click",async E=>{var $,k;const o=E.currentTarget;o.disabled=!0,o.innerHTML="กำลังสร้าง QR...";try{const B=C??r.id,g=(I?j:[{n:x}]).map(P=>({displayNumber:Number(P.n),sessionNumber:Number(a(P.n)),current:Number(P.n)===Number(x)})),T=I&&m,s=T?g.map(P=>P.sessionNumber):[Number(a(x))],n=async P=>{const{data:K,error:Z}=await me.rpc("create_attendance_checkin_qr",{p_class_id:Number(B),p_display_class_id:Number(r.id),p_session_numbers:P,p_check_date:v});if(Z)throw Z;return K},f=await n(s),M=await Ht({token:f,className:r.class_name,subjectName:($=r.master_subjects)==null?void 0:$.subject_name,date:v,periods:g,students:d,defaultSessionNumber:x,createToken:n,everyPeriodEnabled:T,onEveryPeriodChange:P=>{m=P;const K=u.querySelector("#att-sync-btn");K&&(K.className=`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-all shadow-sm ${P?"bg-emerald-500 text-white":"bg-gray-200 text-gray-500"}`,K.innerHTML=P?`✓ ทุกคาบ (${j.length})`:`✗ ทุกคาบ (${j.length})`)}});if(!M)return;const{data:V,error:Y}=await me.rpc("get_attendance_qr_session_scans",{p_token:M});if(Y)throw Y;const H=new Set,F=new Map(g.map(P=>[P.sessionNumber,P.displayNumber]));for(const P of V??[]){const K=Number(P.student_id),Z=P.attendance_status,X=F.get(Number(P.session_number)),N=d.find(J=>Number(J.id)===K),W=u.querySelector(`[data-modal-sid="${K}"]`);if(!N||X==null||!O.some(J=>J.key===Z))continue;X===Number(x)&&W&&((k=W.querySelector("[data-att-touched]"))==null||k.setAttribute("data-att-touched","1"),W.querySelectorAll(".att-modal-status").forEach(J=>{var se;const te=J.dataset.status===Z;J.className=`att-modal-status text-xs px-1.5 py-1 rounded-lg border transition font-medium
              ${te?(se=O.find(ae=>ae.key===Z))==null?void 0:se.color:"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}`})),w[K]={...w[K]??{},[X]:Z};const U=document.querySelector(`.att-cell[data-sid="${K}"][data-session="${X}"]`),D=ce[Z];U&&D&&(Object.values(ce).forEach(J=>U.classList.remove(J.bg)),U.classList.add(D.bg),U.innerHTML=`<span class="${D.color}">${D.label}</span>`),H.add(K)}H.size&&z(`รับผลเช็กชื่อจาก QR แล้ว ${H.size} คน — โหลดสถานะกลับไว้ในฟอร์มแล้ว`,"success")}catch(B){z("สร้าง QR เช็กชื่อไม่สำเร็จ: "+ne(B),"error")}finally{o.disabled=!1,o.innerHTML="▦ <span>แสดง QR เช็กชื่อ</span>"}});const p=()=>{var E;u.remove(),(E=i.onClose)==null||E.call(i)},y=u.querySelector("#att-sync-btn");y&&y.addEventListener("click",()=>{m=!m,y.className=`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-all shadow-sm

        ${m?"bg-emerald-500 text-white":"bg-gray-200 text-gray-500"}`,y.innerHTML=m?`✓ ทุกคาบ (${j.length})`:`✗ ทุกคาบ (${j.length})`,z(m?`เปิด: บันทึกทั้ง ${j.length} คาบในวันที่ ${v}`:`ปิด: บันทึกเฉพาะคาบที่ ${x}`,m?"success":"info")});const _=u.querySelector("#att-bulk-btn"),c=u.querySelector("#att-bulk-dd"),e=u.querySelector("#bulk-label");_==null||_.addEventListener("click",E=>{E.stopPropagation(),c.classList.toggle("hidden")});const l=()=>c==null?void 0:c.classList.add("hidden");document.addEventListener("click",l,{once:!0}),u.querySelectorAll(".bulk-opt").forEach(E=>{E.addEventListener("click",o=>{o.stopPropagation();const $=E.dataset.bulk,k=E.dataset.color,B=E.dataset.allLabel;c.classList.add("hidden"),_.className=`text-xs px-2.5 py-1.5 rounded-lg font-medium flex items-center gap-1 transition ${k}`,e.textContent=B,d.forEach(g=>{var s;const T=u.querySelector(`[data-modal-sid="${g.id}"]`);(s=T==null?void 0:T.querySelector("[data-att-touched]"))==null||s.setAttribute("data-att-touched","1"),T==null||T.querySelectorAll(".att-modal-status").forEach(n=>{n.className=`att-modal-status text-xs px-1.5 py-1 rounded-lg border transition font-medium

            ${n.dataset.status===$?n.dataset.color:"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}`})}),document.addEventListener("click",l,{once:!0})})}),u.addEventListener("click",E=>{var g;const o=E.target.closest(".att-modal-status");if(!o)return;const $=o.dataset.modalSid,k=o.dataset.status,B=u.querySelector(`[data-modal-sid="${$}"]`);(g=B==null?void 0:B.querySelector("[data-att-touched]"))==null||g.setAttribute("data-att-touched","1"),B==null||B.querySelectorAll(".att-modal-status").forEach(T=>{T.className=`att-modal-status text-xs px-1.5 py-1 rounded-lg border transition font-medium

        ${T.dataset.status===k?T.dataset.color:"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}`})}),(R=u.querySelector("#btn-att-scan-qr"))==null||R.addEventListener("click",async()=>{var M,V,Y;const E=window._pp5DonorTierIndex>0,o=Kt(t==null?void 0:t.id,E);if(!o.allowed){(M=document.getElementById("att-scan-paywall"))==null||M.remove();const H=document.createElement("div");H.id="att-scan-paywall",H.className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60",H.innerHTML=`
        <div class="bg-white w-full max-w-sm rounded-2xl shadow-2xl flex flex-col p-6 text-center gap-4 relative animate-fade">
          <button id="pw-close-btn" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
          <div class="text-6xl mt-4">🔒</div>
          <p class="font-bold text-gray-800 text-lg">สิทธิ์การสแกนทดลองใช้งานเต็มแล้ว</p>
          <p class="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">ฟีเจอร์สแกน QR เพื่อเช็คชื่อคาบเรียนจำกัดทดลองฟรี ${o.limit} ครั้งต่อสัปดาห์สำหรับผู้ใช้งานทั่วไป<br><br>ร่วมสนับสนุนระบบเพื่อเปิดใช้งานแบบไม่จำกัดครับ</p>
          <button id="pw-donate-btn" class="mt-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition bg-gradient-to-r from-amber-500 to-orange-500">⭐ ดูรายละเอียด/สนับสนุนโครงการ</button>
        </div>`,document.body.appendChild(H),H.querySelector("#pw-close-btn").addEventListener("click",()=>H.remove()),H.querySelector("#pw-donate-btn").addEventListener("click",()=>{var F;H.remove(),(F=document.getElementById("btn-donate-float"))==null||F.click()});return}(V=document.getElementById("att-scanner-overlay"))==null||V.remove();const $=document.createElement("div");$.id="att-scanner-overlay",$.className="fixed inset-0 z-[95] flex flex-col bg-slate-950 items-center justify-center p-4",$.innerHTML=`
      <style>
        @keyframes laser-sweep {
          0% { top: 0%; opacity: 0.3; }
          50% { opacity: 0.9; }
          100% { top: 100%; opacity: 0.3; }
        }
        .animate-laser-move {
          position: absolute;
          animation: laser-sweep 2.2s infinite ease-in-out;
        }
        .scan-flash-success {
          animation: flash-green 0.6s ease-out;
        }
        .scan-flash-error {
          animation: flash-red 0.6s ease-out;
        }
        @keyframes flash-green {
          0% { box-shadow: inset 0 0 0 0px #10b981; }
          50% { box-shadow: inset 0 0 0 12px #10b981; }
          100% { box-shadow: inset 0 0 0 0px #10b981; }
        }
        @keyframes flash-red {
          0% { box-shadow: inset 0 0 0 0px #ef4444; }
          50% { box-shadow: inset 0 0 0 12px #ef4444; }
          100% { box-shadow: inset 0 0 0 0px #ef4444; }
        }
      </style>
      <div class="relative w-full max-w-sm max-h-[calc(100vh-2rem)] overflow-y-auto flex flex-col text-white">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <div>
            <h4 class="font-bold text-sm flex items-center gap-2">
              ${Me}
              <span>กล้องสแกนเช็คชื่อ</span>
            </h4>
            <p class="text-xs text-slate-400">เล็งกล้องไปที่ QR Code ของนักเรียน</p>
          </div>
          <button id="btn-close-att-scanner" class="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center font-bold">✕</button>
        </div>

        <!-- Camera Area -->
        <div id="att-scanner-container" class="relative overflow-hidden bg-slate-900 rounded-3xl w-full aspect-square border border-slate-800 shadow-inner flex flex-col items-center justify-center p-0 mb-4">
          <div id="att-camera-reader" class="w-full h-full rounded-2xl overflow-hidden"></div>
          
          <!-- Viewfinder -->
          <div class="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
            <div class="absolute inset-0 bg-black/30"></div>
            <div class="relative w-48 h-48 rounded-2xl border border-white/20 shadow-[0_0_0_9999px_rgba(0,0,0,0.4)]">
              <!-- Corners -->
              <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-400 rounded-tl"></div>
              <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-400 rounded-tr"></div>
              <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-400 rounded-bl"></div>
              <div class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-400 rounded-br"></div>
              <!-- Laser sweeper -->
              <div class="w-full h-0.5 bg-emerald-400 animate-laser-move"></div>
            </div>
          </div>
        </div>
        <button id="btn-att-face-scan" type="button" class="w-full mb-3 rounded-xl border border-emerald-700/50 bg-emerald-950/60 px-3 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-900">หรือสลับไปสแกนใบหน้า</button>

        <!-- Feedback Panel (Dynamic) -->
        <div id="scan-feedback-panel" class="mb-4 min-h-[100px]">
          <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center text-xs text-slate-400">
            ยังไม่มีข้อมูลสแกนในคาบเรียนนี้
          </div>
        </div>

        <!-- Scanned Students List -->
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-3">
          <div class="flex items-center justify-between gap-2 mb-2">
            <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">นักเรียนที่สแกนแล้ว (มาเรียน)</p>
            <span id="scan-history-count" class="text-[10px] font-bold text-emerald-400">0 คน</span>
          </div>
          <div id="scan-history-list" class="space-y-1.5 text-xs max-h-56 overflow-y-auto pr-1">
            <p class="text-slate-500 text-center py-1">ยังไม่มีประวัติ</p>
          </div>
        </div>
      </div>`,document.body.appendChild($);let k=null;const B=[],g=new Map,T=H=>{const F=u.querySelector(`[data-modal-sid="${H}"]`),P=F==null?void 0:F.querySelector("[data-att-touched]"),K=Array.from((F==null?void 0:F.querySelectorAll(".att-modal-status"))??[]).find(Z=>!Z.className.includes("bg-white"));return{touched:(P==null?void 0:P.dataset.attTouched)==="1",status:(K==null?void 0:K.dataset.status)??null}},s=(H,F)=>{const P=u.querySelector(`[data-modal-sid="${H}"]`),K=P==null?void 0:P.querySelector("[data-att-touched]");K&&(K.dataset.attTouched=F!=null&&F.touched?"1":"0"),P==null||P.querySelectorAll(".att-modal-status").forEach(Z=>{const X=O.find(N=>N.key===Z.dataset.status);Z.className=`att-modal-status text-xs px-1.5 py-1 rounded-lg border transition font-medium
          ${F!=null&&F.status&&Z.dataset.status===F.status?(X==null?void 0:X.color)??Z.dataset.color:"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}`})},n=()=>{const H=$.querySelector("#scan-history-list"),F=$.querySelector("#scan-history-count");if(F&&(F.textContent=`${B.length} คน`),!!H){if(!B.length){H.innerHTML='<p class="text-slate-500 text-center py-1">ยังไม่มีประวัติ</p>';return}H.innerHTML=B.map((P,K)=>`
        <div class="flex items-center gap-2 text-xs py-1.5 border-b border-slate-800/60 last:border-b-0">
          <span class="w-6 text-center text-slate-500 font-mono flex-shrink-0">${B.length-K}</span>
          <span class="font-medium text-slate-200 truncate flex-1 min-w-0">${G(P.full_name)}</span>
          <span class="text-emerald-400 font-bold text-[10px] flex-shrink-0">มา</span>
          <button type="button"
            class="btn-att-cancel-scan-row px-2 py-1 rounded-lg bg-red-950/50 text-red-300 border border-red-800/70 hover:bg-red-500 hover:text-white transition text-[10px] font-bold flex-shrink-0"
            data-sid="${P.id}">
            ยกเลิก
          </button>
        </div>
      `).join("")}};(Y=$.querySelector("#scan-history-list"))==null||Y.addEventListener("click",H=>{const F=H.target.closest(".btn-att-cancel-scan-row");if(!F)return;const P=Number(F.dataset.sid),K=B.findIndex(N=>Number(N.id)===P);if(K===-1)return;const[Z]=B.splice(K,1);s(P,g.get(P)),g.delete(P),n();const X=$.querySelector("#scan-feedback-panel");X&&(X.innerHTML=`
          <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center text-xs text-slate-400 animate-fade">
            ยกเลิกการสแกนของ <span class="font-bold text-slate-200">${G(Z.full_name)}</span> แล้ว
          </div>`),z(`ยกเลิกการสแกนของ ${Z.full_name} แล้ว`,"success")});const f=async()=>{k&&await k.stop().catch(()=>{}),d.forEach(H=>{const F=u.querySelector(`[data-modal-sid="${H.id}"]`),P=F==null?void 0:F.querySelector("[data-att-touched]");if(!((P==null?void 0:P.dataset.attTouched)==="1")){const Z=u.querySelector(`.att-modal-status[data-modal-sid="${H.id}"][data-status="absent"]`);Z&&(Z.classList.contains("bg-red-500")||Z.click())}}),$.remove()};$.querySelector("#btn-close-att-scanner").addEventListener("click",f);try{const H=await Qe();k=new H("att-camera-reader"),$.querySelector("#btn-att-face-scan").addEventListener("click",async()=>{if(k){try{await k.stop()}catch{}k=null}try{await Lt({purpose:"class_attendance",contextKind:"class",contextKey:C,students:d,title:`สแกนใบหน้าเช็คชื่อ · ${r.class_name}`,onMatch:X=>Z(X.student_code),onClose:async()=>{if(document.body.contains($))try{const X=await Qe();k=new X("att-camera-reader"),await k.start({facingMode:"environment"},{fps:25,aspectRatio:1},N=>Z(N),()=>{})}catch(X){z("เปิดกล้อง QR ต่อไม่สำเร็จ: "+X.message,"error")}}})}catch(X){z(ne(X),"error"),document.body.contains($)&&!k&&(k=new H("att-camera-reader"),await k.start({facingMode:"environment"},{fps:25,aspectRatio:1},N=>Z(N),()=>{}))}});let F=null,P=0,K=!1;const Z=X=>{const N=$.querySelector("#att-scanner-container"),W=$.querySelector("#scan-feedback-panel"),U=J=>{const te=J?"scan-flash-success":"scan-flash-error";N.classList.add(te),setTimeout(()=>N.classList.remove(te),600)};let D=null;try{let J=X;if(X.startsWith("SQ:")){const[ee,de,ie]=X.split(":"),fe=parseInt(ie,10),$e=Math.floor(Date.now()/1e3)-fe;if($e>60||$e<-60)throw new Error("QR Code หมดอายุแล้ว");J=de}if(D=d.find(ee=>ee.student_code===J),!D)throw new Error("ไม่พบรายชื่อในคลาสเรียนนี้");if(B.some(ee=>ee.id===D.id))throw new Error("เช็คชื่อซ้ำ! นักเรียนคนนี้ได้รับการสแกนไปแล้ว");g.has(D.id)||g.set(D.id,T(D.id));const se=u.querySelector(`.att-modal-status[data-modal-sid="${D.id}"][data-status="present"]`);se&&(se.classList.contains("bg-emerald-500")||se.click()),Fe("success"),U(!0),!E&&!K&&(Ut(t==null?void 0:t.id,o.weekMonday),K=!0),B.unshift(D);const ae=D.image_url?`<img src="${D.image_url}" class="w-12 h-16 object-cover object-top rounded-xl border border-slate-700" />`:`<div class="w-12 h-16 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 font-bold text-lg flex items-center justify-center">${D.full_name.charAt(0)}</div>`;W.innerHTML=`
            <div class="bg-emerald-950/40 border border-emerald-800/80 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-fade">
              ${ae}
              <div class="flex-1 min-w-0 text-left">
                <span class="inline-block px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">✓ สแกนสำเร็จ</span>
                <h4 class="font-extrabold text-slate-200 text-sm mt-1 truncate">${D.full_name}</h4>
                <p class="text-xs text-slate-400 truncate">รหัส ${D.student_code}</p>
              </div>
            </div>`,n()}catch(J){Fe("error"),U(!1);const te=D?D.full_name:"ไม่พบข้อมูล",se=D?`รหัส ${D.student_code}`:`ข้อมูลดิบ: ${X}`;W.innerHTML=`
            <div class="bg-red-950/40 border border-red-800/80 rounded-2xl p-3 shadow-lg flex items-center gap-3 animate-fade">
              <div class="w-12 h-16 rounded-xl bg-red-950/80 border border-red-900 text-red-400 font-bold text-xl flex items-center justify-center">❌</div>
              <div class="flex-1 min-w-0 text-left">
                <span class="inline-block px-2 py-0.5 rounded-full bg-red-500/20 text-red-450 text-[10px] font-bold">เกิดข้อผิดพลาด</span>
                <h4 class="font-bold text-slate-200 text-sm mt-1 truncate">${te}</h4>
                <p class="text-xs text-slate-400 truncate">${se}</p>
                <p class="text-xs font-bold text-red-500 mt-1">${J.message}</p>
              </div>
            </div>`}};await Et("class_attendance","qr"),await k.start({facingMode:"environment"},{fps:25,aspectRatio:1},X=>{X===F&&Date.now()-P<2e3||(F=X,P=Date.now(),Z(X))},()=>{})}catch(H){console.error("Attendance QR scanner initialization failed:",H),z("ไม่สามารถเปิดกล้องได้: "+H.message,"error")}}),(A=u.querySelector("#btn-att-import-studentcare"))==null||A.addEventListener("click",async()=>{const E=qe(d,r);if(!E){z("หาห้องเรียนของนักเรียนในคลาสนี้ไม่เจอ","error");return}const o=(window._pp5DonorTierIndex??0)>=2,$=Te(t==null?void 0:t.id,E,o);if(!$.allowed){Ie($.claimedRoom,E);return}!o&&!$.claimedRoom&&Ae(t==null?void 0:t.id,E);let k;try{k=await xt(E,v,nt(d,r,E))}catch(T){z("ดึงข้อมูลไม่สำเร็จ: "+ne(T),"error");return}if(!k.length){z(`ยังไม่มีข้อมูลจากระบบดูแลสำหรับห้อง ${E} วันที่ ${v} — ไปกดส่งข้อมูลจากหน้าระบบดูแลก่อน`,"warning");return}const B={};k.forEach(T=>{(!B[T.student_code]||T.main_room===E)&&(B[T.student_code]=T)});const g=d.map(T=>({student:T,staged:B[T.student_code]})).filter(T=>T.staged);if(!g.length){z("มีข้อมูลจากระบบดูแลสำหรับวันนี้ แต่ไม่ตรงกับรหัสนักเรียนในห้องนี้เลยสักคน","error");return}Nt(g,()=>{g.forEach(({student:T,staged:s})=>{var f;const n=u.querySelector(`[data-modal-sid="${T.id}"]`);(f=n==null?void 0:n.querySelector("[data-att-touched]"))==null||f.setAttribute("data-att-touched","1"),n==null||n.querySelectorAll(".att-modal-status").forEach(M=>{M.className=`att-modal-status text-xs px-1.5 py-1 rounded-lg border transition font-medium
            ${M.dataset.status===s.status?M.dataset.color:"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}`})}),z(`นำเข้าข้อมูล ${g.length} คนจากระบบดูแลแล้ว — ตรวจสอบแล้วกด "บันทึกการเช็คชื่อ" อีกครั้ง`,"success")})}),(Q=u.querySelector("#btn-att-export-studentcare"))==null||Q.addEventListener("click",async()=>{const E=qe(d,r);if(!E){z("หาห้องเรียนของนักเรียนในคลาสนี้ไม่เจอ","error");return}const o=(window._pp5DonorTierIndex??0)>=2,$=Te(t==null?void 0:t.id,E,o);if(!$.allowed){Ie($.claimedRoom,E);return}!o&&!$.claimedRoom&&Ae(t==null?void 0:t.id,E);const k=d.map(g=>{const T=u.querySelector(`[data-modal-sid="${g.id}"]`),s=Array.from((T==null?void 0:T.querySelectorAll(".att-modal-status"))??[]).find(f=>!f.className.includes("bg-white")),n=(s==null?void 0:s.dataset.status)??"present";return{studentCode:g.student_code,status:n,studentName:g.full_name,classId:r.id,roomAliases:Yt(g,E)}}),B=u.querySelector("#btn-att-export-studentcare");B.disabled=!0,B.textContent="กำลังส่ง...";try{await pt(E,v,k),z(`ส่งเช็คชื่อ ${k.length} คนไปรอที่ระบบดูแลแล้ว — ไปเปิดหน้าระบบดูแลห้อง ${E} วันที่ ${v} แล้วกดปุ่มบุ๊กมาร์ก "ส่งจาก pp5" ได้เลย`,"success")}catch(g){z("ส่งไม่สำเร็จ: "+ne(g),"error")}finally{B.disabled=!1,B.innerHTML="📤 <span>ส่งไประบบดูแล</span>"}}),u.querySelector("#att-modal-close").addEventListener("click",p),u.addEventListener("click",E=>{E.target===u&&p()}),i.autoOpenScanner&&setTimeout(()=>{var E;return(E=u.querySelector("#btn-att-scan-qr"))==null?void 0:E.click()},150),u.querySelector("#att-modal-save").addEventListener("click",async()=>{var $;if(q.has(v)){z("วันหยุดโรงเรียน — ไม่สามารถบันทึกได้","warning"),p();return}const E=u.querySelector("#att-modal-save");E.disabled=!0,E.textContent="กำลังบันทึก...";const o=I&&m?j.map(k=>k.n):[x];try{const k=d.flatMap(g=>{const T=u.querySelector(`[data-modal-sid="${g.id}"]`),s=Array.from((T==null?void 0:T.querySelectorAll(".att-modal-status"))??[]).find(n=>!n.className.includes("bg-white"));return s?[{student:g,status:s.dataset.status}]:[]}),B=[];for(const g of o)for(const{student:T,status:s}of k)w[T.id]={...w[T.id]??{},[g]:s},B.push({class_id:C??r.id,student_id:T.id,session_number:a(g),check_date:v,status:s});if(L)for(let g=B.length-1;g>=0;g--){const T=u.querySelector(`[data-modal-sid="${B[g].student_id}"]`);(($=T==null?void 0:T.querySelector("[data-att-touched]"))==null?void 0:$.dataset.attTouched)!=="1"&&B.splice(g,1)}if(!B.length){z("เลือกสถานะนักเรียนอย่างน้อย 1 คนก่อนบันทึก","warning"),E.disabled=!1,E.textContent="💾 บันทึกการเช็คชื่อ";return}await we(B),B.forEach(g=>{const T=document.querySelector(`.att-cell[data-sid="${g.student_id}"][data-session="${g.session_number}"]`);if(!T)return;Object.values(ce).forEach(n=>T.classList.remove(n.bg));const s=ce[g.status];s&&(T.classList.add(s.bg),T.innerHTML=`<span class="${s.color}">${s.label}</span>`)}),z(`บันทึก${o.length>1?` ${o.length} คาบ`:""} แล้ว ✅`,"success"),p()}catch(k){z("บันทึกไม่สำเร็จ: "+ne(k),"error"),E.disabled=!1,E.textContent="💾 บันทึกการเช็คชื่อ"}})}async function Ht({token:t,className:r,subjectName:d,date:w,periods:x,students:v,createToken:j,everyPeriodEnabled:q,onEveryPeriodChange:C}){var k,B,g,T;(k=document.getElementById("attendance-checkin-qr-modal"))==null||k.remove();const a=document.createElement("div");a.id="attendance-checkin-qr-modal",a.className="fixed inset-0 z-[260] flex items-center justify-center bg-slate-950/75 p-3 sm:p-5",a.innerHTML=`
    <section data-qr-shell class="flex h-[min(94dvh,900px)] max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white text-left shadow-2xl">
      <header class="flex flex-shrink-0 items-start justify-between gap-3 border-b border-gray-100 px-4 py-3 sm:px-6 sm:py-4">
        <div class="min-w-0">
          <h3 class="text-lg font-extrabold text-gray-900 sm:text-xl">QR Code เช็กชื่อ</h3>
          <p class="mt-1 truncate text-sm font-semibold text-gray-700">${G(r)}${d?` · ${G(d)}`:""}</p>
          <p class="text-xs text-gray-500">${G(w)}</p>
          ${x.length>1?`<button type="button" data-every-period class="mt-2 min-h-10 rounded-xl px-3 py-2 text-xs font-bold transition ${q?"bg-emerald-600 text-white":"bg-gray-100 text-gray-700"}">
            ${q?"✓":"✗"} ทุกคาบ (${x.length})
          </button>`:""}
        </div>
        <div class="flex flex-shrink-0 items-center gap-2">
          <button type="button" data-fullscreen class="min-h-11 rounded-xl border border-gray-200 px-3 text-sm font-bold text-gray-700 hover:bg-gray-50" aria-label="ขยาย QR เต็มจอ">⛶ <span data-fullscreen-label>เต็มจอ</span></button>
          <button type="button" data-close class="flex h-11 w-11 items-center justify-center rounded-xl text-2xl text-gray-500 hover:bg-gray-100" aria-label="ปิด QR">×</button>
        </div>
      </header>
      <div data-qr-layout class="flex min-h-0 flex-1 overflow-y-auto p-2 sm:p-3">
        <section data-qr-wrap class="flex min-h-0 min-w-0 flex-1 flex-col items-center justify-start rounded-2xl bg-slate-50 px-2 py-2 sm:px-3 sm:py-3">
          <div data-qr-box class="relative mx-auto flex aspect-square flex-shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white p-2 shadow-sm" style="width:min(92vw,900px)">
            <canvas data-qr class="h-full w-full"></canvas>
            <div data-expired-overlay class="absolute inset-2 z-10 hidden items-center justify-center rounded-xl bg-white/80 p-5 text-center backdrop-blur-[2px]">
              <button type="button" data-refresh-qr class="min-h-12 rounded-2xl bg-emerald-700 px-6 py-3 text-base font-extrabold text-white shadow-lg hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-70">ออก QR Code ใหม่</button>
            </div>
          </div>
          <p data-qr-periods class="mt-2 text-sm font-bold text-gray-800"></p>
          <div class="mt-1 w-full max-w-3xl">
            <div class="h-2.5 w-full overflow-hidden rounded-full bg-gray-200" role="progressbar" aria-label="เวลาที่ QR ใช้งานได้" aria-valuemin="0" aria-valuemax="90" aria-valuenow="90">
              <div data-expiry-bar class="h-full w-full rounded-full bg-emerald-600 transition-[width] duration-1000 ease-linear"></div>
            </div>
            <p data-expiry class="mt-2 text-center text-sm font-bold text-amber-700">QR นี้ใช้ได้ 90 วินาที</p>
          </div>
          <p class="mt-1 max-w-3xl text-center text-xs leading-relaxed text-gray-600">ให้นักเรียนเปิดหน้าโปรไฟล์ในระบบ แล้วกด “เปิดกล้องเช็กชื่อ / เช็กอิน” เพื่อสแกน QR นี้</p>
        </section>
      </div>
      <footer class="flex flex-shrink-0 justify-end border-t border-gray-100 px-4 py-3 sm:px-6">
        <button type="button" data-close class="min-h-11 w-full rounded-xl border border-gray-200 px-5 text-sm font-bold text-gray-700 hover:bg-gray-50 sm:w-auto">กลับไปเช็คชื่อ</button>
      </footer>
    </section>`;const i=document.createElement("div");i.className="pointer-events-none fixed right-3 top-3 z-[360] flex w-[min(20rem,calc(100vw-1.5rem))] flex-col gap-2 text-left",i.setAttribute("aria-live","polite"),i.setAttribute("aria-label","สถานะการสแกนเช็กชื่อ"),a.appendChild(i),document.body.appendChild(a);let S=null,O=null,L=t,I=90,m=!1,u=q;const p=new Set,y=[];let _=null,c;const e=new Promise(s=>{c=s}),l=document.getElementById("att-form-modal"),h=()=>{var s;S&&clearInterval(S),O&&clearInterval(O),_&&clearTimeout(_),y.length=0,window.removeEventListener("resize",b),a.remove(),l!=null&&l.isConnected&&(l.classList.remove("hidden"),(s=l.querySelector("#btn-att-show-checkin-qr"))==null||s.focus()),c(L)},b=()=>{const s=a.querySelector("[data-qr-layout]"),n=a.querySelector("[data-qr-wrap]"),f=a.querySelector("[data-qr-box]");if(!s||!n||!f)return;const M=window.getComputedStyle(n),V=X=>Number.parseFloat(X)||0,Y=V(M.paddingLeft)+V(M.paddingRight),H=V(M.paddingTop)+V(M.paddingBottom),F=[...n.children].filter(X=>X!==f).reduce((X,N)=>{const W=window.getComputedStyle(N);return X+N.getBoundingClientRect().height+V(W.marginTop)+V(W.marginBottom)},0),P=n.clientWidth-Y,K=n.clientHeight-H-F-8,Z=Math.max(160,Math.floor(Math.min(P,K,900)));f.style.width=`${Z}px`};window.addEventListener("resize",b);const R=s=>{const n=a.querySelector("[data-qr-shell]"),f=a.querySelector("[data-qr-box]"),M=a.querySelector("[data-fullscreen]");if(!n||!f||!M)return;a.classList.toggle("p-0",s),a.classList.toggle("p-3",!s),a.classList.toggle("sm:p-5",!s),n.classList.toggle("h-[100dvh]",s),n.classList.toggle("max-h-none",s),n.classList.toggle("max-w-none",s),n.classList.toggle("rounded-none",s),n.classList.toggle("h-[min(94dvh,900px)]",!s),n.classList.toggle("max-h-[94dvh]",!s),n.classList.toggle("max-w-5xl",!s),n.classList.toggle("rounded-3xl",!s),requestAnimationFrame(b),M.setAttribute("aria-label",s?"ย่อหน้าต่าง QR":"ขยาย QR เต็มจอ");const V=M.querySelector("[data-fullscreen-label]");V&&(V.textContent=s?"ย่อ":"เต็มจอ")};a.querySelectorAll("[data-close]").forEach(s=>s.addEventListener("click",h)),(B=a.querySelector("[data-fullscreen]"))==null||B.addEventListener("click",s=>{var n;R(((n=s.currentTarget.querySelector("[data-fullscreen-label]"))==null?void 0:n.textContent)!=="ย่อ")}),a.addEventListener("click",s=>{s.target===a&&h()});const A=()=>{if(!a.isConnected||_||!y.length)return;const s=y.shift();i.replaceChildren(s),_=window.setTimeout(()=>{_=null,i.replaceChildren(),A()},4e3)},Q=async s=>{if(m||!s||!a.isConnected)return[];m=!0;try{const{data:n,error:f}=await me.rpc("get_attendance_qr_session_scans",{p_token:s});if(f)throw f;const M=n??[];for(const V of M){const Y=Number(V.student_id);if(!Number.isFinite(Y)||p.has(Y))continue;const H=v.find(Z=>Number(Z.id)===Y);if(!H)continue;p.add(Y);const F=String(H.image_url??""),P=/^(https?:\/\/|\/)/i.test(F)?F:"",K=document.createElement("div");K.className="pointer-events-none flex items-center gap-3 rounded-2xl bg-emerald-700 px-3 py-2.5 text-white shadow-lg ring-1 ring-white/30",K.setAttribute("role","status"),K.innerHTML=`${P?`<img src="${G(P)}" alt="" class="h-10 w-10 flex-shrink-0 rounded-full border-2 border-white/80 object-cover" />`:'<div class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-emerald-800 text-lg font-bold">✓</div>'}
          <div class="min-w-0"><p class="text-xs font-semibold text-emerald-50">เช็กชื่อสำเร็จ</p><p class="truncate text-sm font-extrabold">${G(H.full_name??"นักเรียน")}</p></div>`,y.push(K)}return A(),M}catch{return[]}finally{m=!1}},E=()=>{var s,n;return u?x.map(f=>f.sessionNumber):[((s=x.find(f=>f.current))==null?void 0:s.sessionNumber)??((n=x[0])==null?void 0:n.sessionNumber)]},o=()=>{const s=new Set(E()),n=x.filter(M=>s.has(M.sessionNumber)).map(M=>M.displayNumber),f=a.querySelector("[data-qr-periods]");f&&(f.textContent=`QR นี้เช็กชื่อคาบที่ ${n.join(", ")}`)},$=()=>{var M,V;S&&clearInterval(S),O&&clearInterval(O),I=90;const s=a.querySelector("[data-expiry]"),n=a.querySelector("[data-expiry-bar]"),f=a.querySelector('[role="progressbar"]');(M=a.querySelector("[data-expired-overlay]"))==null||M.classList.add("hidden"),(V=a.querySelector("[data-qr]"))==null||V.classList.remove("opacity-20"),n&&(n.style.width="100%"),f&&f.setAttribute("aria-valuenow","90"),s&&(s.textContent="QR นี้ใช้ได้ 90 วินาที"),Q(L),O=setInterval(()=>Q(L),1500),S=setInterval(()=>{var Y,H;I=Math.max(0,I-1),n&&(n.style.width=`${I/90*100}%`),f&&f.setAttribute("aria-valuenow",String(I)),s&&(s.textContent=I>0?`QR นี้ใช้ได้อีก ${I} วินาที`:"QR หมดอายุแล้ว กดปุ่มกลาง QR Code เพื่อออกใหม่"),I<=0&&(clearInterval(S),O&&clearInterval(O),(Y=a.querySelector("[data-qr]"))==null||Y.classList.add("opacity-20"),(H=a.querySelector("[data-expired-overlay]"))==null||H.classList.remove("hidden"))},1e3)};return await Ee.toCanvas(a.querySelector("[data-qr]"),`PP5ATT:${L}`,{width:768,margin:2,color:{dark:"#111827",light:"#ffffff"}}),o(),b(),$(),(g=a.querySelector("[data-refresh-qr]"))==null||g.addEventListener("click",async s=>{const n=s.currentTarget,f=a.querySelector("[data-every-period]");if(!n.disabled){n.disabled=!0,n.textContent="กำลังสร้าง QR ใหม่...",f&&(f.disabled=!0);try{const M=await j(E());if(!a.isConnected)return;await Ee.toCanvas(a.querySelector("[data-qr]"),`PP5ATT:${M}`,{width:768,margin:2,color:{dark:"#111827",light:"#ffffff"}}),L=M,p.clear(),y.length=0,i.replaceChildren(),_&&clearTimeout(_),_=null,n.disabled=!1,n.textContent="ออก QR Code ใหม่",$()}catch(M){z("ออก QR Code ใหม่ไม่สำเร็จ: "+ne(M),"error"),n.disabled=!1,n.textContent="ลองออก QR Code ใหม่อีกครั้ง"}finally{f!=null&&f.isConnected&&(f.disabled=!1)}}}),(T=a.querySelector("[data-every-period]"))==null||T.addEventListener("click",async s=>{var V,Y;const n=s.currentTarget,f=!u,M=f?x.map(H=>H.sessionNumber):[((V=x.find(H=>H.current))==null?void 0:V.sessionNumber)??((Y=x[0])==null?void 0:Y.sessionNumber)];n.disabled=!0;try{const H=await j(M);if(!a.isConnected)return;await Ee.toCanvas(a.querySelector("[data-qr]"),`PP5ATT:${H}`,{width:768,margin:2,color:{dark:"#111827",light:"#ffffff"}}),L=H,u=f,p.clear(),y.length=0,i.replaceChildren(),_&&clearTimeout(_),_=null,n.className=`mt-4 rounded-xl px-3 py-2 text-xs font-bold transition ${u?"bg-emerald-500 text-white":"bg-gray-100 text-gray-600"}`,n.innerHTML=`${u?"✓":"✗"} ทุกคาบ (${x.length})`,o(),requestAnimationFrame(b),C==null||C(u),$()}catch(H){z("เปลี่ยนการเช็คทุกคาบไม่สำเร็จ: "+ne(H),"error")}finally{n.isConnected&&(n.disabled=!1)}}),e}async function cs(t){var C;be("attendance"),ge("เช็คชื่อ","attendance");const r=window._preSelectClass??null;window._preSelectClass=null;const d=await _e((t==null?void 0:t.id)??null).catch(()=>[]),w=tt();if(oe(`<div class="animate-fade">
    <div class="flex items-center justify-between mb-5">
      <div>
        <p class="text-xs text-gray-400 mt-0.5">เลือกวิชาและวันที่เพื่อเช็คชื่อ</p>
      </div>
    </div>
    ${d.length?`
    <!-- Selector -->
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-5 mb-5">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">ห้องเรียน / วิชา</label>
          <select id="att-class" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-400">
            <option value="">— เลือกห้อง —</option>
            ${d.map(a=>{var i;return`<option value="${a.id}" ${String(a.id)===String(r)?"selected":""}>${a.class_name} — ${((i=a.master_subjects)==null?void 0:i.subject_name)??"—"}</option>`}).join("")}
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">วันที่</label>
          <input id="att-date" type="date" value="${w}"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-400" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">คาบที่</label>
          <input id="att-period" type="number" min="1" max="8" value="1"
            class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-400" />
        </div>
      </div>
      <button id="att-load-btn"
        class="mt-3 btn-primary px-5 py-2 text-white text-sm font-medium rounded-xl w-full sm:w-auto">
        โหลดรายชื่อ
      </button>
    </div>
    <!-- Student List -->
    <div id="att-student-wrap"></div>`:`
    <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-16 text-center text-gray-400">
      <p class="text-4xl mb-3">✅</p>
      <p class="font-medium">ยังไม่มีห้องเรียน</p>
      <p class="text-xs mt-1">ลงทะเบียนห้องเรียนก่อน</p>
    </div>`}
  </div>`),!d.length)return;r&&setTimeout(()=>{var a;return(a=document.getElementById("att-load-btn"))==null?void 0:a.click()},100);const x=[{key:"present",label:"มา",color:"bg-emerald-500 text-white",border:"border-emerald-500"},{key:"absent",label:"ขาด",color:"bg-red-500 text-white",border:"border-red-500"},{key:"late",label:"สาย",color:"bg-amber-400 text-white",border:"border-amber-400"},{key:"sick",label:"ลาป่วย",color:"bg-blue-400 text-white",border:"border-blue-400"},{key:"excused",label:"ลากิจ",color:"bg-purple-400 text-white",border:"border-purple-400"}];let v=[],j={};const q=()=>{var O;const a=document.getElementById("att-student-wrap");if(!a)return;if(!v.length){a.innerHTML=`<div class="bg-white rounded-2xl border border-gray-200 shadow-md p-10 text-center text-gray-400">
        <p class="text-3xl mb-2">👦</p><p>ไม่พบนักเรียน</p></div>`;return}const i=Object.values(j).filter(L=>L==="present").length,S=Object.values(j).filter(L=>L==="absent").length;a.innerHTML=`
      <!-- Summary bar -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4 mb-4 flex items-center justify-between">
        <div class="flex gap-4 text-sm">
          <span class="text-emerald-600 font-semibold">มา ${i}</span>
          <span class="text-red-500 font-semibold">ขาด ${S}</span>
          <span class="text-gray-400">รวม ${v.length}</span>
        </div>
        <div class="flex gap-2">
          <button onclick="window._attSetAll('present')"
            class="text-xs px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200">✓ มาทุกคน</button>
          <button id="att-save-btn"
            class="btn-primary px-4 py-1.5 text-white text-xs font-semibold rounded-lg">
            💾 บันทึก
          </button>
        </div>
      </div>
      <!-- Student rows -->
      <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
            <tr>
              <th class="px-4 py-3 text-left w-8">#</th>
              <th class="px-4 py-3 text-left">นักเรียน</th>
              <th class="px-4 py-3 text-center">สถานะ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            ${v.map((L,I)=>{const m=j[L.id]??"present";return`
              <tr class="hover:bg-gray-50 transition" data-sid="${L.id}">
                <td class="px-4 py-2 text-gray-400 text-xs">${I+1}</td>
                <td class="px-4 py-2">
                  <div class="flex items-center gap-2">
                    ${L.image_url?`<img src="${L.image_url}" class="w-6 h-8 rounded-md object-cover flex-shrink-0 border border-gray-200" />`:""}
                    <div>
                      <p class="font-medium text-gray-800 text-sm">${L.full_name}</p>
                      <p class="text-xs text-gray-400 font-mono">${L.student_code}</p>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-2">
                  <div class="flex gap-1 justify-center flex-wrap">
                    ${x.map(u=>`
                    <button class="att-status-btn text-xs px-2 py-1 rounded-lg border transition font-medium
                      ${m===u.key?u.color+" "+u.border:"bg-white text-gray-500 border-gray-200 hover:border-gray-400"}"
                      data-sid="${L.id}" data-status="${u.key}">
                      ${u.label}
                    </button>`).join("")}
                  </div>
                </td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>`,document.querySelectorAll(".att-status-btn").forEach(L=>{L.addEventListener("click",()=>{const{sid:I,status:m}=L.dataset;j[I]=m,document.querySelectorAll(`.att-status-btn[data-sid="${I}"]`).forEach(u=>{const p=x.find(y=>y.key===u.dataset.status);u.className=u.className.replace(/bg-\w+-\d+ text-white border-\w+-\d+/g,""),u.dataset.status===m?u.classList.add(...p.color.split(" "),p.border):u.classList.add("bg-white","text-gray-500","border-gray-200")}),q()})}),(O=document.getElementById("att-save-btn"))==null||O.addEventListener("click",async()=>{var p,y,_;const L=document.getElementById("att-class").value,I=document.getElementById("att-date").value,m=parseInt(document.getElementById("att-period").value)||1,u=document.getElementById("att-save-btn");if(!L||!I){z("กรุณาเลือกห้องและวันที่","warning");return}u.disabled=!0,u.textContent="กำลังบันทึก...";try{const c=d.find(E=>String(E.id)===L),e=((p=c==null?void 0:c.master_subjects)==null?void 0:p.credit)??1,l=((y=c==null?void 0:c.master_subjects)==null?void 0:y.subject_group)==="ACDMVOC",h=l?await he(c.id).catch(()=>[]):[],R=(c?ve(c,e,h.length?h:null,l):[]).filter(E=>E.ds===I),A=((_=R[m-1]??R[0]??null)==null?void 0:_.n)??null,Q=v.map(E=>({class_id:Number(L),student_id:E.id,check_date:I,period_no:m,session_number:A,status:j[E.id]??"present"}));await we(Q),z(`บันทึกเช็คชื่อ ${Q.length} คน สำเร็จ ✅`,"success")}catch(c){z("บันทึกไม่สำเร็จ: "+ne(c),"error")}finally{u.disabled=!1,u.textContent="💾 บันทึก"}})};window._attSetAll=a=>{v.forEach(i=>{j[i.id]=a}),q()},(C=document.getElementById("att-load-btn"))==null||C.addEventListener("click",async()=>{var O,L,I;const a=document.getElementById("att-class").value,i=document.getElementById("att-date").value;if(!a){z("กรุณาเลือกห้องเรียน","warning");return}const S=document.getElementById("att-load-btn");S.disabled=!0,S.textContent="กำลังโหลด...";try{const{data:m}=await(await pe(async()=>{const{supabase:A}=await import("./supabase-BV-W2lsh.js").then(Q=>Q.a);return{supabase:A}},[])).supabase.from("class_students").select("student_id, students(id, student_code, full_name, image_url, main_room)").eq("class_id",a).order("students(student_code)");v=(m??[]).map(A=>A.students).filter(Boolean);const u=await ot(Number(a),i),p=d.find(A=>String(A.id)===a),y=((O=p==null?void 0:p.master_subjects)==null?void 0:O.credit)??1,_=((L=p==null?void 0:p.master_subjects)==null?void 0:L.subject_group)==="ACDMVOC",c=_?await he(p.id).catch(()=>[]):[],e=p?ve(p,y,c.length?c:null,_):[],l=parseInt(document.getElementById("att-period").value)||1,h=e.filter(A=>A.ds===i),b=((I=h[l-1]??h[0]??null)==null?void 0:I.n)??null,R=b!==null?u.filter(A=>A.session_number===b):u;j={},v.forEach(A=>{j[A.id]="present"}),R.forEach(A=>{j[A.student_id]=A.status}),q()}catch(m){z("โหลดไม่สำเร็จ: "+ne(m),"error")}finally{S.disabled=!1,S.textContent="โหลดรายชื่อ"}})}async function us(t,r){be("life-skill-score"),ge("บันทึกคะแนนทักษะชีวิต");const d=r.filter(C=>C.category==="สามัญ");if(!d.length){oe(`<div class="max-w-lg mx-auto text-center py-16 text-gray-400">
      <p class="text-4xl mb-3">🌱</p>
      <p class="font-medium">ไม่มีห้องที่ปรึกษาสามัญ</p>
      <p class="text-xs mt-1">ฟีเจอร์นี้สำหรับครูที่ปรึกษาชั้นสามัญเท่านั้น</p>
    </div>`);return}const w=await Se().catch(()=>({})),x=parseInt(w.academicYear??2568),v=parseInt(w.semester??1);let j=d[0].main_room;const q=async C=>{var Q,E;j=C,oe(`<div class="flex justify-center py-12 text-gray-400">
      <svg class="animate-spin h-6 w-6 text-emerald-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>`);const[a,i]=await Promise.all([bt(x,v,"สามัญ").catch(()=>[]),Je(C).catch(()=>[])]);if(!a.length){oe(`<div class="max-w-lg mx-auto text-center py-16">
        <p class="text-4xl mb-3">🌱</p>
        <p class="font-medium text-gray-600">ยังไม่มีหัวข้อคะแนนทักษะชีวิต</p>
        <p class="text-sm text-gray-400 mt-1">ให้แอดมินเพิ่มหัวข้อในเมนู "คะแนนทักษะชีวิต" ก่อนครับ</p>
      </div>`);return}const S=a.map(o=>o.id),O=await gt(S,i.map(o=>o.id)).catch(()=>[]),L={};O.forEach(o=>{L[o.student_id]||(L[o.student_id]={}),L[o.student_id][o.column_id]=o.score});const I=a.reduce((o,$)=>o+($.max_score??0),0),m="sticky left-0 z-10 bg-white border-r border-gray-100",u="sticky z-10 bg-white border-r border-gray-100",p="border border-gray-100 text-center text-xs px-2 py-2 font-medium";oe(`<div class="animate-fade">
      <div class="flex items-center gap-3 mb-4 flex-wrap">
        <button onclick="window._navTo('overview')" class="text-sm text-gray-500 hover:text-emerald-600">← กลับ</button>
        <h2 class="font-bold text-gray-800">🌱 คะแนนทักษะชีวิต</h2>
        ${d.length>1?`
        <select id="ls-room-sel" class="text-xs border border-gray-200 rounded-xl px-3 py-1.5 bg-white ml-2">
          ${d.map(o=>`<option value="${o.main_room}" ${o.main_room===C?"selected":""}>${o.main_room}</option>`).join("")}
        </select>`:`<span class="text-sm font-semibold text-emerald-700">${C}</span>`}
        <button id="ls-toggle-total-btn"
          class="text-xs px-3 py-1.5 rounded-xl border font-medium transition bg-white border-gray-200 text-gray-500 hover:border-indigo-300 hover:text-indigo-600">
          ซ่อนคะแนนรวม
        </button>
        <span class="text-xs text-gray-400 ml-auto">ภาค ${v} / ${x}</span>
      </div>

      <div class="text-xs text-gray-400 mb-2">
        💡 ใช้ <b>Tab / →</b> เลื่อนขวา · <b>Enter / ↓</b> เลื่อนลง · <b>↑ ↓ ← →</b> เลื่อนทิศทาง · บันทึกอัตโนมัติเมื่อออกจากช่อง
      </div>

      <div class="overflow-auto rounded-2xl border border-gray-200 shadow-md bg-white">
        <table class="border-collapse text-xs" style="min-width:max-content">
          <thead>
            <tr style="position:sticky;top:0;z-index:20">
              <th class="${m} ${p} bg-gray-50 text-left px-3" style="min-width:40px">#</th>
              <th class="${u} ${p} bg-gray-50 text-left px-2" style="left:40px;min-width:60px">รหัส</th>
              <th class="${u} ${p} bg-gray-50 text-left px-3" style="left:100px;min-width:180px">ชื่อ-นามสกุล</th>
              ${a.map(o=>`
              <th class="${p} bg-emerald-50 text-emerald-800" style="min-width:80px">
                <div class="font-semibold leading-tight">${o.name==="เดินสวนสนาม"?"🔒 ":""}${o.name}</div>
                <div class="text-[10px] font-normal text-emerald-600 mt-0.5">/${o.max_score}</div>
              </th>`).join("")}
              <th id="ls-total-th" class="${p} bg-indigo-50 text-indigo-700" style="min-width:70px">
                รวม<br/><span class="text-[10px] font-normal">/${I}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            ${i.map((o,$)=>{const k=L[o.id]??{},B=a.reduce((g,T)=>g+(parseFloat(k[T.id]??0)||0),0);return`<tr class="hover:bg-gray-50/50 ls-row" data-sid="${o.id}">
                <td class="${m} border border-gray-100 text-center text-gray-400 px-2" style="min-width:40px">${$+1}</td>
                <td class="${u} border border-gray-100 font-mono text-gray-500 px-2" style="left:40px;min-width:60px">${o.student_code}</td>
                <td class="${u} border border-gray-100 px-3 py-1.5" style="left:100px;min-width:180px">
                  <div class="flex items-center gap-2">
                    ${o.image_url?`<img src="${o.image_url}" class="w-6 h-8 rounded-md object-cover flex-shrink-0 border border-gray-200"/>`:`<div class="w-6 h-8 rounded-md border border-gray-200 bg-gradient-to-tr from-emerald-200 to-teal-200
                                    flex items-center justify-center text-xs font-bold text-emerald-700 flex-shrink-0">
                           ${(o.full_name??"?").charAt(0)}
                         </div>`}
                    <span class="text-gray-800 font-medium truncate max-w-[130px]">${o.full_name}</span>
                  </div>
                </td>
                ${a.map(g=>{const T=k[g.id]??"";return g.name==="เดินสวนสนาม"?`<td class="border border-gray-100 px-2 py-2 text-center bg-slate-50 text-slate-600 font-semibold"
                      title="คะแนนส่วนกลาง ครูที่ปรึกษาไม่สามารถแก้ไขได้">
                      ${T===""?"—":T}
                    </td>`:`<td class="border border-gray-100 p-0 ls-score-cell"
                    data-sid="${o.id}" data-cid="${g.id}" data-max="${g.max_score}">
                    <input type="number" min="0" max="${g.max_score}" step="0.5"
                      class="ls-input w-full h-full px-2 py-2 text-center text-xs bg-transparent outline-none
                             focus:bg-indigo-50 focus:ring-2 focus:ring-inset focus:ring-indigo-300 transition"
                      value="${T}" placeholder="—"
                      data-initial-value="${T}"
                      data-sid="${o.id}" data-cid="${g.id}" data-max="${g.max_score}" data-row="${$}" data-col="${a.filter(s=>s.name!=="เดินสวนสนาม").findIndex(s=>s.id===g.id)}" />
                  </td>`}).join("")}
                <td class="border border-gray-100 text-center font-semibold text-indigo-700 ls-total" data-sid="${o.id}">
                  ${B>0?B.toFixed(1).replace(/\.0$/,""):"—"}
                </td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>`),(Q=document.getElementById("ls-room-sel"))==null||Q.addEventListener("change",o=>q(o.target.value));let y=!0;(E=document.getElementById("ls-toggle-total-btn"))==null||E.addEventListener("click",function(){y=!y;const o=y?"":"none",$=document.getElementById("ls-total-th");$&&($.style.display=o),document.querySelectorAll(".ls-total").forEach(k=>k.style.display=o),this.textContent=y?"ซ่อนคะแนนรวม":"แสดงคะแนนรวม",this.classList.toggle("bg-amber-50",!y),this.classList.toggle("border-amber-300",!y),this.classList.toggle("text-amber-700",!y)});const _=[...document.querySelectorAll(".ls-input")],c=a.filter(o=>o.name!=="เดินสวนสนาม").length,e=i.length,l=(o,$)=>_.find(k=>+k.dataset.row===o&&+k.dataset.col===$),h=(o,$)=>{o<0&&(o=0),o>=e&&(o=e-1),$<0&&($=c-1),$>=c&&($=0);const k=l(o,$);k==null||k.focus(),k==null||k.select()},b=(o,$)=>{const k=o.closest("td");if(!k)return;const B=$?"ring-2 ring-inset ring-emerald-400 bg-emerald-50":"ring-2 ring-inset ring-red-400 bg-red-50";k.classList.add(...B.split(" ")),setTimeout(()=>k.classList.remove(...B.split(" ")),1200)},R=o=>{const $=document.querySelector(`.ls-total[data-sid="${o}"]`);if(!$)return;const B=_.filter(g=>+g.dataset.sid==+o).reduce((g,T)=>g+(parseFloat(T.value)||0),0);$.textContent=B>0?B.toFixed(1).replace(/\.0$/,""):"—"},A=async o=>{const $=+o.dataset.sid,k=+o.dataset.cid,B=+o.dataset.max,g=o.value.trim();if(g===(o.dataset.initialValue??""))return;const T=g===""?null:parseFloat(g);if(T!==null&&(T<0||T>B)){b(o,!1);return}try{await wt($,k,T,(t==null?void 0:t.id)??null),o.dataset.initialValue=g,b(o,!0),R($)}catch(s){console.error("[life skill save]",s),b(o,!1),z(`บันทึกทักษะชีวิตไม่สำเร็จ: ${ne(s)}`,"error")}};_.forEach(o=>{o.addEventListener("blur",()=>A(o)),o.addEventListener("keydown",$=>{const k=+o.dataset.row,B=+o.dataset.col;switch($.key){case"Tab":$.preventDefault(),$.shiftKey?B>0?h(k,B-1):h(k-1,c-1):B<c-1?h(k,B+1):h(k+1,0);break;case"Enter":$.preventDefault(),A(o),k<e-1?h(k+1,B):h(0,B);break;case"ArrowDown":$.preventDefault(),h(k<e-1?k+1:0,B);break;case"ArrowUp":$.preventDefault(),h(k>0?k-1:e-1,B);break;case"ArrowRight":$.preventDefault(),B<c-1?h(k,B+1):h(k+1,0);break;case"ArrowLeft":$.preventDefault(),B>0?h(k,B-1):h(k-1,c-1);break;case"Home":$.preventDefault(),$.ctrlKey?h(0,0):h(k,0);break;case"End":$.preventDefault(),$.ctrlKey?h(e-1,c-1):h(k,c-1);break;case"Escape":o.blur();break}}),o.addEventListener("input",()=>{const $=+o.dataset.max,k=String(Math.floor($)).length;if(o.value.replace(".","").replace("-","").length>=k&&!o.value.includes(".")){const g=+o.dataset.row,T=+o.dataset.col;A(o),setTimeout(()=>h(g,T+1),50)}})})};q(j)}async function xs(t,r=null){be("reading-score"),ge("บันทึกคะแนนอ่านคิดวิเคราะห์");const d=await Se().catch(()=>({})),w=parseInt(d.academicYear??2568),x=parseInt(d.semester??1);_t(d);const v=t?await _e(t.id).catch(()=>[]):[],j=[...new Set(v.map(a=>a.class_name).filter(Boolean))].sort();if(!j.length){oe(`<div class="max-w-lg mx-auto text-center py-16 text-gray-400">
      <p class="text-4xl mb-3">📖</p>
      <p class="font-medium">ยังไม่มีห้องเรียน</p>
      <p class="text-xs mt-1">กรุณาลงทะเบียนห้องเรียนก่อนบันทึกคะแนน</p>
    </div>`);return}let q=r&&j.includes(r)?r:j[0];const C=async a=>{var g,T;q=a,oe(`<div class="flex justify-center py-12 text-gray-400">
      <svg class="animate-spin h-6 w-6 text-indigo-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>`);let i,S;try{[i,S]=await Promise.all([ht(w,x),Je(a)])}catch(s){oe(`<div class="max-w-lg mx-auto text-center py-16 text-red-500">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium">โหลดรายชื่อนักเรียนไม่สำเร็จ</p>
        <p class="text-xs mt-1 text-gray-400">กรุณาตรวจสอบอินเทอร์เน็ตแล้วเปิดหน้านี้อีกครั้ง</p>
      </div>`),z(`โหลดข้อมูลไม่สำเร็จ: ${ne(s)}`,"error");return}if(!i.length){oe(`<div class="max-w-lg mx-auto text-center py-16">
        <p class="text-4xl mb-3">📖</p>
        <p class="font-medium text-gray-600">ยังไม่มีหัวข้อคะแนนอ่านคิดวิเคราะห์</p>
        <p class="text-sm text-gray-400 mt-1">ให้แอดมินเพิ่มหัวข้อในเมนู "คะแนนอ่านคิดวิเคราะห์" ก่อนครับ</p>
      </div>`);return}const O=i.map(s=>s.id);let L;try{L=await vt(O,S.map(s=>s.id))}catch(s){oe(`<div class="max-w-lg mx-auto text-center py-16 text-red-500">
        <p class="text-4xl mb-3">⚠️</p>
        <p class="font-medium">โหลดคะแนนไม่สำเร็จ</p>
        <p class="text-xs mt-1 text-gray-400">ระบบจะไม่แสดงช่องว่างแทนคะแนน กรุณาตรวจสอบอินเทอร์เน็ตแล้วเปิดหน้านี้อีกครั้ง</p>
      </div>`),z(`โหลดคะแนนไม่สำเร็จ: ${ne(s)}`,"error");return}const I={};L.forEach(s=>{I[s.student_id]||(I[s.student_id]={}),I[s.student_id][s.column_id]=s.score});const m=i.reduce((s,n)=>s+(n.max_score??0),0),u="sticky left-0 z-10 bg-white border-r border-gray-100",p="sticky z-10 bg-white border-r border-gray-100",y="border border-gray-100 text-center text-xs px-2 py-2 font-medium";oe(`<div class="animate-fade">
      <div class="flex items-center gap-3 mb-4 flex-wrap">
        <button onclick="window._navTo('overview')" class="text-sm text-gray-500 hover:text-indigo-600">← กลับ</button>
        <h2 class="font-bold text-gray-800">📖 คะแนนอ่านคิดวิเคราะห์และเขียน</h2>
        ${j.length>1?`
        <select id="rs-room-sel" class="text-xs border border-gray-200 rounded-xl px-3 py-1.5 bg-white ml-2">
          ${j.map(s=>`<option value="${s}" ${s===a?"selected":""}>${s}</option>`).join("")}
        </select>`:`<span class="text-sm font-semibold text-indigo-700">${a}</span>`}
        <button id="rs-toggle-total-btn"
          class="text-xs px-3 py-1.5 rounded-xl border font-medium transition bg-white border-gray-200 text-gray-500 hover:border-violet-300 hover:text-violet-600">
          ซ่อนคะแนนรวม
        </button>
        <span id="rs-save-status" class="text-xs text-gray-400" aria-live="polite">บันทึกอัตโนมัติ</span>
        <span class="text-xs text-gray-400 ml-auto">ภาค ${x} / ${w}</span>
      </div>

      <div class="text-xs text-gray-400 mb-2">
        💡 <b>Tab / →</b> ขวา · <b>Enter / ↓</b> ลง · <b>↑ ↓ ← →</b> เลื่อน · บันทึกอัตโนมัติ
      </div>

      <div class="overflow-auto rounded-2xl border border-gray-200 shadow-md bg-white">
        <table class="border-collapse text-xs" style="min-width:max-content">
          <thead>
            <tr style="position:sticky;top:0;z-index:20">
              <th class="${u} ${y} bg-gray-50 text-left px-3" style="min-width:40px">#</th>
              <th class="${p} ${y} bg-gray-50 text-left px-2" style="left:40px;min-width:60px">รหัส</th>
              <th class="${p} ${y} bg-gray-50 text-left px-3" style="left:100px;min-width:180px">ชื่อ-นามสกุล</th>
              ${i.map(s=>`
              <th class="${y} bg-indigo-50 text-indigo-800" style="min-width:80px">
                <div class="font-semibold leading-tight">${s.name}</div>
                <div class="text-[10px] font-normal text-indigo-500 mt-0.5">/${s.max_score}</div>
              </th>`).join("")}
              <th id="rs-total-th" class="${y} bg-violet-50 text-violet-700" style="min-width:70px">
                รวม<br/><span class="text-[10px] font-normal">/${m}</span>
              </th>
              <th id="rs-score100-th" class="${y} bg-indigo-50 text-indigo-700" style="min-width:60px">
                /100
              </th>
              <th id="rs-label-th" class="${y} bg-purple-50 text-purple-700" style="min-width:90px">
                ผลประเมิน
              </th>
            </tr>
          </thead>
          <tbody>
            ${S.map((s,n)=>{const f=I[s.id]??{},M=i.reduce((V,Y)=>V+(parseFloat(f[Y.id]??0)||0),0);return`<tr class="hover:bg-gray-50/50" data-sid="${s.id}">
                <td class="${u} border border-gray-100 text-center text-gray-400 px-2" style="min-width:40px">${n+1}</td>
                <td class="${p} border border-gray-100 font-mono text-gray-500 px-2" style="left:40px;min-width:60px">${s.student_code}</td>
                <td class="${p} border border-gray-100 px-3 py-1.5" style="left:100px;min-width:180px">
                  <div class="flex items-center gap-2">
                    ${s.image_url?`<img src="${s.image_url}" class="w-6 h-8 rounded-md object-cover flex-shrink-0 border border-gray-200"/>`:`<div class="w-6 h-8 rounded-md border border-gray-200 bg-gradient-to-tr from-indigo-200 to-violet-200
                                    flex items-center justify-center text-xs font-bold text-indigo-700 flex-shrink-0">
                           ${(s.full_name??"?").charAt(0)}
                         </div>`}
                    <span class="text-gray-800 font-medium truncate max-w-[130px]">${s.full_name}</span>
                  </div>
                </td>
                ${i.map(V=>{const Y=f[V.id]??"";return`<td class="border border-gray-100 p-0 rs-score-cell"
                    data-sid="${s.id}" data-cid="${V.id}" data-max="${V.max_score}">
                    <input type="number" min="0" max="${V.max_score}" step="0.5"
                      class="rs-input w-full h-full px-2 py-2 text-center text-xs bg-transparent outline-none
                             focus:bg-indigo-50 focus:ring-2 focus:ring-inset focus:ring-indigo-300 transition"
                      value="${Y}" placeholder="—"
                      data-sid="${s.id}" data-cid="${V.id}" data-max="${V.max_score}"
                      data-row="${n}" data-col="${i.findIndex(H=>H.id===V.id)}" />
                  </td>`}).join("")}
                <td class="border border-gray-100 text-center font-semibold text-violet-700 rs-total" data-sid="${s.id}">
                  ${M>0?M.toFixed(1).replace(/\.0$/,""):"—"}
                </td>
                <td class="border border-gray-100 text-center text-xs font-medium text-indigo-600 rs-score100" data-sid="${s.id}">
                  ${M>0?(M/2).toFixed(1).replace(/\.0$/,""):"—"}
                </td>
                <td class="border border-gray-100 text-center rs-label" data-sid="${s.id}">
                  ${M>0?ze(M/2):"—"}
                </td>
              </tr>`}).join("")}
          </tbody>
        </table>
      </div>
    </div>`),(g=document.getElementById("rs-room-sel"))==null||g.addEventListener("change",s=>C(s.target.value));let _=!0;(T=document.getElementById("rs-toggle-total-btn"))==null||T.addEventListener("click",function(){_=!_;const s=_?"":"none";["rs-total-th","rs-score100-th","rs-label-th"].forEach(n=>{const f=document.getElementById(n);f&&(f.style.display=s)}),document.querySelectorAll(".rs-total,.rs-score100,.rs-label").forEach(n=>n.style.display=s),this.textContent=_?"ซ่อนคะแนนรวม":"แสดงคะแนนรวม",this.classList.toggle("bg-amber-50",!_),this.classList.toggle("border-amber-300",!_),this.classList.toggle("text-amber-700",!_)});const c=[...document.querySelectorAll(".rs-input")],e=i.length,l=S.length,h=(s,n)=>c.find(f=>+f.dataset.row===s&&+f.dataset.col===n),b=(s,n)=>{s<0&&(s=0),s>=l&&(s=l-1),n<0&&(n=e-1),n>=e&&(n=0);const f=h(s,n);f==null||f.focus(),f==null||f.select()},R=(s,n)=>{const f=s.closest("td");if(!f)return;const M=n?"ring-2 ring-inset ring-indigo-400 bg-indigo-50":"ring-2 ring-inset ring-red-400 bg-red-50";f.classList.add(...M.split(" ")),setTimeout(()=>f.classList.remove(...M.split(" ")),1200)},A=document.getElementById("rs-save-status");let Q=null;const E=(s,n="text-gray-400",f=!1)=>{A&&(clearTimeout(Q),A.className=`text-xs ${n}`,A.textContent=s,f&&(Q=setTimeout(()=>{A.className="text-xs text-gray-400",A.textContent="บันทึกอัตโนมัติ"},2500)))},o=s=>{const n=document.querySelector(`.rs-total[data-sid="${s}"]`);if(!n)return;const f=document.querySelector(`.rs-score100[data-sid="${s}"]`),M=document.querySelector(`.rs-label[data-sid="${s}"]`),V=c.filter(Y=>+Y.dataset.sid==+s).reduce((Y,H)=>Y+(parseFloat(H.value)||0),0);n.textContent=V>0?V.toFixed(1).replace(/\.0$/,""):"—",f&&(f.textContent=V>0?(V/2).toFixed(1).replace(/\.0$/,""):"—"),M&&(M.innerHTML=V>0?ze(V/2):"—")},$=new Map,k=s=>s.trim()===""?"null":String(parseFloat(s));c.forEach(s=>$.set(`${s.dataset.sid}:${s.dataset.cid}`,{chain:Promise.resolve(),requested:k(s.value),saved:k(s.value)}));const B=s=>{const n=+s.dataset.sid,f=+s.dataset.cid,M=+s.dataset.max,V=s.value.trim()===""?null:parseFloat(s.value);if(V!==null&&(!Number.isFinite(V)||V<0||V>M))return R(s,!1),E(`คะแนนต้องอยู่ระหว่าง 0-${M}`,"text-red-600 font-medium"),Promise.resolve(!1);const Y=`${n}:${f}`,H=V===null?"null":String(V),F=$.get(Y)??{chain:Promise.resolve(),requested:null,saved:null};if($.set(Y,F),F.requested===H||F.saved===H&&F.requested===F.saved)return F.chain;F.requested=H;const P=s.value;return F.chain=F.chain.catch(()=>{}).then(async()=>{E("กำลังบันทึก...","text-indigo-500 font-medium");let K=null;for(let Z=0;Z<2;Z++)try{await $t(n,f,V,(t==null?void 0:t.id)??null),K=null;break}catch(X){K=X,Z===0&&await new Promise(N=>setTimeout(N,500))}if(K)throw K;return F.saved=H,k(s.value)===k(P)&&(R(s,!0),o(n)),E("บันทึกแล้ว ✓","text-emerald-600 font-medium",!0),!0}).catch(K=>(F.requested===H&&(F.requested=null),R(s,!1),E("บันทึกไม่สำเร็จ — กรุณาลองอีกครั้ง","text-red-600 font-medium"),z(`บันทึกคะแนนไม่สำเร็จ: ${(K==null?void 0:K.message)??"กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่"}`,"error"),!1)),F.chain};c.forEach(s=>{s.addEventListener("blur",()=>B(s)),s.addEventListener("keydown",n=>{const f=+s.dataset.row,M=+s.dataset.col;switch(n.key){case"Tab":n.preventDefault(),n.shiftKey?M>0?b(f,M-1):b(f-1,e-1):M<e-1?b(f,M+1):b(f+1,0);break;case"Enter":n.preventDefault(),B(s),f<l-1?b(f+1,M):b(0,M);break;case"ArrowDown":n.preventDefault(),b(f<l-1?f+1:0,M);break;case"ArrowUp":n.preventDefault(),b(f>0?f-1:l-1,M);break;case"ArrowRight":n.preventDefault(),M<e-1?b(f,M+1):b(f+1,0);break;case"ArrowLeft":n.preventDefault(),M>0?b(f,M-1):b(f-1,e-1);break;case"Home":n.preventDefault(),n.ctrlKey?b(0,0):b(f,0);break;case"End":n.preventDefault(),n.ctrlKey?b(l-1,e-1):b(f,e-1);break;case"Escape":s.blur();break}}),s.addEventListener("input",()=>{const n=+s.dataset.max,f=String(Math.floor(n)).length;s.value.replace(/[^0-9]/g,"").length>=f&&!s.value.includes(".")&&(B(s),setTimeout(()=>b(+s.dataset.row,+s.dataset.col+1),50))})})};C(q)}const ze=t=>{const r=St(t);return`<span class="px-1.5 py-0.5 rounded-full text-[11px] font-semibold ${r.cls}">${r.label}</span>`},re={pray:{label:"/",color:"text-emerald-600 font-bold",bg:"bg-emerald-50",score:2,fullLabel:"ละหมาด"},absent:{label:"X",color:"text-red-600 font-bold",bg:"bg-red-50",score:0,fullLabel:"ขาดละหมาด"},usor:{label:"U",color:"text-purple-600 font-bold",bg:"bg-purple-50",score:2,fullLabel:"อูโซร/ประจำเดือน"},followed:{label:"-",color:"text-blue-500 font-bold",bg:"bg-blue-50",score:1,fullLabel:"ติดตามแล้ว"},avoid:{label:"N",color:"text-orange-500 font-bold",bg:"bg-orange-50",score:-1,fullLabel:"หลีกเลี่ยง"}},et=["อา","จ","อ","พ","พฤ","ศ","ส"],Pt=t=>({musolla_male:"มูซอลลาชาย",masjid_kuwait:"มัสยิดคูเวต",musolla_female_1:"มูซอลลาหญิง 1",musolla_female_2:"มูซอลลาหญิง 2"})[t]||"ไม่ระบุจุด",zt=t=>({musolla_male:"bg-blue-50 text-blue-700 border-blue-100",masjid_kuwait:"bg-purple-50 text-purple-700 border-purple-100",musolla_female_1:"bg-pink-50 text-pink-700 border-pink-100",musolla_female_2:"bg-amber-50 text-amber-700 border-amber-100"})[t]||"bg-gray-50 text-gray-500 border-gray-100";function tt(t=new Date){const r=t.getFullYear(),d=String(t.getMonth()+1).padStart(2,"0"),w=String(t.getDate()).padStart(2,"0");return`${r}-${d}-${w}`}function Ft(t){if(!t)return"—";try{return new Date(t).toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return"—"}}async function ps(t,r=[],d=null){if(be("prayer-score"),ge("ติดตามผลสแกนละหมาด"),window._cleanupPrayerRoomMonitor)try{window._cleanupPrayerRoomMonitor()}catch{}const w=r.filter(m=>m.category==="ศาสนา");if(!(t!=null&&t.id)||!w.length){oe(`<div class="max-w-xl mx-auto text-center py-20 text-gray-400">
      <p class="text-5xl mb-4">🕌</p>
      <p class="font-medium text-gray-700">หน้านี้เปิดเฉพาะครูที่ปรึกษาชั้นศาสนา</p>
      <p class="text-xs mt-1">ไม่พบห้องที่ปรึกษาศาสนาที่ผูกกับบัญชีครูของคุณ</p>
    </div>`);return}const x=w.map(m=>m.main_room).filter(Boolean);let v=x.includes(d)?d:x[0],j=null,q=!1,C=0;window._cleanupPrayerRoomMonitor=()=>{j&&clearInterval(j),j=null};const a=()=>{var m,u,p,y;oe(`
      <div class="animate-fade space-y-4">
        <div class="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 flex flex-col md:flex-row md:items-center gap-3">
          <button id="prm-back" class="self-start px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-500 hover:bg-gray-50">
            ← กลับ
          </button>
          <div class="flex-1 min-w-0">
            <h2 class="font-extrabold text-gray-800 text-base">🕌 Monitor การสแกนละหมาด</h2>
            <p class="text-xs text-gray-400 mt-0.5">เฉพาะนักเรียนชั้นศาสนาในความรับผิดชอบของคุณ</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-2">
            ${x.length>1?`
            <select id="prm-room-select" class="text-xs border border-gray-200 rounded-xl px-3 py-2 bg-white font-bold text-emerald-800">
              ${x.map(_=>`<option value="${G(_)}" ${_===v?"selected":""}>${G(_)}</option>`).join("")}
            </select>`:`<span class="px-3 py-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-100 text-xs font-extrabold">${G(v)}</span>`}
            <button id="prm-refresh" class="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 active:scale-95 transition">
              รีเฟรช
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            <p class="text-[10px] font-bold text-gray-400 uppercase">นักเรียนทั้งหมด</p>
            <p id="prm-total" class="text-2xl font-extrabold text-gray-800 mt-1">—</p>
          </div>
          <div class="bg-white border border-emerald-100 rounded-2xl p-4 shadow-sm">
            <p class="text-[10px] font-bold text-emerald-500 uppercase">สแกนแล้ว</p>
            <p id="prm-done" class="text-2xl font-extrabold text-emerald-700 mt-1">—</p>
          </div>
          <div class="bg-white border border-purple-100 rounded-2xl p-4 shadow-sm">
            <p class="text-[10px] font-bold text-purple-500 uppercase">อูโซร</p>
            <p id="prm-usor" class="text-2xl font-extrabold text-purple-700 mt-1">—</p>
          </div>
          <div class="bg-white border border-amber-100 rounded-2xl p-4 shadow-sm">
            <p class="text-[10px] font-bold text-amber-500 uppercase">ยังไม่สแกน</p>
            <p id="prm-pending" class="text-2xl font-extrabold text-amber-700 mt-1">—</p>
          </div>
        </div>

        <div class="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <div class="px-4 py-3 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="font-bold text-gray-800 text-sm">รายการนักเรียนห้อง ${G(v)}</h3>
              <p id="prm-updated" class="text-[11px] text-gray-400 mt-0.5">กำลังโหลดข้อมูล...</p>
            </div>
            <input id="prm-search" type="text" placeholder="ค้นหาชื่อหรือรหัส"
              class="w-full sm:w-56 text-xs border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200" />
          </div>
          <div class="overflow-x-auto">
            <table class="w-full min-w-[720px] text-xs">
              <thead class="bg-gray-50 border-b border-gray-100 text-gray-500">
                <tr>
                  <th class="px-4 py-3 text-center w-12">#</th>
                  <th class="px-4 py-3 text-left">นักเรียน</th>
                  <th class="px-4 py-3 text-center w-28">ห้องสามัญ</th>
                  <th class="px-4 py-3 text-center w-32">สถานะวันนี้</th>
                  <th class="px-4 py-3 text-center w-28">เวลา</th>
                  <th class="px-4 py-3 text-center w-36">จุดสแกน</th>
                  <th class="px-4 py-3 text-left w-44">ผู้สแกน</th>
                </tr>
              </thead>
              <tbody id="prm-table-body" class="divide-y divide-gray-50">
                <tr><td colspan="7" class="py-12 text-center text-gray-400">กำลังโหลดข้อมูล...</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `),(m=document.getElementById("prm-back"))==null||m.addEventListener("click",()=>{var _;return(_=window._navTo)==null?void 0:_.call(window,"overview")}),(u=document.getElementById("prm-refresh"))==null||u.addEventListener("click",()=>I(v,{manual:!0})),(p=document.getElementById("prm-room-select"))==null||p.addEventListener("change",_=>{v=_.target.value,a(),I(v,{manual:!0})}),(y=document.getElementById("prm-search"))==null||y.addEventListener("input",()=>O(window._prmStudents||[],window._prmRecords||[]))},i=async m=>{const u=tt(),{data:p,error:y}=await me.from("students").select("id, student_code, full_name, main_room, religion_room, image_url").eq("religion_room",m).eq("is_active",!0).order("student_code",{ascending:!0});if(y)throw y;const _=(p||[]).map(l=>l.id);if(!_.length)return{students:[],records:[]};const{data:c,error:e}=await me.from("prayer_records").select("id, student_id, status, check_date, location, input_method, scanned_by, scanner_name, same_room_flag, created_at").eq("check_date",u).in("student_id",_).not("location","is",null).order("created_at",{ascending:!1}).limit(300);if(e)throw e;return{students:p||[],records:c||[]}},S=m=>{const u=new Map;return m.forEach(p=>{u.has(p.student_id)||u.set(p.student_id,p)}),u},O=(m,u)=>{var e;const p=document.getElementById("prm-table-body");if(!p)return;const y=(((e=document.getElementById("prm-search"))==null?void 0:e.value)||"").trim().toLowerCase(),_=S(u),c=m.filter(l=>!y||[l.full_name,l.student_code,l.main_room,l.religion_room].some(h=>String(h||"").toLowerCase().includes(y)));if(!c.length){p.innerHTML='<tr><td colspan="7" class="py-12 text-center text-gray-400">ไม่พบข้อมูลนักเรียน</td></tr>';return}p.innerHTML=c.map((l,h)=>{const b=_.get(l.id),R=b?re[b.status]||re.pray:null,A=b?`<span class="inline-flex px-2.5 py-1 rounded-full ${R.bg} ${R.color}">${R.fullLabel}</span>`:'<span class="inline-flex px-2.5 py-1 rounded-full bg-gray-50 text-gray-400 font-bold border border-gray-100">ยังไม่สแกน</span>',Q=(b==null?void 0:b.input_method)==="manual"?'<span class="inline-flex mt-1 px-2 py-0.5 rounded-full bg-slate-50 text-slate-600 border border-slate-200 text-[10px] font-bold">กรอกรหัส</span>':(b==null?void 0:b.input_method)==="face"?'<span class="inline-flex mt-1 px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold">สแกนใบหน้า</span>':"",E=b!=null&&b.same_room_flag?'<span class="inline-flex mt-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold">ห้องเดียวกัน</span>':"";return`
        <tr class="hover:bg-gray-50">
          <td class="px-4 py-3 text-center text-gray-400 font-mono">${h+1}</td>
          <td class="px-4 py-3">
            <div class="flex items-center gap-3">
              ${l.image_url?`<img src="${G(l.image_url)}" class="w-7 h-9 rounded-lg object-cover object-top border border-gray-200 shadow-sm" />`:`<div class="w-7 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold border border-gray-200">${G((l.full_name||"?").charAt(0))}</div>`}
              <div class="min-w-0">
                <p class="font-bold text-gray-800 truncate">${G(l.full_name||"—")}</p>
                <p class="text-[11px] text-gray-400 font-mono">รหัส ${G(l.student_code||"—")}</p>
              </div>
            </div>
          </td>
          <td class="px-4 py-3 text-center text-gray-500 font-bold">${G(l.main_room||"—")}</td>
          <td class="px-4 py-3 text-center">${A}<div class="flex flex-wrap justify-center gap-1">${Q}${E}</div></td>
          <td class="px-4 py-3 text-center font-mono text-gray-600">${Ft(b==null?void 0:b.created_at)}</td>
          <td class="px-4 py-3 text-center">
            ${b!=null&&b.location?`<span class="px-2.5 py-1 rounded-full border text-[11px] font-bold ${zt(b.location)}">${G(Pt(b.location))}</span>`:'<span class="text-gray-300">—</span>'}
          </td>
          <td class="px-4 py-3 text-gray-500">${G((b==null?void 0:b.scanner_name)||(b==null?void 0:b.scanned_by)||"—")}</td>
        </tr>
      `}).join("")},L=(m,u)=>{var l,h,b,R;const p=S(u),y=p.size,_=[...p.values()].filter(A=>A.status==="usor").length,c=Math.max(0,m.length-y);(l=document.getElementById("prm-total"))==null||l.replaceChildren(document.createTextNode(String(m.length))),(h=document.getElementById("prm-done"))==null||h.replaceChildren(document.createTextNode(String(y))),(b=document.getElementById("prm-usor"))==null||b.replaceChildren(document.createTextNode(String(_))),(R=document.getElementById("prm-pending"))==null||R.replaceChildren(document.createTextNode(String(c)));const e=document.getElementById("prm-updated");e&&(e.textContent=`อัปเดตล่าสุด ${new Date().toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit",second:"2-digit"})} น.`)};async function I(m,{manual:u=!1}={}){var p;if(!q){q=!0;try{const{students:y,records:_}=await i(m);window._prmStudents=y,window._prmRecords=_;const c=((p=_[0])==null?void 0:p.id)||0;!u&&C&&c>C&&z("มีรายการสแกนละหมาดใหม่","info"),C=Math.max(C,c),L(y,_),O(y,_)}catch(y){console.error("Prayer room monitor failed:",y),z("โหลดข้อมูล Monitor ไม่สำเร็จ: "+ne(y),"error");const _=document.getElementById("prm-table-body");_&&(_.innerHTML='<tr><td colspan="7" class="py-12 text-center text-red-400">โหลดข้อมูลไม่สำเร็จ</td></tr>')}finally{q=!1}}}a(),await I(v,{manual:!0}),j=setInterval(()=>{document.visibilityState==="visible"&&I(v)},5e3)}function Qt(t,r,d=0){const w=[],x=new Date(t),v=new Date(r),q=(x.getDay()-d+7)%7;q!==0&&x.setDate(x.getDate()-q);let C=new Date(x),a=1;for(;C<=v;){const i=[];for(let S=0;S<5;S++){const O=new Date(C);O.setDate(O.getDate()+S),O<=v&&i.push({date:new Date(O),ds:O.toISOString().slice(0,10),weekN:a})}i.length>0&&(w.push({n:a,days:i,label:`${ue(i[0].date)}–${ue(i[i.length-1].date)}`}),a++),C.setDate(C.getDate()+7)}return w}function Re(t,r){const d=r.reduce((x,v)=>{var j;return x+(((j=re[t[v.ds]])==null?void 0:j.score)??0)},0),w=r.length*2;return w>0?Math.min(10,Math.max(0,Math.round(d/w*100)/10)):0}async function ms(t,r){var C;be("prayer-score"),ge("บันทึกคะแนนละหมาด");const w=((await Se().catch(()=>({}))).prayerScannerTeachers||"").split(/[\s,]+/).map(a=>a.trim()).filter(Boolean);let x=!1;if(t){let a=null;try{const{data:i}=await me.from("profiles").select("role").eq("id",t.profile_id).maybeSingle();a=i}catch{}x=w.includes(t.teacher_code)||t.staff_type==="แอดมิน"||t.position==="admin"||(a==null?void 0:a.role)==="admin"}if(!r.length){if(x){oe(`<div class="max-w-xl mx-auto text-center py-20 text-gray-400">
        <p class="text-5xl mb-4">🕌</p>
        <p class="font-medium text-gray-700">ไม่มีห้องที่ปรึกษา (ศาสนา) ที่รับผิดชอบ</p>
        <p class="text-sm text-gray-400 mt-2 mb-6">แต่คุณได้รับสิทธิ์ในการสแกนบันทึกเวลาละหมาดของนักเรียน</p>
        <button id="btn-open-scanner-direct" class="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold rounded-2xl shadow-lg transition flex items-center gap-2 mx-auto">
          ${Me}
          <span>เปิดกล้องสแกน</span>
        </button>
      </div>`),(C=document.getElementById("btn-open-scanner-direct"))==null||C.addEventListener("click",async()=>{const{renderStudentPrayerScanner:a}=await pe(async()=>{const{renderStudentPrayerScanner:i}=await import("./student-views-BsIbLJHf.js");return{renderStudentPrayerScanner:i}},__vite__mapDeps([4,5,0,1,2,3,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));a(t)});return}oe(`<div class="max-w-xl mx-auto text-center py-20 text-gray-400">
      <p class="text-5xl mb-4">🕌</p>
      <p class="font-medium">ไม่มีห้องที่ปรึกษา (ศาสนา) ที่รับผิดชอบ</p>
    </div>`);return}const v=r.map(a=>a.main_room);let j=v[0];const q=async a=>{var k,B,g,T,s;j=a,oe(`<div class="flex justify-center py-12 text-gray-400">
      <svg class="animate-spin h-6 w-6 text-emerald-400" viewBox="0 0 24 24" fill="none">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
    </div>`);const{getSystemConfig:i}=await pe(async()=>{const{getSystemConfig:n}=await import("./api-BBfYwJPH.js").then(f=>f.e$);return{getSystemConfig:n}},__vite__mapDeps([0,1,2,3])),S=await i().catch(()=>({})),O=S.academicYear??S.academic_year??new Date().getFullYear()+543,L=S.semester??1,I=S.semester_start,m=S.semester_end;if(!I||!m){oe(`<div class="max-w-xl mx-auto text-center py-20">
        <p class="text-5xl mb-4">📅</p>
        <p class="font-semibold text-gray-700">ยังไม่ได้ตั้งค่าวันเปิด-ปิดภาคเรียน</p>
        <p class="text-sm text-gray-400 mt-2">แอดมินต้องระบุวันเริ่ม-สิ้นสุดภาคเรียนในหน้าตั้งค่าระบบ</p>
      </div>`);return}const[u,p]=await Promise.all([ft(a),yt(t.id,a,I,m)]),y=Qt(I,m),_=y.flatMap(n=>n.days),c=_.length,e={};for(const n of p)e[n.student_id]||(e[n.student_id]={}),e[n.student_id][n.check_date]=n.status;const l=32,h=160,b="border border-gray-200 text-center text-xs select-none",R="sticky left-0 z-20 bg-white border border-gray-200",A="sticky z-20 bg-white border border-gray-200",Q=n=>n>=8?"text-emerald-600":n>=6?"text-amber-500":"text-red-600";oe(`
    <div class="flex flex-col overflow-hidden animate-fade" style="height:calc(100vh - 64px)">
      <!-- Top bar -->
      <div class="flex items-center gap-2 px-4 py-3 bg-white border-b shadow-sm flex-shrink-0 flex-wrap">
        <button onclick="if(window._backToClasses)window._backToClasses();else window._navTo('my-classes')" class="text-sm text-emerald-600 hover:text-emerald-800 font-medium">← กลับ</button>
        <div class="flex-1 min-w-0">
          <h2 class="font-bold text-gray-800 text-sm">🕌 คะแนนละหมาด</h2>
          <p class="text-xs text-gray-400">${a} · ${y.length} สัปดาห์ · ${c} วัน</p>
        </div>
        ${v.length>1?`<select id="prayer-room-sel" class="text-xs border border-gray-200 rounded-xl px-2 py-1.5 bg-white">
          ${v.map(n=>`<option value="${n}" ${n===a?"selected":""}>${n}</option>`).join("")}</select>`:""}
        <div class="flex gap-1 text-xs hidden sm:flex">
          ${Object.entries(re).map(([,n])=>`<span class="px-1.5 py-1 ${n.bg} ${n.color} rounded">${n.label}=${n.fullLabel.slice(0,3)}</span>`).join("")}
        </div>
        <button id="prayer-toggle-total-btn"
          class="text-xs px-3 py-1.5 rounded-xl border font-medium transition bg-white border-gray-200 text-gray-500 hover:border-emerald-300 hover:text-emerald-600">
          ซ่อนคะแนนรวม
        </button>
        <button id="btn-prayer-stats" class="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-lg font-medium hover:bg-indigo-700 transition">📊 สถิติ</button>
        <button id="btn-prayer-room-monitor" class="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-200 text-xs rounded-lg font-bold hover:bg-amber-100 transition">
          👁️ Monitor
        </button>
        ${x?`
        <button id="btn-prayer-scanner" class="px-3 py-1.5 bg-emerald-600 text-white text-xs rounded-xl font-bold hover:bg-emerald-700 active:scale-[0.98] transition flex items-center gap-1.5 shadow-sm">
          ${ke}
          <span>สแกนละหมาด</span>
        </button>
        `:""}
      </div>
      <div id="prayer-saving" class="hidden fixed top-16 right-4 z-50 bg-emerald-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg">💾 กำลังบันทึก...</div>
      <!-- Grid -->
      <div class="flex-1 overflow-auto" id="prayer-grid-wrap">
        ${u.length?`<table class="border-collapse text-xs" style="min-width:max-content">
          <thead>
            <!-- Row 1: สัปดาห์ (colspan 5, clickable) -->
            <tr style="position:sticky;top:0;z-index:30">
              <th class="${R} bg-gray-50" style="width:28px">#</th>
              <th class="${A} bg-gray-50" style="left:28px;width:64px">รหัส</th>
              <th class="${A} bg-gray-50 text-left px-2" style="left:92px;min-width:${h}px">ชื่อ-นามสกุล</th>
              ${y.map(n=>`
                <th colspan="${n.days.length}" class="${b} bg-emerald-600 text-white font-semibold
                  cursor-pointer hover:bg-emerald-700 prayer-wk-th"
                  data-week="${n.n}" title="${n.label}">
                  Week${n.n}
                </th>`).join("")}
              <th class="${b} bg-indigo-50 text-indigo-700 font-semibold prayer-score-th" style="min-width:52px">คะแนน<br/>/10</th>
            </tr>
            <!-- Row 2: วันที่รายวัน -->
            <tr style="position:sticky;top:24px;z-index:30">
              <th class="${R} bg-gray-100 text-gray-500" style="width:28px">#</th>
              <th class="${A} bg-gray-100 text-gray-500" style="left:28px;width:64px">รหัส</th>
              <th class="${A} bg-gray-100 text-gray-500 text-left px-2" style="left:92px;min-width:${h}px">ชื่อ-นามสกุล</th>
              ${y.map(n=>n.days.map(f=>`
                <th class="${b} bg-gray-100 text-gray-400 font-normal"
                  style="width:${l}px;min-width:${l}px;font-size:9px">
                  ${et[f.date.getDay()]}<br/>${ue(f.date)}
                </th>`).join("")).join("")}
              <th class="${b} bg-indigo-50 prayer-score-th" style="min-width:52px"></th>
            </tr>
          </thead>
          <tbody>
            ${u.map((n,f)=>{const M=e[n.id]??{},V=_.reduce((H,F)=>{var P;return H+(((P=re[M[F.ds]])==null?void 0:P.score)??0)},0),Y=c>0?Math.max(0,Math.round(V/(c*2)*100)/10):0;return`<tr class="hover:bg-gray-50" data-sid="${n.id}">
                <td class="${R} text-center text-gray-400" style="width:28px">${f+1}</td>
                <td class="${A} text-center font-mono text-gray-600" style="left:28px;width:64px">${n.student_code}</td>
                <td class="${A} px-2 student-name-cell cursor-pointer hover:bg-emerald-50"
                  style="left:92px;min-width:${h}px" title="คลิกดูสถิติรายบุคคล">
                  <div class="flex items-center gap-1.5 py-0.5">
                    ${n.image_url?`<img src="${n.image_url}" class="w-6 h-6 object-cover rounded flex-shrink-0"/>`:'<div class="w-6 h-6 rounded bg-gray-100 flex items-center justify-center flex-shrink-0 text-xs">👤</div>'}
                    <span class="text-gray-800 text-xs truncate max-w-[100px]">${n.full_name}</span>
                  </div>
                </td>
                ${y.map(H=>H.days.map(F=>{const P=M[F.ds]??null,K=P?re[P]:null;return`<td class="border border-gray-100 text-center cursor-pointer select-none
                    prayer-cell hover:bg-gray-100 ${K?K.bg:""}"
                    data-sid="${n.id}" data-date="${F.ds}"
                    style="width:${l}px;min-width:${l}px;height:28px">
                    ${K?`<span class="${K.color} text-xs">${K.label}</span>`:""}
                  </td>`}).join("")).join("")}
                <td class="border border-indigo-100 text-center bg-indigo-50 font-bold ${Q(Y)} prayer-score-cell"
                  id="score-${n.id}" style="min-width:52px;font-size:11px">${Y}</td>
              </tr>`}).join("")}
          </tbody>
        </table>`:`<div class="p-16 text-center text-gray-400"><p class="text-3xl mb-2">👦</p><p>ไม่พบนักเรียนในห้อง ${a}</p></div>`}
      </div>
    </div>`);const E=document.getElementById("prayer-grid-wrap");if(!E)return;(k=document.getElementById("prayer-room-sel"))==null||k.addEventListener("change",n=>q(n.target.value)),(B=document.getElementById("btn-prayer-stats"))==null||B.addEventListener("click",()=>Dt(t,a,u,y,e,_,O,L)),(g=document.getElementById("btn-prayer-room-monitor"))==null||g.addEventListener("click",()=>{var n;(n=window._openReligionPrayerMonitor)==null||n.call(window,a)}),x&&((T=document.getElementById("btn-prayer-scanner"))==null||T.addEventListener("click",async()=>{const{renderStudentPrayerScanner:n}=await pe(async()=>{const{renderStudentPrayerScanner:f}=await import("./student-views-BsIbLJHf.js");return{renderStudentPrayerScanner:f}},__vite__mapDeps([4,5,0,1,2,3,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));n(t)}));let o=!0;(s=document.getElementById("prayer-toggle-total-btn"))==null||s.addEventListener("click",function(){o=!o;const n=o?"":"none";document.querySelectorAll(".prayer-score-th,.prayer-score-cell").forEach(f=>f.style.display=n),this.textContent=o?"ซ่อนคะแนนรวม":"แสดงคะแนนรวม",this.classList.toggle("bg-amber-50",!o),this.classList.toggle("border-amber-300",!o),this.classList.toggle("text-amber-700",!o)}),E.addEventListener("click",n=>{var P;const f=n.target.closest(".student-name-cell");if(!f)return;const M=parseInt((P=f.closest("[data-sid]"))==null?void 0:P.dataset.sid),V=u.find(K=>K.id===M);if(!V)return;const Y=e[M]??{},H={pray:0,absent:0,usor:0,followed:0,avoid:0,noRecord:0};for(const K of _){const Z=Y[K.ds]??null;Z&&H[Z]!==void 0?H[Z]++:H.noRecord++}const F=Re(Y,_);st({student:V,no:u.indexOf(V)+1,...H,score:F},y,e,_,Q)});const $=n=>{const f=e[n]??{},M=_.reduce((H,F)=>{var P;return H+(((P=re[f[F.ds]])==null?void 0:P.score)??0)},0),V=c>0?Math.max(0,Math.round(M/(c*2)*100)/10):0,Y=document.getElementById(`score-${n}`);Y&&(Y.textContent=V,Y.className=`border border-indigo-100 text-center bg-indigo-50 font-bold ${Q(V)}`)};E.addEventListener("click",n=>{const f=n.target.closest(".prayer-cell");if(!f)return;const M=parseInt(f.dataset.sid),V=f.dataset.date,Y=_.find(H=>H.ds===V);ye(n,H=>{e[M]||(e[M]={}),e[M][V]=H;const F=H?re[H]:null;Object.values(re).forEach(P=>f.classList.remove(P.bg)),F&&f.classList.add(F.bg),f.innerHTML=F?`<span class="${F.color} text-xs">${F.label}</span>`:"",$(M),Ge(t.id,M,a,V,H,(Y==null?void 0:Y.weekN)??null,t.full_name||"คุณครู").then(()=>{f.style.outline="2px solid #059669",f.style.outlineOffset="1px",setTimeout(()=>{f.style.outline="",f.style.outlineOffset=""},700)}).catch(()=>{f.style.outline="2px solid #ef4444",f.style.outlineOffset="1px",setTimeout(()=>{f.style.outline="",f.style.outlineOffset=""},700)})})}),E.addEventListener("click",n=>{const f=n.target.closest(".prayer-wk-th");if(!f)return;const M=parseInt(f.dataset.week),V=y.find(Y=>Y.n===M);V&&Vt(t,u,e,V,a,_,c,$)})};q(j)}function ye(t,r){var v;(v=document.getElementById("prayer-picker"))==null||v.remove();const d=document.createElement("div");d.id="prayer-picker",d.className="fixed z-[200] bg-white border border-gray-200 rounded-xl shadow-xl p-2 flex gap-1.5 flex-wrap";const w=(t.target.closest("td,th,button")??t.target).getBoundingClientRect();d.style.top=Math.min(w.bottom+4,window.innerHeight-60)+"px",d.style.left=Math.max(4,Math.min(w.left,window.innerWidth-220))+"px";const x=document.createElement("button");x.className="px-2 py-1.5 rounded-lg text-xs font-medium bg-gray-100 text-gray-400 hover:bg-gray-200",x.textContent="✕",x.title="ล้างค่า",x.onclick=()=>{d.remove(),r(null)},d.appendChild(x),Object.entries(re).forEach(([j,q])=>{const C=document.createElement("button");C.className=`px-3 py-1.5 rounded-lg text-sm font-bold ${q.bg} ${q.color} hover:opacity-80 transition`,C.textContent=q.label,C.title=q.fullLabel,C.onclick=()=>{d.remove(),r(j)},d.appendChild(C)}),document.body.appendChild(d),setTimeout(()=>document.addEventListener("click",()=>d.remove(),{once:!0}),50)}function Vt(t,r,d,w,x,v,j,q,C){var c;(c=document.getElementById("prayer-week-modal"))==null||c.remove();const a=w.days,i={};r.forEach(e=>{i[e.id]={},a.forEach(l=>{var h;i[e.id][l.ds]=((h=d[e.id])==null?void 0:h[l.ds])??null})});const S=e=>{const l=e?re[e]:null;return l?`${l.bg} ${l.color} font-bold`:"text-gray-300"},O=e=>e?re[e].label:"·",L=document.createElement("div");L.id="prayer-week-modal",L.className="fixed inset-0 z-[80] flex flex-col bg-white",L.innerHTML=`
    <div class="flex items-center gap-2 px-4 py-3 border-b bg-emerald-700 text-white flex-shrink-0">
      <button id="pw-close" class="text-white/70 hover:text-white text-xl leading-none">✕</button>
      <div class="flex-1 min-w-0">
        <h3 class="font-bold text-sm">🕌 บันทึกละหมาด — สัปดาห์ที่ ${w.n}</h3>
        <p class="text-xs text-emerald-200">${w.label} · ${x}</p>
      </div>
      <button id="pw-set-all" class="text-xs px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition">AllCheck</button>
      <button id="pw-save" class="text-xs px-4 py-2 bg-white text-emerald-700 rounded-lg font-semibold hover:bg-emerald-50 transition">✕ ปิด</button>
    </div>
    <div class="flex-1 overflow-auto">
      <table class="w-full text-xs border-collapse" style="min-width:max-content">
        <thead class="sticky top-0 z-10 bg-white">
          <!-- Day column set-all buttons -->
          <tr class="border-b">
            <th class="px-3 py-2 text-left text-gray-500 font-medium" style="min-width:160px">นักเรียน</th>
            ${a.map(e=>`
              <th class="px-1 py-2 text-center" style="min-width:64px">
                <div class="font-semibold text-gray-700">${et[e.date.getDay()]} ${ue(e.date)}</div>
                <button class="pw-day-all mt-1 text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded hover:bg-emerald-100"
                  data-ds="${e.ds}">AllDay</button>
              </th>`).join("")}
            <th class="px-2 py-2 text-center text-gray-500 font-medium" style="min-width:60px">ทั้งสัปดาห์</th>
          </tr>
        </thead>
        <tbody id="pw-body">
          ${r.map((e,l)=>`
            <tr class="border-b hover:bg-gray-50" data-pw-sid="${e.id}">
              <td class="px-3 py-2">
                <div class="flex items-center gap-2">
                  ${e.image_url?`<img src="${e.image_url}" class="w-6 h-6 rounded object-cover flex-shrink-0"/>`:'<span class="flex-shrink-0">👤</span>'}
                  <span class="truncate max-w-[130px] text-gray-800">${e.full_name}</span>
                </div>
              </td>
              ${a.map(h=>{var b,R;return`
                <td class="px-1 py-2 text-center">
                  <button class="pw-cell w-10 h-8 rounded-lg border text-sm font-bold transition hover:opacity-80
                    ${S((b=i[e.id])==null?void 0:b[h.ds])}"
                    data-pw-sid="${e.id}" data-ds="${h.ds}">
                    ${O((R=i[e.id])==null?void 0:R[h.ds])}
                  </button>
                </td>`}).join("")}
              <td class="px-2 py-2 text-center">
                <button class="pw-row-all text-[10px] px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
                  data-pw-sid="${e.id}">ตั้งครบ ▾</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`,document.body.appendChild(L);const I=(e,l=!0)=>{e&&(e.style.outline=`2px solid ${l?"#059669":"#ef4444"}`,e.style.outlineOffset="1px",setTimeout(()=>{e.style.outline="",e.style.outlineOffset=""},700))};let m=0,u=0;const p=async(e,l,h)=>{var E,o;const b=((E=i[e])==null?void 0:E[l])??null,R=((o=d[e])==null?void 0:o[l])??null;i[e][l]=h,d[e]={...d[e]??{},[l]:h};const A=L.querySelector(`.pw-cell[data-pw-sid="${e}"][data-ds="${l}"]`);A&&(A.className=`pw-cell w-10 h-8 rounded-lg border text-sm font-bold transition hover:opacity-80 ${S(h)}`,A.textContent=O(h));const Q=document.querySelector(`.prayer-cell[data-sid="${e}"][data-date="${l}"]`);if(Q){const $=h?re[h]:null;Object.values(re).forEach(k=>Q.classList.remove(k.bg)),$&&Q.classList.add($.bg),Q.innerHTML=$?`<span class="${$.color} text-xs">${$.label}</span>`:""}q(e);try{await Ge(t.id,e,x,l,h,w.n,t.full_name||"คุณครู"),I(A,!0),I(Q,!0)}catch($){if(console.error("prayer save:",$),i[e][l]=b,d[e]||(d[e]={}),R===null?delete d[e][l]:d[e][l]=R,A&&(A.className=`pw-cell w-10 h-8 rounded-lg border text-sm font-bold transition hover:opacity-80 ${S(b)}`,A.textContent=O(b)),Q){const k=b?re[b]:null;Object.values(re).forEach(B=>Q.classList.remove(B.bg)),k&&Q.classList.add(k.bg),Q.innerHTML=k?`<span class="${k.color} text-xs">${k.label}</span>`:""}throw q(e),I(A,!1),I(Q,!1),$}},y=async e=>{let h=0;m+=e.length;for(let b=0;b<e.length;b+=10){const R=e.slice(b,b+10),A=await Promise.allSettled(R.map(([Q,E,o])=>p(Q,E,o)));h+=A.filter(Q=>Q.status==="rejected").length}u+=h,h>0&&z(`บันทึกไม่สำเร็จ ${h}/${e.length} รายการ — กรุณาลองใหม่`,"error")};L.addEventListener("click",e=>{const l=e.target.closest(".pw-cell");if(!l)return;e.stopPropagation();const h=parseInt(l.dataset.pwSid),b=l.dataset.ds;ye(e,R=>p(h,b,R))}),L.addEventListener("click",e=>{const l=e.target.closest(".pw-day-all");if(!l)return;e.stopPropagation();const h=l.dataset.ds;ye(e,b=>y(r.map(R=>[R.id,h,b])))}),L.addEventListener("click",e=>{const l=e.target.closest(".pw-row-all");if(!l)return;e.stopPropagation();const h=parseInt(l.dataset.pwSid);ye(e,b=>y(a.map(R=>[h,R.ds,b])))}),L.querySelector("#pw-set-all").addEventListener("click",e=>{e.stopPropagation(),ye(e,l=>y(r.flatMap(h=>a.map(b=>[h.id,b.ds,l]))))});const _=()=>{L.remove(),m>0&&u>0?z(`สัปดาห์ที่ ${w.n}: สำเร็จ ${m-u} / ไม่สำเร็จ ${u} รายการ ⚠️`,"warning"):m>0&&z(`สัปดาห์ที่ ${w.n} บันทึกเรียบร้อย ✅`,"success")};L.querySelector("#pw-close").addEventListener("click",_),L.querySelector("#pw-save").addEventListener("click",_),L.addEventListener("click",e=>{e.target===L&&_()})}function Dt(t,r,d,w,x,v,j,q){var I;(I=document.getElementById("prayer-stats-modal"))==null||I.remove();const C=m=>m>=8?"text-emerald-600":m>=6?"text-amber-500":"text-red-600",a=d.map((m,u)=>{const p=x[m.id]??{},y={pray:0,absent:0,usor:0,followed:0,avoid:0,noRecord:0};for(const c of v){const e=p[c.ds]??null;e&&y[e]!==void 0?y[e]++:y.noRecord++}const _=Re(p,v);return{student:m,no:u+1,...y,score:_}}),i=a.length?(a.reduce((m,u)=>m+u.score,0)/a.length).toFixed(1):"0.0",S=document.createElement("div");S.id="prayer-stats-modal",S.className="fixed inset-0 z-[80] bg-white flex flex-col",S.innerHTML=`
    <div class="flex items-center gap-3 px-4 py-3 border-b bg-emerald-700 text-white flex-shrink-0">
      <button id="prayer-stats-close" class="text-white/70 hover:text-white text-xl">✕</button>
      <div class="flex-1">
        <h2 class="font-bold">📊 สถิติคะแนนละหมาด</h2>
        <p class="text-xs text-emerald-200">${r} · ปีการศึกษา ${j} ภาค ${q} · ${v.length} วัน</p>
      </div>
      <span class="px-3 py-1.5 bg-white/20 rounded-lg text-sm font-semibold">เฉลี่ย ${i}/10</span>
    </div>
    <div class="flex gap-0 border-b bg-white flex-shrink-0 px-4">
      ${[["sem","รายภาคเรียน"],["week","รายสัปดาห์"]].map(([m,u],p)=>`
        <button class="pr-stats-tab px-4 py-3 text-sm font-medium border-b-2 transition
          ${p===0?"border-emerald-600 text-emerald-700":"border-transparent text-gray-500"}"
          data-tab="${m}">${u}</button>`).join("")}
    </div>
    <div class="flex-1 overflow-auto" id="prayer-stats-content"></div>`,document.body.appendChild(S);const O=()=>{var u;const m=[...a].sort((p,y)=>p.score-y.score);document.getElementById("prayer-stats-content").innerHTML=`
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 p-4">
        ${Object.entries(re).map(([p,y])=>`
          <div class="${y.bg} rounded-xl p-3 text-center">
            <p class="text-2xl font-bold ${y.color}">${a.reduce((_,c)=>_+c[p],0)}</p>
            <p class="text-xs mt-0.5">${y.label} ${y.fullLabel}</p>
          </div>`).join("")}
      </div>
      <p class="px-4 text-xs text-gray-400 -mt-2 mb-2">คลิกที่แถวนักเรียนเพื่อดูสถิติรายบุคคล</p>
      <div class="px-4 pb-6">
        <div class="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
          <table class="w-full text-sm">
            <thead class="bg-gray-50 text-xs text-gray-500 sticky top-0">
              <tr>
                <th class="px-3 py-3 text-left">#</th>
                <th class="px-3 py-3 text-left">ชื่อ</th>
                ${Object.entries(re).map(([,p])=>`<th class="px-2 py-3 text-center ${p.color}">${p.label}</th>`).join("")}
                <th class="px-3 py-3 text-center font-semibold text-indigo-700">คะแนน/10</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50" id="pst-tbody">
              ${m.map(p=>`
                <tr class="hover:bg-emerald-50 cursor-pointer transition" data-st-sid="${p.student.id}">
                  <td class="px-3 py-2 text-gray-400 text-xs">${p.no}</td>
                  <td class="px-3 py-2">
                    <div class="flex items-center gap-2">
                      ${p.student.image_url?`<img src="${p.student.image_url}" class="w-6 h-6 rounded object-cover"/>`:"<span>👤</span>"}
                      <span class="truncate max-w-[130px] text-xs font-medium">${p.student.full_name}</span>
                    </div>
                  </td>
                  ${Object.keys(re).map(y=>`<td class="px-2 py-2 text-center text-xs font-medium">${p[y]||"—"}</td>`).join("")}
                  <td class="px-3 py-2 text-center font-bold ${C(p.score)}">${p.score}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`,(u=document.getElementById("pst-tbody"))==null||u.addEventListener("click",p=>{const y=p.target.closest("[data-st-sid]");if(!y)return;const _=parseInt(y.dataset.stSid),c=a.find(e=>e.student.id===_);c&&st(c,w,x,v,C)})},L=()=>{document.getElementById("prayer-stats-content").innerHTML=`
      <div class="p-4 space-y-4">
        ${w.map((m,u)=>{var c;const p={pray:0,absent:0,usor:0,followed:0,avoid:0};for(const e of m.days)for(const l of d){const h=((c=x[l.id])==null?void 0:c[e.ds])??null;h&&p[h]!==void 0&&p[h]++}const y=d.length*m.days.length,_=y>0?((p.pray+p.followed+p.usor)/y*100).toFixed(0):"0";return`
            <div class="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
              <div class="flex justify-between mb-2">
                <div>
                  <p class="font-semibold text-gray-800">สัปดาห์ที่ ${m.n}</p>
                  <p class="text-xs text-gray-400">${m.label} · ${m.days.length} วัน</p>
                </div>
                <span class="font-bold text-lg ${C(parseInt(_)/10)}">${_}%</span>
              </div>
              <div class="flex gap-1 h-5 rounded-lg overflow-hidden">
                ${Object.entries(p).filter(([,e])=>e>0).map(([e,l])=>`<div class="${re[e].bg}" style="flex:${l}"></div>`).join("")}
              </div>
              <div class="flex gap-3 mt-2 text-xs flex-wrap">
                ${Object.entries(re).map(([e,l])=>`<span class="${l.color}">${l.label} ${p[e]||0}</span>`).join("")}
              </div>
            </div>`}).join("")}
      </div>`};O(),S.querySelectorAll(".pr-stats-tab").forEach(m=>{m.addEventListener("click",()=>{S.querySelectorAll(".pr-stats-tab").forEach(u=>{u.classList.replace("border-emerald-600","border-transparent"),u.classList.replace("text-emerald-700","text-gray-500")}),m.classList.replace("border-transparent","border-emerald-600"),m.classList.replace("text-gray-500","text-emerald-700"),m.dataset.tab==="sem"?O():L()})}),S.querySelector("#prayer-stats-close").addEventListener("click",()=>S.remove())}function Wt(t,r,d,w,x,v){var u;(u=document.getElementById("student-att-detail"))==null||u.remove();const j=v.master_subjects,q=w[t.id]??{},C=d.filter(p=>!x.has(p.ds)),a={present:0,absent:0,late:0,excused:0,sick:0,noRecord:0};for(const p of C){const y=q[p.n]??null;y&&a[y]!==void 0?a[y]++:a.noRecord++}const i=a.present+a.late,S=C.length>0?(i/C.length*100).toFixed(1):"0.0",O=p=>parseFloat(p)>=80?"text-emerald-600":parseFloat(p)>=60?"text-amber-500":"text-red-600",L={present:"มา",absent:"ขาด",late:"สาย",excused:"ลากิจ",sick:"ลาป่วย"},I={present:"text-emerald-600 bg-emerald-50",absent:"text-red-600 bg-red-50",late:"text-amber-500 bg-amber-50",excused:"text-blue-500 bg-blue-50",sick:"text-orange-500 bg-orange-50"},m=document.createElement("div");m.id="student-att-detail",m.className="fixed inset-0 z-[80] bg-white flex flex-col",m.innerHTML=`
    <div class="flex items-center gap-3 px-4 py-3 bg-emerald-700 text-white flex-shrink-0">
      <button id="sad-close" class="text-white/70 hover:text-white text-xl">✕</button>
      <div class="flex items-center gap-3 flex-1 min-w-0">
        ${t.image_url?`<img src="${t.image_url}" class="w-9 h-11 rounded-lg object-cover flex-shrink-0 border border-white/40 shadow-sm"/>`:'<div class="w-9 h-11 rounded-lg bg-emerald-600 border border-white/40 shadow-sm flex items-center justify-center text-lg flex-shrink-0">👤</div>'}
        <div class="min-w-0">
          <p class="font-bold truncate">${t.full_name}</p>
          <p class="text-xs text-emerald-200">รหัส ${t.student_code} · ${(j==null?void 0:j.subject_name)??v.class_name}</p>
        </div>
      </div>
      <div class="text-right flex-shrink-0">
        <p class="text-2xl font-bold ${O(S)}">${S}%</p>
        <p class="text-xs text-emerald-200">เข้าเรียน</p>
      </div>
    </div>
    <!-- Summary -->
    <div class="flex gap-2 px-4 py-3 bg-emerald-50 flex-shrink-0 flex-wrap">
      ${Object.entries(L).map(([p,y])=>`<span class="px-3 py-1.5 rounded-xl text-sm font-medium ${I[p]}">
          ${y} ${a[p]||0}
        </span>`).join("")}
      <span class="px-3 py-1.5 bg-gray-100 text-gray-400 rounded-xl text-sm">ไม่บันทึก ${a.noRecord||0}</span>
      <span class="px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-medium">รวม ${C.length} คาบ</span>
    </div>
    <!-- Session breakdown -->
    <div class="flex-1 overflow-auto">
      <table class="w-full text-xs border-collapse">
        <thead class="bg-gray-50 text-gray-500 sticky top-0">
          <tr>
            <th class="px-3 py-2 text-left">คาบ</th>
            <th class="px-3 py-2 text-left">วันที่</th>
            <th class="px-3 py-2 text-center font-semibold">สถานะ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          ${C.map(p=>{const y=q[p.n]??null,_=y?L[y]??y:"—",c=y?I[y]:"text-gray-300";return`<tr class="hover:bg-gray-50">
              <td class="px-3 py-2 text-gray-500">${p.n}</td>
              <td class="px-3 py-2 font-mono text-gray-700">${ue(p.date)}</td>
              <td class="px-3 py-2 text-center">
                <span class="px-2 py-0.5 rounded-lg text-xs font-medium ${c}">${_}</span>
              </td>
            </tr>`}).join("")}
        </tbody>
      </table>
    </div>`,document.body.appendChild(m),m.querySelector("#sad-close").addEventListener("click",()=>m.remove())}function st(t,r,d,w,x){var C;(C=document.getElementById("student-detail-modal"))==null||C.remove();const v=t.student,j=d[v.id]??{},q=document.createElement("div");q.id="student-detail-modal",q.className="fixed inset-0 z-[80] bg-white flex flex-col",q.innerHTML=`
    <!-- Header -->
    <div class="flex items-center gap-3 px-4 py-3 bg-emerald-800 text-white flex-shrink-0">
      <button id="std-close" class="text-white/70 hover:text-white text-xl">✕</button>
      <div class="flex items-center gap-3 flex-1 min-w-0">
        ${v.image_url?`<img src="${v.image_url}" class="w-9 h-11 rounded-lg object-cover flex-shrink-0 border border-white/40 shadow-sm"/>`:'<div class="w-9 h-11 rounded-lg bg-emerald-600 border border-white/40 shadow-sm flex items-center justify-center text-lg flex-shrink-0">👤</div>'}
        <div class="min-w-0">
          <p class="font-bold truncate">${v.full_name}</p>
          <p class="text-xs text-emerald-200">รหัส ${v.student_code}</p>
        </div>
      </div>
      <div class="text-right flex-shrink-0">
        <p class="text-2xl font-bold ${x(t.score)}">${t.score}</p>
        <p class="text-xs text-emerald-200">คะแนน/10</p>
      </div>
    </div>
    <!-- Summary badges -->
    <div class="flex gap-2 px-4 py-3 bg-emerald-50 flex-shrink-0 flex-wrap">
      ${Object.entries(re).map(([a,i])=>`<span class="px-3 py-1.5 ${i.bg} ${i.color} rounded-xl text-sm font-medium">
          ${i.label} ${t[a]||0}
        </span>`).join("")}
      <span class="px-3 py-1.5 bg-gray-100 text-gray-400 rounded-xl text-sm">ไม่บันทึก ${t.noRecord||0}</span>
    </div>
    <!-- Week-by-week breakdown -->
    <div class="flex-1 overflow-auto">
      <table class="w-full text-xs border-collapse">
        <thead class="bg-gray-50 text-gray-500 sticky top-0">
          <tr>
            <th class="px-3 py-2 text-center text-left">สัปดาห์</th>
            <th class="px-3 py-2 text-center text-left text-gray-400">วันที่</th>
            ${Object.entries(re).map(([,a])=>`<th class="px-2 py-2 text-center ${a.color}">${a.label}</th>`).join("")}
            <th class="px-2 py-2 text-center text-indigo-600 font-semibold">คะแนน</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50">
          ${r.map(a=>{const i={pray:0,absent:0,usor:0,followed:0,avoid:0};for(const L of a.days){const I=j[L.ds]??null;I&&i[I]!==void 0&&i[I]++}const S=a.days.map(L=>({...L})),O=Re(j,S);return`
              <tr class="hover:bg-gray-50">
                <td class="px-3 py-2 text-center font-medium text-gray-700">Week${a.n}</td>
                <td class="px-3 py-2 text-center text-gray-400">${a.label}</td>
                ${Object.keys(re).map(L=>`<td class="px-2 py-2 text-center font-medium">${i[L]||"—"}</td>`).join("")}
                <td class="px-2 py-2 text-center font-bold ${x(O)}">${O}</td>
              </tr>`}).join("")}
        </tbody>
      </table>
    </div>`,document.body.appendChild(q),q.querySelector("#std-close").addEventListener("click",()=>q.remove())}function Kt(t,r){var i;const d=(i=window._pp5SystemCfg)==null?void 0:i.freeAttendanceScanLimit;let w=2;if(d!==void 0&&d!==""){const S=parseInt(d,10);Number.isFinite(S)&&(w=S)}if(r)return{allowed:!0,count:0,limit:w};const x=new Date,v=x.getDay(),j=x.getDate()-v+(v===0?-6:1),q=new Date(x.setDate(j)).toISOString().slice(0,10),C=`pp5_att_scans_week_${t}`;let a={weekMonday:q,count:0};try{const S=localStorage.getItem(C);if(S){const O=JSON.parse(S);O.weekMonday===q&&(a=O)}}catch{}return{allowed:a.count<w,count:a.count,weekMonday:q,limit:w}}function Ut(t,r){const d=`pp5_att_scans_week_${t}`;let w=0;try{const x=localStorage.getItem(d);if(x){const v=JSON.parse(x);v.weekMonday===r&&(w=v.count)}}catch{}localStorage.setItem(d,JSON.stringify({weekMonday:r,count:w+1}))}function at(t){var r;return((r=t==null?void 0:t.master_subjects)==null?void 0:r.subject_group)==="AGM"||/^(PR|อก\.|อป\.)/i.test((t==null?void 0:t.class_name)||"")}function qe(t,r){var x;const d=at(r)?"religion_room":"main_room",w={};return t.forEach(v=>{v[d]&&(w[v[d]]=(w[v[d]]||0)+1)}),((x=Object.entries(w).sort((v,j)=>j[1]-v[1])[0])==null?void 0:x[0])||""}function nt(t,r,d){const w=new Set([d].filter(Boolean));return at(r)&&t.forEach(x=>{x.main_room&&w.add(x.main_room)}),[...w]}function Yt(t,r){const d=[];return(t==null?void 0:t.main_room)===r&&t.religion_room&&d.push(t.religion_room),(t==null?void 0:t.religion_room)===r&&t.main_room&&d.push(t.main_room),d}function Te(t,r,d){if(d)return{allowed:!0,claimedRoom:null};let w=null;try{w=localStorage.getItem(`pp5_studentcare_room_${t}`)}catch{}return!w||w===r?{allowed:!0,claimedRoom:w}:{allowed:!1,claimedRoom:w}}function Ae(t,r){try{localStorage.setItem(`pp5_studentcare_room_${t}`,r)}catch{}}function Ie(t,r){var w;(w=document.getElementById("stc-room-paywall"))==null||w.remove();const d=document.createElement("div");d.id="stc-room-paywall",d.className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60",d.innerHTML=`
    <div class="bg-white w-full max-w-sm rounded-2xl shadow-2xl flex flex-col p-6 text-center gap-4 relative animate-fade">
      <button id="stc-pw-close" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
      <div class="text-6xl mt-4">🔒</div>
      <p class="font-bold text-gray-800 text-lg">ใช้ครบโควต้าห้องฟรีแล้ว</p>
      <p class="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
        ฟีเจอร์เชื่อมข้อมูลกับระบบดูแลใช้ได้ฟรี <b>1 ห้องเรียน</b> ต่อครู 1 คน — ตอนนี้ผูกกับห้อง <b>${G(t)}</b> ไว้แล้ว
        ${r?`<br><br>ต้องการใช้กับห้อง <b>${G(r)}</b> เพิ่ม`:""}<br><br>
        ร่วมสนับสนุนระบบระดับ 2 ขึ้นไปเพื่อใช้ได้ไม่จำกัดจำนวนห้องครับ
      </p>
      <button id="stc-pw-donate" class="mt-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition bg-gradient-to-r from-amber-500 to-orange-500">⭐ ดูรายละเอียด/สนับสนุนโครงการ</button>
    </div>`,document.body.appendChild(d),d.querySelector("#stc-pw-close").addEventListener("click",()=>d.remove()),d.querySelector("#stc-pw-donate").addEventListener("click",()=>{var x;d.remove(),(x=document.getElementById("btn-donate-float"))==null||x.click()})}function Fe(t="success"){try{const r=new(window.AudioContext||window.webkitAudioContext),d=r.createOscillator(),w=r.createGain();d.connect(w),w.connect(r.destination),t==="success"?(d.type="sine",d.frequency.setValueAtTime(880,r.currentTime),w.gain.setValueAtTime(.08,r.currentTime),w.gain.exponentialRampToValueAtTime(.01,r.currentTime+.12),d.start(),d.stop(r.currentTime+.12)):(d.type="sawtooth",d.frequency.setValueAtTime(150,r.currentTime),w.gain.setValueAtTime(.12,r.currentTime),w.gain.exponentialRampToValueAtTime(.01,r.currentTime+.3),d.start(),d.stop(r.currentTime+.3))}catch{}}async function Qe(){return window.Html5Qrcode?window.Html5Qrcode:new Promise((t,r)=>{const d=document.createElement("script");d.src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js",d.onload=()=>t(window.Html5Qrcode),d.onerror=w=>r(new Error("โหลดตัวอ่าน QR Code ไม่สำเร็จ")),document.head.appendChild(d)})}export{It as _openAttendanceModalForSession,qt as _openLeaveQuotaModal,Xe as _openLeaveRequestModal,ds as openAttendanceDelegateForm,is as openAttendanceScanSetup,ls as openQueuedStudentRoomLeaveRequest,cs as renderAttendance,xe as renderAttendanceGrid,us as renderLifeSkillScore,ps as renderPrayerRoomMonitor,ms as renderPrayerScore,xs as renderReadingScore};
