// Translation provider configuration. MyMemory is a public demo endpoint with usage limits.
// For production, replace this with your own backend proxy and a supported translation provider.
const TRANSLATION_CONFIG = {
  provider: "mymemory",
  endpoint: "https://api.mymemory.translated.net/get"
};
async function translateText(text,from,to){
  const clean=(text||"").trim(); if(!clean) throw new Error("Please enter some text to translate.");
  if(clean.length>5000) throw new Error("Please keep the text under 5,000 characters.");
  const url=new URL(TRANSLATION_CONFIG.endpoint);
  url.searchParams.set("q",clean);url.searchParams.set("langpair",`${from}|${to}`);
  const response=await fetch(url.toString());
  if(!response.ok)throw new Error("Translation service is unavailable. Please try again.");
  const data=await response.json();
  if(data.responseStatus && Number(data.responseStatus)!==200)throw new Error(data.responseDetails||"Translation failed.");
  const result=data.responseData?.translatedText;
  if(!result)throw new Error("No translation was returned. Try again with shorter text.");
  return decodeEntities(result);
}
function decodeEntities(value){const el=document.createElement("textarea");el.innerHTML=value;return el.value;}
