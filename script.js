document.addEventListener('DOMContentLoaded', () => {
  const cake = document.getElementById('cake');
  const audio = document.getElementById('birthdaySong');
  const container = document.getElementById('celebration');
  let spawner = null;
  let running = false;

  function randomInt(min, max){return Math.floor(Math.random()*(max-min+1))+min;}
  function spawnParticle(kind){
    const el=document.createElement('div');
    const left=randomInt(5,95)+'%';
    el.style.left=left; el.style.bottom='0';
    if(kind==='balloon'){el.className='balloon'; el.innerText='🎈'; el.style.fontSize=randomInt(18,36)+'px';}
    else{el.className='mini-heart'; el.innerText='❣️'; el.style.fontSize=randomInt(16,28)+'px';}
    container.appendChild(el);
    const duration=randomInt(4000,8000);
    el.style.animation=`floatUp ${duration}ms linear forwards`;
    setTimeout(()=>{if(el.parentNode) el.parentNode.removeChild(el);}, duration+100);
  }

  function startCelebration(){
    if(audio) audio.currentTime=0, audio.play().catch(()=>{});
    if(running){clearInterval(spawner); running=false; return;}
    running=true;
    spawner=setInterval(()=>{ const count=randomInt(1,3); for(let i=0;i<count;i++) spawnParticle(Math.random()<0.6?'balloon':'heart');},250);
    setTimeout(()=>{if(running){clearInterval(spawner); running=false;}},12000);
  }

  if(cake){
    cake.addEventListener('click', startCelebration);
    cake.addEventListener('keydown',(e)=>{if(e.key==='Enter'||e.key===' ') startCelebration();});
  }
});