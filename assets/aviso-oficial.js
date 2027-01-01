(function(){
  var KEY='omz_aviso_oficial',DAYS=30;
  try{var t=+localStorage.getItem(KEY);if(t&&Date.now()-t<DAYS*864e5)return;}catch(e){}
  var css='.avo{position:fixed;inset:0 0 auto 0;z-index:61;background:#2e434a;color:#efe8da;font:500 12px/1.25 Mulish,system-ui,sans-serif;letter-spacing:.02em;text-align:center}'
  +'.avo__bar{min-height:28px;display:flex;align-items:center;justify-content:center;gap:2px 12px;flex-wrap:wrap;padding:4px 38px 4px 12px}'
  +'.avo a{color:#fff;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.35);white-space:nowrap}.avo a:hover{border-color:#fff}'
  +'.avo__sep{opacity:.4}.avo__lead{opacity:.9}'
  +'.avo__x{position:absolute;right:6px;top:0;width:28px;height:28px;border:0;background:none;color:#efe8da;font-size:14px;cursor:pointer;opacity:.75}.avo__x:hover{opacity:1}'
  +'.avo__more{background:none;border:0;border-bottom:1px solid rgba(255,255,255,.45);color:#fff;font:inherit;padding:0;cursor:pointer}'
  +'.avo__in{display:flex;gap:12px;align-items:center}'
  +'.avo__panel{display:none;padding:6px 16px 10px;border-top:1px solid rgba(255,255,255,.12)}.avo.open .avo__panel{display:block}'
  +'.avo__rows{display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap}'
  +'.avo__note{margin-top:7px;opacity:.75;font-size:11.5px}'
  +'.avo__m{display:none}'
  +'@media(max-width:1180px){.avo__in,.avo__d{display:none}.avo__m{display:inline}.avo a.avo__m{display:inline-block}.avo__rows{flex-direction:column;gap:9px;padding-top:2px}.avo__rows .avo__sep{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var S='<span class="avo__sep">·</span>';
  function main(c){return '<a class="'+c+'" href="https://www.omz.cl">omz.cl</a>'+(c?'':S)
   +'<a class="'+c+'" href="https://wa.me/56996434809" target="_blank" rel="noopener">WhatsApp +56 9 9643 4809</a>'+(c?'':S)
   +'<a class="'+c+'" href="https://www.instagram.com/olasdematanzas/" target="_blank" rel="noopener">Instagram @olasdematanzas</a>'+(c?'':S)
   +'<a class="'+c+'" href="https://www.facebook.com/omzcl" target="_blank" rel="noopener">Facebook /omzcl</a>';}
  var d=document.createElement('div');d.className='avo';d.setAttribute('role','note');
  d.innerHTML='<div class="avo__bar"><span class="avo__lead"><span class="avo__d">Nuestros únicos canales oficiales</span><span class="avo__m">Únicos canales oficiales</span></span>'
  +'<span class="avo__in">'+S+main('')+'</span>'
  +'<button class="avo__more" type="button" aria-expanded="false"></button>'
  +'<button class="avo__x" type="button" aria-label="Cerrar aviso">✕</button></div>'
  +'<div class="avo__panel"><div class="avo__rows">'+main('avo__m')
  +'<a href="https://wa.me/56966889094" target="_blank" rel="noopener">Restaurant Marvento: WhatsApp +56 9 6688 9094</a>'+S
  +'<a href="mailto:info@omz.cl">info@omz.cl</a></div>'
  +'<div class="avo__note">No tenemos otras cuentas ni otros números. Si te escriben desde otro, no somos nosotros.</div></div>';
  document.body.insertBefore(d,document.body.firstChild);
  var nav=document.querySelector('.nav');
  function fit(){if(nav)nav.style.top=d.offsetHeight+'px';}
  var m=d.querySelector('.avo__more');
  function lbl(){var o=d.classList.contains('open');m.innerHTML=o?'Ocultar':'<span class="avo__d">Ver todos</span><span class="avo__m">Ver canales</span>';m.setAttribute('aria-expanded',o);}
  lbl();fit();addEventListener('resize',fit);
  m.onclick=function(){d.classList.toggle('open');lbl();fit();};
  d.querySelector('.avo__x').onclick=function(){d.remove();if(nav)nav.style.top='';try{localStorage.setItem(KEY,Date.now());}catch(e){}};
})();
