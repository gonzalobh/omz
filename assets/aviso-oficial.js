(function(){
  var KEY='omz_aviso_oficial',DAYS=30;
  try{var t=+localStorage.getItem(KEY);if(t&&Date.now()-t<DAYS*864e5)return;}catch(e){}
  var css='.avo{position:fixed;inset:0 0 auto 0;z-index:61;background:#2e434a;color:#efe8da;font:500 12px/1.25 Mulish,system-ui,sans-serif;letter-spacing:.02em}'
  +'.avo__bar{min-height:28px;display:flex;align-items:center;justify-content:center;gap:2px 12px;flex-wrap:wrap;padding:4px 38px 4px 12px;text-align:center}'
  +'.avo a{color:#fff;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.35);white-space:nowrap}.avo a:hover{border-color:#fff}'
  +'.avo__sep{opacity:.4}.avo__lead{opacity:.9}'
  +'.avo__x{position:absolute;right:6px;top:0;width:28px;height:28px;border:0;background:none;color:#efe8da;font-size:14px;cursor:pointer;opacity:.75}.avo__x:hover{opacity:1}'
  +'.avo__more{display:none;background:none;border:0;border-bottom:1px solid rgba(255,255,255,.45);color:#fff;font:inherit;padding:0;cursor:pointer}'
  +'.avo__note{display:none;flex-basis:100%;opacity:.75;font-size:11.5px}'
  +'body.has-avo .nav{top:28px}'
  +'@media(max-width:860px){.avo__lg{display:none}.avo__list{display:none;flex-basis:100%;flex-direction:column;align-items:center;gap:9px;padding:8px 0 4px}.avo__list .avo__sep{display:none}.avo__more{display:inline}.avo.open .avo__list{display:flex}.avo.open .avo__note{display:block;padding-bottom:4px}}'
  +'@media(min-width:861px){.avo__list{display:flex;gap:14px;align-items:center}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var d=document.createElement('div');d.className='avo';d.setAttribute('role','note');
  d.innerHTML='<div class="avo__bar"><span class="avo__lead">Reserva siempre por <span class="avo__lg">nuestros </span>canales oficiales</span>'
  +'<button class="avo__more" type="button" aria-expanded="false">Ver canales</button>'
  +'<span class="avo__list"><span class="avo__sep">·</span>'
  +'<a href="https://www.omz.cl">omz.cl</a><span class="avo__sep">·</span>'
  +'<a href="https://wa.me/56996434809" target="_blank" rel="noopener">WhatsApp +56 9 9643 4809</a><span class="avo__sep">·</span>'
  +'<a href="https://www.instagram.com/olasdematanzas/" target="_blank" rel="noopener">Instagram @olasdematanzas</a><span class="avo__sep">·</span>'
  +'<a href="https://www.facebook.com/omzcl" target="_blank" rel="noopener">Facebook /omzcl</a></span>'
  +'<span class="avo__note">Si te escriben desde otro número o cuenta, no somos nosotros.</span>'
  +'<button class="avo__x" type="button" aria-label="Cerrar aviso">✕</button></div>';
  document.body.insertBefore(d,document.body.firstChild);document.body.classList.add('has-avo');
  var nav=document.querySelector('.nav');
  function fit(){if(nav)nav.style.top=d.offsetHeight+'px';}
  fit();addEventListener('resize',fit);
  var m=d.querySelector('.avo__more');
  m.onclick=function(){var o=d.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Ocultar':'Ver canales';fit();};
  d.querySelector('.avo__x').onclick=function(){d.remove();document.body.classList.remove('has-avo');if(nav)nav.style.top='';try{localStorage.setItem(KEY,Date.now());}catch(e){}};
})();
