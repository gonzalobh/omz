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
  +'.avo__panel{display:none;padding:8px 16px 11px;border-top:1px solid rgba(255,255,255,.12)}.avo.open .avo__panel{display:block}'
  +'.avo__rows{display:flex;justify-content:center;gap:28px}'
  +'.avo a.avo__r.avo__m{display:none}.avo a.avo__r{border:0;display:flex;gap:8px;align-items:baseline}.avo__k{font-size:10px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}'
  +'.avo__note{margin-top:8px;opacity:.75;font-size:11.5px;line-height:1.45}.avo__note br{display:none}'
  +'.avo__m{display:none}'
  +'@media(max-width:1180px){.avo__in,.avo__d{display:none}.avo__m{display:inline}.avo__panel{padding:4px 20px 14px}'
  +'.avo__rows{flex-direction:column;gap:0;max-width:300px;margin:0 auto;text-align:left}'
  +'.avo a.avo__r,.avo a.avo__r.avo__m{display:grid;grid-template-columns:96px 1fr;gap:0;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.1);font-size:13px}'
  +'.avo__note{margin-top:11px}.avo__note br{display:inline}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var S='<span class="avo__sep">·</span>';
  function main(c){return '<a class="'+c+'" href="https://www.omz.cl">omz.cl</a>'+(c?'':S)
   +'<a class="'+c+'" href="https://wa.me/56996434809" target="_blank" rel="noopener">WhatsApp +56 9 9643 4809</a>'+(c?'':S)
   +'<a class="'+c+'" href="https://www.instagram.com/olasdematanzas/" target="_blank" rel="noopener">Instagram @olasdematanzas</a>'+(c?'':S)
   +'<a class="'+c+'" href="https://www.facebook.com/omzcl" target="_blank" rel="noopener">Facebook /omzcl</a>';}
  function row(c,k,v,h){return '<a class="avo__r '+c+'" href="'+h+'"'+(h.indexOf('omz.cl')>0&&h.indexOf('mailto')<0||h.indexOf('mailto')==0?'':' target="_blank" rel="noopener"')+'><span class="avo__k">'+k+'</span><span class="avo__v">'+v+'</span></a>';}
  var d=document.createElement('div');d.className='avo';d.setAttribute('role','note');
  d.innerHTML='<div class="avo__bar"><span class="avo__lead"><span class="avo__d">Nuestros únicos canales oficiales</span><span class="avo__m">Únicos canales oficiales</span></span>'
  +'<span class="avo__in">'+S+main('')+'</span>'
  +'<button class="avo__more" type="button" aria-expanded="false"></button>'
  +'<button class="avo__x" type="button" aria-label="Cerrar aviso">✕</button></div>'
  +'<div class="avo__panel"><div class="avo__rows">'
  +row('avo__m','Web','omz.cl','https://www.omz.cl')
  +row('avo__m','WhatsApp','+56 9 9643 4809','https://wa.me/56996434809')
  +row('avo__m','Instagram','@olasdematanzas','https://www.instagram.com/olasdematanzas/')
  +row('avo__m','Facebook','/omzcl','https://www.facebook.com/omzcl')
  +row('','Restaurant','+56 9 6688 9094','https://wa.me/56966889094')
  +row('','Correo','info@omz.cl','mailto:info@omz.cl')+'</div>'
  +'<div class="avo__note">No tenemos otras cuentas ni otros números. <br>Si te escriben desde otro, no somos nosotros.</div></div>';
  document.body.insertBefore(d,document.body.firstChild);
  var nav=document.querySelector('.nav');
  var bar=d.querySelector('.avo__bar');
  function fit(){if(nav)nav.style.top=(innerWidth>1180?d:bar).offsetHeight+'px';}
  var m=d.querySelector('.avo__more');
  function lbl(){var o=d.classList.contains('open');m.innerHTML=o?'Ocultar':'<span class="avo__d">Ver todos</span><span class="avo__m">Ver canales</span>';m.setAttribute('aria-expanded',o);}
  lbl();fit();addEventListener('resize',fit);
  m.onclick=function(){d.classList.toggle('open');lbl();fit();};
  d.querySelector('.avo__x').onclick=function(){d.remove();if(nav)nav.style.top='';try{localStorage.setItem(KEY,Date.now());}catch(e){}};
})();
