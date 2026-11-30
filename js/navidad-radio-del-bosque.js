/* Decoración navideña superpuesta de Radio del Bosque.
   No reemplaza el logo ni modifica textos, colores, tipografías o controles. */
(() => {
  'use strict';
  if (document.getElementById('rdb-navidad')) return;

  const css = document.createElement('style');
  css.textContent = `
    #rdb-navidad{position:fixed;inset:0;z-index:850;pointer-events:none;overflow:hidden}
    #rdb-navidad .esquina{position:absolute;width:clamp(105px,17vw,205px);height:auto;filter:drop-shadow(0 3px 6px #0009)}
    #rdb-navidad .tl{top:0;left:0} #rdb-navidad .tr{top:0;right:0;transform:scaleX(-1)}
    #rdb-navidad .bl{bottom:0;left:0;transform:scaleY(-1)} #rdb-navidad .br{bottom:0;right:0;transform:scale(-1,-1)}
    #rdb-navidad .luz{animation:rdbBrillo 3.6s ease-in-out infinite}
    #rdb-navidad .luz:nth-of-type(2n){animation-delay:-1.1s}
    #rdb-navidad .luz:nth-of-type(3n){animation-delay:-2.2s}
    @keyframes rdbBrillo{0%,100%{opacity:.55;filter:drop-shadow(0 0 2px #f6c66b)}50%{opacity:1;filter:drop-shadow(0 0 9px #ffd982)}}
    .rdb-navidad-logo{position:relative;display:block;width:180px;height:180px;margin:24px auto;isolation:isolate}
    .rdb-navidad-logo>.hero__logo-top{display:block;width:100%;height:100%;margin:0;position:relative;z-index:2}
    .rdb-navidad-corona{position:absolute;inset:-17px;width:calc(100% + 34px);height:calc(100% + 34px);z-index:3;overflow:visible;filter:drop-shadow(0 2px 5px #0009)}
    .rdb-navidad-gorro{position:absolute;z-index:5;width:88px;height:76px;top:-32px;right:-20px;transform:rotate(18deg);filter:drop-shadow(0 4px 5px #0009)}
    #rdb-navidad .nieve{position:absolute;inset:0;width:100%;height:100%;opacity:.38}
    #rdb-navidad .nieve circle{fill:white;animation:rdbCaer 12s linear infinite}
    #rdb-navidad .nieve circle:nth-child(3n){animation-duration:17s;animation-delay:-7s}
    #rdb-navidad .nieve circle:nth-child(2n){animation-duration:14s;animation-delay:-4s}
    @keyframes rdbCaer{from{transform:translateY(-30px)}to{transform:translateY(740px)}}
    @media(max-width:768px){.rdb-navidad-logo{width:140px;height:140px}.rdb-navidad-corona{inset:-14px;width:calc(100% + 28px);height:calc(100% + 28px)}.rdb-navidad-gorro{width:70px;height:61px;top:-27px;right:-17px}#rdb-navidad .esquina{width:clamp(90px,22vw,145px)}}
    @media(prefers-reduced-motion:reduce){#rdb-navidad .luz,#rdb-navidad .nieve circle{animation:none!important}#rdb-navidad .nieve{display:none}}
  `;
  document.head.appendChild(css);

  const rama = `
    <path d="M5 5Q45 15 70 52T151 119" fill="none" stroke="#173d28" stroke-width="17" stroke-linecap="round"/>
    <path d="M5 5Q45 15 70 52T151 119" fill="none" stroke="#326342" stroke-width="9" stroke-linecap="round"/>
    <g stroke="#245337" stroke-width="4" stroke-linecap="round"><path d="M22 18L8 5m26 25L15 33m34 2L36 15m33 42L49 39m39 39L70 57m40 43L91 78m43 30l-10-22M24 18l8-17m25 31l5-20m27 44l14-15m12 35l18-10"/></g>
    <g fill="#34734a"><ellipse cx="18" cy="12" rx="14" ry="4" transform="rotate(28 18 12)"/><ellipse cx="46" cy="36" rx="16" ry="4" transform="rotate(35 46 36)"/><ellipse cx="75" cy="60" rx="17" ry="4" transform="rotate(35 75 60)"/><ellipse cx="111" cy="94" rx="17" ry="4" transform="rotate(35 111 94)"/></g>
    <g fill="#a71928" stroke="#e7bd76" stroke-width="2"><circle cx="48" cy="40" r="7"/><circle cx="94" cy="79" r="8"/><circle cx="135" cy="108" r="7"/></g>
    <g fill="#c18a48" stroke="#f0cf8b" stroke-width="1"><path d="M68 51q-12 10 0 19q12-9 0-19m0 2v15m-7-8h14"/><path d="M113 87q-11 9 0 17q11-8 0-17m0 2v13m-6-7h12"/></g>
    <g fill="#ffdb91"><circle class="luz" cx="28" cy="22" r="3"/><circle class="luz" cx="62" cy="50" r="3"/><circle class="luz" cx="84" cy="68" r="3"/><circle class="luz" cx="111" cy="94" r="3"/><circle class="luz" cx="146" cy="115" r="3"/></g>`;
  const esquina = (clase) => `<svg class="esquina ${clase}" viewBox="0 0 160 125" aria-hidden="true">${rama}</svg>`;
  const layer = document.createElement('div');
  layer.id = 'rdb-navidad';
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML = esquina('tl')+esquina('tr')+esquina('bl')+esquina('br')+
    '<svg class="nieve" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">'+
    Array.from({length:28},(_,i)=>'<circle cx="'+((i*137+41)%1000)+'" cy="'+((i*83+17)%700)+'" r="'+(i%4===0?1.8:1.1)+'"/>').join('')+'</svg>';
  document.body.appendChild(layer);

  const logo = document.querySelector('.hero__logo-top');
  if (!logo || logo.parentElement.classList.contains('rdb-navidad-logo')) return;
  const wrap = document.createElement('span');
  wrap.className = 'rdb-navidad-logo';
  logo.parentNode.insertBefore(wrap,logo);
  wrap.appendChild(logo);

  const corona = document.createElementNS('http://www.w3.org/2000/svg','svg');
  corona.setAttribute('class','rdb-navidad-corona');
  corona.setAttribute('viewBox','0 0 220 220');
  corona.innerHTML = `
    <defs><linearGradient id="rdbPino" x2="1" y2="1"><stop stop-color="#62874b"/><stop offset=".55" stop-color="#17452b"/><stop offset="1" stop-color="#0b2c1b"/></linearGradient><radialGradient id="rdbRojo"><stop stop-color="#ffb2a0"/><stop offset=".48" stop-color="#bd2630"/><stop offset="1" stop-color="#5d101a"/></radialGradient></defs>
    <circle cx="110" cy="110" r="94" fill="none" stroke="url(#rdbPino)" stroke-width="18" stroke-dasharray="9 3" stroke-linecap="round"/>
    <circle cx="110" cy="110" r="82" fill="none" stroke="#397347" stroke-width="7" stroke-dasharray="4 5"/>
    <g fill="url(#rdbRojo)" stroke="#e6bd75" stroke-width="1.5"><circle cx="110" cy="15" r="8"/><circle cx="181" cy="66" r="7"/><circle cx="177" cy="151" r="8"/><circle cx="110" cy="205" r="7"/><circle cx="38" cy="153" r="8"/><circle cx="38" cy="67" r="7"/></g>
    <g fill="#c18a48" stroke="#f1d18d"><path d="M75 22q-14 7-7 21q12 7 19-5q2-12-12-16m0 4v24m-10-13h20"/><path d="M194 104q-14 7-7 21q12 7 19-5q2-12-12-16m0 4v24m-10-13h20"/><path d="M28 103q-14 7-7 21q12 7 19-5q2-12-12-16m0 4v24m-10-13h20"/></g>
    <g fill="#ffdb91"><circle class="luz" cx="146" cy="27" r="3"/><circle class="luz" cx="193" cy="132" r="3"/><circle class="luz" cx="147" cy="191" r="3"/><circle class="luz" cx="26" cy="132" r="3"/><circle class="luz" cx="72" cy="190" r="3"/><circle class="luz" cx="27" cy="88" r="3"/></g>`;
  wrap.appendChild(corona);

  const gorro = document.createElementNS('http://www.w3.org/2000/svg','svg');
  gorro.setAttribute('class','rdb-navidad-gorro');
  gorro.setAttribute('viewBox','0 0 120 100');
  gorro.innerHTML = `
    <defs><linearGradient id="rdbRojoGorro" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#f0443e"/><stop offset=".5" stop-color="#b91020"/><stop offset="1" stop-color="#690b17"/></linearGradient><linearGradient id="rdbPeluche" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#d9d7d0"/></linearGradient></defs>
    <path d="M12 74C20 42 47 12 88 8C84 34 91 54 111 72C80 86 43 91 12 74Z" fill="url(#rdbRojoGorro)" stroke="#7c111a" stroke-width="2"/>
    <path d="M17 70C43 80 78 76 108 68L117 83C86 99 39 101 8 83Z" fill="url(#rdbPeluche)" stroke="#c9c6bd" stroke-width="2"/>
    <g fill="#fff"><circle cx="24" cy="81" r="4"/><circle cx="43" cy="88" r="4"/><circle cx="64" cy="89" r="4"/><circle cx="85" cy="85" r="4"/><circle cx="103" cy="78" r="4"/></g>
    <circle cx="88" cy="8" r="13" fill="#fff" stroke="#d8d5cc" stroke-width="2"/><g fill="#fff"><circle cx="82" cy="2" r="4"/><circle cx="95" cy="7" r="4"/><circle cx="87" cy="16" r="4"/></g>`;
  wrap.appendChild(gorro);
})();