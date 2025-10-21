/* === CONFIGURAÇÕES === */
const START_PASSWORD = "FRACT_START";
const FINAL_PASSWORD = "BORN FROM CHAOS";
const CLUES = [
  {text:"Pista 1 — Bairro Marista: visualize o ponto correto (senha: marista)", type:"input", answer:"marista"},
  {text:"Pista 2 — Cifra de César: decifre a mensagem (senha: secret)", type:"input", answer:"secret"},
  {text:"Pista 3 — Canvas: encontre as letras escondidas (senha: fract)", type:"canvas", answer:"fract"},
  {text:"Pista 4 — Sequência lógica: descubra o próximo número (senha: 32)", type:"input", answer:"32"},
  {text:"Pista 5 — Frase misteriosa: reorganize as letras (senha: bornfromchaos)", type:"input", answer:"bornfromchaos"}
];

const startCard=document.getElementById('startCard');
const startInput=document.getElementById('startInput');
const startBtn=document.getElementById('startBtn');
const seeBtn=document.getElementById('seeBtn');
const startMsg=document.getElementById('startMsg');
const playArea=document.getElementById('playArea');
const clueBox=document.getElementById('clueBox');
const prevBtn=document.getElementById('prevBtn');
const nextBtn=document.getElementById('nextBtn');
const resetBtn=document.getElementById('resetBtn');
const progressDots=document.getElementById('progressDots');
const finalReveal=document.getElementById('finalReveal');
const finalInput=document.getElementById('finalInput');
const finalBtn=document.getElementById('finalBtn');
const finalMsg=document.getElementById('finalMsg');
const successForm=document.getElementById('successForm');
const leadForm=document.getElementById('leadForm');
const formMsg=document.getElementById('formMsg');

let index=0;
const STORAGE_KEY='fract_enigma_progress_v2';

function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify({index}));}
function loadState(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return;const obj=JSON.parse(raw);if(typeof obj.index==='number')index=obj.index}catch(e){console.warn(e)}}

function renderDots(){
  progressDots.innerHTML='';
  for(let i=0;i<CLUES.length;i++){
    const d=document.createElement('div');
    d.className='dot'+(i<=index?' active':'');
    progressDots.appendChild(d);
  }
}

function renderClue(){
  const clue=CLUES[index];
  clueBox.innerHTML='';
  const div=document.createElement('div');
  div.className='clue';
  const h=document.createElement('strong');
  h.textContent=`Pista ${index+1} / ${CLUES.length}`;
  div.appendChild(h);
  const p=document.createElement('p');
  p.style.marginTop='10px';
  div.appendChild(p);
  clueBox.appendChild(div);

  if(clue.type==="canvas"){
    const canvas=document.createElement('canvas');
    canvas.width=300; canvas.height=150;
    const ctx=canvas.getContext('2d');
    for(let i=0;i<50;i++){
      ctx.fillStyle=`rgba(0,255,153,${Math.random()})`;
      ctx.fillRect(Math.random()*300,Math.random()*150,10,10);
    }
    clue.answer.split('').forEach((l,i)=>{
      ctx.fillStyle='#00ff99';
      ctx.font='20px Arial';
      ctx.fillText(l,20+i*50,80 + (i%2)*10);
    });
    clueBox.appendChild(canvas);
    const input=document.createElement('input');
    input.type='text';
    input.placeholder='Digite a senha';
    input.style.marginTop='8px';
    clueBox.appendChild(input);
    const btn=document.createElement('button');
    btn.textContent='Confirmar';
    btn.style.marginTop='6px';
    clueBox.appendChild(btn);
    btn.onclick=()=>checkInput(input,clue.answer);
  } else {
    const input=document.createElement('input');
    input.type='text';
    input.placeholder='Digite a senha';
    input.style.marginTop='8px';
    clueBox.appendChild(input);
    const btn=document.createElement('button');
    btn.textContent='Confirmar';
    btn.style.marginTop='6px';
    clueBox.appendChild(btn);
    btn.onclick=()=>checkInput(input,clue.answer);
  }

  if(index>=CLUES.length-1) finalReveal.style.display='block';
  else finalReveal.style.display='none';
  renderDots();
  saveState();
}

function checkInput(input,answer){
  if(input.value.trim().toLowerCase()===answer.toLowerCase()){
    index++; renderClue();
  } else {input.classList.add('error'); setTimeout(()=>input.classList.remove('error'),400); input.value='';}
}

startBtn.addEventListener('click',()=>{
  const val=startInput.value.trim();
  if(START_PASSWORD==="" || val.toUpperCase()===START_PASSWORD.toUpperCase()){
    startCard.style.display='none'; playArea.style.display='block'; renderClue();
  } else {startMsg.innerText='Senha incorreta.'; startInput.classList.add('error'); setTimeout(()=>startInput.classList.remove('error'),400);}
});
seeBtn.addEventListener('click',()=>{startCard.style.display='none'; playArea.style.display='block'; renderClue();});
prevBtn.addEventListener('click',()=>{if(index>0)index--; renderClue();});
nextBtn.addEventListener('click',()=>{if(index<CLUES.length-1)index++; renderClue();});
resetBtn.addEventListener('click',()=>{if(confirm('Redefinir progresso?')){index=0;saveState();renderClue();startCard.style.display='block';playArea.style.display='none';}});

finalBtn.addEventListener('click',()=>{
  if(finalInput.value.trim().toUpperCase()===FINAL_PASSWORD.toUpperCase()){
    finalMsg.style.color='lightgreen';
    finalMsg.innerText='Senha final aceita! Formulário liberado.';
    successForm.style.display='block';
  } else {
    finalMsg.style.color='#ff7b7b';
    finalMsg.innerText='Senha inválida.';
    finalInput.classList.add('error'); setTimeout(()=>finalInput.classList.remove('error'),400);
  }
});

leadForm.addEventListener('submit',(ev)=>{
  ev.preventDefault();
  const data={nome:document.getElementById('nome').value.trim(),email:document.getElementById('email').value.trim(),wh:document.getElementById('wh').value.trim(),timestamp:new Date().toISOString()};
  const leadsRaw=localStorage.getItem('fract_leads_v2')||'[]';
  const leads=JSON.parse(leadsRaw);
  leads.push(data);
  localStorage.setItem('fract_leads_v2',JSON.stringify(leads));
  formMsg.style.color='lightgreen';
  formMsg.innerText='Recebemos. Obrigado!';
  leadForm.reset();
});

loadState(); renderDots();
