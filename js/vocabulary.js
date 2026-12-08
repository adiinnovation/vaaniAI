let vaaniWordBank=[];
const vaaniMeaningCache={};
async function initWordBank(){
  const list=document.getElementById("vocabLibraryList");if(!list)return;
  try{
    const res=await fetch("./data/vocabulary.json");vaaniWordBank=await res.json();
    const day=Math.floor(Date.now()/86400000)%vaaniWordBank.length;
    document.getElementById("dailyWord").textContent=vaaniWordBank[day];
    document.getElementById("vocabSearch").addEventListener("input",renderWordBank);
    document.getElementById("randomVocab").onclick=()=>showLibraryWord(vaaniWordBank[Math.floor(Math.random()*vaaniWordBank.length)]);
    renderWordBank();
  }catch{list.innerHTML='<p class="small text-danger">Word library could not be loaded. Please refresh the app.</p>'}
}
function renderWordBank(){
  const q=document.getElementById("vocabSearch").value.trim().toLowerCase();
  const filtered=vaaniWordBank.filter(w=>w.includes(q)).slice(0,80);
  const list=document.getElementById("vocabLibraryList");
  list.innerHTML=filtered.length?filtered.map(w=>`<button class="vocab-word-chip" data-word="${w}">${w}<i class="bi bi-chevron-right"></i></button>`).join(""):'<p class="small text-secondary">No matching word found.</p>';
  list.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>showLibraryWord(b.dataset.word));
}
async function showLibraryWord(word){
  const target=document.getElementById("vocabLibraryMeaning");target.textContent=`${word} — meaning is loading…`;
  try{
    if(!vaaniMeaningCache[word])vaaniMeaningCache[word]=await translateText(word,"en","ml");
    target.textContent=`${word} — ${vaaniMeaningCache[word]}`;
  }catch(e){target.textContent=`${word} — Meaning unavailable right now. ${e.message}`}
}
