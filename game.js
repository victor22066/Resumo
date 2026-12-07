(() => {
 const $=id=>document.getElementById(id);
 const TYPES=['plain','mount','river','coast'];
 const ICON={plain:'🌿',mount:'⛰️',river:'🌊',coast:'🏖️'};
 const LABEL={plain:'Planície',mount:'Montanha',river:'Rio',coast:'Costa'};
 const locations=[...document.querySelectorAll('.location')];
 let deck,hands,scores,active,selected,chosen,round,discovered,passes,ended,logs;
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const addLog=s=>{logs.unshift(s);logs=logs.slice(0,9);$('log').innerHTML=logs.map(x=>`<div>• ${x}</div>`).join('')};
 const makeDeck=()=>{const d=[];for(let i=0;i<4;i++)for(let j=i;j<4;j++)d.push([TYPES[i],TYPES[j]]);return shuffle(d)};
 const canPlay=p=>chosen!==null&&p.includes(chosen);
 function render(){
  $('score0').textContent=scores[0]+' pts';$('score1').textContent=scores[1]+' pts';
  $('count0').textContent=hands[0].length+' peças';$('count1').textContent=hands[1].length+' peças';
  $('round').textContent='Rodada '+round;$('stock').textContent='Monte: '+deck.length;
  $('turnTitle').textContent=ended?'Expedição encerrada':'Vez do explorador '+(active?'vermelho':'azul');
  $('discovered').textContent=Object.keys(discovered).length+' descobertas';
  $('hand').innerHTML=hands[active].map((p,i)=>`<button class="tile ${selected===i?'selected':''}" data-index="${i}" aria-label="${LABEL[p[0]]} e ${LABEL[p[1]]}">${ICON[p[0]]} │ ${ICON[p[1]]}</button>`).join('');
  $('hand').querySelectorAll('[data-index]').forEach(b=>b.addEventListener('click',()=>{selected=Number(b.dataset.index);render();updateHint()}));
  locations.forEach((b,i)=>{b.classList.toggle('done',!!discovered[i]);b.classList.toggle('selected',chosen!==null&&Number(b.dataset.id)===chosen);b.innerHTML=discovered[i]?'✓':ICON[b.dataset.type]||b.textContent;let old=b.querySelector('.owner');if(old)old.remove();if(discovered[i]){const o=document.createElement('span');o.className='owner';o.textContent=discovered[i].player?'🔴':'🔵';b.append(o)}});
  $('explore').disabled=ended||selected<0||chosen===null||!!discovered[chosen]||!hands[active][selected]?.includes(locations[chosen]?.dataset.type);
  $('draw').disabled=ended||deck.length===0||hands[active].some(canPlay);
  $('pass').disabled=ended||deck.length>0||hands[active].some(canPlay);
  $('newGame').disabled=false;
 }
 function updateHint(){
  $('hint').textContent=chosen===null?'Selecione uma peça e depois um local do mapa.':'Local selecionado: '+LABEL[locations[chosen].dataset.type]+'. Escolha uma peça compatível.';
 }
 locations.forEach(b=>b.addEventListener('click',()=>{if(ended)return;const i=Number(b.dataset.id);if(discovered[i])return;chosen=i;render();updateHint();$('mapStatus').textContent='Local selecionado: '+LABEL[b.dataset.type]+'.'}));
 function next(){active=1-active;if(active===0)round++;selected=-1;chosen=null;render();updateHint();$('mapStatus').textContent='Selecione um novo local.'}
 function finish(){
  ended=true;render();const msg=scores[0]===scores[1]?'Empate na expedição!':scores[0]>scores[1]?'🔵 O explorador azul venceu!':'🔴 O explorador vermelho venceu!';
  $('end').hidden=false;$('end').innerHTML=`<h2>${msg}</h2><p>Azul: ${scores[0]} pontos • Vermelho: ${scores[1]} pontos</p><button class="btn primary" id="again">Jogar novamente</button>`;$('again').addEventListener('click',start);addLog('🏁 '+msg);
 }
 function explore(){
  if(ended||selected<0||chosen===null)return;
  const loc=locations[chosen],piece=hands[active][selected],player=active;
  if(discovered[chosen]||!piece.includes(loc.dataset.type))return;
  discovered[chosen]={player};scores[player]+=3;addLog((player?'🔴':'🔵')+' explorou '+LABEL[loc.dataset.type]+'. +3 pontos!');
  if(piece[0]===piece[1]){scores[player]+=2;addLog('✨ Peça dupla! +2 pontos.')}
  if(Math.random()<.24){scores[player]+=3;addLog('💎 Tesouro encontrado! +3 pontos.')}
  hands[player].splice(selected,1);passes=0;
  if(hands[player].length===0){finish();return}next();
 }
 $('explore').addEventListener('click',explore);
 $('draw').addEventListener('click',()=>{if(ended||!deck.length||hands[active].some(canPlay))return;hands[active].push(deck.pop());selected=-1;addLog((active?'🔴':'🔵')+' comprou uma peça.');render();updateHint()});
 $('pass').addEventListener('click',()=>{if(ended||deck.length||hands[active].some(canPlay))return;passes++;addLog((active?'🔴':'🔵')+' passou a vez.');if(passes>=2){finish();return}next()});
 function start(){deck=makeDeck();hands=[[],[]];for(let i=0;i<5;i++){hands[0].push(deck.pop());hands[1].push(deck.pop())}scores=[0,0];active=0;selected=-1;chosen=null;round=1;discovered={};passes=0;ended=false;logs=[];$('end').hidden=true;locations.forEach(b=>{b.classList.remove('selected','done');b.textContent=ICON[b.dataset.type]});addLog('Nova expedição iniciada. Boa exploração!');$('mapStatus').textContent='Nenhum local selecionado.';render();updateHint()}
 $('newGame').addEventListener('click',start);start();
})();