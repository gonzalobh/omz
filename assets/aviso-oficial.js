(function(){
  var KEY='omz_aviso_oficial',DAYS=30;
  var closed=false;try{var t0=+localStorage.getItem(KEY);closed=!!(t0&&Date.now()-t0<DAYS*864e5);}catch(e){}
  var css='.avo{position:fixed;inset:0 0 auto 0;z-index:61;background:#e9c46a;color:#26343a;box-shadow:0 1px 0 rgba(46,67,74,.14);font:500 13px/1.25 Mulish,system-ui,sans-serif;letter-spacing:.02em;text-align:center}'
  +'.avo__bar{min-height:34px;display:flex;align-items:center;justify-content:center;gap:2px 12px;flex-wrap:wrap;padding:4px 38px 4px 12px}'
  +'.avo a{color:#2e434a;text-decoration:none;border-bottom:1px solid rgba(46,67,74,.35);white-space:nowrap}.avo a:hover{border-color:#2e434a}'
  +'.avo__sep{opacity:.4}.avo__lead{font-weight:700}'
  +'.avo__x{position:absolute;right:6px;top:3px;width:28px;height:28px;border:0;background:none;color:#2e434a;font-size:14px;cursor:pointer;opacity:.75}.avo__x:hover{opacity:1}'
  +'.avo__more{background:none;border:0;border-bottom:1px solid rgba(46,67,74,.45);color:#2e434a;font:inherit;padding:0;cursor:pointer}'
  +'.avo__in{display:flex;gap:12px;align-items:center}'
  +'.avo__panel{display:none;background:#f4efe6;padding:8px 16px 11px;border-top:1px solid rgba(46,67,74,.12)}.avo.open .avo__panel{display:block}'
  +'.avo__rows{display:flex;justify-content:center;gap:28px}'
  +'.avo a.avo__r.avo__m{display:none}.avo a.avo__r{border:0;display:flex;gap:8px;align-items:baseline}.avo__k{font-size:10px;letter-spacing:.14em;text-transform:uppercase;opacity:.7}'
  +'.avo__note{margin-top:8px;opacity:.75;font-size:11.5px;line-height:1.45}.avo__note br{display:none}'
  +'.avo__m{display:none}'
  +'@media(max-width:1180px){.avo__in,.avo__d{display:none}.avo__m{display:inline}.avo__panel{padding:4px 20px 14px}'
  +'.avo__rows{flex-direction:column;gap:0;max-width:300px;margin:0 auto;text-align:left}'
  +'.avo a.avo__r,.avo a.avo__r.avo__m{display:grid;grid-template-columns:96px 1fr;gap:0;padding:9px 0;border-bottom:1px solid rgba(46,67,74,.12);font-size:13px}'
  +'.avo__note{margin-top:11px}.avo__note br{display:inline}}';
  css+='.avo--flow{position:relative;inset:auto}'
  +'.avo{animation:avoIn .7s cubic-bezier(.19,1,.22,1) .5s both}@keyframes avoIn{from{transform:translateY(-100%)}to{transform:none}}'
  +'.avo__dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#1f7a4a;margin-right:8px;vertical-align:middle;position:relative;top:-1px;animation:avoDot 2.6s ease-out infinite}'
  +'@keyframes avoDot{0%{box-shadow:0 0 0 0 rgba(47,158,99,.5)}70%,100%{box-shadow:0 0 0 7px rgba(47,158,99,0)}}'
  +'@media(prefers-reduced-motion:reduce){.avo,.avo__dot{animation:none}}'
  +'.avf{margin:0 0 26px;padding:20px 0 2px;border-top:1px solid rgba(255,255,255,.12);text-align:center;font:500 13px/1.3 Mulish,system-ui,sans-serif;color:#efe8da}'
  +'.avf__h{font-size:11px;letter-spacing:.2em;text-transform:uppercase;opacity:.75;margin-bottom:12px}'
  +'.avf .avo__rows{flex-wrap:wrap;gap:8px 28px}.avf a.avo__r{display:flex;gap:8px;align-items:baseline;color:#fff;text-decoration:none}.avf a.avo__r:hover .avo__v{text-decoration:underline}'
  +'.avf .avo__note{margin-top:12px}'
  +'@media(max-width:1180px){.avf a.avo__r{display:grid;grid-template-columns:96px 1fr;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.1)}.avf .avo__rows{gap:0}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var S='<span class="avo__sep">·</span>';
  var TX={es:{lead:'Nuestros únicos canales oficiales',leadm:'Únicos canales oficiales',all:'Ver todos',allm:'Ver canales',hide:'Ocultar',mail:'Correo',
    note:'No tenemos otras cuentas ni otros números. <br>Si te escriben desde otro, no somos nosotros.',close:'Cerrar aviso'},
   en:{lead:'Our only official channels',leadm:'Only official channels',all:'See all',allm:'See channels',hide:'Hide',mail:'Email',
    note:'We have no other accounts or numbers. <br>If you are contacted from any other, it is not us.',close:'Close notice'}};
  function L(){return document.documentElement.lang==='en'?'en':'es';}
  function ext(h){return h.indexOf('omz.cl')>0||h.indexOf('mailto')==0?'':' target="_blank" rel="noopener"';}
  function main(){return '<a href="https://www.omz.cl">omz.cl</a>'+S
   +'<a href="https://wa.me/56996434809" target="_blank" rel="noopener">WhatsApp +56 9 9643 4809</a>'+S
   +'<a href="https://www.instagram.com/olasdematanzas/" target="_blank" rel="noopener">Instagram @olasdematanzas</a>'+S
   +'<a href="https://www.facebook.com/omzcl" target="_blank" rel="noopener">Facebook /omzcl</a>';}
  function row(c,k,v,h){return '<a class="avo__r '+c+'" href="'+h+'"'+ext(h)+'><span class="avo__k">'+k+'</span><span class="avo__v">'+v+'</span></a>';}
  function rows(c,t){return row(c,'Web','omz.cl','https://www.omz.cl')
   +row(c,'WhatsApp','+56 9 9643 4809','https://wa.me/56996434809')
   +row(c,'Instagram','@olasdematanzas','https://www.instagram.com/olasdematanzas/')
   +row(c,'Facebook','/omzcl','https://www.facebook.com/omzcl')
   +row('','Restaurant','+56 9 6688 9094','https://wa.me/56966889094')
   +row('',t.mail,'info@omz.cl','mailto:info@omz.cl');}
  var nav=document.querySelector('.nav'),foot=document.querySelector('.foot__bottom'),d=null,f=null,bar;
  if(foot){f=document.createElement('div');f.className='avf';foot.parentNode.insertBefore(f,foot);}
  if(!closed){d=document.createElement('div');d.className='avo'+(nav?'':' avo--flow');d.setAttribute('role','note');document.body.insertBefore(d,document.body.firstChild);}
  function fit(){if(nav)nav.style.top=d?(innerWidth>1180?d:bar).offsetHeight+'px':'';}
  function render(){
    var t=TX[L()];
    if(f)f.innerHTML='<div class="avf__h">'+t.lead+'</div><div class="avo__rows">'+rows('',t)+'</div><div class="avo__note">'+t.note+'</div>';
    if(!d)return;
    var open=d.classList.contains('open');
    d.innerHTML='<div class="avo__bar"><span class="avo__lead"><span class="avo__dot"></span><span class="avo__d">'+t.lead+'</span><span class="avo__m">'+t.leadm+'</span></span>'
    +'<span class="avo__in">'+S+main()+'</span>'
    +'<button class="avo__more" type="button" aria-expanded="'+open+'">'+(open?t.hide:'<span class="avo__d">'+t.all+'</span><span class="avo__m">'+t.allm+'</span>')+'</button>'
    +'<button class="avo__x" type="button" aria-label="'+t.close+'">✕</button></div>'
    +'<div class="avo__panel"><div class="avo__rows">'+rows('avo__m',t)+'</div><div class="avo__note">'+t.note+'</div></div>';
    bar=d.querySelector('.avo__bar');
    d.querySelector('.avo__more').onclick=function(){d.classList.toggle('open');render();};
    d.querySelector('.avo__x').onclick=function(){d.remove();d=null;fit();try{localStorage.setItem(KEY,Date.now());}catch(e){}};
    fit();
  }
  render();addEventListener('resize',function(){if(d)fit();});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
