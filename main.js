// ===== ส่วนที่ใช้ร่วมกันทุกหน้า: Navbar, Footer, Modal, Lightbox, กรองผลงาน, ฟอร์ม =====
const pages=[["index.html","หน้าแรก"],["about.html","ประวัติ"],["projects.html","ผลงาน"],["activities.html","กิจกรรม/เกียรติบัตร"],["contact.html","ติดต่อ"]];
const cur=location.pathname.split("/").pop()||"index.html";
const links=(c)=>pages.map(([h,t])=>`<a href="${h}" class="${c} ${h===cur?"text-gold border-b-2 border-gold":"text-white/80 hover:text-white"} py-1">${t}</a>`).join("");
document.getElementById("nav").innerHTML=`<header class="bg-navy sticky top-0 z-40 shadow"><nav class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<a href="index.html" class="font-head text-white text-lg">ณัฐนันท์ ใจดี</a>
<div class="hidden md:flex gap-6 text-sm">${links("")}</div>
<button id="burger" class="md:hidden text-white text-2xl" aria-label="เมนู">☰</button></nav>
<div id="mobmenu" class="hidden md:hidden flex-col gap-3 px-4 pb-4 text-sm">${links("block")}</div></header>`;
document.getElementById("burger").onclick=()=>{const m=document.getElementById("mobmenu");m.classList.toggle("hidden");m.classList.toggle("flex")};
document.getElementById("foot").innerHTML=`<footer class="bg-navy text-white/70 mt-16"><div class="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between gap-4 text-sm">
<div><p class="font-head text-white">ณัฐนันท์ ใจดี</p><p>นักเรียนชั้น ม.6 โรงเรียนสาธิตวิทยา | เป้าหมาย: วิศวกรรมศาสตร์ สาขาวิศวกรรมคอมพิวเตอร์</p></div>
<div class="flex flex-wrap gap-4">${links("")}</div></div><p class="text-center text-xs pb-6">© 2026 Student Portfolio (TCAS รอบ Portfolio)</p></footer>`;
// รูปที่โหลดไม่ได้ จะแสดงภาพสำรองแทน (ไม่มีรูปแตก)
const fb="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#e8eef7"/><text x="50%" y="50%" fill="#14284b" font-size="28" text-anchor="middle">รูปภาพตัวอย่าง</text></svg>');
document.querySelectorAll("img").forEach(i=>i.addEventListener("error",()=>{if(i.src!==fb)i.src=fb}));
// Modal + Lightbox
const ov=document.createElement("div");ov.className="fixed inset-0 z-50 hidden items-center justify-center bg-black/80 p-4";
ov.innerHTML='<div id="box" class="bg-white rounded-lg max-w-3xl w-full max-h-full overflow-auto relative"></div>';document.body.appendChild(ov);
const box=ov.firstChild,close=()=>{ov.classList.add("hidden");ov.classList.remove("flex")},open=h=>{box.innerHTML=`<button class="absolute top-2 right-3 text-3xl text-white bg-black/40 rounded-full w-10 h-10 leading-none" aria-label="ปิด" onclick="this.closest('#box').parentNode.click()">×</button>`+h;ov.classList.remove("hidden");ov.classList.add("flex")};
ov.addEventListener("click",e=>{if(e.target===ov||e.target.closest("button"))close()});
document.addEventListener("keydown",e=>e.key==="Escape"&&close());
document.querySelectorAll("[data-modal]").forEach(c=>c.addEventListener("click",()=>{const m=c.closest("[data-title]");
open(`<img src="${m.querySelector("img").src}" alt="" class="w-full aspect-video object-cover"><div class="p-6"><span class="text-xs bg-sky text-navy rounded px-2 py-1">${m.dataset.tag}</span><h3 class="font-head text-2xl text-navy mt-3">${m.dataset.title}</h3><p class="mt-3 leading-7">${m.dataset.desc}</p></div>`)}));
document.querySelectorAll("img.zoom").forEach(i=>{i.classList.add("cursor-zoom-in");i.addEventListener("click",()=>open(`<img src="${i.src}" alt="${i.alt}" class="w-full max-h-[85vh] object-contain bg-black"><p class="p-3 text-center text-sm">${i.alt}</p>`))});
// กรองผลงาน
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
document.querySelectorAll("[data-filter]").forEach(x=>{x.classList.remove("bg-navy","text-white");x.classList.add("bg-sky","text-navy")});
b.classList.add("bg-navy","text-white");b.classList.remove("bg-sky","text-navy");
document.querySelectorAll("[data-cat]").forEach(c=>c.classList.toggle("hidden",b.dataset.filter!=="all"&&c.dataset.cat!==b.dataset.filter))}));
// ฟอร์มติดต่อ (สาธิต: ยังไม่ส่งข้อมูลจริง)
const f=document.getElementById("cform");if(f)f.addEventListener("submit",e=>{e.preventDefault();f.innerHTML='<p class="text-navy font-head text-xl py-10 text-center">ส่งข้อความแล้ว ขอบคุณที่ติดต่อมาค่ะ</p>'});
