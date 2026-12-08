async function runOCR(image){
  if(!window.Tesseract)throw new Error("OCR library did not load. Check your internet connection.");
  const progress=document.getElementById("ocrProgress"),bar=document.getElementById("ocrProgressBar"),label=document.getElementById("ocrProgressLabel");
  progress.hidden=false;label.textContent="Loading OCR language data…";bar.style.width="5%";
  // eng+mal enables both English and Malayalam. First run downloads language data.
  const result=await Tesseract.recognize(image,"eng+mal",{logger:m=>{if(m.status){label.textContent=m.status;bar.style.width=Math.round((m.progress||0)*100)+"%"}}});
  progress.hidden=true;return result.data.text.trim();
}