// Long-text translation: split into provider-friendly chunks. The provider's own
// account quota still applies; this removes the app's fixed input-length cap.
const TRANSLATION_CONFIG = { provider: "mymemory", endpoint: "https://api.mymemory.translated.net/get", chunkSize: 430 };
function splitForTranslation(text, limit=TRANSLATION_CONFIG.chunkSize){
  const parts=[]; let remaining=text.trim();
  while(remaining.length>limit){
    let cut=Math.max(remaining.lastIndexOf(". ",limit),remaining.lastIndexOf("! ",limit),remaining.lastIndexOf("? ",limit),remaining.lastIndexOf("\n",limit),remaining.lastIndexOf(" ",limit));
    if(cut<Math.floor(limit*.55)) cut=limit;
    parts.push(remaining.slice(0,cut).trim()); remaining=remaining.slice(cut).trim();
  }
  if(remaining)parts.push(remaining);
  return parts;
}
async function translateChunk(text,from,to){
  const url=new URL(TRANSLATION_CONFIG.endpoint);
  url.searchParams.set("q",text);url.searchParams.set("langpair",`${from}|${to}`);
  const response=await fetch(url.toString());
  if(!response.ok)throw new Error("Translation service is unavailable. Please try again.");
  const data=await response.json();
  if(data.responseStatus && Number(data.responseStatus)!==200)throw new Error(data.responseDetails||"The translation provider's usage limit may have been reached.");
  const result=data.responseData?.translatedText;
  if(!result)throw new Error("No translation was returned. Try again.");
  return decodeEntities(result);
}
async function translateText(text,from,to){
  const clean=(text||"").trim(); if(!clean) throw new Error("Please enter some text to translate.");
  const chunks=splitForTranslation(clean),translated=[];
  for(let i=0;i<chunks.length;i++){
    translated.push(await translateChunk(chunks[i],from,to));
    if(i<chunks.length-1) await new Promise(resolve=>setTimeout(resolve,250));
  }
  return translated.join(" ");
}
function decodeEntities(value){const el=document.createElement("textarea");el.innerHTML=value;return el.value;}
