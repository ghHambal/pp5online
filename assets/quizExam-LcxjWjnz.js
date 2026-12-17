import{s as p}from"./supabase-BV-W2lsh.js";/* empty css             */import{l as $e,r as ye}from"./katex-loader-WX8NTP-S.js";import{l as Ee,f as ze}from"./confetti-loader-BAN5Lv-C.js";import{g as I,b as A,a as f,h as Le}from"./ui-Ck_7cEHY.js";import{_htmlEsc as g}from"./teacher-views-utils-D371uHs7.js";import{b as Ue}from"./anti-pull-refresh-BGrI1pMY.js";async function Se(t,e){const{data:n,error:r}=await p.from("quiz_attempts").select("id, attempt_number, status, score_pct, submitted_at, terminated_at").eq("quiz_id",t).eq("student_id",e).in("status",["submitted","terminated_violation"]).order("attempt_number",{ascending:!0});if(r)throw r;return n??[]}async function Me(t){const{data:e,error:n}=await p.from("quiz_attempts").select("*, quizzes(*)").eq("id",t).single();if(n)throw n;return e}async function Ke(t,e){const{data:n,error:r}=await p.from("quiz_student_finalizations").select("confirmed_at").eq("quiz_id",t).eq("student_id",e).maybeSingle();if(r)throw r;return n}async function Je(t){const{data:e,error:n}=await p.rpc("start_quiz_attempt",{p_quiz_id:t});if(n)throw n;return e}async function Ye(t){const{error:e}=await p.rpc("confirm_quiz_final",{p_quiz_id:t});if(e)throw e}async function Ie(t){const{data:e,error:n}=await p.rpc("get_quiz_attempt_questions",{p_attempt_id:t});if(n)throw n;return e??[]}async function Ze(t){const{error:e}=await p.rpc("submit_quiz_attempt",{p_attempt_id:t});if(e)throw e}async function We(t,e){const{data:n,error:r}=await p.rpc("record_quiz_violation",{p_attempt_id:t,p_violation_type:e});if(r)throw r;return(n==null?void 0:n[0])??{violation_count:0,terminated:!1}}async function et(t){const{data:e,error:n}=await p.rpc("claim_quiz_attempt_session",{p_attempt_id:t});if(n)throw n;return e}async function tt(t,e,n,r){const{data:s,error:i}=await p.rpc("submit_quiz_answer",{p_attempt_id:t,p_session_token:e,p_question_id:n,p_chosen_index:r});if(i)throw i;return(s==null?void 0:s[0])??null}async function nt(t,e,n,r=null,s=null){const{data:i,error:c}=await p.rpc("use_quiz_bonus",{p_attempt_id:t,p_session_token:e,p_bonus_type:n,p_question_id:r,p_selected_bonus_type:s});if(c)throw c;return(i==null?void 0:i[0])??null}async function rt(t,e,n,r,s=!1){const{data:i,error:c}=await p.rpc("ask_quiz_teacher",{p_attempt_id:t,p_session_token:e,p_question_id:n,p_message:r,p_use_wildcard:s});if(c)throw c;return i}async function it(t){const{data:e,error:n}=await p.rpc("get_my_quiz_teacher_questions",{p_attempt_id:t});if(n)throw n;return e??[]}async function st(t){const{data:e,error:n}=await p.rpc("get_my_quiz_rank",{p_attempt_id:t});if(n)throw n;return(e==null?void 0:e[0])??null}async function at(t,e,n,r){var c;const{data:s,error:i}=await p.rpc("quiz_attempt_heartbeat",{p_attempt_id:t,p_session_token:e,p_answers:n??null,p_time_remaining_sec:r??null});if(i)throw i;return((c=s==null?void 0:s[0])==null?void 0:c.expired)??!1}let a=null,l=[],x={},_=0,X=null,H=null,Z=null,W=null,ee=null,te=null,le=new Set,oe=!1,R=!1,q=!1,y={},me={},G={},ce={},re=new Set,T={},de=[],E=0,F=!1,M=null,ve=null,B=null,L=null,C=null;const V={fifty_fifty:{icon:"✂️",label:"50/50"},fix_wrong:{icon:"🛠️",label:"แก้ข้อผิด"},extra_time:{icon:"⏱️",label:"+30 วิ"},reveal_answer:{icon:"🔑",label:"เปิดเฉลย"},teacher_hint:{icon:"💡",label:"คำใบ้ครู"},choose_any:{icon:"🃏",label:"เลือกได้"},replace_question:{icon:"🔀",label:"เปลี่ยนข้อ"},ask_teacher:{icon:"🙋",label:"ถามครู"},streak_guard:{icon:"🛡️",label:"เซฟสตรีค"}};async function ot(t){Ue(),$e().catch(()=>{});const e=document.getElementById("quiz-root");e.innerHTML=lt();try{a=await Me(t)}catch{e.innerHTML=Y("🚫","ไม่พบแบบทดสอบนี้","หรือคุณไม่มีสิทธิ์เข้าถึงแบบทดสอบนี้");return}if(a.status==="terminated_violation"){je(e);return}if(a.status==="submitted"){await ae(e);return}try{H=await et(t)}catch{e.innerHTML=Y("⚠️","แบบทดสอบนี้เปิดอยู่ในแท็บ/อุปกรณ์อื่น","ปิดแท็บหรืออุปกรณ์อื่นก่อน แล้วรีเฟรชหน้านี้ใหม่");return}try{l=await Ie(t)}catch(r){e.innerHTML=Y("🚫","โหลดข้อสอบไม่สำเร็จ",I(r));return}x={...a.answers},_=0,X=Date.now()+Math.max(0,a.time_remaining_sec??0)*1e3;const n=a.quizzes;R=!!(n!=null&&n.lock_on_answer||n!=null&&n.instant_feedback_bonus),q=!!(n!=null&&n.instant_feedback_bonus),y=a.bonus_inventory??{},me=a.eliminated_choices??{},G=Object.fromEntries(l.filter(r=>r.hint).map(r=>[r.question_id,r.hint])),ce={},re=new Set(a.unlocked_for_edit??[]),T=a.answer_correctness??{},E=a.current_streak??0,F=!1,M=n!=null&&n.time_limit_minutes?Math.floor(n.time_limit_minutes*60/l.length):null,de=a.attempt_number>1?await Se(a.quiz_id,a.student_id).catch(()=>[]):[],dt(e)}function Te(t){window.renderMathInElement?ye(t):$e().then(()=>ye(t)).catch(()=>{})}function lt(){return`<div class="flex justify-center py-20 text-gray-400">
    <svg class="animate-spin h-6 w-6 text-indigo-400 mr-3" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...
  </div>`}function Y(t,e,n){return`<div class="max-w-md mx-auto text-center py-20 space-y-3">
    <div class="text-6xl">${t}</div>
    <p class="font-bold text-gray-800 text-lg">${g(e)}</p>
    ${n?`<p class="text-sm text-gray-500">${g(n)}</p>`:""}
  </div>`}function je(t){t.innerHTML=`<div class="max-w-md mx-auto text-center py-20 space-y-4">
    <div class="text-6xl">🔒</div>
    <p class="font-bold text-gray-800 text-lg">แบบทดสอบถูกล็อก</p>
    <p class="text-sm text-gray-500 leading-relaxed">ระบบตรวจพบว่าคุณออกนอกหน้าสอบครบ 2 ครั้ง จึงส่งคำตอบให้อัตโนมัติแล้ว<br>กรุณาติดต่อครูผู้สอนหากต้องการทำต่อ</p>
  </div>`}const ct=`
  <div class="bg-red-50 border-2 border-red-200 rounded-2xl p-4 text-left space-y-2">
    <p class="text-sm font-bold text-red-700">🔴 ห้ามมองจอที่สองหรือเปิดหนังสือ/เอกสารช่วยระหว่างทำข้อสอบโดยเด็ดขาด</p>
    <p class="text-xs text-red-600">ระบบตรวจสอบการออกนอกหน้าสอบตลอดเวลา และครูสามารถติดตามพฤติกรรมการทำข้อสอบของนักเรียนได้</p>
    <p class="text-xs text-gray-600 pt-1 border-t border-red-100">☝️ นาซีฮัต: ความซื่อสัตย์ (อามานะฮ์) เป็นคุณลักษณะสำคัญยิ่งในอิสลาม อัลลอฮฺทรงเห็นทุกการกระทำของเราไม่ว่าจะอยู่ที่ใด จงทำข้อสอบนี้ด้วยความบริสุทธิ์ใจ เพื่อความจำเริญทั้งในดุนยาและอาคิเราะฮ์</p>
  </div>`;function dt(t){const e=a.quizzes,n=de.length?`
    <div class="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-left">
      <p class="text-xs font-bold text-gray-500 mb-2">ประวัติคะแนนครั้งก่อนหน้า</p>
      <div class="space-y-1.5">
        ${de.map(r=>`
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-500">ครั้งที่ ${r.attempt_number}${r.status==="terminated_violation"?" (ถูกล็อก)":""}</span>
            <span class="font-bold text-gray-700">${r.score_pct!=null?r.score_pct.toFixed(1)+"%":"—"}</span>
          </div>`).join("")}
      </div>
    </div>`:"";t.innerHTML=`
    <div class="max-w-md mx-auto text-center py-16 space-y-4">
      <div class="text-6xl">📝</div>
      <p class="font-bold text-gray-800 text-lg">${g((e==null?void 0:e.title)??"")}</p>
      <p class="text-sm text-gray-500">${l.length} ข้อ${e!=null&&e.time_limit_minutes?` · เวลา ${e.time_limit_minutes} นาที`:""}${(e==null?void 0:e.max_attempts)>1?` · ครั้งที่ ${a.attempt_number}/${e.max_attempts}`:""}</p>
      ${e!=null&&e.deterrent_notice_enabled?ct:""}
      ${n}
      <button id="btn-start-exam" class="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg">เริ่มทำข้อสอบ (เต็มจอ)</button>
      <p class="text-xs text-gray-400">เวลาจะเริ่มนับถอยหลังทันทีที่กดเริ่ม</p>
    </div>
  `,document.getElementById("btn-start-exam").addEventListener("click",()=>{var r,s;(s=(r=document.documentElement).requestFullscreen)==null||s.call(r).catch(()=>{}),ut(t),Ne(),qt(),W=setInterval(ne,15e3),le=new Set,te=setInterval(pe,5e3)})}function ut(t){const e=a.quizzes;t.innerHTML=`
    ${e!=null&&e.deterrent_notice_enabled?`
    <div class="fixed inset-0 pointer-events-none z-[80]" style="box-shadow: inset 0 0 0 4px rgba(239,68,68,.55)"></div>
    <div class="fixed top-3 right-3 z-[81] px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold shadow-lg flex items-center gap-1">
      <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> กำลังตรวจสอบ
    </div>`:""}
    <div class="max-w-3xl mx-auto space-y-4">
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <h2 class="font-bold text-gray-800 truncate">${g((e==null?void 0:e.title)??"")}</h2>
          <p class="text-xs text-gray-400">${l.length} ข้อ</p>
        </div>
        ${q?'<div id="quiz-streak-badge" class="flex-shrink-0"></div>':""}
        <div id="quiz-timer" class="text-2xl font-mono font-bold text-indigo-600 flex-shrink-0"></div>
      </div>

      ${q?'<div id="quiz-streak-notice" aria-live="polite"></div>':""}

      ${M?`
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm px-3 py-2">
        <div class="h-1.5 rounded-full bg-gray-100 overflow-hidden"><div id="quiz-perq-bar" class="h-full bg-indigo-400" style="width:100%"></div></div>
        <p class="text-[10px] text-gray-400 mt-1">⏱ เฉลี่ยข้อละ ~${M} วิ (แค่แนวทางจับเวลา ไม่ตัดคะแนน)</p>
      </div>`:""}

      ${q?'<div class="flex gap-2 overflow-x-auto pb-1" id="quiz-bonus-toolbar"></div>':""}

      <div class="flex flex-wrap gap-1.5" id="quiz-nav"></div>

      <div id="quiz-question-area" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"></div>

      <div class="flex justify-between gap-2">
        <button id="btn-prev" class="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm">← ก่อนหน้า</button>
        <button id="btn-submit" class="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm">ส่งคำตอบ</button>
        <button id="btn-next" class="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-bold text-sm">ถัดไป →</button>
      </div>
    </div>
  `,document.getElementById("btn-prev").addEventListener("click",()=>j(_-1)),document.getElementById("btn-next").addEventListener("click",()=>j(_+1)),document.getElementById("btn-submit").addEventListener("click",zt),z(),$(),xe(),q&&(ie(),Ae(),Ce()),M&&Be()}function Ae(){const t=document.getElementById("quiz-streak-badge");t&&(E>=2?t.innerHTML=`<span class="quiz-streak-pop inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-600 font-bold text-sm">🔥 ต่อเนื่อง ${E} ข้อ</span>`:t.innerHTML="")}function Be(){M&&(ve=Date.now(),!B&&(B=setInterval(()=>{const t=document.getElementById("quiz-perq-bar");if(!t){clearInterval(B),B=null;return}const e=(Date.now()-ve)/1e3,n=Math.max(0,100-e/M*100);t.style.width=`${n}%`,t.className=`h-full ${n<=0?"bg-red-400":n<=30?"bg-amber-400":"bg-indigo-400"}`},500)))}function xe(){const t=document.getElementById("btn-submit");!t||!R||t.classList.toggle("hidden",_!==l.length-1)}function z(){const t=document.getElementById("quiz-nav");t&&(t.innerHTML=l.map((e,n)=>{const r=x[e.question_id]!==void 0,s=n===_,i=q&&T[e.question_id]===!1,c=q&&T[e.question_id]===!0;return`<button class="quiz-nav-btn w-9 h-9 rounded-lg text-xs font-bold ${i?"bg-red-100 text-red-700 ring-2 ring-red-300":s?"bg-indigo-600 text-white":c||r?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500"}" data-idx="${n}">${n+1}</button>`}).join(""),t.querySelectorAll(".quiz-nav-btn").forEach(e=>e.addEventListener("click",()=>j(parseInt(e.dataset.idx,10)))))}function j(t){t<0||t>=l.length||(_=t,$(),z(),xe(),M&&Be())}function $(){var Q,P,O,D;const t=document.getElementById("quiz-question-area");if(!t)return;const e=l[_],n=x[e.question_id],r=R&&n!==void 0&&!re.has(e.question_id),s=new Set(me[e.question_id]??[]),i=ce[e.question_id]??{},c=q?T[e.question_id]:void 0,h={numeric:"12345",upper:"ABCDE",lower:"abcde",thai:"กขคงจ",arabic:"أبجد هـ".replace(/\s/g,"")},v=((Q=a==null?void 0:a.quizzes)==null?void 0:Q.choice_label_style)==="custom"?(a.quizzes.choice_labels_custom??"").split(",").map(d=>d.trim()).filter(Boolean):Array.from(h[(P=a==null?void 0:a.quizzes)==null?void 0:P.choice_label_style]??h.numeric),N=(O=a==null?void 0:a.quizzes)==null?void 0:O.quiz_language,U=(D=a==null?void 0:a.quizzes)==null?void 0:D.quiz_language_custom,K=N==="ar"||N==="jawi"||/العربية|جawi|جاوي|اردو|urdu/i.test(U??"");t.innerHTML=`
    <p class="text-xs text-gray-400 mb-2">ข้อ ${_+1} จาก ${l.length}</p>
    <p class="font-semibold text-gray-800 mb-4" dir="auto">${g(e.question_text)}</p>
    ${c===!0?'<p class="text-xs font-bold text-emerald-600 mb-3">✓ ตอบถูก</p>':c===!1?'<p class="text-xs font-bold text-red-600 mb-3">✗ ตอบผิด</p>':""}
    ${G[e.question_id]?`<div class="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 mb-3 text-sm text-sky-800"><p class="text-[10px] font-bold text-sky-600 mb-1">💡 คำใบ้จากครู</p><p>${g(G[e.question_id])}</p></div>`:""}
    <div class="space-y-2">
      ${e.choices.map((d,o)=>{const u=e.choice_perm?e.choice_perm[o]:o,m=n===u,w=Object.hasOwn(i,u)?i[u]:s.has(u),k=r||w;return`
        <div class="quiz-choice-card flex items-center gap-3 p-3 rounded-xl border ${w?"border-gray-200 bg-gray-50 opacity-60":m&&c===!0?"border-emerald-400 bg-emerald-50":m&&c===!1?"border-red-400 bg-red-50":m?"border-indigo-400 bg-indigo-50":r?"border-gray-100 opacity-50 cursor-not-allowed":"border-gray-200 hover:bg-gray-50 cursor-pointer"} ${k?"":"cursor-pointer"}">
          <input type="radio" name="quiz-choice" class="quiz-choice-input flex-shrink-0" data-pos="${o}" ${m?"checked":""} ${k?"disabled":""} />
          <span class="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100 text-gray-600 text-xs font-bold flex items-center justify-center" aria-hidden="true">${g(v[o]??String(o+1))}</span>
          <span class="text-sm flex-1 ${w?"text-gray-400":""}" dir="${K?"rtl":"auto"}">${g(d)}</span>
          <button type="button" class="quiz-eliminate-btn w-10 h-10 text-xl leading-none font-bold rounded-lg border flex-shrink-0 ${w?"border-amber-300 bg-amber-50 text-amber-700":"border-gray-200 text-gray-500 hover:bg-gray-100"}" data-choice="${u}" aria-label="${w?"ยกเลิกการตัดตัวเลือก":"ตัดตัวเลือก"} ${g(v[o]??String(o+1))}" aria-pressed="${w}"><span aria-hidden="true">✕</span></button>
        </div>`}).join("")}
    </div>
  `,Te(t),t.querySelectorAll(".quiz-choice-input").forEach(d=>d.addEventListener("change",()=>{const o=parseInt(d.dataset.pos,10);R?mt(e,o):(x[e.question_id]=e.choice_perm?e.choice_perm[o]:o,$(),z(),wt())})),t.querySelectorAll(".quiz-choice-card").forEach(d=>d.addEventListener("click",o=>{if(o.target.closest("button"))return;const u=d.querySelector(".quiz-choice-input");!u||u.disabled||u.checked||(u.checked=!0,u.dispatchEvent(new Event("change",{bubbles:!0})))})),t.querySelectorAll(".quiz-eliminate-btn").forEach(d=>d.addEventListener("click",()=>{const o=Number(d.dataset.choice),u=Object.hasOwn(i,o)?i[o]:s.has(o);ce[e.question_id]={...i,[o]:!u},$()}))}async function mt(t,e){var s;const n=t.choice_perm?t.choice_perm[e]:e,r=x[t.question_id];x[t.question_id]=n,$(),z();try{const i=await tt(a.id,H,t.question_id,n);if(!(i!=null&&i.accepted)){x[t.question_id]=r,f("บันทึกคำตอบไม่สำเร็จ ลองอีกครั้ง","warning"),$(),z();return}if(q){const c=y.streak_guard??0;T[t.question_id]=i.is_correct,i.bonus_inventory&&(y=i.bonus_inventory),E=i.current_streak??E,F=i.is_correct===!1&&c>(y.streak_guard??0),i.is_correct===!0&&(F=!1),F&&f("ใช้เกราะรักษาสตรีคอัตโนมัติแล้ว สตรีคยังต่อเนื่องอยู่","success"),pt(i.is_correct,E),Ae(),Ce(),ie(),(s=i.bonus_awarded)!=null&&s.length&&ft(i.bonus_awarded)}$(),z(),xe(),q&&i.is_correct===!1&&_<l.length-1&&setTimeout(()=>{x[t.question_id]===n&&j(_+1)},1400)}catch(i){x[t.question_id]=r,f("บันทึกคำตอบไม่สำเร็จ: "+I(i),"error"),$(),z()}}function Ce(){const t=document.getElementById("quiz-streak-notice");t&&(t.innerHTML=E>0?`
    <div class="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
      <p class="font-bold">${F?`เกราะช่วยรักษาสตรีค ${E} ข้อไว้แล้ว 🛡️`:`ตอบถูกต่อเนื่อง ${E} ข้อแล้ว 🌱`}</p>
      <p class="mt-1 text-xs text-emerald-700">ค่อยๆ อ่านโจทย์และทำอย่างตั้งใจ เพื่อรักษาความต่อเนื่องนี้นะ</p>
    </div>`:"")}let we=!1;function xt(){if(we)return;we=!0;const t=document.createElement("style");t.textContent=`
    @keyframes qzShake { 10%,90%{transform:translateX(-2px)} 20%,80%{transform:translateX(4px)} 30%,50%,70%{transform:translateX(-8px)} 40%,60%{transform:translateX(8px)} }
    @keyframes qzPop { 0%{transform:scale(1)} 40%{transform:scale(1.25)} 100%{transform:scale(1)} }
    .quiz-streak-pop { animation: qzPop .4s ease-out; }
  `,document.head.appendChild(t)}const qe=["ไม่เป็นไรนะ ตั้งสติแล้วค่อยๆ ทำข้อต่อไป 💪","พลาดนิดหน่อยไม่เป็นไร หายใจลึกๆ แล้วลุยข้อถัดไป 🌤️","ใจเย็นๆ อ่านโจทย์ข้อต่อไปให้ครบก่อนเลือกนะ 🙂"];function pt(t,e=0){xt();const n=document.createElement("div");n.className="fixed inset-0 z-[97] flex items-center justify-center pointer-events-none",n.innerHTML=t?`<div class="flex flex-col items-center gap-2">
        <div class="text-8xl animate-bounce" style="filter:drop-shadow(0 4px 12px rgba(16,185,129,.5))">✅</div>
        ${e>=2?`<div class="px-4 py-1.5 rounded-full bg-orange-500 text-white font-bold text-sm shadow-lg">🔥 ต่อเนื่อง ${e} ข้อ!</div>`:""}
      </div>`:`<div class="flex flex-col items-center gap-2">
        <div class="text-8xl" style="animation:qzShake .5s;filter:drop-shadow(0 4px 12px rgba(239,68,68,.5))">❌</div>
        <div class="px-4 py-1.5 rounded-full bg-white border border-red-200 text-red-500 font-semibold text-xs shadow-lg max-w-xs text-center">
          ${qe[Math.floor(Math.random()*qe.length)]}
        </div>
      </div>`,document.body.appendChild(n),setTimeout(()=>n.remove(),t?800:1300)}function ie(){const t=document.getElementById("quiz-bonus-toolbar");t&&(t.innerHTML=Object.entries(V).map(([e,n])=>{const r=e==="choose_any"?(y.choose_any??0)+(y.retry_answer??0):y[e]??0,s=e==="streak_guard",i=e!=="teacher_hint"||l.some(v=>v.hint_available&&x[v.question_id]===void 0),c=r>0&&!s&&i;return`
    <button class="bonus-btn relative flex flex-col items-center justify-center w-14 h-14 rounded-2xl border text-xs font-bold flex-shrink-0 ${r>0?"bg-amber-50 border-amber-300 text-amber-700 shadow-[0_0_0_2px_rgba(245,158,11,0.25)]":"bg-gray-50 border-gray-200 text-gray-300"} ${c?"animate-pulse":""}"
      data-bonus="${e}" ${c?"":"disabled"} title="${s&&r?"ทำงานอัตโนมัติเมื่อผู้สอบตอบผิด":""}">
      <span class="text-lg leading-none">${n.icon}</span>
      <span class="text-[9px] leading-tight">${n.label}</span>
      ${r>1||s&&r>0?`<span class="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] flex items-center justify-center">${r}</span>`:""}
    </button>`}).join(""),t.querySelectorAll(".bonus-btn").forEach(e=>e.addEventListener("click",()=>He(e.dataset.bonus))))}function ft(t){const e=document.createElement("div");e.className="fixed inset-0 z-[99] bg-black/50 flex items-center justify-center p-4",e.innerHTML=`
    <div class="bg-white rounded-3xl overflow-hidden max-w-sm shadow-2xl text-center">
      <div class="h-2 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500"></div>
      <div class="p-6">
        <div class="mx-auto mb-4 w-16 h-16 rounded-full bg-amber-50 border-2 border-amber-100 flex items-center justify-center text-3xl animate-bounce">🎉</div>
        <p class="font-bold text-amber-600 text-lg mb-2">ตอบถูกติดต่อกัน! ได้รับโบนัส</p>
        <div class="flex justify-center gap-4 mb-4">
          ${t.map(n=>`<div class="flex flex-col items-center gap-1"><span class="text-3xl">${V[n].icon}</span><span class="text-xs font-bold text-gray-600">${V[n].label}</span></div>`).join("")}
        </div>
        <button id="bonus-popup-ack" class="w-full py-3 rounded-2xl text-white font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,#f59e0b,#d97706)">เยี่ยมมาก!</button>
      </div>
    </div>
  `,document.body.appendChild(e),e.querySelector("#bonus-popup-ack").addEventListener("click",()=>e.remove()),Ee().then(()=>ze("mid")).catch(()=>{})}function He(t,e=!1){if(t==="choose_any"){bt();return}if(t==="streak_guard"&&e){S("choose_any",null,"streak_guard");return}if(t==="extra_time"){S(e?"choose_any":"extra_time",null,e?"extra_time":null);return}if(t==="fifty_fifty"||t==="reveal_answer"){const n=l[_];if(x[n.question_id]!==void 0){f("ใช้ได้เฉพาะข้อที่ยังไม่ได้ตอบ — ไปที่ข้อนั้นก่อนแล้วค่อยใช้โบนัส","warning");return}S(e?"choose_any":t,n.question_id,e?t:null);return}if(t==="fix_wrong"&&vt(e),t==="replace_question"&&gt(e),t==="ask_teacher"&&_t(e),t==="teacher_hint"){const n=l[_];x[n.question_id]===void 0&&n.hint_available?S(e?"choose_any":t,n.question_id,e?t:null):yt(e)}}function bt(){const t=["fifty_fifty","fix_wrong","extra_time","teacher_hint","replace_question","ask_teacher","streak_guard"],e=document.createElement("div");e.className="fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4",e.innerHTML=`
    <div class="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">เลือกโบนัสที่ต้องการใช้</p>
      <p class="text-[11px] text-gray-500 mb-3">เลือกได้ทุกปุ่มโบนัส ยกเว้นเปิดเฉลย</p>
      <div class="grid grid-cols-2 gap-2 mb-4">
        ${t.map(n=>`<button class="choose-bonus flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-left text-xs font-bold text-amber-800 hover:bg-amber-100" data-bonus="${n}"><span class="text-lg">${V[n].icon}</span>${V[n].label}</button>`).join("")}
      </div>
      <button id="choose-bonus-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `,document.body.appendChild(e),e.querySelector("#choose-bonus-cancel").addEventListener("click",()=>e.remove()),e.querySelectorAll(".choose-bonus").forEach(n=>n.addEventListener("click",()=>{const r=n.dataset.bonus;e.remove(),He(r,!0)}))}function gt(t=!1){const e=l.map((r,s)=>s).filter(r=>x[l[r].question_id]===void 0);if(!e.length){f("ไม่มีข้อที่ยังไม่ได้ตอบให้เปลี่ยน","warning");return}const n=document.createElement("div");n.className="fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4",n.innerHTML=`
    <div class="bg-white rounded-3xl p-5 w-full max-w-xs shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">เลือกข้อที่ต้องการเปลี่ยน</p>
      <p class="text-[11px] text-gray-500 mb-3">เลือกได้เฉพาะข้อที่ยังไม่ได้ตอบ ระบบจะสุ่มข้อใหม่ให้</p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${e.map(r=>`<button class="replace-question-pick w-10 h-10 rounded-xl bg-violet-50 border border-violet-200 text-violet-700 font-bold text-xs" data-idx="${r}">${r+1}</button>`).join("")}
      </div>
      <button id="replace-question-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `,document.body.appendChild(n),n.querySelector("#replace-question-cancel").addEventListener("click",()=>n.remove()),n.querySelectorAll(".replace-question-pick").forEach(r=>r.addEventListener("click",async()=>{const s=parseInt(r.dataset.idx,10);n.remove();const i=l[s].question_id;await S(t?"choose_any":"replace_question",i,t?"replace_question":null)&&j(s)}))}function _t(t=!1){const e=l[_],n=document.createElement("div");n.className="fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4",n.innerHTML=`
    <form class="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">🙋 ถามครู</p>
      <p class="text-[11px] text-gray-500 mb-3">ส่งคำถามเกี่ยวกับข้อนี้ให้ครูผู้สอน ครูจะตอบกลับในหน้าสอบนี้</p>
      <p class="text-xs text-gray-600 rounded-xl bg-gray-50 p-3 mb-3 line-clamp-3">ข้อ ${_+1}: ${g(e.question_text)}</p>
      <textarea name="message" maxlength="500" required rows="3" class="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-violet-400" placeholder="พิมพ์คำถามของคุณ (ไม่เกิน 500 ตัวอักษร)"></textarea>
      <div class="flex gap-2 mt-3">
        <button type="button" class="ask-teacher-cancel flex-1 py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
        <button type="submit" class="flex-1 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold">ส่งคำถาม</button>
      </div>
    </form>`,document.body.appendChild(n),n.querySelector(".ask-teacher-cancel").addEventListener("click",()=>n.remove()),n.querySelector("form").addEventListener("submit",async r=>{r.preventDefault();const s=n.querySelector('[type="submit"]');s.disabled=!0,s.textContent="กำลังส่ง...";try{const i=await rt(a.id,H,e.question_id,n.querySelector("textarea").value.trim(),t);n.remove(),y=i??y,ie(),f("ส่งคำถามถึงครูแล้ว รอคำตอบได้ในหน้าสอบนี้","success"),pe()}catch(i){s.disabled=!1,s.textContent="ส่งคำถาม",f("ส่งคำถามไม่สำเร็จ: "+I(i),"error")}})}async function pe(){if(!(!(a!=null&&a.id)||a.status!=="in_progress"))try{const t=await it(a.id);for(const e of t)e.response&&!le.has(e.id)&&(le.add(e.id),ht(e.response))}catch{}}function ht(t){const e=document.createElement("div");e.className="fixed inset-0 z-[99] bg-black/50 flex items-center justify-center p-4",e.innerHTML=`<div class="bg-white rounded-3xl p-5 w-full max-w-sm shadow-2xl"><p class="font-bold text-violet-700 mb-2">💬 ครูตอบคำถามแล้ว</p><p class="text-sm text-gray-700 whitespace-pre-wrap">${g(t)}</p><button class="mt-4 w-full rounded-xl bg-violet-600 py-2 text-sm font-bold text-white">รับทราบ</button></div>`,document.body.appendChild(e),e.querySelector("button").addEventListener("click",()=>e.remove())}function yt(t=!1){const e=l.map((r,s)=>s).filter(r=>!!l[r].hint_available&&x[l[r].question_id]===void 0);if(!e.length){f("ไม่มีข้อที่ยังไม่ตอบและมีคำใบ้จากครู","warning");return}const n=document.createElement("div");n.className="fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4",n.innerHTML=`
    <div class="bg-white rounded-3xl p-5 w-full max-w-xs shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-1">เลือกข้อเพื่อเปิดคำใบ้</p>
      <p class="text-[11px] text-gray-500 mb-3">เลือกได้เฉพาะข้อที่ยังไม่ได้ตอบ</p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${e.map(r=>`<button class="hint-pick w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 font-bold text-xs" data-idx="${r}">${r+1}</button>`).join("")}
      </div>
      <button id="hint-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `,document.body.appendChild(n),n.querySelector("#hint-cancel").addEventListener("click",()=>n.remove()),n.querySelectorAll(".hint-pick").forEach(r=>r.addEventListener("click",async()=>{const s=parseInt(r.dataset.idx,10);n.remove(),j(s),await S(t?"choose_any":"teacher_hint",l[s].question_id,t?"teacher_hint":null)}))}function vt(t=!1){const e=l.map((r,s)=>s).filter(r=>T[l[r].question_id]===!1&&!re.has(l[r].question_id));if(!e.length){f("ยังไม่มีข้อที่ตอบผิดให้แก้ไข","warning");return}const n=document.createElement("div");n.className="fixed inset-0 z-[98] bg-black/40 flex items-center justify-center p-4",n.innerHTML=`
    <div class="bg-white rounded-3xl p-5 w-full max-w-xs shadow-2xl">
      <p class="font-bold text-gray-800 text-sm mb-3">เลือกข้อที่จะแก้ไข</p>
      <div class="flex flex-wrap gap-2 mb-4">
        ${e.map(r=>`<button class="fix-pick w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-red-600 font-bold text-xs" data-idx="${r}">${r+1}</button>`).join("")}
      </div>
      <button id="fix-cancel" class="w-full py-2 rounded-xl border border-gray-200 text-gray-500 text-xs font-semibold">ยกเลิก</button>
    </div>
  `,document.body.appendChild(n),n.querySelector("#fix-cancel").addEventListener("click",()=>n.remove()),n.querySelectorAll(".fix-pick").forEach(r=>r.addEventListener("click",async()=>{const s=parseInt(r.dataset.idx,10);n.remove(),await S(t?"choose_any":"fix_wrong",l[s].question_id,t?"fix_wrong":null),j(s)}))}async function S(t,e,n=null){var r;try{const s=n??t,i=await nt(a.id,H,t,e,n);if(!(i!=null&&i.ok))return f((i==null?void 0:i.message)??"ใช้โบนัสไม่สำเร็จ","warning"),!1;if(y=i.bonus_inventory??y,s==="replace_question"){const c=l.findIndex(h=>h.question_id===e);if(c<0||!i.replacement_question)throw new Error("ไม่พบข้อใหม่ที่ระบบสุ่มให้");l[c]=i.replacement_question}if(s==="fifty_fifty"&&i.eliminated_indices&&(me[e]=i.eliminated_indices),(s==="fix_wrong"||s==="retry_answer")&&re.add(e),s==="extra_time"&&i.new_time_remaining_sec!=null&&(X+=3e4,ue()),s==="reveal_answer"&&i.revealed_index!=null&&(x[e]=i.revealed_index,T[e]=!0),s==="teacher_hint"){G[e]=i.message||((r=l.find(h=>h.question_id===e))==null?void 0:r.hint)||"";const c=l.find(h=>h.question_id===e);c&&(c.hint=G[e])}return ie(),$(),z(),f("ใช้โบนัสสำเร็จ","success"),!0}catch(s){return f("ใช้โบนัสไม่สำเร็จ: "+I(s),"error"),!1}}function wt(){clearTimeout(ee),ee=setTimeout(ne,800)}async function ne(){if(!a||a.status!=="in_progress"||!H||(document.hasFocus()||await Ge("focus_lost"),!a||a.status!=="in_progress"))return;const t=Math.max(0,Math.round((X-Date.now())/1e3));try{await at(a.id,H,R?null:x,t)&&(Xe(),a.status="submitted",await ae(document.getElementById("quiz-root")))}catch(e){console.warn("quiz heartbeat failed",e)}}function Ne(){ue(),Z=setInterval(()=>{const t=Math.max(0,Math.round((X-Date.now())/1e3));ue(t),t<=0&&(clearInterval(Z),Ve())},1e3)}function ue(t){const e=t??Math.max(0,Math.round((X-Date.now())/1e3)),n=Math.floor(e/60).toString().padStart(2,"0"),r=(e%60).toString().padStart(2,"0"),s=document.getElementById("quiz-timer");s&&(s.textContent=`${n}:${r}`)}function qt(){document.addEventListener("visibilitychange",Oe),document.addEventListener("fullscreenchange",De),window.addEventListener("blur",Fe),window.addEventListener("focus",Re),Pe()}function Qe(){var t;document.removeEventListener("visibilitychange",Oe),document.removeEventListener("fullscreenchange",De),window.removeEventListener("blur",Fe),window.removeEventListener("focus",Re),se(),kt(),document.fullscreenElement&&((t=document.exitFullscreen)==null||t.call(document).catch(()=>{}))}async function Pe(){try{"wakeLock"in navigator&&(a==null?void 0:a.status)==="in_progress"&&(L=await navigator.wakeLock.request("screen"),L.addEventListener("release",()=>{L=null}))}catch{}}function kt(){L==null||L.release().catch(()=>{}),L=null}function Oe(){document.hidden?fe("visibility_change"):(se(),(a==null?void 0:a.status)==="in_progress"&&Pe())}function De(){document.fullscreenElement?se():(a==null?void 0:a.status)==="in_progress"&&fe("fullscreen_exit")}function Fe(){fe("focus_lost")}function Re(){se()}const $t=2500;function fe(t){C||(C=setTimeout(()=>{C=null,Ge(t)},$t))}function se(){C&&(clearTimeout(C),C=null)}let ke=0;async function Ge(t){if(!a||a.status!=="in_progress")return;const e=Date.now();if(!(e-ke<3e3)){ke=e;try{const n=await We(a.id,t);n.terminated?(Xe(),a.status="terminated_violation",je(document.getElementById("quiz-root"))):Et(n.violation_count)}catch(n){console.warn("report violation failed",n)}}}function Et(t){var n;(n=document.getElementById("quiz-violation-modal"))==null||n.remove();const e=document.createElement("div");e.id="quiz-violation-modal",e.className="fixed inset-0 z-[99] bg-black/60 flex items-center justify-center p-4",e.innerHTML=`
    <div class="bg-white rounded-3xl overflow-hidden max-w-sm shadow-2xl text-center">
      <div class="h-2 bg-gradient-to-r from-red-500 via-rose-500 to-red-600"></div>
      <div class="p-6">
        <div class="mx-auto mb-4 w-16 h-16 rounded-full bg-red-50 border-2 border-red-100 flex items-center justify-center animate-pulse">
          <span class="text-3xl">⚠️</span>
        </div>
        <p class="font-bold text-red-600 text-lg mb-2">ตรวจพบว่าออกนอกหน้าสอบ! (ครั้งที่ ${t}/2)</p>
        <p class="text-sm text-gray-600 mb-5">หากออกนอกหน้าสอบอีกครั้ง ระบบจะ<strong class="text-red-600">ส่งคำตอบอัตโนมัติและล็อกไม่ให้ทำต่อ</strong></p>
        <button id="quiz-violation-ack" class="w-full py-3 rounded-2xl text-white font-bold text-sm shadow-lg"
          style="background:linear-gradient(135deg,#ef4444,#dc2626);box-shadow:0 4px 14px rgba(239,68,68,0.4)">รับทราบ</button>
      </div>
    </div>
  `,document.body.appendChild(e),e.querySelector("#quiz-violation-ack").addEventListener("click",()=>e.remove())}async function zt(){const t=l.length-Object.keys(x).length;await Le({title:t>0?`ยังเหลือ ${t} ข้อที่ยังไม่ได้ตอบ`:"ยืนยันส่งคำตอบ?",message:t>0?"ต้องการส่งคำตอบเลยหรือไม่?":"เมื่อส่งแล้วจะแก้ไขคำตอบไม่ได้อีก",confirmText:"ส่งคำตอบ"})&&await Ve()}async function Ve(){if(oe)return;oe=!0,clearInterval(Z),clearInterval(W),clearInterval(te),clearTimeout(ee);const t=document.getElementById("btn-submit");t&&A(t,!0),await ne().catch(()=>{});try{await Ze(a.id),Qe(),a.status="submitted",await ae(document.getElementById("quiz-root"))}catch(e){f("ส่งคำตอบไม่สำเร็จ: "+I(e),"error"),oe=!1,t&&A(t,!1,"ส่งคำตอบ"),Ne(),W=setInterval(ne,15e3),te=setInterval(pe,5e3)}}function Xe(){clearInterval(Z),clearInterval(W),clearInterval(te),clearInterval(B),B=null,clearTimeout(ee),Qe()}async function ae(t){var K,Q,P,O,D;let e;try{e=await Me(a.id)}catch{t.innerHTML=Y("🚫","ไม่พบผลสอบ","แบบทดสอบนี้อาจถูกลบไปแล้ว กรุณาติดต่อครูผู้สอน");return}a=e;const n=e.quizzes,r=(n==null?void 0:n.review_policy)??"total_only",s=e.score_pct??0,i=await st(a.id).catch(()=>null),c=i&&i.total_participants>1?`<p class="text-sm text-indigo-100 mt-2">🏆 อันดับที่ ${i.my_rank} จาก ${i.total_participants} คน</p>`:"";let h="",v="";if((n==null?void 0:n.max_attempts)>1){const[d,o]=await Promise.all([Se(e.quiz_id,e.student_id).catch(()=>[]),Ke(e.quiz_id,e.student_id).catch(()=>null)]),u=n.attempt_scoring_mode??"last",m=u==="highest"?(K=d.reduce((b,J)=>(J.score_pct??0)>((b==null?void 0:b.score_pct)??-1)?J:b,null))==null?void 0:K.attempt_number:u==="first"?(Q=d[0])==null?void 0:Q.attempt_number:(P=d[d.length-1])==null?void 0:P.attempt_number,w={first:"ครั้งแรก",last:"ครั้งล่าสุด",highest:"คะแนนสูงสุด"}[u]??u,k=Math.max(0,n.max_attempts-d.length);h=`
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div class="flex items-center justify-between mb-3">
          <p class="text-xs font-bold text-gray-500">สรุปคะแนนทุกครั้ง</p>
          <p class="text-xs font-bold ${k>0&&!o?"text-indigo-600":"text-gray-400"}">เหลือสิทธิ์ ${k}/${n.max_attempts} ครั้ง</p>
        </div>
        <div class="space-y-1.5">
          ${d.map(b=>`
            <div class="flex items-center justify-between text-sm ${b.attempt_number===m?"font-bold text-indigo-700":"text-gray-500"}">
              <span>ครั้งที่ ${b.attempt_number}${b.status==="terminated_violation"?" (ถูกล็อก)":""}${b.attempt_number===m?" ⭐":""}</span>
              <span>${b.score_pct!=null?b.score_pct.toFixed(1)+"%":"—"}</span>
            </div>`).join("")}
        </div>
        <p class="text-[11px] text-gray-400 mt-3">⭐ = คะแนนที่ใช้บันทึกจริง (ตามที่ครูตั้งไว้: ${w})</p>
      </div>`,o?v=`
      <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
        <p class="text-sm font-bold text-emerald-700">✅ ยืนยันบันทึกคะแนนสอบขั้นสุดท้ายแล้ว</p>
        <p class="text-xs text-emerald-600 mt-1">คะแนนถูกบันทึกเข้าสมุดคะแนนแล้ว — ทำแบบทดสอบนี้ซ้ำอีกไม่ได้แล้ว</p>
      </div>`:k>0?v=`
      <p class="text-[11px] text-gray-400 text-center">⚠️ คะแนนยังไม่เข้าสมุดคะแนนจนกว่าจะกด "ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย"</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button id="btn-quiz-retake" class="py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow">ทำอีกครั้ง (เหลือ ${k} สิทธิ์)</button>
        <button id="btn-quiz-finalize" class="py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50">ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย</button>
      </div>`:v=`
      <p class="text-[11px] text-gray-400 text-center">⚠️ คะแนนยังไม่เข้าสมุดคะแนนจนกว่าจะกดยืนยัน</p>
      <button id="btn-quiz-finalize" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow">ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย</button>`}let N="";r!=="total_only"&&(N='<div class="space-y-3 mt-5">'+(await Ie(a.id).catch(()=>[])).map((o,u)=>{const m=o.is_correct,w=m===!0?"border-emerald-200":m===!1?"border-red-200":"border-gray-100",k=m===!0?'<span class="text-xs font-bold text-emerald-700">✓ ถูก</span>':m===!1?'<span class="text-xs font-bold text-red-600">✗ ผิด</span>':"",b=r==="full_review"?`<ul class="mt-2 space-y-1">${o.choices.map((J,be)=>{const ge=o.choice_perm?o.choice_perm[be]:be,_e=e.answers[o.question_id]===ge,he=o.correct_choice_index===ge;return`<li class="text-xs ${he?"text-emerald-700 font-bold":_e?"text-red-600 font-bold":"text-gray-500"}">${he?"✓":_e?"✗":"○"} ${g(J)}</li>`}).join("")}</ul>
          ${o.explanation?`<p class="text-xs text-gray-500 mt-2 italic">💡 ${g(o.explanation)}</p>`:""}`:"";return`
        <div class="bg-white rounded-2xl border ${w} p-4">
          <div class="flex items-start justify-between gap-2 mb-1">
            <p class="text-xs text-gray-400">ข้อ ${u+1}</p>
            ${k}
          </div>
          <p class="text-sm font-semibold text-gray-800">${g(o.question_text)}</p>
          ${b}
        </div>`}).join("")+"</div>"),t.innerHTML=`
    <div class="max-w-2xl mx-auto space-y-4">
      <div class="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-3xl p-8 text-center text-white shadow-lg">
        <p class="text-sm text-indigo-100 mb-1">ส่งคำตอบเรียบร้อยแล้ว</p>
        <p class="text-5xl font-extrabold">${s.toFixed(1)}%</p>
        ${c}
      </div>
      ${h}
      ${v}
      ${N}
      <button id="btn-back-overview" class="w-full py-3 rounded-2xl border border-gray-200 text-gray-600 font-bold text-sm hover:bg-gray-50">← กลับหน้าภาพรวม</button>
    </div>
  `,document.getElementById("btn-back-overview").addEventListener("click",()=>{window.location.href="student.html"}),(O=document.getElementById("btn-quiz-retake"))==null||O.addEventListener("click",async d=>{const o=d.currentTarget,u=o.textContent;A(o,!0);try{const m=await Je(e.quiz_id);window.location.href=`quiz-exam.html?attempt=${m.id}`}catch(m){f("เริ่มรอบใหม่ไม่สำเร็จ: "+I(m),"error"),A(o,!1,u)}}),(D=document.getElementById("btn-quiz-finalize"))==null||D.addEventListener("click",async d=>{const o=d.currentTarget;if(await Le({title:"ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย?",message:"คะแนนจะถูกบันทึกเข้าสมุดคะแนนจริงตอนนี้ และหลังยืนยันแล้วจะไม่สามารถกลับเข้ามาทำแบบทดสอบนี้ได้อีก",confirmText:"ยืนยันจบการสอบ"})){A(o,!0);try{await Ye(e.quiz_id),await ae(t)}catch(m){f("ยืนยันไม่สำเร็จ: "+I(m),"error"),A(o,!1,"ยืนยันบันทึกคะแนนสอบขั้นสุดท้าย")}}}),r!=="total_only"&&Te(t);const U=s>=80?"high":s>=50?"mid":null;U&&Ee().then(()=>ze(U)).catch(()=>{})}async function Lt(){const{data:{session:t}}=await p.auth.getSession();if(!t){window.location.replace("student-login.html");return}const{data:e}=await p.from("profiles").select("role").eq("id",t.user.id).single();if((e==null?void 0:e.role)!=="student"){window.location.replace("student-login.html");return}const n=new URLSearchParams(window.location.search).get("attempt");if(!n){document.getElementById("quiz-root").innerHTML='<p class="text-center py-20 text-gray-400">ไม่พบแบบทดสอบที่ต้องการเข้าถึง</p>';return}await ot(n)}Lt();
