function catalog(cast){
 const list=cast?D.cast.map(n=>n[en]):D.worlds
 return `<article class="catalog"><div class="over">CHROMEK1D　/　${t('Архив','Archive')}</div><h2>${cast?t('Персонажи','Characters'):t('Вселенные','Universes')}</h2>
<a class="feature ${cast?'char':''}" href="${cast?'#killian':'#crypt'}"><small>WINTER CHAPTER</small><h3>${cast?kh():'Crypt Academy'} ↗</h3></a>
<div class="closed">${list.map(a=>`<div>${a}<small>${lock} ${later()}</small></div>`).join('')}</div></article>`
}
const pack=$('#pack')
function pass(){
 pack.innerHTML=`<button class="x" aria-label="${t('Закрыть','Close')}">×</button><div class="holder">
 <button class="foil" aria-label="${t('Открыть упаковку','Open pack')}"><div class="over">CHROMEK1D</div>${flake}<b>Crypt<br><i>Academy</i></b><small>WINTER EDITION　/　01</small><strong>${t('Вскрыть пакет','Tear open')} ↗</strong></button>
 <button class="pass" aria-label="${t('Перевернуть','Flip')}"><span class="front"><img src="killian.webp" alt=""><span class="over">✧　WINTER PASS　/　SSR</span><span class="tagname">Killian Morhen <small>№ 12　/　XENOBIOLOGY</small></span></span>
 <span class="back">${flake}<b>Crypt Academy</b><i>I bite, you make me purr.</i><small>IV　/　SNOW LEOPARD<br>CHROMEK1D　✧　01</small></span></button></div><p>${t('Нажми на карту, чтобы перевернуть','Tap the card to flip it')}</p>`
 const card=$('.pass'),foil=$('.foil')
 function reveal(){opened=true;set('pass','1');pack.classList.add('open');foil.disabled=true;card.disabled=false;card.focus();$('#collect').textContent='✦ '+t('Мой пропуск','My pass')}
 pack.classList.toggle('open',opened);card.disabled=!opened;foil.disabled=opened
 pack.showModal()
 $('.x').onclick=()=>pack.close()
 foil.onclick=reveal;card.onclick=()=>card.classList.toggle('turn')
 let h=$('.holder')
 h.onpointermove=e=>{let b=h.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;h.style.setProperty('--tilt',`rotateX(${(y-.5)*-28}deg) rotateY(${(x-.5)*38}deg)`);h.style.setProperty('--shine',x*100+'%')}
 h.onpointerleave=()=>h.style.removeProperty('--tilt')
 pack.onclose=()=>{pack.innerHTML=''}
}
const worlds=['crypt','story','places','guests','feed','downloads'],people=['killian','files','warnings']
function show(){
 if(pack.open)pack.close()
 const key=location.hash.slice(1)||'crypt',isWorld=worlds.includes(key),isPerson=people.includes(key)
 document.documentElement.lang=en?'en':'ru';document.title=(isPerson?kh():isWorld?'Crypt Academy':t('Архив','Archive'))+' · CHROMEK1D'
 $('header').innerHTML=`<a class="brand" href="#crypt"><svg viewBox="0 0 52 48" width="48" height="44" aria-hidden="true"><path fill="currentColor" d="M24 0Q26 20 47 23Q26 25 24 48Q21 27 1 23Q21 20 24 0M43 0L45 7L52 9L45 11L43 18L41 11L34 9L41 7Z"/><ellipse cx="24" cy="24" rx="26" ry="8" transform="rotate(-32 24 24)" stroke="currentColor" fill="none"/></svg>CHROMEK1D</a>
<nav>${nav('worlds',t('Вселенные','Universes'))}${nav('characters',t('Персонажи','Characters'))}${nav('files',t('Скачать','Downloads'))}</nav>
<div class="tools"><button id="weather" aria-pressed="${snow}" aria-label="${t('Снег','Snow')}">${flake}</button><button id="lang" aria-label="${t('Switch to English','Переключить на русский')}">${t('RU','EN')} <span>${t('EN','RU')}</span></button></div>`
 $('main').innerHTML=isWorld?world():isPerson?character():['worlds','characters'].includes(key)?catalog(key==='characters'):`<article class="catalog"><h2>${lock} ${later()}</h2>${nav('crypt','← Crypt Academy')}</article>`
 $('footer').innerHTML=`<small>CHROMEK1D　✧　LORE ARCHIVE　/　18+</small>${ext(D.links[2],'Telegram')}${nav('crypt','Crypt Academy ↑')}`
 if(isWorld){place();guests();$('.flakes').innerHTML=Array.from({length:60},()=>`<i style="left:${Math.random()*100}%;animation-delay:-${Math.random()*22}s;animation-duration:${10+Math.random()*16}s"></i>`).join('')}
 if(isPerson){files();$('#collect').onclick=pass}
 document.body.classList.toggle('snow',snow)
 $('#weather').onclick=e=>{snow=!snow;set('snow',+snow);document.body.classList.toggle('snow',snow);e.currentTarget.setAttribute('aria-pressed',snow)}
 $('#lang').onclick=()=>{let sy=scrollY;en=+!en;set('lang',en?'en':'ru');show();scrollTo(0,sy)}
 const anchor=[...worlds,...people].includes(key)&&document.getElementById(key)
 if(anchor)anchor.scrollIntoView();else scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.loc){loc=+b.dataset.loc;place()}
 if(b.dataset.filter){filter=b.dataset.filter;guests()}
 if(b.dataset.kit){kit=b.dataset.kit;files()}
})
window.addEventListener('hashchange',show);show()

