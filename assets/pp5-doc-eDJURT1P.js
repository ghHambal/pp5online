import{b as Jt,cb as Ht,bU as Qt,cN as Zt,bX as te,d5 as ee,X as se,am as ae,z as ne,h as oe,bM as le,cO as ie,b4 as Ot,da as ce,dk as re,d7 as de,c$ as me,b8 as pe,d1 as ge}from"./api-C0Nj2Cmh.js";import{i as he,s as fe,d as ue,c as $t,f as mt,r as jt}from"./score-display-EKXBehKd.js";import{a as _t,g as ve}from"./ui-CUsAEER3.js";import{s as kt}from"./supabase-BV-W2lsh.js";import{o as Rt}from"./print-overlay-BVfxEd6n.js";import{applyReadingGradesFromConfig as be,_readingGrade as we}from"./teacher-views-utils-R7r9WiJ2.js";import{i as ye}from"./skill-groups-BY1NTbf4.js";import{v as xe,b as Mt,c as _e,f as Dt,V as $e}from"./vocational-moral-ByXVxJ99.js";const Se=t=>["AGM","AGMVOC"].includes(t),ke=t=>Se(t)?"ศาสนา":t==="ACDMVOC"?"สามัญปวช":t==="ACDM"?"สามัญ":null;function Ce(t,n){const s=ke(n);return s?[...new Map(t.filter(i=>i.category===s).map(i=>[String(i.dept_code).trim(),i])).values()]:[]}function je(t,n,s){return Ce(t,n).find(i=>i.dept_code===s||i.dept_name===s)??null}function ls(t,n,s=""){const i=new Set(n.map(m=>String(m.leader_id))),o=t.filter(m=>m.category==="ศาสนา"),e=o.filter(m=>i.has(String(m.id))||m.position==="religion_subgroup_head"||Array.isArray(m.positions)&&m.positions.includes("religion_subgroup_head")),r=s.trim()?o.filter(m=>`${m.full_name??""} ${m.teacher_code??""}`.toLowerCase().includes(s.trim().toLowerCase())).map(m=>m.full_name):[...e.map(m=>m.full_name),...n.map(m=>{var w;return(w=m.teachers)==null?void 0:w.full_name})];return[...new Set(r.map(m=>String(m??"").trim()).filter(Boolean))]}function a(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function zt(t){if(!t)return null;const[n,s,i]=String(t).split("-").map(Number);return!n||!s||!i?null:new Date(n,s-1,i)}function dt(t){return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function Lt(t){if(!t)return"";const[n,s,i]=String(t).split("-").map(Number);if(!n)return t;const o=(n+543)%100;return`${String(i).padStart(2,"0")}/${String(s).padStart(2,"0")}/${String(o).padStart(2,"0")}`}function Ae(t,n,s=null,i=!1){const o=i&&s&&s.length?s.length:Math.max(1,Math.round((n??1)*2)),e=o*20;let r=s&&s.length?[...s]:null,m=!1;if(r&&r.length<o){m=!0;const u={};for(const c of r)u[c]=(u[c]||0)+1;const g=["day1_date","day2_date","day3_date","day4_date","day5_date","day6_date"].map(c=>t[c]).filter(Boolean).map(c=>zt(c)).filter(Boolean).sort((c,f)=>c-f),l={};g.forEach(c=>{const f=c.getDay();l[f]=(l[f]||0)+1});const h=Object.entries(l).sort(([,c],[,f])=>f-c||Number(c)-Number(f));for(const[c]of h){if(r.length>=o)break;const f=Number(c);for(;(u[f]||0)<Math.min(l[f],2)&&r.length<o;)r.push(f),u[f]=(u[f]||0)+1}for(let c=1;c<=5&&r.length<o;c++)(u[c]||0)<2&&(r.push(c),u[c]=(u[c]||0)+1);r.sort((c,f)=>c-f)}else r&&r.length>o&&(r=r.slice(0,o));const w=["day1_date","day2_date","day3_date","day4_date","day5_date","day6_date"].map(u=>t[u]).filter(Boolean).map(u=>zt(u)).filter(Boolean).sort((u,g)=>u-g);if(!w.length)return[];if(m&&r){const g=[];let l=0,h=0;for(;l<w.length&&g.length<e;){const c=new Date(w[l]);c.setDate(c.getDate()-c.getDay()),c.setHours(0,0,0,0);const f=c.getTime();h=f;const v=[];for(;l<w.length&&w[l].getTime()>=f&&w[l].getTime()<f+6048e5;)v.push(w[l++]);const x={};for(const k of v){const j=k.getDay();x[j]=(x[j]||0)+1}for(const k of v){if(g.length>=e)break;g.push({n:g.length+1,date:new Date(k),ds:dt(k)})}const D=o-v.length;if(D>0){const k={};r.forEach(z=>{k[z]=(k[z]||0)+1});const j=[];for(const[z,L]of Object.entries(k).sort()){const B=Number(z),P=x[B]||0;for(let O=0;O<L-P&&j.length<D;O++)j.push(B)}for(const z of j){if(g.length>=e)break;const L=new Date(c);L.setDate(L.getDate()+z),g.push({n:g.length+1,date:L,ds:dt(L)})}}}if(g.length<e){const c=new Date(h);let f=1;for(;g.length<e;){for(const v of r){if(g.length>=e)break;const x=new Date(c);x.setDate(x.getDate()+f*7+v),g.push({n:g.length+1,date:x,ds:dt(x)})}f++}}return g}if(!r||!r.length){const g={},l=w.filter(k=>{const j=new Date(k);j.setDate(j.getDate()-j.getDay()),j.setHours(0,0,0,0);const z=j.getTime();return g[z]=(g[z]||0)+1,g[z]<=o}),h=[];for(const k of l){if(h.length>=e)break;h.push({n:h.length+1,date:new Date(k),ds:dt(k)})}if(h.length>=e)return h;const c=l[l.length-1],f=new Date(c);f.setDate(f.getDate()-f.getDay()),f.setHours(0,0,0,0);const v=f.getTime(),x=l.filter(k=>k.getTime()>=v&&k.getTime()<v+6048e5);let D=1;for(;h.length<e;){for(const k of x){if(h.length>=e)break;const j=new Date(k);j.setDate(j.getDate()+D*7),h.push({n:h.length+1,date:j,ds:dt(j)})}D++}return h}const p={},y=[];for(const u of w){if(y.length>=e)break;const g=new Date(u);g.setDate(g.getDate()-g.getDay()),g.setHours(0,0,0,0);const l=g.getTime();p[l]=(p[l]||0)+1,p[l]<=o&&y.push({n:y.length+1,date:new Date(u),ds:dt(u)})}if(y.length>=e)return y;const _=w[w.length-1],b=new Date(_);b.setDate(b.getDate()-b.getDay()),b.setHours(0,0,0,0);const S=b.getTime(),R=7*24*60*60*1e3,M={};for(const u of w)if(u.getTime()>=S&&u.getTime()<S+R){const g=u.getDay();M[g]=(M[g]||0)+1}const C={};for(const u of r)C[u]=(C[u]||0)+1;const A=[];for(const[u,g]of Object.entries(C)){const l=g-(M[Number(u)]||0);for(let h=0;h<l;h++)A.push(Number(u))}A.sort((u,g)=>u-g);for(const u of A){if(y.length>=e)break;const g=new Date(b);g.setDate(g.getDate()+u),y.push({n:y.length+1,date:g,ds:dt(g)})}let H=1;for(;y.length<e;){for(const u of r){if(y.length>=e)break;const g=new Date(b);g.setDate(g.getDate()+H*7+u),y.push({n:y.length+1,date:g,ds:dt(g)})}H++}return y}function Me(t){return t==="ACDMVOC"?"porwor":"samai"}function yt(t={},n,s=!1){return(s?[`${n}LogoUrl`,`${n}LogoBwUrl`]:[`${n}LogoBwUrl`,`${n}LogoUrl`]).map(o=>t==null?void 0:t[o]).find(Boolean)||""}function nt(t){return String(t??"").split(" ")[0]}function Et(t,n){const s={};for(const e of t){const r=e[n];r&&(s[r]=(s[r]??0)+1)}let i=null,o=0;for(const[e,r]of Object.entries(s))r>o&&(o=r,i=e);return i}function He(t){return Et(t,"religion_room")}function Oe(t){return Et(t,"main_room")}function St(t){return t>=80?4:t>=75?3.5:t>=70?3:t>=65?2.5:t>=60?2:t>=55?1.5:t>=50?1:0}function Pt(t){return t>=3.5?"ดีเยี่ยม":t>=2.5?"ดี":t>=1?"ผ่าน":"ไม่ผ่าน"}async function Re(t){var ht,xt;const n=await Jt();be(n);const s=parseInt(n.academicYear??n.academic_year??2568),i=parseInt(n.semester??1),{data:o,error:e}=await kt.from("classes").select(`
      id, course_id, class_name, academic_year, semester, skill_group, google_sheet_id,
      head_student_id, source_class_id,
      day1_date, day2_date, day3_date, day4_date, day5_date, day6_date,
      master_subjects ( id, subject_code, subject_name, dept, grade_level, subject_group, credit, teacher_id, learning_area ),
      students:students!fk_head_student ( full_name, student_code )
    `).eq("id",t).single();if(e||!o)throw new Error("โหลดข้อมูลห้องเรียนไม่สำเร็จ");const r=o.academic_year!=null&&Number.isFinite(+o.academic_year)?+o.academic_year:s,m=o.semester!=null&&Number.isFinite(+o.semester)?+o.semester:i,w={...n,academicYear:String(r),semester:String(m)},p=o.master_subjects??{},y=p.credit??1,_=Me(p.subject_group);let b=o.source_class_id??null,S=y;if(!b){const{data:d}=await kt.from("classes").select("source_class_id").eq("id",t).single();b=(d==null?void 0:d.source_class_id)??null}let R=[];if(b){const{data:d}=await kt.from("classes").select("id, academic_year, semester, master_subjects(credit)").eq("id",b).single(),I=(d==null?void 0:d.academic_year)!=null&&(d==null?void 0:d.semester)!=null;!d||I&&+d.academic_year===r&&+d.semester===m?((ht=d==null?void 0:d.master_subjects)!=null&&ht.credit&&(S=d.master_subjects.credit),R=await Ht(b).catch(()=>[])):b=null}const M=new Set(["คะแนนมาเรียน","คะแนนละหมาด"]),[C,A,H,u,g,l]=await Promise.all([Qt(t),Zt(b??t),te(b??t),ee(b??t),se(),ae(r,m).catch(()=>[])]),h=p.teacher_id?await ne(p.teacher_id).catch(()=>null):null,c=je(g,p.subject_group,p.dept),[f,v,x,D]=await Promise.all([p.id?oe(p.id).catch(()=>null):Promise.resolve(null),le().catch(()=>[]),Ht(o.id).catch(()=>[]),ie(r,m).catch(()=>[])]),k=new Set(D),j=((xt=v.find(d=>d.lang_key==="th"))==null?void 0:xt.settings)??{},z=Array.isArray(j.colsBasic)&&j.colsBasic.length?j.colsBasic:["มาตรฐานการเรียนรู้","ตัวชี้วัด"],L=Array.isArray(j.colsExtra)&&j.colsExtra.length?j.colsExtra:["ผลการเรียนรู้"],B=j.rowHeader||"ข้อ",P=p.subject_group==="ACDMVOC",O=Ae(o,y,x.length?x:null,P),V={};if(b){const d=P&&x.length?x.length:Math.max(1,Math.round(y*2)),I=P&&R.length?R.length:Math.max(1,Math.round(S*2)),G=O.length;for(let Y=1;Y<=G;Y++){const U=Math.floor((Y-1)/d),ct=(Y-1)%d,bt=U*I+ct+1;for(const rt of A)rt.session_number===bt&&(V[rt.student_id]||(V[rt.student_id]={}),V[rt.student_id][Y]=rt.status)}}else for(const d of A)V[d.student_id]||(V[d.student_id]={}),V[d.student_id][d.session_number]=d.status;const Q=(b?H.filter(d=>!M.has(d.assignment_name)):H).filter(d=>d.column_type!=="override"&&!he(d)),et=["AGM","AGMVOC"].includes(p.subject_group)?["คะแนนมาเรียน","คะแนนละหมาด"]:ye(o.skill_group)?(await Ot(r,m,"สามัญ").catch(()=>[])).slice(0,3).map(d=>d.name):[],X=fe(Q,et),F={};for(const d of u)F[d.student_id]||(F[d.student_id]={}),F[d.student_id][d.score_column_id]=d.score;for(const d of C)d.special_result&&(F[d.id]||(F[d.id]={}),F[d.id].__force=d.special_result);let $="";const W=await ce(t).catch(()=>($="โหลดค่าปัดเลขร่วมไม่สำเร็จ คะแนนที่แสดงใช้รูปแบบเริ่มต้น กรุณาติดตั้ง SQL หรือตรวจการเชื่อมต่อก่อนใช้เอกสารจริง",null));for(const d of Object.values(F)){const I={...d};for(const G of X)(G.column_type==="derived"||I[G.id]!=null&&G.bonus_formula)&&(d[G.id]=ue(H,G,Y=>I[Y]))}const N=["AGM","AGMVOC"].includes(p.subject_group),Z=nt(o.class_name),q=Oe(C),K=He(C);let ot,tt;N?(tt=l.find(d=>d.category==="ศาสนา"&&d.main_room===o.class_name)??(K?l.find(d=>d.category==="ศาสนา"&&d.main_room===K):null)??null,ot=q?l.find(d=>d.category!=="ศาสนา"&&d.main_room===q)??null:null):(ot=l.find(d=>d.category!=="ศาสนา"&&d.main_room===Z)??(q?l.find(d=>d.category!=="ศาสนา"&&d.main_room===q):null)??null,tt=K?l.find(d=>d.category==="ศาสนา"&&d.main_room===K)??null:null);const lt=(c==null?void 0:c.dept_name)??p.dept??"";let st=null;N&&w.religionDeptHeadSource==="subgroup"&&p.teacher_id&&(st=await re(p.teacher_id).catch(d=>(console.warn("[pp5-doc] load religion subgroup leader failed",d),null)));const at=N?(c==null?void 0:c.head_name)||p.learning_area&&p.learning_area.trim()||"":p.learning_area&&p.learning_area.trim()||(c==null?void 0:c.head_name)||"",it=N&&w.religionDeptHeadSource==="subgroup"&&(st==null?void 0:st.full_name)||at,T=p.subject_group==="ACDMVOC"&&xe(w,r,m);let J={},gt=0,ut="";if(T)J=await de(t),gt=$e;else if(p.subject_group==="ACDMVOC")try{const I=(await Ot(r,m,"สามัญ")).find(G=>(G.name??"").includes("ความสะอาด"));if(I){gt=I.max_score??0,ut=I.name;const G=await me([I.id]);J=Object.fromEntries(G.map(Y=>[Y.student_id,Y.score]))}}catch{}let vt={};const E=[];$&&E.push($),T&&C.some(d=>Mt(J[d.id])==null)&&E.push("นักศึกษาบางคนยังมีคะแนนคุณธรรมจากระบบกลางไม่ครบ เอกสารจะแสดงผลการเรียนเมื่อข้อมูลครบหรือมีผลการเรียนที่กำหนดไว้");try{const d=await pe(r,m);if(d.length){const I=await ge(d.map(U=>U.id),C.map(U=>U.id)),G=d.reduce((U,ct)=>U+(ct.max_score??0),0),Y={};for(const U of I)U.score!=null&&(Y[U.student_id]=(Y[U.student_id]??0)+(parseFloat(U.score)||0));if(G>0)for(const[U,ct]of Object.entries(Y))vt[U]=we(ct/G*100).label;I.length||E.push(`ไม่พบคะแนนอ่านคิดวิเคราะห์ของนักเรียนในห้องนี้ (ภาค ${m}/${r})`)}else E.push(`ไม่พบหัวข้อคะแนนอ่านคิดวิเคราะห์ (ภาค ${m}/${r})`)}catch(d){throw console.error("[pp5-doc] load reading evaluation failed",d),new Error(`โหลดผลประเมินการอ่านไม่สำเร็จ: ${(d==null?void 0:d.message)??"ไม่ทราบสาเหตุ"}`)}return{cls:o,ms:p,credit:y,prefix:_,cfg:w,students:C,attMap:V,scoreColumns:X,scoreMap:F,roundSettings:W,teacher:h,dept:c,deptNameTH:lt,deptHeadName:it,courseDoc:f,thColHeaders:z,thColsExtra:L,thRowHeader:B,sessions:O,hrSamai:ot,hrReligion:tt,academicYear:r,semester:m,holidaySet:k,weightedMoral:T,moralScores:J,moralMax:gt,moralColName:ut,readingEvalMap:vt,docWarnings:E}}function Vt(){return`
    @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Sarabun', sans-serif; font-size: 10pt; color: #000; background: #fff; }

    .page {
      width: 210mm;
      min-height: 297mm;
      padding: 12mm 12mm 12mm 18mm;
      page-break-after: always;
      position: relative;
    }
    .page-tight {
      width: 210mm;
      min-height: 297mm;
      padding: 8mm 8mm 8mm 8mm;
      page-break-after: always;
      position: relative;
    }
    .page:last-child, .page-tight:last-child, .score-wrap:last-child { page-break-after: avoid; }

    @media print {
      @page { size: A4 portrait; margin: 0; }
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .no-print { display: none !important; }
    }

    table { border-collapse: collapse; width: 100%; }
    td, th { border: 1px solid #000; padding: 2px 3px; vertical-align: middle; }
    th { font-weight: 600; text-align: center; }

    .text-center { text-align: center; }
    .text-right  { text-align: right; }
    .font-bold   { font-weight: 700; }

    /* ── Page 1 — absolute mm layout (ported from reference HTML) ── */
    .page-p1 {
      position: relative; width: 210mm; height: 297mm;
      padding: 0; page-break-after: always; overflow: hidden;
    }
    .page-p1 .doc-code {
      position: absolute; top: 24.5mm; right: 31.5mm;
      font-size: 12pt; font-weight: 400;
    }
    .page-p1 .logo-wrap {
      position: absolute; top: 17.6mm; left: 50%;
      transform: translateX(-50%);
      width: 18.5mm; height: 18.5mm;
      border-radius: 50%; overflow: hidden;
      background: #fff;
      display: flex; align-items: center; justify-content: center;
    }
    .page-p1 .logo-wrap img {
      width: 100%; height: 100%; margin: 0; object-fit: contain; display: block;
    }
    .page-p1 .p1-title {
      position: absolute; top: 40.1mm; left: 0; width: 100%; margin: 0;
      text-align: center; font-size: 15.7pt; font-weight: 700; line-height: 1.05;
    }
    .page-p1 .level-row {
      position: absolute; top: 48.9mm; left: 0; width: 100%;
      font-size: 10.1pt; font-weight: 600;
    }
    .page-p1 .level-row .lbl {
      position: absolute; top: 0; text-align: left; white-space: nowrap;
    }
    .page-p1 .checks {
      position: absolute; top: -.15mm;
      display: grid; gap: .9mm; font-size: 9.4pt; font-weight: 600;
    }
    .page-p1 .check-line { display: flex; align-items: center; gap: 2.3mm; white-space: nowrap; }
    .page-p1 .box {
      position: relative; display: inline-block;
      width: 4.5mm; height: 4.5mm;
      border: .52mm solid #111; border-radius: .6mm;
      vertical-align: middle; flex: 0 0 auto;
    }
    .page-p1 .box.checked { background: #111; }
    .page-p1 .box.checked::after {
      content: ""; position: absolute;
      left: 3px; top: .2mm; width: 1.5mm; height: 2.8mm;
      border: solid #fff; border-width: 0 .52mm .52mm 0; transform: rotate(45deg);
    }
    .page-p1 .school {
      position: absolute; top: 72mm; left: 0; width: 100%; margin: 0;
      text-align: center; font-size: 24pt; line-height: 1.15; font-weight: 700;
    }
    .page-p1 .school-sub {
      position: absolute; top: 84.2mm; left: 0; width: 100%; margin: 0;
      text-align: center; font-size: 20pt; line-height: 1.15; font-weight: 700;
    }
    .page-p1 .info {
      position: absolute; top: 94.6mm; left: 17.7mm; width: 174.7mm;
      font-size: 10.5pt; font-weight: 600;
    }
    .page-p1 .info-line {
      display: flex; align-items: flex-end; gap: 2.6mm;
      margin-bottom: 1.45mm; white-space: nowrap;
    }
    .page-p1 .info-row-one {
      display: grid; grid-template-columns: 32mm 1fr;
      align-items: end; margin-bottom: 1.45mm;
    }
    .page-p1 .uline {
      display: inline-block; min-height: 5.2mm;
      border-bottom: .35mm dotted #777;
      text-align: center; line-height: 5mm;
      padding: 0 1.5mm; font-weight: 600; white-space: nowrap;
    }
    .page-p1 .uline-xl { display: block; min-height: 5.2mm; border-bottom: .35mm dotted #777; text-align: left; padding-left: 4mm; line-height: 5mm; font-weight: 600; }
    .page-p1 .w-xs  { width: 17mm; } .page-p1 .w-sm  { width: 24mm; }
    .page-p1 .w-md  { width: 33mm; } .page-p1 .w-lg  { width: 48mm; }
    .page-p1 .w-yr  { width: 35mm; } .page-p1 .w-cd  { width: 25mm; }

    .page-p1 .summary-box {
      position: absolute; top: 139.9mm; left: 17.7mm; width: 174.7mm;
      border: .75mm solid #111;
    }
    .page-p1 .summary-box table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    .page-p1 .summary-box th, .page-p1 .summary-box td {
      border: 1.5px solid #111; padding: .8mm 1mm;
      text-align: center; vertical-align: middle; font-size: 10.5pt; font-weight: 600;
    }
    .page-p1 .summary-box tr:first-child th { border-top: 0; }
    .page-p1 .summary-box tr > *:first-child { border-left: 0; }
    .page-p1 .summary-box tr > *:last-child  { border-right: 0; }
    .page-p1 .summary-box tr:last-child td,
    .page-p1 .summary-box tr:last-child th   { border-bottom: 0; }
    .page-p1 .col-tot { width: 18.8mm; } .page-p1 .col-g   { width: 10.65mm; }
    .page-p1 .col-gs  { width: 14.5mm; } .page-p1 .col-note{ width: 39mm; }
    .page-p1 .col-elbl{ width: 46.5mm; }
    .page-p1 .grade-table th, .page-p1 .grade-table td { height: 6.25mm; }
    .page-p1 .grade-table tr:first-child th { height: 7.1mm; }
    .page-p1 .stitle  { font-size: 10.2pt; }
    .page-p1 .evspc   { height: 6.35mm; border-left: 0 !important; border-right: 0 !important; }
    .page-p1 .eval-table tr:first-child th { border-top: 1.5px solid #111; }
    .page-p1 .eval-table th, .page-p1 .eval-table td { height: 9.35mm; }

    .page-p1 .approval {
      position: absolute; top: 208.1mm; left: 17.7mm;
      width: 174.7mm; height: 72.7mm;
      border: .75mm solid #111; padding: 3.8mm 5.5mm 3.5mm;
      font-size: 10.4pt; font-weight: 600;
    }
    .page-p1 .apl-title { margin-bottom: 3mm; font-size: 10.6pt; font-weight: 700; }
    .page-p1 .sig-row {
      display: grid; grid-template-columns: 13mm 1fr 52mm;
      align-items: end; gap: 1.4mm; margin-bottom: .55mm;
    }
    .page-p1 .sig-line {
      display: block; border-bottom: .35mm dotted #777;
      text-align: center; line-height: 5mm; min-height: 5.2mm; font-weight: 700;
    }
    .page-p1 .consider { margin-top: 3.2mm; font-weight: 700; }
    .page-p1 .ctr-block { margin: 1.8mm auto 0; width: 66%; text-align: center; }
    .page-p1 .ctr-sig {
      display: grid; grid-template-columns: 12mm 1fr;
      align-items: end; gap: 5px; margin: 0 auto; width: 100%;
    }
    .page-p1 .p1-role { margin-top: .6mm; }
    .page-p1 .decision {
      display: flex; justify-content: center; gap: 12mm;
      align-items: center; margin-top: 2mm; font-size: 11.5pt;
    }
    .page-p1 .decision .box { width: 5.8mm; height: 5.8mm; border-color: #888; border-width: .65mm; }
    .page-p1 .decision .box.checked { background: #888; }
    .page-p1 .director { margin-top: 2mm; }

    /* ── Page 2 ── */
    .p2-wrap { width: 210mm; min-height: 297mm; padding: 10mm 14mm 10mm 14mm; page-break-after: always; display: flex; flex-direction: column; }
    .p2-logo-wrap { width: 18mm; height: 18mm; border-radius: 50%; overflow: hidden; background: #fff; margin: 0 auto 2mm; display: flex; align-items: center; justify-content: center; }
    .p2-logo-wrap img { width: 100%; height: 100%; margin: 0; object-fit: contain; display: block; }
    .p2-title { text-align: center; font-size: 13pt; font-weight: 700; margin-bottom: 2mm; }
    .p2-hdr { font-size: 9.5pt; margin-bottom: 2mm; display: grid; grid-template-columns: 1fr 1fr; gap: 0 5mm; }
    .p2-hdr-col { display: flex; flex-direction: column; gap: 1.2mm; }
    .p2-hdr-row { display: flex; align-items: baseline; gap: 1mm; }
    .p2-label { flex-shrink: 0; white-space: nowrap; }
    .p2-uline { display: inline-block; border-bottom: .3mm dashed #555; min-width: 8mm; text-align: center; padding: 0 1mm; font-weight: 600; flex-shrink: 0; }
    .p2-uline-fill { flex: 1; min-width: 15mm; }
    .std-table { width: 100%; border-collapse: collapse; flex: 1; height: 0; }
    .std-table th { font-size: 10pt; padding: 1.5mm 2mm; border: .4mm solid #000; text-align: center; font-weight: 700; }
    .std-table td { border: .4mm solid #000; padding: 0 2mm; vertical-align: top; font-size: 9.5pt; }
    .std-table:not([style*="table-layout"]) td:first-child { width: 50mm; }
    .std-table td.std-row { height: 7mm; }
    .std-fill-row { height: 100%; }
    .std-fill-row td {
      border: .4mm solid #000;
      background-image: repeating-linear-gradient(
        to bottom,
        transparent 0,
        transparent calc(7mm - .4mm),
        #000 calc(7mm - .4mm),
        #000 7mm
      );
      background-size: 100% 7mm;
      background-origin: border-box;
    }
    .p2-footer { display: flex; gap: 6mm; margin-top: 3mm; font-size: 9pt; }
    .p2-obj { flex: 0 0 auto; width: 60mm; }
    .p2-obj p { margin-bottom: 1mm; }
    .p2-obj u { min-width: 18mm; display: inline-block; text-align: center; text-decoration: none; border-bottom: .3mm dashed #555; }
    .p2-char { flex: 1; }
    .p2-char-title { font-weight: 700; margin-bottom: 1mm; }
    .p2-char-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 2mm; font-size: 8.5pt; }
    .p2-sig { text-align: right; margin-top: 3mm; font-size: 9.5pt; }

    /* ── Page 3 attendance ── */
    .att-top   { display: flex; align-items: flex-start; gap: 3mm; margin-bottom: 2mm; }
    .att-logo  { width: 18mm; height: 18mm; flex-shrink: 0; border-radius: 50%; overflow: hidden; background: #fff; display: flex; align-items: center; justify-content: center; }
    .att-logo img { width: 100%; height: 100%; margin: 0; object-fit: contain; }
    .att-info  { flex: 1; font-size: 9pt; }
    .att-title { font-weight: 700; font-size: 10pt; text-align: center; margin-bottom: 1.5mm; }
    .att-hdr-row { display: flex; align-items: baseline; gap: 1.5mm; margin-bottom: 1mm; }
    .att-hdr-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0 5mm; margin-bottom: 1mm; }
    .att-hdr-col { display: flex; align-items: baseline; gap: 1mm; }
    .att-label { flex-shrink: 0; white-space: nowrap; }
    .att-uline { display: inline-block; border-bottom: .3mm dashed #555; min-width: 8mm; text-align: center; padding: 0 1mm; font-weight: 600; flex-shrink: 0; }
    .att-uline-fill { flex: 1; min-width: 15mm; }
    .att-table  { table-layout: fixed; font-size: 6.5pt; width: 100%; border-collapse: collapse; }
    .att-table th { padding: 1px 2px; font-size: 6.5pt; border: .4mm solid #000; }
    .att-table td { padding: 0; font-size: 6.5pt; text-align: center; border: .3mm solid #000; height: var(--att-row-h, 5.5mm); }
    .att-name  { text-align: left !important; font-size: 7pt; padding-left: 1mm !important; white-space: nowrap; overflow: hidden; }
    .att-code  { font-size: 6.5pt; }
    .att-desc  { font-size: 6pt; font-weight: normal; line-height: 1.3; }
    .att-absent { color: #c00; font-weight: 700; }
    .att-leave  { color: #00c; font-weight: 700; }
    .att-sick   { color: #c60; font-weight: 700; }

    /* ── Page 4 scores ── */
    .score-wrap { width: 210mm; min-height: 297mm; padding: 16mm 10mm 12mm; page-break-after: always; }
    .score-top-info { display: grid; grid-template-columns: 1.25fr .95fr .75fr .75fr .9fr; gap: 5mm; align-items: end; font-size: 10px; font-weight: 700; line-height: 1; margin-bottom: 2mm; }
    .sc-field { display: flex; align-items: end; white-space: nowrap; gap: 2mm; }
    .sc-field .sc-lbl { flex: 0 0 auto; }
    .sc-field .sc-val { flex: 1 1 auto; min-width: 18mm; text-align: center; border-bottom: 1px dotted #000; padding: 0 1mm 1px; font-weight: 700; }
    .grade-sheet { width: 100%; border-collapse: collapse; table-layout: fixed; border: 2px solid #000; font-size: 10px; line-height: 1.05; }
    .grade-sheet th, .grade-sheet td { border: 1px solid #000; padding: 1px 2px; text-align: center; vertical-align: middle; height: var(--row-h, 5.8mm); overflow: hidden; }
    .grade-sheet th { font-weight: 700; }
    .grade-sheet .gs-name { text-align: left; padding-left: 2mm; }
    .grade-sheet .grade-attr { white-space: nowrap; }
    .grade-sheet .grade-reading { white-space: nowrap; min-width: 13mm; }
    .grade-sheet .v { height: 25mm !important; padding: 0; overflow: visible; }
    .grade-sheet .v > span { writing-mode: vertical-rl; transform: rotate(180deg); display: inline-block; white-space: nowrap; line-height: 1; font-size: 9px; overflow: visible; }
    .grade-sheet .gs-small { font-size: 9px; }
    .grade-sheet .score-full { font-size: 10px; height: 4.5mm !important; }
    .grade-sheet .blank-head { background: #fff; }
    /* signature */
    .score-sig { width: 100%; margin-top: 3.5mm; padding-left: 42mm; padding-right: 4mm; font-size: 11px; font-weight: 700; line-height: 1; }
    .score-sig-row { display: grid; grid-template-columns: 16mm 1fr 44mm; column-gap: 2mm; align-items: end; height: 6.7mm; margin-bottom: .5mm; }
    .score-sig-lbl { text-align: left; padding-bottom: .7mm; }
    .score-sig-line { border-bottom: 1px dotted #000; min-height: 4mm; text-align: center; padding-bottom: .6mm; font-weight: 600; }
    .score-sig-role { text-align: left; padding-bottom: .7mm; white-space: nowrap; }

    /* ── Page 5 ── */
    .date-table { width:100%; border-collapse:collapse; border:1.5px solid #000; table-layout:fixed; }
    .date-table th, .date-table td { font-size: 8.5pt; padding: 0 3px; text-align: center; border: 1px solid #000; height: 5mm; }
    .date-table th { font-weight:700; }
    .date-table .wk { width:12mm; }
    .date-table .ep { width:11mm; }
    .date-table .dt { width:20mm; }

    /* ── ACDMVOC (สามัญปวช.) — เทมเพลตแยก ดัดแปลงจากไฟล์อ้างอิงจริงของวิทยาลัย (files.html) ── */
    .voc-page { width: 210mm; height: 297mm; margin: 0; background: #fff; position: relative; overflow: hidden; page-break-after: always; }
    .voc-page:last-child { page-break-after: auto; }
    .voc-page-inner { width: 100%; height: 100%; font-family: 'Sarabun', sans-serif; }
    .voc-page-inner table { border-collapse: collapse; width: 100%; table-layout: fixed; }
    .voc-page-inner th, .voc-page-inner td { border: .35mm solid #111; padding: 0; vertical-align: middle; }
    .voc-center { text-align: center; } .voc-left { text-align: left; } .voc-right { text-align: right; }
    .voc-bold { font-weight: 700; } .voc-small { font-size: 13px; } .voc-tiny { font-size: 10.5px; }
    .voc-line-fill { display: inline-block; min-width: 34mm; line-height: 1.6; padding-bottom: .5mm; border-bottom: .3mm dotted #333; vertical-align: baseline; }
    .voc-line-fill.voc-short { min-width: 16mm; } .voc-line-fill.voc-medium { min-width: 26mm; }
    .voc-line-fill.voc-long { min-width: 75mm; } .voc-line-fill.voc-xlong { min-width: 120mm; }
    .voc-vtext { writing-mode: vertical-rl; transform: rotate(180deg); white-space: nowrap; text-align: center; display: inline-block; }
    .voc-sig-line { display: inline-block; border-bottom: .3mm dotted #222; min-width: 55mm; height: 1em; }
    .voc-check-box { display: inline-block; width: 5mm; height: 5mm; border: .5mm solid #777; border-radius: .5mm; vertical-align: -1mm; margin: 0 1.5mm 0 4mm; }

    /* Page 1 */
    .voc-p1 { padding: 14mm 18mm 10mm; font-size: 16px; }
    .voc-p1 .voc-logo-frame { display: flex; align-items: center; justify-content: center; width: 22mm; height: 22mm; border: .25mm solid #111; border-radius: 50%; margin: 0 auto 1.5mm; overflow: hidden; }
    .voc-p1 .voc-logo { display: block; width: 100%; height: 100%; margin: 0; object-fit: contain; }
    .voc-p1 .voc-title1 { font-size: 21px; font-weight: 700; text-align: center; margin: 0 0 3mm; }
    .voc-p1 .voc-title2 { font-size: 20px; font-weight: 700; text-align: center; margin: 0 0 3mm; }
    .voc-p1 .voc-title3 { font-size: 19px; font-weight: 700; text-align: center; margin: 0 0 5mm; }
    .voc-p1 .voc-info { margin-top: .5mm; font-size: 16px; }
    .voc-p1 .voc-info-row { display: flex; align-items: flex-end; gap: 3mm; margin: 2.1mm 0; white-space: nowrap; }
    .voc-p1 .voc-info-row .voc-item { display: inline-flex; align-items: flex-end; gap: 1.2mm; }
    .voc-p1 .voc-grade-table { margin-top: 2.5mm; font-size: 14.5px; }
    .voc-p1 .voc-grade-table th { height: 10mm; font-weight: 400; }
    .voc-p1 .voc-grade-table td { height: 7.5mm; text-align: center; }
    .voc-p1 .voc-grade-table td.voc-remark { text-align: left; padding-left: 2mm; }
    .voc-p1 .voc-consider { margin: 2mm 0 5mm; font-weight: 700; font-size: 15px; }
    .voc-p1 .voc-sign-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm 18mm; margin: 0 5mm; font-size: 14px; }
    .voc-p1 .voc-sign-block { text-align: center; min-height: 17mm; white-space: nowrap; font-size: 13px; }
    .voc-p1 .voc-sign-block .voc-sig-line { min-width: 38mm !important; }
    .voc-p1 .voc-sign-wide .voc-sig-line { min-width: 45mm !important; }
    .voc-p1 .voc-sign-wide { grid-column: 1 / -1; margin: 0 auto; width: 78%; }
    .voc-p1 .voc-approve { margin-top: 5mm; text-align: center; font-size: 14.5px; }
    .voc-p1 .voc-director { margin-top: 6mm; text-align: center; font-size: 14px; }

    /* Page 2 — บันทึกการไม่มาเรียน */
    .voc-p2 { padding: 15mm 6mm 10mm; }
    .voc-p2-title { font-size: 16px; font-weight: 700; text-align: center; margin-bottom: 1mm; }
    .voc-attendance { font-size: 9.5px; }
    .voc-attendance th { font-weight: 400; }
    .voc-attendance .voc-h-main { height: 18mm; }
    .voc-attendance .voc-h-sub { height: 7mm; }
    .voc-attendance .voc-h-num { height: 6mm; }
    .voc-attendance tbody td { height: var(--att-row-h, 4.55mm); }
    .voc-attendance .voc-student-no { text-align: center; }
    .voc-attendance .voc-student-id { text-align: center; }
    .voc-attendance .voc-student-name { padding-left: 1mm; }
    .voc-attendance .voc-att { text-align: center; }
    .voc-attendance .voc-score { text-align: center; }
    .voc-attendance .voc-sched-week { text-align: center; }
    .voc-attendance .voc-sched-period { text-align: center; }
    .voc-attendance .voc-sched-date { text-align: center; }
    .voc-attendance .voc-instruction { padding: .6mm 1mm; line-height: 1.1; text-align: left; }
    .voc-attendance .voc-blue { color: #005bbb; font-weight: 700; }
    .voc-attendance .voc-red { color: #d00; font-weight: 700; }
    .voc-att-flex { display: flex; align-items: flex-start; }
    .voc-att-flex table.voc-attendance { width: auto; }
    .voc-attendance .voc-orange { color: #e67e00; font-weight: 700; }

    /* Page 3 — แบบประเมินผลการเรียน */
    .voc-p3 { padding: 14mm 6mm 10mm; }
    .voc-p3-title { font-size: 20px; font-weight: 700; text-align: center; margin-bottom: 3mm; }
    .voc-eval { font-size: 10.5px; }
    .voc-eval th { font-weight: 400; line-height: 1.25; text-align: center; }
    .voc-eval .voc-h-top { height: 10mm; }
    .voc-eval .voc-h-vertical { height: 14mm; }
    .voc-eval .voc-h-score { height: 5mm; }
    .voc-eval .voc-vtext { line-height: 1.35; }
    .voc-eval tbody td { height: 4.8mm; }
    .voc-eval .voc-c-no { width: 5mm; text-align: center; }
    .voc-eval .voc-c-id { width: 19.5mm; text-align: center; }
    .voc-eval .voc-c-name { width: 43.5mm; padding-left: 1mm; }
    .voc-eval .voc-c-obj { width: 7mm; text-align: center; word-break: break-word; }
    .voc-eval .voc-c-sum80 { width: 9.5mm; text-align: center; }
    .voc-eval .voc-c-moral { width: 9.5mm; text-align: center; }
    .voc-eval .voc-c-total { width: 9.5mm; text-align: center; }
    .voc-eval .voc-c-grade { width: 12.5mm; text-align: center; }
    .voc-eval .voc-c-note { width: 12.5mm; text-align: center; }
    .voc-p3 .voc-footer-sigs { display: grid; grid-template-columns: 1fr 1fr; gap: 18mm; margin: 7mm 18mm 0; font-size: 13px; }
    .voc-p3 .voc-footer-sigs > div { text-align: center; white-space: nowrap; }
    .voc-p3 .voc-footer-sigs .voc-sig-line { min-width: 38mm !important; }

    /* Page 4 — จุดประสงค์/กำหนดการสอน */
    .voc-p4 { padding: 20mm 16mm 10mm; font-size: 16px; }
    .voc-p4 .voc-course-title { text-align: center; font-size: 17px; margin-bottom: 2mm; }
    .voc-p4 .voc-course-code { text-align: center; font-size: 16px; margin-bottom: 2mm; }
    .voc-p4 .voc-objective-table { font-size: 14px; }
    .voc-p4 .voc-objective-table th { height: 8mm; font-weight: 400; }
    .voc-p4 .voc-objective-table td { height: 7mm; }
    .voc-p4 .voc-schedule-title { text-align: center; font-size: 18px; margin: 5.5mm 0 2mm; }
    .voc-p4 .voc-schedule-table { font-size: 14px; }
    .voc-p4 .voc-schedule-table th { height: 7mm; font-weight: 400; }
    .voc-p4 .voc-schedule-table td { height: 5.45mm; }
    .voc-p4 .voc-sign-bottom { text-align: center; margin-top: 2mm; font-size: 14px; white-space: nowrap; }
  `}function Wt(t){var gt,ut,vt;const{cls:n,ms:s,credit:i,prefix:o,cfg:e,students:r,scoreColumns:m,scoreMap:w,teacher:p,dept:y,deptNameTH:_,deptHeadName:b,hrSamai:S,hrReligion:R,academicYear:M,semester:C,sessions:A,readingEvalMap:H,roundSettings:u}=t,g=a(e[`${o}SchoolName`]??e.samaiSchoolName??""),l=a(e[`${o}SchoolAddress`]??e.samaiSchoolAddress??""),h=yt(e,o),c=a(e[`${o}DirectorName`]??"");e[`${o}DirectorSignUrl`];const f=a(e[`${o}DirectorTitle`]||"ผู้อำนวยการ"),v=["AGM","AGMVOC"].includes(s.subject_group),x=a(v?e.agmAcademicHeadName??e[`${o}AcademicHeadName`]??"":e[`${o}AcademicHeadName`]??"");v?e.agmAcademicHeadSignUrl??e[`${o}AcademicHeadSignUrl`]:e[`${o}AcademicHeadSignUrl`];const D=a((v?e.agmAcademicHeadTitle:e[`${o}AcademicHeadTitle`])||"หัวหน้าฝ่ายบริหารวิชาการ"),k=a(v?e.agmRegistrarName??e[`${o}RegistrarName`]??"":e[`${o}RegistrarName`]??"");v?e.agmRegistrarSignUrl??e[`${o}RegistrarSignUrl`]:e[`${o}RegistrarSignUrl`];const j=a((v?e.agmRegistrarTitle:e[`${o}RegistrarTitle`])||"หัวหน้างานวัดผลและประเมินผล"),z=a(b);y==null||y.head_sign_url;const L=n.class_name??"",B=!v&&(["4","5","6"].some(E=>(s.grade_level??"").includes(E))||["ACDMVOC"].includes(s.subject_group)),P=v?L.startsWith("PR")?"PR":L.startsWith("อก")?"อก":L.startsWith("อป")?"อป":"":"",O=A!=null&&A.length?Math.round(A.length/20):i*2,V=(A==null?void 0:A.length)??i*2*20,Q=!!window._pp5HideScores;u==null||u.forcedGradeColor;const et=m.reduce((E,ht)=>E+(ht.max_score??0),0),X={4:0,"3.5":0,3:0,"2.5":0,2:0,"1.5":0,1:0,0:0},F={ร:0,มส:0},$={ดีเยี่ยม:0,ดี:0,ผ่าน:0,ไม่ผ่าน:0},W={ดีเยี่ยม:0,ดี:0,ผ่าน:0,ไม่ผ่าน:0};if(!Q)for(const E of r){const ht=w[E.id]??{},xt=m.reduce((ft,wt)=>ft+(ht[wt.id]??0),0),d=$t(u,xt),I=(gt=w[E.id])==null?void 0:gt.__force,G=I!=null&&String(I).trim()!=="",Y=G?Number(I):NaN;if(G&&!Number.isFinite(Y)){const ft=String(I).trim().replace(/\s+/g,"").replace(/\./g,"");ft==="ร"&&F.ร++,ft==="มส"&&F.มส++;const wt=H==null?void 0:H[E.id];wt&&wt in $&&$[wt]++,W.ไม่ผ่าน++;continue}let U=G?Y:0;if(!G&&et>0){const ft=d/et*100;U=St(ft)}const ct=String(U);ct in X&&X[ct]++;const bt=H==null?void 0:H[E.id];bt&&bt in $&&$[bt]++;const rt=Pt(U);rt in W&&W[rt]++}const N=E=>`<span class="box${E?" checked":""}"></span>`,Z=v?"ระดับชั้นอิสลามศึกษา":"ระดับชั้นมัธยมศึกษา",q=v?"76mm":"83mm",K=v?"115mm":"117.4mm",ot=v?`
    <div class="check-line">${N(P==="PR")}<span>ตอนต้น (PR)</span></div>
    <div class="check-line">${N(P==="อก")}<span>ตอนกลาง (อก.)</span></div>
    <div class="check-line">${N(P==="อป")}<span>ตอนปลาย (อป.)</span></div>
  `:`
    <div class="check-line">${N(!B)}<span>ตอนต้น (ม.1-ม.3)</span></div>
    <div class="check-line">${N(B)}<span>ตอนปลาย (ม.4-ม.6)</span></div>
  `,tt=_.length>15?`<span class="uline w-md" style="white-space:normal;line-height:4.5mm;min-height:9mm;vertical-align:bottom;">${a(_)}</span>`:`<span class="uline w-md">${a(_)}</span>`,lt=s.subject_group==="ACDMVOC"?"สาขาวิชา":"กลุ่มสาระการเรียนรู้",st=s.subject_group==="ACDMVOC"?"หัวหน้าสาขาวิชา":"หัวหน้ากลุ่มสาระฯ",at=v?`
    <div class="info-line">
      <span>${lt}</span>${tt}
      <span>รหัสวิชา</span><span class="uline w-cd">${a(s.subject_code??"")}</span>
    </div>`:`
    <div class="info-line">
      <span>${lt}</span>${tt}
      <span>รายวิชา</span><span class="uline w-lg">${a(s.subject_name??"")}</span>
      <span>รหัสวิชา</span><span class="uline w-cd">${a(s.subject_code??"")}</span>
    </div>`,it=[...[4,"3.5",3,"2.5",2,"1.5",1,0].map(E=>X[String(E)]||"-"),F.ร||"-",F.มส||"-"].map(E=>`<td>${E}</td>`).join(""),T=["ดีเยี่ยม","ดี","ผ่าน","ไม่ผ่าน"].map(E=>`<td>${$[E]||"-"}</td>`).join(""),J=["ดีเยี่ยม","ดี","ผ่าน","ไม่ผ่าน"].map(E=>`<td>${W[E]||"-"}</td>`).join("");return`
  <div class="page-p1">
    <div class="doc-code">ปพ5</div>
    ${h?`<div class="logo-wrap"><img src="${a(h)}" alt="ตราโรงเรียน" /></div>`:""}

    <h1 class="p1-title">แบบบันทึกผลการพัฒนาคุณภาพผู้เรียน</h1>

    <section class="level-row">
      <div class="lbl" style="left:${q};">${Z}</div>
      <div class="checks" style="left:${K};">${ot}</div>
    </section>

    <div class="school">${g}</div>
    <div class="school-sub">${l}</div>

    <section class="info">
      <div class="info-line">
        <span>${Z}</span><span class="uline w-sm">${a(nt(n.class_name))}</span>
        <span>ภาคเรียนที่</span><span class="uline w-md">${C}</span>
        <span>ปีการศึกษา</span><span class="uline w-yr">${M}</span>
      </div>
      ${at}
      <div class="info-line">
        <span>จำนวน</span><span class="uline w-xs">${i}</span>
        <span>หน่วยกิต</span>
        <span>เวลาเรียน</span><span class="uline w-xs">${O}</span>
        <span>ชั่วโมง/สัปดาห์</span>
        <span>รวมเวลาเรียน</span><span class="uline w-xs">${V}</span>
        <span>ชั่วโมง/ภาค</span>
      </div>
      <div class="info-row-one"><span>ครูผู้สอน</span><span class="uline-xl">${a((p==null?void 0:p.full_name)??"")}</span></div>
      <div class="info-row-one"><span>ครูที่ปรึกษาสามัญ</span><span class="uline-xl">${a(((ut=S==null?void 0:S.teachers)==null?void 0:ut.full_name)??"")}</span></div>
      <div class="info-row-one"><span>ครูที่ปรึกษาศาสนา</span><span class="uline-xl">${a(((vt=R==null?void 0:R.teachers)==null?void 0:vt.full_name)??"")}</span></div>
    </section>

    <section class="summary-box">
      <table class="grade-table">
        <colgroup>
          <col class="col-tot"/>
          <col span="8" class="col-g"/>
          <col span="2" class="col-gs"/>
          <col class="col-note"/>
        </colgroup>
        <tr>
          <th rowspan="3">จำนวน<br>นักเรียน<br>ทั้งหมด</th>
          <th colspan="10">สรุปผลการเรียน</th>
          <th>หมายเหตุ</th>
        </tr>
        <tr>
          <th colspan="10" class="stitle">จำนวนนักเรียนที่ได้รับผลการเรียน</th>
          <td rowspan="2"></td>
        </tr>
        <tr>
          <th>4</th><th>3.5</th><th>3</th><th>2.5</th>
          <th>2</th><th>1.5</th><th>1</th><th>0</th>
          <th>ร</th><th>มส</th>
        </tr>
        <tr>
          <td>${r.length}</td>${it}<td></td><td></td><td></td>
        </tr>
        <tr><td colspan="12" class="evspc"></td></tr>
      </table>
      <table class="eval-table">
        <colgroup>
          <col class="col-elbl"/><col/><col/><col/><col/><col class="col-note"/>
        </colgroup>
        <tr>
          <th>สรุปผลการประเมิน</th>
          <th>ดีเยี่ยม</th><th>ดี</th><th>ผ่าน</th><th>ไม่ผ่าน</th><th>หมายเหตุ</th>
        </tr>
        <tr>
          <td>การประเมินการอ่าน คิด<br>วิเคราะห์และเขียนสื่อความ</td>
          ${T}<td></td>
        </tr>
        <tr>
          <td>การประเมินคุณลักษณะ<br>อันพึงประสงค์</td>
          ${J}<td></td>
        </tr>
      </table>
    </section>

    <section class="approval">
      <div class="apl-title">การอนุมัติผลการพัฒนาคุณภาพผู้เรียน</div>

      <div class="sig-row">
        <span>ลงชื่อ</span>
        <span class="sig-line">${a((p==null?void 0:p.full_name)??"")}</span>
        <span>ครูผู้สอน</span>
      </div>
      <div class="sig-row">
        <span>ลงชื่อ</span>
        <span class="sig-line">${z}</span>
        <span>${st}</span>
      </div>
      <div class="sig-row">
        <span>ลงชื่อ</span>
        <span class="sig-line">${k}</span>
        <span>${j}</span>
      </div>

      <div class="consider">เสนอเพื่อพิจารณา</div>

      <div class="ctr-block">
        <div class="ctr-sig">
          <span>ลงชื่อ</span>
          <span class="sig-line">${x}</span>
        </div>
        <div class="p1-role">${D}</div>
      </div>

      <div class="decision">
        <span>${N(!0)}&nbsp; อนุมัติ</span>
        <span>${N(!1)}&nbsp; ไม่อนุมัติ</span>
      </div>

      <div class="ctr-block director">
        <div class="ctr-sig">
          <span>ลงชื่อ</span>
          <span class="sig-line">${c}</span>
        </div>
        <div class="p1-role">${f}</div>
      </div>
    </section>
  </div>`}function Gt(t){const{cls:n,ms:s,credit:i,cfg:o,courseDoc:e,thColHeaders:r,thColsExtra:m,thRowHeader:w,teacher:p,deptNameTH:y,deptHeadName:_,academicYear:b,semester:S,prefix:R,sessions:M}=t,C=(M==null?void 0:M.length)??i*2*20,A=s.subject_group==="ACDMVOC"?"สาขาวิชา":"กลุ่มสาระการเรียนรู้",H=s.subject_group==="ACDMVOC"?"หัวหน้าสาขาวิชา":"หัวหน้ากลุ่มสาระฯ",u=yt(o,R),g=Array.isArray(e==null?void 0:e.table_rows)?e.table_rows:[],l=(e==null?void 0:e.text_direction)==="rtl"?"rtl":(e==null?void 0:e.text_direction)==="ltr"?"ltr":"auto",c=(Array.isArray(e==null?void 0:e.table_columns)?e.table_columns.length:2)===1,f=c?[m[0]??"ผลการเรียนรู้"]:r??["มาตรฐานการเรียนรู้","ตัวชี้วัด"],v=g,x=(O,V="")=>[Array.isArray(O)&&O.length?O.join(", "):"",(V??"").trim()].filter(Boolean).join(", "),D=x(e==null?void 0:e.between_objective_items,e==null?void 0:e.between_objective_extra),k=x(e==null?void 0:e.midterm_objective_items,e==null?void 0:e.midterm_objective_extra),j=x(e==null?void 0:e.final_objective_items,e==null?void 0:e.final_objective_extra),z=["AGM","AGMVOC"].includes(s.subject_group),L=["1 รักชาติ ศาสน์ กษัตริย์","2 ซื่อสัตย์สุจริต","3 มีวินัย","4 ใฝ่เรียนรู้","5 อยู่อย่างพอเพียง"],B=["6 มุ่งมั่นในการทำงาน","7 รักความเป็นไทย","8 มีจิตสาธารณะ","9 ปฏิบัติศาสนกิจอย่างสม่ำเสมอ"],P=z?"ระดับชั้นอิสลามศึกษา":"ระดับชั้น";return`
  <div class="p2-wrap">
    <!-- Logo + Title -->
    ${u?`<div class="p2-logo-wrap"><img src="${a(u)}" alt="โลโก้"/></div>`:'<div style="height:5mm;"></div>'}
    <div class="p2-title">มาตรฐานการเรียนรู้และตัวชี้วัด/รายภาค</div>

    <!-- Header -->
    <div class="p2-hdr">
      <!-- คอลัมน์ซ้าย -->
      <div class="p2-hdr-col">
        <div class="p2-hdr-row">
          <span class="p2-label">รายวิชา</span>
          <span class="p2-uline p2-uline-fill">${a(s.subject_name??"")}</span>
        </div>
        <div class="p2-hdr-row">
          <span class="p2-label">${P}</span>
          <span class="p2-uline p2-uline-fill">${a(nt(n.class_name??""))}</span>
        </div>
        <div class="p2-hdr-row">
          <span class="p2-label">ครูผู้สอน</span>
          <span class="p2-uline p2-uline-fill">${a((p==null?void 0:p.full_name)??"")}</span>
        </div>
      </div>
      <!-- คอลัมน์ขวา -->
      <div class="p2-hdr-col">
        <div class="p2-hdr-row">
          <span class="p2-label">รหัสวิชา</span>
          <span class="p2-uline">${a(s.subject_code??"")}</span>
          <span class="p2-label">${A}</span>
          <span class="p2-uline p2-uline-fill">${a(y)}</span>
        </div>
        <div class="p2-hdr-row">
          <span class="p2-label">ภาคเรียนที่</span>
          <span class="p2-uline">${a(String(S))}</span>
          <span class="p2-label">ปีการศึกษา</span>
          <span class="p2-uline">${a(String(b))}</span>
          <span class="p2-label">เวลา</span>
          <span class="p2-uline p2-uline-fill">${a(String(C))}</span>
          <span class="p2-label">ชั่วโมง</span>
        </div>
        <div class="p2-hdr-row">
          <span class="p2-label">จำนวน</span>
          <span class="p2-uline">${a(String(i))}</span>
          <span class="p2-label">หน่วยกิต</span>
        </div>
      </div>
    </div>

    <!-- Standards Table -->
    ${c?`
    <table class="std-table" style="table-layout:fixed;">
      <thead>
        <tr>
          <th style="width:100%;" dir="ltr">${a(f[0])}</th>
        </tr>
      </thead>
      <tbody>
        ${v.map((O,V)=>{const Q=a(Array.isArray(O)?O[0]??"":""),et=V+1;return`<tr><td class="std-row" dir="${l}" style="padding:1.5mm 2.5mm;">
            <span style="display:inline-flex;gap:5px;align-items:flex-start;width:100%;">
              <b style="flex-shrink:0;min-width:16px;text-align:center;">${et}.</b>
              <span style="flex:1;">${Q}</span>
            </span>
          </td></tr>`}).join("")}
        <tr class="std-fill-row"><td></td></tr>
      </tbody>
    </table>`:`
    <table class="std-table" dir="${l}">
      <thead>
        <tr>
          <th style="width:50mm;">${a(f[0]??"มาตรฐานการเรียนรู้")}</th>
          <th>${a(f[1]??"ตัวชี้วัด")}</th>
        </tr>
      </thead>
      <tbody>
        ${v.map(O=>`<tr>
          <td class="std-row">${a(Array.isArray(O)?O[0]??"":"")}</td>
          <td class="std-row">${a(Array.isArray(O)?O[1]??"":"")}</td>
        </tr>`).join("")}
        <tr class="std-fill-row"><td></td><td></td></tr>
      </tbody>
    </table>`}

    <!-- Footer: Objectives + คุณลักษณะ -->
    <div class="p2-footer">
      <div class="p2-obj">
        <p>จุดประสงค์วัดผลรายจุดประสงค์ ข้อที่ <u>${D}</u></p>
        <p>จุดประสงค์วัดผลกลางภาค ข้อที่ <u>${k}</u></p>
        <p>จุดประสงค์วัดผลปลายภาค ข้อที่ <u>${j}</u></p>
      </div>
      <div class="p2-char">
        <div class="p2-char-title">คุณลักษณะอันพึงประสงค์</div>
        <div class="p2-char-grid">
          <div>${L.map(O=>`<div>${a(O)}</div>`).join("")}</div>
          <div>${B.map(O=>`<div>${a(O)}</div>`).join("")}</div>
        </div>
      </div>
    </div>

    <!-- Signature -->
    <div class="p2-sig">
      ลงชื่อ <span style="display:inline-block;border-bottom:.3mm dashed #555;min-width:60mm;text-align:center;padding:0 2mm;">
        ${a(_)}
      </span> ${H}
    </div>
  </div>`}const Nt=50;function Bt(t){const{cls:n,ms:s,credit:i,cfg:o,students:e,attMap:r,sessions:m,academicYear:w,semester:p,teacher:y}=t,_=[];for(let b=0;b<e.length;b+=Nt){const S=e.slice(b,b+Nt);_.push(De(t,S,b+1))}return _.join("")}function De(t,n,s){const{cls:i,ms:o,teacher:e,academicYear:r,semester:m,cfg:w,prefix:p}=t,y=yt(w,p),_=40,b=n.length+1,S=Math.max(3.5,Math.min(5.5,Math.floor(241/b*10)/10)).toFixed(1),R="3.2mm",M=n.map((H,u)=>{const g=t.attMap[H.id]??{},l=[];for(const[f,v]of Object.entries(g))v!=="present"&&l.push({n:parseInt(f),status:v});l.sort((f,v)=>f.n-v.n);const h=l.length,c=Array.from({length:_},(f,v)=>{const x=l[v];return x?`<td class="${x.status==="absent"?"att-absent":x.status==="leave"?"att-leave":x.status==="sick"?"att-sick":"att-absent"}">${x.n}</td>`:"<td></td>"});return`<tr>
      <td class="text-center">${s+u}</td>
      <td class="att-code text-center">${a(H.student_code??"")}</td>
      <td class="att-name">${a(H.full_name??"")}</td>
      ${c.join("")}
      <td class="text-center font-bold">${h||""}</td>
    </tr>`}),C=Array.from({length:_},(H,u)=>`<th>${u+1}</th>`).join(""),A=3+_+1;return`
  <div class="page-tight">
    <div class="att-top">
      ${y?`<div class="att-logo"><img src="${a(y)}" alt="โลโก้" /></div>`:'<div style="width:18mm;flex-shrink:0;"></div>'}
      <div class="att-info">
        <div class="att-title">บันทึกการไม่มาเรียนของนักเรียนชั้น ${a(nt(i.class_name))}</div>
        <div class="att-hdr-row">
          <span class="att-label">ปีการศึกษา</span>
          <span class="att-uline">${a(String(r))}</span>
          <span class="att-label" style="margin-left:4mm;">ภาคเรียนที่</span>
          <span class="att-uline">${a(String(m))}</span>
        </div>
        <div class="att-hdr-row2">
          <div class="att-hdr-col">
            <span class="att-label">รายวิชา</span>
            <span class="att-uline att-uline-fill">${a(o.subject_name??"")}</span>
          </div>
          <div class="att-hdr-col">
            <span class="att-label">รหัสวิชา</span>
            <span class="att-uline att-uline-fill">${a(o.subject_code??"")}</span>
          </div>
        </div>
        <div class="att-hdr-row">
          <span class="att-label">ครูผู้สอน</span>
          <span class="att-uline att-uline-fill">${a((e==null?void 0:e.full_name)??"")}</span>
        </div>
      </div>
    </div>
    <table class="att-table" style="--att-row-h:${S}mm">
      <colgroup>
        <col style="width:6mm;"/>
        <col style="width:13mm;"/>
        <col style="width:36mm;"/>
        ${Array.from({length:_},()=>`<col style="width:${R};"/>`).join("")}
        <col style="width:10mm;"/>
      </colgroup>
      <thead>
        <tr>
          <th colspan="${A}" style="text-align:left;font-weight:normal;padding:0.8mm 1mm;border-bottom:none;">
            บันทึกคาบที่สอนที่นักเรียนไม่ได้มาเรียน:&ensp;
            <span style="color:#c00;font-weight:700;">ขาด</span>&ensp;
            <span style="color:#00c;font-weight:700;">ลา</span>&ensp;
            <span style="color:#c60;font-weight:700;">ป่วย</span>
          </th>
        </tr>
        <tr>
          <th rowspan="2" style="font-size:7pt;">เลขที่</th>
          <th rowspan="2" style="font-size:7pt;">เลขประจำตัว</th>
          <th rowspan="2" style="font-size:7pt;">ชื่อ - สกุล</th>
          <th colspan="${_}" style="font-size:7pt;">บันทึกการไม่มาเรียน</th>
          <th rowspan="2" style="font-size:7pt;">รวมเวลา<br/>ไม่มาเรียน</th>
        </tr>
        <tr>${C}</tr>
      </thead>
      <tbody>
        ${M.join("")}
        <tr><td></td><td></td><td></td>${Array.from({length:_},()=>"<td></td>").join("")}<td></td></tr>
      </tbody>
    </table>
  </div>`}const Tt=50;function Ft(t){const{students:n}=t,s=[];for(let i=0;i<n.length;i+=Tt)s.push(ze(t,n.slice(i,i+Tt),i+1));return s.join("")}function ze(t,n,s){var X,F;const{cls:i,ms:o,teacher:e,deptHeadName:r,academicYear:m,semester:w,scoreColumns:p,scoreMap:y,readingEvalMap:_,roundSettings:b}=t,S=(b==null?void 0:b.forcedGradeColor)==="black"?"black":"red",R=o.subject_group==="ACDMVOC"?"หัวหน้าสาขาวิชา":"หัวหน้าหมวดวิชา",M=$=>$.assignment_type==="ปลายภาค"||$.assignment_type==="final",C=$=>$.assignment_type==="คะแนนพิเศษ",A=p.filter($=>!M($)&&!C($));p.filter($=>C($));const H=p.filter($=>M($)),u=5,g=5,l={id:null,assignment_name:"",max_score:""},h=[...A,...Array(Math.max(0,u-A.length)).fill(l)],c=[...H,...Array(Math.max(0,g-H.length)).fill(l)],f=A.reduce(($,W)=>$+(W.max_score??0),0),v=H.reduce(($,W)=>$+(W.max_score??0),0),x=h.length+1,D=c.length+2,k=x+D,z=3+k+3,L=n.length+1,B=Math.max(3.8,Math.min(5.8,Math.floor(160/L*10)/10)).toFixed(1),P=!!window._pp5HideScores,O=n.map(($,W)=>{if(P)return`<tr>
        <td>${s+W}</td>
        <td>${a($.student_code??"")}</td>
        <td class="gs-name" style="border-right:2.0px solid #000;">${a($.full_name??"")}</td>
        ${h.map(()=>"<td></td>").join("")}
        <td class="grade-reading"></td>
        ${c.map(()=>"<td></td>").join("")}
        <td></td>
        <td style="border-right:2.0px solid #000;"></td>
        <td></td>
        <td style="border-right:2.0px solid #000;"></td>
        <td></td>
      </tr>`;const N=y[$.id]??{},Z=h.map(T=>T.id?mt(t.roundSettings,jt(T),N[T.id],T.column_type==="derived"?2:1):""),q=c.map(T=>T.id?mt(t.roundSettings,jt(T),N[T.id],T.column_type==="derived"?2:1):""),K=A.reduce((T,J)=>T+Number(N[J.id]??0),0),ot=H.reduce((T,J)=>T+(N[J.id]??0),0),tt=K+ot,lt=!!N.__force,st=$t(t.roundSettings,tt),at=N.__force||St(f+v>0?st/(f+v)*100:0),it=Pt(at);return`<tr>
      <td>${s+W}</td>
      <td>${a($.student_code??"")}</td>
      <td class="gs-name" style="border-right:2.0px solid #000;">${a($.full_name??"")}</td>
      ${Z.map(T=>`<td>${T}</td>`).join("")}
      <td style="font-weight:700;">${mt(t.roundSettings,"mid_subtotal",K)}</td>
      ${q.map(T=>`<td>${T}</td>`).join("")}
      <td style="font-weight:700;">${mt(t.roundSettings,"fin_subtotal",ot)}</td>
      <td style="font-weight:700;border-right:2.0px solid #000;">${mt(t.roundSettings,"total",tt)}</td>
      <td class="grade-reading">${a((_==null?void 0:_[$.id])??"")}</td>
      <td class="grade-attr" style="border-right:2.0px solid #000;">${a(it)}</td>
      <td style="font-weight:700;${lt?`color:${S==="red"?"#c00":"#000"};`:""}">${at}</td>
    </tr>`}),V=`<tr>${Array(z).fill("<td></td>").join("")}</tr>`,Q=A.length>6?"5mm":"5.8mm",et=H.length>5?"5mm":"5.5mm";return`
  <div class="score-wrap">
    <div class="score-top-info">
      <div class="sc-field"><span class="sc-lbl">รายวิชา</span><span class="sc-val">${a(o.subject_name??"")}</span></div>
      <div class="sc-field"><span class="sc-lbl">รหัสวิชา</span><span class="sc-val">${a(o.subject_code??"")}</span></div>
      <div class="sc-field"><span class="sc-lbl">ชั้น</span><span class="sc-val">${a(nt(i.class_name))}</span></div>
      <div class="sc-field"><span class="sc-lbl">ภาคเรียนที่</span><span class="sc-val">${a(String(w))}</span></div>
      <div class="sc-field"><span class="sc-lbl">ปีการศึกษา</span><span class="sc-val">${a(String(m))}</span></div>
    </div>
    <table class="grade-sheet" style="--row-h:${B}mm">
      <colgroup>
        <col style="width:5mm;"/>
        <col style="width:12mm;"/>
        <col style="width:45mm;"/>
        ${h.map(()=>`<col style="width:${Q};"/>`).join("")}
        <col style="width:7mm;"/>
        ${c.map(()=>`<col style="width:${et};"/>`).join("")}
        <col style="width:7mm;"/>
        <col style="width:8mm;"/>
        <col style="width:13mm;"/>
        <col style="width:11mm;"/>
        <col style="width:6mm;"/>
      </colgroup>
      <thead>
        <!-- Row 1: ผู้เรียน คลุม 3 คอลัมน์ + section header + result cols rs5 -->
        <tr>
          <th colspan="3" style="border-right:2.5px solid #000;">ผู้เรียน</th>
          <th colspan="${k}" style="border-right:2.0px solid #000;">วัดผลระหว่างภาค / ปลายภาค</th>
          <th rowspan="5" class="v"><span style="font-size:7px;">ประเมินการอ่านคิดวิเคราะห์และเขียน</span></th>
          <th rowspan="5" class="v grade-attr" style="border-right:2.0px solid #000;"><span style="font-size:7px;">ประเมินคุณลักษณะอันพึงประสงค์</span></th>
          <th rowspan="5" class="v"><span>ระดับการเรียน</span></th>
        </tr>
        <!-- Row 2: เลขที่(v,rs4) | เลขประจำตัว(v,rs4) | ชื่อ-สกุล(rs4) | อัตราส่วน -->
        <tr>
          <th rowspan="4" class="v"><span>เลขที่</span></th>
          <th rowspan="4" class="v"><span>เลขประจำตัว</span></th>
          <th rowspan="4" style="border-right:2.0px solid #000;">ชื่อ - สกุล</th>
          <th colspan="${k}" style="font-size:7px;padding:1px;border-right:2.0px solid #000;">อัตราส่วนคะแนนระหว่างเรียน:วัดผลระหว่างภาค/ปลายภาค = ${f} / ${v}</th>
        </tr>
        <!-- Row 3: between/final section headers (3 student cols covered by rs4) -->
        <tr>
          <th colspan="${h.length}" style="font-size:7px;padding:1px;line-height:1.1;">ผลการเรียนระหว่างเรียน/กลางภาค<br/><span style="font-size:6px;">จุดประสงค์ที่ / คะแนนเต็ม</span></th>
          <th rowspan="2" class="v"><span>รวมคะแนนระหว่างภาค</span></th>
          <th colspan="${c.length}" style="font-size:7px;padding:1px;line-height:1.1;">ผลการเรียนปลายภาค<br/><span style="font-size:6px;">จุดประสงค์ที่ / คะแนนเต็ม</span></th>
          <th rowspan="2" class="v"><span>รวมคะแนนปลายภาค</span></th>
          <th rowspan="2" class="v" style="border-right:2.0px solid #000;"><span>รวมคะแนน 100</span></th>
        </tr>
        <!-- Row 4: column name verticals (3 student cols covered by rs4) -->
        <tr>
          ${h.map($=>`<th class="v" style="overflow:visible;"><span>${a($.assignment_name??"")}</span></th>`).join("")}
          ${c.map($=>`<th class="v" style="overflow:visible;"><span>${a($.assignment_name??"")}</span></th>`).join("")}
        </tr>
        <!-- Row 5: score-full (3 student cols still covered by rs4) -->
        <tr>
          ${h.map($=>`<th class="score-full">${$.max_score??""}</th>`).join("")}
          <th class="score-full">${f||""}</th>
          ${c.map($=>`<th class="score-full">${$.max_score??""}</th>`).join("")}
          <th class="score-full">${v||""}</th>
          <th class="score-full" style="border-right:2.0px solid #000;">${f||v?f+v:""}</th>
        </tr>
      </thead>
      <tbody>
        ${O.join("")}
        ${V}
      </tbody>
    </table>
    <div class="score-sig">
      <div class="score-sig-row">
        <div class="score-sig-lbl">ลงชื่อ</div>
        <div class="score-sig-line">${a((e==null?void 0:e.full_name)??"")}</div>
        <div class="score-sig-role">ครูผู้สอน</div>
      </div>
      <div class="score-sig-row">
        <div class="score-sig-lbl">ลงชื่อ</div>
        <div class="score-sig-line">${a(r)}</div>
        <div class="score-sig-role">${R}</div>
      </div>
      <div class="score-sig-row">
        <div class="score-sig-lbl">ลงชื่อ</div>
        <div class="score-sig-line">${a(["AGM","AGMVOC"].includes((X=t.ms)==null?void 0:X.subject_group)?t.cfg.agmRegistrarName??t.cfg[`${t.prefix}RegistrarName`]??"":t.cfg[`${t.prefix}RegistrarName`]??"")}</div>
        <div class="score-sig-role">${a((["AGM","AGMVOC"].includes((F=t.ms)==null?void 0:F.subject_group)?t.cfg.agmRegistrarTitle??t.cfg[`${t.prefix}RegistrarTitle`]:t.cfg[`${t.prefix}RegistrarTitle`])||"หัวหน้างานวัดผลและประเมินผล")}</div>
      </div>
    </div>
  </div>`}function It(t){const{cls:n,ms:s,credit:i,teacher:o,deptNameTH:e,academicYear:r,semester:m,sessions:w,cfg:p,prefix:y,holidaySet:_}=t,b=s.subject_group==="ACDMVOC"?"สาขาวิชา":"กลุ่มสาระการเรียนรู้",S=["AGM","AGMVOC"].includes(s.subject_group)?"ระดับชั้นอิสลามศึกษา":"ระดับชั้นมัธยมศึกษา",R=40,M=3,C=w!=null&&w.length?Math.round(w.length/20):Math.max(1,Math.round(i*2)),A=yt(p,y),H=Array.from({length:M},(f,v)=>Array.from({length:R},(x,D)=>{const k=w[v*R+D];return k?{sess:k,week:Math.ceil(k.n/C)}:null})),u=H.map(f=>f.map((v,x)=>{var k,j;if(!v)return null;if(x>0&&((k=f[x-1])==null?void 0:k.week)===v.week)return 0;let D=1;for(let z=x+1;z<R&&((j=f[z])==null?void 0:j.week)===v.week;z++)D++;return D})),g="border-right:1.5px solid #000;",l=Array.from({length:R},(f,v)=>`<tr>${Array.from({length:M},(D,k)=>{const j=H[k][v],z=u[k][v],L=k<M-1?g:"";if(!j)return`<td></td><td></td><td style="${L}"></td>`;const B=z===0?"":`<td class="wk" rowspan="${z}">${j.week}</td>`,P=_==null?void 0:_.has(j.sess.ds),O=L+(P?"color:#c00;font-weight:700;":"");return`${B}<td class="ep">${j.sess.n}</td><td class="dt" style="${O}">${Lt(j.sess.ds)}</td>`}).join("")}</tr>`),h=(f,v="",x=!1)=>`<span style="${x?"flex:1;border-bottom:.3mm dotted #000;text-align:left;padding:0 1mm;":`display:inline-block;min-width:${f};border-bottom:.3mm dotted #000;text-align:left;padding:0 1mm;`}">${a(String(v))}</span>`,c=f=>`<div style="display:flex;align-items:baseline;gap:2mm;font-size:9pt;margin-bottom:1.5mm;">${f}</div>`;return`
  <div class="page" style="padding:12mm 10mm 8mm;">
      ${A?`<div style="text-align:center;margin-bottom:2mm;"><div style="width:16mm;height:16mm;border-radius:50%;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;"><img src="${a(A)}" style="width:100%;height:100%;margin:0;object-fit:contain;display:block;" alt="โลโก้"/></div></div>`:""}
    <div style="text-align:center;font-weight:700;font-size:12pt;margin-bottom:3mm;">รายละเอียดสัปดาห์/คาบ/วันที่สอน</div>
    ${c(`<span>รายวิชา</span>${h("40mm",s.subject_name??"")}
           <span>&emsp;รหัสวิชา</span>${h("22mm",s.subject_code??"")}
           <span>&emsp;${b}</span>${h("",e,!0)}`)}
    ${c(`<span>${S}</span>${h("16mm",nt(n.class_name))}
           <span>&emsp;ภาคเรียนที่</span>${h("10mm",m)}
           <span>&emsp;ปีการศึกษา</span>${h("18mm",r)}
           <span>&emsp;เวลา</span>${h("12mm",C)}
           <span>ชั่วโมง&emsp;จำนวน</span>${h("",i,!0)}
           <span>หน่วยกิต</span>`)}
    ${c(`<span>ครูผู้สอน</span>${h("80mm",(o==null?void 0:o.full_name)??"")}`)}
    <table class="date-table">
      <colgroup>
        <col class="wk"/><col class="ep"/><col class="dt" style="border-right:2.5px solid #000;"/>
        <col class="wk"/><col class="ep"/><col class="dt" style="border-right:2.5px solid #000;"/>
        <col class="wk"/><col class="ep"/><col class="dt"/>
      </colgroup>
      <thead>
        <tr>
          <th colspan="9" style="font-size:10pt;">สัปดาห์/คาบ/วันที่สอน</th>
        </tr>
        <tr>
          <th class="wk">สัปดาห์</th><th class="ep">คาบที่</th><th class="dt" style="${g}">วันที่/เดือน/ปี</th>
          <th class="wk">สัปดาห์</th><th class="ep">คาบที่</th><th class="dt" style="${g}">วันที่/เดือน/ปี</th>
          <th class="wk">สัปดาห์</th><th class="ep">คาบที่</th><th class="dt">วันที่/เดือน/ปี</th>
        </tr>
      </thead>
      <tbody>${l.join("")}</tbody>
    </table>
  </div>`}const Ut=["ข.ร.","ข.ส.","ม.ส.","ข.ป."];function Yt(t){return String(t??"").trim().replace(/\s+/g,"").replace(/\./g,"")==="มส"?"ม.ส.":String(t??"").trim()}function qt(t,n){return t.some(s=>Number(s.max_score)>0)&&t.every(s=>s.column_type==="derived"||n[s.id]!=null)}function Ne(t){var X,F;const{cls:n,ms:s,credit:i,prefix:o,cfg:e,students:r,scoreColumns:m,scoreMap:w,teacher:p,deptNameTH:y,deptHeadName:_,hrSamai:b,hrReligion:S,academicYear:R,semester:M,sessions:C,weightedMoral:A,moralScores:H,moralMax:u}=t,g=a(e[`${o}SchoolName`]??e.samaiSchoolName??""),l=yt(e,o,!0),h=a(e[`${o}DirectorName`]??""),c=a(e[`${o}DirectorTitle`]||"ผู้อำนวยการ"),f=a(e[`${o}RegistrarName`]??""),v=a(e[`${o}RegistrarTitle`]||"ผู้ช่วยผู้อำนวยการฝ่ายทะเบียนวัดผลและประเมินผล"),x=a(_),D=C!=null&&C.length?Math.round(C.length/20):i*2,k=(C==null?void 0:C.length)??i*2*20,j=!!window._pp5HideScores,L=m.reduce(($,W)=>$+(Number(W.max_score)||0),0)+u,B={4:0,"3.5":0,3:0,"2.5":0,2:0,"1.5":0,1:0,0:0},P={"ข.ร.":0,"ข.ส.":0,"ม.ส.":0,"ข.ป.":0};let O=0,V=0,Q=0;if(!j)for(const $ of r){const W=Yt($.special_result);if(W&&Ut.includes(W)){P[W]++;continue}const N=w[$.id]??{},Z=m.some(q=>N[q.id]!=null);if(Z&&Q++,L>0){const q=$.special_result,K=A?Mt(H[$.id]):Number(H[$.id])||0,tt=m.reduce((T,J)=>T+(Number(N[J.id])||0),0);if(A&&!q&&(K==null||!qt(m,N)))continue;const lt=tt+(K??0),st=(A?$t(t.roundSettings,lt):lt)/L*100,at=q&&/^[0-9]+(?:\.5)?$/.test(String(q))?Number(q):St(st),it=String(at);it in B&&B[it]++,Z&&(at>0?O++:V++)}}const et=[[4,"80 - 100","จำนวนนักเรียนเข้าเรียน",r.length],["3.5","75 - 79","จำนวนนักเรียนเข้าสอบ",Q],[3,"70 - 74","จำนวนนักเรียนไม่มีสิทธิ์สอบ (ข.ร.)",P["ข.ร."]],["2.5","65 - 69","จำนวนนักเรียนขาดสอบ (ข.ส.)",P["ข.ส."]],[2,"60 - 64","จำนวนนักเรียนไม่สมบูรณ์ (ม.ส.)",P["ม.ส."]],["1.5","55 - 59","จำนวนนักเรียนขาดการปฏิบัติงาน (ข.ป.)",P["ข.ป."]],[1,"50 - 54","จำนวนนักเรียนผ่าน (ผ)",O],[0,"0 - 49","จำนวนนักเรียนไม่ผ่าน (ม.ผ.)",V]].map(([$,W,N,Z])=>`
    <tr>
      <td>${$}</td><td>${W}</td><td>${B[String($)]||"-"}</td>
      <td class="voc-remark">${N}</td><td>${Z||"-"}</td>
    </tr>`).join("");return`
  <section class="voc-page">
    <div class="voc-page-inner voc-p1">
      ${l?`<div class="voc-logo-frame"><img class="voc-logo" src="${a(l)}" alt="ตราสถานศึกษา" /></div>`:""}
      <div class="voc-title1">${g}</div>
      <div class="voc-title2">แบบบันทึกเวลาเรียนและประเมินผลการเรียน</div>
      <div class="voc-title3">หลักสูตรประกาศนียบัตรวิชาชีพ (ปวช.)</div>

      <div class="voc-info">
        <div class="voc-info-row">
          <span class="voc-item">ชั้น <span class="voc-line-fill voc-short">${a(nt(n.class_name))}</span></span>
          <span class="voc-item">ภาคเรียนที่ <span class="voc-line-fill voc-short">${M}</span></span>
          <span class="voc-item">ปีการศึกษา <span class="voc-line-fill voc-short">${R}</span></span>
          <span class="voc-item" style="margin-left:auto">แผนกวิชา <span class="voc-line-fill voc-medium">${a(y)}</span></span>
        </div>
        <div class="voc-info-row">
          <span class="voc-item" style="flex:1">รายวิชา <span class="voc-line-fill voc-long" style="flex:1">${a(s.subject_name??"")}</span></span>
          <span class="voc-item">รหัสวิชา <span class="voc-line-fill voc-medium">${a(s.subject_code??"")}</span></span>
        </div>
        <div class="voc-info-row voc-center" style="justify-content:center; gap:10mm">
          <span class="voc-item"><span class="voc-line-fill voc-short">${i}</span> หน่วยกิต</span>
          <span class="voc-item">เวลาเรียน <span class="voc-line-fill voc-short">${D}</span> ชั่วโมง/สัปดาห์</span>
          <span class="voc-item">รวมเวลาเรียน <span class="voc-line-fill voc-short">${k}</span> ชั่วโมง/ภาค</span>
        </div>
        <div class="voc-info-row"><span class="voc-item" style="width:100%">ครูผู้สอน <span class="voc-line-fill voc-xlong" style="flex:1">${a((p==null?void 0:p.full_name)??"")}</span></span></div>
        <div class="voc-info-row"><span class="voc-item" style="width:100%">ครูที่ปรึกษาสามัญ <span class="voc-line-fill voc-xlong" style="flex:1">${a(((X=b==null?void 0:b.teachers)==null?void 0:X.full_name)??"")}</span></span></div>
        <div class="voc-info-row"><span class="voc-item" style="width:100%">ครูที่ปรึกษาศาสนา <span class="voc-line-fill voc-xlong" style="flex:1">${a(((F=S==null?void 0:S.teachers)==null?void 0:F.full_name)??"")}</span></span></div>
      </div>

      <table class="voc-grade-table">
        <colgroup>
          <col style="width:17%"><col style="width:12%"><col style="width:15%"><col style="width:36%"><col style="width:20%">
        </colgroup>
        <thead>
          <tr>
            <th>ระดับผลการเรียน</th><th>ช่วงคะแนน</th><th></th><th>หมายเหตุ</th><th>จำนวนนักเรียน<br>(คน)</th>
          </tr>
        </thead>
        <tbody>${et}</tbody>
      </table>

      <div class="voc-consider">พิจารณาผลการให้ระดับคะแนนเห็นว่าเหมาะสมและถูกต้องแล้ว</div>

      <div class="voc-sign-grid">
        <div class="voc-sign-block">ลงชื่อ <span class="voc-sig-line"></span> ครูผู้สอน<br><br>( ${a((p==null?void 0:p.full_name)??"")} )</div>
        <div class="voc-sign-block">ลงชื่อ <span class="voc-sig-line"></span> หัวหน้าแผนกวิชา<br><br>( ${x} )</div>
        <div class="voc-sign-block voc-sign-wide">ลงชื่อ <span class="voc-sig-line"></span> ${v}<br><br>( ${f} )</div>
      </div>

      <div class="voc-approve">อนุมัติผลการเรียน <span class="voc-check-box"></span>อนุมัติ <span class="voc-check-box"></span>ไม่อนุมัติ</div>
      <div class="voc-director">ลงชื่อ <span class="voc-sig-line"></span><br><br>( ${h} )<br>${c}${g}</div>
    </div>
  </section>`}const pt=2;function Te(t,n){const s=Math.ceil(((t==null?void 0:t.length)||0)/pt),i=Array.from({length:pt},(e,r)=>Array.from({length:s},(m,w)=>{const p=t[r*s+w];return p?{sess:p,week:Math.ceil(p.n/n)}:null})),o=i.map(e=>e.map((r,m)=>{var p,y;if(!r)return null;if(m>0&&((p=e[m-1])==null?void 0:p.week)===r.week)return 0;let w=1;for(let _=m+1;_<s&&((y=e[_])==null?void 0:y.week)===r.week;_++)w++;return w}));return{N:s,colData:i,colRS:o}}const Xt=233;function Le(t){const n=Math.max(6,...(t??[]).map(s=>(s.full_name??"").length));return Math.min(50,Math.max(30,n*2.3))}function Ee(t,n,s){const o=Math.max(n.length+3,15),e=Math.max(3,Math.min(7,Xt/o)),r=e<3.6?7.5:e<4.4?8.5:e<5.4?9.5:e<6.2?10.5:11.5,m=Array.from({length:o},(p,y)=>{const _=n[y];if(!_)return`<tr>
        <td class="voc-student-no"></td><td class="voc-student-id"></td><td class="voc-student-name"></td>
        ${Array.from({length:20},()=>"<td></td>").join("")}
        <td class="voc-score"></td>
      </tr>`;const b=t.attMap[_.id]??{},S=[];for(const[M,C]of Object.entries(b))C!=="present"&&S.push({n:parseInt(M),status:C});S.sort((M,C)=>M.n-C.n);const R=Array.from({length:20},(M,C)=>{const A=S[C];return A?`<td style="color:${A.status==="absent"?"#d00":A.status==="leave"?"#005bbb":"#e67e00"};font-weight:700;">${A.n}</td>`:"<td></td>"});return`<tr>
      <td class="voc-student-no voc-center">${y+1}</td>
      <td class="voc-student-id voc-center">${a(_.student_code??"")}</td>
      <td class="voc-student-name">${a(_.full_name??"")}</td>
      ${R.join("")}
      <td class="voc-score voc-center">-</td>
    </tr>`}),w=Array.from({length:20},(p,y)=>`<th class="voc-att">${y+1}</th>`).join("");return`
  <table class="voc-attendance voc-student-list" style="--att-row-h:${e.toFixed(2)}mm;font-size:${r}px">
    <colgroup>
      <col style="width:4.3mm"><col style="width:19mm"><col style="width:${s}mm">
      ${Array.from({length:20},()=>'<col style="width:2.7mm">').join("")}
      <col style="width:10mm">
    </colgroup>
    <thead>
      <tr class="voc-h-main">
        <th rowspan="3" class="voc-student-no"><div class="voc-vtext">เลขที่</div></th>
        <th rowspan="3" class="voc-student-id">เลข<br>ประจำตัว</th>
        <th rowspan="3" class="voc-student-name">ชื่อ - สกุล</th>
        <th colspan="20" class="voc-instruction">
          บันทึกคาบที่สอนนักเรียนที่ไม่มาเรียนในช่องครั้งที่ไม่มาเรียน<br>
          ตั้งแต่ครั้งที่ 1 และต่อไปตามลำดับ เช่น นักเรียนที่ขาดเช็คด้วยสี<span class="voc-red">แดง</span>
          นักเรียนที่ลากิจใช้ตัวเลข<span class="voc-blue">สีน้ำเงิน</span> และนักเรียนที่ป่วยใช้ตัวเลข<span class="voc-orange">สีส้ม</span>
        </th>
        <th rowspan="2" class="voc-score">สรุปคะแนน<br>มาเรียน</th>
      </tr>
      <tr class="voc-h-sub">
        <th colspan="20">บันทึกการไม่มาเรียน</th>
      </tr>
      <tr class="voc-h-num">
        ${w}
        <th class="voc-score">10</th>
      </tr>
    </thead>
    <tbody>${m.join("")}</tbody>
  </table>`}function Pe(t,n){const{N:s,colData:i,colRS:o}=t,e=Math.max(1.6,Math.min(4.55,Xt/Math.max(1,s))),r=e<2.4?6:e<3.2?7:e<4?8:9.5,m=Array.from({length:s},(w,p)=>`<tr>${Array.from({length:pt},(_,b)=>{const S=i[b][p],R=o[b][p];if(!S)return'<td class="voc-sched-week"></td><td class="voc-sched-period"></td><td class="voc-sched-date"></td>';const M=R===0?"":`<td class="voc-sched-week voc-center" rowspan="${R}">${S.week}</td>`,C=n==null?void 0:n.has(S.sess.ds);return`${M}<td class="voc-sched-period voc-center">${S.sess.n}</td><td class="voc-sched-date voc-center" style="${C?"color:#c00;font-weight:700;":""}">${Lt(S.sess.ds)}</td>`}).join("")}</tr>`);return`
  <table class="voc-attendance voc-schedule-list" style="--att-row-h:${e.toFixed(2)}mm;font-size:${r}px">
    <colgroup>
      ${Array.from({length:pt},()=>'<col style="width:6mm"><col style="width:6.5mm"><col style="width:15mm">').join("")}
    </colgroup>
    <thead>
      <tr class="voc-h-main">
        <th colspan="${pt*3}">สัปดาห์ที่/คาบ/วันที่สอน</th>
      </tr>
      <tr class="voc-h-sub">
        ${Array.from({length:pt},()=>'<th colspan="3"></th>').join("")}
      </tr>
      <tr class="voc-h-num">
        ${Array.from({length:pt},()=>`
          <th class="voc-sched-week"><div class="voc-vtext">สัปดาห์ที่</div></th>
          <th class="voc-sched-period"><div class="voc-vtext">คาบ</div></th>
          <th class="voc-sched-date"><div class="voc-vtext">ว/ด/ป</div></th>`).join("")}
      </tr>
    </thead>
    <tbody>${m.join("")}</tbody>
  </table>`}function Ve(t){const{students:n,sessions:s}=t,i=s!=null&&s.length?Math.round(s.length/20):1,o=Te(s,i),e=Le(n);return`
  <section class="voc-page">
    <div class="voc-page-inner voc-p2">
      <div class="voc-p2-title">แบบบันทึกการไม่มาเรียน</div>
      <div class="voc-att-flex">
        ${Ee(t,n,e)}
        ${Pe(o,t.holidaySet)}
      </div>
    </div>
  </section>`}const At=31;function We(t,n=8){const s=a(t??"");if(s.length<=n)return s;const i=Math.ceil(s.length/2);let o=s.lastIndexOf(" ",i);return o<=0&&(o=s.indexOf(" ",i)),o<=0?s:`${s.slice(0,o)}<br>${s.slice(o+1)}`}function Ge(t,n,s){const{teacher:i,deptHeadName:o,scoreColumns:e,scoreMap:r,weightedMoral:m,moralScores:w,moralMax:p,moralColName:y,roundSettings:_}=t,b=(_==null?void 0:_.forcedGradeColor)==="black"?"black":"red",S=e.reduce((l,h)=>l+(Number(h.max_score)||0),0),R=S+p,M=m?_e:[{label:y,max:p}],C=!!window._pp5HideScores,A=n.map((l,h)=>{if(C)return`<tr>
        <td class="voc-center">${s+h}</td><td class="voc-c-id"></td><td class="voc-c-name"></td>
        ${Array(e.length).fill("<td></td>").join("")}<td></td>
        ${Array(M.length+3).fill("<td></td>").join("")}
      </tr>`;const c=r[l.id]??{},f=e.map(O=>mt(t.roundSettings,jt(O),c[O.id],O.column_type==="derived"?2:1)),v=e.reduce((O,V)=>O+(Number(c[V.id])||0),0),x=v,D=m?Mt(w[l.id]):Number(w[l.id])||0,k=x+(D??0),j=Yt(l.special_result),z=!!(j&&(Ut.includes(j)||m&&/^[0-4](?:\.5)?$/.test(j))),L=$t(_,k),B=!m||D!=null&&qt(e,c),P=z?j:B?St(R?L/R*100:0):"";return`<tr>
      <td class="voc-center">${s+h}</td>
      <td class="voc-c-id voc-center">${a(l.student_code??"")}</td>
      <td class="voc-c-name">${a(l.full_name??"")}</td>
      ${f.map(O=>`<td class="voc-center">${O}</td>`).join("")}
      <td class="voc-center voc-bold">${m?Dt(x):mt(_,"mid_subtotal",v)}</td>
      ${M.map(O=>{var V;return`<td class="voc-center">${m?Dt((V=w[l.id])==null?void 0:V[O.key]):w[l.id]??""}</td>`}).join("")}
      <td class="voc-center voc-bold">${mt(t.roundSettings,"total",k)}</td>
      <td class="voc-center voc-bold" style="${z?`color:${b==="red"?"#c00":"#000"};`:""}">${P}</td>
      <td></td>
    </tr>`}),H=e.length+1+M.length+3,u=`<tr><td class="voc-center"></td><td></td><td></td>${Array(H).fill("<td></td>").join("")}</tr>`,g=A.concat(Array(Math.max(0,At-A.length)).fill(u));return`
  <section class="voc-page">
    <div class="voc-page-inner voc-p3">
      <div class="voc-p3-title">แบบประเมินผลการเรียน</div>
      <table class="voc-eval">
        <colgroup>
          <col style="width:5mm"><col style="width:19.5mm"><col style="width:43.5mm">
          ${e.map(()=>'<col style="width:7mm">').join("")}
          <col style="width:9.5mm">
          ${M.map(()=>'<col style="width:9.5mm">').join("")}
          <col style="width:9.5mm"><col style="width:12.5mm"><col style="width:12.5mm">
        </colgroup>
        <thead>
          <tr class="voc-h-top">
            <th rowspan="3" class="voc-c-no"><div class="voc-vtext">เลขที่</div></th>
            <th rowspan="3" class="voc-c-id">เลข<br>ประจำตัว</th>
            <th rowspan="3" class="voc-c-name">ชื่อ - สกุล</th>
            <th colspan="${e.length+1}">คะแนนเก็บ (เต็ม ${S})</th>
            ${m?`<th colspan="${M.length}">คุณธรรม</th>`:`<th rowspan="2" class="voc-c-moral"><div class="voc-vtext">คะแนนคุณธรรม${y?`<br>(${a(y)})`:""}</div></th>`}
            <th rowspan="2" class="voc-c-total"><div class="voc-vtext">รวม</div></th>
            <th rowspan="3" class="voc-c-grade"><div class="voc-vtext">ระดับผล<br>การเรียน</div></th>
            <th rowspan="3" class="voc-c-note"><div class="voc-vtext">หมายเหตุ/<br>การสอบแก้ตัว</div></th>
          </tr>
          <tr class="voc-h-vertical">
            ${e.map(l=>`<th class="voc-c-obj"><div class="voc-vtext">${We(l.assignment_name??"")}</div></th>`).join("")}
            <th class="voc-c-sum80"><div class="voc-vtext">รวม<br>คะแนนเก็บ</div></th>
            ${m?M.map(l=>`<th class="voc-c-moral"><div class="voc-vtext">${l.label}</div></th>`).join(""):""}
          </tr>
          <tr class="voc-h-score">
            ${e.map(l=>`<th>${l.max_score??""}</th>`).join("")}<th>${S||""}</th>
            ${M.map(l=>`<th>${l.max||""}</th>`).join("")}<th>${R||""}</th>
          </tr>
        </thead>
        <tbody>${g.join("")}</tbody>
      </table>
      <div class="voc-footer-sigs">
        <div>ลงชื่อ <span class="voc-sig-line"></span> ครูผู้สอน<br><br>( ${a((i==null?void 0:i.full_name)??"")} )</div>
        <div>ลงชื่อ <span class="voc-sig-line"></span> หัวหน้าแผนก<br><br>( ${a(o)} )</div>
      </div>
    </div>
  </section>`}function Be(t){const{students:n}=t,s=[];for(let i=0;i<n.length;i+=At)s.push(Ge(t,n.slice(i,i+At),i+1));return s.join("")}const Fe=46,Ie=5.3,Ue=5.45;function Ye(t){const n=Math.max(1,Math.ceil((t.content??"").length/Fe));return Math.max(Ue,n*Ie)}function qe(t){const{ms:n,teacher:s,courseDoc:i}=t,o=Array.isArray(i==null?void 0:i.voc_objectives)?i.voc_objectives:[],e=Array.isArray(i==null?void 0:i.voc_schedule)?i.voc_schedule:[],r=o.concat(Array.from({length:Math.max(0,10-o.length)},()=>({objective:"",competency:""}))),m=e.concat(Array.from({length:Math.max(0,20-e.length)},()=>({week:"",content:"",note:""}))),w=297,p=30,y=10,_=9.5,b=10,S=8,R=7,M=7,C=S+r.length*R,A=w-p-y-_-b-C-M,H=w-p-_-M,u=[];let g=[],l=0,h=A;for(const x of m){const D=Ye(x);g.length&&l+D>h&&(u.push(g),g=[],l=0,h=H),g.push(x),l+=D}u.push(g);const c=`
      <div class="voc-course-title">จุดประสงค์การเรียนรู้และสมรรถนะรายวิชา ${a(n.subject_name??"")}</div>
      <div class="voc-course-code">รหัสวิชา ${a(n.subject_code??"")}</div>
      <table class="voc-objective-table">
        <thead><tr><th>จุดประสงค์การเรียนรู้</th><th>สมรรถนะรายวิชา</th></tr></thead>
        <tbody>${r.map(x=>`<tr><td>${a(x.objective)||"&nbsp;"}</td><td>${a(x.competency)||"&nbsp;"}</td></tr>`).join("")}</tbody>
      </table>`,f=(x,D)=>`
      <div class="voc-schedule-title">กำหนดการสอน${D?"":" (ต่อ)"}</div>
      <table class="voc-schedule-table">
        <colgroup><col style="width:13%"><col style="width:69%"><col style="width:18%"></colgroup>
        <thead><tr><th>สัปดาห์ที่</th><th>เนื้อหาที่สอน</th><th>หมายเหตุ</th></tr></thead>
        <tbody>${x.map(k=>`<tr><td>${a(k.week)||"&nbsp;"}</td><td>${a(k.content)||"&nbsp;"}</td><td>${a(k.note)||"&nbsp;"}</td></tr>`).join("")}</tbody>
      </table>`,v=`<div class="voc-sign-bottom">ลงชื่อ <span class="voc-sig-line"></span> ครูผู้สอนประจำวิชา<br><br>( ${a((s==null?void 0:s.full_name)??"")} )</div>`;return u.map((x,D)=>`
  <section class="voc-page">
    <div class="voc-page-inner voc-p4">
      ${D===0?c:""}
      ${f(x,D===0)}
      ${D===u.length-1?v:""}
    </div>
  </section>`).join("")}function Ct(t,n,s=null){const i=s??[Wt(t),Gt(t),Bt(t),Ft(t),It(t)];return`<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8"/>
  <title>${a(n)}</title>
  <style>${Vt()}</style>
</head>
<body>
  ${i.join(`
`)}
</body>
</html>`}function Xe(t){return`<!DOCTYPE html>
<html lang="th"><head>
<meta charset="UTF-8"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;500;600;700&display=swap" rel="stylesheet"/>
<style>${Vt()}
body{background:#fff;margin:0;}
@media print{@page{size:A4 portrait;margin:0;}.no-print{display:none!important;}}
</style></head>
<body>${t}</body></html>`}function Ke(t){var H,u,g;(H=document.getElementById("pp5-viewer"))==null||H.remove();const n=((u=t.ms)==null?void 0:u.subject_group)==="ACDMVOC",s=n?[{label:"ดูทั้งหมด",fn:null,all:!0},{label:"หน้าปก",fn:()=>Ne(t)},{label:"ไม่มาเรียน/วันที่สอน",fn:()=>Ve(t)},{label:"คะแนน",fn:()=>Be(t)},{label:"จุดประสงค์/กำหนดการสอน",fn:()=>qe(t)}]:[{label:"ดูทั้งหมด",fn:null,all:!0},{label:"หน้าปก",fn:()=>Wt(t)},{label:"มาตรฐาน/ตัวชี้วัด",fn:()=>Gt(t)},{label:"บันทึกการไม่มาเรียน",fn:()=>Bt(t)},{label:"คะแนน",fn:()=>Ft(t)},{label:"วันที่สอน",fn:()=>It(t)}],i=s.slice(1).map((l,h)=>h+1),o=!!((g=t.cfg)!=null&&g.pp5PreviewEditEnabled),e={},r=document.createElement("div");r.id="pp5-viewer",r.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;background:#374151;";const m=l=>"border:none;border-radius:6px;padding:6px 14px;cursor:pointer;font-family:Sarabun,sans-serif;font-size:13px;font-weight:600;white-space:nowrap;"+(l?"background:#2563eb;color:#fff;":"background:#4b5563;color:#d1d5db;");r.innerHTML=`
    <div style="background:#111827;padding:8px 12px;display:flex;align-items:center;gap:6px;flex-shrink:0;overflow-x:auto;">
      <button id="pp5-v-close" style="${m(!1)}background:#dc2626;color:#fff;">✕ ปิด</button>
      <button id="pp5-v-print" style="${m(!1)}background:#059669;color:#fff;">🖨️ พิมพ์หน้านี้</button>
      <button id="pp5-v-printall" style="${m(!1)}background:#7c3aed;color:#fff;">🖨️ พิมพ์ทั้งหมด</button>
      ${o?`<button id="pp5-v-edit" style="${m(!1)}background:#f59e0b;color:#fff;">✏️ แก้ไขข้อความ</button>`:""}
      <div style="width:1px;height:24px;background:#374151;flex-shrink:0;margin:0 2px;"></div>
      ${s.map((l,h)=>`
        <button class="pp5-vtab" data-i="${h}" style="${m(h===0)}">${l.label}</button>
      `).join("")}
      ${o?'<span id="pp5-v-edit-hint" style="display:none;color:#fbbf24;font-size:12px;margin-left:8px;white-space:nowrap;">กำลังแก้ไข — คลิกข้อความในหน้าเพื่อพิมพ์ทับได้เลย (ไม่กระทบข้อมูลจริงในระบบ)</span>':""}
    </div>
    <div style="flex:1;overflow:auto;display:flex;justify-content:center;align-items:flex-start;padding:20px;">
      <iframe id="pp5-iframe" style="border:none;box-shadow:0 4px 32px rgba(0,0,0,.5);background:#fff;width:210mm;height:297mm;" scrolling="no"></iframe>
    </div>`,document.body.appendChild(r);const w=r.querySelector("#pp5-iframe"),p=[...r.querySelectorAll(".pp5-vtab")],y=r.querySelector("#pp5-v-edit"),_=r.querySelector("#pp5-v-edit-hint");let b=null,S=!1;function R(l){return e[l]??s[l].fn()}function M(){var l;if(!(b==null||s[b].all))try{const h=(l=w.contentDocument)==null?void 0:l.body;h&&(e[b]=h.innerHTML)}catch{}}function C(l){var h;if(S=l&&o&&b!=null&&!s[b].all,y){const c=b!=null&&s[b].all;y.style.background=S?"#16a34a":"#f59e0b",y.textContent=S?"✅ เสร็จแล้ว":"✏️ แก้ไขข้อความ",y.title=c?'กดเพื่อไปหน้าปกแล้วเริ่มแก้ไข (แท็บ "ดูทั้งหมด" แก้ไขตรงๆ ไม่ได้)':"",y.style.opacity=c?"0.7":"1"}_&&(_.style.display=S?"inline":"none");try{const c=(h=w.contentDocument)==null?void 0:h.body;c&&(c.contentEditable=S?"true":"false",c.style.outline=S?"2px dashed #f59e0b":"none",c.style.outlineOffset=S?"-2px":"0")}catch{}}function A(l){M(),b=l,p.forEach((x,D)=>{D===l?(x.style.background="#2563eb",x.style.color="#fff"):(x.style.background="#4b5563",x.style.color="#d1d5db")});const h=s[l];let c,f;h.all?(c=Ct(t,"",i.map(R)),f="3000mm"):(c=Xe(R(l)),f=(n?[2,3]:[3,4]).includes(l)?"900mm":"297mm"),w.style.height=f;const v=w.contentDocument;v.open(),v.write(c),v.close(),C(!1)}A(0),p.forEach((l,h)=>l.addEventListener("click",()=>A(h))),r.querySelector("#pp5-v-close").addEventListener("click",()=>r.remove()),y==null||y.addEventListener("click",()=>{var l;if((l=s[b])!=null&&l.all){A(1),C(!0);return}C(!S)}),r.querySelector("#pp5-v-print").addEventListener("click",()=>{if(M(),s[b].all){const l=`ปพ5_${t.ms.subject_code??""}_${nt(t.cls.class_name)}`;Rt(Ct(t,l,i.map(R)),{autoprint:!0});return}w.contentWindow.focus(),w.contentWindow.print()}),r.querySelector("#pp5-v-printall").addEventListener("click",()=>{M();const l=`ปพ5_${t.ms.subject_code??""}_${nt(t.cls.class_name)}`,h=Ct(t,l,i.map(R));Rt(h,{autoprint:!0})})}async function Kt(t){_t("กำลังโหลดข้อมูลเอกสาร...","info");try{const n=await Re(t);Ke(n);for(const s of n.docWarnings??[])_t(s,"warning")}catch(n){console.error("[pp5-doc]",n),_t("โหลดเอกสารไม่สำเร็จ: "+ve(n),"error")}}function Je(t){var s;(s=document.getElementById("pp5-course-modal"))==null||s.remove();const n=document.createElement("div");n.id="pp5-course-modal",n.className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50 p-4",n.innerHTML=`
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
      <h3 class="font-bold text-gray-800 mb-1 text-base">📄 เปิด ปพ.5</h3>
      <p class="text-xs text-gray-400 mb-4">เลือกห้องที่ต้องการดู</p>
      <div class="space-y-2 mb-5">
        ${t.map(i=>`
        <label class="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
          <input type="radio" name="pp5-cls" class="w-4 h-4 accent-indigo-600" value="${i.id}" />
          <span class="text-sm text-gray-700">${a(nt(i.class_name))}</span>
        </label>`).join("")}
      </div>
      <div class="flex gap-2">
        <button id="pp5-cancel" class="flex-1 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">ยกเลิก</button>
        <button id="pp5-open-btn" class="flex-1 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700">เปิด</button>
      </div>
    </div>`,document.body.appendChild(n),n.querySelector("#pp5-cancel").addEventListener("click",()=>n.remove()),n.querySelector("#pp5-open-btn").addEventListener("click",async()=>{const i=n.querySelector('input[name="pp5-cls"]:checked');if(!i){_t("กรุณาเลือกห้อง","warning");return}n.remove(),await Kt(parseInt(i.value))}),n.addEventListener("click",i=>{i.target===n&&n.remove()})}const is=Object.freeze(Object.defineProperty({__proto__:null,openPP5CourseModal:Je,openPP5Doc:Kt},Symbol.toStringTag,{value:"Module"}));export{Ce as a,Kt as b,ke as c,je as f,Se as i,Je as o,is as p,ls as r};
