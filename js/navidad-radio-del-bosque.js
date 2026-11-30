/* Navidad premium superpuesta — Radio del Bosque.
   Capa visual: no cambia el contenido, la estructura ni los estilos base de la página. */
(() => {
  'use strict';
  if (document.getElementById('rdb-navidad-premium')) return;

  const style = document.createElement('style');
  style.id = 'rdb-navidad-premium-style';
  style.textContent = `
    #rdb-navidad-premium{position:fixed;inset:0;z-index:1200;pointer-events:none;overflow:hidden}
    #rdb-navidad-premium svg{display:block}
    #rdb-navidad-premium .rama-esquina{position:absolute;width:clamp(220px,31vw,520px);height:auto;filter:drop-shadow(0 4px 9px rgba(0,0,0,.65))}
    #rdb-navidad-premium .tl{top:0;left:0}
    #rdb-navidad-premium .tr{top:0;right:0;transform:scaleX(-1)}
    #rdb-navidad-premium .bl{bottom:0;left:0;transform:scaleY(-1)}
    #rdb-navidad-premium .br{bottom:0;right:0;transform:scale(-1,-1)}
    #rdb-navidad-premium .guirnalda-superior{position:absolute;top:0;left:0;width:100%;height:clamp(95px,17vh,175px);filter:drop-shadow(0 3px 7px #000b)}
    #rdb-navidad-premium .guirnalda-inferior{position:absolute;bottom:0;left:0;width:100%;height:clamp(60px,10vh,110px);opacity:.92;filter:drop-shadow(0 -3px 7px #000b)}
    #rdb-navidad-premium .luz{animation:rdbLuzNavidad 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
    #rdb-navidad-premium .luz:nth-of-type(3n){animation-delay:-1.1s}
    #rdb-navidad-premium .luz:nth-of-type(4n){animation-delay:-2.1s}
    @keyframes rdbLuzNavidad{0%,100%{opacity:.58;filter:drop-shadow(0 0 2px #f8ce79)}50%{opacity:1;filter:drop-shadow(0 0 8px #ffdf91) drop-shadow(0 0 16px #e8a83e)}}
    .rdb-navidad-logo{position:relative;display:block;width:180px;height:180px;margin:24px auto;isolation:isolate}
    .rdb-navidad-logo>.hero__logo-top{display:block;width:100%;height:100%;margin:0;position:relative;z-index:2}
    .rdb-navidad-corona{position:absolute;inset:-24px;width:calc(100% + 48px);height:calc(100% + 48px);z-index:3;overflow:visible;filter:drop-shadow(0 3px 7px #000b)}
    .rdb-navidad-gorro{position:absolute;z-index:5;width:102px;height:88px;top:-39px;right:-25px;transform:rotate(17deg);filter:drop-shadow(0 5px 6px #000b)}
    #rdb-navidad-premium .nieve{position:absolute;inset:0;width:100%;height:100%;opacity:.32}
    #rdb-navidad-premium .nieve circle{fill:#fff;filter:drop-shadow(0 0 3px #fff);animation:rdbNevada 16s linear infinite}
    #rdb-navidad-premium .nieve circle:nth-child(3n){animation-duration:21s;animation-delay:-8s}
    #rdb-navidad-premium .nieve circle:nth-child(2n){animation-duration:13s;animation-delay:-5s}
    @keyframes rdbNevada{from{transform:translateY(-24px)}to{transform:translateY(760px)}}
    @media(max-width:768px){
      .rdb-navidad-logo{width:140px;height:140px}
      .rdb-navidad-corona{inset:-19px;width:calc(100% + 38px);height:calc(100% + 38px)}
      .rdb-navidad-gorro{width:80px;height:69px;top:-31px;right:-20px}
      #rdb-navidad-premium .rama-esquina{width:clamp(145px,37vw,280px)}
      #rdb-navidad-premium .guirnalda-superior{height:105px}
    }
    @media(max-width:480px){
      .rdb-navidad-logo{width:120px;height:120px}
      #rdb-navidad-premium .rama-esquina{width:clamp(125px,39vw,190px)}
      #rdb-navidad-premium .guirnalda-superior{height:78px}
      #rdb-navidad-premium .guirnalda-inferior{height:55px}
    }
    @media(prefers-reduced-motion:reduce){
      #rdb-navidad-premium .luz,#rdb-navidad-premium .nieve circle{animation:none!important}
      #rdb-navidad-premium .nieve{display:none!important}
    }
  `;
  document.head.appendChild(style);

  const pine = `
    <path d="M-12 10 C45 2 82 38 126 67 S220 112 292 160" fill="none" stroke="#102d1d" stroke-width="29" stroke-linecap="round"/>
    <path d="M-12 10 C45 2 82 38 126 67 S220 112 292 160" fill="none" stroke="#244d31" stroke-width="20" stroke-linecap="round"/>
    <path d="M-12 10 C45 2 82 38 126 67 S220 112 292 160" fill="none" stroke="#527447" stroke-width="5" stroke-linecap="round" opacity=".75"/>
    <g stroke="#173c26" stroke-width="5" stroke-linecap="round">
      <path d="M15 18L-3 -2m28 23L2 34m39 0L25 5m42 44L43 22m45 54L66 39m53 50L90 58m58 51L119 78m61 50L151 98m65 45L176 117m66 40L194 132"/>
      <path d="M20 17L28 -8m30 34L67 0m34 54L118 28m27 63L164 63m31 63L219 99"/>
    </g>
    <g fill="#376c42">
      <ellipse cx="7" cy="6" rx="24" ry="6" transform="rotate(20 7 6)"/><ellipse cx="36" cy="31" rx="25" ry="6" transform="rotate(31 36 31)"/>
      <ellipse cx="69" cy="52" rx="28" ry="6" transform="rotate(31 69 52)"/><ellipse cx="105" cy="78" rx="28" ry="6" transform="rotate(31 105 78)"/>
      <ellipse cx="145" cy="105" rx="29" ry="6" transform="rotate(31 145 105)"/><ellipse cx="187" cy="132" rx="30" ry="6" transform="rotate(31 187 132)"/>
    </g>
    <g fill="#9e1823" stroke="#e6b96d" stroke-width="2.2">
      <circle cx="51" cy="47" r="13"/><circle cx="137" cy="103" r="11"/><circle cx="224" cy="151" r="12"/>
    </g>
    <g fill="#f6a99a" opacity=".75"><ellipse cx="46" cy="42" rx="4" ry="7" transform="rotate(-35 46 42)"/><ellipse cx="132" cy="98" rx="3.5" ry="6" transform="rotate(-35 132 98)"/><ellipse cx="219" cy="146" rx="4" ry="7" transform="rotate(-35 219 146)"/></g>
    <g fill="#8b5728" stroke="#d5a65e" stroke-width="1.4">
      <path d="M91 63q-19 5-13 24q8 16 19 3q10-17-6-27zm-6 6l13 15m-17-5l18 1m-12-15l-2 25"/>
      <path d="M190 118q-17 6-11 22q8 14 18 2q8-15-7-24zm-6 6l12 13m-16-4l17 0m-10-12l-2 21"/>
    </g>
    <g fill="#ffdf9b">
      <circle class="luz" cx="22" cy="20" r="4"/><circle class="luz" cx="76" cy="56" r="4"/><circle class="luz" cx="112" cy="82" r="4"/>
      <circle class="luz" cx="169" cy="121" r="4"/><circle class="luz" cx="249" cy="158" r="4"/>
    </g>`;
  const corner = cls => `<svg class="rama-esquina ${cls}" viewBox="0 0 300 180" aria-hidden="true">${pine}</svg>`;

  const layer = document.createElement('div');
  layer.id = 'rdb-navidad-premium';
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML =
    corner('tl')+corner('tr')+corner('bl')+corner('br')+
    `<svg class="guirnalda-superior" viewBox="0 0 1600 180" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 20 Q300 95 520 55 T1000 60 T1600 18" fill="none" stroke="#173d26" stroke-width="18"/>
      <path d="M0 17 Q300 92 520 52 T1000 57 T1600 15" fill="none" stroke="#35643b" stroke-width="10"/>
      <g fill="#2d5b35" stroke="#173d26" stroke-width="3">
        <path d="M80 38l-34 30 47-17-25 36 47-30-10 39 33-47-3 48 24-49-10-38z"/>
        <path d="M390 67l-36 27 49-14-26 38 49-29-8 39 31-45-2 48 23-49-9-38z"/>
        <path d="M760 57l-36 28 49-14-26 38 49-29-8 39 31-45-2 48 23-49-9-38z"/>
        <path d="M1160 58l-36 28 49-14-26 38 49-29-8 39 31-45-2 48 23-49-9-38z"/>
        <path d="M1480 25l-36 28 49-14-26 38 49-29-8 39 31-45-2 48 23-49-9-38z"/>
      </g>
      <g fill="#a71928" stroke="#e7c17a" stroke-width="3"><circle cx="145" cy="66" r="17"/><circle cx="550" cy="73" r="14"/><circle cx="1030" cy="70" r="16"/><circle cx="1430" cy="47" r="17"/></g>
      <g fill="#8b5728" stroke="#d6ad69" stroke-width="2"><path d="M265 54q-18 8-10 27q9 17 20 2q10-17-10-29zm-7 7l16 17m-20-6h21"/><path d="M1260 58q-18 8-10 27q9 17 20 2q10-17-10-29zm-7 7l16 17m-20-6h21"/></g>
      <g fill="#ffdf9b"><circle class="luz" cx="205" cy="69" r="4"/><circle class="luz" cx="330" cy="79" r="4"/><circle class="luz" cx="660" cy="67" r="4"/><circle class="luz" cx="870" cy="62" r="4"/><circle class="luz" cx="1120" cy="67" r="4"/><circle class="luz" cx="1370" cy="48" r="4"/></g>
    </svg>
    <svg class="guirnalda-inferior" viewBox="0 0 1600 110" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 108 Q230 12 410 63 T820 68 T1200 55 T1600 105" fill="none" stroke="#173d26" stroke-width="17"/>
      <path d="M0 108 Q230 12 410 63 T820 68 T1200 55 T1600 105" fill="none" stroke="#35643b" stroke-width="9"/>
      <g fill="#a71928" stroke="#e7c17a" stroke-width="2.5"><circle cx="170" cy="58" r="12"/><circle cx="610" cy="68" r="11"/><circle cx="1010" cy="64" r="12"/><circle cx="1440" cy="78" r="12"/></g>
      <g fill="#ffdf9b"><circle class="luz" cx="80" cy="78" r="4"/><circle class="luz" cx="320" cy="50" r="4"/><circle class="luz" cx="780" cy="70" r="4"/><circle class="luz" cx="1210" cy="60" r="4"/><circle class="luz" cx="1540" cy="91" r="4"/></g>
    </svg>
    <svg class="nieve" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">`+
    Array.from({length:30},(_,i)=>`<circle cx="${(i*137+41)%1000}" cy="${(i*83+17)%700}" r="${i%4===0?1.8:1.1}"/>`).join('')+
    '</svg>';
  document.body.appendChild(layer);

  const logo = document.querySelector('.hero__logo-top');
  if (!logo || logo.parentElement.classList.contains('rdb-navidad-logo')) return;
  const wrap = document.createElement('span');
  wrap.className = 'rdb-navidad-logo';
  logo.parentNode.insertBefore(wrap, logo);
  wrap.appendChild(logo);

  const wreath = document.createElementNS('http://www.w3.org/2000/svg','svg');
  wreath.setAttribute('class','rdb-navidad-corona');
  wreath.setAttribute('viewBox','0 0 240 240');
  wreath.innerHTML = `
    <defs><linearGradient id="rdbWreathPine" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#68894c"/><stop offset=".5" stop-color="#174329"/><stop offset="1" stop-color="#092819"/></linearGradient><radialGradient id="rdbWreathRed"><stop stop-color="#ffb9a6"/><stop offset=".42" stop-color="#c3212c"/><stop offset="1" stop-color="#5b0b16"/></radialGradient></defs>
    <circle cx="120" cy="120" r="101" fill="none" stroke="#102e1d" stroke-width="27"/>
    <circle cx="120" cy="120" r="101" fill="none" stroke="url(#rdbWreathPine)" stroke-width="22" stroke-dasharray="12 4" stroke-linecap="round"/>
    <circle cx="120" cy="120" r="88" fill="none" stroke="#38683a" stroke-width="9" stroke-dasharray="5 4"/>
    <g stroke="#214d2d" stroke-width="4" stroke-linecap="round"><path d="M44 55l-20-19m27 27L17 58m45-12L48 20m122 22l22-20m-28 29l36-4m-17 20l25 12M46 163l-22 19m32-25l-9 32m101-26l21 19m-27-27l10 32"/></g>
    <g fill="url(#rdbWreathRed)" stroke="#e6c27a" stroke-width="2"><circle cx="120" cy="18" r="10"/><circle cx="196" cy="70" r="9"/><circle cx="198" cy="164" r="10"/><circle cx="120" cy="222" r="9"/><circle cx="42" cy="164" r="10"/><circle cx="42" cy="70" r="9"/></g>
    <g fill="#8b5728" stroke="#d7ad69" stroke-width="1.5"><path d="M76 27q-16 8-8 25q9 17 20 2q9-17-12-27zm-6 7l16 17m-20-6h21"/><path d="M211 108q-16 8-8 25q9 17 20 2q9-17-12-27zm-6 7l16 17m-20-6h21"/><path d="M29 108q-16 8-8 25q9 17 20 2q9-17-12-27zm-6 7l16 17m-20-6h21"/></g>
    <g fill="#ffdf9b"><circle class="luz" cx="158" cy="29" r="3.5"/><circle class="luz" cx="218" cy="132" r="3.5"/><circle class="luz" cx="158" cy="211" r="3.5"/><circle class="luz" cx="22" cy="132" r="3.5"/><circle class="luz" cx="81" cy="211" r="3.5"/><circle class="luz" cx="22" cy="85" r="3.5"/></g>`;
  wrap.appendChild(wreath);

  const hat = document.createElementNS('http://www.w3.org/2000/svg','svg');
  hat.setAttribute('class','rdb-navidad-gorro');
  hat.setAttribute('viewBox','0 0 130 108');
  hat.innerHTML = `
    <defs><linearGradient id="rdbSantaRed" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff5a4e"/><stop offset=".45" stop-color="#c41425"/><stop offset="1" stop-color="#650b19"/></linearGradient><linearGradient id="rdbSantaFur" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#d7d6d0"/></linearGradient></defs>
    <path d="M10 79C18 43 49 8 94 8C88 37 98 61 120 78C88 95 42 98 10 79Z" fill="url(#rdbSantaRed)" stroke="#690c17" stroke-width="2"/>
    <path d="M16 76C47 88 87 82 119 73L126 89C91 107 40 108 6 91Z" fill="url(#rdbSantaFur)" stroke="#c9c6bd" stroke-width="2"/>
    <g fill="#fff"><circle cx="21" cy="87" r="5"/><circle cx="43" cy="95" r="5"/><circle cx="66" cy="97" r="5"/><circle cx="90" cy="92" r="5"/><circle cx="111" cy="83" r="5"/></g>
    <circle cx="94" cy="9" r="15" fill="#fff" stroke="#d9d6cf" stroke-width="2"/><g fill="#fff"><circle cx="87" cy="2" r="5"/><circle cx="102" cy="7" r="5"/><circle cx="94" cy="18" r="5"/></g>`;
  wrap.appendChild(hat);
})();