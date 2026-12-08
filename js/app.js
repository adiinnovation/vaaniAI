function showToast(message){document.getElementById("toastMessage").textContent=message;bootstrap.Toast.getOrCreateInstance(document.getElementById("appToast"),{delay:3200}).show()}
function setBusy(id,busy){const el=document.getElementById(id);if(!el)return;el.disabled=busy;if(busy){el.dataset.old=el.innerHTML;el.innerHTML='<span class="spinner-border spinner-border-sm me-2"></span>Working…'}else if(el.dataset.old){el.innerHTML=el.dataset.old}}
async function copyText(text){if(!text||text==="Your translation will appear here."){showToast("There is no text to copy.");return}try{await navigator.clipboard.writeText(text);showToast("Copied to clipboard.")}catch{showToast("Clipboard access is unavailable in this browser.")}}
function renderHistory(filter="all"){
  const root=document.getElementById("historyList"),items=VaaniHistory.all().filter(x=>filter==="all"||x.favourite);
  if(!items.length){root.innerHTML='<div class="empty-state"><i class="bi bi-journal-text"></i><strong>No translations yet</strong><span>Your translations will appear here.</span></div>';return}
  root.innerHTML=items.map(x=>`<article class="history-item"><div><div class="history-meta">${x.from.toUpperCase()} → ${x.to.toUpperCase()} · ${new Date(x.createdAt).toLocaleString()}</div><p class="history-original"></p><p class="history-translation ml-text"></p></div><div class="history-actions"><button data-fav="${x.id}" title="Favourite"><i class="bi ${x.favourite?"bi-bookmark-heart-fill":"bi-bookmark"}"></i></button><button data-copy="${x.id}" title="Copy"><i class="bi bi-copy"></i></button></div></article>`).join("");
  [...root.querySelectorAll(".history-item")].forEach((el,i)=>{el.querySelector(".history-original").textContent=items[i].original;el.querySelector(".history-translation").textContent=items[i].translated});
  root.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{VaaniHistory.toggle(b.dataset.fav);renderHistory(filter)});
  root.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{const x=items.find(v=>v.id===b.dataset.copy);copyText(x.original+"\n\n"+x.translated)});
}
function detectLanguage(text){return /[\u0D00-\u0D7F]/.test(text)?"ml":"en"}
function initApp(){
  const yearEl=document.getElementById("footerYear");if(yearEl)yearEl.textContent=new Date().getFullYear();
  document.querySelectorAll("[data-page]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();navigate(el.dataset.page)}));
  function navigate(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));if(page==="history")renderHistory();window.scrollTo({top:0,behavior:"smooth"})}
  window.navigate=navigate;
  document.getElementById("themeToggle").onclick=()=>{document.body.classList.toggle("dark-mode");document.getElementById("themeToggle").innerHTML=document.body.classList.contains("dark-mode")?'<i class="bi bi-sun"></i>':'<i class="bi bi-moon-stars"></i>';localStorage.setItem("vaani-theme",document.body.classList.contains("dark-mode")?"dark":"light")};
  if(localStorage.getItem("vaani-theme")==="dark"){document.body.classList.add("dark-mode");document.getElementById("themeToggle").innerHTML='<i class="bi bi-sun"></i>'}
  const src=document.getElementById("sourceText"),out=document.getElementById("translatedText");
  src.addEventListener("input",()=>document.getElementById("charCount").textContent=src.value.length+" characters");
  document.getElementById("swapLanguages").onclick=()=>{const a=document.getElementById("sourceLang"),b=document.getElementById("targetLang");const v=a.value;a.value=b.value;b.value=v;const old=src.value;src.value=out.textContent==="Your translation will appear here."?"":out.textContent;out.textContent=old||"Your translation will appear here.";document.getElementById("charCount").textContent=src.value.length+" characters"};
  document.getElementById("translateBtn").onclick=async()=>{const from=document.getElementById("sourceLang").value,to=document.getElementById("targetLang").value;try{setBusy("translateBtn",true);document.getElementById("resultState").textContent="Translating…";const result=await translateText(src.value,from,to);out.textContent=result;out.classList.add("ml-text");document.getElementById("resultState").textContent="Translation ready";VaaniHistory.add(src.value,result,from,to);showToast("Translation completed.");}catch(e){document.getElementById("resultState").textContent="Could not translate";showToast(e.message)}finally{setBusy("translateBtn",false)}};
  document.getElementById("clearText").onclick=()=>{src.value="";out.textContent="Your translation will appear here.";document.getElementById("charCount").textContent="0 characters";document.getElementById("resultState").textContent="Waiting for text"};
  document.getElementById("pasteText").onclick=async()=>{try{src.value=await navigator.clipboard.readText();src.dispatchEvent(new Event("input"));}catch{showToast("Please paste using your device keyboard.")}};
  document.getElementById("copyResult").onclick=()=>copyText(out.textContent);
  document.getElementById("speakInput").onclick=()=>VaaniSpeech.speak(src.value,document.getElementById("sourceLang").value);
  document.getElementById("speakResult").onclick=()=>VaaniSpeech.speak(out.textContent,document.getElementById("targetLang").value);
  document.getElementById("saveFavourite").onclick=()=>{if(src.value.trim()&&out.textContent!=="Your translation will appear here."){VaaniHistory.add(src.value,out.textContent,document.getElementById("sourceLang").value,document.getElementById("targetLang").value,true);showToast("Added to favourites.");renderHistory()}else showToast("Translate some text first.")};
  document.querySelectorAll(".history-tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".history-tab").forEach(x=>x.classList.toggle("active",x===b));renderHistory(b.dataset.filter)});
  initVoice();initCamera();initLearning();initManglish();initWordBank();initInstallPrompt();
  if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./service-worker.js").catch(()=>{});
}
const words=[{word:"Grateful",pron:"/ˈɡreɪt.fəl/",meaning:"കൃതജ്ഞതയുള്ള",example:"I am grateful for your support.",options:["കൃതജ്ഞതയുള്ള","ദേഷ്യമുള്ള","വിശന്നിരിക്കുന്ന"],answer:0},{word:"Improve",pron:"/ɪmˈpruːv/",meaning:"മെച്ചപ്പെടുത്തുക",example:"I want to improve my English.",options:["മറക്കുക","മെച്ചപ്പെടുത്തുക","അടയ്ക്കുക"],answer:1},{word:"Confident",pron:"/ˈkɒn.fɪ.dənt/",meaning:"ആത്മവിശ്വാസമുള്ള",example:"Be confident when you speak.",options:["ആത്മവിശ്വാസമുള്ള","ക്ഷീണിച്ച","വിഷമമുള്ള"],answer:0},{word:"Opportunity",pron:"/ˌɒp.əˈtʃuː.nə.ti/",meaning:"അവസരം",example:"This is a great opportunity.",options:["ഉത്തരവാദിത്തം","അവസരം","വിജയം"],answer:1}];
let wordIndex=0;
function initLearning(){document.getElementById("nextWord").onclick=()=>{wordIndex=(wordIndex+1)%words.length;showWord()};document.getElementById("vocabListen").onclick=()=>VaaniSpeech.speak(words[wordIndex].word,"en");showWord()}
function showWord(){const w=words[wordIndex];document.getElementById("dailyWord").textContent=w.word;document.getElementById("dailyMeaning").textContent=w.meaning;document.getElementById("vocabWord").textContent=w.word;document.getElementById("vocabPronunciation").textContent=w.pron;document.getElementById("vocabMeaning").textContent=w.meaning;document.getElementById("vocabExample").textContent=w.example;document.getElementById("quizQuestion").textContent=`What does “${w.word}” mean?`;document.getElementById("quizFeedback").textContent="";document.getElementById("quizOptions").innerHTML=w.options.map((o,i)=>`<button class="quiz-option" data-answer="${i}">${o}</button>`).join("");document.querySelectorAll(".quiz-option").forEach(b=>b.onclick=()=>{const correct=Number(b.dataset.answer)===w.answer;document.querySelectorAll(".quiz-option").forEach(x=>x.disabled=true);b.classList.add(correct?"correct":"wrong");document.getElementById("quizFeedback").textContent=correct?"Correct! Well done.":"Not quite. The correct meaning is "+w.meaning+".";});}

let deferredInstallPrompt=null;
function initInstallPrompt(){
  const btn=document.getElementById("installAppBtn");if(!btn)return;
  window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredInstallPrompt=event;btn.hidden=false});
  window.addEventListener("appinstalled",()=>{deferredInstallPrompt=null;btn.innerHTML='<i class="bi bi-check-circle me-1"></i> App installed';btn.disabled=true;showToast("Vaani AI has been installed.")});
  const standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone;
  if(standalone){btn.innerHTML='<i class="bi bi-check-circle me-1"></i> Installed';btn.disabled=true}
  btn.onclick=async()=>{
    if(deferredInstallPrompt){deferredInstallPrompt.prompt();const choice=await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;if(choice.outcome==="accepted")showToast("Installing Vaani AI…");return}
    showToast("To install: open your browser menu and choose Install app or Add to Home Screen. Use HTTPS.");
  };
}
document.addEventListener("DOMContentLoaded",initApp);
