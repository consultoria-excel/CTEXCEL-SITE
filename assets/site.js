(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
// partículas
var c=$('#particles');
if(c){var ctx=c.getContext('2d'),W,H,pts=[];
 var rs=function(){W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
 for(var i=0;i<60;i++)pts.push({x:Math.random()*2000,y:Math.random()*1200,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.4+.4,o:Math.random()*.3+.05});
 (function d(){ctx.clearRect(0,0,W,H);pts.forEach(function(p){p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fillStyle='rgba(74,222,128,'+p.o+')';ctx.fill()});
  for(var i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,q=Math.sqrt(dx*dx+dy*dy);if(q<130){ctx.beginPath();ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.strokeStyle='rgba(74,222,128,'+(.06*(1-q/130))+')';ctx.lineWidth=.5;ctx.stroke()}}
  requestAnimationFrame(d)})();}
// digitação
var te=$('#typed-text');
if(te){var ph=["geram resultado real.","transformam negócios.","mudam decisões.","valem cada centavo."],pi=0,ci=0,del=false,wait=0;
 (function t(){var p=ph[pi];if(!del){te.textContent=p.slice(0,ci+1);ci++;if(ci===p.length){del=true;wait=55}}else{if(wait-->0){setTimeout(t,18);return}te.textContent=p.slice(0,ci-1);ci--;if(ci===0){del=false;pi=(pi+1)%ph.length}}setTimeout(t,del?36:70)})();}
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.08});
window.observeReveal=function(){$$('.reveal:not(.visible)').forEach(function(e){io.observe(e)})};observeReveal();
// nav
var nb=$('#navbar');addEventListener('scroll',function(){nb.style.background=scrollY>60?'rgba(5,10,5,.95)':'rgba(5,10,5,.7)'});
var bg=$('.burger'),nl=$('.nav-links');if(bg)bg.addEventListener('click',function(){nl.classList.toggle('open')});
// tilt
window.bindTilt=function(){$$('.prod-card').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.transform='translateY(-8px) rotateX('+(((e.clientY-r.top)/r.height-.5)*-10)+'deg) rotateY('+(((e.clientX-r.left)/r.width-.5)*10)+'deg)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})};bindTilt();
// abas e lightbox
$$('.tab-btn').forEach(function(b){b.addEventListener('click',function(){$$('.tab-btn').forEach(function(x){x.classList.remove('on')});$$('.shot-view').forEach(function(x){x.classList.remove('on')});b.classList.add('on');$('#shot-'+b.dataset.shot).classList.add('on')})});
var lb=$('#lightbox');if(lb){$$('.shot-view').forEach(function(v){v.addEventListener('click',function(){$('img',lb).src=$('img',v).src;lb.classList.add('on')})});lb.addEventListener('click',function(){lb.classList.remove('on')});addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}

// ===== BLOG =====
function fmt(d){var p=d.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function card(p){var cv=p.cover?'<img src="'+esc(p.cover)+'" alt="" loading="lazy"/>':(p.emoji||'📝');
 return '<a class="post-card reveal" href="post.html?p='+encodeURIComponent(p.slug)+'"><div class="post-cover">'+cv+'</div><div class="post-body"><div class="post-meta"><span class="post-cat">'+esc(p.cat)+'</span><span>'+fmt(p.date)+'</span><span>· '+esc(p.read||'4 min')+' de leitura</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.excerpt)+'</p><span class="read">Ler artigo →</span></div></a>'}
function load(cb){fetch('posts/posts.json?v='+Date.now()).then(function(r){return r.json()}).then(function(l){l.sort(function(a,b){return b.date.localeCompare(a.date)});cb(l)}).catch(function(){cb(null)})}
var lat=$('#latest');
if(lat)load(function(l){if(!l){lat.innerHTML='<p class="empty">Artigos em breve.</p>';return}lat.innerHTML=l.slice(0,3).map(card).join('');observeReveal()});
var bl=$('#blog-list');
if(bl)load(function(l){if(!l){bl.innerHTML='<p class="empty">Não foi possível carregar os artigos.</p>';return}
 var cats=['Todos'].concat(l.map(function(p){return p.cat}).filter(function(v,i,a){return a.indexOf(v)===i}));
 var cur='Todos',q='',ch=$('#chips');
 ch.innerHTML=cats.map(function(c){return '<button class="chip'+(c==='Todos'?' on':'')+'">'+esc(c)+'</button>'}).join('');
 function draw(){var f=l.filter(function(p){return (cur==='Todos'||p.cat===cur)&&(p.title+' '+p.excerpt).toLowerCase().indexOf(q)>-1});bl.innerHTML=f.length?f.map(card).join(''):'<p class="empty">Nenhum artigo encontrado.</p>';observeReveal()}
 $$('.chip',ch).forEach(function(b){b.addEventListener('click',function(){$$('.chip',ch).forEach(function(x){x.classList.remove('on')});b.classList.add('on');cur=b.textContent;draw()})});
 $('#q').addEventListener('input',function(e){q=e.target.value.toLowerCase();draw()});draw()});

// ===== ARTIGO (markdown simples) =====
function inl(t){t=esc(t);return t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img src="$2" alt="$1"/>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>')}
function md(s){var L=s.replace(/\r/g,'').split('\n'),o=[],list=null,para=[];
 function fp(){if(para.length){o.push('<p>'+inl(para.join(' '))+'</p>');para=[]}}function fl(){if(list){o.push('</'+list+'>');list=null}}
 L.forEach(function(x){var m;
  if(!x.trim()){fp();fl();return}
  if(m=x.match(/^(#{1,3})\s+(.*)/)){fp();fl();var n=Math.max(2,m[1].length);o.push('<h'+n+'>'+inl(m[2])+'</h'+n+'>');return}
  if(/^---+$/.test(x.trim())){fp();fl();o.push('<hr/>');return}
  if(m=x.match(/^>\s?(.*)/)){fp();fl();o.push('<blockquote>'+inl(m[1])+'</blockquote>');return}
  if(m=x.match(/^[-*]\s+(.*)/)){fp();if(list!=='ul'){fl();o.push('<ul>');list='ul'}o.push('<li>'+inl(m[1])+'</li>');return}
  if(m=x.match(/^\d+\.\s+(.*)/)){fp();if(list!=='ol'){fl();o.push('<ol>');list='ol'}o.push('<li>'+inl(m[1])+'</li>');return}
  fl();para.push(x.trim())});fp();fl();return o.join('\n')}
var ar=$('#article');
if(ar){var slug=new URLSearchParams(location.search).get('p');
 load(function(l){var p=l&&l.filter(function(x){return x.slug===slug})[0];
  if(!p){ar.innerHTML='<h1>Artigo não encontrado</h1><p class="prose"><a href="blog.html">← Voltar ao blog</a></p>';return}
  document.title=p.title+' | CT Excel';
  fetch('posts/'+p.slug+'.md?v='+Date.now()).then(function(r){return r.text()}).then(function(t){
   ar.innerHTML='<a class="crumb" href="blog.html">← Todos os artigos</a><div class="post-meta"><span class="post-cat">'+esc(p.cat)+'</span><span>'+fmt(p.date)+'</span><span>· '+esc(p.read||'4 min')+' de leitura</span></div><h1>'+esc(p.title)+'</h1><div class="prose">'+md(t)+'</div>'
   +'<div class="post-cta"><h3>Quer algo assim no seu negócio?</h3><p>Conte o seu cenário e eu digo, sem compromisso, qual é o melhor caminho.</p><a class="btn-primary btn-wa" target="_blank" rel="noopener" href="https://wa.me/5567998011909?text='+encodeURIComponent('Olá Thiago! Li o artigo "'+p.title+'" e quero conversar.')+'">Falar no WhatsApp</a></div>';
   var rel=l.filter(function(x){return x.slug!==slug}).slice(0,2);
   if(rel.length){var rs=$('#related');rs.innerHTML=rel.map(card).join('');$('#related-wrap').style.display='block';observeReveal()}
  }).catch(function(){ar.innerHTML='<h1>Não foi possível carregar o artigo.</h1>'})})}

// formulário de contato -> WhatsApp
var fm=$('#contact-form');
if(fm)fm.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(fm);
 var msg='Olá Thiago! Meu nome é '+f.get('nome')+'. Tenho interesse em: '+f.get('assunto')+'.\n\n'+f.get('msg');
 window.open('https://wa.me/5567998011909?text='+encodeURIComponent(msg),'_blank')});
})();
