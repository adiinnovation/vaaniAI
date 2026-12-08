const VaaniSpeech = (() => {
  function speak(text,lang,rate=1){
    if(!("speechSynthesis" in window)){showToast("Text-to-speech is not supported in this browser.");return}
    if(!text?.trim()) return;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text); u.lang=lang==="ml"?"ml-IN":"en-IN"; u.rate=Number(rate)||1;
    const voices=speechSynthesis.getVoices();
    const match=voices.find(v=>v.lang.toLowerCase().startsWith(lang==="ml"?"ml":"en"));
    if(match)u.voice=match;
    speechSynthesis.speak(u);
  }
  function stop(){if("speechSynthesis" in window)speechSynthesis.cancel()}
  return {speak,stop};
})();