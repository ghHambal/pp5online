import{bU as C}from"./api-DdbSr0mC.js";import{getQuizQuestionSources as I,getQuizQuestionPool as A,getQuizQuestions as M,getQuizAttemptsForMonitor as Q,rpcUnlockAttempt as R}from"./quiz-api-CRxCs99z.js";import{s as S}from"./supabase-BV-W2lsh.js";import{a as k,g as T}from"./ui-DDy-rXLQ.js";import{_htmlEsc as x}from"./teacher-views-utils-BqPDL_Nb.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";let u=null,g=null,$=0;const N=1e3,E={in_progress:{label:"กำลังทำ",cls:"bg-emerald-100 text-emerald-700"},submitted:{label:"ส่งแล้ว",cls:"bg-blue-100 text-blue-700"},terminated_violation:{label:"🔒 ถูกล็อก",cls:"bg-red-100 text-red-700"}};function O(e){const o=x(((e==null?void 0:e.full_name)??"?").charAt(0)),d="relative w-9 h-12 rounded-xl overflow-hidden flex-shrink-0 shadow-md ring-1 ring-black/5",c='<div class="absolute inset-0 rounded-xl pointer-events-none" style="box-shadow: inset 0 1px 2px rgba(255,255,255,0.55), inset 0 -10px 14px rgba(0,0,0,0.18)"></div>';return e!=null&&e.image_url?`<div class="${d}"><img src="${x(e.image_url)}" class="w-full h-full object-cover" />${c}</div>`:`<div class="${d} bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-400">${o}${c}</div>`}async function G(e){var a;v(),(a=document.getElementById("quiz-monitor-modal"))==null||a.remove();const o=document.createElement("div");o.id="quiz-monitor-modal",o.className="fixed inset-0 z-[95] flex flex-col bg-gray-50",o.innerHTML=`
    <div class="flex items-center gap-3 px-5 py-4 bg-white border-b border-gray-100 shadow-sm flex-shrink-0">
      <button id="qm-close" class="text-gray-400 hover:text-gray-700 text-2xl leading-none">←</button>
      <div class="flex-1 min-w-0">
        <h2 class="font-bold text-gray-800 truncate">🔴 กำลังสอบสด: ${x(e.title)}</h2>
      </div>
      <span id="qm-conn" class="text-xs px-2 py-1 rounded-full border bg-gray-50 border-gray-200 text-gray-500 flex-shrink-0">กำลังเชื่อมต่อ...</span>
    </div>
    <div class="flex-1 overflow-y-auto p-4" id="qm-body"></div>
  `,document.body.appendChild(o),o.querySelector("#qm-close").addEventListener("click",()=>{v(),o.remove()});const d=await C(e.class_id).catch(()=>[]);let c=[];if(e.lock_on_answer||e.instant_feedback_bonus){const n=await I(e.id).catch(()=>({bankIds:[]})),i=n.bankIds.length?n.bankIds:[e.bank_id];c=await A(i,1e3).catch(()=>M(e.bank_id).catch(()=>[]))}const t=Object.fromEntries(c.map(n=>[n.id,n]));await p(e,d,t);const l=()=>{const n=Date.now();n-$<N||($=n,p(e,d,t).catch(()=>{}))};u=S.channel(`quiz-monitor-${e.id}`).on("postgres_changes",{event:"*",schema:"public",table:"quiz_attempts",filter:`quiz_id=eq.${e.id}`},l).on("postgres_changes",{event:"INSERT",schema:"public",table:"quiz_attempt_violations"},l),u.subscribe(n=>{const i=document.getElementById("qm-conn");i&&(n==="SUBSCRIBED"?(i.textContent="🟢 เชื่อมต่อสด",i.className="text-xs px-2 py-1 rounded-full border bg-emerald-50 border-emerald-200 text-emerald-700 flex-shrink-0"):(n==="CLOSED"||n==="CHANNEL_ERROR")&&(i.textContent="🟡 ใช้ระบบสำรอง",i.className="text-xs px-2 py-1 rounded-full border bg-amber-50 border-amber-200 text-amber-700 flex-shrink-0"))}),g=setInterval(()=>p(e,d,t).catch(()=>{}),3e3)}function v(){u&&(S.removeChannel(u),u=null),g&&(clearInterval(g),g=null)}async function p(e,o,d={}){const c=document.getElementById("qm-body");if(!c){v();return}const t=await Q(e.id).catch(()=>[]),l={};t.forEach(r=>{l[r.student_id]=r});const a=Object.values(l),n=a.length,i=a.filter(r=>r.status==="in_progress"&&(r.violation_count??0)>0).length,b=a.filter(r=>r.status==="terminated_violation").length,m=a.filter(r=>r.score_pct!=null).map(r=>r.score_pct),h=m.length?m.reduce((r,s)=>r+s,0)/m.length:null,L=H(t,d);c.innerHTML=`
    <div class="max-w-3xl mx-auto space-y-4">
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${n}/${o.length}</p>
          <p class="text-xs text-gray-400 mt-0.5">เข้าสอบแล้ว</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${a.filter(r=>r.status==="in_progress").length}</p>
          <p class="text-xs text-gray-400 mt-0.5">กำลังทำอยู่</p>
        </div>
        <div class="bg-amber-50 rounded-2xl border border-amber-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-amber-700">${i}</p>
          <p class="text-xs text-amber-700 mt-0.5">เตือนแล้ว (1/2)</p>
        </div>
        <div class="bg-red-50 rounded-2xl border border-red-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-red-700">${b}</p>
          <p class="text-xs text-red-700 mt-0.5">ถูกล็อก (2/2)</p>
        </div>
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p class="text-2xl font-extrabold text-gray-800">${h!=null?h.toFixed(1)+"%":"—"}</p>
          <p class="text-xs text-gray-400 mt-0.5">คะแนนเฉลี่ยรอบล่าสุด</p>
        </div>
      </div>

      <p class="text-[11px] leading-relaxed text-gray-400">ระบบบันทึกการเปลี่ยนแท็บ การเสียโฟกัส และการออกจากเต็มหน้าจอเมื่อเบราว์เซอร์แจ้งเหตุการณ์ให้หน้าเว็บทราบ โดยเตือนครั้งแรกและล็อกเมื่อเกิดครั้งที่สอง การแบ่งหน้าจอหรือใช้อุปกรณ์อื่นไม่สามารถป้องกันหรือตรวจจับได้ครบถ้วนด้วยเว็บเบราว์เซอร์</p>

      ${L}

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
        ${o.map(r=>{var _;const s=l[r.id],f=((_=s==null?void 0:s.question_order)==null?void 0:_.length)??e.num_questions,y=s?Object.keys(s.answers??{}).length:0,j=f>0?Math.round(y/f*100):0,w=(s==null?void 0:s.status)==="in_progress"&&(s.violation_count??0)>0?{label:`⚠️ เตือนแล้ว ${s.violation_count}/2`,cls:"bg-amber-100 text-amber-800"}:s?E[s.status]??E.in_progress:{label:"ยังไม่เข้าสอบ",cls:"bg-gray-100 text-gray-400"};return`
          <div class="flex items-center gap-3 p-3">
            ${O(r)}
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800 truncate">${x(r.full_name)}</p>
              <p class="text-xs text-gray-400">${x(r.student_code)}${s?` · ตอบแล้ว ${y}/${f} ข้อ (${j}%)`:""}${(s==null?void 0:s.score_pct)!=null?` · คะแนน ${s.score_pct.toFixed(1)}%`:""}</p>
            </div>
            <span class="px-2 py-0.5 rounded-lg text-xs font-bold flex-shrink-0 ${w.cls}">${w.label}</span>
            ${(s==null?void 0:s.status)==="terminated_violation"?`<button class="btn-unlock px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex-shrink-0" data-attempt="${s.id}">🔓 ปลดล็อก</button>`:""}
          </div>`}).join("")}
      </div>
    </div>
  `,c.querySelectorAll(".btn-unlock").forEach(r=>r.addEventListener("click",()=>U(r.dataset.attempt,e,o,d)))}function H(e,o){if(!Object.keys(o).length)return"";const d={};e.forEach(t=>{Object.entries(t.answer_correctness??{}).forEach(([l,a])=>{d[l]||(d[l]={correct:0,wrong:0}),d[l][a?"correct":"wrong"]++})});const c=Object.keys(d).sort((t,l)=>{var a,n;return(((a=o[t])==null?void 0:a.sort_order)??0)-(((n=o[l])==null?void 0:n.sort_order)??0)});return c.length?`
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
    <p class="text-xs font-bold text-gray-500 mb-3">📊 สถิติสดรายข้อ</p>
    <div class="space-y-2">
      ${c.map(t=>{const{correct:l,wrong:a}=d[t],n=l+a,i=n>0?Math.round(l/n*100):0,b=o[t],m=i>=70?"bg-emerald-500":i>=40?"bg-amber-500":"bg-red-500";return`
        <div>
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="text-gray-600 truncate flex-1 mr-2">${x((b==null?void 0:b.question_text)??t)}</span>
            <span class="text-gray-400 flex-shrink-0">✓${l} ✗${a} (${i}%)</span>
          </div>
          <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden">
            <div class="h-full ${m}" style="width:${i}%"></div>
          </div>
        </div>`}).join("")}
    </div>
  </div>`:""}function U(e,o,d,c){const t=document.createElement("div");t.className="fixed inset-0 z-[99] bg-black/40 flex items-center justify-center p-4",t.innerHTML=`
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
  `,document.body.appendChild(t),t.querySelector("#unlock-cancel").addEventListener("click",()=>t.remove());const l=async a=>{t.remove();try{await R(e,a),k(a==="resume"?"ปลดล็อก — ทำต่อจากจุดเดิมแล้ว":"ปลดล็อก — เริ่มชุดใหม่แล้ว","success"),await p(o,d,c)}catch(n){k("ปลดล็อกไม่สำเร็จ: "+T(n),"error")}};t.querySelector("#unlock-resume").addEventListener("click",()=>l("resume")),t.querySelector("#unlock-restart").addEventListener("click",()=>l("restart"))}export{G as openQuizMonitor};
