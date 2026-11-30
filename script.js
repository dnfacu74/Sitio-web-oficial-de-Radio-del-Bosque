(() => {
 const bulbs=document.querySelector('.lights');
 const positions=Array.from({length:40},(_,i)=>i*9);
 positions.forEach((deg,i)=>{const b=document.createElement('i');b.className='bulb';const rad=deg*Math.PI/180; b.style.left=(50+50*Math.cos(rad))+'%';b.style.top=(50+50*Math.sin(rad))+'%';b.style.setProperty('--dur',(1.1+(i%7)*.22)+'s');b.style.setProperty('--delay',(-i*.18)+'s');bulbs.appendChild(b);});
 const menu=document.getElementById('menu'),mb=document.getElementById('menuButton');mb.addEventListener('click',()=>{menu.classList.toggle('open');mb.setAttribute('aria-expanded',menu.classList.contains('open'));});
 const STREAM_URL=''; // Pegá aquí la URL DIRECTA del streaming MP3/AAC de la emisora.
 const audio=new Audio();audio.preload='none';const play=document.getElementById('play'),pi=document.getElementById('playIcon'),pa=document.getElementById('pauseIcon'),volume=document.getElementById('volume'),status=document.getElementById('status'),err=document.getElementById('error');
 audio.volume=Number(volume.value);volume.addEventListener('input',()=>audio.volume=Number(volume.value));
 play.addEventListener('click',async()=>{if(!STREAM_URL){err.hidden=false;status.textContent='Falta configurar la señal de audio';return;}if(audio.paused){audio.src=STREAM_URL;try{await audio.play();err.hidden=true;}catch(e){err.hidden=false;status.textContent='No se pudo conectar al streaming';}}else audio.pause();});
 audio.addEventListener('playing',()=>{pi.hidden=true;pa.hidden=false;status.textContent='Streaming en vivo';err.hidden=true;});
 audio.addEventListener('pause',()=>{pi.hidden=false;pa.hidden=true;status.textContent='Transmisión pausada';});
 audio.addEventListener('error',()=>{err.hidden=false;status.textContent='Señal no disponible';});
})();