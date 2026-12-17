import{c as G,bU as I,bX as N,d5 as R,G as V,b as F,b4 as P,dd as B}from"./api-BBfYwJPH.js";import{a as b,g as C}from"./ui-Ck_7cEHY.js";import{i as O}from"./skill-groups-BY1NTbf4.js";import{o as z}from"./student-face-scan-d-o0IDVm.js";import{a as D}from"./scan-methods-_XCMfEFx.js";import"./supabase-BV-W2lsh.js";import"./supabase-errors-BniCCodr.js";import"./prayer-face-PNORpe1F.js";function K(o,e=[]){if(!o)return!1;const t=o.column_type??"regular";return!(t!=="regular"&&t!=="bonus"||e.includes(o.assignment_name))}async function U(o){var t;const e=[];try{const r=await V(o),i=(t=r==null?void 0:r.master_subjects)==null?void 0:t.subject_group,m=r==null?void 0:r.skill_group;if(["AGM","AGMVOC"].includes(i)&&e.push("คะแนนมาเรียน","คะแนนละหมาด"),O(m)){e.push("การมาเรียน","เดินสวนสนาม","ความสะอาด");try{const a=await F(),y=parseInt(a.academicYear??2568),n=parseInt(a.semester??1);(await P(y,n,"สามัญ")).forEach(l=>{e.includes(l.name)||e.push(l.name)})}catch{}}}catch{}return e}function $(o="success"){try{const e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),r=e.createGain();t.connect(r),r.connect(e.destination),o==="success"?(t.type="sine",t.frequency.setValueAtTime(880,e.currentTime),r.gain.setValueAtTime(.08,e.currentTime),r.gain.exponentialRampToValueAtTime(.01,e.currentTime+.12),t.start(),t.stop(e.currentTime+.12)):(t.type="sawtooth",t.frequency.setValueAtTime(150,e.currentTime),r.gain.setValueAtTime(.12,e.currentTime),r.gain.exponentialRampToValueAtTime(.01,e.currentTime+.3),t.start(),t.stop(e.currentTime+.3))}catch{}}async function W(){return window.Html5Qrcode?window.Html5Qrcode:new Promise((o,e)=>{const t=document.createElement("script");t.src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js",t.onload=()=>o(window.Html5Qrcode),t.onerror=()=>e(new Error("โหลดตัวอ่าน QR Code ไม่สำเร็จ")),document.head.appendChild(t)})}function f(o){return String(o??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}async function ne(o){let e=[];try{e=await G(o.id)}catch{e=[]}if(!e.length){b("ยังไม่มีห้องเรียนที่สอนอยู่","warning");return}const t=document.createElement("div");t.className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/50",t.innerHTML=`
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden max-h-[85vh] flex flex-col">
      <div style="background:linear-gradient(135deg,#0ea5e9,#6366f1);" class="px-5 py-4 flex items-center justify-between flex-shrink-0">
        <h3 class="text-white font-bold text-base">📷 สแกนบันทึกคะแนน — เลือกห้อง</h3>
        <button id="sqp-close" class="text-white/90 hover:text-white text-3xl leading-none px-2 flex-shrink-0">&times;</button>
      </div>
      <div class="p-4 overflow-y-auto flex flex-col gap-1.5">
        ${e.map(r=>{var i;return`
          <button data-cid="${r.id}" class="sqp-class-btn text-left px-4 py-3 rounded-xl border border-gray-100 hover:border-indigo-300 hover:bg-indigo-50 transition">
            <p class="text-sm font-semibold text-gray-800 truncate">${f(r.class_name)}</p>
            <p class="text-xs text-gray-400 truncate">${f(((i=r.master_subjects)==null?void 0:i.subject_name)??"")}</p>
          </button>`}).join("")}
      </div>
    </div>`,document.body.appendChild(t),t.querySelector("#sqp-close").addEventListener("click",()=>t.remove()),t.addEventListener("click",r=>{r.target===t&&t.remove()}),t.querySelectorAll(".sqp-class-btn").forEach(r=>r.addEventListener("click",()=>{const i=e.find(m=>m.id===parseInt(r.dataset.cid));t.remove(),X({classId:i.id,className:i.class_name})}))}async function X(o){const{classId:e,className:t}=o;let r=[],i=[],m=[];try{[r,i,m]=await Promise.all([I(e),N(e),U(e)])}catch(l){b("โหลดข้อมูลห้องไม่สำเร็จ: "+C(l),"error");return}if(!r.length){b("ห้องนี้ยังไม่มีนักเรียน","warning");return}const a=i.filter(l=>K(l,m));if(!a.length){b("ห้องนี้มีแต่คอลัมน์คะแนนอัตโนมัติ (เช่น คะแนนมาเรียน/คะแนนละหมาด/ทักษะชีวิต) ยังไม่มีคอลัมน์ที่ครูสร้างเองให้สแกนบันทึกได้ — เพิ่มคอลัมน์คะแนนใหม่ที่หน้าบันทึกคะแนนก่อนครับ","warning");return}let y=o.initialColumnId&&a.some(l=>l.id===o.initialColumnId)?o.initialColumnId:a[0].id,n=[];try{n=await R(e)}catch{n=[]}const h={};n.forEach(l=>{h[`${l.student_id}:${l.score_column_id}`]=l.score}),Y({classId:e,className:t,students:r,eligibleCols:a,currentColumnId:y,scoreMap:h})}function Y({classId:o,className:e,students:t,eligibleCols:r,currentColumnId:i,scoreMap:m}){var L;(L=document.getElementById("score-scan-overlay"))==null||L.remove();const a=document.createElement("div");a.id="score-scan-overlay",a.className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col",a.innerHTML=`
    <style>
      @keyframes sqs-laser-move { 0%{top:0} 50%{top:100%} 100%{top:0} }
      .sqs-laser { animation: sqs-laser-move 2s ease-in-out infinite; }
      .sqs-flash-success { box-shadow: inset 0 0 0 6px #10b981 !important; }
      .sqs-flash-error { box-shadow: inset 0 0 0 6px #ef4444 !important; }
    </style>
    <div class="flex items-center gap-3 px-4 py-3 border-b border-slate-800 flex-shrink-0">
      <div class="flex-1 min-w-0">
        <h3 class="text-slate-100 font-bold text-sm">📷 สแกนบันทึกคะแนน</h3>
        <p class="text-xs text-slate-400 truncate">${f(e??"")}</p>
      </div>
      <button id="sqs-close" class="text-slate-400 hover:text-white text-2xl leading-none px-2">&times;</button>
    </div>

    ${r.length>1?`
    <div class="px-4 py-2.5 border-b border-slate-800 flex-shrink-0">
      <label class="text-[11px] text-slate-400 block mb-1">คอลัมน์เป้าหมาย (เปลี่ยนได้ทุกเมื่อ)</label>
      <select id="sqs-col-select" class="w-full bg-slate-900 border border-slate-700 text-slate-100 text-sm rounded-xl px-3 py-2">
        ${r.map(s=>`<option value="${s.id}" ${s.id===i?"selected":""}>${f(s.assignment_name)} (เต็ม ${s.max_score??"-"})</option>`).join("")}
      </select>
    </div>`:""}

    <div class="flex-1 overflow-y-auto p-4 flex flex-col gap-4 max-w-md mx-auto w-full">
      <div id="sqs-camera-container" class="relative w-full aspect-square bg-black rounded-2xl overflow-hidden">
        <div id="sqs-camera-reader" class="w-full h-full"></div>
        <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div class="absolute inset-0 bg-black/30"></div>
          <div class="relative w-48 h-48 rounded-2xl border border-white/20 shadow-[0_0_0_9999px_rgba(0,0,0,0.4)] overflow-hidden">
            <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-sky-400 rounded-tl"></div>
            <div class="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-sky-400 rounded-tr"></div>
            <div class="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-sky-400 rounded-bl"></div>
            <div class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-sky-400 rounded-br"></div>
            <div class="sqs-laser absolute left-0 w-full h-0.5 bg-sky-400"></div>
          </div>
        </div>
      </div>

      <div id="sqs-feedback" class="min-h-[70px]">
        <div class="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-center text-xs text-slate-400">
          ยกกล้องส่อง QR ของนักเรียนเพื่อบันทึกคะแนน
        </div>
      </div>
      <button id="sqs-face-scan" type="button" class="w-full rounded-xl border border-emerald-700/50 bg-emerald-950/50 px-3 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-900/60">หรือสแกนใบหน้าเพื่อเลือกรายชื่อนักเรียน</button>

      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-3">
        <div class="flex items-center justify-between gap-2 mb-2">
          <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">บันทึกคะแนนแล้วรอบนี้</p>
          <span id="sqs-history-count" class="text-[10px] font-bold text-sky-400">0 คน</span>
        </div>
        <div id="sqs-history-list" class="space-y-1.5 text-xs max-h-40 overflow-y-auto pr-1">
          <p class="text-slate-500 text-center py-1">ยังไม่มีประวัติ</p>
        </div>
      </div>
    </div>

    <!-- ป๊อบอัพกรอกคะแนน (เด้งทับเมื่อสแกนสำเร็จ) -->
    <div id="sqs-score-popup" class="hidden fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60">
      <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-5 flex flex-col gap-3">
        <div id="sqs-popup-student" class="flex items-center gap-3"></div>
        <div>
          <p class="text-xs text-gray-500 mb-1" id="sqs-popup-colname"></p>
          <div class="flex items-center gap-2">
            <button data-adj="-1" class="sqs-adj px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm">−1</button>
            <input id="sqs-score-input" type="number" step="any" class="flex-1 min-w-0 text-center text-2xl font-bold border border-gray-200 rounded-xl py-2" />
            <button data-adj="1" class="sqs-adj px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm">+1</button>
            <button data-adj="5" class="sqs-adj px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm">+5</button>
          </div>
        </div>
        <div class="flex gap-2 mt-1">
          <button id="sqs-popup-cancel" class="flex-1 py-3 rounded-2xl border border-gray-200 text-gray-500 font-semibold text-sm hover:bg-gray-50">ข้าม</button>
          <button id="sqs-popup-save" class="flex-1 py-3 rounded-2xl text-white font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,#0ea5e9,#6366f1);">💾 บันทึก</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(a);const y=[];let n=null,h=null,l=0,w=!1;const E=()=>r.find(s=>s.id===i),M=()=>{const s=a.querySelector("#sqs-history-list"),c=a.querySelector("#sqs-history-count");if(c.textContent=`${y.length} คน`,!y.length){s.innerHTML='<p class="text-slate-500 text-center py-1">ยังไม่มีประวัติ</p>';return}s.innerHTML=y.map(p=>`
      <div class="flex items-center gap-2 text-xs py-1.5 border-b border-slate-800/60 last:border-b-0">
        <span class="font-medium text-slate-200 truncate flex-1 min-w-0">${f(p.name)}</span>
        <span class="text-sky-400 font-bold text-[11px] flex-shrink-0">${f(p.colName)}: ${p.score}</span>
      </div>`).join("")},j=a.querySelector("#sqs-col-select");j&&j.addEventListener("change",s=>{i=parseInt(s.target.value)});async function H(){if(n)try{await n.pause(!0)}catch{}}async function A(){if(n)try{n.resume();return}catch{}document.body.contains(a)&&await k()}function Q(s){w=!0;const c=E(),p=`${s.id}:${c.id}`,v=m[p],d=a.querySelector("#sqs-score-popup"),q=s.image_url?`<img src="${s.image_url}" class="w-14 h-18 object-cover object-top rounded-xl border border-gray-200" />`:`<div class="w-14 h-18 rounded-xl bg-sky-50 border border-sky-100 text-sky-400 font-bold text-lg flex items-center justify-center">${s.full_name.charAt(0)}</div>`;d.querySelector("#sqs-popup-student").innerHTML=`
      ${q}
      <div class="min-w-0 flex-1">
        <h4 class="font-bold text-gray-800 text-sm truncate">${f(s.full_name)}</h4>
        <p class="text-xs text-gray-400 truncate">รหัส ${f(s.student_code)}</p>
      </div>`,d.querySelector("#sqs-popup-colname").textContent=`${c.assignment_name} (เต็ม ${c.max_score??"-"})${v!=null?" — คะแนนเดิม: "+v:""}`;const u=d.querySelector("#sqs-score-input");u.value=v??"",d.classList.remove("hidden"),setTimeout(()=>u.focus(),50),d.querySelectorAll(".sqs-adj").forEach(x=>{x.onclick=()=>{const _=parseFloat(x.dataset.adj),g=parseFloat(u.value)||0;u.value=Math.round((g+_)*1e3)/1e3}});const S=async()=>{d.classList.add("hidden"),w=!1,await A()};d.querySelector("#sqs-popup-cancel").onclick=S,d.querySelector("#sqs-popup-save").onclick=async()=>{const x=u.value.trim();if(x===""){b("กรุณากรอกคะแนน","warning");return}const _=d.querySelector("#sqs-popup-save");_.disabled=!0;try{const g=await B(o,s.id,c.id,x,{max:c.max_score});m[p]=(g==null?void 0:g.final)??parseFloat(x),y.unshift({name:s.full_name,colName:c.assignment_name,score:m[p]}),M(),b(`บันทึกคะแนน ${s.full_name} แล้ว ✅`,"success"),await S()}catch(g){b("บันทึกไม่สำเร็จ: "+C(g),"error")}finally{_.disabled=!1}}}async function T(s){if(w)return;const c=a.querySelector("#sqs-camera-container"),p=a.querySelector("#sqs-feedback"),v=u=>{c.classList.add(u?"sqs-flash-success":"sqs-flash-error"),setTimeout(()=>c.classList.remove(u?"sqs-flash-success":"sqs-flash-error"),500)};let d=s;if(s.startsWith("SQ:")){const[,u,S]=s.split(":"),x=Math.floor(Date.now()/1e3)-parseInt(S,10);if(x>60||x<-60){$("error"),v(!1),p.innerHTML='<div class="bg-red-950/40 border border-red-800/80 rounded-2xl p-3 text-center text-xs text-red-400">QR Code หมดอายุแล้ว ให้นักเรียนเปิดหน้าใหม่</div>';return}d=u}const q=t.find(u=>u.student_code===d);if(!q){$("error"),v(!1),p.innerHTML='<div class="bg-red-950/40 border border-red-800/80 rounded-2xl p-3 text-center text-xs text-red-400">ไม่พบนักเรียนคนนี้ในห้องนี้</div>';return}$("success"),v(!0),p.innerHTML=`<div class="bg-sky-950/40 border border-sky-800/80 rounded-2xl p-3 text-center text-xs text-sky-300">✓ พบ ${f(q.full_name)} — กรอกคะแนนในป๊อบอัพ</div>`,await H(),Q(q)}async function k(){try{await D("grade_selection","qr");const s=await W();n=new s("sqs-camera-reader"),await n.start({facingMode:"environment"},{fps:25,aspectRatio:1},c=>{c===h&&Date.now()-l<2e3||(h=c,l=Date.now(),T(c))},()=>{})}catch(s){b("ไม่สามารถเปิดกล้อง QR ได้: "+C(s),"error")}}a.querySelector("#sqs-face-scan").addEventListener("click",async()=>{if(!w){if(n){try{await n.stop()}catch{}n=null}try{await z({purpose:"grade_selection",contextKind:"class",contextKey:o,students:t,title:`เลือกนักเรียนก่อนบันทึกคะแนน · ${e}`,closeAfterMatch:!0,onMatch:s=>T(s.student_code),onClose:()=>{!w&&document.body.contains(a)&&k()}})}catch(s){b(C(s),"error"),k()}}}),a.querySelector("#sqs-close").addEventListener("click",async()=>{if(n)try{await n.stop()}catch{}a.remove()}),k()}export{K as isEligibleScoreColumn,X as openScoreScanner,ne as openScoreScannerPickClass};
