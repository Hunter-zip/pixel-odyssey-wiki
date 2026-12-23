(function(){
  var toastTimer;
  function toast(msg){
    var t=document.querySelector('.toast');
    if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
    t.textContent=msg;t.classList.add('on');
    clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('on');},1600);
  }
  function copyVal(v){
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(function(){toast('Skopiowano: '+v);},function(){fallback(v);});}
    else fallback(v);
  }
  function fallback(v){
    var ta=document.createElement('textarea');ta.value=v;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
    try{document.execCommand('copy');toast('Skopiowano: '+v);}catch(e){toast('Nie udało się skopiować');}
    document.body.removeChild(ta);
  }
  document.addEventListener('click',function(e){
    var el=e.target.closest('[data-copy-text]');
    if(el){copyVal(el.getAttribute('data-copy-text'));return;}
    var c=e.target.closest('[data-copy]');
    if(c){var code=c.closest('.codeblock').querySelector('code');if(code)copyVal(code.textContent);return;}
    var b=e.target.closest('[data-burger]');
    if(b){var sb=document.querySelector('[data-sidebar]');if(sb)sb.classList.toggle('open');return;}
    if(!e.target.closest('.searchwrap')){var r=document.getElementById('results');if(r)r.hidden=true;}
  });

  var input=document.getElementById('search'), box=document.getElementById('results'), idx=null;
  if(input&&box){
    fetch('search-index.json').then(function(r){return r.json();}).then(function(d){idx=d;}).catch(function(){});
    function norm(s){return s.toLowerCase().replace(/ą/g,'a').replace(/ć/g,'c').replace(/ę/g,'e').replace(/ł/g,'l').replace(/ń/g,'n').replace(/ó/g,'o').replace(/ś/g,'s').replace(/[źż]/g,'z');}
    function render(){
      var q=norm(input.value.trim());
      if(!q||!idx){box.hidden=true;return;}
      var terms=q.split(/\s+/);
      var hits=idx.filter(function(n){
        var hay=norm(n.t+' '+n.s);
        return terms.every(function(w){return hay.indexOf(w)!==-1;});
      }).slice(0,8);
      if(!hits.length){box.innerHTML='<div class="none">Nic nie znaleziono. Spróbuj inaczej, np. „kody”, „umbra”, „gildia”.</div>';box.hidden=false;return;}
      box.innerHTML=hits.map(function(n){
        var pos=norm(n.s).indexOf(terms[0]);
        var snip=pos>60?'…'+n.s.slice(pos-40,pos+90)+'…':n.s.slice(0,110)+'…';
        return '<a href="'+n.u+'"><strong>'+n.t+'</strong><small>'+snip+'</small></a>';
      }).join('');
      box.hidden=false;
    }
    input.addEventListener('input',render);
    input.addEventListener('focus',render);
    input.addEventListener('keydown',function(e){
      if(e.key==='Escape'){box.hidden=true;input.blur();}
      if(e.key==='Enter'){var first=box.querySelector('a');if(first){location.href=first.getAttribute('href');}}
    });
  }
})();
