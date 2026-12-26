const dateEl=document.getElementById("date"),dayEl=document.getElementById("day");
const now=new Date();dateEl.textContent=`${now.getMonth()+1}/${now.getDate()}`;
dayEl.textContent=["SUN","MON","TUE","WED","THU","FRI","SAT"][now.getDay()];
const dialog=document.getElementById("notice"),noticeText=document.getElementById("noticeText");
document.querySelectorAll("[data-placeholder]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();noticeText.textContent=`「${el.dataset.placeholder}」は、後からリンクや機能を追加できるようにしてあります。`;dialog.showModal()}));
document.getElementById("closeNotice").addEventListener("click",()=>dialog.close());
document.getElementById("settingsBtn").addEventListener("click",()=>{noticeText.textContent="設定やリンクの追加は、今後のアップデートで拡張できます。";dialog.showModal()});
const checks=[...document.querySelectorAll('.today-list input[type="checkbox"]')];
const count=checks.filter(x=>!x.checked).length;
document.getElementById("taskCount").textContent=`${count}件`;
checks.forEach(x=>x.addEventListener("change",()=>{document.getElementById("taskCount").textContent=`${checks.filter(c=>!c.checked).length}件`}));
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
