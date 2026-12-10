const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/teacher-views-quiz-analytics-BmOMIdmS.js","assets/api-DdbSr0mC.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/quiz-api-CRxCs99z.js","assets/teacher-views-utils-BqPDL_Nb.js","assets/ui-DDy-rXLQ.js","assets/teacher-views-quiz-banks-D-dFZAAj.js","assets/import-DXD6wNsD.js","assets/ai-prompt-gate-D6R7FVed.js","assets/katex-loader-WX8NTP-S.js","assets/teacher-views-quiz-monitor-DDtXK277.js"])))=>i.map(i=>d[i]);
import{_ as V,h as se,a as H,o as ye,g as U}from"./ui-DDy-rXLQ.js";import{c as ie,b as _e,bX as ae,bU as be}from"./api-DdbSr0mC.js";import{getQuizzesForBank as ze,getQuizQuestions as $e,getTeacherStartedQuizCount as ke,getQuizQuestionPool as fe,startQuizLive as Ee,closeQuiz as Le,applyQuizScores as Se,deleteQuiz as xe,getQuizQuestionCount as je,getQuizBanks as Ie,getQuizzesForClasses as Ce,updateQuiz as Ae,createQuiz as Te,replaceQuizQuestionSources as Me,getQuizAttemptStudentIds as ge,openQuizMakeup as Ne,searchQuizQuestions as Qe}from"./quiz-api-CRxCs99z.js";import{setTitle as le,setContent as X,_htmlEsc as u}from"./teacher-views-utils-BqPDL_Nb.js";import{l as Be,r as De}from"./katex-loader-WX8NTP-S.js";import"./supabase-BV-W2lsh.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";const he={draft:{label:"ร่าง",cls:"bg-gray-100 text-gray-600"},announced:{label:"รอครูเริ่ม",cls:"bg-amber-100 text-amber-700"},started:{label:"กำลังสอบ",cls:"bg-emerald-100 text-emerald-700"},closed:{label:"ปิดสอบแล้ว",cls:"bg-gray-200 text-gray-500"}},ne={first:"ครั้งแรก",last:"ครั้งล่าสุด",highest:"คะแนนสูงสุด"},ve={total_only:"เห็นคะแนนรวมเท่านั้น",per_question:"เห็นถูก/ผิดรายข้อ",full_review:"เห็นเฉลยเต็ม"},K={highest:{label:"เทียบเอาคะแนนสูงกว่า",hint:"ถ้าคอลัมน์นี้มีคะแนนอยู่แล้ว (กรอกมือ/กิจกรรมอื่น) จะเก็บค่าที่สูงกว่าไว้ (ค่าเริ่มต้น)"},overwrite:{label:"ทับคะแนนเก่า",hint:"เขียนทับคะแนนเดิมในคอลัมน์นี้เสมอ ไม่ว่าเดิมจะมีค่าเท่าไหร่"},add:{label:"บวกเพิ่มจากคะแนนเดิม",hint:"บวกคะแนนที่ได้จากควิซนี้เข้ากับคะแนนที่มีอยู่แล้วในคอลัมน์ เหมาะกับคอลัมน์สะสมคะแนนจากหลายควิซ"}};async function He(L,v=[]){var b;if(!L)return;const x=document.activeElement,z=await ie(L.id).catch(()=>[]);if(!z.length){H("ยังไม่มีห้องเรียนที่สร้างแบบทดสอบได้","warning");return}if(!v.length){H("สร้างคลังข้อสอบก่อน แล้วจึงนำข้อสอบมาใช้กับห้องเรียนได้","warning");return}(b=document.getElementById("quiz-class-source-picker"))==null||b.remove();const t=document.createElement("div");t.id="quiz-class-source-picker",t.className="fixed inset-0 z-[96] flex items-center justify-center bg-slate-950/50 p-2 sm:p-5",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-labelledby","qcs-title");const S=[...new Map(v.filter(s=>s.subject_id).map(s=>{var n;return[String(s.subject_id),{id:String(s.subject_id),name:((n=s.master_subjects)==null?void 0:n.subject_name)||"รายวิชาไม่ระบุชื่อ"}]})).values()].sort((s,n)=>s.name.localeCompare(n.name,"th")),A=[...new Set(v.map(s=>{var n;return(n=s.master_subjects)==null?void 0:n.grade_level}).filter(Boolean))].sort((s,n)=>String(s).localeCompare(String(n),"th")),p=new Set,c=new Map;let E=null,j=0;t.innerHTML=`
    <section class="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
      <header class="flex items-start justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-6">
        <div><h2 id="qcs-title" class="text-lg font-bold text-slate-900">สร้างแบบทดสอบให้ห้องเรียน</h2>
          <p class="mt-1 text-sm text-slate-600">เลือกห้องก่อน แล้วค้นคลังและปักข้อสอบที่ต้องการใช้</p></div>
        <button type="button" data-qcs-close class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">ปิด</button>
      </header>
      <div class="grid gap-3 border-b border-slate-200 bg-slate-50 px-4 py-4 sm:grid-cols-3 sm:px-6">
        <label class="text-xs font-semibold text-slate-700">ห้องเรียน
          <select id="qcs-room" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="">เลือกห้องเรียน</option>
            ${z.map(s=>{var n,m;return`<option value="${s.id}">${u(((n=s.master_subjects)==null?void 0:n.subject_name)??"รายวิชา")} · ${u(((m=s.master_subjects)==null?void 0:m.grade_level)??"ไม่ระบุระดับ")} · ${u(s.class_name)} · ปี ${u(s.academic_year??"—")}/${u(s.semester??"—")}</option>`}).join("")}
          </select>
        </label>
        <label class="text-xs font-semibold text-slate-700">กรองคลังตามรายวิชา
          <select id="qcs-subject" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="">ทุกรายวิชา</option>${S.map(s=>`<option value="${s.id}">${u(s.name)}</option>`).join("")}
          </select>
        </label>
        <label class="text-xs font-semibold text-slate-700">กรองคลังตามระดับชั้น
          <select id="qcs-grade" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm">
            <option value="">ทุกระดับชั้น</option>${A.map(s=>`<option value="${u(s)}">${u(s)}</option>`).join("")}
          </select>
        </label>
      </div>
      <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6 lg:flex-row">
        <div class="min-w-0 flex-1 space-y-3">
          <div>
            <label for="qcs-search" class="text-sm font-bold text-slate-800">ค้นหาคลังหรือข้อความในโจทย์</label>
            <input id="qcs-search" type="search" autocomplete="off" placeholder="พิมพ์ชื่อคลัง หัวข้อ หรือข้อความในคำถาม…" class="mt-1 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </div>
          <section aria-labelledby="qcs-banks-heading">
            <div class="mb-2 flex items-center justify-between gap-2"><h3 id="qcs-banks-heading" class="text-sm font-bold text-slate-800">คลังที่ใช้สุ่ม</h3><span id="qcs-bank-count" class="text-xs text-slate-500">ยังไม่เลือก</span></div>
            <div id="qcs-bank-list" class="divide-y divide-slate-100 rounded-xl border border-slate-200"></div>
          </section>
          <section aria-labelledby="qcs-questions-heading">
            <div class="mb-2 flex items-center justify-between gap-2"><h3 id="qcs-questions-heading" class="text-sm font-bold text-slate-800">ข้อสอบที่เลือกเจาะจง</h3><span id="qcs-pin-count" class="text-xs text-slate-500">0 ข้อ</span></div>
            <div id="qcs-question-list" class="space-y-2"></div>
          </section>
        </div>
        <aside class="h-fit w-full shrink-0 rounded-xl border border-indigo-100 bg-indigo-50 p-4 lg:w-64">
          <h3 class="text-sm font-bold text-indigo-950">แหล่งข้อสอบในชุดนี้</h3>
          <p class="mt-1 text-xs leading-5 text-indigo-800">ระบบจะนำข้อที่ปักไว้เข้าชุดก่อน แล้วสุ่มเติมจากคลังที่เลือกโดยไม่ซ้ำ</p>
          <div id="qcs-selected-summary" class="mt-3 space-y-2 text-xs text-indigo-950"></div>
          <div id="qcs-source-error" class="mt-3 hidden rounded-lg border border-rose-200 bg-white p-2 text-xs text-rose-700" role="alert"></div>
        </aside>
      </div>
      <footer class="flex flex-col-reverse gap-2 border-t border-slate-200 px-4 py-3 sm:flex-row sm:justify-end sm:px-6">
        <button type="button" data-qcs-close class="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">ยกเลิก</button>
        <button type="button" id="qcs-continue" class="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300" disabled>ตั้งค่าเวลาและคะแนน</button>
      </footer>
    </section>`,document.body.appendChild(t);const o=s=>t.querySelector(s),_=()=>{t.remove(),x!=null&&x.isConnected&&x.focus()};t.addEventListener("keydown",s=>{if(s.key==="Escape"){s.preventDefault(),_();return}if(s.key!=="Tab")return;const n=[...t.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])')];if(!n.length)return;const m=n[0],w=n.at(-1);s.shiftKey&&document.activeElement===m?(s.preventDefault(),w.focus()):!s.shiftKey&&document.activeElement===w&&(s.preventDefault(),m.focus())}),t.querySelectorAll("[data-qcs-close]").forEach(s=>s.addEventListener("click",_));const d=({includeTerm:s=!0}={})=>{const n=s?o("#qcs-search").value.trim().toLocaleLowerCase():"",m=o("#qcs-subject").value,w=o("#qcs-grade").value;return v.filter(h=>{var Q,k;return m&&String(h.subject_id)!==m||w&&String(((Q=h.master_subjects)==null?void 0:Q.grade_level)??"")!==w?!1:n?`${h.name} ${h.description??""} ${((k=h.master_subjects)==null?void 0:k.subject_name)??""}`.toLocaleLowerCase().includes(n):!0})},q=()=>{const s=d();o("#qcs-bank-list").innerHTML=s.length?s.map(n=>{var m,w;return`
      <label class="flex cursor-pointer items-center gap-3 p-3 hover:bg-slate-50">
        <input type="checkbox" class="qcs-bank-check h-4 w-4 accent-indigo-600" data-bank-id="${n.id}" ${p.has(n.id)?"checked":""} />
        <span class="min-w-0 flex-1"><span class="block truncate text-sm font-semibold text-slate-800">${u(n.name)}</span>
          <span class="block truncate text-xs text-slate-500">${u(((m=n.master_subjects)==null?void 0:m.subject_name)??"ไม่ระบุรายวิชา")} · ${u(((w=n.master_subjects)==null?void 0:w.grade_level)??"ไม่ระบุระดับชั้น")}</span></span>
      </label>`}).join(""):'<p class="p-4 text-sm text-slate-500">ไม่พบคลังที่ตรงกับตัวกรอง</p>',o("#qcs-bank-count").textContent=`${p.size} คลัง`,t.querySelectorAll(".qcs-bank-check").forEach(n=>n.addEventListener("change",()=>{if(n.checked)p.add(n.dataset.bankId);else{p.delete(n.dataset.bankId);for(const[m,w]of c)w.bank_id===n.dataset.bankId&&c.delete(m)}l(),i(),e()}))},l=()=>{const s=v.filter(n=>p.has(n.id));o("#qcs-selected-summary").innerHTML=`${s.map(n=>{var m;return`<p class="rounded-lg bg-white px-2.5 py-2"><strong>${u(n.name)}</strong><span class="block text-indigo-700">${u(((m=n.master_subjects)==null?void 0:m.subject_name)??"ไม่ระบุรายวิชา")}</span></p>`}).join("")}${s.length?"":'<p class="text-indigo-800">ยังไม่ได้เลือกคลัง</p>'}`,o("#qcs-bank-count").textContent=`${p.size} คลัง`,o("#qcs-continue").disabled=!o("#qcs-room").value||!p.size,o("#qcs-source-error").classList.add("hidden")},i=()=>{const s=[...c.values()];o("#qcs-pin-count").textContent=`${s.length} ข้อ`,o("#qcs-question-list").innerHTML=s.length?s.map(n=>{var m,w;return`
      <div class="flex items-start gap-3 rounded-xl border border-indigo-100 bg-white p-3">
        <span class="mt-0.5 font-bold text-indigo-600">✓</span><div class="min-w-0 flex-1"><p class="line-clamp-2 text-sm text-slate-800">${u(n.question_text)}</p>
          <p class="mt-1 text-xs text-slate-500">${u(((m=n.quiz_banks)==null?void 0:m.name)??((w=v.find(h=>h.id===n.bank_id))==null?void 0:w.name)??"คลังข้อสอบ")}</p></div>
        <button type="button" class="qcs-unpin rounded px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100" data-question-id="${n.id}" aria-label="นำข้อสอบออก">นำออก</button>
      </div>`}).join(""):'<p class="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">ค้นหาข้อสอบแล้วกด “เลือกข้อนี้” เพื่อปักข้อที่ต้องการ</p>',t.querySelectorAll(".qcs-unpin").forEach(n=>n.addEventListener("click",()=>{c.delete(n.dataset.questionId),i(),l()}))};let y=[];const e=()=>{clearTimeout(E),E=setTimeout(C,250)},C=async()=>{const s=++j,n=o("#qcs-subject").value,m=o("#qcs-grade").value,w=d({includeTerm:!1}).filter(k=>!n||String(k.subject_id)===n).filter(k=>{var T;return!m||String(((T=k.master_subjects)==null?void 0:T.grade_level)??"")===m}).map(k=>k.id),h=o("#qcs-question-list"),Q=[...c.values()].map(k=>{var T,M;return`
      <div class="flex items-start gap-3 rounded-xl border border-indigo-100 bg-white p-3"><span class="mt-0.5 font-bold text-indigo-600">✓</span><div class="min-w-0 flex-1"><p class="line-clamp-2 text-sm text-slate-800">${u(k.question_text)}</p><p class="mt-1 text-xs text-slate-500">${u(((T=k.quiz_banks)==null?void 0:T.name)??((M=v.find(N=>N.id===k.bank_id))==null?void 0:M.name)??"คลังข้อสอบ")}</p></div><button type="button" class="qcs-unpin rounded px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100" data-question-id="${k.id}">นำออก</button></div>`}).join("");if(h.innerHTML=`${Q}${o("#qcs-search").value.trim()?'<p class="text-xs text-slate-500">กำลังค้นหาข้อสอบ…</p>':'<p class="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">พิมพ์คำค้นเพื่อค้นโจทย์จากคลังที่เข้าถึงได้</p>'}`,g(),!(!o("#qcs-search").value.trim()||!w.length))try{const k=await Qe(w,o("#qcs-search").value,30);if(s!==j||!t.isConnected)return;y=k;const T=k.map(M=>{var F,Z;const N=c.has(M.id),P=((F=M.quiz_banks)==null?void 0:F.name)??((Z=v.find(ee=>ee.id===M.bank_id))==null?void 0:Z.name)??"คลังข้อสอบ",J=N?"bg-slate-100 text-slate-600":"bg-indigo-600 text-white hover:bg-indigo-700";return`<article class="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
          <div class="min-w-0 flex-1"><p class="line-clamp-2 text-sm font-medium text-slate-800">${u(M.question_text)}</p><p class="mt-1 text-xs text-slate-500">${u(P)}${M.difficulty?` · ${u(M.difficulty)}`:""}</p></div>
          <button type="button" class="qcs-pin shrink-0 rounded-lg px-3 py-2 text-xs font-bold ${J}" data-question-id="${M.id}" ${N?"disabled":""}>${N?"เลือกแล้ว":"เลือกข้อนี้"}</button>
        </article>`}).join("");h.innerHTML=`${Q}${T||'<p class="p-3 text-sm text-slate-500">ไม่พบข้อสอบที่ตรงกับคำค้น</p>'}`,g(),t.querySelectorAll(".qcs-pin").forEach(M=>M.addEventListener("click",()=>{const N=y.find(P=>P.id===M.dataset.questionId);if(N){if(c.size>=500){H("เลือกข้อสอบเจาะจงได้ไม่เกิน 500 ข้อ","warning");return}p.add(N.bank_id),c.set(N.id,N),q(),i(),l(),e()}}))}catch(k){if(s!==j)return;h.innerHTML=`${Q}<p class="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">ค้นหาไม่สำเร็จ: ${u(U(k))}</p>`,g()}};function g(){t.querySelectorAll(".qcs-unpin").forEach(s=>s.addEventListener("click",()=>{c.delete(s.dataset.questionId),i(),l(),e()}))}o("#qcs-search").addEventListener("input",()=>{q(),e()}),o("#qcs-subject").addEventListener("change",()=>{q(),e()}),o("#qcs-grade").addEventListener("change",()=>{q(),e()}),o("#qcs-room").addEventListener("change",()=>{var w;const s=z.find(h=>String(h.id)===o("#qcs-room").value),n=(s==null?void 0:s.course_id)==null?"":String(s.course_id);S.some(h=>h.id===n)&&(o("#qcs-subject").value=n);const m=(w=s==null?void 0:s.master_subjects)==null?void 0:w.grade_level;m!=null&&A.some(h=>String(h)===String(m))&&(o("#qcs-grade").value=String(m)),q(),l(),e()}),o("#qcs-continue").addEventListener("click",async s=>{const n=o("#qcs-room").value,m=v.filter(h=>p.has(h.id));if(!n||!m.length)return;const w=s.currentTarget;w.disabled=!0,w.textContent="กำลังเตรียมคลัง…";try{const[h,Q]=await Promise.all([Promise.all(m.map(N=>je(N.id))),fe([...p],1e3)]),k=h.reduce((N,P)=>N+P,0);if(!k)throw new Error("คลังที่เลือกยังไม่มีข้อสอบ");const T=m[0],M={bankIds:[...p],questionIds:[...c.keys()],questions:Q,classFirst:!0};_(),Y(L,T,z,k,null,Number(n),null,null,M)}catch(h){o("#qcs-source-error").textContent=U(h),o("#qcs-source-error").classList.remove("hidden"),w.disabled=!1,w.textContent="ตั้งค่าเวลาและคะแนน"}}),q(),i(),l(),e(),o("#qcs-room").focus()}async function Oe(L,v=null){le("แบบทดสอบแยกตามห้องเรียน"),X('<div class="flex justify-center py-12 text-slate-500">กำลังโหลดแบบทดสอบ…</div>');const[x,z]=await Promise.all([ie(L.id),v?Promise.resolve(v):Ie(L.id)]),t=await Ce(x.map(d=>d.id));if(le("แบบทดสอบแยกตามห้องเรียน"),!x.length){X('<div class="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center"><h2 class="font-bold text-slate-800">ยังไม่มีห้องเรียน</h2><p class="mt-2 text-sm text-slate-600">สร้างหรือเชื่อมรายวิชากับห้องเรียนก่อนสร้างแบบทดสอบ</p></div>');return}const S=[...new Map(x.map(d=>{var q;return[String(d.course_id),{id:String(d.course_id),name:((q=d.master_subjects)==null?void 0:q.subject_name)??"รายวิชาไม่ระบุชื่อ"}]})).values()].sort((d,q)=>d.name.localeCompare(q.name,"th")),A=[...new Set(x.map(d=>{var q;return(q=d.master_subjects)==null?void 0:q.grade_level}).filter(Boolean))].sort((d,q)=>String(d).localeCompare(String(q),"th")),p={draft:"ร่าง",announced:"รอเริ่มสอบ",started:"กำลังสอบ",closed:"ปิดสอบแล้ว"};X(`
    <main class="mx-auto max-w-5xl space-y-5 px-1 pb-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div><h2 class="text-lg font-bold text-slate-900">แบบทดสอบแยกตามห้องเรียน</h2><p class="mt-1 text-sm text-slate-600">แต่ละแบบทดสอบผูกกับห้องเรียนหนึ่งห้อง เลือกคลังข้อสอบได้หลายคลัง</p></div>
        <div class="flex gap-2"><button id="cql-back" class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700">กลับไปคลังข้อสอบ</button><button id="cql-create" class="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-bold text-white hover:bg-indigo-700">＋ สร้างแบบทดสอบให้ห้อง</button></div>
      </div>
      <div class="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
        <label class="text-xs font-semibold text-slate-700">รายวิชา<select id="cql-course" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"><option value="">ทุกรายวิชา</option>${S.map(d=>`<option value="${d.id}">${u(d.name)}</option>`).join("")}</select></label>
        <label class="text-xs font-semibold text-slate-700">ระดับชั้น<select id="cql-grade" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"><option value="">ทุกระดับชั้น</option>${A.map(d=>`<option value="${u(d)}">${u(d)}</option>`).join("")}</select></label>
        <label class="text-xs font-semibold text-slate-700">ห้องเรียน<select id="cql-room" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"><option value="">ทุกห้อง</option>${x.map(d=>{var q,l;return`<option value="${d.id}" data-course="${d.course_id}" data-grade="${u(((q=d.master_subjects)==null?void 0:q.grade_level)??"")}">${u(d.class_name)} · ${u(((l=d.master_subjects)==null?void 0:l.subject_name)??"รายวิชา")} · ปี ${u(d.academic_year??"—")}/${u(d.semester??"—")}</option>`}).join("")}</select></label>
      </div>
      <div id="cql-results" class="space-y-3"></div>
    </main>`);const c=document.getElementById("cql-course"),E=document.getElementById("cql-grade"),j=document.getElementById("cql-room"),o=document.getElementById("cql-results"),_=()=>{const d=x.filter(i=>{var y;return(!c.value||String(i.course_id)===c.value)&&(!E.value||String(((y=i.master_subjects)==null?void 0:y.grade_level)??"")===E.value)&&(!j.value||String(i.id)===j.value)}),q=new Set(d.map(i=>i.id)),l=t.filter(i=>q.has(i.class_id));o.innerHTML=d.map(i=>{var e,C;const y=l.filter(g=>g.class_id===i.id);return`<section class="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <header class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3"><div><h3 class="font-bold text-slate-900">${u(i.class_name)}</h3><p class="text-xs text-slate-600">${u(((e=i.master_subjects)==null?void 0:e.subject_name)??"รายวิชา")} · ${u(((C=i.master_subjects)==null?void 0:C.grade_level)??"ไม่ระบุระดับชั้น")}</p></div><span class="text-xs text-slate-500">${y.length} แบบทดสอบ</span></header>
        <div class="divide-y divide-slate-100">${y.length?y.map(g=>`<article class="flex flex-wrap items-center justify-between gap-3 px-4 py-3"><div class="min-w-0"><p class="truncate text-sm font-semibold text-slate-800">${u(g.title)}</p><p class="mt-0.5 text-xs text-slate-500">${g.num_questions} ข้อ · ${g.time_limit_minutes??"ไม่จำกัดเวลา"} นาที · ${p[g.status]??g.status}</p></div>${["started","closed"].includes(g.status)?`<button type="button" class="cql-analytics rounded-lg border border-indigo-200 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-50" data-id="${g.id}">ดูผลวิเคราะห์</button>`:'<span class="text-xs text-slate-400">ยังไม่มีผลสอบ</span>'}</article>`).join(""):'<p class="px-4 py-4 text-sm text-slate-500">ยังไม่มีแบบทดสอบในห้องนี้</p>'}</div>
      </section>`}).join("")||'<p class="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">ไม่พบห้องที่ตรงกับตัวกรอง</p>',o.querySelectorAll(".cql-analytics").forEach(i=>i.addEventListener("click",async()=>{const y=t.find(e=>e.id===i.dataset.id);y&&(await V(async()=>{const{openQuizAnalytics:e}=await import("./teacher-views-quiz-analytics-BmOMIdmS.js");return{openQuizAnalytics:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]))).openQuizAnalytics(y)}))};c.addEventListener("change",_),E.addEventListener("change",_),j.addEventListener("change",_),document.getElementById("cql-back").addEventListener("click",async()=>(await V(async()=>{const{renderQuizBanks:d}=await import("./teacher-views-quiz-banks-D-dFZAAj.js");return{renderQuizBanks:d}},__vite__mapDeps([8,7,5,2,9,10,6,11]))).renderQuizBanks(L)),document.getElementById("cql-create").addEventListener("click",()=>He(L,z)),_()}async function G(L,v,x=null){if(!v)return;le(`แบบทดสอบจากคลัง: ${v.name}`),X('<div class="flex justify-center py-12 text-gray-400">กำลังโหลดข้อมูล...</div>');const[z,t,S,A,p]=await Promise.all([ze(v.id),ie(L.id),$e(v.id),_e().catch(()=>({})),ke(L.id).catch(()=>0)]),E=(window._pp5DonorTierIndex??0)>=2,j=parseInt(A.quizFreeStartLimit,10),o=Number.isFinite(j)?j:2,_=E||p<o,d=Object.fromEntries(t.map(l=>{var i;return[l.id,`${((i=l.master_subjects)==null?void 0:i.subject_name)??""} (${l.class_name??"—"})`]})),q=E?"":`
    <div class="rounded-2xl p-3.5 flex items-center gap-3 ${_?"bg-indigo-50 border border-indigo-100":"bg-amber-50 border border-amber-200"}">
      <span class="text-xl flex-shrink-0">${_?"🎁":"⭐"}</span>
      <p class="text-xs ${_?"text-indigo-700":"text-amber-800"} leading-relaxed">
        ${_?`โควตาทดลอง "เริ่มสอบจริง" ฟรี: ใช้ไปแล้ว ${p}/${o} ครั้ง — สร้างคลัง/ตั้งค่า/ทดลองทำเองได้ไม่จำกัดเสมอ`:`ใช้โควตาทดลอง "เริ่มสอบจริง" ฟรีครบ ${o} ครั้งแล้ว — โดเนทระดับ 2 ขึ้นไปเพื่อเริ่มสอบให้นักเรียนทำได้ไม่จำกัด (ยังทดลองทำเองและตั้งค่าต่อได้ตามปกติ)`}
      </p>
    </div>`;X(`
    <div class="space-y-4">
      <button id="btn-back-questions" class="text-sm text-gray-500 hover:text-gray-700">← กลับไปหน้าคำถามในคลัง</button>

      ${q}

      <div class="flex items-center justify-between">
        <h3 class="font-bold text-gray-700 text-sm">แบบทดสอบที่สร้างจากคลังนี้ (${z.length} รายการ)</h3>
        <button id="btn-create-quiz" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm">＋ สร้างแบบทดสอบใหม่</button>
      </div>

      <div class="space-y-3" id="quiz-list">
        ${z.length===0?`
          <div class="bg-white rounded-3xl border border-gray-100 p-10 text-center shadow-sm">
            <p class="text-sm text-gray-400">ยังไม่มีแบบทดสอบจากคลังนี้ — กำหนดค่าแล้วเลือกห้องเรียนที่จะให้สอบได้เลย</p>
          </div>
        `:z.map(l=>{const i=he[l.status]??he.draft;return`
          <div class="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
            <div class="flex items-start justify-between gap-3">
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1">
                  <span class="px-2 py-0.5 rounded-lg text-xs font-bold ${i.cls}">${i.label}</span>
                  <h4 class="font-bold text-gray-800 text-sm truncate">${u(l.title)}</h4>
                </div>
                <p class="text-xs text-gray-400">${u(d[l.class_id]??"ห้องที่ถูกลบ")} · ${l.num_questions} ข้อ · ${l.time_limit_minutes??"—"} นาที · ทำได้ ${l.max_attempts} ครั้ง (นับ${ne[l.attempt_scoring_mode]})</p>
              </div>
              <div class="flex flex-col gap-1.5 flex-shrink-0">
                ${l.status==="announced"?`<button class="btn-start-quiz px-3 py-1.5 rounded-lg ${_?"bg-emerald-600 hover:bg-emerald-700":"bg-gray-300"} text-white text-xs font-bold" data-id="${l.id}">▶️ เริ่มสอบ</button>`:""}
                ${l.status==="started"?`<button class="btn-close-quiz px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-bold" data-id="${l.id}">⏹️ ปิดสอบ</button>`:""}
                ${l.status==="closed"?`<button class="btn-makeup-quiz px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold" data-id="${l.id}">🕒 เปิดสอบชดเชย</button>`:""}
                ${l.status==="started"?`<button class="btn-monitor-quiz px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold" data-id="${l.id}">🔴 ดูสด</button>`:""}
                ${l.status==="started"||l.status==="closed"?`<button class="btn-analytics-quiz px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold" data-id="${l.id}">📊 สถิติ</button>`:""}
                ${l.status==="closed"&&l.score_column_id?`<button class="btn-apply-quiz-score px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold" data-id="${l.id}">📥 ส่งคะแนนย้อนหลัง</button>`:""}
                <button class="btn-preview-quiz px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-600 hover:bg-indigo-50 text-xs font-semibold" data-id="${l.id}">🧪 ทดลองทำข้อสอบ</button>
                <button class="btn-edit-quiz px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-semibold" data-id="${l.id}">✏️ แก้ไข</button>
                <button class="btn-delete-quiz px-3 py-1.5 rounded-lg border border-red-100 text-red-500 hover:bg-red-50 text-xs font-semibold" data-id="${l.id}">🗑️ ลบ</button>
              </div>
            </div>
          </div>
        `}).join("")}
      </div>
    </div>
  `),document.getElementById("btn-back-questions").addEventListener("click",async()=>{const{_renderBankQuestions:l}=await V(async()=>{const{_renderBankQuestions:i}=await import("./teacher-views-quiz-banks-D-dFZAAj.js");return{_renderBankQuestions:i}},__vite__mapDeps([8,7,5,2,9,10,6,11]));l(L,v)}),document.getElementById("btn-create-quiz").addEventListener("click",()=>Y(L,v,t,S.length,null,x)),document.querySelectorAll(".btn-edit-quiz").forEach(l=>l.addEventListener("click",()=>Y(L,v,t,S.length,z.find(i=>i.id===l.dataset.id)))),document.querySelectorAll(".btn-preview-quiz").forEach(l=>l.addEventListener("click",async()=>{const i=z.find(b=>b.id===l.dataset.id);if(!i)return;const{getQuizQuestionSources:y}=await V(async()=>{const{getQuizQuestionSources:b}=await import("./quiz-api-CRxCs99z.js");return{getQuizQuestionSources:b}},__vite__mapDeps([5,2])),e=await y(i.id).catch(()=>({bankIds:[]})),C=e.bankIds.length?e.bankIds:[i.bank_id],g=await fe(C,1e3).catch(()=>S);Re(i,g)})),document.querySelectorAll(".btn-start-quiz").forEach(l=>l.addEventListener("click",async()=>{if(!_){Fe(o);return}await se({title:"เริ่มสอบเลยหรือไม่?",message:"นักเรียนในห้องจะเริ่มเข้าทำแบบทดสอบได้ทันที",confirmText:"เริ่มสอบ"})&&(await Ee(l.dataset.id),H("เริ่มสอบแล้ว","success"),G(L,v))})),document.querySelectorAll(".btn-close-quiz").forEach(l=>l.addEventListener("click",async()=>{var g;const i=z.find(b=>b.id===l.dataset.id);if(!i)return;const e=(i.score_column_id?await ae(i.class_id).catch(()=>[]):[]).find(b=>String(b.id)===String(i.score_column_id)),C=await ye({quizTitle:i.title,hasScoreColumn:!!i.score_column_id,targetColumn:(e==null?void 0:e.assignment_name)??"",writeModeLabel:((g=K[i.score_write_mode])==null?void 0:g.label)??""});C&&(await Le(l.dataset.id,{writeScores:C==="write_scores"}),H(C==="write_scores"?"ปิดสอบและส่งคะแนนแล้ว":"ปิดสอบแล้ว — สมุดคะแนนไม่ถูกเปลี่ยน","success"),G(L,v))})),document.querySelectorAll(".btn-makeup-quiz").forEach(l=>l.addEventListener("click",()=>{const i=z.find(y=>y.id===l.dataset.id);i&&Pe(L,v,i,d[i.class_id]??"ห้องเรียน",t,S.length)})),document.querySelectorAll(".btn-apply-quiz-score").forEach(l=>l.addEventListener("click",async()=>{var s;const i=z.find(n=>n.id===l.dataset.id);if(!(i!=null&&i.score_column_id))return;const e=(await ae(i.class_id).catch(()=>[])).find(n=>String(n.id)===String(i.score_column_id)),C=((s=K[i.score_write_mode])==null?void 0:s.label)??"ตามการตั้งค่า";if(!await se({title:"ส่งคะแนนข้อสอบย้อนหลัง?",message:`ระบบจะนำคะแนน “${i.title}” ไปยังคอลัมน์ “${(e==null?void 0:e.assignment_name)??"คอลัมน์ที่ผูกไว้"}”`,detail:`วิธีเขียน: ${C} · โหมดบวกเพิ่มจะเพิ่มเฉพาะส่วนต่าง จึงกดซ้ำแล้วไม่บวกคะแนนเดิมซ้ำ`,confirmText:"ส่งคะแนน"}))return;const b=await Se(i.id);H(`ส่งคะแนนแล้ว ${b} คน`,"success")})),document.querySelectorAll(".btn-delete-quiz").forEach(l=>l.addEventListener("click",async()=>{await se({title:"ลบแบบทดสอบนี้?",message:"ประวัติการทำข้อสอบของนักเรียนในแบบทดสอบนี้จะถูกลบไปด้วย"})&&(await xe(l.dataset.id),H("ลบแบบทดสอบแล้ว","success"),G(L,v))})),document.querySelectorAll(".btn-monitor-quiz").forEach(l=>l.addEventListener("click",async()=>{const{openQuizMonitor:i}=await V(async()=>{const{openQuizMonitor:y}=await import("./teacher-views-quiz-monitor-DDtXK277.js");return{openQuizMonitor:y}},__vite__mapDeps([12,1,2,3,4,5,7,6]));i(z.find(y=>y.id===l.dataset.id))})),document.querySelectorAll(".btn-analytics-quiz").forEach(l=>l.addEventListener("click",async()=>{const{openQuizAnalytics:i}=await V(async()=>{const{openQuizAnalytics:y}=await import("./teacher-views-quiz-analytics-BmOMIdmS.js");return{openQuizAnalytics:y}},__vite__mapDeps([0,1,2,3,4,5,6,7]));i(z.find(y=>y.id===l.dataset.id))}))}async function Pe(L,v,x,z,t,S){var g;(g=document.getElementById("quiz-makeup-modal"))==null||g.remove();const A=document.activeElement,p=document.createElement("div");p.id="quiz-makeup-modal",p.className="quiz-makeup-overlay",p.setAttribute("role","dialog"),p.setAttribute("aria-modal","true"),p.setAttribute("aria-labelledby","quiz-makeup-title"),p.innerHTML=`
    <section class="qm-dialog">
      <header class="qm-header">
        <div class="qm-heading">
          <svg class="qm-heading-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 7v5l3.2 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <div class="qm-heading-copy"><h2 id="quiz-makeup-title">เปิดสอบชดเชย</h2>
            <p class="quiz-makeup-subtitle">${u(x.title)}<span>${u(z)}</span></p></div>
        </div>
        <button type="button" data-close class="qm-icon-button" aria-label="ปิดหน้าต่าง">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </button>
      </header>
      <div class="qm-body">
        <div class="qm-notice" role="note">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 8v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <p>เลือกได้เฉพาะนักเรียนที่ยังไม่เคยเริ่มทำแบบทดสอบนี้ ผู้ที่สอบแล้วจะไม่สามารถเปิดสิทธิ์ซ้ำได้</p>
        </div>
        <div class="qm-settings">
          <div class="qm-settings-copy"><span class="qm-settings-label">การตั้งค่าข้อสอบ</span>
            <span id="quiz-makeup-edit-status" class="qm-settings-status">ใช้การตั้งค่าปัจจุบัน</span>
            <span class="qm-settings-help">แก้ไขก่อนเปิดสอบได้ หรือข้ามขั้นตอนนี้ได้</span></div>
          <button type="button" id="quiz-makeup-edit-settings" class="qm-secondary-button">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" stroke="currentColor" stroke-width="1.7"/><path d="m19.4 15 .1.1 1.2 1-.9 1.6-1.5-.5a8 8 0 0 1-1.5.9l-.3 1.6h-1.9l-.3-1.6a8 8 0 0 1-1.5-.9l-1.5.5-.9-1.6 1.2-1a7 7 0 0 1 0-1.8l-1.2-1 .9-1.6 1.5.5a8 8 0 0 1 1.5-.9l.3-1.6h1.9l.3 1.6a8 8 0 0 1 1.5.9l1.5-.5.9 1.6-1.2 1a7 7 0 0 1 0 1.8Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
            <span>แก้ไขการตั้งค่า</span>
          </button>
        </div>
        <section class="qm-roster" aria-labelledby="qm-roster-title">
          <div class="qm-roster-heading">
            <div><h3 id="qm-roster-title">นักเรียนที่มีสิทธิ์สอบ</h3>
              <p id="quiz-makeup-eligible-count" class="qm-roster-count" aria-live="polite">กำลังตรวจสอบรายชื่อ</p></div>
            <button type="button" id="quiz-makeup-select-all" class="qm-select-all" aria-pressed="false" disabled>เลือกทั้งหมด</button>
          </div>
          <label class="qm-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.7"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
            <span class="qm-visually-hidden">ค้นหาชื่อนักเรียนหรือเลขประจำตัว</span>
            <input id="quiz-makeup-search" type="search" placeholder="ค้นหาชื่อหรือเลขประจำตัว" autocomplete="off" />
          </label>
          <div id="quiz-makeup-list" class="qm-roster-list" aria-live="polite" aria-busy="true">
            <div class="qm-list-state"><span class="qm-loader" aria-hidden="true"></span><span>กำลังโหลดรายชื่อนักเรียน</span></div>
          </div>
        </section>
        <label class="qm-deadline-label" for="quiz-makeup-closes-at">ปิดรับคำตอบวันที่และเวลา
          <span>เลือกเวลาที่ต้องการสิ้นสุดการสอบชดเชย</span>
          <input id="quiz-makeup-closes-at" type="datetime-local" />
        </label>
      </div>
      <footer class="qm-footer">
        <span class="qm-footer-summary"><strong id="quiz-makeup-selected-count">ยังไม่ได้เลือกนักเรียน</strong><span>กำหนดเวลาเริ่มต้น 3 วัน</span></span>
        <div class="qm-footer-actions"><button type="button" data-close class="qm-cancel-button">ยกเลิก</button>
          <button id="quiz-makeup-submit" type="button" class="qm-submit-button" disabled>
            <span class="qm-submit-label">เปิดสอบชดเชย</span><span class="qm-submit-loader" aria-hidden="true"></span>
          </button></div>
      </footer>
    </section>`,document.body.appendChild(p),p.querySelector("#quiz-makeup-search").focus();const c=()=>{p.remove(),A!=null&&A.isConnected&&A.focus()};p.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",c)),p.addEventListener("click",b=>{b.target===p&&c()}),p.addEventListener("keydown",b=>{if(b.key==="Escape"){c();return}if(b.key!=="Tab")return;const s=[...p.querySelectorAll("button:not(:disabled), input:not(:disabled)")],n=s[0],m=s.at(-1);b.shiftKey&&document.activeElement===n?(b.preventDefault(),m==null||m.focus()):!b.shiftKey&&document.activeElement===m&&(b.preventDefault(),n==null||n.focus())});const E=p.querySelector("#quiz-makeup-closes-at"),j=b=>new Date(b.getTime()-b.getTimezoneOffset()*6e4).toISOString().slice(0,16);E.min=j(new Date(Date.now()+6e4)),E.value=j(new Date(Date.now()+3*24*60*60*1e3));let o=[],_="";const d=new Set,q=p.querySelector("#quiz-makeup-list"),l=p.querySelector("#quiz-makeup-select-all"),i=p.querySelector("#quiz-makeup-submit"),y=()=>{const b=d.size;p.querySelector("#quiz-makeup-selected-count").textContent=b?`เลือกแล้ว ${b} คน`:"ยังไม่ได้เลือกนักเรียน",i.disabled=b===0,l.disabled=o.length===0;const s=o.length>0&&b===o.length;l.setAttribute("aria-pressed",String(s)),l.textContent=s?"ยกเลิกทั้งหมด":"เลือกทั้งหมด"},e=()=>{if(_){q.innerHTML=`<div class="qm-list-state qm-list-error">${u(_)}</div>`,q.setAttribute("aria-busy","false"),y();return}const b=p.querySelector("#quiz-makeup-search").value.trim().toLocaleLowerCase(),s=o.map(n=>{const m=n.full_name??"ไม่ระบุชื่อ",w=n.student_code??"",h=`${m} ${w}`.toLocaleLowerCase();if(b&&!h.includes(b))return"";const Q=n.image_url??n.photo_url,k=Q?`<span class="qm-avatar"><img src="${u(Q)}" alt="" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'" /><svg class="qm-avatar-fallback" style="display:none" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20c.6-3.4 3.5-5.5 7.5-5.5s6.9 2.1 7.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></span>`:'<span class="qm-avatar"><svg class="qm-avatar-fallback" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20c.6-3.4 3.5-5.5 7.5-5.5s6.9 2.1 7.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></span>',T=d.has(Number(n.id));return`<button type="button" class="qm-student-row" data-student-id="${Number(n.id)}" aria-pressed="${T}" aria-label="${u(m)}, เลขประจำตัว ${u(w)}${T?", เลือกแล้ว":", ยังไม่เลือก"}">
        ${k}<span class="qm-student-copy"><span class="qm-student-name">${u(m)}</span>
          <span class="qm-student-code">${u(w)}</span></span>
        <span class="qm-student-state"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4.5 10.2 3.4 3.4 7.6-7.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${T?"เลือกแล้ว":"เลือก"}</span></span></button>`}).filter(Boolean);q.innerHTML=s.length?s.join(""):`<div class="qm-list-state">${o.length?"ไม่พบรายชื่อนักเรียนที่ตรงกับคำค้น":"ไม่มีนักเรียนที่ยังไม่เคยเริ่มทำแบบทดสอบนี้"}</div>`,q.setAttribute("aria-busy","false"),p.querySelectorAll(".qm-student-row").forEach(n=>n.addEventListener("click",()=>{var w;const m=Number(n.dataset.studentId);n.getAttribute("aria-pressed")==="true"?d.delete(m):d.add(m),e(),(w=p.querySelector(`[data-student-id="${m}"]`))==null||w.focus(),y()})),y()},C=()=>{p.querySelector("#quiz-makeup-eligible-count").textContent=o.length?`${o.length} คนที่ยังไม่เริ่มสอบ`:"ไม่มีผู้มีสิทธิ์สอบในขณะนี้"};try{const[b,s]=await Promise.all([be(x.class_id),ge(x.id)]);o=b.filter(n=>!s.has(Number(n.id))),_="",C(),e()}catch(b){_=`โหลดรายชื่อนักเรียนไม่สำเร็จ: ${U(b)}`,p.querySelector("#quiz-makeup-eligible-count").textContent="ตรวจสอบรายชื่อไม่สำเร็จ",e()}p.querySelector("#quiz-makeup-edit-settings").addEventListener("click",()=>{p.style.zIndex="80",Y(L,v,t,S,x,Number(x.class_id),async b=>{var m;Object.assign(x,b);const s=t.find(w=>Number(w.id)===Number(x.class_id)),n=s?`${((m=s.master_subjects)==null?void 0:m.subject_name)??""} (${s.class_name??"—"})`:"ห้องเรียน";p.querySelector(".quiz-makeup-subtitle").innerHTML=`${u(x.title)}<span>${u(n)}</span>`,p.querySelector("#quiz-makeup-edit-status").textContent="บันทึกการตั้งค่าแล้ว";try{const[w,h]=await Promise.all([be(Number(x.class_id)),ge(x.id)]);o=w.filter(k=>!h.has(Number(k.id))),_="";const Q=new Set(o.map(k=>Number(k.id)));for(const k of d)Q.has(k)||d.delete(k);C(),e()}catch(w){o=[],d.clear(),_=`บันทึกการตั้งค่าแล้ว แต่โหลดรายชื่อนักเรียนใหม่ไม่สำเร็จ: ${U(w)}`,p.querySelector("#quiz-makeup-eligible-count").textContent="โหลดรายชื่อใหม่ไม่สำเร็จ",e()}},()=>{p.style.zIndex="120"})}),p.querySelector("#quiz-makeup-search").addEventListener("input",e),l.addEventListener("click",()=>{o.length>0&&d.size===o.length?d.clear():o.forEach(s=>d.add(Number(s.id))),e(),l.focus()}),i.addEventListener("click",async()=>{const b=[...d],s=new Date(E.value);if(!b.length){H("กรุณาเลือกนักเรียนอย่างน้อย 1 คน","error");return}if(!E.value||Number.isNaN(s.getTime())||s<=new Date){H("กรุณากำหนดเวลาปิดสอบชดเชยในอนาคต","error"),E.setAttribute("aria-invalid","true"),E.focus();return}i.disabled=!0,i.classList.add("is-loading"),i.querySelector(".qm-submit-label").textContent="กำลังเปิดสอบชดเชย";try{const n=await Ne(x.id,b,s.toISOString());c(),H(`เปิดสอบชดเชยให้นักเรียน ${n} คนแล้ว`,"success"),G(L,v)}catch(n){H("เปิดสอบชดเชยไม่สำเร็จ: "+U(n),"error"),i.disabled=!1,i.classList.remove("is-loading"),i.querySelector(".qm-submit-label").textContent="เปิดสอบชดเชย"}}),E.addEventListener("input",()=>E.removeAttribute("aria-invalid"))}async function Y(L,v,x,z,t,S=null,A=null,p=null,c=null){var de,ce,ue,pe;let E={};try{E=JSON.parse(localStorage.getItem(`quiz-prompt-settings:${v.id}`)??"{}")}catch{}const j=document.activeElement,o=document.createElement("div");o.id="quiz-config-wizard",o.className="qzw-shell",o.setAttribute("role","dialog"),o.setAttribute("aria-modal","true"),o.setAttribute("aria-labelledby","qz-wizard-title");const _=[{title:"ห้องและชื่อ",short:"ห้อง/ชื่อ"},{title:"จำนวนข้อและเวลา",short:"ข้อสอบ"},{title:"เงื่อนไขการสอบ",short:"การสอบ"},{title:"ผูกคะแนนและบันทึก",short:"คะแนน"},{title:"ตรวจทานและยืนยัน",short:"ตรวจทาน"}];let d=0,q="idle",l="",i=!1,y=Promise.resolve([]);o.innerHTML=`
    <header class="qzw-topbar">
      <div class="qzw-title-wrap">
        <h2 id="qz-wizard-title" class="qzw-title">${t?"แก้ไขแบบทดสอบ":"สร้างแบบทดสอบ"}</h2>
        <p class="qzw-bank-name">${c?`แหล่งข้อสอบ ${c.bankIds.length} คลัง · ปักไว้ ${c.questionIds.length} ข้อ`:`คลังข้อสอบ: ${u(v.name)}`}</p>
      </div>
      <div class="qzw-topbar-end">
        <span class="qzw-bank-count">มีคำถามในคลัง ${z} ข้อ</span>
        <button type="button" id="qz-cancel" class="qzw-button qzw-button--text" aria-label="ปิดหน้าตั้งค่า">ปิด</button>
      </div>
    </header>

    <main id="qz-wizard-scroll" class="qzw-main-area">
      <div class="qzw-workspace">
        <aside class="qzw-rail" aria-label="ขั้นตอนการตั้งค่า">
          <h3 class="qzw-rail-title">การตั้งค่าแบบทดสอบ</h3>
          <ol class="qzw-step-list">
            ${_.map((a,r)=>`<li class="qzw-step-item" data-step-item="${r}"><span class="qzw-step-number" data-step-dot="${r}">${r+1}</span><span class="qzw-step-label" data-step-label="${r}">${a.short}</span></li>`).join("")}
          </ol>
          <p class="qzw-rail-note"><strong>${c?"ข้อที่ใช้ได้":"คลังข้อสอบ"}</strong>${z} คำถาม${(de=c==null?void 0:c.questionIds)!=null&&de.length?` · ปัก ${c.questionIds.length}`:""}</p>
        </aside>

        <div class="qzw-content">
          <p id="qz-step-count" class="qzw-step-count">ขั้นตอนที่ 1 จาก ${_.length}: ${_[0].title}</p>
          <div class="qzw-progress-track" role="progressbar" aria-label="ความคืบหน้าการตั้งค่า" aria-valuemin="1" aria-valuemax="${_.length}" aria-valuenow="1"><div id="qz-progress" class="qzw-progress-fill"></div></div>
          <div id="qz-error-summary" class="qzw-error-summary hidden" role="alert" tabindex="-1"></div>

          <section data-step-panel="0" class="qzw-panel">
            <h3>กำหนดห้องเรียนและชื่อแบบทดสอบ</h3>
            <p class="qzw-panel-intro">แบบทดสอบหนึ่งรายการจะผูกกับห้องเรียนที่เลือก ครูสร้างรายการแยกสำหรับห้องอื่นได้</p>
            <div class="qzw-fields">
              <div class="qzw-field-group">
                <label for="qz-title" class="qzw-label">ชื่อแบบทดสอบ <span class="qzw-required">จำเป็น</span></label>
                <input id="qz-title" class="qzw-field" value="${u((t==null?void 0:t.title)??"")}" placeholder="เช่น สอบย่อยบทที่ 1" autocomplete="off" aria-required="true" />
                <p class="qzw-help">ชื่อนี้จะแสดงให้นักเรียนเห็นก่อนเริ่มสอบ</p>
              </div>
              <div class="qzw-field-group">
                <label for="qz-class" class="qzw-label">ห้องเรียนที่จะให้สอบ <span class="qzw-required">จำเป็น</span></label>
                <select id="qz-class" class="qzw-field qzw-select" aria-required="true" ${c!=null&&c.classFirst?'disabled aria-disabled="true"':""}>
                  <option value="">เลือกห้องเรียน</option>
                  ${x.map(a=>{var r;return`<option value="${a.id}" ${(t?t.class_id===a.id:a.id===S)?"selected":""}>${u(((r=a.master_subjects)==null?void 0:r.subject_name)??"")} (${u(a.class_name??"—")})</option>`}).join("")}
                </select>
                <p class="qzw-help">${c!=null&&c.classFirst?"เลือกห้องเรียนไว้ก่อนเลือกคลังแล้ว หากต้องการเปลี่ยนห้อง ให้ย้อนกลับไปเริ่มเลือกห้องใหม่":"ช่องคะแนนในขั้นต่อไปจะมาจากห้องเรียนนี้"}</p>
              </div>
            </div>
          </section>

          <section data-step-panel="1" class="qzw-panel hidden">
            <h3>กำหนดจำนวนข้อและเวลาสอบ</h3>
            <p class="qzw-panel-intro">${c?`ระบบจะนำข้อที่ปักไว้ ${c.questionIds.length} ข้อเข้าชุดก่อน แล้วสุ่มเติมจาก ${c.bankIds.length} คลังโดยไม่ซ้ำ`:"ระบบจะสุ่มคำถามจากคลังนี้ตามจำนวนที่กำหนด"}</p>
            <div class="qzw-fields">
              <div class="qzw-field-row">
                <div class="qzw-field-group"><label for="qz-num" class="qzw-label">จำนวนข้อสอบต่อครั้ง <span class="qzw-required">จำเป็น</span></label><input id="qz-num" type="number" min="${Math.max(1,((ce=c==null?void 0:c.questionIds)==null?void 0:ce.length)??1)}" max="${Math.max(1,z)}" class="qzw-field" value="${(t==null?void 0:t.num_questions)??Math.max(((ue=c==null?void 0:c.questionIds)==null?void 0:ue.length)??0,Math.min(10,z||10))}" aria-required="true" /><p class="qzw-help">มีข้อให้ใช้ ${z} ข้อ${(pe=c==null?void 0:c.questionIds)!=null&&pe.length?` · ปักเจาะจง ${c.questionIds.length} ข้อ`:""}</p></div>
                <div class="qzw-field-group"><label for="qz-time" class="qzw-label">เวลาสอบ (นาที) <span class="qzw-required">จำเป็น</span></label><input id="qz-time" type="number" min="1" class="qzw-field" value="${(t==null?void 0:t.time_limit_minutes)??30}" aria-required="true" /></div>
              </div>
              <fieldset class="qzw-choice-list">
                <legend class="qzw-option-title">ลำดับข้อสอบ</legend>
                <label class="qzw-choice"><input type="checkbox" id="qz-shuffle-q" ${t?t.shuffle_questions?"checked":"":"checked"} /><span><span class="qzw-choice-title">สลับลำดับคำถาม</span><span class="qzw-choice-help">นักเรียนแต่ละคนอาจเห็นข้อสอบคนละลำดับ</span></span></label>
                <label class="qzw-choice"><input type="checkbox" id="qz-shuffle-c" ${t?t.shuffle_choices?"checked":"":"checked"} /><span><span class="qzw-choice-title">สลับลำดับตัวเลือก</span><span class="qzw-choice-help">ตัวเลือกในแต่ละข้อจะสลับตำแหน่ง</span></span></label>
              </fieldset>
            </div>
          </section>

          <section data-step-panel="2" class="qzw-panel hidden">
            <h3>ตั้งเงื่อนไขและสิ่งที่นักเรียนเห็น</h3>
            <p class="qzw-panel-intro">กำหนดจำนวนครั้ง ช่วงเวลา และการแสดงผลหลังส่งข้อสอบ</p>
            <div class="qzw-fields">
              <div class="qzw-field-row">
                <div class="qzw-field-group"><label for="qz-attempts" class="qzw-label">จำนวนครั้งที่ทำได้</label><input id="qz-attempts" type="number" min="1" class="qzw-field" value="${(t==null?void 0:t.max_attempts)??1}" /></div>
                <div class="qzw-field-group"><label for="qz-scoring" class="qzw-label">ถ้าทำหลายครั้ง ให้นับคะแนนแบบ</label><select id="qz-scoring" class="qzw-field qzw-select">${Object.entries(ne).map(([a,r])=>`<option value="${a}" ${((t==null?void 0:t.attempt_scoring_mode)??"last")===a?"selected":""}>${r}</option>`).join("")}</select></div>
              </div>
              <div class="qzw-field-row">
                <div class="qzw-field-group"><label for="qz-open" class="qzw-label">เปิดสอบตั้งแต่ (ไม่บังคับ)</label><input id="qz-open" type="datetime-local" class="qzw-field" value="${t!=null&&t.open_at?t.open_at.slice(0,16):""}" /></div>
                <div class="qzw-field-group"><label for="qz-close" class="qzw-label">ปิดสอบเมื่อ (ไม่บังคับ)</label><input id="qz-close" type="datetime-local" class="qzw-field" value="${t!=null&&t.close_at?t.close_at.slice(0,16):""}" /></div>
              </div>
              <div class="qzw-field-group"><label for="qz-review" class="qzw-label">นักเรียนดูผลได้แค่ไหนหลังส่งข้อสอบ</label><select id="qz-review" class="qzw-field qzw-select">${Object.entries(ve).map(([a,r])=>`<option value="${a}" ${((t==null?void 0:t.review_policy)??"total_only")===a?"selected":""}>${r}</option>`).join("")}</select></div>
              <fieldset class="qzw-choice-list">
                <legend class="qzw-option-title">การตอบและผลตอบกลับ</legend>
                <label class="qzw-choice"><input type="checkbox" id="qz-lock-answer" ${t!=null&&t.lock_on_answer?"checked":""} /><span><span class="qzw-choice-title">ล็อกคำตอบทันทีที่เลือก</span><span class="qzw-choice-help">นักเรียนย้อนกลับไปแก้ข้อที่ตอบแล้วไม่ได้</span></span></label>
                <label class="qzw-choice"><input type="checkbox" id="qz-instant-bonus" ${t!=null&&t.instant_feedback_bonus?"checked":""} /><span><span class="qzw-choice-title">เปิดเอฟเฟกต์ถูก/ผิดทันที + ระบบคอมโบ/โบนัส</span><span class="qzw-choice-help">ตอบถูกติดกัน 3 ข้อ ปลดล็อกโบนัส (50/50, แก้ข้อที่เคยผิด, ต่อเวลา). ครบ 6 ข้อ ได้โบนัสเปิดเฉลยเพิ่ม. เปิดตัวเลือกนี้จะล็อกคำตอบทันทีให้อัตโนมัติด้วย.</span></span></label>
              </fieldset>
              <fieldset class="qzw-choice-list">
                <legend class="qzw-option-title">คำเตือนก่อนสอบ</legend>
                <label class="qzw-choice"><input type="checkbox" id="qz-deterrent" ${t!=null&&t.deterrent_notice_enabled?"checked":""} /><span><span class="qzw-choice-title">แสดงป้ายเตือน + ข้อความนาซีฮัตก่อนเริ่มสอบ</span><span class="qzw-choice-help">แสดงข้อความห้ามมองจอที่สอง/หนังสือ พร้อมขอบแดงระหว่างทำข้อสอบ (ข้อความจริงทุกคำ อิงจากระบบตรวจจับการออกนอกหน้าสอบที่มีอยู่แล้ว ไม่ได้อ้างว่ามีกล้อง/ตรวจจับสายตา)</span></span></label>
              </fieldset>
            </div>
          </section>

          <section data-step-panel="3" class="qzw-panel hidden">
            <h3>ผูกคะแนนและเลือกวิธีบันทึก</h3>
            <p class="qzw-panel-intro">เลือกช่องคะแนนของห้องนี้ หรือยืนยันว่าจะเก็บผลไว้ในแบบทดสอบโดยไม่ผูกกับสมุดคะแนน</p>
            <div class="qzw-field-group qzw-score-choice">
              <label for="qz-score-col" class="qzw-label">ช่องคะแนนปลายทาง <span class="qzw-required">จำเป็นต้องเลือก</span></label>
              <select id="qz-score-col" class="qzw-field qzw-select" aria-required="true"><option value="__choose__">เลือกช่องคะแนนหรือไม่ผูกคะแนน</option><option value="">ไม่ผูกคะแนนกับสมุดคะแนน</option></select>
              <p id="qz-score-col-status" class="qzw-help" aria-live="polite">เลือกห้องเรียนในขั้นตอนแรก แล้วตรวจสอบช่องคะแนนของห้องนี้</p>
            </div>
            <div id="qz-score-details" class="qzw-score-details hidden">
              <div class="qzw-field-row">
                <div class="qzw-field-group"><label for="qz-score-max" class="qzw-label">คะแนนเต็มของแบบทดสอบ <span class="qzw-required">จำเป็น</span></label><input id="qz-score-max" type="number" min="0.01" step="0.5" class="qzw-field" value="${(t==null?void 0:t.score_max)??100}" aria-required="true" /><p class="qzw-help">คะแนนจากข้อสอบจะถูกปรับให้อยู่ในคะแนนเต็มนี้ก่อนบันทึก</p></div>
                <div class="qzw-field-group"><label for="qz-write-mode" class="qzw-label">ถ้าช่องนี้มีคะแนนอยู่แล้ว <span class="qzw-required">จำเป็น</span></label><select id="qz-write-mode" class="qzw-field qzw-select" aria-required="true">${Object.entries(K).map(([a,r])=>`<option value="${a}" ${((t==null?void 0:t.score_write_mode)??"highest")===a?"selected":""}>${r.label}</option>`).join("")}</select></div>
              </div>
              <p id="qz-write-mode-hint" class="qzw-help" aria-live="polite"></p>
              <div class="qzw-callout qzw-callout--warning qzw-score-note"><b>ตอนปิดสอบ:</b> ครูเลือกได้ว่าจะส่งคะแนนเข้าช่องนี้ทันที หรือปิดสอบโดยไม่เปลี่ยนสมุดคะแนนก่อน หากยังไม่ส่ง สามารถใช้ปุ่ม “ส่งคะแนนย้อนหลัง” ภายหลังได้</div>
            </div>
            <div id="qz-unbound-note" class="qzw-callout hidden"><b>เลือกไม่ผูกคะแนนแล้ว</b><br />คะแนนจะอยู่ในผลการทำแบบทดสอบ ครูสามารถตรวจดูผลและส่งคะแนนย้อนหลังได้เมื่อแก้ไขแบบทดสอบให้ผูกกับช่องคะแนน</div>
          </section>

          <section data-step-panel="4" class="qzw-panel hidden">
            <h3>ตรวจทานการตั้งค่าก่อนบันทึก</h3>
            <p class="qzw-panel-intro">ตรวจสอบทุกหัวข้อ โดยเฉพาะห้องเรียน ช่องคะแนน และวิธีเขียนคะแนนเก่า</p>
            <dl id="qz-review-summary" class="qzw-review-summary"></dl>
            <label class="qzw-review-confirm"><input type="checkbox" id="qz-review-confirm" /><span><b>ตรวจทานแล้ว</b><small>ยืนยันว่าห้องเรียน การตั้งค่าการสอบ และแนวทางบันทึกคะแนนถูกต้อง</small></span></label>
          </section>
        </div>
      </div>
    </main>

    <footer class="qzw-footer">
      <p id="qz-footer-hint" class="qzw-footer-hint">ตรวจค่าที่จำเป็นในแต่ละขั้นก่อนดำเนินการต่อ</p>
      <div class="qzw-footer-actions">
        <button type="button" id="qz-prev" class="qzw-button" disabled>ย้อนกลับ</button>
        <button type="button" id="qz-next" class="qzw-button qzw-button--primary">ถัดไป</button>
        <button type="button" id="qz-save" class="qzw-button qzw-button--primary hidden">บันทึกแบบทดสอบ</button>
      </div>
    </footer>
  `,document.body.appendChild(o);const e=a=>o.querySelector(a),C=e("#qz-class"),g=e("#qz-score-col"),b=e("#qz-score-col-status"),s=e("#qz-score-details"),n=e("#qz-unbound-note"),m=e("#qz-error-summary"),w=[...o.querySelectorAll("[data-step-panel]")],h=(a,r)=>({id:a,message:r}),Q=()=>{var r;const a=x.find(f=>String(f.id)===String(C.value));return a?`${((r=a.master_subjects)==null?void 0:r.subject_name)??""} (${a.class_name??"—"})`:"ยังไม่ได้เลือกห้อง"},k=async(a=!1)=>{const r=C.value;return r?(!a&&l===r&&q==="loaded"||(l=r,q="loading",i=!1,g.disabled=!0,b.textContent="กำลังโหลดช่องคะแนนของห้องที่เลือก…",y=ae(r).then(f=>{if(C.value!==r||!document.body.contains(o))return[];q="loaded",g.disabled=!1;const I=(t==null?void 0:t.class_id)===r&&f.some(B=>String(B.id)===String(t.score_column_id))?String(t.score_column_id):t&&!t.score_column_id?"":"__choose__";return g.innerHTML='<option value="__choose__">เลือกช่องคะแนนหรือไม่ผูกคะแนน</option><option value="">ไม่ผูกคะแนนกับสมุดคะแนน</option>'+f.map(B=>`<option value="${u(B.id)}">${u(B.assignment_name)}</option>`).join(""),g.value=I,b.textContent=f.length?`พบ ${f.length} ช่องคะแนนในห้อง ${Q()}. เลือกช่องที่ต้องการ หรือเลือกไม่ผูกคะแนน`:`ห้อง ${Q()} ยังไม่มีช่องคะแนนที่เลือกได้. หากต้องการบันทึกคะแนน ให้เพิ่มช่องที่หน้าบันทึกคะแนนก่อน หรือเลือกไม่ผูกคะแนน`,T(),f}).catch(()=>C.value!==r||!document.body.contains(o)?[]:(q="error",i=!0,g.disabled=!1,g.innerHTML='<option value="__choose__">เลือกช่องคะแนนหรือไม่ผูกคะแนน</option><option value="">ไม่ผูกคะแนนกับสมุดคะแนน</option>',g.value="__choose__",b.textContent="โหลดช่องคะแนนไม่สำเร็จ. กลับมาที่ขั้นนี้เพื่อลองใหม่ หรือเลือกไม่ผูกคะแนนโดยตั้งใจ",T(),[]))),y):(q="idle",l="",i=!1,g.innerHTML='<option value="__choose__">— เลือกช่องคะแนน หรือเลือกไม่ผูก —</option><option value="">ไม่ผูกคะแนนกับสมุดคะแนน</option>',b.textContent="เลือกห้องเรียนในขั้นตอนแรก แล้วตรวจสอบช่องคะแนนของห้องนี้",[])},T=()=>{const a=!!(g.value&&g.value!=="__choose__");s.classList.toggle("hidden",!a),n.classList.toggle("hidden",g.value!==""),e("#qz-score-max").required=a,e("#qz-write-mode").required=a},M=()=>{const a=K[e("#qz-write-mode").value],r=e("#qz-write-mode").value==="add"?"การส่งคะแนนย้อนหลังซ้ำจะเพิ่มเฉพาะส่วนต่าง ไม่บวกคะแนนเดิมซ้ำ":"";e("#qz-write-mode-hint").innerHTML=`<b>${u((a==null?void 0:a.label)??"")}</b><span class="qzw-choice-help">${u((a==null?void 0:a.hint)??"")}${r?`<br>${u(r)}`:""}</span>`},N=()=>{var O,R,me;const a=!!(g.value&&g.value!=="__choose__"),r=((me=(R=(O=g.selectedOptions)==null?void 0:O[0])==null?void 0:R.textContent)==null?void 0:me.trim())??"",f=K[e("#qz-write-mode").value],$=e("#qz-write-mode").value==="add"?"ส่งคะแนนย้อนหลังซ้ำจะเพิ่มเฉพาะส่วนต่าง ไม่บวกซ้ำ":(f==null?void 0:f.hint)??"",I=e("#qz-open").value,B=e("#qz-close").value,W=I||B?`${I||"ไม่กำหนดเวลาเปิด"} ถึง ${B||"ไม่กำหนดเวลาปิด"}`:"ไม่มีช่วงเวลาบังคับ",D=[["ห้องเรียนและชื่อ",`${Q()}, ${e("#qz-title").value.trim()||"ยังไม่ได้ตั้งชื่อ"}`],["จำนวนข้อและเวลา",`${e("#qz-num").value||"—"} ข้อ, ${e("#qz-time").value||"—"} นาที, ${e("#qz-shuffle-q").checked?"สลับข้อ":"ไม่สลับข้อ"}, ${e("#qz-shuffle-c").checked?"สลับตัวเลือก":"ไม่สลับตัวเลือก"}`],["การทำและการแสดงผล",`${e("#qz-attempts").value||"—"} ครั้ง, นับ${ne[e("#qz-scoring").value]??"—"}, ${ve[e("#qz-review").value]??"—"}`],["ช่วงเวลา",W],["การล็อก/เอฟเฟกต์/คำเตือน",`${e("#qz-lock-answer").checked||e("#qz-instant-bonus").checked?"ล็อกคำตอบ":"ย้อนแก้ได้"}, ${e("#qz-instant-bonus").checked?"เปิดคอมโบ/โบนัส":"ปิดคอมโบ/โบนัส"}, ${e("#qz-deterrent").checked?"เปิดป้ายเตือน":"ไม่แสดงป้ายเตือน"}`],["ช่องคะแนน",a?`${r}, คะแนนเต็ม ${e("#qz-score-max").value||"—"}`:g.value===""?"ตั้งใจไม่ผูกคะแนนกับสมุดคะแนน":"ยังไม่ได้เลือก. กลับไปเลือกช่องคะแนนหรือไม่ผูกคะแนน"],["วิธีบันทึก",a?`${(f==null?void 0:f.label)??"—"}. ${$}. ตอนปิดสอบครูเลือกได้ว่าจะส่งคะแนนทันทีหรือปิดโดยไม่เปลี่ยนสมุดคะแนน`:"ไม่มีการส่งคะแนนเข้าคอลัมน์คะแนนของห้อง"]];e("#qz-review-summary").innerHTML=D.map(([qe,we])=>`<div class="qzw-review-row"><dt>${u(qe)}</dt><dd>${u(we)}</dd></div>`).join("")},P=a=>{var f;const r=[];if(a===0&&(e("#qz-title").value.trim()||r.push(h("qz-title","กรุณาระบุชื่อแบบทดสอบ")),C.value||r.push(h("qz-class","กรุณาเลือกห้องเรียนที่จะให้สอบ"))),a===1){const $=Number(e("#qz-num").value),I=Number(e("#qz-time").value);!Number.isInteger($)||$<1?r.push(h("qz-num","จำนวนข้อสอบต้องเป็นจำนวนเต็มตั้งแต่ 1 ข้อขึ้นไป")):$>z?r.push(h("qz-num",`คลังมี ${z} ข้อ จึงสุ่มเกินจำนวนนี้ไม่ได้`)):$<(((f=c==null?void 0:c.questionIds)==null?void 0:f.length)??0)&&r.push(h("qz-num",`จำนวนข้อสอบต้องไม่น้อยกว่าข้อที่ปักไว้ ${c.questionIds.length} ข้อ`)),(!Number.isInteger(I)||I<1)&&r.push(h("qz-time","เวลาสอบต้องเป็นจำนวนเต็มตั้งแต่ 1 นาทีขึ้นไป"))}if(a===2){const $=Number(e("#qz-attempts").value);(!Number.isInteger($)||$<1)&&r.push(h("qz-attempts","จำนวนครั้งที่ทำได้ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป"));const I=e("#qz-open").value?new Date(e("#qz-open").value):null,B=e("#qz-close").value?new Date(e("#qz-close").value):null;I&&Number.isNaN(I.getTime())&&r.push(h("qz-open","วันเวลาเปิดสอบไม่ถูกต้อง")),B&&Number.isNaN(B.getTime())&&r.push(h("qz-close","วันเวลาปิดสอบไม่ถูกต้อง")),I&&B&&I>=B&&r.push(h("qz-close","เวลาปิดสอบต้องอยู่หลังเวลาเปิดสอบ"))}if(a===3&&(g.value==="__choose__"&&r.push(h("qz-score-col","กรุณาเลือกช่องคะแนน หรือเลือกไม่ผูกคะแนนอย่างชัดเจน")),q==="loading"&&r.push(h("qz-score-col","รอโหลดช่องคะแนนให้เสร็จก่อน")),i&&g.value!==""&&r.push(h("qz-score-col","โหลดรายการช่องคะแนนไม่สำเร็จ กรุณาลองโหลดใหม่หรือเลือกไม่ผูกคะแนน")),g.value&&g.value!=="__choose__")){const $=Number(e("#qz-score-max").value);(!Number.isFinite($)||$<=0)&&r.push(h("qz-score-max","คะแนนเต็มต้องมากกว่า 0")),Object.hasOwn(K,e("#qz-write-mode").value)||r.push(h("qz-write-mode","กรุณาเลือกวิธีจัดการคะแนนเดิม"))}return r},J=a=>{m.innerHTML=`<b>ตรวจข้อมูลที่จำเป็นก่อนดำเนินการต่อ</b><ul class="qzw-error-list">${a.map(r=>`<li><a href="#${r.id}" data-error-field="${r.id}">${u(r.message)}</a></li>`).join("")}</ul>`,m.classList.remove("hidden"),a.forEach(({id:r})=>{const f=e(`#${r}`);f==null||f.setAttribute("aria-invalid","true"),f==null||f.setAttribute("aria-describedby","qz-error-summary")}),m.focus(),m.querySelectorAll("[data-error-field]").forEach(r=>r.addEventListener("click",f=>{f.preventDefault();const $=e(`#${r.dataset.errorField}`);$==null||$.focus(),$==null||$.scrollIntoView({behavior:"smooth",block:"center"})}))},F=async(a,{validate:r=!1}={})=>{if(r){const $=P(d);if($.length)return J($),!1}d=a,m.classList.add("hidden"),w.forEach(($,I)=>$.classList.toggle("hidden",I!==d)),o.querySelectorAll("[data-step-item]").forEach(($,I)=>{$.classList.toggle("is-current",I===d),$.classList.toggle("is-complete",I<d);const B=$.querySelector("[data-step-dot]");B.textContent=I<d?"✓":String(I+1)}),e("#qz-progress").style.transform=`scaleX(${(d+1)/_.length})`,e("#qz-progress").parentElement.setAttribute("aria-valuenow",String(d+1)),e("#qz-step-count").textContent=`ขั้นตอนที่ ${d+1} จาก ${_.length}: ${_[d].title}`,e("#qz-prev").disabled=d===0,e("#qz-next").classList.toggle("hidden",d===_.length-1),e("#qz-save").classList.toggle("hidden",d!==_.length-1),d===3&&await k(),d===4&&N(),e("#qz-wizard-scroll").scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});const f=w[d].querySelector("h3");return f==null||f.setAttribute("tabindex","-1"),f==null||f.focus({preventScroll:!0}),!0},Z=[...document.body.children].filter(a=>a!==o),ee=new Map(Z.map(a=>[a,a.inert]));Z.forEach(a=>{a.inert=!0}),document.documentElement.classList.add("qzw-open"),document.body.classList.add("qzw-open");const te=()=>{var a;o.remove(),document.removeEventListener("keydown",oe),ee.forEach((r,f)=>{f.inert=r}),document.documentElement.classList.remove("qzw-open"),document.body.classList.remove("qzw-open"),(a=j==null?void 0:j.focus)==null||a.call(j,{preventScroll:!0}),typeof p=="function"&&p()},oe=a=>{if(!document.body.contains(o))return;if(a.key==="Escape"){te();return}if(a.key!=="Tab")return;const r=[...o.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]')].filter(I=>I.getClientRects().length>0);if(!r.length)return;const f=r[0],$=r[r.length-1];a.shiftKey&&(document.activeElement===f||document.activeElement===o)?(a.preventDefault(),$.focus()):!a.shiftKey&&document.activeElement===$&&(a.preventDefault(),f.focus())};document.addEventListener("keydown",oe),e("#qz-cancel").addEventListener("click",te),e("#qz-prev").addEventListener("click",()=>{d>0&&F(d-1)}),e("#qz-next").addEventListener("click",()=>F(d+1,{validate:!0})),C.addEventListener("change",()=>{q="idle",l="",i=!1,g.value="__choose__",g.innerHTML='<option value="__choose__">เลือกช่องคะแนนหรือไม่ผูกคะแนน</option><option value="">ไม่ผูกคะแนนกับสมุดคะแนน</option>',b.textContent="เปลี่ยนห้องแล้ว โปรดตรวจสอบและเลือกช่องคะแนนของห้องใหม่นี้ในขั้นตอนผูกคะแนน",T()}),g.addEventListener("change",()=>{T(),N()}),e("#qz-write-mode").addEventListener("change",()=>{M(),N()}),e("#qz-instant-bonus").addEventListener("change",()=>{const a=e("#qz-lock-answer");e("#qz-instant-bonus").checked?(a.checked=!0,a.disabled=!0):a.disabled=!1}),T(),M(),e("#qz-review-confirm").addEventListener("change",a=>{e("#qz-save").disabled=!a.target.checked}),e("#qz-save").disabled=!0;const re=a=>{var r;(r=a==null?void 0:a.matches)!=null&&r.call(a,"input, select, textarea")&&(a.removeAttribute("aria-invalid"),a.getAttribute("aria-describedby")==="qz-error-summary"&&a.removeAttribute("aria-describedby"))};o.addEventListener("input",a=>re(a.target)),o.addEventListener("change",a=>re(a.target)),e("#qz-save").addEventListener("click",async a=>{const r=a.currentTarget;if(!e("#qz-review-confirm").checked)return;const f=[0,1,2,3].flatMap(D=>P(D));if(f.length){const D=f[0],O=D.id==="qz-title"||D.id==="qz-class"?0:["qz-num","qz-time"].includes(D.id)?1:["qz-attempts","qz-open","qz-close"].includes(D.id)?2:3;await F(O),J(f.filter(R=>O===0&&["qz-title","qz-class"].includes(R.id)||O===1&&["qz-num","qz-time"].includes(R.id)||O===2&&["qz-attempts","qz-open","qz-close"].includes(R.id)||O===3));return}const $=e("#qz-title").value.trim(),I=e("#qz-open").value,B=e("#qz-close").value,W={bank_id:v.id,class_id:C.value,title:$,num_questions:parseInt(e("#qz-num").value,10),choice_label_style:(t==null?void 0:t.choice_label_style)??E.choice_label_style??"numeric",choice_labels_custom:(t==null?void 0:t.choice_labels_custom)??E.choice_labels_custom??null,quiz_language:(t==null?void 0:t.quiz_language)??E.quiz_language??"th",quiz_language_custom:(t==null?void 0:t.quiz_language_custom)??E.quiz_language_custom??null,shuffle_questions:e("#qz-shuffle-q").checked,shuffle_choices:e("#qz-shuffle-c").checked,lock_on_answer:e("#qz-instant-bonus").checked||e("#qz-lock-answer").checked,instant_feedback_bonus:e("#qz-instant-bonus").checked,deterrent_notice_enabled:e("#qz-deterrent").checked,max_attempts:parseInt(e("#qz-attempts").value,10),attempt_scoring_mode:e("#qz-scoring").value,time_limit_minutes:parseInt(e("#qz-time").value,10),open_at:I?new Date(I).toISOString():null,close_at:B?new Date(B).toISOString():null,review_policy:e("#qz-review").value,score_column_id:g.value||null,score_max:g.value?Number(e("#qz-score-max").value):null,score_write_mode:g.value?e("#qz-write-mode").value:"highest"};r.disabled=!0,r.setAttribute("aria-busy","true"),r.innerHTML='กำลังบันทึก <span class="qzw-spinner" aria-hidden="true"></span>';try{let D=t;if(t?await Ae(t.id,W):D=await Te({...W,status:"announced"}),c&&(D!=null&&D.id))try{await Me(D.id,c.bankIds,c.questionIds)}catch(O){throw t||await xe(D.id).catch(()=>{}),O}H("บันทึกแล้ว","success"),te(),typeof A=="function"&&await A(W),c!=null&&c.classFirst?Oe(L):G(L,v)}catch(D){H("บันทึกไม่สำเร็จ: "+U(D),"error"),r.removeAttribute("aria-busy"),r.disabled=!e("#qz-review-confirm").checked,r.textContent="บันทึกแบบทดสอบ"}}),await F(0),e("#qz-title").focus({preventScroll:!0})}function Fe(L){const v=document.createElement("div");v.className="fixed inset-0 z-[95] bg-black/40 flex items-center justify-center p-4",v.innerHTML=`
    <div class="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl text-center">
      <div class="text-5xl mb-3">⭐</div>
      <h3 class="font-bold text-gray-800 text-lg mb-2">ใช้โควตาทดลองฟรีครบแล้ว</h3>
      <p class="text-sm text-gray-500 leading-relaxed mb-5">คุณเริ่มสอบจริงให้นักเรียนทำไปแล้ว ${L} ครั้ง (ครบโควตาทดลองฟรี) โดเนทระดับ 2 ขึ้นไปเพื่อเริ่มสอบได้ไม่จำกัด — สร้างคลัง/ตั้งค่า/ทดลองทำเองยังทำได้ตามปกติ</p>
      <div class="space-y-2">
        <button id="paywall-donate" class="w-full py-3 rounded-2xl text-white font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,#f59e0b,#d97706)">⭐ ดูรายละเอียดการสนับสนุน</button>
        <button id="paywall-cancel" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-600 font-semibold text-sm">ปิด</button>
      </div>
    </div>
  `,document.body.appendChild(v),v.querySelector("#paywall-cancel").addEventListener("click",()=>v.remove()),v.querySelector("#paywall-donate").addEventListener("click",()=>{var x;v.remove(),(x=document.getElementById("btn-donate-float"))==null||x.click()})}function Re(L,v){if(!L)return;const x=v.slice(0,L.num_questions);if(!x.length){H("คลังนี้ยังไม่มีคำถาม","warning");return}let z=0;const t={},S=document.createElement("div");S.className="fixed inset-0 z-[95] bg-white flex flex-col",document.body.appendChild(S);const A=()=>{var j,o,_;const c=x[z],E=t[c.id];S.innerHTML=`
      <div class="flex items-center gap-3 px-5 py-4 border-b border-gray-100 shadow-sm flex-shrink-0">
        <button id="qp-close" class="text-gray-400 hover:text-gray-700 text-2xl leading-none">←</button>
        <div class="flex-1 min-w-0">
          <h2 class="font-bold text-gray-800 text-sm truncate">🧪 ทดลองทำ: ${u(L.title)}</h2>
          <p class="text-xs text-amber-600">โหมดทดลอง — ไม่นับเป็นการสอบจริง ไม่มีผลต่อโควตาหรือคะแนนนักเรียน</p>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto p-5">
        <div class="max-w-2xl mx-auto">
          <p class="text-xs text-gray-400 mb-2">ข้อ ${z+1} จาก ${x.length}</p>
          <p class="font-semibold text-gray-800 mb-4">${u(c.question_text)}</p>
          <div class="space-y-2" id="qp-choices">
            ${c.choices.map((d,q)=>{const l=E===q,i=q===c.correct_choice_index;let y="border-gray-200 hover:bg-gray-50 cursor-pointer";return E!=null&&(i?y="border-emerald-400 bg-emerald-50":l?y="border-red-400 bg-red-50":y="border-gray-100 opacity-60"),`
              <label class="flex items-center gap-3 p-3 rounded-xl border ${y}">
                <input type="radio" name="qp-choice" class="qp-choice-input flex-shrink-0" data-i="${q}" ${l?"checked":""} ${E!=null?"disabled":""} />
                <span class="text-sm">${u(d)}</span>
              </label>`}).join("")}
          </div>
          ${E!=null&&c.explanation?`<p class="text-xs text-gray-500 mt-3 italic">💡 ${u(c.explanation)}</p>`:""}
          <div class="flex justify-between gap-2 mt-6">
            <button id="qp-prev" class="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm" ${z===0?"disabled":""}>← ก่อนหน้า</button>
            ${z===x.length-1?'<button id="qp-finish" class="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm">ดูผลทดลอง</button>':'<button id="qp-next" class="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm">ถัดไป →</button>'}
          </div>
        </div>
      </div>
    `,Be().then(()=>De(S)).catch(()=>{}),S.querySelector("#qp-close").addEventListener("click",()=>S.remove()),S.querySelectorAll(".qp-choice-input").forEach(d=>d.addEventListener("change",()=>{t[c.id]=parseInt(d.dataset.i,10),A()})),(j=S.querySelector("#qp-prev"))==null||j.addEventListener("click",()=>{z--,A()}),(o=S.querySelector("#qp-next"))==null||o.addEventListener("click",()=>{z++,A()}),(_=S.querySelector("#qp-finish"))==null||_.addEventListener("click",p)},p=()=>{const c=x.filter(j=>t[j.id]===j.correct_choice_index).length,E=x.length>0?c/x.length*100:0;S.innerHTML=`
      <div class="flex items-center gap-3 px-5 py-4 border-b border-gray-100 shadow-sm flex-shrink-0">
        <button id="qp-close" class="text-gray-400 hover:text-gray-700 text-2xl leading-none">←</button>
        <h2 class="font-bold text-gray-800 text-sm">ผลการทดลองทำ</h2>
      </div>
      <div class="flex-1 overflow-y-auto p-5">
        <div class="max-w-md mx-auto text-center space-y-4">
          <div class="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-8 text-white shadow-lg">
            <p class="text-sm text-indigo-100 mb-1">ถูก ${c}/${x.length} ข้อ</p>
            <p class="text-5xl font-extrabold">${E.toFixed(1)}%</p>
          </div>
          <p class="text-xs text-amber-600">นี่คือการทดลองทำเท่านั้น ไม่นับเป็นการสอบจริง ไม่มีผลต่อโควตาหรือคะแนนนักเรียนใดๆ</p>
          <button id="qp-done" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm">เสร็จสิ้น</button>
        </div>
      </div>
    `,S.querySelector("#qp-close").addEventListener("click",()=>S.remove()),S.querySelector("#qp-done").addEventListener("click",()=>S.remove())};A()}export{He as openClassFirstQuizCreator,G as renderBankQuizzes,Oe as renderClassQuizList};
