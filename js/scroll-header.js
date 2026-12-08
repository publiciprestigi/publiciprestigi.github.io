/* Índex global editorial — mapa de portada compartit, CA/ES. */
(function(){
  var cap=document.querySelector('.capcalera-v2'), btn=cap&&cap.querySelector('.btn-hamburguesa');
  if(!btn)return;
  var es=document.documentElement.lang==='es', maps={"ca":"\n   <div class=\"inici-destacats-cap\"><h2 id=\"pip-global-title\">Mapa de l’estudi</h2></div>\n   <div class=\"inici-mapa-graella\"><div class=\"inici-mapa-part\" style=\"--part-accent:#2a5582\"><h3><a href=\"part-i.html#intro\">I — Públic</a></h3><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-i.html#intro\">Fonts i eines</a></li><li><a href=\"part-i.html#mercat\">Mercat i població</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-i.html#decades\">Resum per dècada</a></li><li><a href=\"part-i.html#60s\">60s</a></li><li><a href=\"part-i.html#70s\">70s</a></li><li><a href=\"part-i.html#80s\">80s</a></li><li><a href=\"part-i.html#90s\">90s</a></li><li><a href=\"part-i.html#2000s\">2000s</a></li><li><a href=\"part-i.html#2010s\">2010s</a></li><li><a href=\"part-i.html#2020s\">2020s</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-i.html#espectadors\">Per espectadors</a></li><li><a href=\"part-i.html#penetracio\">Per penetració</a></li><li><a href=\"part-i.html#quota\">Per quota de mercat</a></li><li><a href=\"part-i.html#iic\">Per IIC</a></li><li><a href=\"part-i.html#directors\">Per directors</a></li></ul></div></div><div class=\"inici-mapa-part\" style=\"--part-accent:#9B2335\"><h3><a href=\"part-ii.html#intro\">II — Prestigi</a></h3><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#intro\">Dades i criteri</a></li><li><a href=\"part-ii.html#panorama\">Origen i distribució</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#cannes\">Cannes</a></li><li><a href=\"part-ii.html#venecia\">Venècia</a></li><li><a href=\"part-ii.html#berlin\">Berlín</a></li><li><a href=\"part-ii.html#sansebastia\">Sant Sebastià</a></li><li><a href=\"part-ii.html#premiades\">Premiades per dècada</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#oscar\">Oscar</a></li><li><a href=\"part-ii.html#efa\">EFA</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#espectadors\">Per espectadors</a></li><li><a href=\"part-ii.html#directors\">Per directors</a></li></ul></div></div><div class=\"inici-mapa-part\" style=\"--part-accent:#5a4a8a\"><h3><a href=\"part-iii.html#doble-corona\">III — Anàlisi</a></h3><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-iii.html#doble-corona\">La doble corona</a></li><li><a href=\"part-iii.html#bretxa\">Evolució de la bretxa festivals vs. públic</a></li><li><a href=\"part-iii.html#caza-alcarras\">La caza vs. Alcarràs</a></li><li><a href=\"part-iii.html#lleis\">Finestres, lleis i tecnologia</a></li><li><a href=\"part-iii.html#generacions\">Saura, Almodóvar i la generació actual</a></li><li><a href=\"part-iii.html#autor-industrial\">Model d’autor industrial</a></li><li><a href=\"part-iii.html#mapa-canon\">El mapa del cànon</a></li><li><a href=\"part-iii.html#bunuel-mercat\">Buñuel i el segon mercat</a></li><li><a href=\"part-iii.html#conclusions\">De les mètriques a les paradoxes</a></li></ul></div></div></div>\n   <div class=\"inici-mapa-complement\"><a href=\"notes.html\">Notes</a><a href=\"bibliografia.html\">Bibliografia</a><a href=\"versions.html\">Versions</a><a href=\"sobre.html\">Sobre el projecte</a></div>\n ","es":"\n   <div class=\"inici-destacats-cap\"><h2 id=\"pip-global-title\">Mapa del estudio</h2></div>\n   <div class=\"inici-mapa-graella\"><div class=\"inici-mapa-part\" style=\"--part-accent:#2a5582\"><h3><a href=\"part-i.html#intro\">I — Público</a></h3><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-i.html#intro\">Fuentes y herramientas</a></li><li><a href=\"part-i.html#mercat\">Mercado y población</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-i.html#decades\">Resumen por década</a></li><li><a href=\"part-i.html#60s\">60s</a></li><li><a href=\"part-i.html#70s\">70s</a></li><li><a href=\"part-i.html#80s\">80s</a></li><li><a href=\"part-i.html#90s\">90s</a></li><li><a href=\"part-i.html#2000s\">2000s</a></li><li><a href=\"part-i.html#2010s\">2010s</a></li><li><a href=\"part-i.html#2020s\">2020s</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-i.html#espectadors\">Por espectadores</a></li><li><a href=\"part-i.html#penetracio\">Por penetración</a></li><li><a href=\"part-i.html#quota\">Por cuota de mercado</a></li><li><a href=\"part-i.html#iic\">Por IIC</a></li><li><a href=\"part-i.html#directors\">Por directores</a></li></ul></div></div><div class=\"inici-mapa-part\" style=\"--part-accent:#9B2335\"><h3><a href=\"part-ii.html#intro\">II — Prestigio</a></h3><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#intro\">Datos y criterio</a></li><li><a href=\"part-ii.html#panorama\">Origen y distribución</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#cannes\">Cannes</a></li><li><a href=\"part-ii.html#venecia\">Venecia</a></li><li><a href=\"part-ii.html#berlin\">Berlín</a></li><li><a href=\"part-ii.html#sansebastia\">San Sebastián</a></li><li><a href=\"part-ii.html#premiades\">Premiadas por década</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#oscar\">Oscar</a></li><li><a href=\"part-ii.html#efa\">EFA</a></li></ul></div><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-ii.html#espectadors\">Por espectadores</a></li><li><a href=\"part-ii.html#directors\">Por directores</a></li></ul></div></div><div class=\"inici-mapa-part\" style=\"--part-accent:#5a4a8a\"><h3><a href=\"part-iii.html#doble-corona\">III — Análisis</a></h3><div class=\"inici-mapa-grup\"><ul><li><a href=\"part-iii.html#doble-corona\">La doble corona</a></li><li><a href=\"part-iii.html#bretxa\">Evolución de la brecha festivales vs. público</a></li><li><a href=\"part-iii.html#caza-alcarras\">La caza vs. Alcarràs</a></li><li><a href=\"part-iii.html#lleis\">Ventanas, leyes y tecnología</a></li><li><a href=\"part-iii.html#generacions\">Saura, Almodóvar y la generación actual</a></li><li><a href=\"part-iii.html#autor-industrial\">Modelo de autor industrial</a></li><li><a href=\"part-iii.html#mapa-canon\">El mapa del canon</a></li><li><a href=\"part-iii.html#bunuel-mercat\">Buñuel y el segundo mercado</a></li><li><a href=\"part-iii.html#conclusions\">De las métricas a las paradojas</a></li></ul></div></div></div>\n   <div class=\"inici-mapa-complement\"><a href=\"notes.html\">Notas</a><a href=\"bibliografia.html\">Bibliografía</a><a href=\"versions.html\">Versiones</a><a href=\"sobre.html\">Sobre el proyecto</a></div>\n "};
  var panel=document.createElement('nav');
  panel.id='pip-global-map'; panel.className='pip-global-map'; panel.hidden=true;
  panel.setAttribute('aria-labelledby','pip-global-title');
  panel.innerHTML='<div class="pip-global-inner">'+maps[es?'es':'ca']+'<div class="pip-global-tools"></div></div>';
  var tools=panel.querySelector('.pip-global-tools');
  var lang=cap.querySelector('.capcalera-idioma');
  if(lang){var copy=lang.cloneNode(true);copy.className='pip-global-lang';tools.appendChild(copy);}
  var search=document.createElement('button');search.type='button';search.textContent=es?'Buscar':'Cercar';search.addEventListener('click',function(){close(false);if(typeof toggleBuscador==='function')toggleBuscador();});tools.appendChild(search);
  var version=cap.querySelector('.capcalera-versio');if(version){var v=version.cloneNode(true);v.removeAttribute('id');v.className='pip-global-version';tools.appendChild(v);}
  var x=document.createElement('button');x.type='button';x.className='pip-global-close';x.setAttribute('aria-label',es?'Cerrar índice':'Tancar índex');x.textContent='×';panel.querySelector('.inici-destacats-cap').appendChild(x);
  cap.appendChild(panel);
  btn.removeAttribute('onclick');btn.setAttribute('aria-controls',panel.id);btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label',es?'Mapa del estudio':'Mapa de l’estudi');btn.title=btn.getAttribute('aria-label');
  if (!document.body.classList.contains('pag-inici')) {
    var logo=cap.querySelector('.capcalera-logo');
    if(logo && !logo.classList.contains('capcalera-logo-picto')){
      var img=document.createElement('img');
      var script=document.querySelector('script[src*="scroll-header.js"]');
      img.src=new URL('../img/picto-pip.png',script.src).href;
      img.alt='';
      var label=logo.textContent;
      logo.setAttribute('aria-label','Públic i Prestigi');
      var showingPicto=null;
      function syncLogo(){
        var scrolled=window.scrollY>80;
        document.body.classList.toggle('pip-reading-scroll',scrolled);
        if(scrolled===showingPicto)return;
        showingPicto=scrolled;
        logo.classList.toggle('capcalera-logo-picto',scrolled);
        logo.textContent=scrolled?'':label;
        if(scrolled)logo.appendChild(img);
      }
      syncLogo();
      window.addEventListener('scroll',syncLogo,{passive:true});
    }
  }
  if (document.body.classList.contains('pag-inici')) {
    function syncHomeScroll(){
      document.body.classList.toggle('pip-reading-scroll',window.scrollY>80);
    }
    syncHomeScroll();
    window.addEventListener('scroll',syncHomeScroll,{passive:true});
  }
  document.body.classList.add('pip-global-ready');
  function norm(p){return p.replace(/\.html$/,'').replace(/\/$/,'');}
  function current(){var loc=location;panel.querySelectorAll('a').forEach(function(a){var u=new URL(a.href,loc.href);var first=/part-iii(?:\.html)?$/.test(loc.pathname)?'#doble-corona':'#intro';var active=norm(u.pathname)===norm(loc.pathname)&&u.hash===(loc.hash||first)&&!a.closest('h3');a.toggleAttribute('data-current',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
  function close(focus){panel.hidden=true;btn.setAttribute('aria-expanded','false');document.body.classList.remove('pip-global-open');if(focus)btn.focus();}
  function open(){current();panel.hidden=false;btn.setAttribute('aria-expanded','true');document.body.classList.add('pip-global-open');cap.classList.remove('capcalera--hidden');}
  btn.addEventListener('click',function(){if(panel.hidden)open();else close(false);});
  x.addEventListener('click',function(){close(true);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)close(true);});
  document.addEventListener('click',function(e){if(!panel.hidden&&!cap.contains(e.target))close(false);});
  panel.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;var u=new URL(a.href,location.href);if(norm(u.pathname)===norm(location.pathname)&&/^#/.test(u.hash)){var local=document.querySelector('.pip-editorial-menu-panel [data-editorial-desti="'+u.hash.slice(1)+'"]');if(local){e.preventDefault();local.click();}}else if(norm(u.pathname)===norm(location.pathname)&&!u.hash&&document.body.classList.contains('pip-editorial')){var intro=document.querySelector('.pip-editorial-menu-panel [data-editorial-desti="portada"]');if(intro){e.preventDefault();intro.click();}}close(false);});
  window.addEventListener('hashchange',current);
})();
