const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pp5-doc-eDJURT1P.js","assets/api-C0Nj2Cmh.js","assets/supabase-BV-W2lsh.js","assets/supabase-errors-BniCCodr.js","assets/skill-groups-BY1NTbf4.js","assets/score-display-EKXBehKd.js","assets/ui-CUsAEER3.js","assets/print-overlay-BVfxEd6n.js","assets/teacher-views-utils-R7r9WiJ2.js","assets/vocational-moral-ByXVxJ99.js"])))=>i.map(i=>d[i]);
import{_ as fr,a as y,g as ye}from"./ui-CUsAEER3.js";import{c as Un,b as pn,L as yr,bX as Fe,bU as hr,d5 as cn,d6 as vr,bY as Ze,d7 as wr,b4 as $r,d8 as _r,d9 as kr,b8 as Sr,d1 as Er,da as qr,db as Cr,b_ as at,dc as Lr,dd as Ir,bZ as Nr,b$ as Mr,c0 as It,de as qt,df as jr,dg as Ar,ce as Tr,dh as Br,di as Bn,dj as Rn}from"./api-C0Nj2Cmh.js";import{s as Rr,i as un,b as Or,a as Gr,e as Ct,n as On,c as Hr}from"./score-display-EKXBehKd.js";import{g as Fr,S as zr,V as Vr}from"./regrade-menu-window-DuuFB9GJ.js";import{s as Pn}from"./supabase-BV-W2lsh.js";import{i as Ur}from"./skill-groups-BY1NTbf4.js";import{openScoreScanner as Gn}from"./score-qr-scanner-JY1-Vtzl.js";import{v as Pr,a as Kr,b as Jr,V as Lt,c as Xt,f as mn}from"./vocational-moral-ByXVxJ99.js";import{setActiveNav as bn,setTitle as gn,setContent as De,_htmlEsc as P,applyReadingGradesFromConfig as Wr,_readingGrade as Yr}from"./teacher-views-utils-R7r9WiJ2.js";const xn="pp5:gradebook-updated",Kn="pp5_gradebook_update",Xr="pp5-gradebook-sync-v1";let Pe=null;try{Pe=new BroadcastChannel(Xr)}catch{}function Qr(h){const l={...h,eventId:`${Date.now()}-${Math.random().toString(36).slice(2)}`,updatedAt:new Date().toISOString()};window.dispatchEvent(new CustomEvent(xn,{detail:l}));try{Pe==null||Pe.postMessage(l)}catch{}try{localStorage.setItem(Kn,JSON.stringify(l))}catch{}return l}function Zr(h){const l=new Set,E=T=>{!(T!=null&&T.eventId)||l.has(T.eventId)||(l.add(T.eventId),l.size>100&&l.delete(l.values().next().value),h(T))},R=T=>E(T.detail),z=T=>E(T.data),F=T=>{if(!(T.key!==Kn||!T.newValue))try{E(JSON.parse(T.newValue))}catch{}};return window.addEventListener(xn,R),Pe==null||Pe.addEventListener("message",z),window.addEventListener("storage",F),()=>{window.removeEventListener(xn,R),Pe==null||Pe.removeEventListener("message",z),window.removeEventListener("storage",F)}}const Hn=new TextEncoder;function Jn(h){return String(h??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;")}function Dr(h){let l="";for(let E=h+1;E>0;E=Math.floor((E-1)/26))l=String.fromCharCode(65+(E-1)%26)+l;return l}function es(h,l){if(l==null||l==="")return"";if(typeof l=="number"&&Number.isFinite(l))return`<c r="${h}"><v>${l}</v></c>`;const E=String(l),R=/^\s|\s$/.test(E)?' xml:space="preserve"':"";return`<c r="${h}" t="inlineStr"><is><t${R}>${Jn(E)}</t></is></c>`}function ts(h){const l=h.map((R,z)=>{const F=R.map((T,le)=>es(`${Dr(le)}${z+1}`,T)).join("");return`<row r="${z+1}">${F}</row>`}).join("");return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <dimension ref="A1:E${Math.max(h.length,1)}"/>
  <sheetViews><sheetView workbookViewId="0" showGridLines="1"/></sheetViews>
  <cols>
    <col min="1" max="1" width="8" customWidth="1"/>
    <col min="2" max="2" width="18" customWidth="1"/>
    <col min="3" max="3" width="34" customWidth="1"/>
    <col min="4" max="5" width="16" customWidth="1"/>
  </cols>
  <sheetData>${l}</sheetData>
  <pageMargins left="0.3" right="0.3" top="0.5" bottom="0.5" header="0.2" footer="0.2"/>
</worksheet>`}function ns(h){return(String(h??"").replace(/[\\/?*\[\]:]/g,"").trim()||"GradeOnline").slice(0,31)}function Fn(h){return String(h??"").replace(/[\\/:*?"<>|]/g,"-").trim()||"GradeOnline"}function fe(h,l,E){h.setUint16(l,E,!0)}function Re(h,l,E){h.setUint32(l,E>>>0,!0)}const rs=(()=>{const h=new Uint32Array(256);for(let l=0;l<256;l++){let E=l;for(let R=0;R<8;R++)E=E&1?3988292384^E>>>1:E>>>1;h[l]=E>>>0}return h})();function ss(h){let l=4294967295;for(const E of h)l=rs[(l^E)&255]^l>>>8;return(l^4294967295)>>>0}function zn(h){const l=h.reduce((z,F)=>z+F.length,0),E=new Uint8Array(l);let R=0;for(const z of h)E.set(z,R),R+=z.length;return E}function os(h){const l=[],E=[];let R=0;for(const le of h){const J=Hn.encode(le.name),X=Hn.encode(le.content),xe=ss(X),be=new Uint8Array(30+J.length+X.length),O=new DataView(be.buffer);Re(O,0,67324752),fe(O,4,20),fe(O,6,0),fe(O,8,0),fe(O,10,0),fe(O,12,0),Re(O,14,xe),Re(O,18,X.length),Re(O,22,X.length),fe(O,26,J.length),fe(O,28,0),be.set(J,30),be.set(X,30+J.length),l.push(be);const pe=new Uint8Array(46+J.length),se=new DataView(pe.buffer);Re(se,0,33639248),fe(se,4,20),fe(se,6,20),fe(se,8,0),fe(se,10,0),fe(se,12,0),fe(se,14,0),Re(se,16,xe),Re(se,20,X.length),Re(se,24,X.length),fe(se,28,J.length),fe(se,30,0),fe(se,32,0),fe(se,34,0),fe(se,36,0),Re(se,38,0),Re(se,42,R),pe.set(J,46),E.push(pe),R+=be.length}const z=zn(E),F=new Uint8Array(22),T=new DataView(F.buffer);return Re(T,0,101010256),fe(T,4,0),fe(T,6,0),fe(T,8,h.length),fe(T,10,h.length),Re(T,12,z.length),Re(T,16,R),fe(T,20,0),zn([...l,z,F])}function as({subjectName:h,className:l,records:E}){const z=[["เลขที่","รหัสนักเรียน","ชื่อ-สกุล","คะแนนรวม","เกรด"],...E.map((xe,be)=>[be+1,String(xe.studentCode??""),String(xe.studentName??""),xe.total===""||xe.total==null?"":Number(xe.total),String(xe.grade??"")])],F=ns(h||l||"GradeOnline"),T=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="${Jn(F)}" sheetId="1" r:id="rId1"/></sheets>
</workbook>`,le=[{name:"[Content_Types].xml",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`},{name:"_rels/.rels",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`},{name:"xl/workbook.xml",content:T},{name:"xl/_rels/workbook.xml.rels",content:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
</Relationships>`},{name:"xl/worksheets/sheet1.xml",content:ts(z)}],J=new Blob([os(le)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),X=document.createElement("a");X.href=URL.createObjectURL(J),X.download=`GradeOnline-${Fn(h||"รายวิชา")}-${Fn(l||"ห้องเรียน")}.xlsx`,X.click(),setTimeout(()=>URL.revokeObjectURL(X.href),1e3)}async function Wn(h){if(bn("grades"),gn("บันทึกคะแนน","scores"),De(`<div class="flex justify-center py-20 text-gray-400">
    <svg class="animate-spin h-6 w-6 mr-3 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลดรายการห้องเรียน...</div>`),!(h!=null&&h.id)){De('<div class="text-center py-20 text-gray-400"><p class="text-5xl mb-4">⚠️</p><p>ไม่พบข้อมูลครู กรุณาลองรีเฟรชหน้าใหม่</p></div>');return}try{const[l,E,R]=await Promise.all([Un(h.id),pn().catch(()=>({})),yr().catch(()=>[])]),z=parseInt(E.academicYear??E.academic_year??2568),F=parseInt(E.semester??1),T=b=>`${b.academic_year!=null&&Number.isFinite(+b.academic_year)?+b.academic_year:z}:${b.semester!=null&&Number.isFinite(+b.semester)?+b.semester:F}`,le=b=>{const[j,A]=b.split(":");return`ภาคเรียนที่ ${A}/${j}`},J=`${z}:${F}`,X=(R??[]).map(b=>`${b.academic_year}:${b.semester}`),xe=[...new Set([J,...X,...l.map(T)])].sort((b,j)=>b===J?-1:j===J?1:j.localeCompare(b,void 0,{numeric:!0})),be=localStorage.getItem(`pp5_teacher_grade_term_${h.id}`),O=xe.includes(be)?be:J,pe=b=>{const j=l.filter(_=>T(_)===b),A=b!==J,D=document.getElementById("grade-history-class-list");D&&(D.innerHTML=j.length?j.map(_=>{var K,ue;return`
        <article class="rounded-2xl border ${A?"border-amber-200 bg-amber-50/30":"border-gray-100 bg-white"} p-4 shadow-sm flex items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="text-xs text-gray-400 font-mono">${P(((K=_.master_subjects)==null?void 0:K.subject_code)??"—")} · ${P(le(b))}</p>
            <h3 class="font-bold text-gray-800 truncate mt-1">${P(((ue=_.master_subjects)==null?void 0:ue.subject_name)??"—")}</h3>
            <p class="text-sm text-gray-500 truncate">ห้อง ${P(_.class_name??"—")}</p>
          </div>
          <div class="flex gap-2 flex-shrink-0">
            <button class="grade-history-open px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold" data-class-id="${_.id}">📝 คะแนน</button>
            <button class="grade-history-pp5 px-3 py-2 rounded-xl border border-violet-200 text-violet-700 hover:bg-violet-50 text-xs font-semibold" data-class-id="${_.id}">📄 ปพ.5</button>
          </div>
        </article>`}).join(""):'<div class="rounded-2xl border border-dashed border-gray-200 p-10 text-center text-sm text-gray-400">ภาคเรียนนี้ยังไม่มีห้องเรียน</div>',D.querySelectorAll(".grade-history-open").forEach(_=>_.addEventListener("click",()=>{const K=l.find(ue=>ue.id===Number(_.dataset.classId));K&&(window._backToClasses=()=>Wn(h),Oe(h,K))})),D.querySelectorAll(".grade-history-pp5").forEach(_=>_.addEventListener("click",async()=>{const K=Number(_.dataset.classId),{openPP5Doc:ue}=await fr(async()=>{const{openPP5Doc:ke}=await import("./pp5-doc-eDJURT1P.js").then(Ge=>Ge.p);return{openPP5Doc:ke}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]));await ue(K)})))};De(`<div class="animate-fade space-y-4">
      <div class="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div><h2 class="font-bold text-indigo-900">📝 บันทึกคะแนน</h2><p class="text-xs text-indigo-600 mt-1">เลือกภาคเรียนเพื่อเปิดคะแนนและเอกสาร ปพ.5 ของภาคเรียนนั้น</p></div>
          <label class="flex items-center gap-2 text-xs font-semibold text-indigo-700 whitespace-nowrap">
            <span>กำลังดู</span>
            <select id="grade-history-term" class="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-sm font-semibold text-indigo-700">
              ${xe.map(b=>`<option value="${P(b)}" ${b===O?"selected":""}>${P(le(b))}${b===J?" (ปัจจุบัน)":" (ย้อนหลัง)"}</option>`).join("")}
            </select>
          </label>
        </div>
      </div>
      <div id="grade-history-note" class="text-xs text-gray-500"></div>
      <div id="grade-history-class-list" class="space-y-3"></div>
    </div>`);const se=document.getElementById("grade-history-term"),f=()=>{const b=se.value,j=document.getElementById("grade-history-note");j&&(j.textContent=b===J?"แสดงห้องเรียนของภาคเรียนปัจจุบัน":"โหมดข้อมูลย้อนหลัง: แก้ไขคะแนน ร เป็น 0 ได้ และเปิด/ดาวน์โหลด ปพ.5 ของภาคเรียนเดิมได้ โดยไม่ปะปนกับภาคเรียนปัจจุบัน"),pe(b)};se.addEventListener("change",()=>{localStorage.setItem(`pp5_teacher_grade_term_${h.id}`,se.value),f()}),se.value=O,f()}catch(l){console.error("[renderGrades] โหลดรายการห้องเรียนไม่สำเร็จ",l),De('<div class="text-center py-20 text-red-400"><p class="text-4xl mb-3">⚠️</p><p>โหลดรายการห้องเรียนไม่สำเร็จ</p></div>')}}let Ft=null;function ls(h){return h>=80?4:h>=75?3.5:h>=70?3:h>=65?2.5:h>=60?2:h>=55?1.5:h>=50?1:0}function ds(h){return h>=3.5?{label:"ดีเยี่ยม",cls:"text-emerald-600"}:h>=2.5?{label:"ดี",cls:"text-blue-600"}:h>=1?{label:"ผ่าน",cls:"text-amber-500"}:{label:"ไม่ผ่าน",cls:"text-red-600"}}function is(h,l,E){if(E)return{allowed:!0,claimedRoom:null};let R=null;try{R=localStorage.getItem(`pp5_gradeonline_room_${h}`)}catch{}return!R||R===l?{allowed:!0,claimedRoom:R}:{allowed:!1,claimedRoom:R}}function cs(h,l){try{localStorage.setItem(`pp5_gradeonline_room_${h}`,l)}catch{}}function us(h,l){var R;(R=document.getElementById("gol-room-paywall"))==null||R.remove();const E=document.createElement("div");E.id="gol-room-paywall",E.className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60",E.innerHTML=`
    <div class="bg-white w-full max-w-sm rounded-2xl shadow-2xl flex flex-col p-6 text-center gap-4 relative">
      <button id="gol-pw-close" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl leading-none">✕</button>
      <div class="text-6xl mt-4">🔒</div>
      <p class="font-bold text-gray-800 text-lg">ใช้ครบโควต้าห้องฟรีแล้ว</p>
      <p class="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
        ฟีเจอร์ส่งคะแนนเข้า GradeOnline ใช้ได้ฟรี <b>1 ห้องเรียน</b> ต่อครู 1 คน — ตอนนี้ผูกกับห้อง <b>${P(h)}</b> ไว้แล้ว
        ${l?`<br><br>ต้องการใช้กับห้อง <b>${P(l)}</b> เพิ่ม`:""}<br><br>
        ร่วมสนับสนุนระบบระดับ 2 ขึ้นไปเพื่อใช้ได้ไม่จำกัดจำนวนห้องครับ (สรุปเกรดเข้าระบบแก้ค้างเก่ายังส่งได้ตามปกติ)
      </p>
      <button id="gol-pw-donate" class="mt-2 w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg hover:opacity-90 transition bg-gradient-to-r from-amber-500 to-orange-500">⭐ ดูรายละเอียด/สนับสนุนโครงการ</button>
    </div>`,document.body.appendChild(E),E.querySelector("#gol-pw-close").addEventListener("click",()=>E.remove()),E.querySelector("#gol-pw-donate").addEventListener("click",()=>{var z;E.remove(),(z=document.getElementById("btn-donate-float"))==null||z.click()})}function ms(h,l){var z;(z=document.getElementById("gol-result-modal"))==null||z.remove();const E=document.createElement("div");E.id="gol-result-modal",E.className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-4",E.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[85vh] flex flex-col">
      <div class="px-4 py-3 border-b flex items-center justify-between flex-shrink-0">
        <h3 class="font-bold text-gray-800 text-sm">📤 ส่งคะแนนเข้า GradeOnline</h3>
        <button id="gol-result-close" class="text-gray-400 hover:text-gray-700 text-lg leading-none">✕</button>
      </div>
      <div class="overflow-y-auto flex-1 px-4 py-4 space-y-4 text-sm text-gray-600">
        <p class="text-xs text-emerald-700 bg-emerald-50 rounded-lg px-3 py-2">เตรียมคะแนนไว้แล้ว ${l} คน — ใช้รหัสด้านล่างตอนกดปุ่มบุ๊กมาร์กในหน้า GradeOnline</p>
        <div class="text-center bg-gray-50 rounded-xl py-3">
          <p class="text-[11px] text-gray-400 mb-1">รหัสอ้างอิง</p>
          <p class="text-2xl font-mono font-bold tracking-widest text-indigo-700">${P(h)}</p>
        </div>
        <div class="text-center space-y-2">
          <p class="text-xs">ยังไม่เคยติดตั้ง? <b>ลากปุ่มนี้</b> ไปวางที่แถบบุ๊กมาร์กของเบราว์เซอร์ (ทำครั้งเดียว)</p>
          <a
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold shadow-lg"
            style="cursor:grab"
            href="javascript:(function(){var s=document.createElement('script');s.src='https://ghhambal.github.io/pp5online/js/gradeonline-bridge-push.js?v='+Date.now();document.body.appendChild(s);})();"
            onclick="alert('อย่ากดปุ่มนี้ตรงๆ นะครับ — ให้ลาก (drag) ปุ่มนี้ไปวางที่แถบบุ๊กมาร์กด้านบนของเบราว์เซอร์แทน'); return false;"
          >📥 ดึงคะแนนเข้า GradeOnline</a>
        </div>
        <ol class="space-y-1.5 text-xs list-decimal list-inside">
          <li>เปิดหน้า GradeOnline (azizstan.net) ไปที่วิชา/ห้องที่ต้องการกรอกคะแนน</li>
          <li>กดปุ่มบุ๊กมาร์กที่ลากไว้ แล้ววางรหัสอ้างอิงด้านบนตอนที่ระบบถาม</li>
          <li>สคริปต์จะกรอกคะแนนรวม+เกรดให้ทีละคนแบบไม่รีบ — <b>ตรวจสอบให้ดีก่อนกดปุ่มบันทึกของ GradeOnline เอง</b> (ไม่บันทึกให้อัตโนมัติ)</li>
        </ol>
        <p class="text-[11px] text-gray-400 text-center">ไม่เห็นแถบบุ๊กมาร์ก? กด ⌘/Ctrl+Shift+B เพื่อเปิดก่อน</p>
      </div>
    </div>`,document.body.appendChild(E);const R=()=>E.remove();E.querySelector("#gol-result-close").onclick=R,E.onclick=F=>{F.target===E&&R()}}async function Oe(h,l){var z,F,T,le,J,X,xe,be,O;Ft==null||Ft(),Ft=null,window._currentGradeTeacher=h,bn("grades"),gn("บันทึกคะแนน","scores");const E=l.master_subjects,R=(E==null?void 0:E.subject_group)??"";De(`<div class="flex justify-center py-12 text-gray-400">
    <svg class="animate-spin h-6 w-6 text-indigo-400 mr-3" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg> กำลังโหลด...</div>`);try{let pe=l.id;if(l.source_class_id){const{data:e}=await Pn.from("classes").select("id, academic_year, semester").eq("id",l.source_class_id).maybeSingle(),r=l.academic_year!=null&&l.semester!=null,o=(e==null?void 0:e.academic_year)!=null&&(e==null?void 0:e.semester)!=null;e&&(!r||o&&+e.academic_year==+l.academic_year&&+e.semester==+l.semester)&&(pe=e.id)}const se=Fe(pe),[f,b,j,[A,D,_],K,ue,ke]=await Promise.all([hr(l.id),se,se.then(e=>cn(pe,e)),vr(l.id,["กลางภาค","ปลายภาค","ระหว่างเรียน"]),["ACDMVOC","AGMVOC"].includes(R)?pn():pn().catch(()=>({})),h?Un(h.id).catch(()=>[]):Promise.resolve([]),Fr().catch(()=>({}))]),Ge=parseInt(l.academic_year??K.academicYear??2568),lt=parseInt(l.semester??K.semester??1),we=parseInt(K.academicYear??2568),Le=parseInt(K.semester??1),ze=Ge!==we||lt!==Le,et=zr(ke);Wr(K),l.course_id&&b.length===0&&setTimeout(async()=>{var e;try{const r=ue.filter(i=>{if(i.id===l.id||i.course_id!==l.course_id)return!1;const $=l.academic_year??we,u=l.semester??Le;return(i.academic_year??we)===$&&(i.semester??Le)===u}),o=(await Promise.all(r.map(async i=>{const $=await Fe(i.id).catch(()=>[]);return $.length?{...i,cols:$}:null}))).filter(Boolean);if(!o.length)return;(e=document.getElementById("grade-same-subj-popup"))==null||e.remove();const m=document.createElement("div");m.id="grade-same-subj-popup",m.className="fixed inset-0 z-[190] flex items-center justify-center p-6",m.style.background="rgba(0,0,0,0.45)",m.innerHTML=`
            <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
              <div class="bg-gradient-to-br from-indigo-500 to-purple-500 px-6 py-5 text-center">
                <div class="text-3xl mb-2">📋</div>
                <h3 class="text-white font-bold text-base">พบวิชาเดียวกันในอีกห้อง</h3>
                <p class="text-indigo-100 text-xs mt-1">ยังไม่มีคอลัมน์คะแนน — ต้องการคัดลอกจากห้องที่มีอยู่แล้วไหม?</p>
              </div>
              <div class="p-5 space-y-2 max-h-60 overflow-y-auto">
                ${o.map(i=>`
                <div class="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50">
                  <div class="min-w-0">
                    <p class="text-sm font-semibold text-gray-800 truncate">${i.class_name}</p>
                    <p class="text-xs text-gray-400">${i.cols.length} คอลัมน์</p>
                  </div>
                  <button class="grade-copy-cols flex-shrink-0 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                    data-src="${i.id}">
                    คัดลอก
                  </button>
                </div>`).join("")}
              </div>
              <div class="px-5 pb-5">
                <button id="grade-ssp-close" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition">ปิด</button>
              </div>
            </div>`,document.body.appendChild(m),m.querySelector("#grade-ssp-close").addEventListener("click",()=>m.remove()),m.querySelectorAll(".grade-copy-cols").forEach(i=>{i.addEventListener("click",async()=>{const $=o.find(u=>u.id===parseInt(i.dataset.src));i.disabled=!0,i.textContent="⏳";try{for(const u of $.cols)await Ze({class_id:l.id,assignment_name:u.assignment_name,assignment_type:u.assignment_type,sheet_column:u.sheet_column??"",max_score:u.max_score});y(`คัดลอก ${$.cols.length} คอลัมน์จาก ${$.class_name} ✅`,"success"),m.remove(),Oe(h,l)}catch(u){y("คัดลอกไม่สำเร็จ: "+ye(u),"error"),i.disabled=!1,i.textContent="คัดลอก"}})})}catch{}},600);const tt=Ge,Ke=lt,Nt=Pr(K,Ge,lt),Q=Nt&&R==="ACDMVOC",Ee=Nt&&Kr(K,R);let gt=!1;const Mt=Q||Ee?wr(l.id).catch(e=>(console.error("getVocationalMoralScores failed",e),gt=!0,{})):Promise.resolve({}),Vt=Ur(l==null?void 0:l.skill_group),Qt=["AGM","AGMVOC"].includes(R);let Je=j,Me=[];Vt?Me=(await $r(l.academic_year??tt,l.semester??Ke,"สามัญ")).slice(0,3).map(r=>r.name):Qt&&(ze?Me=["คะแนนมาเรียน","คะแนนละหมาด"]:(Me=(await _r(l.id,{semesterStart:K.semester_start,semesterEnd:K.semester_end,attendanceScoreMode:K.attendanceScoreMode??"recorded"})).columnNames??["คะแนนมาเรียน","คะแนนละหมาด"],Je=await cn(l.id)));try{if(!ze){const e=await kr(l.id,{attendanceScoreMode:K.attendanceScoreMode??"recorded"});e.columns>0&&(Je=await cn(l.id),e.skipped>0&&y(`ดึงคะแนนมาเรียนอัตโนมัติแล้ว (ข้าม ${e.skipped} รายการที่เคยแก้คะแนนด้วยมือ)`,"success"))}}catch(e){console.error("syncAutoAttendanceScoreColumns failed",e)}let jt=[],Zt=[];try{jt=await Sr(tt,Ke),Zt=jt.length?await Er(jt.map(e=>e.id),f.map(e=>e.id)):[],jt.length?Zt.length||y(`ไม่พบคะแนนอ่านคิดวิเคราะห์ของนักเรียนห้องนี้ ภาค ${Ke}/${tt}`,"warning"):y(`ไม่พบหัวข้อคะแนนอ่านคิดวิเคราะห์ ภาค ${Ke}/${tt}`,"warning")}catch(e){console.error("load reading evaluation failed",e),y(`โหลดผลประเมินการอ่านไม่สำเร็จ: ${ye(e)}`,"error")}const Dt={};for(const e of Zt)Dt[e.student_id]=(Dt[e.student_id]??0)+(parseFloat(e.score)||0);const fn={},yn=jt.reduce((e,r)=>e+(parseFloat(r.max_score)||0),0);for(const[e,r]of Object.entries(Dt)){const o=yn>0?r/yn*100:0,m=Yr(o);fn[parseInt(e)]={score100:o,label:m.label,cls:m.cls}}let $e=Me.length?await Fe(pe):b;if($e.length===0){const e=(r,o)=>Ze({class_id:l.id,assignment_name:`คะแนนที่ ${o}`,max_score:20,assignment_type:r,sheet_column:""});for(let r=1;r<=5;r++)await e("midterm",r);for(let r=1;r<=5;r++)await e("final",r);$e=await Fe(l.id)}$e=Rr($e,Me);const en=await Mt,tn=e=>Jr(en[e]),hn=Q?f.filter(e=>tn(e.id)==null).length:0,Yn=new Set(Me.length?$e.filter(e=>Me.includes(e.assignment_name)).map(e=>e.id):[]),ne=e=>{const r=typeof e=="object"?e==null?void 0:e.id:e;return Yn.has(r)},vn=e=>e.assignment_name==="คะแนนละหมาด"?`คะแนนระบบกลาง (แก้ไขไม่ได้)
คะแนนนี้มาจากการบันทึกของครูที่ปรึกษาศาสนา
หากคะแนนว่าง = ครูที่ปรึกษาศาสนายังไม่ได้บันทึกในสัปดาห์นั้น`:"คะแนนระบบกลาง: แก้ไขไม่ได้",_e=$e.filter(un),We=$e.filter(e=>e.column_type==="derived"),je=$e.filter(e=>e.column_type==="override"),At=$e.filter(Or),nn=$e.filter(e=>(e.column_type??"regular")==="regular"&&!un(e)),Ae=Object.fromEntries($e.map(e=>[e.id,e])),Z=nn.filter(e=>e.assignment_type!=="final"&&e.assignment_type!=="ปลายภาค"),ee=nn.filter(e=>e.assignment_type==="final"||e.assignment_type==="ปลายภาค"),dt=Gr(_e),wn=`gradeToggles_${(h==null?void 0:h.id)??"guest"}_${l.id}`,it=(()=>{try{return JSON.parse(localStorage.getItem(wn)??"{}")}catch{return{}}})(),Ut=()=>{try{localStorage.setItem(wn,JSON.stringify({columnRoundSettings:ct,toggleForceGrade:yt,toggleKhuna:mt,toggleRead:ht,showBonusCols:qe,toggleScoreColors:Bt}))}catch{}};let qe=it.showBonusCols??!1,ft=!1;const H={};for(const e of Je)H[e.student_id]||(H[e.student_id]={}),H[e.student_id][e.score_column_id]={orig:e.original_score,retake:e.retake_score,final:e.final_score??e.original_score,history:e.score_history??[],score_formula:e.score_formula??null,score_formula_refs:e.score_formula_refs??[]};for(const e of f)e.special_result&&(H[e.id]||(H[e.id]={}),H[e.id].__force=e.special_result);const Ve=(e,r)=>{var o,m,i,$;return((m=(o=H[e])==null?void 0:o[r])==null?void 0:m.final)??(($=(i=H[e])==null?void 0:i[r])==null?void 0:$.orig)??null},$n=(e,r)=>{const o=Ve(e,r);return o==null||o===""?0:Number(o)||0},Xn=(e,r)=>{if(r.column_type==="derived")return!0;const o=Ve(e,r.id);return o!==null&&o!==""&&Number.isFinite(Number(o))},Tt=e=>At.length>0&&At.every(r=>Xn(e,r))&&(!Q||Ye(At)>0&&tn(e)!=null),Pt=(e,r)=>{var o,m,i;return(((i=(m=(o=H[e])==null?void 0:o[r])==null?void 0:m.history)==null?void 0:i.length)??0)>1},bs=(e,r)=>r.reduce((o,m)=>o+(parseFloat(Ve(e,m.id))||0),0),Ye=e=>e.reduce((r,o)=>r+(parseFloat(o.max_score)||0),0),rn=(e,r,o=new Set)=>{var M;const m=`${e}:${r.id}`;if(o.has(m))return null;const i=new Set(o);i.add(m);const $=(M=H[e])==null?void 0:M[r.id];if($!=null&&$.score_formula){const W=$.score_formula_refs??[],g=W.map(a=>sn(a.student_id??e,a.col_id,i));if(W.length&&g.every(a=>a==null||a===""))return null;const q=Object.fromEntries(W.map((a,c)=>[a.var,g[c]])),s=Ct($.score_formula,q);return s==null||!Number.isFinite(s)?null:Math.max(0,r.max_score?Math.min(s,Number(r.max_score)):s)}const u=Ve(e,r.id),S=u!=null&&u!=="",I=$n(e,r.id);if(!r.bonus_formula)return S?I:null;if(!S&&dt.every(W=>{const g=Ve(e,W.id);return g==null||g===""}))return null;const N=Object.fromEntries(dt.map(W=>[W.var,$n(e,W.id)])),V=Ct(r.bonus_formula,N)??0;return r.max_score?Math.min(I+V,r.max_score):I+V},sn=(e,r,o=new Set)=>{const m=Ae[r];if(!m)return null;const i=`${e}:${m.id}`;if(o.has(i))return null;const $=new Set(o);return $.add(i),m.column_type==="derived"?on(m,e,$):rn(e,m,o)},Ue=(e,r)=>{const o=rn(e,r);return o??""},_n=(e,r)=>r.reduce((o,m)=>o+rn(e,m),0),on=(e,r,o=new Set)=>{if(!e.formula)return 0;const m=e.formula_refs??[],i=m.map(u=>sn(u.student_id??r,u.col_id,o));if(m.length&&i.every(u=>u==null||u===""))return null;const $=Object.fromEntries(m.map((u,S)=>[u.var,i[S]??0]));return Ct(e.formula,$)??0};let an=!1;const Qn=await qr(l.id).catch(()=>(an=!0,null));let ct=On(Qn??it.columnRoundSettings??{total:it.toggleRound??!0}),ut=ct.forcedGradeColor==="black"?"black":"red";const Kt=e=>!!ct[e],nt=(e,r)=>{if(r===""||r==null)return r??"";if(!Kt(e))return r;const o=parseFloat(r);return Number.isFinite(o)?Math.round(o):r},He=(e,r,o=1)=>Kt(e)?Math.round(r):Number(r.toFixed(o));let yt=it.toggleForceGrade??!1,mt=it.toggleKhuna??!0,ht=it.toggleRead??!0,Bt=it.toggleScoreColors??!1;const Zn=["0","ร","มส","มผ"],Dn=K.forceGradeOptions?String(K.forceGradeOptions).split(",").map(e=>e.trim()).filter(Boolean):Zn,Rt=(e,r)=>{if(!Bt||r===""||r==null||!Number.isFinite(Number(r))||!(Number(e.max_score)>0))return"";const o=Math.max(0,Math.min(1,Number(r)/Number(e.max_score))),m=Math.round(o*120);return`background-color:hsl(${m} 72% 88%);color:hsl(${m} 55% 24%);`},er=(e,r,o)=>{const m=e==null?void 0:e.closest("td");m&&(m.style.cssText=`width:${m.offsetWidth||oe}px;min-width:${oe}px;height:30px;${Rt(r,o)}`)},Xe=e=>{const r=Ye(Z),o=Ye(ee),m=We.reduce((t,n)=>t+(parseFloat(n.max_score)||0),0),i=_n(e,Z),$=_n(e,ee),u=We.reduce((t,n)=>t+(on(n,e)||0),0),S=r+o+m,I=i+$+u,N=Q?tn(e):null,V=S+(Q?Lt:0),M=I,W=M+(N??0),g=He("total",W,1),q=Hr(ct,W),s=V>0?q/V*100:0,a=ls(s),c=Q&&!Tt(e)?{label:"—",cls:"text-gray-400"}:ds(a);return{midRaw:i,finRaw:$,pct:s,total:g,grade:a,khuna:c,allMax:V,courseMax:S,coursePoints:M}},pt=(e,r)=>{var o;return((o=H[e])==null?void 0:o.__force)||(Q&&!Tt(e)?"—":r>0?r.toFixed(1):"0")},kn=()=>{const e=[];return{records:f.map(o=>{var I;const{pct:m,grade:i}=Xe(o.id),$=((I=H[o.id])==null?void 0:I.__force)||"",u=String($).trim(),S=u!==""&&Number.isFinite(Number(u));return!Tt(o.id)&&(!u||S)?(e.push(o),null):{studentCode:o.student_code,studentName:o.full_name,total:u&&!S?"":Math.round(m*10)/10,grade:$||(i>0?String(i):"0")}}).filter(Boolean),incomplete:e}},Sn="sticky left-0 z-20 bg-white border border-gray-200",Jt="sticky z-20 bg-white border border-gray-200",ie="border border-gray-200 text-center text-xs",En=160,oe=76,vt=(e,r,o,m="bg-emerald-500 text-white shadow-sm",i="bg-gray-100 text-gray-500 hover:bg-gray-200")=>`<button class="grade-toggle text-[11px] px-3 py-1.5 rounded-lg font-semibold transition-all select-none whitespace-nowrap ${o?m:i}"
        data-toggle="${e}">${r}</button>`,tr=(e,r)=>{if(ne(r)){y("คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คอลัมน์ Sheet ได้","warning");return}const o=[...Z,...ee].find(s=>s.id===r),m=(o==null?void 0:o.assignment_type)==="final",i=Cr((o==null?void 0:o.assignment_name)||""),$=i==="กลางภาค"||i==="ปลายภาค"||i==="สอบปรับ";let u;$&&m?u=D:$&&!m?u=A:u=_.cols.length>0?_:m?D:A;const S=u.cols,I=u.isFixed;if(document.querySelectorAll(".sheet-col-popup").forEach(s=>s.remove()),I&&S.length===1){const s=S[0];if(e.textContent.trim()!==s){at(r,{sheet_column:s}).catch(()=>{}),e.textContent=s;const a=[...Z,...ee].find(c=>c.id===r);a&&(a.sheet_column=s)}return}const N=e.getBoundingClientRect(),V=e.textContent.trim(),M=document.createElement("div");M.className="sheet-col-popup fixed z-[100] bg-white border border-gray-200 rounded-xl shadow-xl p-3",M.style.cssText=`top:${N.bottom+4}px;left:${Math.max(4,N.left-20)}px;min-width:${S.length>0?220:180}px`;const W=(o==null?void 0:o.assignment_name)||(m?"ปลายภาค":"กลางภาค");M.innerHTML=`
        <p class="text-[10px] text-gray-400 mb-2">Sheet → <span class="font-medium text-gray-700">${W}</span>
          ${I?'<span class="ml-1 text-amber-500 text-[9px]">🔒 กำหนดโดยแอดมิน</span>':""}</p>
        ${S.length>0?`
        <div class="grid grid-cols-5 gap-1 mb-2 max-h-32 overflow-y-auto">
          ${S.map(s=>`<button class="scp-opt text-[11px] font-mono py-1.5 rounded-lg border transition-all
            ${s===V?"border-blue-500 bg-blue-50 text-blue-700 font-bold":"border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50"}"
            data-val="${s}" >${s}</button>`).join("")}
        </div>`:""}
        ${I?`<input id="scp-inp" type="hidden" value="${S[0]||V}"/>`:`<input id="scp-inp" type="text" value="${V==="—"?"":V}" placeholder="${S.length>0?"หรือพิมพ์เอง...":"เช่น EK"}" maxlength="6"
          class="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-mono uppercase text-center focus:outline-none focus:border-blue-400"/>`}
        <div class="flex gap-2 mt-2">
          <button id="scp-cancel" class="flex-1 py-1 rounded-lg border border-gray-200 text-xs text-gray-500">ยกเลิก</button>
          <button id="scp-save" class="flex-1 py-1 rounded-lg bg-blue-600 text-white text-xs font-medium">บันทึก</button>
        </div>`,document.body.appendChild(M);const g=M.querySelector("#scp-inp");g.focus(),g.select(),g.addEventListener("input",s=>{s.target.value=s.target.value.toUpperCase()}),M.querySelectorAll(".scp-opt").forEach(s=>{s.addEventListener("click",()=>{g.value=s.dataset.val,M.querySelectorAll(".scp-opt").forEach(a=>{a.className=a.className.replace("border-blue-500 bg-blue-50 text-blue-700 font-bold","border-gray-200 text-gray-600")}),s.className=s.className.replace("border-gray-200 text-gray-600","border-blue-500 bg-blue-50 text-blue-700 font-bold")})});const q=async()=>{const s=g.value.trim().toUpperCase()||null;try{await at(r,{sheet_column:s}),e.textContent=s||"—";const a=[...Z,...ee].find(c=>c.id===r);a&&(a.sheet_column=s),M.remove()}catch{y("บันทึกไม่สำเร็จ","error")}};g.addEventListener("keydown",s=>{s.key==="Enter"&&q()}),M.querySelector("#scp-save").addEventListener("click",q),M.querySelector("#scp-cancel").addEventListener("click",()=>M.remove()),setTimeout(()=>{const s=a=>{!M.contains(a.target)&&a.target!==e&&(M.remove(),document.removeEventListener("click",s))};document.addEventListener("click",s)},100)},nr=(e,r)=>{if(ne(r)){y("คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คะแนนเต็มได้","warning");return}document.querySelectorAll(".max-score-popup").forEach(S=>S.remove());const o=[...Z,...ee].find(S=>S.id===r),m=e.getBoundingClientRect(),i=document.createElement("div");i.className="max-score-popup fixed z-[100] bg-white border border-gray-200 rounded-xl shadow-xl p-3",i.style.cssText=`top:${m.bottom+4}px;left:${Math.max(4,m.left-20)}px;min-width:160px`,i.innerHTML=`
        <p class="text-[10px] text-gray-400 mb-1.5">คะแนนเต็มของคอลัมน์นี้</p>
        <input id="msp-inp" type="number" value="${(o==null?void 0:o.max_score)||0}" min="1" max="9999"
          class="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm text-center focus:outline-none focus:border-blue-400"/>
        <div class="flex gap-2 mt-2">
          <button id="msp-cancel" class="flex-1 py-1 rounded-lg border border-gray-200 text-xs text-gray-500">ยกเลิก</button>
          <button id="msp-save" class="flex-1 py-1 rounded-lg bg-blue-600 text-white text-xs font-medium">บันทึก</button>
        </div>`,document.body.appendChild(i);const $=i.querySelector("#msp-inp");$.focus(),$.select();const u=async()=>{const S=Math.max(1,parseFloat($.value)||1);try{await at(r,{max_score:S}),o&&(o.max_score=S),i.remove(),ve()}catch{y("บันทึกไม่สำเร็จ","error")}};$.addEventListener("keydown",S=>{S.key==="Enter"&&u()}),i.querySelector("#msp-save").addEventListener("click",u),i.querySelector("#msp-cancel").addEventListener("click",()=>i.remove()),setTimeout(()=>{const S=I=>{!i.contains(I.target)&&I.target!==e&&(i.remove(),document.removeEventListener("click",S))};document.addEventListener("click",S)},100)},rr=(e,r,o)=>{var s;(s=document.getElementById("sg-detail-modal"))==null||s.remove();const{midRaw:m,finRaw:i,total:$,grade:u,khuna:S,allMax:I,courseMax:N,coursePoints:V}=o,M=Ye(Z),W=Ye(ee),g=a=>{var n,d;const c=((n=r[a.id])==null?void 0:n.final)??((d=r[a.id])==null?void 0:d.orig)??null,t=c!=null&&a.max_score>0?(c/a.max_score*100).toFixed(0):"—";return`<tr class="border-b border-gray-50">
          <td class="py-1.5 px-3 text-gray-700 text-xs">${a.assignment_name||"—"}</td>
          <td class="py-1.5 px-3 text-center text-xs font-mono text-blue-600">${c??"—"}</td>
          <td class="py-1.5 px-3 text-center text-xs text-gray-400">/${a.max_score||0}</td>
          <td class="py-1.5 px-3 text-center text-xs text-gray-500">${t}%</td>
        </tr>`},q=document.createElement("div");q.id="sg-detail-modal",q.className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4",q.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col">
        <div class="flex items-center gap-3 p-4 border-b flex-shrink-0">
          ${e.image_url?`<img src="${e.image_url}" class="w-9 h-11 rounded-lg object-cover border border-gray-200 shadow-sm"/>`:'<div class="w-9 h-11 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-lg">👤</div>'}
          <div class="flex-1 min-w-0">
            <p class="font-bold text-gray-800 truncate">${e.full_name}</p>
            <p class="text-xs text-gray-400">${e.student_code}</p>
          </div>
          <div class="text-right mr-2">
            <p class="text-2xl font-bold text-purple-700">${P(pt(e.id,u))}</p>
            <p class="text-xs font-medium ${S.cls}">${S.label}</p>
          </div>
          <button id="sg-close" class="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        <div class="overflow-auto flex-1 p-4 space-y-4">
          ${Z.length>0?`<div>
            <h4 class="font-semibold text-blue-700 text-sm mb-2">📘 กลางภาค</h4>
            <table class="w-full text-xs rounded-xl overflow-hidden border border-blue-100">
              <thead><tr class="bg-blue-50 text-gray-500">
                <th class="py-1.5 px-3 text-left">ชื่องาน</th>
                <th class="py-1.5 px-3 text-center">คะแนน</th>
                <th class="py-1.5 px-3 text-center">เต็ม</th>
                <th class="py-1.5 px-3 text-center">%</th>
              </tr></thead>
              <tbody>${Z.map(g).join("")}</tbody>
              <tfoot><tr class="bg-blue-50 font-bold">
                <td class="py-1.5 px-3 text-blue-700">รวม</td>
                <td class="py-1.5 px-3 text-center text-blue-700">${He("mid_subtotal",m,1)}</td>
                <td class="py-1.5 px-3 text-center text-gray-400">/${M}</td>
                <td class="py-1.5 px-3 text-center text-blue-700">${M>0?(m/M*100).toFixed(1):0}%</td>
              </tr></tfoot>
            </table>
          </div>`:""}
          ${ee.length>0?`<div>
            <h4 class="font-semibold text-purple-700 text-sm mb-2">📙 ปลายภาค</h4>
            <table class="w-full text-xs rounded-xl overflow-hidden border border-purple-100">
              <thead><tr class="bg-purple-50 text-gray-500">
                <th class="py-1.5 px-3 text-left">ชื่องาน</th>
                <th class="py-1.5 px-3 text-center">คะแนน</th>
                <th class="py-1.5 px-3 text-center">เต็ม</th>
                <th class="py-1.5 px-3 text-center">%</th>
              </tr></thead>
              <tbody>${ee.map(g).join("")}</tbody>
              <tfoot><tr class="bg-purple-50 font-bold">
                <td class="py-1.5 px-3 text-purple-700">รวม</td>
                <td class="py-1.5 px-3 text-center text-purple-700">${He("fin_subtotal",i,1)}</td>
                <td class="py-1.5 px-3 text-center text-gray-400">/${W}</td>
                <td class="py-1.5 px-3 text-center text-purple-700">${W>0?(i/W*100).toFixed(1):0}%</td>
              </tr></tfoot>
            </table>
          </div>`:""}
          ${Ee&&!Ce?`<div class="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
            <h4 class="mb-1 font-semibold">คะแนนคุณธรรม</h4>
            ${Xt.map(a=>{var c;return`<p>${a.label} ${mn((c=en[e.id])==null?void 0:c[a.key])}/${a.max}</p>`}).join("")}
          </div>`:""}
          <div class="bg-gradient-to-br from-amber-50 to-purple-50 rounded-2xl p-5 text-center border border-amber-100">
            <p class="text-xs text-gray-500 mb-2">คะแนนรวมทั้งภาค</p>
            ${Q&&!Ce?`<p class="mb-1 text-xs text-gray-600">คะแนนรายวิชา ${mn(V)}/${N} · คุณธรรมเต็ม ${Lt}</p>`:""}
            <p class="text-4xl font-extrabold text-amber-700 mb-1">${$>0?$:"—"}<span class="text-base font-normal text-gray-400">/${I||"—"}</span></p>
            <p class="text-2xl font-bold text-purple-700">เกรด ${P(pt(e.id,u))}
              <span class="text-sm font-semibold ${S.cls}"> — ${S.label}</span></p>
          </div>
        </div>
      </div>`,document.body.appendChild(q),q.querySelector("#sg-close").addEventListener("click",()=>q.remove()),q.addEventListener("click",a=>{a.target===q&&q.remove()})};let Wt="",Ot="all",wt="all",Ce=!1,xt=null;const qn=e=>{var m;const r=Wt.trim().toLowerCase();if(r&&!`${e.student_code??""} ${e.full_name??""}`.toLowerCase().includes(r))return!1;const o=Tt(e.id);if(Ot==="incomplete"&&o||Ot==="complete"&&!o)return!1;if(wt!=="all"){const i=String(((m=H[e.id])==null?void 0:m.__force)??"").trim(),{grade:$}=Xe(e.id);if(wt==="flagged"&&!i&&!(o&&$===0)||wt==="special"&&!i)return!1}return!0},sr=()=>{const e=!!Wt.trim()||Ot!=="all"||wt!=="all",r=document.getElementById("grade-filter-badge"),o=document.getElementById("btn-grade-filter");r&&r.classList.toggle("hidden",!e),o&&(o.classList.toggle("bg-indigo-50",e),o.classList.toggle("border-indigo-300",e),o.classList.toggle("text-indigo-700",e));const m=document.getElementById("grade-filter-summary");if(m){const i=f.filter(qn).length;m.textContent=e?`แสดง ${i} จาก ${f.length} คน`:`ทั้งหมด ${f.length} คน`}},Te=()=>{const e=document.getElementById("grade-grid-wrap");e&&(e.querySelectorAll("tr[data-sid]").forEach(r=>{const o=f.find(m=>Number(m.id)===Number(r.dataset.sid));r.style.display=o&&qn(o)?"":"none"}),sr())},Qe=()=>{const e=document.getElementById("grade-grid-wrap");e&&(xt=[],e.querySelectorAll(".grade-input").forEach(r=>{xt.push({el:r,type:"input",val:r.value}),r.value=""}),e.querySelectorAll('[id^="gmid-"],[id^="gfin-"],[id^="gtotal-"],[id^="ggrade-"],[id^="gkhuna-"],[id^="gread-"],.grade-derived-td,.grade-moral-td').forEach(r=>{xt.push({el:r,type:"text",val:r.innerHTML}),r.innerHTML="—"}),window._pp5HideScores=!0)},or=()=>{window._pp5HideScores=!1,xt==null||xt.forEach(({el:e,type:r,val:o})=>{r==="input"?e.value=o:e.innerHTML=o}),xt=null},Gt=()=>{var r,o,m,i,$,u,S;const e=document.getElementById("grade-togglebar");e&&(e.innerHTML=`
        <div class="relative flex w-full items-center justify-between gap-3 px-4 py-2 bg-white">
          <div class="min-w-0">
            <p class="text-[11px] font-semibold text-gray-500">มุมมองและคำสั่งเพิ่มเติม</p>
            <p class="text-[10px] text-gray-400 hidden sm:block">คำสั่งเหล่านี้เปลี่ยนการแสดงผลหรือส่งออกข้อมูลเท่านั้น</p>
          </div>
          <button id="btn-grade-more" type="button"
            class="ml-auto flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition">
            ⚙️ ตัวเลือกเพิ่มเติม <span class="text-[10px]">▾</span>
          </button>
          <div id="grade-more-menu" class="hidden absolute right-4 top-[calc(100%-1px)] z-[70] w-[min(92vw,470px)] max-h-[min(70vh,520px)] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-3 shadow-2xl">
            <div class="mb-3">
              <p class="px-1 mb-1.5 text-[10px] font-bold uppercase tracking-wide text-gray-400">การแสดงผล</p>
              <div class="flex flex-wrap gap-1.5">
                <button id="btn-hide-scores" type="button" class="text-[11px] px-3 py-1.5 rounded-lg font-semibold transition ${Ce?"bg-amber-50 text-amber-700 border border-amber-300":"bg-gray-100 text-gray-500 hover:bg-gray-200"}">
                  👁 ${Ce?"แสดงคะแนน":"ซ่อนคะแนน"}
                </button>
                <button id="btn-round-settings" type="button" class="text-[11px] px-3 py-1.5 rounded-lg font-semibold transition bg-gray-100 text-gray-500 hover:bg-gray-200">🔢 ปัดเลข</button>
                ${vt("khuna","คุณลักษณะ",mt)}
                ${vt("read","การอ่าน",ht)}
                ${vt("scoreColors","🎨 จัดสีช่องคะแนน",Bt,"bg-emerald-500 text-white shadow-sm","bg-gray-100 text-gray-500 hover:bg-gray-200")}
                ${vt("forceGrade","บังคับเกรด",yt,"bg-rose-500 text-white shadow-sm","bg-gray-100 text-gray-500 hover:bg-gray-200")}
                ${vt("bonus","⭐ คะแนนเก็บ/พิเศษ",qe,"bg-amber-500 text-white shadow-sm","bg-amber-50 text-amber-600 border border-amber-200 hover:bg-amber-100")}
                ${qe&&_e.length?vt("formula-link","🔗 เชื่อมสูตร",ft,"bg-violet-500 text-white shadow-sm","bg-violet-50 text-violet-600 border border-violet-200 hover:bg-violet-100"):""}
              </div>
            </div>
            <div class="border-t border-gray-100 pt-3">
              <p class="px-1 mb-1.5 text-[10px] font-bold uppercase tracking-wide text-gray-400">ส่งออกและส่งต่อ</p>
              <div class="flex flex-wrap gap-1.5">
                <button id="btn-export-gradeonline-excel" type="button" class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-teal-600 text-white shadow-sm hover:bg-teal-700 transition">📥 ดาวน์โหลด Excel GradeOnline</button>
                ${et?`
                <button id="btn-export-gradeonline" type="button" class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-purple-600 text-white shadow-sm hover:bg-purple-700 transition">📤 ส่งคะแนนเข้า GradeOnline</button>
                <button id="btn-submit-regrade" type="button" class="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-pink-600 text-white shadow-sm hover:bg-pink-700 transition" title="ส่งรายชื่อนักเรียนที่ติด 0 หรือผลพิเศษเข้าระบบแก้ค้างเก่า">📤 ส่งแก้ค้างเก่า</button>`:""}
              </div>
            </div>
          </div>
        </div>`,(r=document.getElementById("btn-grade-more"))==null||r.addEventListener("click",I=>{var N;I.stopPropagation(),(N=document.getElementById("grade-more-menu"))==null||N.classList.toggle("hidden")}),(o=document.getElementById("grade-more-menu"))==null||o.addEventListener("click",I=>I.stopPropagation()),(m=document.getElementById("btn-hide-scores"))==null||m.addEventListener("click",function(){Ce=!Ce,document.getElementById("grade-grid-wrap")&&(Ce?Qe():or(),Gt())}),(i=document.getElementById("btn-submit-regrade"))==null||i.addEventListener("click",async()=>{const I=document.getElementById("btn-submit-regrade"),N=f.map(V=>{var q;const{grade:M}=Xe(V.id),W=((q=H[V.id])==null?void 0:q.__force)??"";if(Q&&W&&Number(W)>0)return null;const g=W||(M===0&&(!Q||Tt(V.id))?"0":"");return g?{student_id:V.id,grade_failed_at:g}:null}).filter(Boolean);if(!N.length){y("ไม่มีนักเรียนติดในห้องนี้ตอนนี้","info");return}if(confirm(`พบนักเรียนติด ${N.length} คนในห้องนี้ ยืนยันส่งเข้าระบบแก้ค้างเก่าเลยไหม? (รายชื่อที่เคยส่งไปแล้วจะไม่ถูกส่งซ้ำ)`)){I.disabled=!0,I.textContent="กำลังส่ง...";try{const V=await Vr(l.id,N);y(`ส่งสำเร็จ ✅ พบติด ${V.total_failing} คน — เพิ่มเข้าระบบใหม่ ${V.submitted} คน (ที่เหลือมีอยู่แล้ว)`,"success")}catch(V){y("ส่งไม่สำเร็จ: "+ye(V),"error")}finally{I.disabled=!1,I.textContent="📤 ส่งแก้ค้างเก่า"}}}),($=document.getElementById("btn-export-gradeonline-excel"))==null||$.addEventListener("click",()=>{const I=document.getElementById("btn-export-gradeonline-excel"),{records:N,incomplete:V}=kn();if(V.length){const M=V.slice(0,3).map(W=>W.full_name).join(", ");y(`ยังมีนักเรียนกรอกคะแนนไม่ครบ ${V.length} คน${M?` เช่น ${M}`:""} — กรุณากรอกให้ครบก่อนส่งออก`,"error");return}if(!N.length){y("ยังไม่มีข้อมูลคะแนนที่พร้อมส่งออก","error");return}I.disabled=!0;try{as({subjectName:E==null?void 0:E.subject_name,className:l.class_name,records:N}),y(`ดาวน์โหลดไฟล์ Excel แล้ว ${N.length} คน — นำเข้าใน GradeOnline ได้เลย`,"success")}finally{I.disabled=!1}}),(u=document.getElementById("btn-export-gradeonline"))==null||u.addEventListener("click",async()=>{const I=document.getElementById("btn-export-gradeonline"),N=(window._pp5DonorTierIndex??0)>=2,V=is(h==null?void 0:h.id,l.class_name,N);if(!V.allowed){us(V.claimedRoom,l.class_name);return}const{records:M,incomplete:W}=kn();if(W.length){const g=W.slice(0,3).map(q=>q.full_name).join(", ");y(`ยังมีนักเรียนกรอกคะแนนไม่ครบ ${W.length} คน${g?` เช่น ${g}`:""} — กรุณากรอกให้ครบก่อนส่งเข้า GradeOnline`,"error");return}if(!M.length){y("ยังไม่มีข้อมูลคะแนนที่พร้อมส่งเข้า GradeOnline","error");return}if(confirm(`เตรียมส่งคะแนนรวม(เต็ม 100)+เกรดของนักเรียน ${M.length} คนในห้องนี้ไปรอที่ GradeOnline ยืนยันไหม?`)){I.disabled=!0,I.textContent="กำลังเตรียมข้อมูล...";try{const g=await Lr(l.id,h==null?void 0:h.id,E==null?void 0:E.subject_name,l.class_name,M);!N&&!V.claimedRoom&&cs(h==null?void 0:h.id,l.class_name),ms(g,M.length)}catch(g){y("เตรียมข้อมูลไม่สำเร็จ: "+ye(g),"error")}finally{I.disabled=!1,I.textContent="📤 ส่งคะแนนเข้า GradeOnline"}}}),(S=document.getElementById("btn-round-settings"))==null||S.addEventListener("click",Cn),e.querySelectorAll(".grade-toggle").forEach(I=>{I.addEventListener("click",()=>{const N=I.dataset.toggle;N==="forceGrade"&&(yt=!yt),N==="khuna"&&(mt=!mt),N==="read"&&(ht=!ht),N==="scoreColors"&&(Bt=!Bt),N==="bonus"&&(qe=!qe,qe||(ft=!1),qe&&_e.length===0&&y('ยังไม่มีคอลัมน์พิเศษ — กด "จัดการคอลัมน์" เพื่อเพิ่ม',"info")),N==="formula-link"&&(ft=!ft),Ut(),Gt(),ve(),Te(),Ce&&Qe()})}))},Cn=()=>{var m;(m=document.getElementById("round-settings-popup"))==null||m.remove();const e=document.createElement("div");e.id="round-settings-popup",e.className="fixed inset-0 z-[650] flex items-center justify-center bg-black/40 p-4";const r=(i,$,u)=>`
        <div class="flex items-center justify-between gap-2 py-2 border-b border-gray-50 last:border-0">
          <span class="text-xs text-gray-700 truncate">${P($??"")}${u!=null?` <span class="text-gray-400">(เต็ม ${u})</span>`:""}</span>
          <button type="button" class="round-set-toggle flex-shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${Kt(i)?"bg-emerald-500 text-white":"bg-gray-100 text-gray-500"}"
            data-key="${i}">${Kt(i)?"จำนวนเต็ม":"ทศนิยม"}</button>
        </div>`;e.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[85vh] flex flex-col overflow-hidden">
          <div class="px-4 py-3 border-b border-gray-100 flex-shrink-0">
            <h3 class="font-bold text-gray-800 text-sm">🔢 ตั้งค่าการปัดเลขคะแนน</h3>
            <p class="text-[11px] text-gray-500 mt-0.5">คะแนนรายช่องยังเก็บตามจริง ส่วนคะแนนรวมที่เลือกปัดจะใช้คำนวณเกรดด้วย กดบันทึกใช้ร่วมกันเพื่อใช้ในหน้าครู นักเรียน และ ปพ.5</p>
            ${an?'<p class="text-xs text-red-600 mt-1">ยังโหลดค่าร่วมไม่ได้ กรุณาตรวจการติดตั้ง SQL และการเชื่อมต่อ</p>':""}
          </div>
          <div class="overflow-y-auto flex-1 px-4 py-2">
            <p class="text-[11px] font-bold text-amber-600 uppercase tracking-wide mt-2 mb-1">ผลรวม</p>
            <div class="flex items-center justify-between gap-2 py-2 border-b border-gray-100">
              <span class="text-xs text-gray-700">สีเกรดบังคับในเอกสาร ปพ.5</span>
              <button type="button" id="forced-grade-color-toggle" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold ${ut==="red"?"bg-red-500 text-white":"bg-gray-900 text-white"}">${ut==="red"?"สีแดง":"สีดำ"}</button>
            </div>
            ${r("mid_subtotal","รวมกลางภาค")}
            ${r("fin_subtotal","รวมปลายภาค")}
            ${r("total","คะแนนรวมทั้งหมด")}
            ${Z.length?`<p class="text-[11px] font-bold text-blue-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์กลางภาค</p>${Z.map(i=>r(i.id,i.assignment_name,i.max_score)).join("")}`:""}
            ${ee.length?`<p class="text-[11px] font-bold text-purple-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์ปลายภาค</p>${ee.map(i=>r(i.id,i.assignment_name,i.max_score)).join("")}`:""}
            ${je.length?`<p class="text-[11px] font-bold text-teal-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์อื่นๆ</p>${je.map(i=>r(i.id,i.assignment_name,i.max_score)).join("")}`:""}
            ${We.length?`<p class="text-[11px] font-bold text-indigo-600 uppercase tracking-wide mt-3 mb-1">คอลัมน์คำนวณสูตร</p>${We.map(i=>r(`derived_${i.id}`,i.assignment_name,i.max_score)).join("")}`:""}
            ${qe&&_e.length?`<p class="text-[11px] font-bold text-amber-500 uppercase tracking-wide mt-3 mb-1">คะแนนเก็บ/พิเศษ</p>${_e.map(i=>r(i.id,i.assignment_name,i.max_score)).join("")}`:""}
          </div>
          <div class="px-4 py-3 border-t border-gray-100 flex-shrink-0">
            <button id="round-settings-save" class="w-full mb-2 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold">บันทึกใช้ร่วมกัน</button>
            <button id="round-settings-close" class="w-full py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-semibold hover:bg-gray-200">ปิด</button>
          </div>
        </div>`,document.body.appendChild(e);const o=()=>e.remove();e.querySelector("#round-settings-save").addEventListener("click",async i=>{const $=i.currentTarget;$.disabled=!0,$.textContent="กำลังบันทึก…",e.querySelectorAll(".round-set-toggle").forEach(u=>{u.disabled=!0});try{await Ir(l.id,{...On(ct),forcedGradeColor:ut}),an=!1,Ut(),y("บันทึกค่าปัดเลขร่วมสำหรับครู นักเรียน และ ปพ.5 แล้ว","success"),o()}catch(u){y("บันทึกค่าร่วมไม่สำเร็จ กรุณาตรวจการติดตั้ง SQL: "+ye(u),"error"),$.disabled=!1,$.textContent="บันทึกใช้ร่วมกัน",e.querySelectorAll(".round-set-toggle").forEach(S=>{S.disabled=!1})}}),e.querySelector("#round-settings-close").addEventListener("click",o),e.querySelector("#forced-grade-color-toggle").addEventListener("click",i=>{ut=ut==="red"?"black":"red",i.currentTarget.className=`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${ut==="red"?"bg-red-500 text-white":"bg-gray-900 text-white"}`,i.currentTarget.textContent=ut==="red"?"สีแดง":"สีดำ"}),e.addEventListener("click",i=>{i.target===e&&o()}),e.querySelectorAll(".round-set-toggle").forEach(i=>{i.addEventListener("click",()=>{const $=i.dataset.key;ct[$]=!ct[$],Ut(),ve(),Cn()})})};let rt=null;const ar=e=>{if(rt=rt===e.id?null:e.id,ve(),rt!=null){const r=document.getElementById("grade-formula-input");r==null||r.focus(),r==null||r.setSelectionRange(r.value.length,r.value.length)}},lr=()=>{const e=[...Z,...ee].find(o=>o.id===rt);if(!e)return"";const r=dt.map(o=>`<button type="button" data-formula-var="${o.var}"
        class="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-white px-2.5 py-1.5 text-xs hover:bg-violet-50 hover:border-violet-400">
        <span class="font-mono font-bold text-violet-700">${o.var}</span><span>${P(o.assignment_name)}</span>
      </button>`).join("")||'<span class="text-xs text-gray-400">ยังไม่มีคอลัมน์คะแนนพิเศษให้เลือก</span>';return`<section class="sticky top-0 z-40 border-b border-violet-200 bg-violet-50/95 p-3 shadow-sm backdrop-blur" data-formula-editor>
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div><h3 class="text-sm font-bold text-violet-900">🔗 สูตรคะแนน: ${P(e.assignment_name)}</h3>
            <p class="text-[11px] text-violet-700">พิมพ์ = เพื่อเริ่มสูตร เช่น =SUM( แล้วคลิกคอลัมน์เพื่อแทรกตัวแปร · สูตรจะบวกเพิ่มและไม่เกินคะแนนเต็ม</p></div>
          <button type="button" id="grade-formula-close" class="rounded-lg px-2 py-1 text-xs text-gray-500 hover:bg-white">ปิด</button>
        </div>
        <div class="mt-2 flex flex-wrap gap-2">
          <input id="grade-formula-input" type="text" value="${P(e.bonus_formula??"")}"
            placeholder="พิมพ์ =SUM( หรือ = แล้วเลือกคอลัมน์"
            class="min-w-[240px] flex-1 rounded-lg border border-violet-300 bg-white px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-violet-200" />
          <button type="button" id="grade-formula-test" class="rounded-lg bg-violet-100 px-3 py-2 text-xs font-medium text-violet-800 hover:bg-violet-200">ทดสอบ</button>
          ${e.bonus_formula?'<button type="button" id="grade-formula-clear" class="rounded-lg border border-red-200 px-3 py-2 text-xs text-red-600 hover:bg-red-50">ลบสูตร</button>':""}
          <button type="button" id="grade-formula-save" class="rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-700">บันทึกสูตร</button>
        </div>
        <div id="grade-formula-templates" class="mt-2 hidden flex-wrap items-center gap-1.5">
          <span class="mr-1 text-[11px] text-gray-500">สูตรตัวอย่าง:</span>
          ${["=SUM(","=MIN(","=MAX(","=AVG(","=IF("].map(o=>`<button type="button" data-formula-template="${o}" class="rounded-md border border-violet-200 bg-white px-2 py-1 font-mono text-[11px] text-violet-700 hover:bg-violet-100">${o}</button>`).join("")}
        </div>
        <div class="mt-2 flex flex-wrap items-center gap-1.5"><span class="text-[11px] text-gray-500">คลิกคอลัมน์เพื่อแทรก:</span>${r}</div>
        <p id="grade-formula-result" class="mt-1 hidden text-xs"></p>
      </section>`},dr=e=>{var $;const r=[...Z,...ee].find(u=>u.id===rt);if(!r)return;const o=e.querySelector("#grade-formula-input"),m=e.querySelector("#grade-formula-templates"),i=u=>{const S=o.selectionStart??o.value.length,I=o.selectionEnd??S;o.setRangeText(u,S,I,"end"),o.focus(),o.dispatchEvent(new Event("input",{bubbles:!0}))};o.addEventListener("input",()=>m.classList.toggle("hidden",!o.value.trim().startsWith("="))),m.classList.toggle("hidden",!o.value.trim().startsWith("=")),e.querySelectorAll("[data-formula-template]").forEach(u=>u.addEventListener("click",()=>{o.value=u.dataset.formulaTemplate,o.focus(),o.setSelectionRange(o.value.length,o.value.length),m.classList.remove("hidden")})),e.querySelectorAll("[data-formula-var]").forEach(u=>u.addEventListener("click",()=>i(u.dataset.formulaVar))),e.querySelector("#grade-formula-close").addEventListener("click",()=>{rt=null,ve()}),e.querySelector("#grade-formula-test").addEventListener("click",()=>{const u=e.querySelector("#grade-formula-result"),S=Ct(o.value,Object.fromEntries(dt.map(I=>[I.var,5])));u.classList.remove("hidden"),u.className=`mt-1 text-xs ${S==null?"text-red-600":"text-emerald-700"}`,u.textContent=S==null?"สูตรยังไม่สมบูรณ์หรือไม่ถูกต้อง":`ตัวอย่างเมื่อแต่ละคอลัมน์มี 5 คะแนน: โบนัสที่ได้ ${S} คะแนน`}),($=e.querySelector("#grade-formula-clear"))==null||$.addEventListener("click",async()=>{try{await at(r.id,{bonus_formula:null,bonus_formula_refs:[]}),r.bonus_formula=null,r.bonus_formula_refs=[],rt=null,y("ลบสูตรแล้ว ✅","success"),Gt(),ve(),Te(),Ce&&Qe()}catch{y("บันทึกไม่สำเร็จ","error")}}),e.querySelector("#grade-formula-save").addEventListener("click",async u=>{const S=o.value.trim();if(!S){y("กรุณากรอกสูตร","warning");return}if(Ct(S,Object.fromEntries(dt.map(N=>[N.var,5])))==null){y("สูตรยังไม่สมบูรณ์หรือไม่ถูกต้อง","warning");return}const I=u.currentTarget;I.disabled=!0,I.textContent="กำลังบันทึก…";try{await at(r.id,{bonus_formula:S,bonus_formula_refs:dt.map(N=>({var:N.var,col_id:N.id}))}),r.bonus_formula=S,r.bonus_formula_refs=dt.map(N=>({var:N.var,col_id:N.id})),rt=null,y("บันทึกสูตรแล้ว ✅","success"),Gt(),ve(),Te(),Ce&&Qe()}catch{y("บันทึกไม่สำเร็จ","error"),I.disabled=!1,I.textContent="บันทึกสูตร"}})},Ln=(()=>{var o;const e={};for(const m of $e)ne(m)&&(e[o=m.assignment_name]??(e[o]=[])).push(m);const r=new Set;for(const m of Object.values(e))if(!(m.length<=1)){m.sort((i,$)=>i.id-$.id);for(const i of m.slice(1))r.add(i.id)}return r})(),ir=()=>{var N,V,M,W;(N=document.getElementById("manage-cols-modal"))==null||N.remove();const e=document.createElement("div");e.id="manage-cols-modal",e.className="fixed inset-0 z-[600] flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4";const r=(g,q=[])=>{const s=ne(g),a=s&&Ln.has(g.id),c=s&&!a,t=q.findIndex(p=>p.id===g.id),n=!s&&t>0&&!ne(q[t-1]),d=!s&&t>=0&&t<q.length-1;return`
        <div class="flex items-center gap-2 px-3 py-2 rounded-xl border ${c?"border-emerald-100 bg-emerald-50/70":a?"border-amber-200 bg-amber-50/70":"border-gray-100 hover:border-gray-200 bg-gray-50/60"}">
          ${c?'<span class="w-4 text-emerald-500 text-xs flex-shrink-0">🔒</span>':a?`<input type="checkbox" class="mcm-cb w-4 h-4 rounded accent-amber-500 flex-shrink-0" data-colid="${g.id}" title="คอลัมน์ซ้ำ (ระบบสร้างผิดพลาด)" />`:`<input type="checkbox" class="mcm-cb w-4 h-4 rounded accent-red-500 flex-shrink-0" data-colid="${g.id}" />`}
          <div class="flex flex-col gap-0.5 flex-shrink-0">
            <button class="mcm-move text-[10px] leading-none px-1 rounded ${n?"text-gray-400 hover:bg-gray-200":"text-gray-200 cursor-default"}"
              data-colid="${g.id}" data-dir="up" ${n?"":"disabled"}>▲</button>
            <button class="mcm-move text-[10px] leading-none px-1 rounded ${d?"text-gray-400 hover:bg-gray-200":"text-gray-200 cursor-default"}"
              data-colid="${g.id}" data-dir="down" ${d?"":"disabled"}>▼</button>
          </div>
          <span class="flex-1 text-xs text-gray-700 truncate">${g.assignment_name||"—"}${a?' <span class="text-amber-600 font-semibold">(ซ้ำ)</span>':""}</span>
          <span class="text-[11px] text-gray-400">/${g.max_score||0}</span>
          ${s?"":`
          <button class="mcm-sync-toggle text-[10px] font-semibold px-1.5 py-0.5 rounded-lg flex-shrink-0 ${g.auto_attendance_sync?"bg-emerald-50 text-emerald-700":"text-gray-300 hover:bg-gray-100 hover:text-gray-500"}"
            data-colid="${g.id}"
            title="${g.auto_attendance_sync?"ปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติ":"เปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติ — sync ทุกครั้งที่เปิดหน้าบันทึกคะแนน ข้ามคนที่เคยแก้คะแนนด้วยมือ"}">🔄</button>`}
          ${c?'<span class="text-[10px] text-emerald-700 font-semibold">ล็อก</span>':`<button class="mcm-del text-gray-300 hover:text-red-400 text-lg transition-colors px-1 rounded hover:bg-red-50"
                data-colid="${g.id}" title="ลบคอลัมน์${a?"ซ้ำ":""}">🗑</button>`}
        </div>`},o=g=>`
        <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-amber-100 bg-amber-50/40">
          <input type="text" class="mcm-bonus-name flex-1 text-xs text-amber-800 bg-transparent border-b border-transparent focus:border-amber-300 focus:outline-none px-0.5 min-w-0"
            value="${(g.assignment_name||"").replace(/"/g,"&quot;")}" data-bonusid="${g.id}" />
          <span class="text-[11px] text-amber-400 flex-shrink-0">${g.max_score?"/"+g.max_score:"∞"}</span>
          <button class="mcm-bonus-del text-gray-300 hover:text-red-400 text-lg transition-colors px-1 rounded hover:bg-red-50 flex-shrink-0"
            data-colid="${g.id}" title="ลบคอลัมน์">🗑</button>
        </div>`,m=g=>{var q,s;return`
        <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-teal-100 bg-teal-50/40">
          <span class="flex-1 text-xs text-teal-800 truncate">${P(g.assignment_name||"—")}</span>
          <span class="text-[10px] text-teal-500 flex-shrink-0 truncate max-w-[90px]" title="เชื่อมกับ: ${P(((q=Ae[g.link_column_id])==null?void 0:q.assignment_name)??"ยังไม่ได้เชื่อม")}">🔗 ${P(((s=Ae[g.link_column_id])==null?void 0:s.assignment_name)??"—")}</span>
          <button class="mcm-override-del text-gray-300 hover:text-red-400 text-lg transition-colors px-1 rounded hover:bg-red-50 flex-shrink-0"
            data-colid="${g.id}" title="ลบคอลัมน์">🗑</button>
        </div>`};e.innerHTML=`<div class="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[80vh] flex flex-col">
        <div class="flex items-center justify-between px-5 py-4 border-b flex-shrink-0">
          <div>
            <h3 class="font-bold text-gray-800">⚙️ จัดการคอลัมน์คะแนน</h3>
            <p class="text-xs text-gray-400 mt-0.5">ลบหรือเพิ่มคอลัมน์คะแนน</p>
          </div>
          <button id="mcm-close" class="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        <div class="overflow-auto flex-1 p-5 space-y-4">
          ${Z.length<5||ee.length<5?`
          <div class="bg-indigo-50 border border-indigo-100 rounded-xl p-3 flex items-center gap-3">
            <span class="text-xl">✨</span>
            <div class="flex-1">
              <p class="text-xs font-medium text-indigo-800">เติมคอลัมน์เริ่มต้นครบ 5+5</p>
              <p class="text-[11px] text-indigo-400">สร้างคอลัมน์เปล่าจนครบกลางภาค 5 + ปลายภาค 5</p>
            </div>
            <button id="mcm-fill-default" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition flex-shrink-0">เติมให้ครบ</button>
          </div>`:""}
          <!-- bulk bar -->
          <div id="mcm-bulk-bar" class="hidden flex items-center justify-between gap-3 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
            <p id="mcm-bulk-count" class="text-xs font-semibold text-red-700">เลือก 0 รายการ</p>
            <button id="mcm-bulk-del" class="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-bold transition">🗑️ ลบที่เลือก</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-blue-700 text-sm">📘 กลางภาค <span class="font-normal text-gray-400">(${Z.length} คอลัมน์)</span></h4>
            </div>
            <div class="mcm-col-list space-y-1.5">${Z.map(g=>r(g,Z)).join("")}</div>
            <button class="mcm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-blue-200 text-blue-500 hover:border-blue-400 hover:bg-blue-50 text-sm transition-colors" data-type="midterm">＋ เพิ่มคอลัมน์กลางภาค</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-purple-700 text-sm">📙 ปลายภาค <span class="font-normal text-gray-400">(${ee.length} คอลัมน์)</span></h4>
            </div>
            <div class="mcm-col-list space-y-1.5">${ee.map(g=>r(g,ee)).join("")}</div>
            <button class="mcm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-purple-200 text-purple-500 hover:border-purple-400 hover:bg-purple-50 text-sm transition-colors" data-type="final">＋ เพิ่มคอลัมน์ปลายภาค</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-amber-600 text-sm">⭐ คะแนนพิเศษ (Bonus) <span class="font-normal text-gray-400">(${_e.length} คอลัมน์)</span></h4>
            </div>
            <div id="mcm-bonus-list" class="space-y-1.5">${_e.map(o).join("")}</div>
            <button id="mcm-add-bonus" class="mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-amber-200 text-amber-500 hover:border-amber-400 hover:bg-amber-50 text-sm transition-colors">＋ เพิ่มคอลัมน์พิเศษ</button>
          </div>
          <div>
            <div class="flex items-center justify-between mb-2">
              <h4 class="font-semibold text-teal-700 text-sm">🔄 ปรับคะแนน <span class="font-normal text-gray-400">(${je.length} คอลัมน์)</span></h4>
            </div>
            <p class="text-[11px] text-gray-400 mb-1.5">ไม่นับใน 100 · นักเรียนไม่เห็น · ไม่ลงเอกสาร ปพ.5</p>
            <div id="mcm-override-list" class="space-y-1.5">${je.map(m).join("")}</div>
            <button id="mcm-add-override" class="mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-teal-200 text-teal-600 hover:border-teal-400 hover:bg-teal-50 text-sm transition-colors">＋ เพิ่มคอลัมน์ปรับคะแนน</button>
          </div>
        </div>
      </div>`,document.body.appendChild(e),e.querySelector("#mcm-close").addEventListener("click",()=>e.remove());const i=(g,q)=>{var a;(a=document.getElementById("mcm-del-confirm"))==null||a.remove();const s=document.createElement("div");s.id="mcm-del-confirm",s.className="fixed inset-0 z-[700] flex items-center justify-center p-6",s.style.background="rgba(0,0,0,0.5)",s.innerHTML=`
          <div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
            <div class="text-3xl mb-3">🗑️</div>
            <h4 class="font-bold text-gray-800 mb-2">ยืนยันการลบ</h4>
            <p class="text-sm text-gray-500 leading-relaxed mb-5">${g}</p>
            <div class="flex gap-3">
              <button id="mcm-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 transition">ยกเลิก</button>
              <button id="mcm-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition">ลบเลย</button>
            </div>
          </div>`,document.body.appendChild(s),s.querySelector("#mcm-conf-no").addEventListener("click",()=>s.remove()),s.querySelector("#mcm-conf-yes").addEventListener("click",()=>{s.remove(),q()})},$=()=>{e.querySelectorAll(".mcm-col-list").forEach((g,q)=>{const s=q===0?Z:ee;g.innerHTML=s.map(a=>r(a,s)).join("")}),u()},u=()=>{var q;e.querySelectorAll(".mcm-move").forEach(s=>{s.addEventListener("click",async()=>{if(s.disabled)return;const a=parseInt(s.dataset.colid),c=s.dataset.dir,t=Z.findIndex(x=>x.id===a)!==-1?Z:ee,n=t.findIndex(x=>x.id===a),d=c==="up"?n-1:n+1;if(d<0||d>=t.length||ne(t[d]))return;const p=t[n],w=t[d];t[n]=w,t[d]=p;const C=p.sort_order??(n+1)*10,L=w.sort_order??(d+1)*10;p.sort_order=L,w.sort_order=C,await Nr([{id:p.id,sort_order:L},{id:w.id,sort_order:C}]),ve(),$()})}),e.querySelectorAll(".mcm-sync-toggle").forEach(s=>{s.addEventListener("click",()=>{const a=parseInt(s.dataset.colid),c=[...Z,...ee].find(d=>d.id===a);if(!c)return;const t=!c.auto_attendance_sync,n=async()=>{try{await Mr(a,t),c.auto_attendance_sync=t,y(t?"เปิดใช้งานแล้ว — คะแนนจะดึงจากเช็คชื่อให้อัตโนมัติทุกครั้งที่เปิดหน้านี้ ✅":"ปิดใช้งานแล้ว","success"),$()}catch{y("บันทึกไม่สำเร็จ","error")}};t?i(`เปิดใช้งานดึงคะแนนจากเช็คชื่ออัตโนมัติให้คอลัมน์ <span class="font-semibold">"${c.assignment_name}"</span>?<br/><span class="text-xs text-gray-500">ระบบจะคำนวณ %มาเรียนใส่ให้ทุกครั้งที่เปิดหน้าบันทึกคะแนน — คนที่เคยแก้คะแนนด้วยมือไว้ก่อนจะไม่ถูกทับ</span>`,n):n()})}),e.querySelectorAll(".mcm-del").forEach(s=>{s.addEventListener("click",()=>{const a=parseInt(s.dataset.colid),c=[...Z,...ee].find(n=>n.id===a),t=Ln.has(a);if(ne(a)&&!t){y("คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถลบได้","warning");return}i(t?`คอลัมน์นี้เป็น <span class="font-semibold">คอลัมน์ซ้ำ</span> ของ "${(c==null?void 0:c.assignment_name)||""}" (เกิดจากระบบสร้างคอลัมน์ซ้ำผิดพลาด)<br/><span class="text-xs text-gray-500">คะแนนของคอลัมน์นี้เป็นค่าที่ระบบเติมอัตโนมัติ ลบได้อย่างปลอดภัย — ระบบจะเติมคะแนนกลับให้ถูกต้องในคอลัมน์ที่เหลือของรอบถัดไป</span>`:`ต้องการลบ <span class="font-semibold">"${(c==null?void 0:c.assignment_name)||"คอลัมน์นี้"}"</span> ใช่ไหม?<br/><span class="text-xs text-red-500">คะแนนทั้งหมดของคอลัมน์นี้จะถูกลบด้วย</span>`,async()=>{var n,d;try{await It(a);const p=Z.findIndex(L=>L.id===a),w=ee.findIndex(L=>L.id===a);p!==-1&&Z.splice(p,1),w!==-1&&ee.splice(w,1),y("ลบคอลัมน์แล้ว ✅","success"),ve();const C=e.querySelector(".overflow-auto");C&&((d=(n=C.querySelector(".space-y-1\\.5"))==null?void 0:n.remove)==null||d.call(n),e.querySelectorAll(".mcm-col-list").forEach((L,x)=>{const k=x===0?Z:ee;L.innerHTML=k.map(B=>r(B,k)).join("")}),u())}catch{y("ลบไม่สำเร็จ","error")}})})});const g=()=>{const s=[...e.querySelectorAll(".mcm-cb:checked")],a=e.querySelector("#mcm-bulk-bar");if(a){a.classList.toggle("hidden",s.length===0);const c=a.querySelector("#mcm-bulk-count");c&&(c.textContent=`เลือก ${s.length} รายการ`)}};e.querySelectorAll(".mcm-cb").forEach(s=>s.addEventListener("change",g)),(q=e.querySelector("#mcm-bulk-del"))==null||q.addEventListener("click",()=>{const s=[...e.querySelectorAll(".mcm-cb:checked")];if(!s.length)return;const a=s.map(c=>{const t=[...Z,...ee].find(n=>n.id===parseInt(c.dataset.colid));return(t==null?void 0:t.assignment_name)??`ID ${c.dataset.colid}`}).join(", ");i(`ลบ ${s.length} คอลัมน์:<br/><span class="font-semibold text-sm">${a}</span>`,async()=>{try{for(const c of s){const t=parseInt(c.dataset.colid);await It(t);const n=Z.findIndex(p=>p.id===t),d=ee.findIndex(p=>p.id===t);n!==-1&&Z.splice(n,1),d!==-1&&ee.splice(d,1)}y(`ลบ ${s.length} คอลัมน์แล้ว ✅`,"success"),ve(),e.querySelectorAll(".mcm-col-list").forEach((c,t)=>{c.innerHTML=(t===0?Z:ee).map(r).join("")}),u()}catch{y("ลบไม่สำเร็จ","error")}})})};u();const S=()=>{e.querySelectorAll(".mcm-bonus-name").forEach(g=>{g.addEventListener("blur",async()=>{const q=parseInt(g.dataset.bonusid),s=g.value.trim();if(s)try{await at(q,{assignment_name:s});const a=_e.find(c=>c.id===q);a&&(a.assignment_name=s),ve()}catch{y("บันทึกไม่สำเร็จ","error")}}),g.addEventListener("keydown",q=>{q.key==="Enter"&&(q.preventDefault(),g.blur())})}),e.querySelectorAll(".mcm-bonus-del").forEach(g=>{g.addEventListener("click",()=>{const q=parseInt(g.dataset.colid),s=_e.find(a=>a.id===q);i(`ลบคอลัมน์พิเศษ <span class="font-semibold">"${(s==null?void 0:s.assignment_name)||"คอลัมน์นี้"}"</span>?<br/><span class="text-xs text-red-500">คะแนนที่บันทึกไว้จะถูกลบด้วย</span>`,async()=>{try{await It(q);const a=_e.findIndex(t=>t.id===q);a!==-1&&_e.splice(a,1),y("ลบคอลัมน์พิเศษแล้ว ✅","success"),ve();const c=e.querySelector("#mcm-bonus-list");c&&(c.innerHTML=_e.map(o).join(""),S())}catch{y("ลบไม่สำเร็จ","error")}})})})};S();const I=()=>{e.querySelectorAll(".mcm-override-del").forEach(g=>{g.addEventListener("click",()=>{const q=parseInt(g.dataset.colid),s=je.find(a=>a.id===q);i(`ลบคอลัมน์ปรับคะแนน <span class="font-semibold">"${(s==null?void 0:s.assignment_name)||"คอลัมน์นี้"}"</span>?<br/><span class="text-xs text-red-500">คะแนนที่บันทึกไว้จะถูกลบด้วย (คะแนนในคอลัมน์หลักที่เคยปรับไปแล้วจะไม่ถูกย้อนกลับ)</span>`,async()=>{try{await It(q);const a=je.findIndex(t=>t.id===q);a!==-1&&je.splice(a,1),y("ลบคอลัมน์ปรับคะแนนแล้ว ✅","success"),ve();const c=e.querySelector("#mcm-override-list");c&&(c.innerHTML=je.map(m).join(""),I())}catch{y("ลบไม่สำเร็จ","error")}})})})};I(),(V=e.querySelector("#mcm-add-override"))==null||V.addEventListener("click",()=>{var s;(s=document.getElementById("quick-add-override-mcm"))==null||s.remove();const g=nn,q=document.createElement("div");q.id="quick-add-override-mcm",q.className="fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4",q.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-3">
            <h3 class="font-bold text-teal-700">🔄 เพิ่มคอลัมน์ปรับคะแนน</h3>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">ชื่อคอลัมน์ <span class="text-red-400">*</span></label>
              <input id="qom-name" type="text" placeholder="เช่น คะแนนสอบปรับ"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-200"/>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">เชื่อมกับคอลัมน์หลัก <span class="text-red-400">*</span></label>
              <select id="qom-link" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-200">
                <option value="">— เลือกคอลัมน์ —</option>
                ${g.map(a=>`<option value="${a.id}">${P(a.assignment_name)} (${P(a.assignment_type??"—")} · เต็ม ${a.max_score??"—"})</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">วิธีปรับคะแนน</label>
              <select id="qom-mode" class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-200">
                <option value="max">ใช้คะแนนที่มากกว่า (เขียนทับเฉพาะตอนคะแนนใหม่สูงกว่า)</option>
                <option value="add">บวกเพิ่มจากคะแนนตั้งต้น (คะแนนใหม่ = คะแนนตั้งต้น + คอลัมน์นี้เสมอ)</option>
              </select>
            </div>
            <div class="flex gap-3 pt-1">
              <button id="qom-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="qom-save" class="flex-1 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold">เพิ่ม</button>
            </div>
          </div>`,document.body.appendChild(q),q.querySelector("#qom-cancel").addEventListener("click",()=>q.remove()),q.querySelector("#qom-name").focus(),q.querySelector("#qom-save").addEventListener("click",async()=>{const a=q.querySelector("#qom-name").value.trim(),c=Number(q.querySelector("#qom-link").value)||null,t=q.querySelector("#qom-mode").value==="add"?"add":"max";if(!a){y("กรุณากรอกชื่อคอลัมน์","warning");return}if(!c){y("กรุณาเลือกคอลัมน์ที่จะเชื่อม","warning");return}const n=g.find(p=>p.id===c),d=q.querySelector("#qom-save");d.disabled=!0,d.textContent="⏳";try{await Ze({class_id:l.id,assignment_name:a,assignment_type:"คะแนนพิเศษ",sheet_column:"",max_score:(n==null?void 0:n.max_score)??null,column_type:"override",link_column_id:c,override_mode:t}),q.remove(),e.remove(),Oe(h,l),y(`เพิ่ม "${a}" แล้ว ✅`,"success")}catch(p){y("เพิ่มไม่สำเร็จ: "+ye(p),"error"),d.disabled=!1,d.textContent="เพิ่ม"}})}),(M=e.querySelector("#mcm-add-bonus"))==null||M.addEventListener("click",()=>{var q;(q=document.getElementById("quick-add-bonus-mcm"))==null||q.remove();const g=document.createElement("div");g.id="quick-add-bonus-mcm",g.className="fixed inset-0 z-[700] flex items-center justify-center bg-black/40 p-4",g.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-3">
            <h3 class="font-bold text-amber-700">⭐ เพิ่มคอลัมน์พิเศษ</h3>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">ชื่อคอลัมน์ <span class="text-red-400">*</span></label>
              <input id="qbm-name" type="text" placeholder="เช่น ส่งการบ้าน, ความตั้งใจ"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"/>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">คะแนนเต็ม <span class="text-gray-400 font-normal">(ไม่บังคับ)</span></label>
              <input id="qbm-max" type="number" min="0" placeholder="ไม่จำกัด"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200"/>
            </div>
            <div class="flex gap-3 pt-1">
              <button id="qbm-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="qbm-save" class="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold">เพิ่ม</button>
            </div>
          </div>`,document.body.appendChild(g),g.querySelector("#qbm-cancel").addEventListener("click",()=>g.remove()),g.querySelector("#qbm-name").focus(),g.querySelector("#qbm-save").addEventListener("click",async()=>{const s=g.querySelector("#qbm-name").value.trim(),a=g.querySelector("#qbm-max").value?parseFloat(g.querySelector("#qbm-max").value):null;if(!s){y("กรุณากรอกชื่อคอลัมน์","warning");return}const c=g.querySelector("#qbm-save");c.disabled=!0,c.textContent="⏳";try{const t=await Ze({class_id:l.id,assignment_name:s,assignment_type:"คะแนนพิเศษ",sheet_column:"",max_score:a,column_type:"bonus",formula:null,formula_refs:[]});g.remove(),e.remove(),Oe(h,l),y(`เพิ่ม "${s}" แล้ว ✅`,"success")}catch(t){y("เพิ่มไม่สำเร็จ: "+ye(t),"error"),c.disabled=!1,c.textContent="เพิ่ม"}})}),e.querySelectorAll(".mcm-add").forEach(g=>{g.addEventListener("click",()=>{e.remove(),Vn(l,g.dataset.type,()=>Oe(h,l))})}),(W=e.querySelector("#mcm-fill-default"))==null||W.addEventListener("click",async()=>{const g=e.querySelector("#mcm-fill-default");g.disabled=!0,g.textContent="กำลังสร้าง...";try{const q=Math.max(0,5-Z.length),s=Math.max(0,5-ee.length),a=(c,t)=>Ze({class_id:l.id,assignment_name:`คะแนนที่ ${t}`,max_score:20,assignment_type:c,sheet_column:""});for(let c=1;c<=q;c++)await a("midterm",Z.length+c);for(let c=1;c<=s;c++)await a("final",ee.length+c);e.remove(),Oe(h,l)}catch{y("สร้างคอลัมน์ไม่สำเร็จ","error"),g.disabled=!1,g.textContent="เติมให้ครบ"}})},cr=e=>{if(!ht)return'<td class="border border-sky-100 text-center text-gray-300 text-[10px]">—</td>';const r=fn[e];return r?'<td class="border border-sky-100 text-center bg-sky-50/40 text-[11px] font-semibold '+r.cls+'" id="gread-'+e+'">'+r.label+"</td>":'<td class="border border-sky-100 text-center text-gray-300 text-[10px]" id="gread-'+e+'">—</td>'},ur=e=>{const r=new Date(e);return`${r.getDate()}/${r.getMonth()+1} ${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`},mr=(e,r,o,m)=>{var I;if((I=document.getElementById("score-hist-popup"))==null||I.remove(),!(m!=null&&m.length))return;let i="",$=0;m.forEach((N,V)=>{$+=N.d,V===0?i+=String(N.d):i+=N.d>=0?` + ${N.d}`:` − ${Math.abs(N.d)}`}),i+=` = ${Math.round($*1e3)/1e3}`;const u=f.find(N=>N.id===e),S=document.createElement("div");S.id="score-hist-popup",S.className="fixed inset-0 z-[450] flex items-end sm:items-center justify-center p-4",S.style.background="rgba(0,0,0,0.4)",S.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
          <div class="bg-indigo-50 px-5 py-3 border-b border-indigo-100">
            <p class="font-bold text-indigo-700 text-sm">ประวัติคะแนน — ${P(o)}</p>
            <p class="text-xs text-indigo-400">${P((u==null?void 0:u.full_name)??"")}</p>
          </div>
          <div class="p-4">
            <div class="space-y-1 mb-3 max-h-44 overflow-y-auto">
              ${m.map(N=>`
                <div class="flex justify-between items-center text-xs py-1 border-b border-gray-50">
                  <span class="text-gray-400">${ur(N.at)}</span>
                  <span class="font-semibold ${N.d>=0?"text-emerald-600":"text-rose-600"}">${N.d>=0?"+":""}${N.d}</span>
                </div>`).join("")}
            </div>
            <div class="bg-indigo-50 rounded-xl px-3 py-2 text-xs font-mono text-indigo-700 text-center">${i}</div>
          </div>
          <div class="px-5 pb-4 flex gap-2">
            <button id="hist-reset" class="flex-1 py-2 rounded-xl border border-rose-200 text-rose-600 text-xs hover:bg-rose-50 transition">รีเซ็ตประวัติ</button>
            <button id="hist-close" class="flex-1 py-2 rounded-xl border border-gray-200 text-gray-500 text-xs hover:bg-gray-50 transition">ปิด</button>
          </div>
        </div>`,document.body.appendChild(S),S.querySelector("#hist-close").addEventListener("click",()=>S.remove()),S.querySelector("#hist-reset").addEventListener("click",async()=>{var V,M,W,g,q;const N=(M=(V=H[e])==null?void 0:V[r])==null?void 0:M.final;if(N==null){S.remove();return}try{const s=await qt(l.id,e,r,N,{});if(s){H[e]||(H[e]={}),H[e][r]={orig:((W=s.history[0])==null?void 0:W.d)??s.final,retake:null,final:s.final,history:s.history};const a=document.getElementById("grade-grid-wrap"),c=a==null?void 0:a.querySelector(`.grade-input[data-sid="${e}"][data-col="${r}"]`);c&&(c.value=s.final!==null?String(s.final):""),(q=(g=c==null?void 0:c.closest("td"))==null?void 0:g.querySelector(".hist-indicator"))==null||q.remove(),y("รีเซ็ตประวัติแล้ว","success"),await _applyOverrideIfNeeded(e,r)}}catch{y("ไม่สำเร็จ","error")}S.remove()}),S.addEventListener("click",N=>{N.target===S&&S.remove()})},pr=(e,r,o)=>{var u;(u=document.getElementById("mass-score-popup"))==null||u.remove();const m=document.createElement("div");m.id="mass-score-popup",m.className="fixed inset-0 z-[450] flex items-end sm:items-center justify-center p-4",m.style.background="rgba(0,0,0,0.4)",m.innerHTML=`
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden">
          <div class="bg-blue-50 px-5 py-3 border-b border-blue-100">
            <p class="font-bold text-blue-700 text-sm">ตั้งคะแนนทั้งห้อง</p>
            <p class="text-xs text-blue-400">${P(r)}${o?" (เต็ม "+o+")":""}</p>
          </div>
          <div class="p-4 space-y-2">
            <p class="text-xs text-gray-500">ใส่ตัวเลข หรือ +/- สำหรับสะสม</p>
            <input type="text" id="mass-inp" inputmode="decimal" autocomplete="off"
              class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="+5 / 10 / -2"/>
            <p id="mass-preview" class="text-xs text-center text-gray-400 h-4"></p>
          </div>
          <div class="px-5 pb-5 flex gap-2">
            <button id="mass-cancel" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition">ยกเลิก</button>
            <button id="mass-confirm" class="flex-1 py-2.5 rounded-2xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition">ตั้งค่า</button>
          </div>
        </div>`,document.body.appendChild(m);const i=m.querySelector("#mass-inp"),$=m.querySelector("#mass-preview");i.addEventListener("input",()=>{const S=i.value.trim();if(!S){$.textContent="";return}const I=parseFloat(S);if(isNaN(I)){$.textContent="";return}$.textContent=/^[+-]/.test(S)?`บวก/ลบ ${I>=0?"+":""}${I} ใน ${f.length} คน`:`ตั้งเป็น ${I} ใน ${f.length} คน`}),m.querySelector("#mass-cancel").addEventListener("click",()=>m.remove()),m.querySelector("#mass-confirm").addEventListener("click",async()=>{var W,g,q,s;const S=i.value.trim();if(!S){m.remove();return}const I=m.querySelector("#mass-confirm");I.disabled=!0,I.textContent="⏳";let N=0,V=0,M=0;for(const a of f){const c=((g=(W=H[a.id])==null?void 0:W[e])==null?void 0:g.history)??[];try{const t=await qt(l.id,a.id,e,S,{currentHistory:c,max:o??null});if(t){t.clamped&&M++,H[a.id]||(H[a.id]={}),H[a.id][e]={orig:((q=t.history[0])==null?void 0:q.d)??t.final,retake:null,final:t.final,history:t.history};const n=document.getElementById("grade-grid-wrap"),d=n==null?void 0:n.querySelector(`.grade-input[data-sid="${a.id}"][data-col="${e}"]`);d&&(d.value=t.final!==null?String(t.final):"",d.style.boxShadow="0 0 0 2px #059669",setTimeout(()=>d.style.boxShadow="",700));const p=d==null?void 0:d.closest("td");if(t.history.length>1){if(!(p!=null&&p.querySelector(".hist-indicator"))){const w=document.createElement("span");w.className="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl",w.textContent="Δ",w.dataset.sid=a.id,w.dataset.col=e,p==null||p.appendChild(w)}}else(s=p==null?void 0:p.querySelector(".hist-indicator"))==null||s.remove();N++,await _applyOverrideIfNeeded(a.id,e)}}catch{V++}}f.forEach(a=>{const{midRaw:c,finRaw:t,total:n,grade:d,khuna:p}=Xe(a.id),w=document.getElementById(`gmid-${a.id}`),C=document.getElementById(`gfin-${a.id}`);w&&(w.textContent=c>0?He("mid_subtotal",c,1):"—"),C&&(C.textContent=t>0?He("fin_subtotal",t,1):"—");const L=document.getElementById(`gtotal-${a.id}`),x=document.getElementById(`ggrade-${a.id}`),k=document.getElementById(`gkhuna-${a.id}`);L&&(L.textContent=n>0?n:"—"),x&&(x.textContent=pt(a.id,d)),k&&(k.textContent=p.label,k.className=`border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${p.cls}`)}),y(`ตั้งคะแนนสำเร็จ ${N}/${f.length} คน${M?" (ปรับ "+M+" คนที่เกินคะแนนเต็มอัตโนมัติ)":""}${V?" (ล้มเหลว "+V+")":""}`,N>0?"success":"error"),m.remove()}),m.addEventListener("click",S=>{S.target===m&&m.remove()}),setTimeout(()=>i.focus(),60)};let Y=null,$t=null;const xr=()=>`<section data-cell-formula-editor class="hidden sticky top-0 z-40 border-b border-violet-200 bg-violet-50/95 p-3 shadow-sm backdrop-blur">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div><div class="text-sm font-bold text-violet-900">สูตรเฉพาะช่องคะแนน</div><p class="text-[11px] text-violet-700">พิมพ์ = แล้วใส่สูตร หรือคลิกหัวคอลัมน์/ช่องคะแนนเพื่อแทรกการอ้างอิง · Enter บันทึก · Esc ยกเลิก</p></div>
        <div class="flex flex-wrap gap-1">${["=SUM(","=MIN(","=MAX(","=AVG(","=IF("].map(e=>`<button type="button" data-cell-template="${e}" class="rounded-md border border-violet-200 bg-white px-2 py-1 font-mono text-[11px] text-violet-700 hover:bg-violet-100">${e}</button>`).join("")}</div>
      </div><div data-cell-refs class="mt-2 flex flex-wrap gap-1 text-[11px] text-gray-600"></div>
    </section>`,ve=()=>{var a,c;$t==null||$t.abort(),$t=null;const e=Ye(Z),r=Ye(ee),o=document.getElementById("grade-grid-wrap");if(!o)return;const m=`
        <tr style="position:sticky;top:0;z-index:31">
          <th class="${Sn} bg-gray-100 text-gray-500 text-xs" style="width:28px" rowspan="3">#</th>
          <th class="${Jt} bg-gray-100 text-gray-500 text-xs" style="left:28px;width:64px" rowspan="3">รหัส</th>
          <th class="${Jt} bg-gray-100 text-gray-500 text-xs text-left px-2" style="left:92px;min-width:${En}px" rowspan="3">ชื่อ-นามสกุล</th>
          <th colspan="${Z.length+1}" class="${ie} bg-blue-600 text-white font-semibold py-1.5">
            📘 กลางภาค${e>0?" (เต็ม "+e+")":""}</th>
          <th colspan="${ee.length+1}" class="${ie} bg-purple-600 text-white font-semibold py-1.5">
            📙 ปลายภาค${r>0?" (เต็ม "+r+")":""}</th>
          ${We.length?`<th colspan="${We.length}" class="${ie} bg-indigo-600 text-white font-semibold py-1.5">🧮 อ้างอิงสูตร</th>`:""}
          ${je.length?`<th colspan="${je.length}" class="${ie} bg-teal-600 text-white font-semibold py-1.5">🔄 ปรับคะแนน</th>`:""}
          ${qe?`<th colspan="${_e.length+1}" class="${ie} bg-amber-500 text-white font-semibold py-1.5">⭐ คะแนนเก็บ/พิเศษ</th>`:""}
          ${Ee?`<th colspan="${Xt.length}" class="${ie} bg-emerald-700 text-white font-semibold py-1.5">คุณธรรม (เต็ม ${Lt})</th>`:""}
          <th class="${ie} bg-amber-50 font-semibold text-amber-700 text-xs" style="min-width:58px" rowspan="3">รวม<div class="text-[9px] font-normal text-amber-400">/${Ye(At)+(Q?Lt:0)||"?"}</div></th>
          <th class="${ie} bg-purple-50 font-semibold text-purple-700 text-xs" style="min-width:50px" rowspan="3">เกรด</th>
          ${yt?`<th class="${ie} bg-rose-50 text-rose-600 text-xs" style="min-width:32px;width:32px" rowspan="3"><div class="text-[9px] font-semibold leading-tight">บัง<br/>คับ</div></th>`:""}
          <th class="${ie} bg-emerald-50 font-medium text-emerald-700 text-xs" style="min-width:72px" rowspan="3">คุณลักษณะ${mt?"":'<div class="text-[9px] font-normal text-emerald-300">ปิดอยู่</div>'}</th>
          <th class="${ie} bg-sky-50 font-medium text-sky-600 text-xs" style="min-width:82px" rowspan="3">การอ่านฯ<div class="text-[9px] font-normal text-sky-400">${ht?"ผลประเมิน":"ปิดอยู่"}</div></th>
        </tr>
        <tr style="position:sticky;top:24px;z-index:30">
          ${Z.map(t=>`<th class="${ie} bg-blue-50" style="width:${oe}px;min-width:${oe}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="col-sheet-ref font-mono text-[11px] flex-1 text-center rounded px-0.5 py-0.5 ${ne(t)?"text-emerald-700 bg-emerald-50 cursor-not-allowed":"text-blue-600 cursor-pointer hover:bg-blue-100"}"
                data-colid="${t.id}" title="${ne(t)?"คะแนนระบบกลาง: แก้ไขไม่ได้":"คลิกเพื่อเลือกคอลัมน์ Sheet"}">${t.sheet_column||"—"}</span>
              <button class="btn-select-grade-col text-blue-400 hover:text-blue-700 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-blue-300 hover:text-blue-600 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" data-colname="${P(t.assignment_name)}" data-max="${t.max_score??""}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
              ${ne(t)?"":`<button class="btn-scan-col text-blue-300 hover:text-blue-600 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" title="สแกน QR บันทึกคะแนนคอลัมน์นี้">📷</button>`}
              ${ft?`<button class="btn-formula-link text-[10px] leading-none flex-shrink-0 ${t.bonus_formula?"text-violet-500":"text-gray-300 hover:text-violet-400"}" data-colid="${t.id}" title="${t.bonus_formula?"🔗 = "+t.bonus_formula:"เปิดแถบสูตรในตาราง"}">🔗</button>`:""}
            </div>
          </th>`).join("")}
          <th class="${ie} bg-blue-50" style="width:30px">
            <button class="btn-add-col text-blue-500 hover:bg-blue-100 rounded-full w-5 h-5 font-bold text-sm leading-none mx-auto block" data-type="midterm">＋</button></th>
          ${ee.map(t=>`<th class="${ie} bg-purple-50" style="width:${oe}px;min-width:${oe}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="col-sheet-ref font-mono text-[11px] flex-1 text-center rounded px-0.5 py-0.5 ${ne(t)?"text-emerald-700 bg-emerald-50 cursor-not-allowed":"text-purple-600 cursor-pointer hover:bg-purple-100"}"
                data-colid="${t.id}" title="${ne(t)?"คะแนนระบบกลาง: แก้ไขไม่ได้":"คลิกเพื่อเลือกคอลัมน์ Sheet"}">${t.sheet_column||"—"}</span>
              <button class="btn-select-grade-col text-purple-400 hover:text-purple-700 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-purple-300 hover:text-purple-600 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" data-colname="${P(t.assignment_name)}" data-max="${t.max_score??""}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
              ${ne(t)?"":`<button class="btn-scan-col text-purple-300 hover:text-purple-600 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" title="สแกน QR บันทึกคะแนนคอลัมน์นี้">📷</button>`}
              ${ft?`<button class="btn-formula-link text-[10px] leading-none flex-shrink-0 ${t.bonus_formula?"text-violet-500":"text-gray-300 hover:text-violet-400"}" data-colid="${t.id}" title="${t.bonus_formula?"🔗 = "+t.bonus_formula:"เปิดแถบสูตรในตาราง"}">🔗</button>`:""}
            </div>
          </th>`).join("")}
          <th class="${ie} bg-purple-50" style="width:30px">
            <button class="btn-add-col text-purple-500 hover:bg-purple-100 rounded-full w-5 h-5 font-bold text-sm leading-none mx-auto block" data-type="final">＋</button></th>
          ${We.map(t=>`<th class="${ie} bg-indigo-50" style="width:${oe}px;min-width:${oe}px">
            <span class="text-[10px] text-indigo-400 font-mono block text-center truncate" title="${t.formula??""}">${t.formula??"—"}</span>
          </th>`).join("")}
          ${je.map(t=>{var n;return`<th class="${ie} bg-teal-50" style="width:${oe}px;min-width:${oe}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="text-[10px] text-teal-500 flex-1 text-center truncate" title="เชื่อมกับ: ${P(((n=Ae[t.link_column_id])==null?void 0:n.assignment_name)??"ยังไม่ได้เชื่อม")}">🔗</span>
              <button class="btn-select-grade-col text-teal-400 hover:text-teal-700 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-teal-300 hover:text-teal-600 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" data-colname="${P(t.assignment_name)}" data-max="${t.max_score??""}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
            </div>
          </th>`}).join("")}
          ${qe?_e.map(t=>`<th class="${ie} bg-amber-50" style="width:${oe}px;min-width:${oe}px">
            <div class="flex items-center justify-between gap-0.5 px-0.5">
              <span class="text-[11px] text-amber-500 flex-1 text-center">${t.sheet_column||"—"}</span>
              <button class="btn-select-grade-col text-amber-400 hover:text-amber-700 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" title="เลือกทั้งคอลัมน์คะแนน">▤</button>
              <button class="btn-mass-score text-amber-300 hover:text-amber-600 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" data-colname="${P(t.assignment_name)}" data-max="${t.max_score??""}" title="ตั้งคะแนนทั้งห้อง">🌐</button>
              ${ne(t)?"":`<button class="btn-scan-col text-amber-300 hover:text-amber-600 text-[10px] leading-none flex-shrink-0" data-colid="${t.id}" title="สแกน QR บันทึกคะแนนคอลัมน์นี้">📷</button>`}
            </div>
          </th>`).join(""):""}
          ${qe?`<th class="${ie} bg-amber-50" style="width:30px">
            <button class="btn-add-bonus text-amber-500 hover:bg-amber-100 rounded-full w-5 h-5 font-bold text-sm leading-none mx-auto block">＋</button></th>`:""}
          ${Ee?Xt.map(t=>`<th rowspan="2" class="${ie} min-w-[76px] bg-emerald-50 px-2 text-xs text-emerald-800" title="คะแนนระบบกลาง">
            ${t.label}<span class="block text-[10px] font-normal">/${t.max}</span>
          </th>`).join(""):""}
        </tr>
        <tr style="position:sticky;top:48px;z-index:30">
          ${Z.map(t=>`<th class="${ie} bg-blue-50" style="width:${oe}px;min-width:${oe}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate ${ne(t)?"text-emerald-800 cursor-not-allowed":"text-gray-700 cursor-text hover:bg-blue-50"}"
              contenteditable="${ne(t)?"false":"true"}" data-colid="${t.id}" data-field="assignment_name" title="${ne(t)?vn(t):""}">${t.assignment_name||"—"}</span>
            <span class="col-max text-[10px] select-none ${ne(t)?"text-emerald-700 cursor-not-allowed":"text-gray-400 cursor-pointer hover:text-blue-500 hover:underline"}"
              data-colid="${t.id}" title="${ne(t)?"คะแนนระบบกลาง: แก้ไขไม่ได้":"คลิกเพื่อแก้คะแนนเต็ม"}">/<span class="font-medium">${t.max_score||0}</span></span>
            ${t.assignment_name==="คะแนนละหมาด"?'<span class="block text-[8px] text-teal-500 leading-tight mt-0.5 whitespace-nowrap overflow-hidden" title="คะแนนนี้มาจากการบันทึกของครูที่ปรึกษาศาสนา ถ้าคะแนนว่าง แสดงว่าครูยังไม่ได้บันทึก">📋 ครูที่ปรึกษาศาสนา</span>':""}</th>`).join("")}
          <th class="${ie} bg-blue-50" style="width:30px"></th>
          ${ee.map(t=>`<th class="${ie} bg-purple-50" style="width:${oe}px;min-width:${oe}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate ${ne(t)?"text-emerald-800 cursor-not-allowed":"text-gray-700 cursor-text hover:bg-purple-50"}"
              contenteditable="${ne(t)?"false":"true"}" data-colid="${t.id}" data-field="assignment_name" title="${ne(t)?vn(t):""}">${t.assignment_name||"—"}</span>
            <span class="col-max text-[10px] select-none ${ne(t)?"text-emerald-700 cursor-not-allowed":"text-gray-400 cursor-pointer hover:text-purple-500 hover:underline"}"
              data-colid="${t.id}" title="${ne(t)?"คะแนนระบบกลาง: แก้ไขไม่ได้":"คลิกเพื่อแก้คะแนนเต็ม"}">/<span class="font-medium">${t.max_score||0}</span></span>
            ${t.assignment_name==="คะแนนละหมาด"?'<span class="block text-[8px] text-teal-500 leading-tight mt-0.5 whitespace-nowrap overflow-hidden" title="คะแนนนี้มาจากการบันทึกของครูที่ปรึกษาศาสนา ถ้าคะแนนว่าง แสดงว่าครูยังไม่ได้บันทึก">📋 ครูที่ปรึกษาศาสนา</span>':""}</th>`).join("")}
          <th class="${ie} bg-purple-50" style="width:30px"></th>
          ${We.map(t=>`<th class="${ie} bg-indigo-50" style="width:${oe}px;min-width:${oe}px">
            <span class="text-[11px] text-indigo-700 font-medium block text-center truncate">${t.assignment_name}</span>
            <span class="text-[10px] text-indigo-400">/${t.max_score??"?"}</span>
          </th>`).join("")}
          ${je.map(t=>`<th class="${ie} bg-teal-50" style="width:${oe}px;min-width:${oe}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate text-teal-700 cursor-text hover:bg-teal-100"
              contenteditable="true" data-colid="${t.id}" data-field="assignment_name">${t.assignment_name||"—"}</span>
            <span class="text-[10px] text-teal-400">/${t.max_score??"?"}</span>
          </th>`).join("")}
          ${qe?_e.map(t=>`<th class="${ie} bg-amber-50" style="width:${oe}px;min-width:${oe}px">
            <span class="col-edit formula-ref text-[11px] px-1 rounded block truncate text-amber-700 cursor-text hover:bg-amber-100"
              contenteditable="true" data-colid="${t.id}" data-field="assignment_name">${t.assignment_name||"—"}</span>
            <span class="text-[10px] text-amber-400">${t.max_score?"/"+t.max_score:"(ไม่จำกัด)"}</span>
          </th>`).join(""):""}
          ${qe?`<th class="${ie} bg-amber-50" style="width:30px"></th>`:""}
        </tr>`,i=f.map((t,n)=>{var B;const{midRaw:d,finRaw:p,total:w,grade:C,khuna:L}=Xe(t.id),x=((B=H[t.id])==null?void 0:B.__force)??"",k=pt(t.id,C);return`<tr class="hover:bg-gray-50 transition" data-sid="${t.id}">
          <td class="${Sn} text-center text-gray-400" style="width:28px">${n+1}</td>
          <td class="${Jt} text-center font-mono text-gray-600" style="left:28px;width:64px">${t.student_code}</td>
          <td class="${Jt} px-2 student-name-cell cursor-pointer hover:bg-indigo-50" style="left:92px;min-width:${En}px" data-idx="${n}">
            <div class="flex items-center gap-1.5 py-1">
              ${t.image_url?`<img src="${t.image_url}" class="w-6 h-6 rounded object-cover flex-shrink-0"/>`:'<span class="flex-shrink-0">👤</span>'}
              <span class="text-gray-800 text-xs truncate max-w-[100px]">${t.full_name}</span>
            </div>
          </td>
          ${Z.map(v=>{const G=Ue(t.id,v)??"",U=Pt(t.id,v.id);return`<td class="border border-gray-100 text-center p-0 relative"
            style="width:${oe}px;min-width:${oe}px;height:30px;${Rt(v,G)}">
            <input class="grade-input w-full h-full text-center text-xs ${ne(v)?"bg-emerald-50/60 text-emerald-800 cursor-not-allowed":"bg-transparent focus:bg-blue-50 focus:outline-none focus:ring-1 focus:ring-blue-300 focus:rounded"}"
              type="text" inputmode="decimal" value="${nt(v.id,G)}" placeholder="—"
              data-sid="${t.id}" data-col="${v.id}" data-max="${v.max_score}" ${ne(v)?'disabled title="คะแนนระบบกลาง: แก้ไขไม่ได้"':""}/>
            ${U?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${t.id}" data-col="${v.id}" title="ดูประวัติคะแนน">Δ</span>`:""}
            </td>`}).join("")}
          <td id="gmid-${t.id}" class="border border-gray-50 bg-blue-50/40 text-center text-[10px] text-blue-600 font-medium" style="width:34px">${d>0?He("mid_subtotal",d,1):"—"}</td>
          ${ee.map(v=>{const G=Ue(t.id,v)??"",U=Pt(t.id,v.id);return`<td class="border border-gray-100 text-center p-0 relative"
            style="width:${oe}px;min-width:${oe}px;height:30px;${Rt(v,G)}">
            <input class="grade-input w-full h-full text-center text-xs ${ne(v)?"bg-emerald-50/60 text-emerald-800 cursor-not-allowed":"bg-transparent focus:bg-purple-50 focus:outline-none focus:ring-1 focus:ring-purple-300 focus:rounded"}"
              type="text" inputmode="decimal" value="${nt(v.id,G)}" placeholder="—"
              data-sid="${t.id}" data-col="${v.id}" data-max="${v.max_score}" ${ne(v)?'disabled title="คะแนนระบบกลาง: แก้ไขไม่ได้"':""}/>
            ${U?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${t.id}" data-col="${v.id}" title="ดูประวัติคะแนน">Δ</span>`:""}
            </td>`}).join("")}
          <td id="gfin-${t.id}" class="border border-gray-50 bg-purple-50/40 text-center text-[10px] text-purple-600 font-medium" style="width:34px">${p>0?He("fin_subtotal",p,1):"—"}</td>
          ${We.map(v=>{const G=on(v,t.id),U=G!==null&&G!==0?He(`derived_${v.id}`,G,2):"—";return`<td class="border border-indigo-100 bg-indigo-50/40 text-center text-xs text-indigo-700 font-medium grade-derived-td" style="width:${oe}px;min-width:${oe}px;height:30px" title="คำนวณจาก: ${v.formula??""}">${U}</td>`}).join("")}
          ${je.map(v=>{const G=Ue(t.id,v)??"",U=Pt(t.id,v.id);return`<td class="border border-teal-100 text-center p-0 relative" style="width:${oe}px;min-width:${oe}px;height:30px;${Rt(v,G)}">
            <input class="grade-input w-full h-full text-center text-xs bg-transparent focus:bg-teal-50 focus:outline-none focus:ring-1 focus:ring-teal-300 focus:rounded"
              type="text" inputmode="decimal" value="${nt(v.id,G)}" placeholder="—"
              data-sid="${t.id}" data-col="${v.id}" data-max="${v.max_score??9999}"/>
            ${U?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${t.id}" data-col="${v.id}" title="ดูประวัติคะแนน">Δ</span>`:""}
            </td>`}).join("")}
          ${qe?_e.map(v=>{const G=Ue(t.id,v)??"",U=Pt(t.id,v.id);return`<td class="border border-amber-100 text-center p-0 relative" style="width:${oe}px;min-width:${oe}px;height:30px;${Rt(v,G)}">
            <input class="grade-input w-full h-full text-center text-xs bg-transparent focus:bg-amber-50 focus:outline-none focus:ring-1 focus:ring-amber-300 focus:rounded"
              type="text" inputmode="decimal" value="${nt(v.id,G)}" placeholder="—"
              data-sid="${t.id}" data-col="${v.id}" data-max="${v.max_score??9999}"/>
            ${U?`<span class="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none" data-sid="${t.id}" data-col="${v.id}" title="ดูประวัติคะแนน">Δ</span>`:""}
            </td>`}).join(""):""}
          ${qe?'<td class="border border-amber-50 bg-amber-50/30" style="width:30px;height:30px"></td>':""}
          ${Ee?Xt.map(v=>{var G;return`<td class="grade-moral-td border border-emerald-100 bg-emerald-50/60 text-center text-xs font-medium text-emerald-800">
            ${mn((G=en[t.id])==null?void 0:G[v.key])}
          </td>`}).join(""):""}
          <td class="border border-amber-100 text-center bg-amber-50 font-bold text-amber-700" id="gtotal-${t.id}" style="min-width:58px">${w>0?w:"—"}</td>
          <td class="border border-purple-100 text-center bg-purple-50 font-bold text-purple-700" id="ggrade-${t.id}" style="min-width:50px">${k}</td>
          ${yt?`<td class="border border-rose-100 text-center bg-rose-50 cursor-pointer hover:bg-rose-100 transition force-cell" style="min-width:32px;height:30px" data-sid="${t.id}">
            <span class="text-xs font-bold ${x?"text-rose-600":"text-rose-200"}">${x||"+"}</span></td>`:""}
          <td class="border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${mt?L.cls:"text-gray-300"}" id="gkhuna-${t.id}">${mt?L.label:"—"}</td>
          ${cr(t.id)}
        </tr>`}).join("");o.innerHTML=`${lr()}${xr()}<div class="sticky top-0 z-20 flex min-h-8 items-center gap-2 border-b border-gray-200 bg-white/95 px-3 py-1 text-[11px] text-gray-500 backdrop-blur"><span>ลากเลือกหลายช่อง · คลิก ▤ เลือกทั้งคอลัมน์ · Ctrl/Cmd+C คัดลอก · Ctrl/Cmd+V วางคะแนนที่แสดง</span><span data-grade-range-status class="font-medium text-indigo-700"></span><button type="button" data-grade-range-delete class="hidden ml-auto rounded-lg border border-rose-200 px-2 py-1 font-bold text-rose-600 hover:bg-rose-50">🗑 ลบคะแนนที่เลือก</button></div><table class="border-collapse text-xs" style="min-width:max-content">
        <thead>${m}</thead><tbody>${i}</tbody></table>`,dr(o);const $=o.querySelector("table");$t=new AbortController;let u=null,S=!1;const I=()=>[...$.querySelectorAll("tbody tr")].map(t=>[...t.querySelectorAll(".grade-input")]),N=()=>{var x,k,B;const t=I();if($.querySelectorAll("td.grade-range-selected").forEach(v=>{v.classList.remove("grade-range-selected"),v.style.boxShadow=""}),!u)return;const n=Math.min(u.r1,u.r2),d=Math.max(u.r1,u.r2),p=Math.min(u.c1,u.c2),w=Math.max(u.c1,u.c2);let C=0;for(let v=n;v<=d;v++)for(let G=p;G<=w;G++){const U=(k=(x=t[v])==null?void 0:x[G])==null?void 0:k.closest("td");U&&(U.classList.add("grade-range-selected"),U.style.boxShadow="inset 0 0 0 2px #6366f1",C++)}const L=o.querySelector("[data-grade-range-status]");L&&(L.textContent=`${C} ช่องที่เลือก`),(B=o.querySelector("[data-grade-range-delete]"))==null||B.classList.toggle("hidden",!C)},V=t=>{var C;const n=I(),d=t.closest("tr"),p=n.findIndex((L,x)=>d===$.querySelectorAll("tbody tr")[x]),w=((C=n[p])==null?void 0:C.indexOf(t))??-1;return p<0||w<0?null:{r:p,c:w}};$.addEventListener("mousedown",t=>{if(Y)return;const n=t.target.closest(".grade-input");if(!n)return;const d=V(n);d&&(t.preventDefault(),n.focus({preventScroll:!0}),n.select(),u={r1:d.r,c1:d.c,r2:d.r,c2:d.c},S=!0,N())}),$.addEventListener("mouseover",t=>{if(!S||Y)return;const n=t.target.closest(".grade-input"),d=n&&V(n);!d||!u||d.r===u.r2&&d.c===u.c2||(u.r2=d.r,u.c2=d.c,N())}),document.addEventListener("mouseup",()=>{S=!1},{signal:$t.signal}),$.addEventListener("click",t=>{var C,L,x;const n=t.target.closest(".btn-select-grade-col");if(!n||Y)return;t.preventDefault(),t.stopPropagation();const d=I(),p=String(n.dataset.colid),w=((C=d[0])==null?void 0:C.findIndex(k=>k.dataset.col===p))??-1;w<0||!d.length||(u={r1:0,c1:w,r2:d.length-1,c2:w},N(),(x=(L=d[0])==null?void 0:L[w])==null||x.focus({preventScroll:!0}))}),$.addEventListener("copy",t=>{var x;if(!u||Y)return;const n=I(),d=Math.min(u.r1,u.r2),p=Math.max(u.r1,u.r2),w=Math.min(u.c1,u.c2),C=Math.max(u.c1,u.c2),L=n.slice(d,p+1).map(k=>k.slice(w,C+1).map(B=>{const v=Ae[Number(B.dataset.col)],G=v?Ue(Number(B.dataset.sid),v):null;return G==null?"":String(G)}).join("	")).join(`
`);(x=t.clipboardData)==null||x.setData("text/plain",L),t.preventDefault()}),$.addEventListener("paste",async t=>{var v,G,U,ae,me,he;const n=t.target.closest(".grade-input");if(!n||Y)return;const d=(v=t.clipboardData)==null?void 0:v.getData("text/plain");if(d==null)return;t.preventDefault();const p=d.replace(/\r/g,"").split(`
`).map(de=>de.split("	"));for(;p.length>1&&p[p.length-1].length===1&&p[p.length-1][0]==="";)p.pop();if(!p.length)return;const w=V(n),C=I(),L=u?{r:Math.min(u.r1,u.r2),c:Math.min(u.c1,u.c2)}:w;if(!L)return;const x=[];for(let de=0;de<p.length&&L.r+de<C.length;de++)for(let te=0;te<p[de].length&&L.c+te<(((G=C[L.r+de])==null?void 0:G.length)??0);te++){const ge=C[L.r+de][L.c+te];if(!ge||ge.disabled||ne(Number(ge.dataset.col)))continue;const Se=p[de][te].trim();if(Se!==""&&!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(Se)){y("วางได้เฉพาะคะแนนตัวเลขหรือช่องว่าง สูตรจะวางเป็นค่าคะแนนที่แสดงอยู่","warning");return}x.push({input:ge,value:Se})}if(!x.length)return;const k=document.getElementById("grade-saving");k==null||k.classList.remove("hidden");let B=0;try{for(const{input:de,value:te}of x){const ge=Number(de.dataset.sid),Se=Number(de.dataset.col),re=parseFloat(de.dataset.max),ce=Ve(ge,Se);if(H[ge]||(H[ge]={}),!((U=H[ge][Se])!=null&&U.score_formula)&&(te===""&&ce==null||te!==""&&ce!=null&&Number(te)===Number(ce)))continue;const st=await qt(l.id,ge,Se,te===""?null:te,{currentHistory:((me=(ae=H[ge])==null?void 0:ae[Se])==null?void 0:me.history)??[],max:Number.isFinite(re)?re:null});if(!st)continue;const{final:Be,history:bt,clamped:Ht}=st;H[ge][Se]={orig:((he=bt[0])==null?void 0:he.d)??Be,retake:null,final:Be,history:bt,score_formula:null,score_formula_refs:[]},B++,Ht&&y(`คะแนนเกินคะแนนเต็ม ปรับให้เป็น ${Be} อัตโนมัติ`,"warning"),await s(ge,Se)}B&&(ve(),Te(),Ce&&Qe(),y(`วางคะแนนสำเร็จ ${B} ช่อง`,"success"))}catch(de){y("วางคะแนนได้บางส่วน แต่มีรายการบันทึกไม่สำเร็จ: "+ye(de),"error"),ve(),Te(),Ce&&Qe()}finally{k==null||k.classList.add("hidden")}}),(a=o.querySelector("[data-grade-range-delete]"))==null||a.addEventListener("click",async()=>{var B,v;if(!u||Y)return;const t=I(),n=Math.min(u.r1,u.r2),d=Math.max(u.r1,u.r2),p=Math.min(u.c1,u.c2),w=Math.max(u.c1,u.c2),C=[];for(let G=n;G<=d;G++)for(let U=p;U<=w;U++){const ae=(B=t[G])==null?void 0:B[U];ae&&!ae.disabled&&!ne(Number(ae.dataset.col))&&Ve(Number(ae.dataset.sid),Number(ae.dataset.col))!=null&&C.push(ae)}if(!C.length){y("ช่วงที่เลือกไม่มีคะแนนที่ลบได้","info");return}if(!confirm(`ล้างคะแนน ${C.length} ช่องที่เลือกใช่หรือไม่?`))return;const L=o.querySelector("[data-grade-range-delete]"),x=document.getElementById("grade-saving");L.disabled=!0,x==null||x.classList.remove("hidden");let k=0;try{for(const G of C){const U=Number(G.dataset.sid),ae=Number(G.dataset.col),me=(v=H[U])==null?void 0:v[ae],he=await qt(l.id,U,ae,null,{currentHistory:(me==null?void 0:me.history)??[],max:Number(G.dataset.max)||null});he&&(H[U][ae]={orig:null,retake:null,final:null,history:he.history??[],score_formula:null,score_formula_refs:[]},k++)}ve(),Te(),Ce&&Qe(),y(`ลบคะแนนแล้ว ${k} ช่อง`,"success")}catch(G){ve(),Te(),Ce&&Qe(),y(`ลบได้ ${k} ช่อง แต่มีรายการไม่สำเร็จ: ${ye(G)}`,"error")}finally{x==null||x.classList.add("hidden"),L.disabled=!1}});const M=o.querySelector("[data-cell-formula-editor]"),W=()=>{const t=M==null?void 0:M.querySelector("[data-cell-refs]");!t||!Y||(t.innerHTML=Y.refs.map(n=>{const d=Ae[n.col_id],p=f.find(w=>Number(w.id)===Number(n.student_id??Y.sid));return`<span class="rounded-full bg-white border border-violet-200 px-2 py-1"><b class="font-mono text-violet-700">${n.var}</b> = ${P((d==null?void 0:d.assignment_name)??"คอลัมน์")} · ${n.student_id?P((p==null?void 0:p.full_name)??"นักเรียน"):"แถวเดียวกัน"}</span>`}).join("")||"<span>คลิกหัวคอลัมน์เพื่ออ้างอิงคะแนนของนักเรียนแถวนี้ หรือคลิกช่องอื่นเพื่ออ้างอิงช่องนั้นโดยตรง</span>")},g=t=>{var w;const n=Number(t.dataset.sid),d=Number(t.dataset.col);if((Y==null?void 0:Y.input)===t)return;const p=(w=H[n])==null?void 0:w[d];Y={input:t,sid:n,colId:d,refs:[...(p==null?void 0:p.score_formula_refs)??[]]},M==null||M.classList.remove("hidden"),W()},q=(t,n=Y==null?void 0:Y.sid)=>{if(!Y||!n||!Ae[t])return;const d=new Set(Y.refs.map(k=>k.var)),p=[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].find(k=>!d.has(k));if(!p){y("สูตรนี้อ้างอิงได้สูงสุด 26 ช่อง","warning");return}const w={var:p,col_id:Number(t)};Number(n)!==Y.sid&&(w.student_id=Number(n)),Y.refs.push(w);const C=Y.input,L=C.selectionStart??C.value.length,x=C.selectionEnd??L;C.setRangeText(p,L,x,"end"),C.focus(),C.dispatchEvent(new Event("input",{bubbles:!0})),W()};M==null||M.querySelectorAll("[data-cell-template]").forEach(t=>t.addEventListener("mousedown",n=>n.preventDefault())),M==null||M.querySelectorAll("[data-cell-template]").forEach(t=>t.addEventListener("click",()=>{if(!Y)return;const n=Y.input;n.value=t.dataset.cellTemplate,n.focus(),n.setSelectionRange(n.value.length,n.value.length),n.dispatchEvent(new Event("input",{bubbles:!0}))})),$.addEventListener("input",t=>{const n=t.target.closest(".grade-input");n&&(n.value.trim().startsWith("=")?g(n):(Y==null?void 0:Y.input)===n&&(Y=null,M==null||M.classList.add("hidden")))}),$.addEventListener("mousedown",t=>{if(!Y)return;const n=t.target.closest(".formula-ref, .col-sheet-ref"),d=t.target.closest(".grade-input");if(n){t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation(),q(Number(n.dataset.colid));return}d&&d!==Y.input&&(t.preventDefault(),t.stopPropagation(),t.stopImmediatePropagation(),q(Number(d.dataset.col),Number(d.dataset.sid)))},!0),$.addEventListener("keydown",t=>{const n=t.target.closest(".grade-input");!n||(Y==null?void 0:Y.input)!==n||(t.key==="Escape"&&(t.preventDefault(),Y=null,M==null||M.classList.add("hidden"),n.value=nt(n.dataset.col,Ve(Number(n.dataset.sid),Number(n.dataset.col))??""),n.blur()),t.key==="Enter"&&(t.preventDefault(),n.blur()))},!0);const s=async(t,n)=>{var ge,Se,re,ce;const d=Ae[n];if(!d||d.column_type!=="override"||!d.link_column_id)return;const p=(Se=(ge=H[t])==null?void 0:ge[n])==null?void 0:Se.final;if(p==null)return;const w=d.link_column_id,C=(re=Ae[w])==null?void 0:re.max_score,L=await jr({studentId:t,mainColumnId:w,overrideValue:p,overrideMode:d.override_mode,mainMaxScore:typeof C=="number"?C:null});if(!L.applied)return;H[t][w]={orig:((ce=L.history[0])==null?void 0:ce.d)??L.score,retake:null,final:L.score,history:L.history};const x=o.querySelector(`.grade-input[data-sid="${t}"][data-col="${w}"]`);x&&(x.value=L.score!==null?String(nt(w,L.score)):"",x.style.boxShadow="0 0 0 2px #059669,0 0 10px rgba(5,150,105,.45)",x.style.background="#f0fdf4",setTimeout(()=>{x.style.boxShadow="",x.style.background=""},900));const{midRaw:k,finRaw:B,total:v,grade:G,khuna:U}=Xe(t),ae=document.getElementById(`gmid-${t}`),me=document.getElementById(`gfin-${t}`);ae&&(ae.textContent=k>0?He("mid_subtotal",k,1):"—"),me&&(me.textContent=B>0?He("fin_subtotal",B,1):"—");const he=document.getElementById(`gtotal-${t}`),de=document.getElementById(`ggrade-${t}`),te=document.getElementById(`gkhuna-${t}`);he&&(he.textContent=v>0?v:"—"),de&&(de.textContent=pt(t,G)),te&&(te.textContent=U.label,te.className=`border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${U.cls}`),y(`ปรับคะแนนอัตโนมัติ → ${L.score} (จากคอลัมน์ปรับคะแนน) ✅`,"success")};$.addEventListener("focusin",t=>{var L;const n=t.target.closest(".grade-input");if(!n)return;const d=Number(n.dataset.sid),p=Number(n.dataset.col),w=(L=H[d])==null?void 0:L[p],C=Ve(d,p);n.value=(w==null?void 0:w.score_formula)??(C==null?"":String(C)),w!=null&&w.score_formula&&(g(n),n.setSelectionRange(n.value.length,n.value.length))}),$.addEventListener("focusout",t=>{const n=t.target.closest(".grade-input");if(!n)return;const d=Number(n.dataset.sid),p=Ae[Number(n.dataset.col)];if(n.value.trim().startsWith("="))return;const w=p?Ue(d,p):n.value;n.value=nt(n.dataset.col,w)}),$.addEventListener("change",async t=>{var p,w,C,L,x,k,B,v,G,U,ae,me,he,de,te,ge,Se;const n=t.target.closest(".grade-input"),d=t.target.closest(".force-input");if(n){const re=parseInt(n.dataset.sid),ce=parseInt(n.dataset.col),st=parseFloat(n.dataset.max);if(ne(ce)){y("คะแนนนี้มาจากระบบกลาง ครูไม่สามารถแก้ไขได้","warning"),n.value=((w=(p=H[re])==null?void 0:p[ce])==null?void 0:w.final)??"";return}let Be=n.value.trim();const bt=(Y==null?void 0:Y.input)===n?Y:null;if(Be.startsWith("=")){const ot=(bt==null?void 0:bt.refs)??((L=(C=H[re])==null?void 0:C[ce])==null?void 0:L.score_formula_refs)??[],_t=new Set([`${re}:${ce}`]),kt=ot.map(Ne=>sn(Number(Ne.student_id??re),Number(Ne.col_id),_t)),ln=Object.fromEntries(ot.map((Ne,St)=>[Ne.var,kt[St]])),Ie=Ct(Be,ln);if(Ie==null||!Number.isFinite(Ie)){y("สูตรยังไม่สมบูรณ์ หรืออ้างอิงวนกลับมาที่ช่องนี้","warning"),n.focus();return}const Yt=ot.length&&kt.every(Ne=>Ne==null||Ne==="")?null:Math.max(0,Number.isFinite(st)?Math.min(Ie,st):Ie);n.style.outline="2px solid #6366f1",n.style.outlineOffset="1px",(x=document.getElementById("grade-saving"))==null||x.classList.remove("hidden");try{const Ne=await Ar(re,ce,Be,ot,Yt),St=((k=H[re])==null?void 0:k[ce])??{};H[re][ce]={...St,final:Ne.final,score_formula:Be,score_formula_refs:ot},Y=null,M==null||M.classList.add("hidden"),y(`บันทึกสูตรในช่อง ${((B=Ae[ce])==null?void 0:B.assignment_name)??""} แล้ว ✅`,"success"),ve(),Te(),Ce&&Qe()}catch(Ne){y("บันทึกสูตรไม่สำเร็จ: "+ye(Ne),"error"),n.focus()}finally{(v=document.getElementById("grade-saving"))==null||v.classList.add("hidden")}return}bt&&(Y=null,M==null||M.classList.add("hidden"));const Ht=Ve(re,ce);if(!((U=(G=H[re])==null?void 0:G[ce])!=null&&U.score_formula)&&(Be===""&&Ht==null||Be!==""&&Ht!=null&&Number(Be)===Number(Ht)))return;const br=((me=(ae=H[re])==null?void 0:ae[ce])==null?void 0:me.history)??[];H[re]||(H[re]={}),n.style.outline="2px solid #6366f1",n.style.outlineOffset="1px",(he=document.getElementById("grade-saving"))==null||he.classList.remove("hidden");try{const ot=await qt(l.id,re,ce,Be===""?null:Be,{currentHistory:br,max:isNaN(st)?null:st});if(!ot){n.value=((de=H[re][ce])==null?void 0:de.final)??"";return}const{final:_t,history:kt,clamped:ln}=ot;H[re][ce]={orig:((te=kt[0])==null?void 0:te.d)??_t,retake:null,final:_t,history:kt,score_formula:null,score_formula_refs:[]},n.value=nt(ce,Ue(re,Ae[ce])),er(n,Ae[ce],_t),n.title="",ln&&y(`คะแนนเกินคะแนนเต็ม ปรับให้เป็น ${_t} อัตโนมัติ`,"warning");const Ie=n.closest("td");if(kt.length>1){if(!(Ie!=null&&Ie.querySelector(".hist-indicator"))){const Et=document.createElement("span");Et.className="hist-indicator absolute top-0 right-0 text-[7px] text-indigo-400 leading-none cursor-pointer px-0.5 bg-white/80 rounded-bl select-none",Et.textContent="Δ",Et.dataset.sid=re,Et.dataset.col=ce,Et.title="ดูประวัติคะแนน",Ie==null||Ie.appendChild(Et)}}else(ge=Ie==null?void 0:Ie.querySelector(".hist-indicator"))==null||ge.remove();n.style.outline="",n.style.boxShadow="0 0 0 2px #059669,0 0 10px rgba(5,150,105,.45)",n.style.background="#f0fdf4",setTimeout(()=>{n.style.boxShadow="",n.style.background=""},900);const{midRaw:Yt,finRaw:Ne,total:St,grade:gr,khuna:Nn}=Xe(re),Mn=document.getElementById(`gmid-${re}`),jn=document.getElementById(`gfin-${re}`);Mn&&(Mn.textContent=Yt>0?He("mid_subtotal",Yt,1):"—"),jn&&(jn.textContent=Ne>0?He("fin_subtotal",Ne,1):"—");const An=document.getElementById(`gtotal-${re}`),Tn=document.getElementById(`ggrade-${re}`),dn=document.getElementById(`gkhuna-${re}`);An&&(An.textContent=St>0?St:"—"),Tn&&(Tn.textContent=pt(re,gr)),dn&&(dn.textContent=Nn.label,dn.className=`border border-emerald-100 text-center bg-emerald-50 text-xs font-medium ${Nn.cls}`),await s(re,ce)}catch{y("บันทึกไม่สำเร็จ","error")}finally{(Se=document.getElementById("grade-saving"))==null||Se.classList.add("hidden")}}}),$.addEventListener("input",t=>{var k,B;const n=t.target.closest(".grade-input");if(!n)return;const d=n.value.trim();if(!/^[+-]/.test(d)){n.title="";return}const p=parseInt(n.dataset.sid),w=parseInt(n.dataset.col),C=((B=(k=H[p])==null?void 0:k[w])==null?void 0:B.final)??0,L=parseFloat(d);if(isNaN(L)){n.title="";return}const x=Math.round((C+L)*1e3)/1e3;n.title=`${C} ${L>=0?"+":"−"} ${Math.abs(L)} = ${x}`}),$.addEventListener("click",t=>{var w,C;const n=t.target.closest(".hist-indicator");if(n){const L=parseInt(n.dataset.sid),x=parseInt(n.dataset.col),k=((C=(w=H[L])==null?void 0:w[x])==null?void 0:C.history)??[],B=[...Z,...ee,..._e].find(v=>v.id===x);mr(L,x,(B==null?void 0:B.assignment_name)??"",k);return}const d=t.target.closest(".btn-mass-score");if(d){pr(parseInt(d.dataset.colid),d.dataset.colname,d.dataset.max?parseFloat(d.dataset.max):null);return}const p=t.target.closest(".btn-scan-col");if(p){Gn({classId:l.id,className:l.class_name,initialColumnId:parseInt(p.dataset.colid)});return}}),$.addEventListener("click",t=>{var L,x;const n=t.target.closest(".force-cell");if(!n)return;const d=parseInt(n.dataset.sid);(L=document.getElementById("force-grade-popup"))==null||L.remove();const p=((x=H[d])==null?void 0:x.__force)??"",w=document.createElement("div");w.id="force-grade-popup",w.className="fixed inset-0 z-[400] flex items-end sm:items-center justify-center p-4",w.style.background="rgba(0,0,0,0.4)";const C=f.find(k=>k.id===d);w.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden">
            <div class="bg-rose-50 px-5 py-3 border-b border-rose-100">
              <p class="font-bold text-rose-700 text-sm">บังคับเกรด</p>
              <p class="text-xs text-rose-400">${(C==null?void 0:C.full_name)??""}</p>
            </div>
            <div class="p-4">
              <div class="grid grid-cols-4 gap-2 mb-3">
                ${Dn.map(k=>`
                  <button class="force-pick py-2.5 rounded-xl text-sm font-bold border transition
                    ${k===p?"bg-rose-500 text-white border-rose-500":"bg-white text-rose-600 border-rose-200 hover:bg-rose-50"}"
                    data-grade="${k}">${k}</button>`).join("")}
                <button class="force-pick py-2.5 rounded-xl text-sm font-medium border border-gray-200 text-gray-400 hover:bg-gray-50 col-span-4"
                  data-grade="">ล้างค่า (ใช้เกรดปกติ)</button>
              </div>
            </div>
          </div>`,document.body.appendChild(w),w.addEventListener("click",async k=>{const B=k.target.closest(".force-pick");if(!B&&k.target===w){w.remove();return}if(!B)return;const v=B.dataset.grade;B.disabled=!0;try{await Tr(C==null?void 0:C.enrollment_id,v)}catch(me){y("บันทึกบังคับเกรดไม่สำเร็จ: "+ye(me),"error"),B.disabled=!1;return}H[d]||(H[d]={}),H[d].__force=v,C&&(C.special_result=v||null);const{grade:G}=Xe(d),U=document.getElementById(`ggrade-${d}`);U&&(U.textContent=pt(d,G));const ae=n.querySelector("span");ae&&(ae.textContent=v||"+",ae.className=`text-xs font-bold ${v?"text-rose-600":"text-rose-200"}`),w.remove()})}),$.addEventListener("keydown",t=>{var U,ae;const n=t.target.closest(".grade-input");if(!n||!["Tab","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.key))return;t.preventDefault();const p=[...o.querySelectorAll(".grade-input")],w=[...new Set(p.map(me=>me.dataset.sid))],L=[...new Set(p.map(me=>me.dataset.col))].length,x=p.indexOf(n),k=Math.floor(x/L),B=x%L;let v=k,G=B;switch(t.key){case"Enter":case"ArrowDown":v=k<w.length-1?k+1:k;break;case"ArrowUp":v=k>0?k-1:0;break;case"Tab":(U=p[x+(t.shiftKey?-1:1)])==null||U.focus();return;case"ArrowRight":G=B<L-1?B+1:B;break;case"ArrowLeft":G=B>0?B-1:0;break}(ae=p[v*L+G])==null||ae.focus()}),o.querySelectorAll(".col-edit").forEach(t=>{t.addEventListener("blur",async()=>{const n=parseInt(t.dataset.colid),d=t.textContent.trim();if(!ne(n))try{await at(n,{assignment_name:d||null});const p=[...Z,...ee,..._e].find(w=>w.id===n);p&&(p.assignment_name=d)}catch{y("บันทึกไม่สำเร็จ","error")}}),t.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t.blur())})}),o.querySelectorAll(".col-sheet-ref").forEach(t=>{t.addEventListener("click",()=>{if(Y)return;const n=parseInt(t.dataset.colid);if(ne(n)){y("คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คอลัมน์ Sheet ได้","warning");return}tr(t,n)})}),o.querySelectorAll(".col-max").forEach(t=>{t.addEventListener("click",()=>{const n=parseInt(t.dataset.colid);if(ne(n)){y("คอลัมน์นี้เป็นคะแนนระบบกลาง ครูไม่สามารถแก้คะแนนเต็มได้","warning");return}nr(t,n)})}),o.querySelectorAll(".btn-add-col").forEach(t=>{t.addEventListener("click",()=>Vn(l,t.dataset.type,()=>Oe(h,l)))}),(c=o.querySelector(".btn-add-bonus"))==null||c.addEventListener("click",()=>{var d;(d=document.getElementById("quick-add-bonus"))==null||d.remove();const t=document.createElement("div");t.id="quick-add-bonus",t.className="fixed inset-0 z-[600] flex items-center justify-center bg-black/40 p-4",t.innerHTML=`
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-xs p-5 space-y-3">
            <h3 class="font-bold text-amber-700">⭐ เพิ่มคอลัมน์พิเศษ</h3>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">ชื่อคอลัมน์ <span class="text-red-400">*</span></label>
              <input id="qb-name" type="text" placeholder="เช่น ส่งการบ้าน, ความตั้งใจ"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200" />
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block">คะแนนเต็ม <span class="text-gray-400 font-normal">(ไม่บังคับ)</span></label>
              <input id="qb-max" type="number" min="0" placeholder="ไม่จำกัด"
                class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200" />
            </div>
            <div class="flex gap-3 pt-1">
              <button id="qb-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="qb-add" class="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold">เพิ่ม</button>
            </div>
          </div>`,document.body.appendChild(t),t.querySelector("#qb-cancel").addEventListener("click",()=>t.remove()),t.addEventListener("click",p=>{p.target===t&&t.remove()});const n=t.querySelector("#qb-name");n.focus(),t.querySelector("#qb-add").addEventListener("click",async()=>{const p=n.value.trim(),w=t.querySelector("#qb-max").value?parseFloat(t.querySelector("#qb-max").value):null;if(!p){y("กรุณากรอกชื่อคอลัมน์","warning");return}const C=t.querySelector("#qb-add");C.disabled=!0,C.textContent="⏳";try{await Ze({class_id:l.id,assignment_name:p,assignment_type:"คะแนนพิเศษ",sheet_column:"",max_score:w,column_type:"bonus",formula:null,formula_refs:[]}),y(`เพิ่ม "${p}" แล้ว ✅`,"success"),t.remove(),Oe(h,l)}catch(L){y("เพิ่มไม่สำเร็จ: "+ye(L),"error"),C.disabled=!1,C.textContent="เพิ่ม"}})}),o.querySelectorAll(".btn-formula-link").forEach(t=>{t.addEventListener("click",()=>{const n=parseInt(t.dataset.colid),d=[...Z,...ee].find(p=>p.id===n);d&&ar(d)})}),o.querySelectorAll(".student-name-cell").forEach(t=>{t.addEventListener("click",()=>{const n=f[parseInt(t.dataset.idx)];rr(n,H[n.id]??{},Xe(n.id))})})};De(`
    <div class="flex flex-col overflow-hidden animate-fade" style="height:calc(100vh - 64px)">
      <div class="flex items-center gap-3 px-4 py-3 bg-white border-b shadow-sm flex-shrink-0 flex-wrap">
        <button onclick="if(window._backToClasses)window._backToClasses();else window._navTo('my-classes')" class="text-sm text-indigo-600 hover:text-indigo-800 font-medium">← กลับ</button>
        <div class="flex-1 min-w-0">
          <h2 class="font-bold text-gray-800">📝 บันทึกคะแนน</h2>
          <p class="text-xs text-gray-400">${(E==null?void 0:E.subject_name)??"—"} · ${l.class_name} · ${f.length} คน</p>
        </div>
        <div id="grade-saving" class="hidden bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-full shadow-lg">💾 กำลังบันทึก...</div>
        <div class="flex items-center gap-1.5 flex-wrap justify-end">
        <button id="btn-grade-filter" type="button" class="relative flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition flex-shrink-0">
          🔍 <span class="hidden sm:inline text-xs">ค้นหา/กรอง</span><span id="grade-filter-badge" class="hidden absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-indigo-500 ring-2 ring-white"></span>
        </button>
        <button id="btn-scan-score" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sky-200 text-sm text-sky-600 hover:bg-sky-50 transition flex-shrink-0">
          📷 <span class="hidden sm:inline text-xs">สแกนคะแนน</span>
        </button>
        <button id="btn-ai-score" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-violet-200 text-sm text-violet-700 hover:bg-violet-50 transition flex-shrink-0">🤖 <span class="hidden sm:inline text-xs">เพิ่มคะแนนด้วย AI</span></button>
        <button id="btn-copy-cols" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-indigo-200 text-sm text-indigo-600 hover:bg-indigo-50 transition flex-shrink-0">
          📋 <span class="hidden sm:inline text-xs">คัดลอกคอลัมน์</span>
        </button>
        <button id="btn-manage-cols" class="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition flex-shrink-0">
          ⚙️ <span class="hidden sm:inline text-xs">จัดการคอลัมน์</span>
        </button>
        </div>
      </div>
      <div id="grade-filterbar" class="hidden border-b border-indigo-100 bg-indigo-50/50 px-4 py-2.5 flex-shrink-0">
        <div class="flex items-center gap-2 flex-wrap">
          <label class="relative flex-1 min-w-[190px] max-w-md">
            <span class="sr-only">ค้นหาชื่อหรือรหัสนักเรียน</span>
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">⌕</span>
            <input id="grade-filter-search" type="search" autocomplete="off" placeholder="ค้นหาชื่อหรือรหัสนักเรียน" class="w-full rounded-xl border border-indigo-100 bg-white py-2 pl-8 pr-3 text-xs text-gray-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <select id="grade-filter-completion" class="rounded-xl border border-indigo-100 bg-white px-3 py-2 text-xs text-gray-600 outline-none focus:border-indigo-400">
            <option value="all">สถานะคะแนน: ทั้งหมด</option>
            <option value="incomplete">ยังกรอกไม่ครบ</option>
            <option value="complete">กรอกครบแล้ว</option>
          </select>
          <select id="grade-filter-result" class="rounded-xl border border-indigo-100 bg-white px-3 py-2 text-xs text-gray-600 outline-none focus:border-indigo-400">
            <option value="all">ผลการเรียน: ทั้งหมด</option>
            <option value="flagged">ติด 0/ผลพิเศษ</option>
            <option value="special">มีผลพิเศษ</option>
          </select>
          <span id="grade-filter-summary" class="text-[11px] font-semibold text-indigo-600 whitespace-nowrap"></span>
          <button id="grade-filter-clear" type="button" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-gray-500 hover:bg-white hover:text-indigo-600 transition">ล้างตัวกรอง</button>
        </div>
      </div>
      ${Q||gt?`<div class="border-b border-emerald-100 bg-emerald-50 px-4 py-2 text-xs text-emerald-900" role="status">
        ${Q?`คะแนนรวมเต็ม ${Ye(At)+Lt} · คะแนนรายวิชาตามคะแนนเต็มที่ตั้งไว้ · คุณธรรม ${Lt} คะแนน`:""}
        ${gt?" · โหลดคะแนนคุณธรรมไม่สำเร็จ กรุณาเปิดหน้าคะแนนใหม่":hn?` · รอคะแนนคุณธรรมจากระบบกลาง ${hn} คน`:""}
      </div>`:""}
      <div id="grade-togglebar" class="flex border-b border-gray-100 bg-white flex-shrink-0 min-h-[42px]"></div>
      <div class="flex-1 overflow-auto" id="grade-grid-wrap"></div>
    </div>`),(z=document.getElementById("btn-grade-filter"))==null||z.addEventListener("click",()=>{var e,r;(e=document.getElementById("grade-filterbar"))==null||e.classList.toggle("hidden"),(r=document.getElementById("grade-filter-search"))==null||r.focus()}),(F=document.getElementById("grade-filter-search"))==null||F.addEventListener("input",e=>{Wt=e.target.value,Te()}),(T=document.getElementById("grade-filter-completion"))==null||T.addEventListener("change",e=>{Ot=e.target.value,Te()}),(le=document.getElementById("grade-filter-result"))==null||le.addEventListener("change",e=>{wt=e.target.value,Te()}),(J=document.getElementById("grade-filter-clear"))==null||J.addEventListener("click",()=>{Wt="",Ot="all",wt="all";const e=document.getElementById("grade-filter-search"),r=document.getElementById("grade-filter-completion"),o=document.getElementById("grade-filter-result");e&&(e.value=""),r&&(r.value="all"),o&&(o.value="all"),Te()}),(X=document.getElementById("btn-manage-cols"))==null||X.addEventListener("click",ir),(xe=document.getElementById("btn-copy-cols"))==null||xe.addEventListener("click",()=>ps(l,ue)),(be=document.getElementById("btn-scan-score"))==null||be.addEventListener("click",()=>{Gn({classId:l.id,className:l.class_name})}),(O=document.getElementById("btn-ai-score"))==null||O.addEventListener("click",()=>{const e=document.createElement("div");e.className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-3";const r=$e.map(s=>{const a=ne(s),c=a||["derived","override"].includes(s.column_type),t=a?"คะแนนระบบ · เลือกไม่ได้":s.column_type==="derived"?"คอลัมน์คำนวณ · เลือกไม่ได้":s.column_type==="override"?"คอลัมน์ปรับคะแนน · เลือกไม่ได้":"",n=Number(s.max_score),d=Number.isFinite(n)&&n>0;return`<div class="flex items-center gap-2 rounded-lg border border-gray-100 px-2.5 py-2 ${c?"bg-gray-50 opacity-60":"bg-white hover:border-violet-200"}"><label class="flex min-w-0 flex-1 cursor-${c?"not-allowed":"pointer"} items-center gap-2 text-xs"><input type="checkbox" data-ai-colid="${s.id}" ${c?"disabled":""} class="h-4 w-4 flex-shrink-0 rounded border-gray-300 text-violet-600"><span class="min-w-0"><b class="block truncate text-gray-800">${P(s.assignment_name||"คอลัมน์ไม่มีชื่อ")}</b><small class="text-gray-500">${P(s.assignment_type??"คะแนนพิเศษ")} · ${d?`เต็ม ${P(s.max_score)}`:"ไม่จำกัด"}${t?` · ${t}`:""}</small></span></label><input type="number" min="0.01" step="any" data-ai-colmax="${s.id}" value="${d?P(s.max_score):""}" ${d?"readonly":"disabled"} placeholder="เต็ม" title="คะแนนเต็มที่ให้ AI ใช้ประเมิน" class="w-24 rounded-md border border-gray-200 px-2 py-1.5 text-xs ${d?"bg-gray-50 text-gray-500":""}"></div>`}).join("");e.innerHTML=`<section class="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"><header class="border-b px-5 py-4"><h3 class="font-extrabold text-gray-900">🤖 เพิ่มคะแนนด้วย AI</h3><p class="mt-1 text-xs text-gray-500">เลือกหลายคอลัมน์และนักเรียน → สร้างคำสั่งให้ AI → วางผลคะแนนเพื่อตรวจสอบก่อนบันทึก</p></header><div class="overflow-y-auto p-5 space-y-4"><div><div class="mb-2 flex items-center justify-between gap-3"><b class="text-xs font-bold text-gray-700">เลือกคอลัมน์คะแนนที่จะให้ AI ประเมิน</b><button type="button" data-ai-selectall-cols class="text-xs font-bold text-violet-700">เลือกทุกคอลัมน์</button></div><div data-ai-columns class="grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-gray-200 bg-gray-50/50 p-2 sm:grid-cols-2">${r||'<p class="p-3 text-xs text-gray-400">ยังไม่มีคอลัมน์คะแนนในห้องนี้</p>'}</div><p class="mt-1 text-[11px] text-gray-500">แสดงคอลัมน์ทั้งหมดในห้องนี้ คอลัมน์ระบบ ล็อก คำนวณ และปรับคะแนนจะแสดงแต่เลือกไม่ได้ ส่วนหัวตารางตัวอย่างเปลี่ยนคอลัมน์ปลายทางได้</p></div><label class="block text-xs font-bold text-gray-600">เกณฑ์หรือข้อมูลประกอบ<textarea data-ai-criteria rows="3" class="mt-1 w-full rounded-lg border px-3 py-2 font-normal" placeholder="วางเกณฑ์การให้คะแนน/สรุปผลงานนักเรียน"></textarea></label><div class="flex items-center justify-between"><b class="text-xs text-gray-700">เลือกนักเรียนที่จะให้ AI ช่วยประเมิน</b><button type="button" data-ai-selectall-students class="text-xs font-bold text-indigo-600">เลือกทั้งหมด</button></div><div data-ai-students class="grid max-h-40 grid-cols-1 gap-1 overflow-y-auto rounded-lg border p-2 sm:grid-cols-2">${f.map(s=>`<label class="flex items-center gap-2 rounded px-2 py-1 text-xs hover:bg-gray-50"><input type="checkbox" data-ai-sid="${s.id}" checked><span>${P(s.student_code)} · ${P(s.full_name)}</span></label>`).join("")}</div><button type="button" data-ai-prompt class="rounded-lg bg-violet-700 px-4 py-2 text-xs font-bold text-white">✨ สร้างคำสั่งและคัดลอก</button><textarea data-ai-output rows="5" class="w-full rounded-lg border px-3 py-2 font-mono text-xs" placeholder="วางกล่องโค้ด JSON เช่น &#96;&#96;&#96;json&#10;[{&quot;student_code&quot;:&quot;26056&quot;,&quot;scores&quot;:{&quot;123&quot;:8,&quot;124&quot;:17}}]&#10;&#96;&#96;&#96;"></textarea><label class="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900"><input type="checkbox" data-ai-overwrite class="mt-0.5"><span>อนุญาตเขียนทับคะแนนและประวัติเดิมของนักเรียนในคอลัมน์ที่เลือก</span></label><div data-ai-review class="hidden overflow-hidden rounded-xl border border-emerald-200"><div data-ai-review-summary class="border-b border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900"></div><div class="max-h-64 overflow-auto"><table class="w-full border-collapse text-xs"><thead data-ai-review-head class="sticky top-0 z-10 bg-gray-50"></thead><tbody data-ai-review-rows></tbody></table></div></div><p class="text-[11px] text-gray-500">ระบบจะบันทึกลงคอลัมน์ปลายทางที่เลือกในหัวตาราง และไม่สร้างคอลัมน์ใหม่</p></div><footer class="flex justify-end gap-2 border-t px-5 py-3"><button type="button" data-ai-close class="rounded-lg border px-4 py-2 text-xs font-bold text-gray-600">ปิด</button><button type="button" data-ai-save class="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white">ตรวจคะแนน</button></footer></section>`,document.body.appendChild(e);const o=()=>e.remove(),m=e.querySelector("[data-ai-save]"),i=e.querySelector("[data-ai-review]"),$=e.querySelector("[data-ai-review-head]"),u=e.querySelector("[data-ai-review-summary]"),S=e.querySelector("[data-ai-review-rows]");let I=null;const N=()=>{I=null,i.classList.add("hidden"),$.innerHTML="",S.innerHTML="",m.disabled=!1,m.textContent="ตรวจคะแนน"},V=()=>[...e.querySelectorAll("[data-ai-colid]:checked")].map(s=>{const a=$e.find(t=>Number(t.id)===Number(s.dataset.aiColid)),c=e.querySelector(`[data-ai-colmax="${s.dataset.aiColid}"]`);return a?{col:a,max:Number(c==null?void 0:c.value)}:null}).filter(Boolean),M=()=>{e.querySelectorAll("[data-ai-colid]").forEach(c=>{const t=$e.find(p=>Number(p.id)===Number(c.dataset.aiColid)),n=e.querySelector(`[data-ai-colmax="${c.dataset.aiColid}"]`);if(!n)return;const d=Number(t==null?void 0:t.max_score);n.disabled=c.disabled||!c.checked&&!(Number.isFinite(d)&&d>0)});const s=[...e.querySelectorAll("[data-ai-colid]:not(:disabled)")],a=s.length>0&&s.every(c=>c.checked);e.querySelector("[data-ai-selectall-cols]").textContent=a?"ยกเลิกเลือกคอลัมน์":"เลือกทุกคอลัมน์"},W=(s,a)=>{var n;const c=(n=H[s.id])==null?void 0:n[a.id],t=Ue(s.id,a);return c!=null&&c.score_formula?`สูตรเดิม (${t===""?"ยังไม่มีผล":t})`:t==null||t===""?"ว่าง":String(t)},g=()=>{if(!I)return;const s=I,a=s.selectedColumns.map(({col:x})=>{const k=e.querySelector(`[data-ai-review-target="${x.id}"]`);return{sourceCol:x,targetCol:$e.find(B=>Number(B.id)===Number(k==null?void 0:k.value))}}),c=s.baseEntries.map(x=>{var he,de;const k=a.find(te=>Number(te.sourceCol.id)===Number(x.sourceCol.id)),B=k==null?void 0:k.targetCol,v=Number(B==null?void 0:B.max_score),G=Number.isFinite(v)&&v>0?v:x.sourceMax,U=B?Ue(x.student.id,B):null,ae=!!(B&&((de=(he=H[x.student.id])==null?void 0:he[B.id])!=null&&de.score_formula)),me=B?W(x.student,B):"—";return{...x,col:B,max:G,oldValue:me,hasFormula:ae,maxChanged:G!==x.sourceMax,overwrites:ae||U!=null&&U!==""&&Number(U)!==x.score,valid:!!(B&&x.score<=G)}}),t=a.map(x=>{var k;return(k=x.targetCol)==null?void 0:k.id}).filter(x=>x!=null),n=new Set(t).size!==t.length,d=c.filter(x=>!x.valid).length,p=c.filter(x=>x.overwrites).length,w=c.filter(x=>x.maxChanged).length,C=[];n&&C.push("เลือกคอลัมน์ปลายทางซ้ำกัน กรุณาเลือกคอลัมน์ให้ไม่ซ้ำ"),d&&C.push(`มี ${d} คะแนนเกินคะแนนเต็มของคอลัมน์ปลายทาง`),C.length?(u.className="border-b border-rose-100 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800",u.textContent=C.join(" · ")):(u.className="border-b border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900",u.textContent=`${c.length} ช่องคะแนน · ${s.selectedStudents.length} คน · ${a.length} คอลัมน์${p?` · เขียนทับ ${p} ช่อง`:""}${w?` · ${w} ช่องมีคะแนนเต็ม AI/ปลายทางต่างกัน`:""}${p&&!e.querySelector("[data-ai-overwrite]").checked?" · ติ๊กยืนยันเขียนทับเพื่อบันทึก":""}`),S.innerHTML=s.selectedStudents.map(x=>{const k=s.selectedColumns.map(B=>{const v=c.find(U=>Number(U.student.id)===Number(x.id)&&Number(U.sourceCol.id)===Number(B.col.id));return v?`<td class="border-b px-2 py-2 text-right ${!v.valid||n?"bg-rose-50 text-rose-700":v.overwrites||v.maxChanged?"bg-amber-50":""}"><span class="text-gray-500">${P(v.oldValue)} → </span><b>${v.score}/${v.max}</b>${v.maxChanged?`<small class="block text-amber-700">AI ประเมินเต็ม ${v.sourceMax}</small>`:""}</td>`:'<td class="border-b px-2 py-2 text-right text-gray-400">—</td>'}).join("");return`<tr><td class="sticky left-0 border-b bg-white px-2 py-2 font-medium">${P(x.student_code)} · ${P(x.full_name)}</td>${k}</tr>`}).join(""),I={...s,targetColumns:a,entries:c,overwriteCount:p,hasDuplicateTarget:n,invalidCount:d};const L=C.length>0||p>0&&!e.querySelector("[data-ai-overwrite]").checked;m.disabled=L,m.textContent=L?"แก้ตัวเลือกก่อนบันทึก":`ยืนยันบันทึก ${c.length} คะแนน`},q=(s,a,c)=>{$.innerHTML=`<tr><th class="sticky left-0 z-20 min-w-48 border-b bg-gray-50 px-2 py-2 text-left">นักเรียน</th>${s.map(({col:t})=>{const n=$e.map(d=>{const p=ne(d)||["derived","override"].includes(d.column_type),w=d.max_score!=null?` · เต็ม ${P(d.max_score)}`:" · ไม่จำกัด";return`<option value="${d.id}" ${Number(d.id)===Number(t.id)?"selected":""} ${p?"disabled":""}>${P(d.assignment_name||"คอลัมน์ไม่มีชื่อ")}${w}${p?" · เลือกไม่ได้":""}</option>`}).join("");return`<th class="min-w-52 border-b bg-gray-50 px-2 py-2 text-left"><select data-ai-review-target="${t.id}" class="w-full min-w-48 rounded-lg border border-violet-200 bg-white px-2 py-1.5 text-xs font-bold text-violet-800" aria-label="เลือกคอลัมน์ปลายทางสำหรับ ${P(t.assignment_name)}">${n}</select></th>`}).join("")}</tr>`,I={selectedColumns:s,selectedStudents:a,baseEntries:c},i.classList.remove("hidden"),g()};e.querySelector("[data-ai-close]").addEventListener("click",o),e.addEventListener("click",s=>{s.target===e&&o()}),e.addEventListener("change",s=>{if(s.target.matches("[data-ai-review-target]")){g();return}if(s.target.matches("[data-ai-overwrite]")){g();return}s.target.matches("[data-ai-colid]")&&M(),s.target.matches("[data-ai-colid], [data-ai-sid]")&&N()}),e.addEventListener("input",s=>{s.target.matches("[data-ai-output], [data-ai-criteria], [data-ai-colmax]")&&N()}),e.querySelector("[data-ai-selectall-cols]").addEventListener("click",()=>{N();const s=[...e.querySelectorAll("[data-ai-colid]:not(:disabled)")],a=s.length>0&&s.every(c=>c.checked);s.forEach(c=>{c.checked=!a}),M()}),e.querySelector("[data-ai-selectall-students]").addEventListener("click",()=>{N();const s=[...e.querySelectorAll("[data-ai-sid]")],a=s.every(c=>c.checked);s.forEach(c=>{c.checked=!a}),e.querySelector("[data-ai-selectall-students]").textContent=a?"เลือกทั้งหมด":"ยกเลิกทั้งหมด"}),M(),e.querySelector("[data-ai-prompt]").addEventListener("click",async()=>{var L;N();const s=[...e.querySelectorAll("[data-ai-sid]:checked")].map(x=>f.find(k=>String(k.id)===x.dataset.aiSid)).filter(Boolean),a=V(),c=e.querySelector("[data-ai-criteria]").value.trim();if(!s.length||!a.length||!c){y("เลือกคอลัมน์ นักเรียน และกรอกเกณฑ์ก่อน","warning");return}const t=a.find(x=>!(x.max>0));if(t){y(`ระบุคะแนนเต็มสำหรับคอลัมน์ "${t.col.assignment_name}" ก่อน`,"warning"),(L=e.querySelector(`[data-ai-colmax="${t.col.id}"]`))==null||L.focus();return}const n=a.map(({col:x,max:k})=>({column_id:String(x.id),name:x.assignment_name,max_score:k})),d=s.map(x=>JSON.stringify({student_code:x.student_code,name:x.full_name})).join(`,
`),p=Object.fromEntries(n.map(x=>[x.column_id,0])),w=JSON.stringify({student_code:"26056",scores:p}),C=`ช่วยประเมินคะแนนงานของวิชา ${(E==null?void 0:E.subject_name)??""} ตามเกณฑ์นี้อย่างเป็นธรรม: ${c}
คอลัมน์ที่ต้องให้คะแนน (column_id ใช้เป็นคีย์ใน scores):
${JSON.stringify(n,null,2)}
รายชื่อนักเรียน:
[${d}]
ตอบกลับเป็น JSON array เท่านั้น รูปแบบ ${w} โดยให้ครบทุกคอลัมน์ที่เลือกสำหรับนักเรียนทุกคน คะแนนแต่ละคอลัมน์ต้องอยู่ระหว่าง 0 ถึงคะแนนเต็มของคอลัมน์นั้น ให้ครอบ JSON ทั้งหมดไว้ใน Markdown code block ชนิด json เพียงกล่องเดียว (เปิดด้วย \`\`\`json และปิดด้วย \`\`\`) ห้ามมีข้อความหรือคำอธิบายอยู่นอกกล่อง`;try{await navigator.clipboard.writeText(C),y("คัดลอกคำสั่งแล้ว นำไปให้ AI ประเมิน จากนั้นวางผล JSON ด้านล่าง","success")}catch{y("สร้างคำสั่งแล้ว แต่คัดลอกอัตโนมัติไม่ได้ กรุณาอนุญาต Clipboard","warning")}}),m.addEventListener("click",async()=>{var C,L;if(I){g();const{entries:x,targetColumns:k,selectedStudents:B,overwriteCount:v,hasDuplicateTarget:G,invalidCount:U}=I;if(G||U){y("แก้คอลัมน์ปลายทางและคะแนนที่เกินคะแนนเต็มก่อนบันทึก","warning");return}if(v&&!e.querySelector("[data-ai-overwrite]").checked){y("เลือกยืนยันเขียนทับคะแนนเดิมก่อนบันทึก","warning");return}const ae=k.map(de=>{var te;return((te=de.targetCol)==null?void 0:te.assignment_name)??"ไม่พบคอลัมน์"}).join(", ");if(!confirm(`บันทึก ${x.length} คะแนนให้ ${B.length} คน ลงคอลัมน์ปลายทางเหล่านี้?
${ae}${v?`
จะเขียนทับคะแนนและประวัติเดิม ${v} ช่อง`:""}`))return;const me=document.getElementById("grade-saving");m.disabled=!0,me==null||me.classList.remove("hidden");let he=0;try{for(const te of x){const ge=Ue(te.student.id,te.col);if(!!!((L=(C=H[te.student.id])==null?void 0:C[te.col.id])!=null&&L.score_formula)&&ge!=null&&ge!==""&&Number(ge)===te.score)continue;const re=Number(te.col.max_score),ce=Number.isFinite(re)&&re>0?re:te.max;if(!await qt(l.id,te.student.id,te.col.id,te.score,{max:ce}))throw new Error(`บันทึกคะแนนของ ${te.student.student_code} ในคอลัมน์ ${te.col.assignment_name} ไม่สำเร็จ`);he++}k.some(te=>un(te.targetCol))&&(qe=!0,Ut());const de=x.length-he;y(`บันทึกคะแนนลง ${k.length} คอลัมน์แล้ว ${he} ช่อง${de?` (คะแนนเดิมตรงกัน ${de} ช่อง ไม่ได้เขียนซ้ำ)`:""}`,"success"),o(),Oe(h,l)}catch(de){y(`บันทึกได้ ${he}/${x.length} ช่อง: ${ye(de)}`,"error"),m.disabled=!1,he&&Oe(h,l)}finally{me==null||me.classList.add("hidden")}return}const s=[...e.querySelectorAll("[data-ai-sid]:checked")].map(x=>f.find(k=>String(k.id)===x.dataset.aiSid)).filter(Boolean),a=V(),c=e.querySelector("[data-ai-output]").value.trim();if(!s.length||!a.length||!c){y("เลือกคอลัมน์ นักเรียน และวางผลจาก AI ก่อน","warning");return}const t=a.find(x=>!(x.max>0));if(t){y(`ระบุคะแนนเต็มสำหรับคอลัมน์ "${t.col.assignment_name}" ก่อน`,"warning");return}let n;try{n=JSON.parse(c.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,""))}catch{y("รูปแบบผลลัพธ์ไม่ใช่ JSON ที่ถูกต้อง","error");return}if(!Array.isArray(n)||n.length!==s.length||n.some(x=>!x||typeof x!="object"||Array.isArray(x))){y(`ผล AI ต้องเป็นรายการนักเรียนให้ครบ ${s.length} คน`,"error");return}const d=new Map(s.map(x=>[String(x.student_code),x])),p=new Set,w=[];for(const x of n){const k=d.get(String(x.student_code));if(!k||p.has(String(k.id))||!x.scores||typeof x.scores!="object"||Array.isArray(x.scores)){y("ตรวจไม่ผ่าน: รหัสนักเรียนต้องอยู่ในรายชื่อที่เลือกและไม่ซ้ำ พร้อมมี scores แยกตามคอลัมน์","error");return}p.add(String(k.id));for(const{col:B,max:v}of a){const G=x.scores[String(B.id)],U=Number(G);if(!((typeof G=="number"||typeof G=="string"&&G.trim()!=="")&&Number.isFinite(U)&&U>=0&&U<=v)){y(`คะแนนของ ${k.student_code} ในคอลัมน์ "${B.assignment_name}" ต้องอยู่ระหว่าง 0-${v}`,"error");return}w.push({student:k,sourceCol:B,sourceMax:v,score:U})}}if(p.size!==s.length){y("ผล AI ต้องมีนักเรียนทุกคนที่เลือก","error");return}q(a,s,w)})}),Gt(),ve(),Te();let In=null;Ft=Zr(e=>{!$e.some(o=>Number(o.id)===Number(e.columnId))&&Number(e.classId)!==Number(pe)||document.getElementById("grade-grid-wrap")&&(clearTimeout(In),In=setTimeout(()=>Oe(h,l),120))})}catch(pe){y("โหลดข้อมูลไม่สำเร็จ: "+ye(pe),"error")}}async function ps(h,l){var z;y("กำลังโหลด...","info");const E=(await Promise.all((l??[]).filter(F=>F.id!==h.id).map(async F=>{const T=await Fe(F.id).catch(()=>[]);return T.length?{...F,cols:T}:null}))).filter(Boolean);if(!E.length){y("ไม่พบห้องอื่นที่มีคอลัมน์คะแนน","info");return}(z=document.getElementById("copy-cols-popup"))==null||z.remove();const R=document.createElement("div");R.id="copy-cols-popup",R.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-6",R.innerHTML=`
    <div class="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
      <div class="bg-gradient-to-br from-indigo-500 to-purple-500 px-6 py-5 text-center">
        <div class="text-3xl mb-2">📋</div>
        <h3 class="text-white font-bold text-base">สำเนาคอลัมน์คะแนน</h3>
        <p class="text-indigo-100 text-xs mt-1">เลือกห้องที่ต้องการคัดลอกคอลัมน์จาก</p>
      </div>
      <div class="p-5 space-y-2 max-h-72 overflow-y-auto">
        ${E.map(F=>{var T;return`
        <div class="flex items-center justify-between gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50">
          <div class="min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${F.class_name}</p>
            <p class="text-xs text-gray-400">${((T=F.master_subjects)==null?void 0:T.subject_name)??""} · ${F.cols.length} คอลัมน์</p>
          </div>
          <button class="ccp-btn flex-shrink-0 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
            data-src="${F.id}">คัดลอก</button>
        </div>`}).join("")}
      </div>
      <div class="px-5 pb-5">
        <button id="ccp-close" class="w-full py-2.5 rounded-2xl border border-gray-200 text-gray-500 text-sm hover:bg-gray-50 transition">ปิด</button>
      </div>
    </div>`,document.body.appendChild(R),R.querySelector("#ccp-close").addEventListener("click",()=>R.remove()),R.querySelectorAll(".ccp-btn").forEach(F=>{F.addEventListener("click",async()=>{var J;const T=E.find(X=>X.id===parseInt(F.dataset.src));(J=document.getElementById("ccp-confirm"))==null||J.remove();const le=document.createElement("div");le.id="ccp-confirm",le.className="fixed inset-0 z-[300] flex items-center justify-center p-6",le.style.background="rgba(0,0,0,0.5)",le.innerHTML=`<div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
        <div class="text-3xl mb-3">📋</div>
        <h4 class="font-bold text-gray-800 mb-2">ยืนยันการ Mirror</h4>
        <p class="text-sm text-gray-500 leading-relaxed mb-5">
          คอลัมน์ของห้องนี้จะถูกทำให้เหมือน<br/>
          <span class="font-semibold text-indigo-700">${T.class_name}</span><br/>
          <span class="text-xs text-red-500">คอลัมน์ที่ต่างออกไปจะถูกลบหรือเพิ่ม/แก้ไข</span>
        </p>
        <div class="flex gap-3">
          <button id="ccp-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50">ยกเลิก</button>
          <button id="ccp-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-700">ยืนยัน</button>
        </div>
      </div>`,document.body.appendChild(le),le.querySelector("#ccp-conf-no").addEventListener("click",()=>le.remove()),le.querySelector("#ccp-conf-yes").addEventListener("click",async()=>{le.remove(),F.disabled=!0,F.textContent="⏳";try{const X=await Fe(h.id).catch(()=>[]),xe=Object.fromEntries(T.cols.map(O=>[O.assignment_name,O])),be=Object.fromEntries(X.map(O=>[O.assignment_name,O]));for(const O of X)xe[O.assignment_name]||await It(O.id).catch(()=>{});for(const O of T.cols)be[O.assignment_name]?await at(be[O.assignment_name].id,{assignment_type:O.assignment_type,sheet_column:O.sheet_column??"",max_score:O.max_score,assignment_name:O.assignment_name}).catch(()=>{}):await Ze({class_id:h.id,assignment_name:O.assignment_name,assignment_type:O.assignment_type,sheet_column:O.sheet_column??"",max_score:O.max_score});y(`Mirror จาก ${T.class_name} สำเร็จ ✅`,"success"),R.remove(),Oe(window._currentGradeTeacher,h)}catch(X){y("Mirror ไม่สำเร็จ: "+ye(X),"error"),F.disabled=!1,F.textContent="คัดลอก"}})})})}async function xs(h,l,E){var be;const R=E.filter(O=>O.course_id===h);if(!R.length){y("ยังไม่มีห้องเรียนในคอร์สนี้","warning");return}y("กำลังโหลด...","info");const z=R[0];let F=await Fe(z.id).catch(()=>[]);const T=()=>F.filter(O=>O.assignment_type==="midterm"||O.assignment_type==="กลางภาค"),le=()=>F.filter(O=>O.assignment_type==="final"||O.assignment_type==="ปลายภาค");(be=document.getElementById("course-cols-modal"))==null||be.remove();const J=document.createElement("div");J.id="course-cols-modal",J.className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4";const X=O=>`
    <div class="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-100 hover:border-gray-200 bg-gray-50/60">
      <input type="checkbox" class="ccm-cb w-4 h-4 rounded accent-red-500 flex-shrink-0" data-name="${P(O.assignment_name)}" />
      <span class="flex-1 text-xs text-gray-700 truncate">${O.assignment_name}</span>
      <span class="text-[11px] text-gray-400">/${O.max_score||0}</span>
      <button class="ccm-del text-gray-300 hover:text-red-400 text-lg px-1 rounded hover:bg-red-50 transition" data-name="${P(O.assignment_name)}">🗑</button>
    </div>`,xe=()=>{var f;J.innerHTML=`
      <div class="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl shadow-2xl max-h-[85vh] flex flex-col">
        <div class="flex justify-center pt-3 pb-1 sm:hidden"><div class="w-10 h-1 rounded-full bg-gray-200"></div></div>
        <div class="px-5 py-4 border-b flex items-start justify-between gap-3 flex-shrink-0">
          <div>
            <h3 class="font-bold text-gray-800">⚙️ คอลัมน์คะแนน</h3>
            <p class="text-xs text-gray-400 mt-0.5">${l} · sync ${R.length} ห้อง</p>
          </div>
          <button id="ccm-close" class="text-gray-400 hover:text-gray-600 text-2xl leading-none flex-shrink-0">×</button>
        </div>

        <div class="overflow-auto flex-1 p-5 space-y-4">
          <!-- bulk bar -->
          <div id="ccm-bulk-bar" class="hidden flex items-center justify-between gap-3 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
            <p id="ccm-bulk-count" class="text-xs font-semibold text-red-700">เลือก 0 รายการ</p>
            <button id="ccm-bulk-del" class="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white text-xs font-bold transition">🗑️ ลบที่เลือก</button>
          </div>

          <div>
            <h4 class="font-semibold text-blue-700 text-sm mb-2">📘 กลางภาค <span class="font-normal text-gray-400">(${T().length})</span></h4>
            <div class="space-y-1.5">${T().map(X).join("")||'<p class="text-xs text-gray-300 py-2 text-center">ยังไม่มี</p>'}</div>
            <button class="ccm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-blue-200 text-blue-500 hover:border-blue-400 hover:bg-blue-50 text-sm transition" data-type="กลางภาค">＋ เพิ่มคอลัมน์กลางภาค</button>
          </div>
          <div>
            <h4 class="font-semibold text-purple-700 text-sm mb-2">📙 ปลายภาค <span class="font-normal text-gray-400">(${le().length})</span></h4>
            <div class="space-y-1.5">${le().map(X).join("")||'<p class="text-xs text-gray-300 py-2 text-center">ยังไม่มี</p>'}</div>
            <button class="ccm-add mt-2.5 w-full py-2 rounded-xl border-2 border-dashed border-purple-200 text-purple-500 hover:border-purple-400 hover:bg-purple-50 text-sm transition" data-type="ปลายภาค">＋ เพิ่มคอลัมน์ปลายภาค</button>
          </div>
        </div>
      </div>`;const O=(b,j)=>{var D;(D=document.getElementById("ccm-confirm"))==null||D.remove();const A=document.createElement("div");A.id="ccm-confirm",A.className="fixed inset-0 z-[300] flex items-center justify-center p-6",A.style.background="rgba(0,0,0,0.5)",A.innerHTML=`<div class="bg-white rounded-3xl shadow-2xl w-full max-w-xs p-6 text-center">
        <div class="text-3xl mb-3">🗑️</div>
        <h4 class="font-bold text-gray-800 mb-2">ยืนยันการลบ</h4>
        <p class="text-sm text-gray-500 leading-relaxed mb-5">${b}</p>
        <div class="flex gap-3">
          <button id="ccm-conf-no" class="flex-1 py-2.5 rounded-2xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50">ยกเลิก</button>
          <button id="ccm-conf-yes" class="flex-1 py-2.5 rounded-2xl bg-red-500 text-white text-sm font-bold hover:bg-red-600">ลบเลย</button>
        </div>
      </div>`,document.body.appendChild(A),A.querySelector("#ccm-conf-no").addEventListener("click",()=>A.remove()),A.querySelector("#ccm-conf-yes").addEventListener("click",()=>{A.remove(),j()})},pe=async b=>{for(const j of R){const A=await Fe(j.id).catch(()=>[]);for(const D of b){const _=A.find(K=>K.assignment_name===D);_&&await It(_.id).catch(()=>{})}}F=await Fe(z.id).catch(()=>[]),y(`ลบสำเร็จ — sync ทุก ${R.length} ห้องแล้ว ✅`,"success"),xe()},se=()=>{const b=[...J.querySelectorAll(".ccm-cb:checked")],j=J.querySelector("#ccm-bulk-bar");if(j){j.classList.toggle("hidden",!b.length);const A=j.querySelector("#ccm-bulk-count");A&&(A.textContent=`เลือก ${b.length} รายการ`)}};J.querySelector("#ccm-close").addEventListener("click",()=>J.remove()),J.querySelectorAll(".ccm-cb").forEach(b=>b.addEventListener("change",se)),(f=J.querySelector("#ccm-bulk-del"))==null||f.addEventListener("click",()=>{const j=[...J.querySelectorAll(".ccm-cb:checked")].map(A=>A.dataset.name);O(`ลบ ${j.length} คอลัมน์จากทุกห้อง?<br/><span class="font-semibold text-sm">${j.join(", ")}</span>`,()=>pe(j))}),J.querySelectorAll(".ccm-del").forEach(b=>{b.addEventListener("click",()=>{O(`ลบ <span class="font-semibold">"${b.dataset.name}"</span> จากทุก ${R.length} ห้อง?`,()=>pe([b.dataset.name]))})}),J.querySelectorAll(".ccm-add").forEach(b=>{b.addEventListener("click",()=>{var K,ue;const j=b.dataset.type;(K=document.getElementById("add-col-modal"))==null||K.remove();const A=!!(z!=null&&z.google_sheet_id),D=j==="ปลายภาค"?"purple":"blue",_=document.createElement("div");_.id="add-col-modal",_.className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 p-4",_.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
          <h3 class="font-bold text-gray-800 mb-1">＋ เพิ่มคอลัมน์${j}</h3>
          <p class="text-xs text-gray-400 mb-4">จะเพิ่มใน <b>ทุก ${R.length} ห้อง</b> ของ ${l}</p>
          <div class="space-y-3">
            <div><label class="block text-sm font-medium text-gray-700 mb-1">ชื่องาน <span class="text-red-400">*</span></label>
              <input id="acol2-name" type="text" placeholder="เช่น คะแนนเก็บ 1"
                class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${D}-400"/></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="block text-sm font-medium text-gray-700 mb-1">คะแนนเต็ม</label>
                <input id="acol2-max" type="number" min="1" value="20"
                  class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${D}-400"/></div>
              ${A?`<div><label class="block text-sm font-medium text-gray-700 mb-1">คอลัมน์ Sheet</label>
                <input id="acol2-sheet" type="text" placeholder="EH"
                  class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-mono uppercase focus:outline-none focus:border-${D}-400"/></div>`:'<input id="acol2-sheet" type="hidden" value=""/>'}
            </div>
            <div id="acol2-msg" class="hidden text-xs text-red-500"></div>
            <div class="flex gap-3 pt-1">
              <button id="acol2-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
              <button id="acol2-save" class="flex-1 btn-primary py-2.5 rounded-xl text-white text-sm font-semibold">เพิ่มทุกห้อง</button>
            </div>
          </div>
        </div>`,document.body.appendChild(_),(ue=_.querySelector("#acol2-sheet"))==null||ue.addEventListener("input",ke=>{ke.target.value=ke.target.value.toUpperCase()}),_.querySelector("#acol2-cancel").addEventListener("click",()=>_.remove()),_.querySelector("#acol2-save").addEventListener("click",async()=>{var ze;const ke=_.querySelector("#acol2-name").value.trim(),Ge=parseFloat(_.querySelector("#acol2-max").value)||20,lt=(((ze=_.querySelector("#acol2-sheet"))==null?void 0:ze.value)??"").trim().toUpperCase()||null,we=_.querySelector("#acol2-msg");if(!ke){we.textContent="กรุณาระบุชื่องาน",we.classList.remove("hidden");return}const Le=_.querySelector("#acol2-save");Le.disabled=!0,Le.textContent="⏳ กำลังเพิ่ม...";try{for(const et of R)(await Fe(et.id).catch(()=>[])).some(Ke=>Ke.assignment_name===ke)||await Ze({class_id:et.id,assignment_name:ke,assignment_type:j,sheet_column:lt??"",max_score:Ge});_.remove(),y(`เพิ่ม "${ke}" ใน ${R.length} ห้องแล้ว ✅`,"success"),F=await Fe(z.id).catch(()=>[]),xe()}catch(et){we.textContent="เกิดข้อผิดพลาด: "+ye(et),we.classList.remove("hidden"),Le.disabled=!1,Le.textContent="เพิ่มทุกห้อง"}})})})};document.body.appendChild(J),xe()}function Vn(h,l,E){var le,J;(le=document.getElementById("add-col-modal"))==null||le.remove();const R=l==="final"?"ปลายภาค":"กลางภาค",z=l==="final"?"purple":"blue",F=!!(h!=null&&h.google_sheet_id),T=document.createElement("div");T.id="add-col-modal",T.className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4",T.innerHTML=`<div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
    <h3 class="font-bold text-gray-800 mb-1">＋ เพิ่มคอลัมน์${R}</h3>
    <p class="text-xs text-gray-400 mb-4">คอลัมน์สำหรับ <b>${R}</b></p>
    <div class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">ชื่องาน <span class="text-red-400">*</span></label>
        <input id="acol-name" type="text" placeholder="เช่น งานที่ 1"
          class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${z}-400"/>
        <button type="button" id="acol-quick-adj" class="mt-1 text-xs text-teal-600 hover:text-teal-800 underline">⚡ ปรับคะแนนเก็บ (คะแนนเต็มกำหนดเอง)</button>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">คะแนนเต็ม</label>
          <input id="acol-max" type="number" min="1" value="20"
            class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-${z}-400"/>
        </div>
        ${F?`
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">คอลัมน์ Sheet</label>
          <input id="acol-sheet" type="text" placeholder="EH"
            class="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-mono uppercase focus:outline-none focus:border-${z}-400"/>
        </div>`:'<input id="acol-sheet" type="hidden" value=""/>'}
      </div>
      <div id="acol-msg" class="hidden text-xs text-red-500"></div>
      <div class="flex gap-3 pt-1">
        <button id="acol-cancel" class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        <button id="acol-save" class="flex-1 btn-primary py-2.5 rounded-xl text-white text-sm font-semibold">เพิ่มคอลัมน์</button>
      </div>
    </div>
  </div>`,document.body.appendChild(T),(J=T.querySelector("#acol-sheet"))==null||J.addEventListener("input",X=>{X.target.value=X.target.value.toUpperCase()}),T.querySelector("#acol-quick-adj").addEventListener("click",()=>{T.querySelector("#acol-name").value=`ปรับคะแนนเก็บ (${R})`;const X=T.querySelector("#acol-max");X.focus(),X.select()}),T.querySelector("#acol-cancel").addEventListener("click",()=>T.remove()),T.querySelector("#acol-save").addEventListener("click",async()=>{var se;const X=T.querySelector("#acol-name").value.trim(),xe=parseFloat(T.querySelector("#acol-max").value)||20,be=(((se=T.querySelector("#acol-sheet"))==null?void 0:se.value)??"").trim().toUpperCase()||null,O=T.querySelector("#acol-msg");if(!X){O.textContent="กรุณาระบุชื่องาน",O.classList.remove("hidden");return}const pe=T.querySelector("#acol-save");pe.disabled=!0,pe.textContent="กำลังเพิ่ม...";try{await Ze({class_id:h.id,assignment_name:X,max_score:xe,sheet_column:be??"",assignment_type:l}),T.remove(),y(`เพิ่มคอลัมน์ "${X}" แล้ว`,"success"),E()}catch(f){O.textContent="เกิดข้อผิดพลาด: "+ye(f),O.classList.remove("hidden"),pe.disabled=!1,pe.textContent="เพิ่มคอลัมน์"}})}async function zt(h){if(bn("requests"),gn("คำร้องนักเรียน"),!h){De('<div class="text-center py-20 text-gray-400"><p class="text-5xl mb-4">🔔</p><p>กรุณาเข้าสู่ระบบ</p></div>');return}De(`<div class="flex justify-center py-16 text-gray-300">
    <svg class="animate-spin h-6 w-6 text-indigo-400" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
    </svg>
  </div>`);const l=await Br(h.id).catch(()=>[]),E=[{key:"pending",label:"รอดำเนินการ",cls:"text-amber-600"},{key:"approved",label:"อนุมัติแล้ว",cls:"text-emerald-600"},{key:"attended",label:"มาสอบแล้ว",cls:"text-blue-600"},{key:"absent",label:"ขาดสอบ/ผิดนัด",cls:"text-red-600"},{key:"rejected",label:"ปฏิเสธ",cls:"text-red-500"},{key:"all",label:"ทั้งหมด",cls:"text-gray-600"}];let R="pending",z=null,F=null;const T=(f,b)=>b==="all"?!0:b==="attended"?f.status==="approved"&&f.exam_attended===!0:b==="absent"?f.status==="approved"&&f.exam_attended===!1:f.status===b,le=f=>l.filter(b=>T(b,f)).length,J=f=>{const b=new Map;return f.forEach(j=>{j.request_type&&b.set(j.request_type,(b.get(j.request_type)||0)+1)}),[...b.entries()].map(([j,A])=>({type:j,count:A})).sort((j,A)=>A.count-j.count)},X=f=>{const b=new Map;return f.forEach(j=>{const A=j.class_score_columns;A&&(b.has(A.id)||b.set(A.id,{id:A.id,name:A.assignment_name,count:0}),b.get(A.id).count++)}),[...b.values()].sort((j,A)=>A.count-j.count)},xe=f=>{if(!f)return"—";const b=new Date(f);return`${b.getDate()}/${b.getMonth()+1}/${b.getFullYear()+543}`},be=f=>{var ke;const b=f.students,j=f.classes,A=f.class_score_columns,D=f.status==="approved"&&f.exam_attended==null,_=f.status==="approved"&&f.exam_attended===!0,K=f.status==="pending"?'<span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">⏳ รอดำเนินการ</span>':f.status==="approved"?'<span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">✅ อนุมัติ</span>':'<span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">✕ ปฏิเสธ</span>',ue=f.exam_attended===!0?`<span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">📝 มาสอบแล้ว${f.exam_score!=null?" · <b>"+f.exam_score+"</b> คะแนน":" (ยังไม่ได้ใส่คะแนน)"}</span>`:f.exam_attended===!1?'<span class="text-[11px] px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">❌ ขาดสอบ/ผิดนัด</span>':"";return`<div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4" id="req-card-${f.id}">
      <!-- Header -->
      <div class="flex items-start gap-3 mb-3">
        <div class="w-9 h-11 rounded-lg overflow-hidden flex-shrink-0 border border-white/40 shadow-sm bg-gradient-to-tr from-indigo-300 to-purple-300
                    flex items-center justify-center text-white text-sm font-bold">
          ${b!=null&&b.image_url?`<img src="${b.image_url}" class="w-full h-full object-cover"/>`:((b==null?void 0:b.full_name)??"น").charAt(0)}
        </div>
        <div class="flex-1 min-w-0">
          <p class="font-semibold text-gray-800 text-sm truncate">${(b==null?void 0:b.full_name)??"—"}</p>
          <p class="text-xs text-gray-400">${(b==null?void 0:b.student_code)??""} · ${(b==null?void 0:b.main_room)??""}</p>
        </div>
        ${K}
      </div>
      <!-- Info -->
      <div class="bg-gray-50 rounded-xl p-3 space-y-1.5 text-xs text-gray-600 mb-3">
        <div class="flex gap-2"><span class="text-gray-400 w-16">วิชา</span><span class="font-medium text-gray-800">${((ke=j==null?void 0:j.master_subjects)==null?void 0:ke.subject_name)??"—"} (${(j==null?void 0:j.class_name)??""})</span></div>
        <div class="flex gap-2"><span class="text-gray-400 w-16">ประเภท</span><span>${f.request_type}</span></div>
        ${A?`<div class="flex gap-2"><span class="text-gray-400 w-16">หัวข้อ</span><span>${A.assignment_name} (เต็ม ${A.max_score})</span></div>`:""}
        <div class="flex gap-2"><span class="text-gray-400 w-16">วันที่</span><span>${xe(f.requested_date)}${f.requested_period_no?" · คาบ "+f.requested_period_no:""}</span></div>
        ${f.reason?`<div class="flex gap-2"><span class="text-gray-400 w-16">เหตุผล</span><span>${f.reason}</span></div>`:""}
        ${f.teacher_comment?`<div class="flex gap-2"><span class="text-gray-400 w-16">หมายเหตุ</span><span class="${f.status==="rejected"?"text-red-600":"text-emerald-600"} font-medium">${f.teacher_comment}</span></div>`:""}
        ${ue?`<div class="mt-1">${ue}</div>`:""}
      </div>
      <!-- Actions -->
      ${f.status==="pending"?`
      <div class="flex gap-2">
        <button onclick="window._approveRequest(${f.id})"
          class="flex-1 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition">
          ✅ อนุมัติ
        </button>
        <button onclick="window._rejectRequest(${f.id})"
          class="flex-1 py-2 rounded-xl bg-red-50 text-red-600 border border-red-200 text-xs font-semibold hover:bg-red-100 transition">
          ✕ ปฏิเสธ
        </button>
      </div>`:""}
      ${D?`
      <div class="border-t border-gray-100 pt-3">
        <p class="text-xs text-gray-500 mb-2 font-medium">📋 บันทึกผลการสอบ</p>
        <div class="flex gap-2">
          <button onclick="window._markAttended(${f.id})"
            class="flex-1 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition">
            📝 มาสอบแล้ว + ใส่คะแนน
          </button>
          <button onclick="window._markAbsent(${f.id}, ${(b==null?void 0:b.id)??"null"})"
            class="flex-1 py-2 rounded-xl bg-red-50 text-red-600 border border-red-100 text-xs font-semibold hover:bg-red-100 transition">
            ❌ ขาดสอบ/ผิดนัด
          </button>
        </div>
      </div>`:""}
      ${_?`
      <div class="border-t border-gray-100 pt-3 flex items-center justify-between">
        <p class="text-xs text-blue-600 font-medium">📝 มาสอบแล้ว${f.exam_score!=null?" · คะแนน "+f.exam_score:""}</p>
        <button onclick="window._markAttended(${f.id})"
          class="text-xs px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 transition font-medium">
          ✏️ แก้ไขคะแนน
        </button>
      </div>`:""}
    </div>`},O=()=>{const f=l.filter(_=>T(_,R)),b=J(f);z&&!b.some(_=>_.type===z)&&(z=null);const j=z?f.filter(_=>_.request_type===z):f,A=X(j);F&&!A.some(_=>_.id===F)&&(F=null);const D=F?j.filter(_=>{var K;return((K=_.class_score_columns)==null?void 0:K.id)===F}):j;document.getElementById("req-type-filter").innerHTML=b.length>1?`
      <button class="req-type-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${z?"bg-white text-gray-500 border-gray-200 hover:text-gray-700":"bg-purple-600 text-white border-purple-600"}"
        data-type="">ทุกประเภทการสอบ</button>
      ${b.map(_=>`
      <button class="req-type-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${z===_.type?"bg-purple-600 text-white border-purple-600":"bg-white text-gray-500 border-gray-200 hover:text-gray-700"}"
        data-type="${_.type}">${_.type} (${_.count})</button>`).join("")}`:"",document.querySelectorAll(".req-type-tab").forEach(_=>{_.addEventListener("click",()=>{z=_.dataset.type||null,O()})}),document.getElementById("req-col-filter").innerHTML=A.length>1?`
      <button class="req-col-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${F?"bg-white text-gray-500 border-gray-200 hover:text-gray-700":"bg-indigo-600 text-white border-indigo-600"}"
        data-col="">ทุกช่องคะแนน</button>
      ${A.map(_=>`
      <button class="req-col-tab px-3 py-1.5 rounded-lg text-xs font-medium border transition
        ${F===_.id?"bg-indigo-600 text-white border-indigo-600":"bg-white text-gray-500 border-gray-200 hover:text-gray-700"}"
        data-col="${_.id}">${_.name} (${_.count})</button>`).join("")}`:"",document.querySelectorAll(".req-col-tab").forEach(_=>{_.addEventListener("click",()=>{F=_.dataset.col?Number(_.dataset.col):null,O()})}),document.getElementById("req-content").innerHTML=D.length?`<div class="space-y-3">${D.map(be).join("")}</div>`:`<div class="text-center py-16 text-gray-300">
          <p class="text-4xl mb-3">📭</p>
          <p class="text-sm">ไม่มีคำร้อง${R!=="all"?"ในสถานะนี้":""}${z?"ในประเภทนี้":""}${F?"ในช่องคะแนนนี้":""}</p>
        </div>`,document.querySelectorAll(".req-tab").forEach(_=>{const K=_.dataset.filter===R;_.className=`req-tab flex-1 py-2 text-xs font-medium rounded-lg transition
        ${K?"bg-white shadow text-indigo-700":"text-gray-500 hover:text-gray-700"}`})};De(`<div class="animate-fade">
    <div class="flex items-center justify-between mb-4">
      <span class="text-xs text-gray-400">${l.length} รายการ</span>
    </div>
    <!-- Filter tabs -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1 bg-gray-100 rounded-xl p-1 mb-4">
      ${E.map(f=>`
      <button class="req-tab flex-1 py-2 text-xs font-medium rounded-lg transition text-gray-500 hover:text-gray-700"
        data-filter="${f.key}">
        ${f.label}${le(f.key)>0||f.key==="all"?` (${le(f.key)})`:""}
      </button>`).join("")}
    </div>
    <!-- Filter by ประเภทการสอบ -->
    <div id="req-type-filter" class="flex flex-wrap gap-1.5 mb-3"></div>
    <!-- Filter by ช่องคะแนน -->
    <div id="req-col-filter" class="flex flex-wrap gap-1.5 mb-4"></div>
    <div id="req-content"></div>
  </div>`),document.querySelectorAll(".req-tab").forEach(f=>{f.addEventListener("click",()=>{R=f.dataset.filter,O()})}),O();const pe=({title:f,body:b,confirmLabel:j,confirmCls:A="bg-emerald-600 hover:bg-emerald-700",onConfirm:D})=>{var K;(K=document.getElementById("req-modal"))==null||K.remove();const _=document.createElement("div");_.id="req-modal",_.className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4",_.innerHTML=`
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-fade">
        <div class="px-5 py-4 border-b border-gray-100">
          <h3 class="font-bold text-gray-800">${f}</h3>
        </div>
        <div class="px-5 py-4">${b}</div>
        <div class="px-5 pb-5 flex gap-2">
          <button id="req-modal-cancel"
            class="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
            ยกเลิก
          </button>
          <button id="req-modal-confirm"
            class="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold ${A}">
            ${j}
          </button>
        </div>
      </div>`,document.body.appendChild(_),_.querySelector("#req-modal-cancel").addEventListener("click",()=>_.remove()),_.addEventListener("click",ue=>{ue.target===_&&_.remove()}),_.querySelector("#req-modal-confirm").addEventListener("click",()=>{D(_)})},se=async(f,b,j)=>{var D,_,K;const A=(D=f==null?void 0:f.students)==null?void 0:D.profile_id;if(A)try{const ue=((K=(_=f==null?void 0:f.classes)==null?void 0:_.master_subjects)==null?void 0:K.subject_name)??"วิชา";await Pn.functions.invoke("send-push",{body:{title:`📋 คำร้องขอสอบ: ${b}`,body:`${ue}${j?" — "+j:""}`,url:"student.html",profileIds:[A]}})}catch{}};window._approveRequest=f=>{pe({title:"✅ อนุมัติคำร้อง",body:`<label class="block text-sm text-gray-600 mb-1.5">หมายเหตุถึงนักเรียน <span class="text-gray-400">(ไม่บังคับ)</span></label>
             <textarea id="req-modal-comment" rows="3" placeholder="เช่น นัดสอบวันอังคาร คาบ 3 ห้องครู..."
               class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 resize-none"></textarea>`,confirmLabel:"ยืนยันอนุมัติ",onConfirm:async b=>{const j=b.querySelector("#req-modal-comment").value.trim()||null;b.remove();try{await Bn(f,{status:"approved",teacher_comment:j}),y("อนุมัติคำร้องแล้ว ✅","success");const A=l.find(D=>D.id===f);A&&se(A,"อนุมัติแล้ว ✅",j),zt(h)}catch(A){y("ไม่สำเร็จ: "+ye(A),"error")}}})},window._rejectRequest=f=>{pe({title:"✕ ปฏิเสธคำร้อง",body:`<label class="block text-sm text-gray-600 mb-1.5">เหตุผลที่ปฏิเสธ <span class="text-red-500">*</span></label>
             <textarea id="req-modal-comment" rows="3" placeholder="กรุณาระบุเหตุผล..."
               class="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"></textarea>
             <p class="text-xs text-red-400 mt-1">บังคับกรอกทุกครั้งที่ปฏิเสธ</p>`,confirmLabel:"ยืนยันปฏิเสธ",confirmCls:"bg-red-500 hover:bg-red-600",onConfirm:async b=>{const j=b.querySelector("#req-modal-comment").value.trim();if(!j){y("กรุณาระบุเหตุผลก่อนปฏิเสธ","warning");return}b.remove();try{await Bn(f,{status:"rejected",teacher_comment:j}),y("บันทึกการปฏิเสธแล้ว","success");const A=l.find(D=>D.id===f);A&&se(A,"ถูกปฏิเสธ ✕",j),zt(h)}catch(A){y("ไม่สำเร็จ: "+ye(A),"error")}}})},window._markAttended=async f=>{var tt,Ke,Nt;const b=l.find(Q=>Number(Q.id)===Number(f)),j=(tt=b==null?void 0:b.students)==null?void 0:tt.id,A=(Ke=b==null?void 0:b.classes)==null?void 0:Ke.id,D=b==null?void 0:b.exam_score,_=D!=null;if(!j||!A){y("ไม่พบข้อมูลนักเรียนหรือห้องเรียนของคำร้องนี้","error");return}const K=String((b==null?void 0:b.request_type)??"").includes("ปรับคะแนน");let ue;try{ue=(await Fe(A)).filter(Q=>["regular","override"].includes(Q.column_type??"regular"))}catch(Q){y("โหลดคอลัมน์คะแนนไม่สำเร็จ: "+ye(Q),"error");return}if(!ue.length){y("วิชานี้ยังไม่มีคอลัมน์คะแนนที่สามารถบันทึกได้","warning");return}const ke=Number((Nt=b==null?void 0:b.class_score_columns)==null?void 0:Nt.id);if(!K){const Q=ue.find(Ee=>Number(Ee.id)===ke);Q&&(ue=[Q])}const Ge=ue.find(Q=>Number(Q.id)===ke)??ue[0],lt=ue.map(Q=>`
      <option value="${Q.id}" data-max="${Number(Q.max_score??100)}"
        ${Number(Q.id)===Number(Ge.id)?"selected":""}>
        ${Q.column_type==="override"?"🔄 ปรับคะแนน — ":""}${P(Q.assignment_name)} (เต็ม ${Number(Q.max_score??100)})
      </option>`).join("");pe({title:_?"✏️ แก้ไขคะแนน":"📝 บันทึกผลการสอบ — มาสอบ",body:`<label class="block text-sm text-gray-600 mb-1.5">บันทึกลงคอลัมน์ <span class="text-red-500">*</span></label>
             <select id="req-modal-column" ${K?"":"disabled"}
               class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-300 mb-4">
               ${lt}
             </select>
             ${K?'<p class="text-xs text-blue-600 -mt-2 mb-4">เลือกคอลัมน์ที่จะรับคะแนนสอบปรับคะแนนครั้งนี้</p>':""}
             <label class="block text-sm text-gray-600 mb-1.5">คะแนนที่สอบได้ <span class="text-red-500">*</span> <span id="req-modal-max-label" class="text-gray-400">(เต็ม ${Number(Ge.max_score??100)})</span></label>
             <input id="req-modal-score" type="number" min="0" max="${Number(Ge.max_score??100)}" step="0.5"
               value="${_?D:""}"
               placeholder="0 – ${Number(Ge.max_score??100)}"
               class="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-300" />`,confirmLabel:_?"บันทึกการแก้ไข":"บันทึกคะแนน",confirmCls:"bg-blue-600 hover:bg-blue-700",onConfirm:async Q=>{const Ee=Q.querySelector("#req-modal-column"),gt=Number(Ee.value),Mt=Ee.options[Ee.selectedIndex],Vt=Number((Mt==null?void 0:Mt.dataset.max)??100),Qt=Q.querySelector("#req-modal-score").value,Je=parseFloat(Qt);if(isNaN(Je)||Je<0||Je>Vt){y(`คะแนนต้องอยู่ระหว่าง 0 – ${Vt}`,"warning");return}Q.remove();try{const Me=await Rn(f,{exam_attended:!0,exam_score:Je,studentId:j,assignmentId:gt});Qr({classId:A,columnId:gt,studentId:j,score:Je}),y(Me!=null&&Me.linkedColumnId?"บันทึกคะแนนปรับและอัปเดตคอลัมน์หลักแล้ว ✅":_?"แก้ไขคะแนนแล้ว ✅":"บันทึกผลสอบและคะแนนแล้ว ✅","success"),zt(h)}catch(Me){y("ไม่สำเร็จ: "+ye(Me),"error")}}});const we=document.getElementById("req-modal"),Le=we==null?void 0:we.querySelector("#req-modal-column"),ze=we==null?void 0:we.querySelector("#req-modal-score"),et=we==null?void 0:we.querySelector("#req-modal-max-label");Le==null||Le.addEventListener("change",()=>{const Q=Le.options[Le.selectedIndex],Ee=Number((Q==null?void 0:Q.dataset.max)??100);ze.max=String(Ee),ze.placeholder=`0 – ${Ee}`,et.textContent=`(เต็ม ${Ee})`,ze.value!==""&&Number(ze.value)>Ee&&(ze.value="")})},window._markAbsent=(f,b)=>{const j=l.filter(A=>{var D;return((D=A.students)==null?void 0:D.id)===b&&A.exam_attended===!1}).length;pe({title:"❌ ขาดสอบ / ผิดนัด",body:`<p class="text-sm text-gray-600 mb-2">ยืนยันว่านักเรียนไม่มาสอบตามนัด?</p>
             ${j>=1?`<div class="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 font-medium">
                    ⚠️ นักเรียนผิดนัดมาแล้ว <b>${j}</b> ครั้ง
                    ${j+1>=2?"<br/>หากยืนยัน จะครบ 2 ครั้ง — <b>นักเรียนจะไม่สามารถยื่นคำร้องได้อีก</b>":""}
                  </div>`:""}`,confirmLabel:"ยืนยัน — ขาดสอบ/ผิดนัด",confirmCls:"bg-red-500 hover:bg-red-600",onConfirm:async A=>{A.remove();try{await Rn(f,{exam_attended:!1,exam_score:null}),y("บันทึกว่าขาดสอบ/ผิดนัดแล้ว","success"),zt(h)}catch(D){y("ไม่สำเร็จ: "+ye(D),"error")}}})}}const Ss=Object.freeze(Object.defineProperty({__proto__:null,_openCourseColsModal:xs,renderGrades:Wn,renderGradesGrid:Oe,renderRequests:zt},Symbol.toStringTag,{value:"Module"}));export{xs as _,Oe as a,zt as b,Qr as p,Wn as r,Ss as t};
