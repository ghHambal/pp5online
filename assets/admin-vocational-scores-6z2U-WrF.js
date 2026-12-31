import{b as m,aJ as x}from"./api-C0Nj2Cmh.js";import{a as c,g as o}from"./ui-CUsAEER3.js";import{d as r,a as i}from"./vocational-moral-ByXVxJ99.js";import"./supabase-BV-W2lsh.js";import"./supabase-errors-BniCCodr.js";import"./skill-groups-BY1NTbf4.js";async function v(){const l=document.getElementById("main-content");document.getElementById("page-title").textContent="จัดการคะแนน ปวช.";for(const e of document.querySelectorAll("[data-nav]")){const t=e.dataset.nav==="vocational-scores";e.classList.toggle("bg-indigo-800",t),e.classList.toggle("text-white",t),e.classList.toggle("text-indigo-200",!t)}const a=document.createElement("section");a.className="mx-auto max-w-3xl space-y-5",a.innerHTML='<p role="status" class="text-sm text-gray-500">กำลังโหลดการตั้งค่า…</p>',l.replaceChildren(a);try{const e=await m();a.innerHTML=`
      <div class="space-y-1">
        <h2 class="text-xl font-bold text-gray-900">คะแนนคุณธรรมในหน้าบันทึกคะแนน</h2>
        <p class="text-sm text-gray-600">เลือกกลุ่มวิชาที่ต้องการแสดงคะแนนความสะอาดและคะแนนละหมาดให้ครูผู้สอนเห็น</p>
      </div>
      <div class="divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
        ${Object.entries(r).map(([t,s])=>`
          <label class="flex cursor-pointer items-center justify-between gap-5 p-4 sm:p-5">
            <span>
              <span class="block font-semibold text-gray-900">${s.label}</span>
              <span class="mt-1 block text-sm text-gray-600">${t==="ACDMVOC"?"รวมคะแนนรายวิชาตามคะแนนเต็มที่ตั้งไว้ · ความสะอาด 15 · ละหมาด 5":"แสดงคะแนนจากระบบกลางเพื่อประกอบการพิจารณา โดยใช้เกณฑ์ตัดเกรดเดิม"}</span>
            </span>
            <span class="flex shrink-0 items-center gap-2 text-sm font-medium text-gray-700">
              <input type="checkbox" role="switch" class="h-5 w-5 accent-indigo-600" data-group="${t}"
                aria-label="แสดงคะแนนคุณธรรม ${s.label}" ${i(e,t)?"checked":""}>
              <span data-status>${i(e,t)?"แสดง":"ซ่อน"}</span>
            </span>
          </label>`).join("")}
      </div>
      <p class="text-sm text-gray-600">สวิตช์มีผลกับการแสดงคอลัมน์ในหน้าบันทึกคะแนน เกณฑ์คำนวณผลการเรียนของแต่ละกลุ่มใช้ตามเดิมเมื่อซ่อนคอลัมน์</p>`,a.querySelectorAll("[data-group]").forEach(t=>{t.addEventListener("change",async()=>{const s=t.checked,d=r[t.dataset.group],n=t.nextElementSibling;t.disabled=!0,n.textContent="กำลังบันทึก";try{await x(d.key,String(s)),c("บันทึกการแสดงคะแนนคุณธรรมแล้ว","success")}catch(p){t.checked=!s,c(o(p),"error")}finally{n.textContent=t.checked?"แสดง":"ซ่อน",t.disabled=!1}})})}catch(e){a.querySelector('[role="status"]').textContent=o(e)}}export{v as renderAdminVocationalScores};
