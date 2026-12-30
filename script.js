const fields = ['name','role','email','phone','city','link','about','school','study','experienceTitle','experienceText','skills','languages'];
const defaults = {name:'Tvoje ime',role:'Željena pozicija',email:'tvoj@email.com',phone:'091 000 0000',city:'Zagreb, Hrvatska',link:'Tvoj LinkedIn ili portfolio',about:'Kratki opis o tebi pojavit će se ovdje. Iskoristi ga da pokažeš svoju motivaciju i osobnost.',school:'Tvoja škola ili fakultet',study:'Smjer · razdoblje',experienceTitle:'Tvoje iskustvo',experienceText:'Dodaj praksu, projekt, volontiranje ili posao.',skills:'Dodaj svoje vještine',languages:'Dodaj jezike i razinu'};
const inputs = fields.map(id => document.getElementById(id));
const outputNodes = [...document.querySelectorAll('[data-out]')];
function valueFor(id){ const el=document.getElementById(id); return el?.value.trim() || defaults[id] || ''; }
function refresh(){
  outputNodes.forEach(node => { node.textContent = valueFor(node.dataset.out); });
  const completed = inputs.filter(input => input.value.trim()).length;
  const percent = Math.round(completed / inputs.length * 100);
  document.getElementById('progressBar').style.width = `${percent}%`;
  document.getElementById('progressText').textContent = `${percent}%`;
  localStorage.setItem('moj-cv-data', JSON.stringify(Object.fromEntries(inputs.map(i => [i.id, i.value]))));
}
function loadSaved(){ try { const saved=JSON.parse(localStorage.getItem('moj-cv-data')||'{}'); inputs.forEach(i=>{ if(saved[i.id]) i.value=saved[i.id]; }); } catch(e){} refresh(); }
inputs.forEach(input => input.addEventListener('input', refresh));
document.querySelectorAll('.template').forEach(button => button.addEventListener('click', () => { document.querySelectorAll('.template').forEach(b=>b.classList.remove('active')); button.classList.add('active'); document.getElementById('resume').className=`resume ${button.dataset.template}`; }));
function printResume(){ window.print(); }
document.getElementById('downloadTop').addEventListener('click', printResume); document.getElementById('downloadBottom').addEventListener('click', printResume);
loadSaved();
