async function convertManglishText(text){
  const clean=(text||"").trim(); if(!clean)throw new Error("Please type something in Manglish first.");
  const url=new URL("https://inputtools.google.com/request");
  url.searchParams.set("text",clean);url.searchParams.set("itc","ml-t-i0-und");
  url.searchParams.set("num","5");url.searchParams.set("cp","0");url.searchParams.set("cs","1");
  url.searchParams.set("ie","utf-8");url.searchParams.set("oe","utf-8");
  const response=await fetch(url.toString()); if(!response.ok)throw new Error("Manglish service is unavailable. Check your internet connection.");
  const data=await response.json();
  if(data[0]!=="SUCCESS")throw new Error("Could not convert this text. Try another spelling.");
  const candidates=data[1]||[];
  return candidates.map(row=>row[1]?.[0]).filter(Boolean).join(" ");
}
function initManglish(){
  const input=document.getElementById("manglishInput");if(!input)return;
  const output=document.getElementById("manglishOutput"),status=document.getElementById("manglishStatus");
  document.getElementById("convertManglish").onclick=async()=>{
    try{setBusy("convertManglish",true);status.textContent="Converting…";const result=await convertManglishText(input.value);output.textContent=result||"No suggestion";status.textContent="Converted";}
    catch(e){status.textContent="Could not convert";showToast(e.message)}
    finally{setBusy("convertManglish",false)}
  };
  document.getElementById("clearManglish").onclick=()=>{input.value="";output.textContent="മലയാളം ഇവിടെ കാണിക്കും";status.textContent="Ready"};
  document.getElementById("copyManglish").onclick=()=>copyText(output.textContent);
  document.getElementById("speakManglish").onclick=()=>VaaniSpeech.speak(output.textContent,"ml");
  document.getElementById("useManglish").onclick=()=>{document.getElementById("sourceLang").value="ml";document.getElementById("targetLang").value="en";document.getElementById("sourceText").value=output.textContent;document.getElementById("sourceText").dispatchEvent(new Event("input"));window.navigate("translate")};
}
