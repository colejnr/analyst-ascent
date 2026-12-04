/* Analyst Ascent: senior BA learning engine.
   Works standalone (GitHub Pages: localStorage, Web Speech, your own Claude API key)
   and inside Claude (db sync, Claude dictation/voice, Claude tutor). */
(function(){
"use strict";
const DAYS=(window.AA_DAYS||[]).slice().sort((a,b)=>a.d-b.d);
const BANK=window.AA_BANK||[];
const PHASES=[
 {id:"P1",name:"Operate like a senior",span:[1,5]},
 {id:"P2",name:"Stakeholders & discovery",span:[6,10]},
 {id:"P3",name:"Requirements & product",span:[11,17]},
 {id:"P4",name:"Process, data & integration",span:[18,23]},
 {id:"P5",name:"Delivery, quality & change",span:[24,27]},
 {id:"P6",name:"Value, AI & the senior interview",span:[28,30]}
];
const LEVELS=[[0,"Analyst"],[600,"Senior Analyst I"],[1500,"Senior Analyst II"],[2800,"Lead Analyst"],[4200,"Principal Analyst"]];
const XP={check:5,scen2:15,scen1:5,master:50,perfect:25,day:40,review:3,iv:30};
const STEPS=[["brief","Brief"],["learn","Learn"],["scenario","Scenario"],["mastery","Mastery"],["apply","Apply"],["interview","Interview"]];

/* ---------- utils ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>");
function md(arr){let h="",ul=false;(arr||[]).forEach(l=>{if(l.startsWith("• ")){if(!ul){h+="<ul>";ul=true}h+="<li>"+inline(l.slice(2))+"</li>"}else{if(ul){h+="</ul>";ul=false} h+=l.startsWith("## ")?"<h4>"+inline(l.slice(3))+"</h4>":"<p>"+inline(l)+"</p>"}}); if(ul)h+="</ul>"; return h}
const plain=arr=>(arr||[]).map(l=>l.replace(/^• |^## /,"").replace(/\*\*|`/g,"")).join("\n");
const pad=n=>String(n).padStart(2,"0");
const today=()=>new Date().toISOString().slice(0,10);
const addDays=(k,n)=>{const d=new Date(k+"T12:00:00");d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function seeded(a,seed){a=a.slice();let x=seed*9301+49297;for(let i=a.length-1;i>0;i--){x=(x*9301+49297)%233280;const j=Math.floor(x/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function toast(t){const e=document.createElement("div");e.className="toast";e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2400)}

/* ---------- state ---------- */
const LS="analyst-ascent-v2", KEYLS="analyst-ascent-apikey";
let S={xp:0,done:{},learn:{},scen:{},mastery:{},conf:{},notes:{},iv:{},ivScores:[],cards:{},active:[],settings:{free:false,rate:1}};
try{const r=localStorage.getItem(LS); if(r) S=Object.assign(S,JSON.parse(r))}catch(e){}
let DB=null,UID=null,SAMPLE=null,TTS=null,DICT=null,saveT=null,saving=false,pending=false;
function touch(){const t=today(); if(!S.active.includes(t)){S.active.push(t); S.active=S.active.slice(-200)}}
function save(){touch(); try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){} if(DB&&UID){clearTimeout(saveT);saveT=setTimeout(flush,800)} paintXP()}
async function flush(){if(saving){pending=true;return} saving=true; try{await DB.collection("data/users/"+UID).doc("progress").set({state:JSON.stringify(S),at:Date.now()})}catch(e){} saving=false; if(pending){pending=false;flush()}}
function addXP(n,why){S.xp+=n; save(); if(why)toast("+"+n+" XP · "+why)}
function level(){let cur=LEVELS[0],next=null;for(let i=0;i<LEVELS.length;i++){if(S.xp>=LEVELS[i][0]){cur=LEVELS[i];next=LEVELS[i+1]||null}} return {name:cur[1],floor:cur[0],next}}
function streak(){const set=new Set(S.active);let n=0,k=today();while(set.has(k)){n++;k=addDays(k,-1)}return n}
const doneCount=()=>DAYS.filter(x=>S.done[x.d]).length;
const unlocked=d=>S.settings.free||d===1||!!S.done[d-1];
const currentDay=()=>{for(const x of DAYS){if(!S.done[x.d])return x.d}return DAYS.length?DAYS[DAYS.length-1].d:1};
const getKey=()=>{try{return localStorage.getItem(KEYLS)||""}catch(e){return ""}};

/* ---------- spaced review (Leitner) ---------- */
const BOX=[0,1,3,7,14,30];
function cardId(d,kind,i){return d+":"+kind+":"+i}
function missCard(id){S.cards[id]={box:1,due:addDays(today(),1)}}
function hitCard(id){const c=S.cards[id]; if(!c)return; c.box=Math.min(5,c.box+1); c.due=addDays(today(),BOX[c.box])}
function getQ(id){const [d,kind,i]=id.split(":");const x=DAYS.find(z=>z.d===+d); if(!x)return null; if(kind==="m")return x.quiz[+i]; if(kind==="c")return x.sections[+i]&&x.sections[+i].check; return null}
const dueCards=()=>Object.keys(S.cards).filter(k=>S.cards[k].due<=today()&&getQ(k));

/* ---------- AI tutor ---------- */
let SDK=null;
const AI={
  ready(){return !!SAMPLE||!!getKey()},
  async ask({system,messages,onText,effort}){
    if(SAMPLE){
      const msgs=messages.map((m,i)=>i===0&&m.role==="user"?{role:"user",content:system+"\n\n---\n\n"+m.content}:m);
      const r=await SAMPLE(msgs,{onText:({text})=>onText&&onText(text),cache:false});
      return r.text;
    }
    const key=getKey(); if(!key) throw {friendly:"Add your Claude API key in Settings to use the tutor."};
    if(!SDK){ SDK=(await import("https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.11.0/+esm")).default }
    const client=new SDK({apiKey:key,dangerouslyAllowBrowser:true});
    let text="";
    try{
      const stream=client.beta.messages.stream({
        model:"claude-opus-5-5",max_tokens:4000,
        betas:["server-side-fallback-2026-07-01"],fallbacks:"default",
        output_config:{effort:effort||"low"},
        system,messages
      });
      stream.on("text",d=>{text+=d; onText&&onText(text)});
      const msg=await stream.finalMessage();
      if(msg.stop_reason==="refusal") throw {friendly:"The tutor declined that one. Try rephrasing the question."};
      if(msg.stop_reason==="max_tokens") text+="\n\n(Answer cut short. Ask it to continue.)";
      return text||msg.content.filter(b=>b.type==="text").map(b=>b.text).join("");
    }catch(e){
      if(e&&e.friendly) throw e;
      if(e instanceof SDK.AuthenticationError) throw {friendly:"Your API key was rejected. Check it in Settings."};
      if(e instanceof SDK.PermissionDeniedError) throw {friendly:"This API key doesn't have access to that model."};
      if(e instanceof SDK.RateLimitError) throw {friendly:"Rate limited. Wait a minute and try again."};
      if(e instanceof SDK.APIConnectionError) throw {friendly:"Couldn't reach the Claude API. Check your connection."};
      if(e instanceof SDK.APIError) throw {friendly:"The Claude API returned an error ("+(e.status||"unknown")+"). Try again shortly."};
      throw {friendly:"Something went wrong talking to the tutor."};
    }
  }
};
const TUTOR_SYS="You are a senior Business Analyst coach (15+ years across banking, insurance, public sector, healthcare and SaaS product teams). Your learner is training to work and interview at senior BA level (3-5 years experience equivalent). Be direct, specific and practical. Ground advice in recognised practice (BABOK v3, BCS, Scrum Guide, Kanban Guide, BPMN 2.0, DMN, SAFe, ISO 25010, WCAG 2.2, UK GDPR) and real delivery experience. Prefer concrete examples, sample wording and tables over theory. Plain text only: no markdown headings, no asterisks; use short paragraphs and hyphen bullets. Keep answers under 300 words unless asked for more.";
async function runAI(btn,out,opts){
  btn.disabled=true; const lbl=btn.textContent; btn.textContent="Thinking…"; out.hidden=false; out.classList.remove("err"); out.textContent="…";
  try{ const t=await AI.ask(Object.assign({onText:x=>{out.textContent=x}},opts)); out.textContent=t; btn.disabled=false; btn.textContent=lbl; return t }
  catch(e){ out.classList.add("err"); out.textContent=(e&&e.friendly)||"Couldn't get a response."; btn.disabled=false; btn.textContent=lbl; return null }
}

/* ---------- voice: dictation + narration ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const voiceAvailable=()=>!!DICT||!!SR;
function micFor(btn,ta){
  if(!voiceAvailable()){btn.hidden=true;return}
  btn.hidden=false; let rec=null,on=false,base="",offs=[];
  const stopUI=()=>{on=false;btn.classList.remove("rec");btn.textContent="🎙 Speak"};
  btn.onclick=()=>{
    if(on){ if(DICT){DICT.stop().catch(()=>{})} else if(rec){rec.stop()} stopUI(); return }
    base=ta.value?(ta.value.replace(/\s+$/,"")+" "):"";
    on=true; btn.classList.add("rec"); btn.textContent="■ Stop";
    if(DICT){
      let finals="";
      DICT.start().catch(e=>{stopUI(); toast(e&&e.code==="not_granted"?"Microphone not allowed":"Couldn't start dictation")});
      offs.forEach(f=>{try{f()}catch(e){}}); offs=[];
      offs.push(DICT.onPartial(({text})=>{ta.value=base+finals+text; ta.dispatchEvent(new Event("input"))}));
      offs.push(DICT.onFinal(({text})=>{finals+=text+" "; ta.value=base+finals; ta.dispatchEvent(new Event("input"))}));
      offs.push(DICT.onState(({state})=>{if(state==="idle")stopUI()}));
      return;
    }
    rec=new SR(); rec.lang="en-GB"; rec.continuous=true; rec.interimResults=true;
    let finals="";
    rec.onresult=e=>{let interim="";for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i]; if(r.isFinal)finals+=r[0].transcript.trim()+" "; else interim+=r[0].transcript} ta.value=base+finals+interim; ta.dispatchEvent(new Event("input"))};
    rec.onerror=e=>{if(e.error==="not-allowed")toast("Allow microphone access in your browser to dictate"); stopUI()};
    rec.onend=()=>{ if(on){ try{rec.start()}catch(e){stopUI()} } };
    try{rec.start()}catch(e){stopUI()}
  };
}
function webTTS(){
  if(!("speechSynthesis" in window))return null;
  const synth=window.speechSynthesis; let hs=[],cancelled=false;
  const pick=()=>{const v=synth.getVoices();return v.find(x=>/en-GB/i.test(x.lang)&&/natural|google|neural|daniel|serena|kate/i.test(x.name))||v.find(x=>/^en/i.test(x.lang))||null};
  return {
    onLine(fn){hs.push(fn);return ()=>{hs=hs.filter(h=>h!==fn)}},
    stop(){cancelled=true;synth.cancel()},
    speak(lines){cancelled=false;synth.cancel();const list=Array.isArray(lines)?lines:[{text:String(lines)}];
      return new Promise((res,rej)=>{let k=0;const next=()=>{if(cancelled){rej({code:"stopped"});return} if(k>=list.length){res();return}
        const ln=list[k],u=new SpeechSynthesisUtterance(ln.text),v=pick(); if(v)u.voice=v; u.rate=S.settings.rate||1;
        u.onstart=()=>hs.forEach(h=>{try{h({line:k,id:ln.id})}catch(e){}}); u.onend=()=>{k++;next()}; u.onerror=()=>{if(cancelled)rej({code:"stopped"});else{k++;next()}}; synth.speak(u)}; next()})}
  };
}
function speakText(btn,text){
  if(!TTS){btn.hidden=true;return}
  let playing=false;
  btn.onclick=async()=>{ if(playing){TTS.stop();playing=false;btn.textContent="🔊 Listen";return}
    playing=true; btn.textContent="■ Stop"; try{await TTS.speak([{text:text.slice(0,1900)}])}catch(e){} playing=false; btn.textContent="🔊 Listen" };
}

/* ---------- shell ---------- */
const app=$("#app");
function paintXP(){const L=level(); const el=$("#xpchip"); if(el) el.innerHTML=`<b>${esc(L.name)}</b> · ${S.xp} XP · 🔥${streak()}`; const b=$("#revbadge"); const n=dueCards().length; if(b){b.textContent=n; b.hidden=!n}}

function vHome(){
  const cd=currentDay(), dc=doneCount(), L=level(), due=dueCards().length;
  const pct=L.next?Math.round(100*(S.xp-L.floor)/(L.next[0]-L.floor)):100;
  const mAvg=(()=>{const v=Object.values(S.mastery);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):0})();
  const lanes=PHASES.map((p,pi)=>{
    const days=DAYS.filter(x=>x.d>=p.span[0]&&x.d<=p.span[1]);
    const nodes=days.map(x=>{const lk=!unlocked(x.d), st=(S.done[x.d]?" done":"")+(x.d===cd&&!S.done[x.d]?" now":"")+(lk?" locked":"");
      return x.gate?`<div class="node"><a class="gw${st}" href="#day-${x.d}" title="Day ${x.d} checkpoint: ${esc(x.t)}"><span>D${pad(x.d)}</span></a></div>`
                   :`<div class="node"><a class="task${st}" href="#day-${x.d}"><span class="mono">D-${pad(x.d)}</span><span class="t">${esc(x.t)}</span></a></div>`}).join("");
    return `<section class="lane"><div class="lanelabel"><span class="eyebrow">${p.id} · ${esc(p.name)}</span><span class="mono muted">Days ${p.span[0]}–${p.span[1]} · ${days.filter(x=>S.done[x.d]).length}/${days.length}</span></div><div class="flow">${pi===0?'<div class="node"><span class="ev">GO</span></div>':""}${nodes}${pi===PHASES.length-1?'<div class="node"><span class="ev end"></span></div>':""}</div></section>`}).join("");
  return `
  <section class="hero">
    <div><div class="eyebrow">30-day senior Business Analyst programme</div>
      <h1 style="margin-top:10px">Think, facilitate and decide like a senior BA.</h1>
      <p class="lead">Every day: a narrated brief, an in-depth lesson with understanding checks, a realistic scenario where you make the calls, a mastery gate (80% to unlock tomorrow), a job-grade deliverable, and a senior interview rep you can answer out loud.</p>
      <div class="row" style="margin-top:18px"><a class="btn pri" href="#day-${cd}">${dc===0?"Start Day 1":dc>=DAYS.length?"Review Day "+cd:"Continue Day "+cd}: ${esc((DAYS[cd-1]||{}).t||"")}</a><a class="btn" href="#interview">Senior mock interview</a></div>
    </div>
    <div class="stat">
      <div class="lvl"><b>${esc(L.name)}</b><span class="mono muted">${S.xp} XP${L.next?" · "+(L.next[0]-S.xp)+" to "+esc(L.next[1]):""}</span></div>
      <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <div class="kpis"><div><b>${dc}</b>/${DAYS.length} days mastered</div><div><b>${streak()}</b> day streak</div><div><b>${mAvg}%</b> avg mastery score</div><div><b>${due}</b> review cards due</div></div>
    </div>
  </section>
  ${due?`<div class="banner"><div><b>${due} review card${due>1?"s":""} due.</b> <span class="muted">Spaced review is how this sticks. Two minutes.</span></div><a class="btn pri sm" href="#review">Review now</a></div>`:""}
  ${!AI.ready()?`<div class="banner"><div><b>Turn on the AI tutor.</b> <span class="muted">It explains anything differently, reviews your deliverables and scores interview answers. Add your Claude API key in Settings.</span></div><button class="btn sm" data-open-settings>Open settings</button></div>`:""}
  <section style="display:grid;gap:12px">
    <div class="row between"><h2>The roadmap</h2><div class="legend"><span><i class="lg-task"></i>Study day</span><span><i class="lg-gw"></i>Checkpoint</span><span>Each day unlocks when the previous is mastered</span></div></div>
    ${lanes}
  </section>
  <section class="grid3">
    <div class="panel"><div class="eyebrow">How a day works</div><h3>Six stations</h3><p class="muted">Brief → Learn (with checks) → Scenario → Mastery (80% to pass) → Apply → Interview. Stations unlock in order so nothing gets skipped.</p></div>
    <div class="panel"><div class="eyebrow">How it sticks</div><h3>Spaced review</h3><p class="muted">Every question you miss becomes a review card that comes back after 1, 3, 7, 14 and 30 days until you have it cold.</p></div>
    <div class="panel"><div class="eyebrow">Time</div><h3>60–120 minutes a day</h3><p class="muted">Checkpoint days (diamonds) are longer: they combine everything so far into a realistic case.</p></div>
  </section>`;
}

/* ---------- day ---------- */
function dayProgress(x){
  const n=x.d, L=S.learn[n]||{};
  const learnOk=x.sections.every((s,i)=>L[i]);
  const scen=S.scen[n]; const scenOk=!!scen;
  const masterOk=(S.mastery[n]||0)>=80;
  return {learnOk,scenOk,masterOk,applyOk:!!(S.notes[n]&&S.notes[n].length>80),ivOk:!!(S.iv[n]&&S.iv[n].length>80)};
}
function vDay(n){
  const x=DAYS.find(z=>z.d===n); if(!x) return vHome();
  if(!unlocked(n)) return `<section class="panel"><div class="eyebrow">Locked</div><h2>Day ${n}: ${esc(x.t)}</h2><p class="muted">Master Day ${n-1} first (pass its mastery check and finish its scenario). That's how you make sure each layer is solid before the next one goes on.</p><div class="row"><a class="btn pri" href="#day-${n-1}">Go to Day ${n-1}</a></div></section>`;
  const ph=PHASES.find(p=>n>=p.span[0]&&n<=p.span[1]), P=dayProgress(x), L=S.learn[n]||{};
  const st=[true,P.learnOk,P.scenOk,P.masterOk,P.applyOk,P.ivOk];
  const unlockedStep=[true,true,P.learnOk,P.learnOk&&P.scenOk,P.masterOk,P.masterOk];
  const lock=(i,msg)=>unlockedStep[i]?"":`<div class="lockmsg">🔒 ${msg}</div>`;
  return `
  <section style="display:grid;gap:10px">
    <div class="chips"><span class="chip acc">D-${pad(n)}</span><span class="chip">${ph.id} · ${esc(ph.name)}</span><span class="chip">~${x.min} min</span>${x.gate?'<span class="chip gate">Checkpoint</span>':""}${S.done[n]?'<span class="chip acc">Mastered ✓</span>':""}</div>
    <h1>${esc(x.t)}</h1>
    <p class="why"><b style="color:var(--ink)">On the job:</b> ${inline(x.why)}</p>
  </section>
  <nav class="stepper" aria-label="Day stations">${STEPS.map((s,i)=>`<a href="#day-${n}" data-jump="${s[0]}" class="${st[i]&&i>0?"ok":""}${unlockedStep[i]?"":" lock"}"><b>${pad(i+1)}</b><span>${s[1]}</span></a>`).join("")}</nav>

  <section class="station" id="st-brief">
    <div class="player" aria-label="Explainer"><div class="screen"><div class="k" id="sk">Brief · 1/${x.brief.length}</div><div class="line fade" id="sl">${esc(x.brief[0])}</div></div>
      <div class="pbar" id="pbar">${x.brief.map(()=>"<i><b></b></i>").join("")}</div>
      <div class="controls"><button id="pPlay">▶ Play brief</button><button id="pPrev" aria-label="Previous">‹</button><button id="pNext" aria-label="Next">›</button><button id="pVoice" class="on" hidden>Narration on</button><span class="mono">${x.brief.length} slides</span></div></div>
  </section>

  <section class="panel station" id="st-learn">
    <div class="row between"><div><div class="eyebrow">Station 2 · Learn</div><h2>The lesson</h2></div><span class="mono muted">${Object.keys(L).filter(k=>L[k]).length}/${x.sections.length} understood</span></div>
    ${x.sections.map((s,i)=>`<div class="sec" data-sec="${i}">
      <div class="sechead"><h3>${esc(s.h)}</h3><div class="row"><button class="btn sm" data-listen="${i}">🔊 Listen</button>${AI.ready()?`<button class="btn sm" data-simpler="${i}">Explain it differently</button>`:""}</div></div>
      <div class="lesson">${md(s.body)}</div>
      <div class="ai" data-simpler-out="${i}" hidden></div>
      <div class="check${L[i]?" ok":""}" data-check="${i}"><div class="eyebrow">Check your understanding</div><b>${esc(s.check.q)}</b>
        <div class="opts">${seeded(s.check.o.map((o,oi)=>oi),n*31+i).map(oi=>`<button class="opt${L[i]&&oi===s.check.a?" right":""}" data-oi="${oi}" ${L[i]?"disabled":""}>${esc(s.check.o[oi])}</button>`).join("")}</div>
        <div class="expl" ${L[i]?"":"hidden"}>${L[i]?esc(s.check.why):""}</div></div>
    </div>`).join("")}
    ${x.field&&x.field.length?`<div class="callout field"><div class="eyebrow">From the field</div><ul>${x.field.map(f=>`<li>${inline(f)}</li>`).join("")}</ul></div>`:""}
    ${x.senior?`<div class="callout senior"><div class="eyebrow">The senior move</div><p>${inline(x.senior)}</p></div>`:""}
    ${x.res&&x.res.length?`<div class="res"><div class="eyebrow" style="margin-bottom:4px">Go deeper (free)</div>${x.res.map(r=>`<a href="${esc(r[1])}" target="_blank" rel="noopener">${esc(r[0])} ↗ <span>${esc(r[2]||"")}</span></a>`).join("")}</div>`:""}
  </section>

  <section class="panel station" id="st-scenario">
    <div class="row between"><div><div class="eyebrow">Station 3 · Scenario</div><h2>${esc(x.scenario.title)}</h2></div><span class="mono muted">${S.scen[n]?"Best "+S.scen[n].best+"%":"Not played"}</span></div>
    ${lock(2,"Answer every understanding check in the lesson to unlock the scenario.")||`<div class="scen-setup">${inline(x.scenario.setup)}</div><div id="scen"></div>`}
  </section>

  <section class="panel station" id="st-mastery">
    <div class="row between"><div><div class="eyebrow">Station 4 · Mastery check</div><h2>Prove it (80% to pass)</h2></div><span class="mono muted">${S.mastery[n]!=null?"Best "+S.mastery[n]+"%":"Not attempted"}</span></div>
    ${lock(3,"Finish the lesson checks and play the scenario to unlock the mastery check.")||`<div id="mast"></div>`}
  </section>

  <section class="panel station" id="st-apply">
    <div class="eyebrow">Station 5 · Apply</div><h2>Deliverable</h2>
    ${lock(4,"Pass the mastery check to unlock the deliverable.")||`
    <div class="task-brief">${inline(x.task.brief)}</div>
    <details><summary class="note" style="cursor:pointer">What a strong answer includes</summary><ul class="rubric">${x.task.rubric.map(r=>`<li>${inline(r)}</li>`).join("")}</ul></details>
    <textarea id="ex" aria-label="Your deliverable" placeholder="Draft it here. Type or press Speak and talk it through.">${esc(S.notes[n]||"")}</textarea>
    <div class="row"><button class="btn sm" id="exMic" hidden>🎙 Speak</button><button class="btn pri sm" id="exAI" ${AI.ready()?"":"hidden"}>Review my work</button>${AI.ready()?"":'<span class="note">Add an API key in Settings for AI review. Until then, check yourself against the list above.</span>'}</div>
    <div class="ai" id="exOut" hidden></div>`}
  </section>

  <section class="panel station" id="st-interview">
    <div class="eyebrow">Station 6 · Interview rep</div><h2>“${esc(x.iq.q)}”</h2>
    ${lock(5,"Pass the mastery check to unlock the interview rep.")||`
    <div class="row"><span class="timer" id="tmr">2:00</span><button class="btn sm" id="tmrGo">Start 2-minute timer</button><span class="note">Say it out loud first, then capture it.</span></div>
    <textarea id="iv" style="min-height:120px" aria-label="Your answer" placeholder="Answer as you would in the room. Use 'I', give a real example, quantify.">${esc(S.iv[n]||"")}</textarea>
    <div class="row"><button class="btn sm" id="ivMic" hidden>🎙 Speak</button><button class="btn sm" id="ivShow">What they're listening for</button><button class="btn pri sm" id="ivAI" ${AI.ready()?"":"hidden"}>Score my answer</button></div>
    <div class="callout senior" id="ivLook" hidden><ul>${x.iq.look.map(l=>`<li>${inline(l)}</li>`).join("")}</ul>${x.iq.trap?`<p class="note"><b>Weak answers:</b> ${inline(x.iq.trap)}</p>`:""}</div>
    <div class="ai" id="ivOut" hidden></div>`}
  </section>

  <section class="completebar">
    <div><b>${S.done[n]?"Day mastered.":"Finish the day"}</b><div class="note">To master the day: all lesson checks, the scenario, and 80%+ on the mastery check. Then rate your confidence honestly.</div></div>
    <div class="row"><span class="note">Confidence:</span><div class="conf" id="conf">${[1,2,3,4,5].map(c=>`<button data-c="${c}" class="${S.conf[n]===c?"on":""}" aria-label="Confidence ${c} of 5">${c}</button>`).join("")}</div><span class="note">1 = shaky, 5 = could teach it</span></div>
    <div class="ai" id="confMsg" hidden></div>
    <div class="row"><button class="btn ${S.done[n]?"":"pri"}" id="markDone" ${P.learnOk&&P.scenOk&&P.masterOk?"":"disabled"}>${S.done[n]?"Mastered ✓":"Mark Day "+n+" mastered"}</button>${!(P.learnOk&&P.scenOk&&P.masterOk)?`<span class="note">${!P.learnOk?"Lesson checks remaining.":!P.scenOk?"Scenario not played.":"Mastery check not passed yet."}</span>`:""}</div>
  </section>
  <nav class="pager">${n>1?`<a class="btn" href="#day-${n-1}">← Day ${n-1}</a>`:"<span></span>"}${n<DAYS.length?`<a class="btn" href="#day-${n+1}">Day ${n+1} →</a>`:`<a class="btn" href="#interview">Mock interview →</a>`}</nav>
  ${AI.ready()?`<button class="btn pri fab" id="fab">Ask the tutor</button>`:""}`;
}

function bindDay(n){
  const x=DAYS.find(z=>z.d===n); if(!x||!unlocked(n))return;
  $$("[data-jump]").forEach(a=>a.onclick=e=>{e.preventDefault(); const el=$("#st-"+a.dataset.jump); el&&el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});
  bindPlayer(x);
  /* lesson */
  x.sections.forEach((s,i)=>{
    const box=$(`[data-check="${i}"]`), ex=box.querySelector(".expl");
    box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      const oi=+b.dataset.oi; S.learn[n]=S.learn[n]||{};
      if(oi===s.check.a){ box.querySelectorAll(".opt").forEach(o=>o.disabled=true); b.classList.add("right"); box.classList.add("ok"); ex.hidden=false; ex.textContent="Correct. "+s.check.why;
        if(!S.learn[n][i]){S.learn[n][i]=true; addXP(XP.check); if(S.cards[cardId(n,"c",i)])hitCard(cardId(n,"c",i)); save(); refreshDay(n)} }
      else{ b.classList.add("wrong"); b.disabled=true; ex.hidden=false; ex.textContent="Not quite. Re-read the section above and try again. "+(s.check.hint||""); missCard(cardId(n,"c",i)); save() }
    });
    const lb=$(`[data-listen="${i}"]`); if(lb) speakText(lb,s.h+". "+plain(s.body));
    const sb=$(`[data-simpler="${i}"]`); if(sb) sb.onclick=()=>runAI(sb,$(`[data-simpler-out="${i}"]`),{system:TUTOR_SYS,effort:"low",messages:[{role:"user",content:"Explain this section from my lesson in a different way so it clicks: use a concrete workplace analogy, then one realistic example from a real project, then a one-sentence takeaway. Under 220 words.\n\nSection: "+s.h+"\n"+plain(s.body)}]});
  });
  /* scenario */
  const scEl=$("#scen"); if(scEl) runScenario(x,scEl);
  const mEl=$("#mast"); if(mEl) runMastery(x,mEl);
  /* apply */
  const exT=$("#ex"); if(exT){ exT.oninput=()=>{S.notes[n]=exT.value;save()}; micFor($("#exMic"),exT);
    const b=$("#exAI"); if(b) b.onclick=()=>runAI(b,$("#exOut"),{system:TUTOR_SYS,effort:"medium",messages:[{role:"user",content:"Review my deliverable as a senior BA lead reviewing a team member's work before it goes to stakeholders.\n\nTopic: "+x.t+"\nTask: "+x.task.brief+"\nWhat a strong answer includes:\n- "+x.task.rubric.join("\n- ")+"\n\nMy work:\n\"\"\"\n"+(exT.value||"(empty)")+"\n\"\"\"\n\nRespond with: Score X/10 (senior bar). What works (2 bullets). Gaps that would get challenged by a stakeholder or architect (up to 4 bullets, specific). One rewritten excerpt showing the senior standard. If empty, coach me on how to start."}]}).then(t=>{}); }
  /* interview */
  const ivT=$("#iv"); if(ivT){ ivT.oninput=()=>{S.iv[n]=ivT.value;save()}; micFor($("#ivMic"),ivT);
    $("#ivShow").onclick=e=>{const l=$("#ivLook");l.hidden=!l.hidden;e.target.textContent=l.hidden?"What they're listening for":"Hide"};
    timer($("#tmr"),$("#tmrGo"),120);
    const b=$("#ivAI"); if(b) b.onclick=async()=>{const t=await runAI(b,$("#ivOut"),{system:TUTOR_SYS,effort:"medium",messages:[{role:"user",content:ivPrompt(x.iq.q,x.iq.look,ivT.value)}]}); recordIV(x.iq.q,t)}; }
  /* confidence + complete */
  $$("#conf button").forEach(b=>b.onclick=()=>{const c=+b.dataset.c; S.conf[n]=c; save(); $$("#conf button").forEach(z=>z.classList.toggle("on",+z.dataset.c===c));
    const m=$("#confMsg"); m.hidden=c>=4; if(c<4){m.textContent=c<=2?"Good to be honest. Before moving on: re-read the sections whose checks you missed, replay the scenario, and "+(AI.ready()?"ask the tutor to quiz you on the weak spots.":"redo the mastery check until you can explain every answer out loud."):"Close. Replay the scenario once more and explain each best option out loud in your own words."}});
  const md=$("#markDone"); md.onclick=()=>{ if(S.done[n]){return} S.done[n]=true; addXP(XP.day,"Day "+n+" mastered"); save(); if(n<DAYS.length){location.hash="#day-"+(n+1)} else render() };
  const fab=$("#fab"); if(fab) fab.onclick=()=>openTutor(x);
}
function refreshDay(n){const y=scrollY; render(); scrollTo(0,y)}

function bindPlayer(x){
  let i=0,playing=false,timerId=null,voice=true;
  const sl=$("#sl"),sk=$("#sk"),bars=$$("#pbar i"),play=$("#pPlay"),vbtn=$("#pVoice"),reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  function show(k){i=Math.max(0,Math.min(x.brief.length-1,k)); sl.textContent=x.brief[i]; sl.classList.remove("fade"); void sl.offsetWidth; sl.classList.add("fade"); sk.textContent="Brief · "+(i+1)+"/"+x.brief.length; bars.forEach((b,bi)=>{const f=b.firstChild;f.style.transition="none";f.style.width=bi<i?"100%":"0"})}
  function anim(ms){const f=bars[i].firstChild;f.style.transition="none";f.style.width="0";void f.offsetWidth;if(!reduce)f.style.transition="width "+ms+"ms linear";f.style.width="100%"}
  function stop(){playing=false;clearTimeout(timerId);play.textContent="▶ Play brief";try{TTS&&TTS.stop()}catch(e){}}
  function step(){if(!playing)return;anim(7000);timerId=setTimeout(()=>{if(i<x.brief.length-1){show(i+1);step()}else stop()},7000)}
  async function start(){playing=true;play.textContent="❚❚ Pause";
    if(TTS&&voice){let off=null;try{off=TTS.onLine(({id})=>{if(!playing)return;const k=Number(id);if(!isNaN(k)){show(k);anim(6500)}}); await TTS.speak(x.brief.slice(i).map((t,k)=>({text:t,id:String(i+k)})));}catch(e){} if(typeof off==="function")off(); if(playing)stop(); return}
    step()}
  play.onclick=()=>{if(playing)stop();else{if(i===x.brief.length-1)show(0);start()}};
  $("#pPrev").onclick=()=>{stop();show(i-1)}; $("#pNext").onclick=()=>{stop();show(i+1)};
  if(TTS){vbtn.hidden=false;vbtn.onclick=()=>{voice=!voice;vbtn.classList.toggle("on",voice);vbtn.textContent=voice?"Narration on":"Narration off";if(playing)stop()}}
  window.__stop=stop;
}

function runScenario(x,el){
  const sc=x.scenario; let k=0,score=0;
  const draw=()=>{
    if(k>=sc.steps.length){const pct=Math.round(100*score/(sc.steps.length*2)); const prev=S.scen[x.d]; S.scen[x.d]={best:Math.max(pct,prev?prev.best:0)}; save();
      el.innerHTML=`<div class="callout senior"><div class="eyebrow">Debrief · ${pct}%</div><p>${inline(sc.debrief)}</p></div><div class="row"><button class="btn sm" id="scAgain">Play again</button>${!prev?'<span class="note">Mastery check unlocked below.</span>':""}</div>`;
      $("#scAgain").onclick=()=>{k=0;score=0;draw()}; if(!prev){const html=el.innerHTML; refreshDayKeep(x.d,"st-scenario",()=>{const e2=$("#scen"); if(e2){e2.innerHTML=html; $("#scAgain").onclick=()=>runScenario(x,e2)}})} return}
    const s=sc.steps[k], order=shuffle(s.opts.map((o,i)=>i));
    el.innerHTML=`<div class="scen-step"><div class="row between"><div class="progress-dots">${sc.steps.map((_,i)=>`<i class="${i<k?"ok":i===k?"cur":""}"></i>`).join("")}</div><span class="mono muted">Decision ${k+1} of ${sc.steps.length}</span></div>
      <p><b>${inline(s.prompt)}</b></p><div class="opts">${order.map(i=>`<button class="opt" data-i="${i}">${esc(s.opts[i].t)}</button>`).join("")}</div><div id="scFb"></div></div>`;
    el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const o=s.opts[+b.dataset.i]; el.querySelectorAll(".opt").forEach(z=>{z.disabled=true; const oo=s.opts[+z.dataset.i]; if(oo.s===2)z.classList.add("right")}); if(o.s!==2)b.classList.add(o.s===1?"part":"wrong");
      score+=o.s; if(o.s===2)addXP(XP.scen2); else if(o.s===1)addXP(XP.scen1);
      $("#scFb").innerHTML=`<div class="expl"><span class="rating s${o.s}">${["Weak call","Partly right","Strong call"][o.s]}</span><p style="margin-top:4px">${inline(o.fb)}</p>${o.s!==2?`<p class="note" style="margin-top:6px"><b>Best call:</b> ${inline(s.opts.find(z=>z.s===2).fb)}</p>`:""}</div><div class="row" style="margin-top:10px"><button class="btn pri sm" id="scNext">${k<sc.steps.length-1?"Next decision →":"See debrief"}</button></div>`;
      $("#scNext").onclick=()=>{k++;draw()}});
  };
  draw();
}
function refreshDayKeep(n,anchor,after){render(); if(after)after(); const el=$("#"+anchor); if(el) el.scrollIntoView()}

function runMastery(x,el){
  const qs=shuffle(x.quiz.map((q,i)=>i)); let k=0,right=0;
  const draw=()=>{
    if(k>=qs.length){const pct=Math.round(100*right/qs.length), prev=S.mastery[x.d]; S.mastery[x.d]=Math.max(pct,prev||0);
      const passed=pct>=80; if(passed&&!(prev>=80)){addXP(XP.master,"Mastery passed"); if(pct===100)addXP(XP.perfect,"Perfect score")} save();
      el.innerHTML=`<div class="callout ${passed?"senior":"field"}"><div class="eyebrow">${right}/${qs.length} · ${pct}%</div><p>${passed?"Passed. The deliverable and interview rep are unlocked, and the day can be marked mastered.":"Not yet. The questions you missed are now review cards. Re-read those lesson sections, then try again: questions and options reshuffle."}</p></div><div class="row"><button class="btn ${passed?"":"pri"} sm" id="mAgain">${passed?"Retake":"Try again"}</button></div>`;
      $("#mAgain").onclick=()=>runMastery(x,el); if(passed&&!(prev>=80)){const html=el.innerHTML; refreshDayKeep(x.d,"st-mastery",()=>{const e2=$("#mast"); if(e2){e2.innerHTML=html; $("#mAgain").onclick=()=>runMastery(x,e2)}})} return}
    const qi=qs[k], q=x.quiz[qi], order=shuffle(q.o.map((o,i)=>i));
    el.innerHTML=`<div class="q"><div class="row between"><div class="progress-dots">${qs.map((_,i)=>`<i class="${i<k?(el.dataset["r"+i]==="1"?"ok":"no"):i===k?"cur":""}"></i>`).join("")}</div><span class="mono muted">Question ${k+1} of ${qs.length}</span></div>
      <p><b>${inline(q.q)}</b></p><div class="opts">${order.map(i=>`<button class="opt" data-i="${i}">${esc(q.o[i])}</button>`).join("")}</div><div id="mFb"></div></div>`;
    el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const oi=+b.dataset.i, ok=oi===q.a; el.querySelectorAll(".opt").forEach(z=>{z.disabled=true;if(+z.dataset.i===q.a)z.classList.add("right")}); if(!ok)b.classList.add("wrong");
      el.dataset["r"+k]=ok?"1":"0"; if(ok){right++; if(S.cards[cardId(x.d,"m",qi)])hitCard(cardId(x.d,"m",qi))} else missCard(cardId(x.d,"m",qi)); save();
      $("#mFb").innerHTML=`<div class="expl">${ok?"Correct. ":"Not quite. "}${inline(q.why)}</div><div class="row" style="margin-top:10px"><button class="btn pri sm" id="mNext">${k<qs.length-1?"Next →":"See result"}</button></div>`;
      $("#mNext").onclick=()=>{k++;draw()}});
  };
  draw();
}
function timer(disp,btn,secs){let t=null;btn.onclick=()=>{if(t){clearInterval(t);t=null;btn.textContent="Start timer";return}let s=secs;btn.textContent="Stop";t=setInterval(()=>{s--;disp.textContent=Math.floor(s/60)+":"+pad(s%60);if(s<=0){clearInterval(t);t=null;disp.textContent="Time";btn.textContent="Start timer"}},1000)}}
function ivPrompt(q,look,ans){return "Act as the hiring manager on a senior Business Analyst interview panel (the role expects 3-5+ years: owns analysis approach end to end, influences senior stakeholders, handles ambiguity, ties work to outcomes).\nQuestion: \""+q+"\"\n"+(look&&look.length?"What the panel listens for:\n- "+look.join("\n- ")+"\n":"")+"Candidate answer (may be a transcript of speech):\n\"\"\"\n"+(ans||"(no answer)")+"\n\"\"\"\nScore strictly at senior level. Respond in plain text:\nScore: X/10 (and whether it would pass a senior bar)\nWhat landed (2 bullets)\nWhat a senior panel would probe or mark down (up to 4 bullets: e.g. 'we' not 'I', no measurable outcome, no trade-off, no stakeholder handling, too junior/textbook)\nThe likely follow-up question they'd ask next\nA stronger version of the answer in first person, 120-170 words, keeping their real content and adding structure."}
function recordIV(q,t){if(!t)return;const m=t.match(/Score:?\s*(\d+(?:\.\d+)?)\s*\/\s*10/i); if(m){const sc=+m[1]; S.ivScores.push({q,sc,at:today()}); S.ivScores=S.ivScores.slice(-200); if(sc>=7)addXP(XP.iv,"Strong interview answer"); save()}}

/* ---------- tutor drawer ---------- */
let chatHist=[],chatDay=null;
function openTutor(x){
  let d=$("#drawer"); if(d){d.remove();return}
  if(chatDay!==x.d){chatHist=[];chatDay=x.d}
  d=document.createElement("div"); d.className="drawer"; d.id="drawer"; d.setAttribute("role","dialog"); d.setAttribute("aria-label","Tutor");
  d.innerHTML=`<header><div><div class="eyebrow">Tutor · Day ${x.d}</div><b>${esc(x.t)}</b></div><button class="iconbtn" id="tClose" aria-label="Close tutor">✕</button></header><div class="chat" id="chat"></div><footer><textarea id="tIn" aria-label="Ask the tutor" placeholder="Ask anything: 'quiz me on this', 'give me a real example', 'how would I say this in an interview?'"></textarea><div class="row between"><div class="row"><button class="btn sm" id="tMic" hidden>🎙 Speak</button><button class="btn sm" id="tQuiz">Quiz me</button></div><button class="btn pri sm" id="tSend">Send</button></div></footer>`;
  document.body.appendChild(d);
  const chat=$("#chat"), inp=$("#tIn");
  const paint=()=>{chat.innerHTML=chatHist.length?chatHist.map(m=>`<div class="msg ${m.role==="user"?"me":"ai"}">${esc(m.content)}</div>`).join(""):`<div class="note">I know today's lesson, scenario and questions. Ask me to explain, give examples, quiz you, or role-play a stakeholder.</div>`; chat.scrollTop=chat.scrollHeight};
  paint(); micFor($("#tMic"),inp);
  const ctx="Today's lesson (Day "+x.d+": "+x.t+"):\n"+x.sections.map(s=>"## "+s.h+"\n"+plain(s.body)).join("\n\n")+"\nScenario: "+x.scenario.setup;
  const send=async txt=>{ if(!txt.trim())return; chatHist.push({role:"user",content:txt}); inp.value=""; paint();
    const bubble=document.createElement("div"); bubble.className="msg ai"; bubble.textContent="…"; chat.appendChild(bubble);
    try{ const t=await AI.ask({system:TUTOR_SYS+"\n\n"+ctx,effort:"low",messages:chatHist.slice(-12),onText:s=>{bubble.textContent=s;chat.scrollTop=chat.scrollHeight}}); chatHist.push({role:"assistant",content:t}); }
    catch(e){ chatHist.pop(); bubble.textContent=(e&&e.friendly)||"Couldn't reach the tutor."; return }
    paint() };
  $("#tSend").onclick=()=>send(inp.value);
  inp.onkeydown=e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey))send(inp.value)};
  $("#tQuiz").onclick=()=>send("Quiz me on today's lesson. Ask one scenario-style question at a time, wait for my answer, then tell me what a senior BA would say. Start now.");
  $("#tClose").onclick=()=>d.remove();
  inp.focus();
}

/* ---------- review ---------- */
function vReview(){
  const due=dueCards(), total=Object.keys(S.cards).length;
  return `<section style="display:grid;gap:8px"><div class="eyebrow">Spaced repetition</div><h1>Review</h1><p class="muted" style="max-width:64ch">Questions you missed come back on a schedule: 1, 3, 7, 14, then 30 days. Get one right and it moves up a box; miss it and it starts again tomorrow.</p></section>
  <section class="panel"><div class="row between"><h3>${due.length?due.length+" due today":"Nothing due today"}</h3><span class="mono muted">${total} cards in your deck</span></div><div id="rv">${due.length?"":"<p class='muted'>Come back tomorrow, or keep going with today's day.</p>"}</div></section>
  <section class="panel"><div class="eyebrow">Recall drill</div><h3>Rebuild the sequences seniors use under pressure</h3><div id="seqs" class="grid2"></div></section>`;
}
const SEQS=[
 {n:"BABOK knowledge areas",s:["Business Analysis Planning and Monitoring","Elicitation and Collaboration","Requirements Life Cycle Management","Strategy Analysis","Requirements Analysis and Design Definition","Solution Evaluation"]},
 {n:"Discovery to delivery",s:["Frame the problem and outcome","Map stakeholders and decision rights","Understand the current state with evidence","Explore options and test assumptions","Define requirements just in time","Validate value after release"]},
 {n:"Change request handling",s:["Confirm it is a change, not a defect","Log it with a clear rationale","Assess impact across scope, time, cost, risk, benefits","Present options with a recommendation","Decision by the right authority","Update baseline, trace and communicate"]},
 {n:"STAR+ for senior answers",s:["Situation in two sentences","Your task and the stakes","Your actions and the judgement behind them","Measurable result","What you'd do differently"]}
];
function bindReview(){
  const box=$("#rv"); const due=shuffle(dueCards());
  let k=0; const draw=()=>{ if(!due.length)return; if(k>=due.length){box.innerHTML=`<p><b>Done.</b> <span class="muted">${due.length} reviewed.</span></p>`;paintXP();return}
    const id=due[k], q=getQ(id), d=id.split(":")[0], order=shuffle(q.o.map((o,i)=>i));
    box.innerHTML=`<div class="q"><span class="mono muted">From Day ${d} · ${k+1}/${due.length}</span><p><b>${inline(q.q)}</b></p><div class="opts">${order.map(i=>`<button class="opt" data-i="${i}">${esc(q.o[i])}</button>`).join("")}</div><div id="rvFb"></div></div>`;
    box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===q.a; box.querySelectorAll(".opt").forEach(z=>{z.disabled=true;if(+z.dataset.i===q.a)z.classList.add("right")}); if(!ok)b.classList.add("wrong");
      if(ok){hitCard(id);addXP(XP.review)}else missCard(id); save();
      $("#rvFb").innerHTML=`<div class="expl">${inline(q.why||"")}</div><div class="row" style="margin-top:10px"><button class="btn pri sm" id="rvN">Next →</button></div>`; $("#rvN").onclick=()=>{k++;draw()}})};
  draw();
  const sq=$("#seqs"); SEQS.forEach(p=>{const el=document.createElement("div"); el.className="panel"; el.style.padding="16px"; sq.appendChild(el);
    const reset=()=>{let pos=0; el.innerHTML=`<b>${esc(p.n)}</b><div class="picked"></div><div class="seq"></div><div class="row between"><span class="note res"></span><button class="btn sm">Shuffle</button></div>`;
      const picked=el.querySelector(".picked"),seq=el.querySelector(".seq"),res=el.querySelector(".res"); el.querySelector("button.btn").onclick=reset;
      shuffle(p.s).forEach(s=>{const b=document.createElement("button");b.textContent=s;b.onclick=()=>{if(s===p.s[pos]){const d=document.createElement("div");d.textContent=s;picked.appendChild(d);b.remove();pos++;if(pos===p.s.length)res.textContent="Perfect."}else{res.textContent="Not step "+(pos+1)+"."}};seq.appendChild(b)})};
    reset()});
}

/* ---------- interview ---------- */
const CATS=[...new Set(BANK.map(b=>b.c))];
function vInterview(){
  const hist=S.ivScores.slice(-8).reverse();
  return `<section style="display:grid;gap:8px"><div class="eyebrow">Senior panel · 3–5 years experience bar</div><h1>Mock interview</h1><p class="muted" style="max-width:66ch">Questions senior BA panels actually ask: judgement under ambiguity, influencing without authority, trade-offs, data, delivery and measurable outcomes. Answer out loud with the mic, or type. Run a single question or a full loop.</p></section>
  <section class="panel">
    <div class="row"><label class="note" for="ivCat">Topic</label><select id="ivCat"><option value="">Any topic</option>${CATS.map(c=>`<option>${esc(c)}</option>`).join("")}</select><button class="btn pri sm" id="draw">Draw a question</button><button class="btn sm" id="loop">Start a full loop (6 questions)</button><span class="timer" id="mt">3:00</span></div>
    <div class="mono muted" id="mMeta"></div>
    <h2 id="mq" style="font-size:22px">Press “Draw a question” to begin.</h2>
    <textarea id="mAns" aria-label="Your answer" placeholder="Answer as you would in the room."></textarea>
    <div class="row"><button class="btn sm" id="mMic" hidden>🎙 Speak</button><button class="btn sm" id="mLook">What they're listening for</button><button class="btn pri sm" id="mScore" ${AI.ready()?"":"hidden"}>Score my answer</button><button class="btn sm" id="mNext" hidden>Next question →</button>${AI.ready()?"":'<span class="note">Add an API key in Settings to get scored.</span>'}</div>
    <div class="callout senior" id="mLookBox" hidden></div>
    <div class="ai" id="mOut" hidden></div>
  </section>
  ${hist.length?`<section class="panel"><h3>Recent scores</h3><div class="tscroll"><table><thead><tr><th>Date</th><th>Question</th><th>Score</th></tr></thead><tbody>${hist.map(h=>`<tr><td class="mono">${h.at}</td><td>${esc(h.q)}</td><td class="mono">${h.sc}/10</td></tr>`).join("")}</tbody></table></div></section>`:""}
  <section class="grid2">
    <div class="panel"><div class="eyebrow">How senior answers are built</div><ul class="rubric"><li><b>Lead with the judgement</b>, then the story. “I'd separate the decision from the data problem first, because…”</li><li><b>STAR+</b>: Situation (2 lines), Task, Action (most of it, with your reasoning), Result with a number, and what you'd do differently.</li><li><b>Name the trade-off</b> you made and what you gave up.</li><li><b>Show stakeholder craft</b>: who disagreed, what they needed, how you moved them.</li><li><b>Tie to outcomes</b>, not artefacts: “cut rework 30%”, not “wrote a BRD”.</li></ul></div>
    <div class="panel"><div class="eyebrow">Questions to ask them</div><ul class="rubric"><li>Where do BAs sit in decision-making here: before or after the solution is chosen?</li><li>How do you measure whether a release delivered value?</li><li>Who owns prioritisation, and how are conflicts between business units settled?</li><li>What does great look like for this role at 6 and 12 months?</li><li>What's the biggest delivery risk on the team right now?</li></ul></div>
  </section>`;
}
function bindInterview(){
  let cur=null, loopQ=[], li=0, t=null;
  const mq=$("#mq"),meta=$("#mMeta"),ans=$("#mAns"),out=$("#mOut"),lk=$("#mLookBox"),next=$("#mNext"),tm=$("#mt");
  micFor($("#mMic"),ans);
  const startTimer=()=>{clearInterval(t);let s=180;tm.textContent="3:00";t=setInterval(()=>{s--;tm.textContent=Math.floor(s/60)+":"+pad(s%60);if(s<=0){clearInterval(t);tm.textContent="Time"}},1000)};
  const show=q=>{cur=q; mq.textContent=q.q; meta.textContent=q.c+(loopQ.length?" · loop "+(li+1)+"/"+loopQ.length:""); ans.value=""; out.hidden=true; lk.hidden=true; lk.innerHTML=`<ul>${q.look.map(l=>`<li>${inline(l)}</li>`).join("")}</ul>${q.trap?`<p class="note"><b>Weak answers:</b> ${inline(q.trap)}</p>`:""}`; next.hidden=!loopQ.length||li>=loopQ.length-1; startTimer()};
  $("#draw").onclick=()=>{loopQ=[];const c=$("#ivCat").value;const pool=BANK.filter(b=>!c||b.c===c);show(pool[Math.floor(Math.random()*pool.length)])};
  $("#loop").onclick=()=>{const byCat={};shuffle(BANK).forEach(b=>{(byCat[b.c]=byCat[b.c]||[]).push(b)}); loopQ=shuffle(Object.keys(byCat)).slice(0,6).map(c=>byCat[c][0]); li=0; show(loopQ[0])};
  next.onclick=()=>{li++;show(loopQ[li])};
  $("#mLook").onclick=()=>{if(cur)lk.hidden=!lk.hidden};
  const sb=$("#mScore"); if(sb) sb.onclick=async()=>{if(!cur)return; const r=await runAI(sb,out,{system:TUTOR_SYS,effort:"medium",messages:[{role:"user",content:ivPrompt(cur.q,cur.look,ans.value)}]}); recordIV(cur.q,r)};
}

/* ---------- advanced ---------- */
function vAdvanced(){
  const certs=[["Next step","IIBA CCBA","For practitioners with a few years of BA work. Validates applying BABOK in real projects.","https://www.iiba.org/business-analysis-certifications/ccba/"],["Senior benchmark","IIBA CBAP","The senior standard. Requires substantial documented BA experience.","https://www.iiba.org/business-analysis-certifications/cbap/"],["UK route","BCS International Diploma in Business Analysis","Four modules plus an oral exam. Strong in UK public and financial sectors.","https://www.bcs.org/qualifications-and-certifications/certifications-for-professionals/business-analysis"],["Agile","IIBA AAC","Agile Analysis Certification for BAs on product teams.","https://www.iiba.org/business-analysis-certifications/agile-analysis/"],["Data","IIBA CBDA","Business Data Analytics certification.","https://www.iiba.org/career-resources/business-analysis-specialization/business-data-analytics/"],["Product","Scrum.org PSPO I","Shows you can work as or alongside a Product Owner.","https://www.scrum.org/assessments/professional-scrum-product-owner-i-certification"]];
  return `<section style="display:grid;gap:8px"><div class="eyebrow">Beyond Day 30</div><h1>Advanced track</h1><p class="muted" style="max-width:66ch">Keep sharpening with real reps: a weekly case study, one certification, and a domain you go deep in.</p></section>
  <section class="panel"><h3>Days 31–90</h3><div class="tscroll"><table><thead><tr><th>Days</th><th>Focus</th><th>Proof you can show</th></tr></thead><tbody>
  <tr><td class="mono">31–45</td><td>Domain depth: pick one sector (payments, insurance claims, lending, public services, healthcare). Map its value stream, regulators and core systems.</td><td>A one-page domain primer and a capability map.</td></tr>
  <tr><td class="mono">46–60</td><td>Technical depth: SQL daily, one API spec end to end (OpenAPI), one DMN decision table, one event-driven flow.</td><td>A data profiling notebook and an integration spec.</td></tr>
  <tr><td class="mono">61–75</td><td>Certification prep (CCBA/CBAP or BCS Diploma modules) plus daily review cards.</td><td>Exam booked.</td></tr>
  <tr><td class="mono">76–90</td><td>Interview season: a full mock loop every other day, three polished STAR+ stories per competency, a 15-minute case presentation.</td><td>Interviews booked.</td></tr></tbody></table></div></section>
  <section class="grid3">${certs.map(c=>`<div class="panel cert"><span class="lv">${esc(c[0])}</span><h3>${esc(c[1])}</h3><p class="muted" style="font-size:14.5px">${esc(c[2])}</p><a href="${c[3]}" target="_blank" rel="noopener">Official page ↗</a></div>`).join("")}</section>
  <section class="panel res"><div class="eyebrow">Free libraries worth bookmarking</div>
   <a href="https://ddat-capability-framework.service.gov.uk/role/business-analyst" target="_blank" rel="noopener">UK Government DDaT: Business analyst skill levels ↗ <span>What "senior" means, skill by skill</span></a>
   <a href="https://www.gov.uk/service-manual" target="_blank" rel="noopener">GOV.UK Service Manual ↗ <span>Discovery, alpha, beta, live; user research; agile delivery</span></a>
   <a href="https://www.modernanalyst.com/Resources/Articles.aspx" target="_blank" rel="noopener">Modern Analyst articles ↗ <span>Practitioner writing on every BA topic</span></a>
   <a href="https://www.batimes.com/" target="_blank" rel="noopener">BA Times ↗ <span>Articles and case-study interview advice</span></a>
   <a href="https://www.bridging-the-gap.com/blog/" target="_blank" rel="noopener">Bridging the Gap blog ↗ <span>Career and technique guides</span></a>
   <a href="https://martinfowler.com/" target="_blank" rel="noopener">martinfowler.com ↗ <span>Delivery, architecture and testing ideas BAs need to speak</span></a>
   <a href="https://www.nngroup.com/articles/" target="_blank" rel="noopener">Nielsen Norman Group ↗ <span>Research, journey mapping, usability</span></a>
  </section>`;
}

/* ---------- settings ---------- */
function openSettings(){
  if($("#modal"))return;
  const m=document.createElement("div"); m.className="modal"; m.id="modal";
  const inClaude=!!SAMPLE;
  m.innerHTML=`<div class="panel" role="dialog" aria-label="Settings"><div class="row between"><h2>Settings</h2><button class="iconbtn" id="sClose" aria-label="Close">✕</button></div>
   <div style="display:grid;gap:8px"><h3>AI tutor</h3>${inClaude?`<p class="muted">You're using the Claude-hosted version, so the tutor runs through Claude. No key needed.</p>`:`
     <p class="muted">The tutor calls Claude directly from your browser using your own key. The key is stored only in this browser and is sent only to Anthropic. Create one at <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener">platform.claude.com</a>, add a few dollars of credit, then paste it here. Each tutor reply costs a fraction of a cent to a few cents.</p>
     <label class="note" for="sKey">Claude API key</label><input type="password" id="sKey" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" value="${esc(getKey())}">
     <div class="row"><button class="btn pri sm" id="sSave">Save key</button><button class="btn sm" id="sTest">Test it</button><button class="btn sm" id="sDel">Remove key</button></div><div class="ai" id="sOut" hidden></div>`}</div>
   <div style="display:grid;gap:8px"><h3>Learning</h3><label class="row"><input type="checkbox" id="sFree" ${S.settings.free?"checked":""}> <span>Free navigation (open any day without mastering the one before)</span></label>
     <label class="row"><span class="note">Narration speed</span><select id="sRate">${[0.85,1,1.15,1.3].map(r=>`<option value="${r}" ${S.settings.rate==r?"selected":""}>${r}×</option>`).join("")}</select></label></div>
   <div style="display:grid;gap:8px"><h3>Your progress</h3><p class="muted">${inClaude?"Synced to your Claude account.":"Saved in this browser. Back it up to move devices."}</p>
     <div class="row"><button class="btn sm" id="sExp">Download backup</button><button class="btn sm" id="sImp">Restore backup</button><input type="file" id="sFile" accept=".json,application/json" hidden><button class="btn sm" id="sReset">Reset progress…</button></div><div id="sResetBox"></div></div></div>`;
  document.body.appendChild(m);
  const close=()=>{m.remove(); render()};
  $("#sClose").onclick=close; m.onclick=e=>{if(e.target===m)close()};
  if(!inClaude){
    $("#sSave").onclick=()=>{try{localStorage.setItem(KEYLS,$("#sKey").value.trim())}catch(e){} toast("Key saved in this browser")};
    $("#sDel").onclick=()=>{try{localStorage.removeItem(KEYLS)}catch(e){} $("#sKey").value=""; toast("Key removed")};
    $("#sTest").onclick=()=>{try{localStorage.setItem(KEYLS,$("#sKey").value.trim())}catch(e){} runAI($("#sTest"),$("#sOut"),{system:"Reply in one short sentence.",effort:"low",messages:[{role:"user",content:"Say hello to a business analyst who just connected their tutor."}]})};
  }
  $("#sFree").onchange=e=>{S.settings.free=e.target.checked;save()};
  $("#sRate").onchange=e=>{S.settings.rate=+e.target.value;save()};
  $("#sExp").onclick=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="analyst-ascent-progress-"+today()+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  $("#sImp").onclick=()=>$("#sFile").click();
  $("#sFile").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d!=="object"||!("done" in d))throw 0;S=Object.assign(S,d);save();toast("Progress restored")}catch(x){toast("That file isn't a progress backup")}};r.readAsText(f)};
  $("#sReset").onclick=()=>{$("#sResetBox").innerHTML=`<div class="banner" style="background:var(--bad-soft)"><span>This erases all days, XP and review cards. It can't be undone.</span><button class="btn sm" id="sResetGo">Erase everything</button></div>`;$("#sResetGo").onclick=()=>{const keep=S.settings;S={xp:0,done:{},learn:{},scen:{},mastery:{},conf:{},notes:{},iv:{},ivScores:[],cards:{},active:[],settings:keep};save();close();toast("Progress reset")}};
}

/* ---------- router ---------- */
function route(){const h=(location.hash||"#home").slice(1); if(h==="today")return{v:"day",n:currentDay()}; const m=h.match(/^day-(\d+)$/); if(m)return{v:"day",n:+m[1]}; if(["review","interview","advanced"].includes(h))return{v:h}; return{v:"home"}}
function render(){
  try{window.__stop&&window.__stop()}catch(e){} window.__stop=null; const dr=$("#drawer"); if(dr&&route().v!=="day")dr.remove();
  const r=route();
  if(r.v==="day"){app.innerHTML=vDay(r.n);bindDay(r.n)}
  else if(r.v==="review"){app.innerHTML=vReview();bindReview()}
  else if(r.v==="interview"){app.innerHTML=vInterview();bindInterview()}
  else if(r.v==="advanced"){app.innerHTML=vAdvanced()}
  else app.innerHTML=vHome();
  $$("#tabs a").forEach(a=>{const t=a.getAttribute("href").slice(1);a.toggleAttribute("aria-current",(r.v==="day"&&t==="today")||t===r.v); if(a.hasAttribute("aria-current"))a.setAttribute("aria-current","page")});
  $$("[data-open-settings]").forEach(b=>b.onclick=openSettings);
  paintXP();
}
$("#gear").onclick=openSettings;
window.addEventListener("hashchange",()=>{render();scrollTo(0,0)});
TTS=webTTS();
render();

/* ---------- Claude-hosted extras ---------- */
(async()=>{
  const C=window.claude; if(!C||!C.use)return;
  const [db,user,sample,tts,dict]=await Promise.all(["db","user","sample","tts","dictation"].map(n=>C.use(n).catch(()=>null)));
  if(sample)SAMPLE=sample; if(tts)TTS=tts; if(dict)DICT=dict;
  if(db&&user){try{UID=await user.id();DB=db;const snap=await db.collection("data/users/"+UID).doc("progress").get(); if(snap.exists){try{S=Object.assign(S,JSON.parse(snap.data().state))}catch(e){}}}catch(e){DB=null}}
  const a=document.activeElement; if(!(a&&(a.tagName==="TEXTAREA"||a.tagName==="INPUT")))render();
})();
})();
