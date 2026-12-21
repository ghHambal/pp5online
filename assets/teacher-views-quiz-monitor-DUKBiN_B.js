import{bU as M}from"./api-BBfYwJPH.js";import{getQuizQuestionSources as H,getQuizQuestionPool as I,getQuizQuestions as N,getQuizAttemptsForMonitor as O,rpcGetTeacherQuizQuestions as U,rpcResolveQuizTeacherQuestion as R,rpcUnlockAttempt as F}from"./quiz-api-D0bxCbKl.js";import{s as q}from"./supabase-BV-W2lsh.js";import{a as p,g as f}from"./ui-D2xtpMx_.js";import{_htmlEsc as x}from"./teacher-views-utils-7AywJzCq.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";let g=null,v=null,L=0;const B=1e3;let _=new Set;const Q={in_progress:{label:"กำลังทำ",cls:"bg-emerald-100 text-emerald-700"},submitted:{label:"ส่งแล้ว",cls:"bg-blue-100 text-blue-700"},terminated_violation:{label:"🔒 ถูกล็อก",cls:"bg-red-100 text-red-700"}};function D(t){const n=x(((t==null?void 0:t.full_name)??"?").charAt(0)),a="relative w-9 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-md ring-1 ring-black/5",i='<div class="absolute inset-0 rounded-xl pointer-events-none" style="box-shadow: inset 0 1px 2px rgba(255,255,255,0.55), inset 0 -10px 14px rgba(0,0,0,0.18)"></div>';return t!=null&&t.image_url?`<div class="${a}"><img src="${x(t.image_url)}" class="w-full h-full object-cover" />${i}</div>`:`<div class="${a} bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-400">${n}${i}</div>`}async function te(t){var r;w(),_=new Set,(r=document.getElementById("quiz-monitor-modal"))==null||r.remove();const n=document.createElement("div");n.id="quiz-monitor-modal",n.className="fixed inset-0 z-[95] flex flex-col bg-gray-50",n.innerHTML=`
    <div class="flex items-center gap-3 px-5 py-4 bg-white border-b border-gray-100 shadow-sm flex-shrink-0">
      <button id="qm-close" class="text-gray-400 hover:text-gray-700 text-2xl leading-none">←</button>
      <div class="flex-1 min-w-0">
        <h2 class="font-bold text-gray-800 truncate">🔴 กำลังสอบสด: ${x(t.title)}</h2>
      </div>
      <span id="qm-conn" class="text-xs px-2 py-1 rounded-full border bg-gray-50 border-gray-200 text-gray-500 flex-shrink-0">กำลังเชื่อมต่อ...</span>
    </div>
    <div class="flex-1 overflow-y-auto p-4" id="qm-body"></div>
  `,document.body.appendChild(n),n.querySelector("#qm-close").addEventListener("click",()=>{w(),n.remove()});const a=await M(t.class_id).catch(()=>[]);let i=[];if(t.lock_on_answer||t.instant_feedback_bonus){const l=await H(t.id).catch(()=>({bankIds:[]})),c=l.bankIds.length?l.bankIds:[t.bank_id];i=await I(c,1e3).catch(()=>N(t.bank_id).catch(()=>[]))}const e=Object.fromEntries(i.map(l=>[l.id,l]));await b(t,a,e);const d=()=>{const l=Date.now();l-L<B||(L=l,b(t,a,e).catch(()=>{}))};g=q.channel(`quiz-monitor-${t.id}`).on("postgres_changes",{event:"*",schema:"public",table:"quiz_attempts",filter:`quiz_id=eq.${t.id}`},d).on("postgres_changes",{event:"INSERT",schema:"public",table:"quiz_attempt_violations"},d),g.subscribe(l=>{const c=document.getElementById("qm-conn");c&&(l==="SUBSCRIBED"?(c.textContent="🟢 เชื่อมต่อสด",c.className="text-xs px-2 py-1 rounded-full border bg-emerald-50 border-emerald-200 text-emerald-700 flex-shrink-0"):(l==="CLOSED"||l==="CHANNEL_ERROR")&&(c.textContent="🟡 ใช้ระบบสำรอง",c.className="text-xs px-2 py-1 rounded-full border bg-amber-50 border-amber-200 text-amber-700 flex-shrink-0"))}),v=setInterval(()=>b(t,a,e).catch(()=>{}),3e3)}function w(){g&&(q.removeChannel(g),g=null),v&&(clearInterval(v),v=null)}async function b(t,n,a={}){const i=document.getElementById("qm-body");if(!i){w();return}const[e,d]=await Promise.all([O(t.id).catch(()=>[]),U(t.id).then(s=>({rows:s,error:null})).catch(s=>({rows:[],error:s}))]),r=d.rows,l={};e.forEach(s=>{l[s.student_id]=s});const c=Object.values(l),m=c.length,h=c.filter(s=>s.status==="in_progress"&&(s.violation_count??0)>0).length,T=c.filter(s=>s.status==="terminated_violation").length,y=c.filter(s=>s.score_pct!=null).map(s=>s.score_pct),$=y.length?y.reduce((s,o)=>s+o,0)/y.length:null,A=G(e,a);i.innerHTML=`
    <div class="max-w-3xl mx-auto space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${m}/${n.length}</p>
          <p class="text-xs text-gray-400 mt-0.5">เข้าสอบแล้ว</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${c.filter(s=>s.status==="in_progress").length}</p>
          <p class="text-xs text-gray-400 mt-0.5">กำลังทำอยู่</p>
        </div>
        <div class="bg-amber-50 rounded-2xl border border-amber-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-amber-700">${h}</p>
          <p class="text-xs text-amber-700 mt-0.5">เตือนแล้ว (1/2)</p>
        </div>
        <div class="bg-red-50 rounded-2xl border border-red-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-red-700">${T}</p>
          <p class="text-xs text-red-700 mt-0.5">ถูกล็อก (2/2)</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${$!=null?$.toFixed(1)+"%":"—"}</p>
          <p class="text-xs text-gray-400 mt-0.5">คะแนนเฉลี่ยรอบล่าสุด</p>
        </div>
      </div>

      <p class="text-[11px] leading-relaxed text-gray-400">ระบบบันทึกการเปลี่ยนแท็บ การเสียโฟกัส และการออกจากเต็มหน้าจอเมื่อเบราว์เซอร์แจ้งเหตุการณ์ให้หน้าเว็บทราบ โดยเตือนครั้งแรกและล็อกเมื่อเกิดครั้งที่สอง การแบ่งหน้าจอหรือใช้อุปกรณ์อื่นไม่สามารถป้องกันหรือตรวจจับได้ครบถ้วนด้วยเว็บเบราว์เซอร์</p>

      ${A}

      ${P(r,d.error)}

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
        ${n.map(s=>{var j;const o=l[s.id],u=((j=o==null?void 0:o.question_order)==null?void 0:j.length)??t.num_questions,E=o?Object.keys(o.answers??{}).length:0,C=u>0?Math.round(E/u*100):0,S=(o==null?void 0:o.status)==="in_progress"&&(o.violation_count??0)>0?{label:`⚠️ เตือนแล้ว ${o.violation_count}/2`,cls:"bg-amber-100 text-amber-800"}:o?Q[o.status]??Q.in_progress:{label:"ยังไม่เข้าสอบ",cls:"bg-gray-100 text-gray-400"};return`
          <div class="flex items-center gap-3 p-3">
            ${D(s)}
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800 truncate">${x(s.full_name)}</p>
              <p class="text-xs text-gray-400">${x(s.student_code)}${o?` · ตอบแล้ว ${E}/${u} ข้อ (${C}%)`:""}${(o==null?void 0:o.score_pct)!=null?` · คะแนน ${o.score_pct.toFixed(1)}%`:""}</p>
            </div>
            <span class="px-2 py-0.5 rounded-lg text-xs font-bold flex-shrink-0 ${S.cls}">${S.label}</span>
            ${(o==null?void 0:o.status)==="terminated_violation"?`<button class="btn-unlock px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex-shrink-0" data-attempt="${o.id}">🔓 ปลดล็อก</button>`:""}
          </div>`}).join("")}
      </div>
    </div>
  `,i.querySelectorAll(".btn-unlock").forEach(s=>s.addEventListener("click",()=>V(s.dataset.attempt,t,n,a))),i.querySelectorAll(".btn-resolve-teacher-question").forEach(s=>s.addEventListener("click",async()=>{const o=s.dataset.id;s.disabled=!0;try{if(!await R(o)){p("รายการนี้ถูกทำเครื่องหมายแล้ว","warning");return}p("ทำเครื่องหมายว่าช่วยแล้ว","success"),await b(t,n,a)}catch(u){p("บันทึกสถานะไม่สำเร็จ: "+f(u),"error"),s.disabled=!1}}));const k=r.filter(s=>!s.resolved_at&&!_.has(s.id));r.forEach(s=>_.add(s.id)),k.length&&z(k,t,n,a)}function P(t,n=null){if(n)return`<section class="bg-red-50 rounded-2xl border border-red-200 p-4"><p class="text-sm font-bold text-red-800">โหลดคำขอช่วยเหลือไม่สำเร็จ</p><p class="mt-1 text-xs text-red-700">${x(f(n))}</p><p class="mt-1 text-[11px] text-red-600">ตรวจสอบว่าติดตั้ง migration ระบบถามครูแล้ว</p></section>`;const a=t.filter(e=>!e.resolved_at),i=t.filter(e=>e.resolved_at);return`
  <section class="bg-white rounded-2xl border border-violet-100 shadow-sm p-4">
    <div class="flex items-center justify-between gap-2 mb-3">
      <p class="text-sm font-bold text-violet-800">🙋 ขอความช่วยเหลือสด</p>
      <span class="text-[11px] rounded-full bg-violet-50 px-2 py-1 text-violet-700">รอช่วย ${a.length} · ช่วยแล้ว ${i.length}</span>
    </div>
    ${t.length?`<div class="space-y-3">${t.map(e=>`
      <article class="rounded-xl border border-gray-100 p-3">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="font-bold text-gray-800">${x(e.student_name)} · ข้อ ${e.question_number}</span>
          <span class="${e.resolved_at?"text-emerald-700":"text-amber-700"}">${e.resolved_at?"✓ ช่วยแล้ว":"● รอช่วย"}</span>
        </div>
        <p class="mt-2 text-xs text-gray-600">โจทย์: ${x(e.question_text)}</p>
        ${e.resolved_at?"":`<button class="btn-resolve-teacher-question mt-3 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white" data-id="${e.id}">✓ ช่วยแล้ว</button>`}
      </article>`).join("")}</div>`:'<p class="text-xs text-gray-400">ยังไม่มีนักเรียนขอความช่วยเหลือ</p>'}
  </section>`}function z(t,n,a,i){var d;(d=document.getElementById("quiz-help-request-popup"))==null||d.remove();const e=document.createElement("div");e.id="quiz-help-request-popup",e.className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4",e.innerHTML=`<section class="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl">
    <div class="mb-3 flex items-center justify-between gap-3"><div><p class="text-lg font-extrabold text-violet-800">🙋 มีนักเรียนขอให้ช่วย</p><p class="text-xs text-gray-500">รายการใหม่ ${t.length} คน</p></div><button class="help-popup-close rounded-xl border px-3 py-2 text-sm text-gray-500">ปิด</button></div>
    <div class="space-y-2">${t.map(r=>`<article class="rounded-2xl border border-violet-100 bg-violet-50/50 p-3"><p class="font-bold text-gray-800">${x(r.student_name)} · ข้อ ${r.question_number}</p><p class="mt-1 line-clamp-3 text-xs text-gray-600">${x(r.question_text)}</p><button class="help-popup-resolve mt-3 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white" data-id="${r.id}">✓ ช่วยแล้ว</button></article>`).join("")}</div>
  </section>`,document.body.appendChild(e),e.querySelector(".help-popup-close").addEventListener("click",()=>e.remove()),e.querySelectorAll(".help-popup-resolve").forEach(r=>r.addEventListener("click",async()=>{var l;r.disabled=!0;try{await R(r.dataset.id),p("ทำเครื่องหมายว่าช่วยแล้ว","success"),(l=r.closest("article"))==null||l.remove(),e.querySelector(".help-popup-resolve")||e.remove(),b(n,a,i).catch(()=>{})}catch(c){r.disabled=!1,p("บันทึกสถานะไม่สำเร็จ: "+f(c),"error")}}))}function G(t,n){if(!Object.keys(n).length)return"";const a={};t.forEach(e=>{Object.entries(e.answer_correctness??{}).forEach(([d,r])=>{a[d]||(a[d]={correct:0,wrong:0}),a[d][r?"correct":"wrong"]++})});const i=Object.keys(a).sort((e,d)=>{var r,l;return(((r=n[e])==null?void 0:r.sort_order)??0)-(((l=n[d])==null?void 0:l.sort_order)??0)});return i.length?`
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
    <p class="text-xs font-bold text-gray-500 mb-3">📊 สถิติสดรายข้อ</p>
    <div class="space-y-2">
      ${i.map(e=>{const{correct:d,wrong:r}=a[e],l=d+r,c=l>0?Math.round(d/l*100):0,m=n[e],h=c>=70?"bg-emerald-500":c>=40?"bg-amber-500":"bg-red-500";return`
        <div>
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="text-gray-600 truncate flex-1 mr-2">${x((m==null?void 0:m.question_text)??e)}</span>
            <span class="text-gray-400 flex-shrink-0">✓${d} ✗${r} (${c}%)</span>
          </div>
          <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div class="h-full ${h}" style="width:${c}%"></div>
          </div>
        </div>`}).join("")}
    </div>
  </div>`:""}function V(t,n,a,i){const e=document.createElement("div");e.className="fixed inset-0 z-[99] bg-black/40 flex items-center justify-center p-4",e.innerHTML=`
    <div class="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl text-center">
      <div class="text-4xl mb-3">🔓</div>
      <h3 class="font-bold text-gray-800 text-lg mb-2">ปลดล็อกนักเรียนคนนี้</h3>
      <p class="text-sm text-gray-500 mb-5">เลือกวิธีที่ต้องการให้นักเรียนทำต่อ</p>
      <div class="space-y-2">
        <button id="unlock-resume" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm">▶️ ทำต่อจากจุดเดิม</button>
        <button id="unlock-restart" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm">🔄 เริ่มใหม่ทั้งชุด</button>
        <button id="unlock-cancel" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-600 font-semibold text-sm">ยกเลิก</button>
      </div>
    </div>
  `,document.body.appendChild(e),e.querySelector("#unlock-cancel").addEventListener("click",()=>e.remove());const d=async r=>{e.remove();try{await F(t,r),p(r==="resume"?"ปลดล็อก — ทำต่อจากจุดเดิมแล้ว":"ปลดล็อก — เริ่มชุดใหม่แล้ว","success"),await b(n,a,i)}catch(l){p("ปลดล็อกไม่สำเร็จ: "+f(l),"error")}};e.querySelector("#unlock-resume").addEventListener("click",()=>d("resume")),e.querySelector("#unlock-restart").addEventListener("click",()=>d("restart"))}export{te as openQuizMonitor};
