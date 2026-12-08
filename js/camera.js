let cameraStream=null,selectedImage=null;
function initCamera(){
  const video=document.getElementById("cameraVideo"),placeholder=document.getElementById("cameraPlaceholder"),preview=document.getElementById("previewImage");
  document.getElementById("openCamera").addEventListener("click",async()=>{
    if(!navigator.mediaDevices?.getUserMedia){showToast("Camera is not available. Use image upload instead.");return}
    try{cameraStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});video.srcObject=cameraStream;video.hidden=false;preview.hidden=true;placeholder.hidden=true;document.getElementById("capturePhoto").disabled=false;document.getElementById("stopCamera").disabled=false;selectedImage=null}
    catch(e){showToast("Camera permission or device error: "+e.message)}
  });
  document.getElementById("stopCamera").addEventListener("click",stopCamera);
  document.getElementById("capturePhoto").addEventListener("click",()=>{
    if(!cameraStream)return;const canvas=document.getElementById("captureCanvas");canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.getContext("2d").drawImage(video,0,0);selectedImage=canvas.toDataURL("image/jpeg",.92);preview.src=selectedImage;preview.hidden=false;video.hidden=true;stopCamera();document.getElementById("extractText").disabled=false;
  });
  document.getElementById("imageUpload").addEventListener("change",e=>{
    const file=e.target.files?.[0];if(!file)return;if(!file.type.startsWith("image/")){showToast("Please choose an image file.");return}
    selectedImage=file;const url=URL.createObjectURL(file);preview.src=url;preview.hidden=false;video.hidden=true;placeholder.hidden=true;stopCamera();document.getElementById("extractText").disabled=false;
  });
  document.getElementById("extractText").addEventListener("click",async()=>{
    if(!selectedImage)return;
    try{document.getElementById("ocrStatus").textContent="Reading page…";document.getElementById("extractText").disabled=true;const text=await runOCR(selectedImage);document.getElementById("ocrText").value=text;document.getElementById("ocrStatus").textContent=text?"Text extracted":"No text found";if(!text)showToast("No text detected. Try a clearer image.");}
    catch(e){showToast(e.message);document.getElementById("ocrStatus").textContent="OCR error"}finally{document.getElementById("extractText").disabled=false}
  });
  document.getElementById("translateOcr").addEventListener("click",async()=>{
    const text=document.getElementById("ocrText").value.trim();if(!text){showToast("Capture or upload a page and extract text first.");return}
    try{setBusy("translateOcr",true);const from=detectLanguage(text),to=from==="ml"?"en":"ml";const translated=await translateText(text,from,to);document.getElementById("ocrTranslation").textContent=translated;document.getElementById("ocrTranslation").dataset.lang=to;VaaniHistory.add(text,translated,from,to);renderHistory();showToast("Page translated.")}catch(e){showToast(e.message)}finally{setBusy("translateOcr",false)}
  });
  document.getElementById("copyOcr").addEventListener("click",()=>copyText(document.getElementById("ocrTranslation").textContent));
  document.getElementById("speakOcr").addEventListener("click",()=>VaaniSpeech.speak(document.getElementById("ocrTranslation").textContent,document.getElementById("ocrTranslation").dataset.lang||"ml"));
  document.getElementById("saveOcr").addEventListener("click",()=>{const a=document.getElementById("ocrText").value,b=document.getElementById("ocrTranslation").textContent;if(a&&b&&b!=="Your page translation will appear here."){VaaniHistory.add(a,b,detectLanguage(a),document.getElementById("ocrTranslation").dataset.lang||"ml",true);renderHistory();showToast("Saved to favourites.")}});
}
function stopCamera(){if(cameraStream){cameraStream.getTracks().forEach(t=>t.stop());cameraStream=null}document.getElementById("cameraVideo").srcObject=null;document.getElementById("cameraVideo").hidden=true;document.getElementById("capturePhoto").disabled=true;document.getElementById("stopCamera").disabled=true}
function detectLanguage(text){return /[\u0D00-\u0D7F]/.test(text)?"ml":"en"}
