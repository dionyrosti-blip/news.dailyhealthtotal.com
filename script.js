const images=['naturpfote-bottle.png',...Array.from({length:8},(_,i)=>`naturpfote-pdp${i+2}.png`)];
let current=0;const main=document.getElementById('mainImage'),counter=document.getElementById('counter'),thumbs=document.getElementById('thumbs');
function show(i){current=(i+images.length)%images.length;main.src='assets/'+images[current];counter.textContent=`${current+1} / ${images.length}`;[...thumbs.children].forEach((b,n)=>b.classList.toggle('active',n===current))}
images.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`Bild ${i+1}`);b.innerHTML=`<img src="assets/${name}" alt="">`;b.addEventListener('click',()=>show(i));thumbs.append(b)});show(0);
document.getElementById('prev').addEventListener('click',()=>show(current-1));document.getElementById('next').addEventListener('click',()=>show(current+1));
document.getElementById('reviewFilter').addEventListener('change',e=>{document.querySelectorAll('#reviewGrid blockquote').forEach(card=>{card.hidden=e.target.value!=='all'&&!card.dataset.tag.includes(e.target.value)})});
