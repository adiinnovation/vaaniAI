let recognition=null, finalTranscript="";
function initVoice(){
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  const btn=document.getElementById("recordBtn"),stop=document.getElementById("stopRecord");
  if(!SpeechRecognition){btn.disabled=true;document.getElementById("voiceStatus").textContent="Speech recognition is not supported. Try Chrome on Android.";return}
  btn.addEventListener("click",()=>{
    if(recognition){try{recognition.stop()}catch{}}
    const lang=document.getElementById("voiceSource").value;
    recognition=new SpeechRecognition();recognition.lang=lang==="ml"?"ml-IN":"en-IN";recognition.interimResults=true;recognition.continuous=false;
    finalTranscript="";document.getElementById("transcriptText").textContent="Listening...";
    recognition.onstart=()=>{btn.classList.add("recording");document.getElementById("voiceStatus").textContent="Listening… speak now";stop.disabled=false};
    recognition.onresult=e=>{let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const t=e.results[i][0].transcript;if(e.results[i].isFinal)finalTranscript+=t;else interim+=t}document.getElementById("transcriptText").textContent=finalTranscript+interim};
    recognition.onerror=e=>{document.getElementById("voiceStatus").textContent=e.error==="not-allowed"?"Microphone permission was denied.":"Could not recognize speech. Please try again.";btn.classList.remove("recording");stop.disabled=true};
    recognition.onend=()=>{btn.classList.remove("recording");stop.disabled=true;document.getElementById("voiceStatus").textContent=finalTranscript?"Speech captured. Ready to translate.":"Tap the microphone to try again.";document.getElementById("translateTranscript").disabled=!finalTranscript.trim()};
    try{recognition.start()}catch(err){showToast("Could not start microphone: "+err.message)}
  });
  stop.addEventListener("click",()=>{if(recognition)recognition.stop()});
  document.getElementById("voiceSwap").addEventListener("click",()=>{const s=document.getElementById("voiceSource");s.value=s.value==="en"?"ml":"en";updateVoiceTarget()});
  document.getElementById("voiceSource").addEventListener("change",updateVoiceTarget);
  document.getElementById("translateTranscript").addEventListener("click",async()=>{
    const from=document.getElementById("voiceSource").value,to=from==="en"?"ml":"en";
    try{setBusy("translateTranscript",true);const translated=await translateText(finalTranscript,from,to);document.getElementById("voiceTranslation").textContent=translated;document.getElementById("voiceTranslation").classList.remove("muted");document.getElementById("speakVoiceTranslation").disabled=false;VaaniHistory.add(finalTranscript,translated,from,to);renderHistory();showToast("Voice translation completed.")}catch(e){showToast(e.message)}finally{setBusy("translateTranscript",false)}
  });
  document.getElementById("speakVoiceTranslation").addEventListener("click",()=>VaaniSpeech.speak(document.getElementById("voiceTranslation").textContent,document.getElementById("voiceSource").value==="en"?"ml":"en"));
}
function updateVoiceTarget(){const en=document.getElementById("voiceSource").value==="en";document.getElementById("voiceTargetLabel").textContent=en?"മലയാളം · Malayalam":"English"}
