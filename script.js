const simpleFields = ['name','role','email','phone','city','link','about','skills','languageName','languageLevel'];
const defaults = {name:'Tvoje ime',role:'Željena pozicija',email:'tvoj@email.com',phone:'091 000 0000',city:'Zagreb, Hrvatska',link:'LinkedIn ili portfolio',about:'Kratki opis o tebi pojavit će se ovdje. Iskoristi ga da pokažeš svoju motivaciju i osobnost.',skills:'Dodaj svoje vještine',languageName:'Jezik',languageLevel:'Razina',languages:'Dodaj jezik i razinu'};
const q = (s, root=document) => [...root.querySelectorAll(s)];
const val = id => document.getElementById(id)?.value.trim() || defaults[id] || '';
function renderRepeats(){
  const exp=q('.experienceTitle').map((el,i)=>({title:el.value.trim()||'Tvoje iskustvo',text:q('.experienceText')[i]?.value.trim()||'Dodaj praksu, projekt, volontiranje ili posao.'}));
  const edu=q('.school').map((el,i)=>({school:el.value.trim()||'Tvoja škola ili fakultet',study:q('.study')[i]?.value.trim()||'Smjer · razdoblje'}));
  document.getElementById('resumeExperience').innerHTML=exp.map(x=>`<div class="repeat-output"><h4>${escapeHtml(x.title)}</h4><p class="muted">${escapeHtml(x.text)}</p></div>`).join('');
  document.getElementById('resumeEducation').innerHTML=edu.map(x=>`<div class="repeat-output"><h4>${escapeHtml(x.school)}</h4><p class="muted">${escapeHtml(x.study)}</p></div>`).join('');
  return {exp,edu};
}
function escapeHtml(text){const d=document.createElement('div');d.textContent=text;return d.innerHTML;}
function refresh(){
  q('[data-out]').forEach(node=>node.textContent=val(node.dataset.out));
  const language=val('languageName'), level=val('languageLevel'); document.querySelector('[data-out="languages"]').textContent=language && level ? `${language} — ${level}` : defaults.languages;
  const repeated=renderRepeats();
  const all=[...simpleFields.map(id=>document.getElementById(id)),...q('.school'),...q('.study'),...q('.experienceTitle'),...q('.experienceText')];
  const completed=all.filter(x=>x?.value.trim()).length, percent=Math.min(100,Math.round(completed/Math.max(all.length,1)*100));
  document.getElementById('progressBar').style.width=`${percent}%`; document.getElementById('progressText').textContent=`${percent}%`;
  localStorage.setItem('moj-cv-data',JSON.stringify({simple:Object.fromEntries(simpleFields.map(id=>[id,document.getElementById(id).value])),exp:repeated.exp,edu:repeated.edu}));
}
function addEducation(data={}){const wrap=document.createElement('div');wrap.className='repeat-block';wrap.innerHTML=`<div class="form-grid"><label>Škola / fakultet<input class="school" placeholder="Naziv škole ili fakulteta" value="${escapeHtml(data.school||'')}" /></label><label>Smjer i razdoblje<input class="study" placeholder="Smjer · razdoblje" value="${escapeHtml(data.study||'')}" /></label></div><button class="remove-button">Ukloni</button>`;document.getElementById('educationFields').append(wrap);bindDynamic(wrap);refresh();}
function addExperience(data={}){const wrap=document.createElement('div');wrap.className='repeat-block';wrap.innerHTML=`<label>Naslov iskustva<input class="experienceTitle" placeholder="Naslov iskustva" value="${escapeHtml(data.title||'')}" /></label><label>Opis<input class="experienceText" placeholder="Kratak opis" value="${escapeHtml(data.text||'')}" /></label><button class="remove-button">Ukloni</button>`;document.getElementById('experienceFields').append(wrap);bindDynamic(wrap);refresh();}
function bindDynamic(root){q('input',root).forEach(i=>i.addEventListener('input',refresh));root.querySelector('.remove-button')?.addEventListener('click',()=>{root.remove();refresh();});}
document.getElementById('addEducation').addEventListener('click',()=>addEducation());document.getElementById('addExperience').addEventListener('click',()=>addExperience());
q('input,textarea,select').forEach(i=>i.addEventListener('input',refresh)); q('select').forEach(i=>i.addEventListener('change',refresh));
q('.template').forEach(b=>b.addEventListener('click',()=>{q('.template').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('resume').className=`resume ${b.dataset.template}`;}));
function printResume(){window.print();} document.getElementById('downloadTop').addEventListener('click',printResume);document.getElementById('downloadBottom').addEventListener('click',printResume);
document.getElementById('clearButton').addEventListener('click',()=>{if(confirm('Obrisati sve podatke iz ovog preglednika?')){localStorage.removeItem('moj-cv-data');location.reload();}});
document.getElementById('sampleButton').addEventListener('click',()=>{const sample={name:'Ana Horvat',role:'Junior UX dizajnerica',email:'ana.horvat@email.com',phone:'091 123 4567',city:'Zagreb, Hrvatska',link:'linkedin.com/in/anahorvat',about:'Motivirana studentica dizajna s interesom za digitalne proizvode i korisničko iskustvo. Brzo učim, volim raditi u timu i pretvarati ideje u jednostavna rješenja.',skills:'Figma, Canva, komunikacija, timski rad',languageName:'Engleski',languageLevel:'B2 — viša srednja'};simpleFields.forEach(id=>{if(document.getElementById(id))document.getElementById(id).value=sample[id]||'';});document.querySelector('.school').value='Sveučilište u Zagrebu';document.querySelector('.study').value='Dizajn · 2022 – danas';document.querySelector('.experienceTitle').value='Studentski projekt · UX dizajn';document.querySelector('.experienceText').value='Istražila potrebe korisnika i izradila prototip mobilne aplikacije u Figmi.';refresh();});
document.getElementById('premiumButton').addEventListener('click',()=>{window.location.href='https://paypal.me/MOJCVSTUDENT/2.99';});
function loadSaved(){try{const s=JSON.parse(localStorage.getItem('moj-cv-data')||'{}');Object.entries(s.simple||{}).forEach(([id,v])=>{if(document.getElementById(id))document.getElementById(id).value=v;});(s.edu||[]).slice(1).forEach(addEducation);(s.exp||[]).slice(1).forEach(addExperience);if(s.edu?.[0]){document.querySelector('.school').value=s.edu[0].school;document.querySelector('.study').value=s.edu[0].study;}if(s.exp?.[0]){document.querySelector('.experienceTitle').value=s.exp[0].title;document.querySelector('.experienceText').value=s.exp[0].text;}}catch(e){}refresh();}
loadSaved();
