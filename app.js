const LANGUAGES = [
  ["en","English","en-US"],["hi","हिंदी","hi-IN"],["mr","मराठी","mr-IN"],
  ["gu","ગુજરાતી","gu-IN"],["bn","বাংলা","bn-IN"],["ta","தமிழ்","ta-IN"],
  ["te","తెలుగు","te-IN"],["kn","ಕನ್ನಡ","kn-IN"],["ml","മലയാളം","ml-IN"],
  ["pa","ਪੰਜਾਬੀ","pa-IN"],["ur","اردو","ur-PK"],["es","Español","es-ES"],
  ["fr","Français","fr-FR"],["de","Deutsch","de-DE"],["ja","日本語","ja-JP"],
  ["ko","한국어","ko-KR"],["ar","العربية","ar-SA"],["it","Italiano","it-IT"]
];

// Starter lesson content. Add more entries using the same structure to expand any language.
const LESSONS = {
 en:[
  {word:"Hello",hi:"नमस्ते",mr:"नमस्कार",pron:"हेलो",sentence:"Hello, how are you?",shi:"नमस्ते, आप कैसे हैं?",smr:"नमस्कार, तुम्ही कसे आहात?"},
  {word:"Thank you",hi:"धन्यवाद",mr:"धन्यवाद",pron:"थैंक यू",sentence:"Thank you for your help.",shi:"आपकी मदद के लिए धन्यवाद।",smr:"तुमच्या मदतीबद्दल धन्यवाद."},
  {word:"Water",hi:"पानी",mr:"पाणी",pron:"वॉटर",sentence:"I need water.",shi:"मुझे पानी चाहिए।",smr:"मला पाणी हवे आहे."},
  {word:"Food",hi:"खाना",mr:"जेवण",pron:"फूड",sentence:"The food is tasty.",shi:"खाना स्वादिष्ट है।",smr:"जेवण चविष्ट आहे."},
  {word:"Good morning",hi:"सुप्रभात",mr:"शुभ सकाळ",pron:"गुड मॉर्निंग",sentence:"Good morning, friend.",shi:"सुप्रभात, दोस्त।",smr:"शुभ सकाळ, मित्रा."},
  {word:"Please",hi:"कृपया",mr:"कृपया",pron:"प्लीज़",sentence:"Please sit here.",shi:"कृपया यहाँ बैठिए।",smr:"कृपया इथे बसा."},
  {word:"Yes",hi:"हाँ",mr:"हो",pron:"येस",sentence:"Yes, I understand.",shi:"हाँ, मैं समझ गया।",smr:"हो, मला समजले."},
  {word:"No",hi:"नहीं",mr:"नाही",pron:"नो",sentence:"No, thank you.",shi:"नहीं, धन्यवाद।",smr:"नाही, धन्यवाद."}
 ],
 mr:[
  {word:"नमस्कार",hi:"नमस्ते",mr:"नमस्कार",pron:"नमस्कार",sentence:"तुम्ही कसे आहात?",shi:"आप कैसे हैं?",smr:"तुम्ही कसे आहात?"},
  {word:"पाणी",hi:"पानी",mr:"पाणी",pron:"पाणी",sentence:"मला पाणी हवे आहे.",shi:"मुझे पानी चाहिए।",smr:"मला पाणी हवे आहे."},
  {word:"धन्यवाद",hi:"धन्यवाद",mr:"धन्यवाद",pron:"धन्यवाद",sentence:"तुमचे आभार.",shi:"आपका धन्यवाद।",smr:"तुमचे आभार."},
  {word:"घर",hi:"घर",mr:"घर",pron:"घर",sentence:"माझे घर जवळ आहे.",shi:"मेरा घर पास है।",smr:"माझे घर जवळ आहे."}
 ]
};

const $ = id => document.getElementById(id);
const baseSelect = $("baseLanguage"), targetSelect = $("targetLanguage");
let currentTab = "learn", quizIndex = 0, quizScore = 0, quizAnswered = false;
let completed = JSON.parse(localStorage.getItem("bs_completed") || "[]");
let saved = JSON.parse(localStorage.getItem("bs_saved") || "[]");
let streak = Number(localStorage.getItem("bs_streak") || 0);

LANGUAGES.forEach(([code,name]) => {
  if(code==="hi" || code==="mr") return;
  const option=document.createElement("option"); option.value=code; option.textContent=name; targetSelect.appendChild(option);
});
targetSelect.value=localStorage.getItem("bs_target") || "en";
baseSelect.value=localStorage.getItem("bs_base") || "hi";
$("streak").textContent=streak;

function languageName(code){return (LANGUAGES.find(x=>x[0]===code)||[])[1]||code;}
function lessons(){return LESSONS[targetSelect.value] || LESSONS.en;}
function meaning(item){return baseSelect.value==="mr" ? item.mr : item.hi;}
function keyFor(item){return targetSelect.value+"|"+item.word;}
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800);}
function saveState(){localStorage.setItem("bs_completed",JSON.stringify(completed));localStorage.setItem("bs_saved",JSON.stringify(saved));}
function updateProgress(){
 const total=lessons().length, done=lessons().filter(x=>completed.includes(keyFor(x))).length;
 const pct=total?Math.round(done/total*100):0;
 $("progressBar").style.width=pct+"%";$("progressText").textContent=pct+"% पूरा";
 $("progressDetail").textContent=done+" / "+total+" शब्दों का अभ्यास पूरा";
}
function renderLessons(){
 $("lessonList").innerHTML="";
 lessons().forEach((item,i)=>{
  const key=keyFor(item), isSaved=saved.includes(key), isDone=completed.includes(key);
  const card=document.createElement("article");card.className="word-card";
  card.innerHTML=`<div class="word-main"><strong>${escapeHTML(item.word)}</strong><div class="meaning">${escapeHTML(meaning(item))}</div><small>${baseSelect.value==="mr"?"उच्चार":"उच्चारण"}: ${escapeHTML(item.pron||item.word)}</small>${isDone?'<div class="learned">✓ अभ्यास पूरा</div>':''}<small class="sentence">${escapeHTML(item.sentence||"")}</small></div><div class="word-actions"><button class="round-btn" aria-label="आवाज सुनें" data-speak="${i}">🔊</button><button class="round-btn ${isSaved?'saved':''}" aria-label="सेव करें" data-save="${i}">${isSaved?'★':'☆'}</button></div>`;
  $("lessonList").appendChild(card);
 });
 $("lessonList").querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>speak(lessons()[Number(b.dataset.speak)].word,targetSelect.value));
 $("lessonList").querySelectorAll("[data-save]").forEach(b=>b.onclick=()=>toggleSave(lessons()[Number(b.dataset.save)]));
 $("lessonList").querySelectorAll(".word-card").forEach((card,i)=>card.addEventListener("click",e=>{
  if(e.target.closest("button"))return;
  const item=lessons()[i],key=keyFor(item);if(!completed.includes(key)){completed.push(key);saveState();updateProgress();card.querySelector(".word-main").insertAdjacentHTML("beforeend",'<div class="learned">✓ अभ्यास पूरा</div>');}
 }));
 updateProgress();
}
function toggleSave(item){const key=keyFor(item);saved=saved.includes(key)?saved.filter(x=>x!==key):[...saved,key];saveState();renderLessons();renderSaved();toast(saved.includes(key)?"शब्द सेव हो गया":"सेव सूची से हटाया");}
function renderSaved(){
 $("savedList").innerHTML="";const items=lessons().filter(x=>saved.includes(keyFor(x)));
 if(!items.length){$("savedList").innerHTML='<div class="about-card">अभी कोई शब्द सेव नहीं है। पाठ में ☆ दबाकर शब्द सेव करें।</div>';return;}
 items.forEach(item=>{const d=document.createElement("div");d.className="word-card";d.innerHTML=`<div class="word-main"><strong>${escapeHTML(item.word)}</strong><div class="meaning">${escapeHTML(meaning(item))}</div></div><button class="round-btn">🔊</button>`;d.querySelector("button").onclick=()=>speak(item.word,targetSelect.value);$("savedList").appendChild(d);});
}
function speak(textValue,lang){
 if(!("speechSynthesis" in window)){toast("इस डिवाइस में आवाज़ की सुविधा उपलब्ध नहीं है");return;}
 speechSynthesis.cancel();const utter=new SpeechSynthesisUtterance(textValue);utter.lang=(LANGUAGES.find(x=>x[0]===lang)||[])[2]||"en-US";utter.rate=.85;speechSynthesis.speak(utter);
}
function renderQuiz(){
 const area=$("quizArea"), data=lessons();
 if(quizIndex>=Math.min(5,data.length)){area.innerHTML=`<h3>क्विज़ पूरा हुआ! 🎉</h3><p>आपका स्कोर: <b>${quizScore} / ${Math.min(5,data.length)}</b></p><button class="primary" id="restartQuiz">फिर से खेलें</button>`;$("restartQuiz").onclick=()=>{quizIndex=0;quizScore=0;renderQuiz();};return;}
 const item=data[quizIndex];quizAnswered=false;
 const choices=[item,...data.filter(x=>x.word!==item.word).sort(()=>Math.random()-.5)].slice(0,4).sort(()=>Math.random()-.5);
 area.innerHTML=`<p class="eyebrow">प्रश्न ${quizIndex+1} / ${Math.min(5,data.length)}</p><h3>“${escapeHTML(meaning(item))}” का सही अर्थ/शब्द कौन सा है?</h3><div class="answers">${choices.map((x,i)=>`<button class="answer" data-choice="${i}">${escapeHTML(x.word)}</button>`).join("")}</div><div id="feedback" class="feedback"></div><button class="primary hidden" id="nextQuestion">अगला सवाल →</button>`;
 area.querySelectorAll("[data-choice]").forEach((b,i)=>b.onclick=()=>{
  if(quizAnswered)return;quizAnswered=true;const correct=choices[i].word===item.word;
  if(correct)quizScore++;$("feedback").textContent=correct?"बिल्कुल सही! 🎉":"सही जवाब: "+item.word;
  $("feedback").style.color=correct?"#16a34a":"#dc2626";area.querySelectorAll(".answer").forEach((x,j)=>x.disabled=true);$("nextQuestion").classList.remove("hidden");
 });
 $("nextQuestion").onclick=()=>{quizIndex++;renderQuiz();};
}
function escapeHTML(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showTab(tab){
 currentTab=tab;["learn","quiz","saved","about"].forEach(t=>$(t+"View").classList.toggle("hidden",t!==tab));
 document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("selected",b.dataset.tab===tab));
 if(tab==="quiz")renderQuiz();if(tab==="saved")renderSaved();
}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
baseSelect.onchange=()=>{localStorage.setItem("bs_base",baseSelect.value);renderLessons();renderSaved();};
targetSelect.onchange=()=>{localStorage.setItem("bs_target",targetSelect.value);quizIndex=0;quizScore=0;renderLessons();renderSaved();if(currentTab==="quiz")renderQuiz();};
renderLessons();renderSaved();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
