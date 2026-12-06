const pages=['welcome','memories','letter','end','surprise'];
const photos=[
 ['A little world of our own','Some moments are small, but somehow they stay with us.'],
 ['A field full of little things','Even the simplest views can turn into lovely memories.'],
 ['Evening conversations','A little calm, a little wonder, and a moment to keep.'],
 ['A moment worth keeping','Some pages deserve a place in the scrapbook.'],
 ['The little details','The smallest things can mean the most.'],
 ['A daydream in flowers','A soft little reminder to notice beautiful things.'],
 ['A tiny reminder','There is always a reason to keep a little joy close.'],
 ['A page from our story','And this is one more page worth remembering.']
];
let page=0,photo=0;
function show(id){page=pages.indexOf(id);render()}
function render(){
 pages.forEach((p,i)=>document.getElementById(p).classList.toggle('active',i===page));
 document.getElementById('back').style.display=page===0||page===4?'none':'inline-block';
 document.getElementById('next').style.display=page>=3?'none':'inline-block';
 document.getElementById('counter').textContent=page===1?String(photo+1).padStart(2,'0')+' / 08':String(page+1).padStart(2,'0')+' / 04';
 if(page===1) updatePhoto();
}
function updatePhoto(){
 document.getElementById('memoryPhoto').src='images/photo-'+String(photo+1).padStart(2,'0')+'.jpg';
 document.getElementById('memoryTitle').textContent=photos[photo][0];
 document.getElementById('memoryText').textContent=photos[photo][1];
 document.getElementById('memoryCount').textContent='MEMORY '+String(photo+1).padStart(2,'0');
}
function next(){
 if(page===1){if(photo<photos.length-1){photo++;updatePhoto()}else show('letter')}
 else if(page===0)show('memories');else if(page===2)show('end');
}
function prev(){
 if(page===1){if(photo>0){photo--;updatePhoto()}else show('welcome')}
 else if(page===2)show('memories');else if(page===3)show('letter');
}
function openSurprise(){show('surprise');for(let i=0;i<34;i++)setTimeout(makeHeart,i*65)}
function makeHeart(){
 const h=document.createElement('span');h.className='heart';h.textContent=['♡','♥','💗','💕','✧'][Math.floor(Math.random()*5)];
 h.style.setProperty('--x',Math.random()*100+'vw');h.style.setProperty('--s',(14+Math.random()*25)+'px');h.style.setProperty('--d',(3+Math.random()*3)+'s');
 document.body.appendChild(h);setTimeout(()=>h.remove(),6500);
}
render();
