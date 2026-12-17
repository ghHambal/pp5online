import{bU as A}from"./api-BBfYwJPH.js";import{getQuizQuestionSources as C,getQuizQuestionPool as I,getQuizQuestions as M,getQuizAttemptsForMonitor as R,rpcGetTeacherQuizQuestions as N,rpcAnswerQuizTeacherQuestion as O,rpcUnlockAttempt as H}from"./quiz-api-Cylz2PgU.js";import{s as j}from"./supabase-BV-W2lsh.js";import{a as b,g as L}from"./ui-Ck_7cEHY.js";import{_htmlEsc as x}from"./teacher-views-utils-D371uHs7.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";let f=null,y=null,S=0;const U=1e3,Q={in_progress:{label:"กำลังทำ",cls:"bg-emerald-100 text-emerald-700"},submitted:{label:"ส่งแล้ว",cls:"bg-blue-100 text-blue-700"},terminated_violation:{label:"🔒 ถูกล็อก",cls:"bg-red-100 text-red-700"}};function F(e){const t=x(((e==null?void 0:e.full_name)??"?").charAt(0)),o="relative w-9 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-md ring-1 ring-black/5",c='<div class="absolute inset-0 rounded-xl pointer-events-none" style="box-shadow: inset 0 1px 2px rgba(255,255,255,0.55), inset 0 -10px 14px rgba(0,0,0,0.18)"></div>';return e!=null&&e.image_url?`<div class="${o}"><img src="${x(e.image_url)}" class="w-full h-full object-cover" />${c}</div>`:`<div class="${o} bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-400">${t}${c}</div>`}async function X(e){var d;$(),(d=document.getElementById("quiz-monitor-modal"))==null||d.remove();const t=document.createElement("div");t.id="quiz-monitor-modal",t.className="fixed inset-0 z-[95] flex flex-col bg-gray-50",t.innerHTML=`
    <div class="flex items-center gap-3 px-5 py-4 bg-white border-b border-gray-100 shadow-sm flex-shrink-0">
      <button id="qm-close" class="text-gray-400 hover:text-gray-700 text-2xl leading-none">←</button>
      <div class="flex-1 min-w-0">
        <h2 class="font-bold text-gray-800 truncate">🔴 กำลังสอบสด: ${x(e.title)}</h2>
      </div>
      <span id="qm-conn" class="text-xs px-2 py-1 rounded-full border bg-gray-50 border-gray-200 text-gray-500 flex-shrink-0">กำลังเชื่อมต่อ...</span>
    </div>
    <div class="flex-1 overflow-y-auto p-4" id="qm-body"></div>
  `,document.body.appendChild(t),t.querySelector("#qm-close").addEventListener("click",()=>{$(),t.remove()});const o=await A(e.class_id).catch(()=>[]);let c=[];if(e.lock_on_answer||e.instant_feedback_bonus){const r=await C(e.id).catch(()=>({bankIds:[]})),i=r.bankIds.length?r.bankIds:[e.bank_id];c=await I(i,1e3).catch(()=>M(e.bank_id).catch(()=>[]))}const a=Object.fromEntries(c.map(r=>[r.id,r]));await h(e,o,a);const l=()=>{const r=Date.now();r-S<U||(S=r,h(e,o,a).catch(()=>{}))};f=j.channel(`quiz-monitor-${e.id}`).on("postgres_changes",{event:"*",schema:"public",table:"quiz_attempts",filter:`quiz_id=eq.${e.id}`},l).on("postgres_changes",{event:"INSERT",schema:"public",table:"quiz_attempt_violations"},l),f.subscribe(r=>{const i=document.getElementById("qm-conn");i&&(r==="SUBSCRIBED"?(i.textContent="🟢 เชื่อมต่อสด",i.className="text-xs px-2 py-1 rounded-full border bg-emerald-50 border-emerald-200 text-emerald-700 flex-shrink-0"):(r==="CLOSED"||r==="CHANNEL_ERROR")&&(i.textContent="🟡 ใช้ระบบสำรอง",i.className="text-xs px-2 py-1 rounded-full border bg-amber-50 border-amber-200 text-amber-700 flex-shrink-0"))}),y=setInterval(()=>h(e,o,a).catch(()=>{}),3e3)}function $(){f&&(j.removeChannel(f),f=null),y&&(clearInterval(y),y=null)}async function h(e,t,o={}){const c=document.getElementById("qm-body");if(!c){$();return}const[a,l]=await Promise.all([R(e.id).catch(()=>[]),N(e.id).catch(()=>[])]),d={};a.forEach(s=>{d[s.student_id]=s});const r=Object.values(d),i=r.length,u=r.filter(s=>s.status==="in_progress"&&(s.violation_count??0)>0).length,w=r.filter(s=>s.status==="terminated_violation").length,_=r.filter(s=>s.score_pct!=null).map(s=>s.score_pct),k=_.length?_.reduce((s,n)=>s+n,0)/_.length:null,T=B(a,o);c.innerHTML=`
    <div class="max-w-3xl mx-auto space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${i}/${t.length}</p>
          <p class="text-xs text-gray-400 mt-0.5">เข้าสอบแล้ว</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${r.filter(s=>s.status==="in_progress").length}</p>
          <p class="text-xs text-gray-400 mt-0.5">กำลังทำอยู่</p>
        </div>
        <div class="bg-amber-50 rounded-2xl border border-amber-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-amber-700">${u}</p>
          <p class="text-xs text-amber-700 mt-0.5">เตือนแล้ว (1/2)</p>
        </div>
        <div class="bg-red-50 rounded-2xl border border-red-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-red-700">${w}</p>
          <p class="text-xs text-red-700 mt-0.5">ถูกล็อก (2/2)</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${k!=null?k.toFixed(1)+"%":"—"}</p>
          <p class="text-xs text-gray-400 mt-0.5">คะแนนเฉลี่ยรอบล่าสุด</p>
        </div>
      </div>

      <p class="text-[11px] leading-relaxed text-gray-400">ระบบบันทึกการเปลี่ยนแท็บ การเสียโฟกัส และการออกจากเต็มหน้าจอเมื่อเบราว์เซอร์แจ้งเหตุการณ์ให้หน้าเว็บทราบ โดยเตือนครั้งแรกและล็อกเมื่อเกิดครั้งที่สอง การแบ่งหน้าจอหรือใช้อุปกรณ์อื่นไม่สามารถป้องกันหรือตรวจจับได้ครบถ้วนด้วยเว็บเบราว์เซอร์</p>

      ${T}

      ${q(l)}

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
        ${t.map(s=>{var E;const n=d[s.id],p=((E=n==null?void 0:n.question_order)==null?void 0:E.length)??e.num_questions,m=n?Object.keys(n.answers??{}).length:0,v=p>0?Math.round(m/p*100):0,g=(n==null?void 0:n.status)==="in_progress"&&(n.violation_count??0)>0?{label:`⚠️ เตือนแล้ว ${n.violation_count}/2`,cls:"bg-amber-100 text-amber-800"}:n?Q[n.status]??Q.in_progress:{label:"ยังไม่เข้าสอบ",cls:"bg-gray-100 text-gray-400"};return`
          <div class="flex items-center gap-3 p-3">
            ${F(s)}
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800 truncate">${x(s.full_name)}</p>
              <p class="text-xs text-gray-400">${x(s.student_code)}${n?` · ตอบแล้ว ${m}/${p} ข้อ (${v}%)`:""}${(n==null?void 0:n.score_pct)!=null?` · คะแนน ${n.score_pct.toFixed(1)}%`:""}</p>
            </div>
            <span class="px-2 py-0.5 rounded-lg text-xs font-bold flex-shrink-0 ${g.cls}">${g.label}</span>
            ${(n==null?void 0:n.status)==="terminated_violation"?`<button class="btn-unlock px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex-shrink-0" data-attempt="${n.id}">🔓 ปลดล็อก</button>`:""}
          </div>`}).join("")}
      </div>
    </div>
  `,c.querySelectorAll(".btn-unlock").forEach(s=>s.addEventListener("click",()=>D(s.dataset.attempt,e,t,o))),c.querySelectorAll(".btn-answer-teacher-question").forEach(s=>s.addEventListener("click",async()=>{var m,v;const n=s.dataset.id,p=(v=(m=c.querySelector(`[data-response-for="${n}"]`))==null?void 0:m.value)==null?void 0:v.trim();if(!p){b("พิมพ์คำตอบก่อนส่ง","warning");return}s.disabled=!0;try{if(!await O(n,p)){b("คำถามนี้มีครูตอบไปแล้ว","warning");return}b("ส่งคำตอบถึงนักเรียนแล้ว","success"),await h(e,t,o)}catch(g){b("ส่งคำตอบไม่สำเร็จ: "+L(g),"error"),s.disabled=!1}}))}function q(e){return`
  <section class="bg-white rounded-2xl border border-violet-100 shadow-sm p-4">
    <div class="flex items-center justify-between gap-2 mb-3">
      <p class="text-sm font-bold text-violet-800">🙋 คำถามถึงครู</p>
      <span class="text-[11px] rounded-full bg-violet-50 px-2 py-1 text-violet-700">รอตอบ ${e.filter(t=>!t.response).length}</span>
    </div>
    ${e.length?`<div class="space-y-3">${e.map(t=>`
      <article class="rounded-xl border border-gray-100 p-3">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="font-bold text-gray-800">${x(t.student_name)} · ข้อ ${t.question_number}</span>
          <span class="text-gray-400">${t.response?"ตอบแล้ว":"รอตอบ"}</span>
        </div>
        <p class="mt-2 text-xs text-gray-600">โจทย์: ${x(t.question_text)}</p>
        <p class="mt-1 rounded-lg bg-violet-50 p-2 text-sm text-violet-900 whitespace-pre-wrap">${x(t.message)}</p>
        ${t.response?`<p class="mt-2 rounded-lg bg-emerald-50 p-2 text-sm text-emerald-800 whitespace-pre-wrap">คำตอบ: ${x(t.response)}</p>`:`<textarea data-response-for="${t.id}" maxlength="500" rows="2" class="mt-2 w-full rounded-lg border border-gray-200 p-2 text-sm" placeholder="พิมพ์คำตอบถึงนักเรียน"></textarea><button class="btn-answer-teacher-question mt-2 rounded-lg bg-violet-600 px-3 py-2 text-xs font-bold text-white" data-id="${t.id}">ส่งคำตอบ</button>`}
      </article>`).join("")}</div>`:'<p class="text-xs text-gray-400">ยังไม่มีคำถามจากนักเรียน</p>'}
  </section>`}function B(e,t){if(!Object.keys(t).length)return"";const o={};e.forEach(a=>{Object.entries(a.answer_correctness??{}).forEach(([l,d])=>{o[l]||(o[l]={correct:0,wrong:0}),o[l][d?"correct":"wrong"]++})});const c=Object.keys(o).sort((a,l)=>{var d,r;return(((d=t[a])==null?void 0:d.sort_order)??0)-(((r=t[l])==null?void 0:r.sort_order)??0)});return c.length?`
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
    <p class="text-xs font-bold text-gray-500 mb-3">📊 สถิติสดรายข้อ</p>
    <div class="space-y-2">
      ${c.map(a=>{const{correct:l,wrong:d}=o[a],r=l+d,i=r>0?Math.round(l/r*100):0,u=t[a],w=i>=70?"bg-emerald-500":i>=40?"bg-amber-500":"bg-red-500";return`
        <div>
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="text-gray-600 truncate flex-1 mr-2">${x((u==null?void 0:u.question_text)??a)}</span>
            <span class="text-gray-400 flex-shrink-0">✓${l} ✗${d} (${i}%)</span>
          </div>
          <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div class="h-full ${w}" style="width:${i}%"></div>
          </div>
        </div>`}).join("")}
    </div>
  </div>`:""}function D(e,t,o,c){const a=document.createElement("div");a.className="fixed inset-0 z-[99] bg-black/40 flex items-center justify-center p-4",a.innerHTML=`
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
  `,document.body.appendChild(a),a.querySelector("#unlock-cancel").addEventListener("click",()=>a.remove());const l=async d=>{a.remove();try{await H(e,d),b(d==="resume"?"ปลดล็อก — ทำต่อจากจุดเดิมแล้ว":"ปลดล็อก — เริ่มชุดใหม่แล้ว","success"),await h(t,o,c)}catch(r){b("ปลดล็อกไม่สำเร็จ: "+L(r),"error")}};a.querySelector("#unlock-resume").addEventListener("click",()=>l("resume")),a.querySelector("#unlock-restart").addEventListener("click",()=>l("restart"))}export{X as openQuizMonitor};
