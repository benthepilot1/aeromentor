const taskA = {
  knowledge: [
    ["PA.I.A.K1","Certification requirements, recent flight experience, and recordkeeping."],
    ["PA.I.A.K2","Privileges and limitations."],
    ["PA.I.A.K3","Medical certificates: class, expiration, privileges, temporary disqualifications."],
    ["PA.I.A.K4","Documents required to exercise private pilot privileges."],
    ["PA.I.A.K5","Part 68 BasicMed privileges and limitations."]
  ],
  risk: [
    ["PA.I.A.R1","Proficiency versus currency."],
    ["PA.I.A.R2","Flying unfamiliar aircraft or operating with unfamiliar flight display systems and avionics."]
  ],
  skill: [
    ["PA.I.A.S1","Apply requirements to act as pilot-in-command (PIC) under Visual Flight Rules (VFR) in a scenario given by the evaluator."]
  ],
  questions: [
    ["PA.I.A.K1","What are the requirements for a person to be eligible for a private pilot certificate, and what recent flight experience must a pilot maintain to carry passengers?"],
    ["PA.I.A.K2","What privileges does a private pilot certificate provide, and what limitations apply to receiving compensation or hire?"],
    ["PA.I.A.K3","Explain the medical-certificate options applicable to a private pilot, including duration, privileges, and circumstances that may temporarily make a pilot ineligible to fly."],
    ["PA.I.A.K4","What documents must you have available when exercising private pilot privileges?"],
    ["PA.I.A.K5","What is BasicMed, and what privileges and limitations apply to a pilot operating under it?"],
    ["PA.I.A.R1","A pilot is legally current but has not flown in several months. How would you assess proficiency versus currency before deciding to fly?"],
    ["PA.I.A.R2","You are assigned an unfamiliar airplane with a different glass-cockpit layout. What risks would you identify, and how would you mitigate them?"],
    ["PA.I.A.S1","I will give you a VFR scenario. Explain whether you may act as PIC, identify the requirements that apply, and describe how you would verify that you meet them."]
  ]
};

function renderElements(target, items){
  document.getElementById(target).innerHTML = items.map(([code,desc])=>`<div class="element"><span class="code">${code}</span><p>${desc}</p></div>`).join("");
}
renderElements("knowledge-list",taskA.knowledge);
renderElements("risk-list",taskA.risk);
renderElements("skill-list",taskA.skill);
document.getElementById("practice-questions").innerHTML = taskA.questions.map(([code,q],i)=>`<div class="question"><div class="question-head"><b>Practice question ${i+1}</b><span>${code}</span></div><p>${q}</p></div>`).join("");

function getHistory(){try{return JSON.parse(localStorage.getItem("aeromentor-history")||"[]")}catch(e){return []}}
function saveHistory(h){localStorage.setItem("aeromentor-history",JSON.stringify(h))}
function refreshProgress(){
  const h=getHistory();
  ["dash-attempts","progress-attempts"].forEach(id=>document.getElementById(id).textContent=h.length);
  const box=document.getElementById("history");
  box.innerHTML=h.length?h.slice().reverse().map(item=>`<div class="history-item"><b>${item.question}</b><p>${escapeHtml(item.answer)}</p><small>${item.date}</small></div>`).join(""):'<div class="empty">No practice attempts yet. Submit an answer in AI Examiner to start tracking your activity.</div>';
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===id));
  if(id==="progress")refreshProgress();
  window.scrollTo(0,0);
}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
const examElement = document.getElementById("exam-element");
const examCode = document.getElementById("exam-code");
const examQuestionText = document.getElementById("exam-question-text");

function updateExamQuestion() {
  const selectedCode = examElement.value;
  const selectedQuestion = taskA.questions.find(([code]) => code === selectedCode);

  if (!selectedQuestion) return;

  examCode.textContent = selectedCode;
  examQuestionText.textContent = selectedQuestion[1];
}

examElement.addEventListener("change", updateExamQuestion);
updateExamQuestion();

const answer = document.getElementById("answer");
answer.addEventListener("input",()=>document.getElementById("answer-count").textContent=answer.value.length+" characters");
document.getElementById("submit-answer").addEventListener("click",()=>{
  const value=answer.value.trim(), feedback=document.getElementById("submit-feedback");
  if(!value){feedback.textContent="Type an answer before saving.";return}
  const h=getHistory();const selected = taskA.questions.find(([code]) => code === examElement.value);

h.push({
  code: examElement.value,
  question: selected ? selected[1] : "Practice question",
  answer: value,
  date: new Date().toLocaleString()
});saveHistory(h);
  feedback.textContent="Practice answer saved on this device. AI grading is not connected yet.";
  answer.value="";document.getElementById("answer-count").textContent="0 characters";refreshProgress();
});
refreshProgress();