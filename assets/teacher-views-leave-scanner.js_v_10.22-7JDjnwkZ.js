import{b as U,dL as W,bx as Y,cL as G,dM as Z,dN as J}from"./api-BBfYwJPH.js";import{r as K}from"./leave-monitor.js_v_10.18-CyKY63yJ.js";import{f as X}from"./leave-time-CrS9gT63.js";import{a as E,g as N}from"./ui-Ck_7cEHY.js";import{setActiveNav as O,setTitle as F,setContent as ee,_htmlEsc as k}from"./teacher-views-utils-D371uHs7.js";import{s as te}from"./supabase-BV-W2lsh.js";import{g as ne,p as ae,b as re,r as se}from"./prayer-face-PNORpe1F.js";import{i as H}from"./scan-methods-_XCMfEFx.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";let w=null,C=null,B=!1,T=null,y=null;function oe(e,t,{qrEnabled:n=!0}={}){T==null||T();let i=!0,c=!1,s=null,$=null,I=!1;const M=new Map,b=new Map;let u=[];const g=document.getElementById("leave-face-overlays"),l=document.getElementById("leave-face-status");if(!e||!g||!t)return;g.classList.remove("hidden"),l&&(l.textContent="กำลังเตรียมระบบตรวจจับใบหน้า…",l.classList.remove("hidden"));const f=(L,h)=>{let _=0,o=0,r=0;for(let m=0;m<Math.min(L.length,h.length);m++){const S=Number(L[m]),d=Number(h[m]);_+=S*d,o+=S*S,r+=d*d}return o&&r?_/Math.sqrt(o*r):0};T=()=>{i=!1,s&&clearTimeout(s),u=[],M.clear(),b.clear(),g.replaceChildren(),g.classList.add("hidden"),l==null||l.classList.add("hidden"),T=null};const a=async()=>{if(!(!i||!e.isConnected)){if(B||c){s=setTimeout(a,350);return}c=!0;try{if($||($=await ne({onProgress:d=>{i&&l&&(l.textContent=d)}})),!i)return;if(!I){if(await ae(d=>{i&&l&&(l.textContent=d)}),!i)return;I=!0}const L=await re($,e);if(!i)return;const h=Date.now(),_=[],o=new Map,r=[];if(L.forEach((d,p)=>{const x=u.find(v=>h-v.checkedAt<1400&&f(d.embedding,v.embedding)>=.94);x?(o.set(p,x.result),r.push(x)):_.push({face:d,index:p})}),_.length){const{data:d,error:p}=await te.rpc("prayer_face_match_room_leave_scan_batch",{p_embeddings:_.map(x=>x.face.embedding),p_academic_year:t.academicYear,p_semester:t.semester});if(p)throw p;for(const x of d||[]){const v=_[Number(x.face_index)];v&&(o.set(v.index,x),r.push({embedding:[...v.face.embedding],result:x,checkedAt:h}))}}const m=L.map((d,p)=>{const x=o.get(p);return{...d,matchResult:x,student:x!=null&&x.matched?{...x.student,similarity:x.similarity}:void 0}});u=r,se(g,m,e),l&&(l.textContent=n?L.length?"กำลังตรวจใบหน้าพร้อมกับสแกน QR Code":"กำลังค้นหาใบหน้า · สแกน QR Code ได้พร้อมกัน":L.length?"กำลังตรวจใบหน้า":"กำลังค้นหาใบหน้า · หันหน้าเข้ากล้อง");const S=new Set;for(const d of m){const p=d.student;if(!p)continue;S.add(p.id);const x=b.get(p.id),v=x&&h-x.seenAt<3500?x.count+1:1;b.set(p.id,{count:v,seenAt:h,student:p})}for(const[d,p]of b)(!S.has(d)||h-p.seenAt>=3500)&&b.delete(d);if(!B){const d=m.find(({student:p})=>{if(!p)return!1;const x=b.get(p.id);return(x==null?void 0:x.count)>=2&&h-(M.get(p.id)||0)>=4500});d&&(M.set(d.student.id,h),l&&(l.textContent=`พบ ${d.student.full_name} · กำลังตรวจสอบใบอนุญาต`),R(d.student.student_code))}}catch(L){i&&l&&(l.textContent=`ตรวจจับใบหน้าไม่ได้ · ${L.message||"ลองจัดแสงและหันหน้าตรง"}`)}finally{c=!1,i&&(s=setTimeout(a,900))}}};a()}const A=`
  <svg aria-hidden="true" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 4.5 13 3H8L6.5 4.5H4A2.5 2.5 0 0 0 1.5 7v10A2.5 2.5 0 0 0 4 19.5h16A2.5 2.5 0 0 0 22.5 17V7A2.5 2.5 0 0 0 20 4.5h-5.5Z"/>
    <circle cx="12" cy="12" r="4"/>
  </svg>
`;function V(){try{const e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),n=e.createGain();t.connect(n),n.connect(e.destination),t.type="sine",t.frequency.setValueAtTime(880,e.currentTime),n.gain.setValueAtTime(.1,e.currentTime),n.gain.exponentialRampToValueAtTime(.01,e.currentTime+.15),t.start(e.currentTime),t.stop(e.currentTime+.15)}catch(e){console.warn("Play audio failed:",e)}}function P(){try{const e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),n=e.createGain();t.connect(n),n.connect(e.destination),t.type="sawtooth",t.frequency.setValueAtTime(150,e.currentTime),n.gain.setValueAtTime(.15,e.currentTime),n.gain.exponentialRampToValueAtTime(.01,e.currentTime+.4),t.start(e.currentTime),t.stop(e.currentTime+.4)}catch(e){console.warn("Play audio failed:",e)}}function ie(){try{w!=null&&w.pause&&w.pause(!0)}catch(e){console.warn("Pause scanner error:",e)}}function de(){try{w!=null&&w.resume&&w.resume()}catch(e){console.warn("Resume scanner error:",e)}}function q({resume:e=!0}={}){const t=document.getElementById("leave-scan-modal");t&&t.remove(),C&&(clearInterval(C),C=null),B=!1,e&&de()}function j(e,{tone:t="indigo",maxWidth:n="max-w-md"}={}){var s;(s=document.getElementById("leave-scan-modal"))==null||s.remove();const i={indigo:"border-indigo-100",emerald:"border-emerald-100",red:"border-red-100",amber:"border-amber-100"}[t]||"border-gray-100",c=document.createElement("div");return c.id="leave-scan-modal",c.className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/65 p-4 animate-fade",c.innerHTML=`
    <div class="w-full ${n} max-h-[92vh] overflow-y-auto rounded-3xl bg-white border ${i} shadow-2xl">
      ${e}
    </div>
  `,document.body.appendChild(c),c}function le(e){j(`
    <div class="p-6 text-center space-y-4">
      <div class="mx-auto w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
        <svg class="animate-spin h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="none">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
        </svg>
      </div>
      <div>
        <h4 class="font-extrabold text-gray-800 text-lg">กำลังตรวจสอบใบอนุญาต</h4>
        <p class="text-xs text-gray-400 mt-1">รหัสนักเรียน <span class="font-mono font-bold text-gray-600">${k(e)}</span></p>
      </div>
    </div>
  `)}async function ce(e){var i,c;let t=null;try{t=await Y(e)}catch(s){console.warn("getStudentByCode error:",s)}const n=j(`
    <div class="p-6 text-center space-y-5">
      <div class="mx-auto w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center text-4xl">🔴</div>
      <div class="space-y-1">
        <h4 class="font-extrabold text-red-700 text-lg">ไม่พบใบอนุญาตออกนอกห้องเรียน</h4>
        <p class="text-xs text-red-500 leading-relaxed">
          ${t?`<strong>${k(t.full_name)}</strong> (<span class="font-mono">${k(e)}</span>) ยังไม่ได้รับการอนุมัติ หรือเดินทางกลับเข้าห้องเรียนแล้ว`:`นักเรียนรหัส <strong class="font-mono text-sm">${k(e)}</strong> ยังไม่ได้รับการอนุมัติ หรือเดินทางกลับเข้าห้องเรียนแล้ว`}
        </p>
      </div>
      ${t?`
        <button id="btn-leave-scan-issue-new" type="button" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition">
          🚪 ออกใบอนุญาตใหม่ให้นักเรียนคนนี้
        </button>
      `:""}
      <button id="btn-leave-scan-next" type="button" class="w-full py-3 rounded-2xl bg-gray-900 hover:bg-gray-950 text-white text-xs font-bold shadow-md transition">
        สแกนใหม่
      </button>
    </div>
  `,{tone:"red"});(i=n.querySelector("#btn-leave-scan-next"))==null||i.addEventListener("click",()=>q()),(c=n.querySelector("#btn-leave-scan-issue-new"))==null||c.addEventListener("click",()=>{q({resume:!1}),ue(t)})}function ue(e){const t=["🚽 ไปห้องน้ำ","💊 ไปห้องพยาบาล","🏢 ไปฝ่ายปกครอง/ธุรการ","✏️ อื่นๆ"],n=[5,10,15,30];let i=t[0],c=10;const s=j(`
    <div class="p-5 sm:p-6 space-y-4">
      <div class="flex items-center justify-between border-b border-gray-100 pb-3">
        <h3 class="font-bold text-gray-800 text-sm">🚪 ออกใบอนุญาตออกนอกห้องเรียน</h3>
        <button id="btn-issue-leave-close" class="text-gray-400 hover:text-gray-700 text-lg">✕</button>
      </div>
      <div class="rounded-2xl border border-indigo-100 bg-indigo-50 px-3 py-2 text-[11px] text-indigo-700 leading-relaxed">
        ใช้สำหรับกรณีนักเรียนมาขอออกห้องกับครูท่านอื่นที่ไม่ใช่ครูผู้สอนคาบนี้ (เช่น ครูเวร) — จะไม่นับรวมในโควต้าจำนวนคนออกพร้อมกันของห้องเรียนใด แต่จะนับรวมในโควต้ารายสัปดาห์ของนักเรียนตามปกติ
      </div>

      <div class="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
        <div class="w-12 h-16 rounded-xl overflow-hidden bg-gray-150 border border-gray-250 flex-shrink-0">
          ${e.image_url?`<img src="${k(e.image_url)}" class="w-full h-full object-cover" />`:'<div class="w-full h-full flex items-center justify-center text-xl font-bold text-gray-400 bg-gray-200">👤</div>'}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">นักเรียนผู้ขออนุญาต</p>
          <h4 class="font-extrabold text-gray-800 text-sm truncate mt-0.5">${k(e.full_name)}</h4>
          <p class="text-[11px] text-gray-400 font-mono">${k(e.student_code)}</p>
        </div>
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">1. เหตุผลของการขออนุญาต</label>
        <div class="grid grid-cols-2 gap-2">
          ${t.map((u,g)=>`
            <button class="btn-issue-reason text-xs font-semibold px-3 py-2 border rounded-xl transition text-center
              ${g===0?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-gray-400"}"
              data-reason="${u}">${u}
            </button>
          `).join("")}
        </div>
        <input type="text" id="input-issue-custom-reason" class="hidden w-full border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500" placeholder="กรุณาระบุเหตุผลการขออนุญาต..." />
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">2. ระยะเวลาที่อนุญาต</label>
        <div class="grid grid-cols-5 gap-1.5">
          ${n.map(u=>`
            <button class="btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl transition text-center
              ${u===10?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-600 border-gray-200 hover:border-gray-400"}"
              data-duration="${u}">${u} น.
            </button>
          `).join("")}
          <button class="btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl transition text-center bg-white text-gray-600 border-gray-200 hover:border-gray-400"
            data-duration="custom">ระบุเอง...
          </button>
        </div>
        <div id="div-issue-custom-duration" class="hidden flex items-center gap-2 mt-2">
          <input type="number" id="input-issue-custom-duration" min="1" max="180" class="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500" placeholder="ระบุนาที (เช่น 20)..." />
          <span class="text-xs text-gray-500 font-medium">นาที</span>
        </div>
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-bold text-gray-400 uppercase tracking-wider">3. รหัสครูผู้ออกใบอนุญาต</label>
        <input type="text" id="input-issuer-teacher-code" class="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm font-mono focus:outline-none focus:border-indigo-500" placeholder="กรอกรหัสครู 4 หลักของท่าน..." />
        <p class="text-[10px] text-gray-400">ใช้ยืนยันตัวตนครูผู้ออกใบอนุญาตจริง (ไม่จำเป็นต้องเป็นครูผู้สอนคาบนี้)</p>
      </div>

      <button id="btn-issue-leave-submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all">
        🚪 อนุมัติให้ออกนอกห้อง
      </button>
    </div>
  `,{tone:"indigo",maxWidth:"max-w-sm"}),$=s.querySelector("#input-issue-custom-reason");s.querySelectorAll(".btn-issue-reason").forEach(u=>{u.addEventListener("click",()=>{s.querySelectorAll(".btn-issue-reason").forEach(g=>{g.className="btn-issue-reason text-xs font-semibold px-3 py-2 border rounded-xl bg-white text-gray-600 border-gray-200 hover:border-gray-400 text-center"}),u.className="btn-issue-reason text-xs font-semibold px-3 py-2 border rounded-xl bg-indigo-600 text-white border-indigo-600 text-center",i=u.dataset.reason,i==="✏️ อื่นๆ"?($.classList.remove("hidden"),$.focus()):$.classList.add("hidden")})});const I=s.querySelector("#div-issue-custom-duration"),M=s.querySelector("#input-issue-custom-duration");s.querySelectorAll(".btn-issue-duration").forEach(u=>{u.addEventListener("click",()=>{s.querySelectorAll(".btn-issue-duration").forEach(l=>{l.className="btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl bg-white text-gray-600 border-gray-200 hover:border-gray-400 text-center"}),u.className="btn-issue-duration text-[11px] font-semibold py-2 border rounded-xl bg-indigo-600 text-white border-indigo-600 text-center";const g=u.dataset.duration;g==="custom"?(I.classList.remove("hidden"),M.focus()):(I.classList.add("hidden"),c=parseInt(g))})}),s.querySelector("#btn-issue-leave-close").addEventListener("click",()=>q());const b=s.querySelector("#btn-issue-leave-submit");b.addEventListener("click",async()=>{if(b.disabled)return;let u=i;if(i==="✏️ อื่นๆ"&&(u=$.value.trim(),!u)){E("กรุณาระบุเหตุผลในการขออนุญาต","warning");return}let g=c;const l=s.querySelector(".btn-issue-duration.bg-indigo-600");if(l&&l.dataset.duration==="custom"){const a=parseInt(M.value.trim());if(isNaN(a)||a<=0){E("กรุณาระบุระยะเวลากรอกเป็นจำนวนนาทีที่ถูกต้อง (มากกว่า 0)","warning");return}g=a}const f=s.querySelector("#input-issuer-teacher-code").value.trim();if(!f){E("กรุณากรอกรหัสครูผู้ออกใบอนุญาต","warning");return}try{b.disabled=!0,b.textContent="กำลังตรวจสอบรหัสครู...",b.classList.add("opacity-70","cursor-not-allowed");const a=await Z(f);if(!a){E("ไม่พบรหัสครูนี้ในระบบ กรุณาตรวจสอบอีกครั้ง","error"),b.disabled=!1,b.textContent="🚪 อนุมัติให้ออกนอกห้อง",b.classList.remove("opacity-70","cursor-not-allowed");return}b.textContent="กำลังบันทึก...",await J(e.id,a.id,u,g),V(),E(`ออกใบอนุญาตให้ ${e.full_name} เรียบร้อย โดย ${a.full_name}`,"success"),R(e.student_code)}catch(a){P(),E("บันทึกไม่สำเร็จ: "+N(a),"error"),b.disabled=!1,b.textContent="🚪 อนุมัติให้ออกนอกห้อง",b.classList.remove("opacity-70","cursor-not-allowed")}})}function xe(e){var n;(n=j(`
    <div class="p-6 text-center space-y-5">
      <div class="mx-auto w-16 h-16 rounded-3xl bg-red-50 flex items-center justify-center text-4xl">⚠️</div>
      <div class="space-y-1">
        <h4 class="font-extrabold text-red-700 text-lg">ตรวจสอบไม่สำเร็จ</h4>
        <p class="text-xs text-red-500 leading-relaxed">${k(e)}</p>
      </div>
      <button id="btn-leave-scan-next" type="button" class="w-full py-3 rounded-2xl bg-gray-900 hover:bg-gray-950 text-white text-xs font-bold shadow-md transition">
        สแกนใหม่
      </button>
    </div>
  `,{tone:"red"}).querySelector("#btn-leave-scan-next"))==null||n.addEventListener("click",()=>q())}function me(e){var n,i;(i=j(`
    <div class="p-6 text-center space-y-5">
      <div class="mx-auto w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center text-4xl">🟢</div>
      <div class="space-y-1">
        <h4 class="font-extrabold text-emerald-700 text-lg">บันทึกส่งกลับห้องเรียบร้อย</h4>
        <p class="text-xs text-emerald-600 leading-relaxed">
          ${k(((n=e.students)==null?void 0:n.full_name)||"นักเรียน")} ได้กลับเข้าห้องเรียนแล้ว พร้อมสแกนคนถัดไป
        </p>
      </div>
      <button id="btn-leave-scan-next" type="button" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition">
        สแกนคนถัดไป
      </button>
    </div>
  `,{tone:"emerald"}).querySelector("#btn-leave-scan-next"))==null||i.addEventListener("click",()=>q())}function be(e){var I,M,b,u,g,l;const t=new Date(e.created_at),n=e.allowed_duration;C&&clearInterval(C);const i=()=>{const f=X(e.created_at,n,new Date),a=f.isOverdue;return{countdown:f,statusTitle:a?"🔴 เกินเวลาอนุญาต":"🟢 อยู่ในเวลาอนุญาต",statusColorCls:a?"bg-red-50 border-red-200 text-red-700":"bg-emerald-50 border-emerald-200 text-emerald-700",timerCls:a?`text-red-600 ${f.isBeyondLimit?"":"animate-pulse"}`:"text-emerald-600",tone:a?"red":"emerald"}},c=i(),s=j(`
    <div class="p-5 sm:p-6 space-y-5">
      <div class="flex items-start justify-between gap-3 border-b border-gray-100 pb-4">
        <span id="leave-scan-status-badge" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${c.statusColorCls}">
          ${c.statusTitle}
        </span>
        <div class="text-right">
          <span id="leave-scan-timer-label" class="text-xs text-gray-400 block">${c.countdown.label}</span>
          <span id="leave-scan-timer-text" class="text-3xl font-black font-mono ${c.timerCls}">${c.countdown.timerText}</span>
        </div>
      </div>

      <div class="flex gap-4">
        <div class="w-20 h-24 rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0 shadow-sm">
          ${(I=e.students)!=null&&I.image_url?`<img src="${k(e.students.image_url)}" class="w-full h-full object-cover" />`:'<div class="w-full h-full flex items-center justify-center text-2xl font-bold text-gray-400">👤</div>'}
        </div>
        <div class="min-w-0 flex-1 space-y-1">
          <p class="text-xs text-gray-400">ข้อมูลนักเรียน</p>
          <h4 class="font-extrabold text-gray-800 text-base truncate">${k(((M=e.students)==null?void 0:M.full_name)||"ไม่ระบุชื่อ")}</h4>
          <p class="text-xs text-gray-500 font-mono">${k(((b=e.students)==null?void 0:b.student_code)||"-")}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 bg-gray-50 rounded-2xl p-4 text-xs">
        <div class="space-y-0.5">
          <span class="text-gray-400 block">ครูผู้อนุมัติ</span>
          <span class="font-bold text-gray-700 block truncate">${k(((u=e.teachers)==null?void 0:u.full_name)||"ไม่ระบุ")}</span>
        </div>
        <div class="space-y-0.5">
          <span class="text-gray-400 block">เหตุผล</span>
          <span class="font-bold text-gray-700 block truncate" title="${k(e.reason)}">${k(e.reason)}</span>
        </div>
        <div class="space-y-0.5">
          <span class="text-gray-400 block">เริ่มออก</span>
          <span class="font-bold text-gray-700 block">${t.toLocaleTimeString("th-TH",{hour:"2-digit",minute:"2-digit"})} น.</span>
        </div>
        <div class="space-y-0.5">
          <span class="text-gray-400 block">ระยะเวลา</span>
          <span class="font-bold text-gray-700 block">${n} นาที</span>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button id="btn-inspector-return" type="button" class="py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition">
          ✅ บันทึกกลับเข้าห้อง
        </button>
        <button id="btn-leave-scan-next" type="button" class="py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs transition">
          สแกนคนถัดไป
        </button>
      </div>
    </div>
  `,{tone:c.tone}),$=()=>{const f=i(),a=s.querySelector("#leave-scan-status-badge"),L=s.querySelector("#leave-scan-timer-label"),h=s.querySelector("#leave-scan-timer-text");a&&(a.className=`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${f.statusColorCls}`,a.textContent=f.statusTitle),L&&(L.textContent=f.countdown.label),h&&(h.className=`text-3xl font-black font-mono ${f.timerCls}`,h.textContent=f.countdown.timerText),f.countdown.isBeyondLimit&&C&&(clearInterval(C),C=null)};(g=s.querySelector("#btn-leave-scan-next"))==null||g.addEventListener("click",()=>q()),(l=s.querySelector("#btn-inspector-return"))==null||l.addEventListener("click",async f=>{const a=f.currentTarget;if(!a.disabled){a.disabled=!0,a.textContent="กำลังบันทึก...",a.classList.add("opacity-70","cursor-not-allowed");try{C&&(clearInterval(C),C=null),await G(e.id,"returned"),E("บันทึกการส่งกลับเข้าห้องเรียบร้อย","success"),me(e)}catch(L){a.disabled=!1,a.textContent="✅ บันทึกกลับเข้าห้อง",a.classList.remove("opacity-70","cursor-not-allowed"),E("บันทึกไม่สำเร็จ: "+N(L),"error")}}}),$(),C=setInterval($,1e3)}async function $e(e){O("student-leave-scanner"),F("ตรวจสอบใบอนุญาตออกนอกห้อง"),D(),ee(`
    <div class="max-w-6xl mx-auto space-y-6 animate-fade pb-12">
      <div class="mb-4">
        <h3 class="text-lg font-bold text-gray-800">📋 ตรวจสอบใบอนุญาตออกนอกห้อง</h3>
        <p class="text-xs text-gray-400 mt-0.5">เปิดกล้องครั้งเดียว ระบบสแกน QR Code และตรวจจับใบหน้าให้พร้อมกันเพื่อตรวจสอบใบอนุญาต</p>
      </div>

      <div class="inline-flex flex-wrap gap-1.5 rounded-2xl bg-gray-100 p-1 border border-gray-200">
        <button id="leave-view-scan-tab" type="button"
          class="px-4 py-2 rounded-xl bg-white text-indigo-700 shadow-sm text-xs font-bold transition flex items-center gap-1.5">
          ${A}
          <span>สแกนใบอนุญาต</span>
        </button>
        <button id="leave-view-monitor-tab" type="button"
          class="px-4 py-2 rounded-xl text-gray-500 hover:text-gray-700 text-xs font-bold transition">
          📊 ติดตามข้อมูล
        </button>
      </div>

      <div id="leave-scanner-panel" class="max-w-xl mx-auto space-y-6">
        <!-- สแกนเนอร์กล้อง & ค้นหาด้วยรหัส -->
        <div class="bg-white border border-gray-200 rounded-3xl p-5 shadow-sm space-y-4">
        <div class="flex items-center justify-between">
          <label class="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider">
            ${A}
            <span id="leave-camera-mode-label">กล้องสแกน QR Code และใบหน้า</span>
          </label>
          <div class="flex items-center gap-2">
            <button id="btn-toggle-scanner" class="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5">
              ${A}
              <span>เปิดกล้อง</span>
            </button>
            <button id="btn-switch-leave-camera" type="button" class="hidden px-3 py-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 rounded-2xl font-bold text-xs transition disabled:opacity-50" aria-label="สลับกล้องหน้าและกล้องหลัง">
              สลับเป็นกล้องหน้า
            </button>
          </div>
        </div>

        <!-- กล่องแสดงภาพกล้อง -->
        <div class="relative aspect-square bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 max-w-sm mx-auto flex items-center justify-center shadow-inner">
          <div id="leave-camera-reader" class="w-full h-full rounded-2xl overflow-hidden"></div>
          
          <!-- Custom Square Viewfinder Overlay -->
          <div id="scanner-viewfinder" class="hidden absolute inset-0 pointer-events-none z-10 flex items-center justify-center overflow-hidden">
            <!-- Dark semi-transparent background -->
            <div class="absolute inset-0 bg-black/35"></div>
            <!-- Viewfinder Frame -->
            <div class="relative w-48 h-48 rounded-3xl border-2 border-white/20 bg-transparent shadow-[0_0_0_9999px_rgba(0,0,0,0.4)] flex items-center justify-center overflow-hidden">
              <!-- Neon Corner Brackets -->
              <div class="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-indigo-400 rounded-tl-md"></div>
              <div class="absolute top-0 right-0 w-5 h-5 border-t-[3px] border-r-[3px] border-indigo-400 rounded-tr-md"></div>
              <div class="absolute bottom-0 left-0 w-5 h-5 border-b-[3px] border-l-[3px] border-indigo-400 rounded-bl-md"></div>
              <div class="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-indigo-400 rounded-br-md"></div>
              <!-- Laser Sweeper Line -->
              <div class="w-full h-[2px] bg-indigo-400 opacity-90 absolute top-0 shadow-[0_0_8px_rgba(129,140,248,0.85)] animate-laser-move"></div>
            </div>
          </div>

          <div id="leave-face-overlays" class="hidden absolute inset-0 z-20 pointer-events-none"></div>
          <div id="leave-face-status" class="hidden absolute bottom-3 left-3 right-3 z-30 pointer-events-none rounded-xl bg-slate-950/75 px-3 py-2 text-center text-xs font-semibold text-white" aria-live="polite"></div>

          <div id="scanner-overlay" class="absolute inset-0 pointer-events-none flex items-center justify-center">
            <p id="scanner-placeholder-text" class="text-xs text-gray-400 text-center px-6">กดปุ่ม "เปิดกล้อง" หรือป้อนรหัสประจำตัวด้านล่างเพื่อตรวจสอบ</p>
          </div>
        </div>

        <style>
          @keyframes laser-sweep {
            0% { top: 0%; opacity: 0.3; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0.3; }
          }
          .animate-laser-move {
            animation: laser-sweep 2.8s infinite ease-in-out;
          }
        </style>

        <!-- ค้นหาแบบแมนนวล (ป้อนรหัส) -->
        <div class="pt-2 border-t border-gray-100 flex gap-2">
          <input type="text" id="input-search-student-code" class="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500" placeholder="ป้อนรหัสประจำตัวนักเรียน..." />
          <button id="btn-search-leave-code" class="px-5 py-2 rounded-xl bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs shadow-md transition-all">
            🔍 ตรวจสอบ
          </button>
        </div>
      </div>

      <!-- พื้นที่แสดงผลลัพธ์การตรวจสอบ -->
      <div id="leave-scan-result" class="hidden">
        <!-- จัดการแสดงผลด้วย _renderScanResult -->
      </div>
      </div>

      <div id="leave-monitor-panel" class="hidden">
        <div id="leave-monitor-widget"></div>
      </div>
    </div>
  `);const t=document.getElementById("input-search-student-code"),n=document.getElementById("btn-search-leave-code"),i=document.getElementById("btn-toggle-scanner"),c=document.getElementById("btn-switch-leave-camera"),s=document.getElementById("scanner-placeholder-text"),$=document.getElementById("leave-view-scan-tab"),I=document.getElementById("leave-view-monitor-tab"),M=document.getElementById("leave-scanner-panel"),b=document.getElementById("leave-monitor-panel"),u=document.getElementById("leave-monitor-widget");let g=null;try{const o=await U(),r=Number((o==null?void 0:o.academicYear)??(o==null?void 0:o.academic_year)),m=Number(o==null?void 0:o.semester);if(!Number.isInteger(r)||!Number.isInteger(m))throw new Error("ไม่พบปีการศึกษา/ภาคเรียนปัจจุบัน");g={academicYear:r,semester:m}}catch(o){E(N(o),"error")}n.addEventListener("click",()=>{const o=t.value.trim();if(!o){E("กรุณากรอกรหัสนักเรียน","warning");return}R(o)}),t.addEventListener("keydown",o=>{if(o.key==="Enter"){const r=t.value.trim();r&&R(r)}});let l=!1,f=!1,a="environment";const L=async o=>{const r=o==="monitor";$.className=r?"px-4 py-2 rounded-xl text-gray-500 hover:text-gray-700 text-xs font-bold transition":"px-4 py-2 rounded-xl bg-white text-indigo-700 shadow-sm text-xs font-bold transition",I.className=r?"px-4 py-2 rounded-xl bg-white text-indigo-700 shadow-sm text-xs font-bold transition":"px-4 py-2 rounded-xl text-gray-500 hover:text-gray-700 text-xs font-bold transition",M.classList.toggle("hidden",r),b.classList.toggle("hidden",!r),r&&(l&&await _(),await K(u,{title:"🚪 ติดตามใบอนุญาตออกนอกห้อง",subtitle:"รายการที่ฉันเป็นผู้อนุญาต พร้อมแดชบอร์ดแนวโน้ม",teacherId:e.id,analyticsDays:14,externalUrl:"public-monitor.html"}))};$.addEventListener("click",()=>L("scan")),I.addEventListener("click",()=>L("monitor")),i.addEventListener("click",async()=>{l?await _():await h()}),c.addEventListener("click",async()=>{if(!l||f)return;if(B){E("รอให้ตรวจสอบรายการปัจจุบันเสร็จก่อน แล้วจึงสลับกล้องได้","warning");return}f=!0,c.disabled=!0;const o=a;a=o==="environment"?"user":"environment",s.textContent=a==="user"?"กำลังเปิดกล้องหน้า…":"กำลังเปิดกล้องหลัง…",s.classList.remove("hidden");try{if(await _({preserveSwitchControl:!0}),!await h())throw new Error("เปิดกล้องที่เลือกไม่สำเร็จ")}catch(r){a=o,await _();const m=await h();E(m?"สลับกล้องไม่สำเร็จ จึงกลับไปใช้กล้องเดิม":N(r),"warning")}finally{f=!1,c.disabled=!1}});async function h(){var o;try{const r=await H("room_leave","qr");let m=await H("room_leave","face");if(!r&&!m)throw new Error("ผู้ดูแลปิดทั้งการสแกน QR Code และใบหน้าสำหรับงานนี้ไว้");const S=document.getElementById("leave-camera-mode-label"),d=a==="user"?"กล้องหน้า":"กล้องหลัง";if(S&&(S.textContent=`${r&&m?"กล้องสแกน QR Code และใบหน้า":r?"กล้องสแกน QR Code":"กล้องสแกนใบหน้า"} · ${d}`),m&&!g){if(!r)throw new Error("โหลดภาคเรียนปัจจุบันไม่สำเร็จ จึงเริ่มสแกนใบหน้าไม่ได้");m=!1,E("ตรวจใบหน้าไม่ได้เพราะโหลดภาคเรียนปัจจุบันไม่สำเร็จ แต่ยังสแกน QR ได้","warning")}s.textContent="กำลังเตรียมกล้อง...";const p=document.getElementById("scanner-viewfinder"),x=document.getElementById("leave-camera-reader");let v;if(r){const Q=await ge();w=new Q("leave-camera-reader"),await w.start({facingMode:a},{fps:25,aspectRatio:1},z=>R(z),()=>{}),v=x.querySelector("video"),p&&p.classList.toggle("hidden",m)}else v=document.createElement("video"),v.autoplay=!0,v.playsInline=!0,v.muted=!0,v.className="h-full w-full object-cover",x.replaceChildren(v),y=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:a},width:{ideal:960},height:{ideal:720}}}),v.srcObject=y,await v.play();return m&&v?oe(v,g,{qrEnabled:r}):m&&E("เปิดกล้องแล้ว แต่ไม่พบภาพวิดีโอสำหรับตรวจใบหน้า","warning"),l=!0,i.innerHTML=`${A}<span>ปิดกล้อง</span>`,i.className="px-3.5 py-2 bg-red-500 hover:bg-red-600 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5",c.textContent=a==="user"?"สลับเป็นกล้องหลัง":"สลับเป็นกล้องหน้า",c.classList.remove("hidden"),s.classList.add("hidden"),!0}catch(r){if(T==null||T(),(o=y==null?void 0:y.getTracks)==null||o.call(y).forEach(m=>m.stop()),y=null,w){try{await w.stop()}catch{}w=null}return console.error(r),E("ไม่สามารถเปิดใช้งานกล้องได้: "+N(r),"error"),s.textContent="ไม่สามารถเปิดกล้องได้: "+N(r),l=!1,i.innerHTML=`${A}<span>เปิดกล้อง</span>`,i.className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5",c.classList.add("hidden"),!1}}async function _({preserveSwitchControl:o=!1}={}){var m,S;T==null||T(),(m=y==null?void 0:y.getTracks)==null||m.call(y).forEach(d=>d.stop()),y=null;const r=w;if(w=null,r){try{await r.stop()}catch(d){console.warn("Stop scanner error:",d)}try{await r.clear()}catch(d){console.warn("Clear scanner error:",d)}}l=!1,o||(i.innerHTML=`${A}<span>เปิดกล้อง</span>`,i.className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5",c.classList.add("hidden"),s.textContent="กล้องถูกปิดใช้งานแล้ว",s.classList.remove("hidden"),(S=document.getElementById("scanner-viewfinder"))==null||S.classList.add("hidden"))}}async function ge(){return window.Html5Qrcode?window.Html5Qrcode:new Promise((e,t)=>{const n=document.createElement("script");n.src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js",n.onload=()=>e(window.Html5Qrcode),n.onerror=()=>t(new Error("ดาวน์โหลดตัวอ่านสแกนเนอร์ไม่สำเร็จ")),document.head.appendChild(n)})}async function R(e){const t=document.getElementById("leave-scan-result");if(t&&!B){B=!0,ie(),t.classList.add("hidden"),t.innerHTML="",le(e);try{const n=await W(e);if(!n){P(),await ce(e);return}V(),be(n)}catch(n){console.error(n),P(),xe(n.message||"เกิดข้อผิดพลาดในการดึงข้อมูลใบอนุญาต")}}}function D(){var e,t;(e=document.getElementById("leave-scan-modal"))==null||e.remove(),B=!1,T==null||T(),(t=y==null?void 0:y.getTracks)==null||t.call(y).forEach(n=>n.stop()),y=null,C&&(clearInterval(C),C=null),w&&(w.stop().catch(()=>{}),w=null)}window.addEventListener("hashchange",D);window._cleanupLeaveScanner=D;export{D as cleanupLeaveScanner,$e as renderStudentLeaveScanner};
