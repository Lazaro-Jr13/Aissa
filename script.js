const surpriseBtn=document.getElementById('surpriseBtn');
const surpriseMessage=document.getElementById('surpriseMessage');
surpriseBtn.addEventListener('click',()=>{
  surpriseMessage.hidden=false;
  surpriseBtn.textContent='Uma surpresa aberta ❤️';
  surpriseBtn.disabled=true;
  for(let i=0;i<18;i++) makeHeart(true);
});
const hearts=document.querySelector('.hearts');
function makeHeart(burst=false){
  const heart=document.createElement('span');
  heart.className='heart';
  heart.textContent=['♡','♥','ღ'][Math.floor(Math.random()*3)];
  heart.style.left=Math.random()*100+'%';
  heart.style.fontSize=(12+Math.random()*18)+'px';
  const duration=burst?2+Math.random()*2:7+Math.random()*8;
  heart.style.animationDuration=duration+'s';
  if(burst){heart.style.top=(20+Math.random()*50)+'%';heart.style.left=(20+Math.random()*60)+'%'}
  hearts.appendChild(heart);
  setTimeout(()=>heart.remove(),duration*1000);
}
setInterval(()=>makeHeart(),850);

const musicPlayer=document.getElementById('musicPlayer');
const musicToggle=document.getElementById('musicToggle');
if(musicPlayer && musicToggle){
  musicToggle.addEventListener('click',async()=>{
    if(musicPlayer.paused){
      try{await musicPlayer.play();musicToggle.textContent='Ⅱ';musicToggle.setAttribute('aria-label','Pausar música');musicToggle.setAttribute('aria-pressed','true');}
      catch(error){musicToggle.textContent='↻';musicToggle.setAttribute('aria-label','Tentar tocar música novamente');}
    }else{
      musicPlayer.pause();musicToggle.textContent='▶';musicToggle.setAttribute('aria-label','Tocar música');musicToggle.setAttribute('aria-pressed','false');
    }
  });
  musicPlayer.addEventListener('ended',()=>{musicToggle.textContent='▶';musicToggle.setAttribute('aria-pressed','false');});
}
