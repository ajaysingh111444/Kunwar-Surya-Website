(()=>{
const hero=document.querySelector('#home'),world=hero.querySelector('.world'),field=world.querySelector('canvas'),c=field.getContext('2d'),orb=world.querySelector('.orb'),media=matchMedia('(prefers-reduced-motion:reduce)');
const W=1881,H=836, cx=1337,cy=276,TAU=Math.PI*2,{sin,cos,min,max,exp}=Math;
const pic=new Image();pic.src='sky.webp';
let visible=false,loaded=false,raf=0,prev=0,time=0,gust=0,pulse=0,wind=0,angle=0,px=0,py=0,scale=1,lastMove=0;
function layout(){
 const w=world.clientWidth,h=world.clientHeight;
 scale=max(w/W,h/H);px=(w-W*scale)*(matchMedia('(max-width:800px)').matches ? .77 : .61);py=(h-H*scale)*.5;
 Object.assign(field.style,{width:W*scale+'px',height:H*scale+'px',left:px+'px',top:py+'px'});
 Object.assign(orb.style,{left:px+cx*scale+'px',top:py+cy*scale+'px'});
 orb.style.setProperty('--diam',280*scale+'px');
}
new ResizeObserver(layout).observe(world);layout();
function layer(w,h){const f=document.createElement('canvas');f.width=w;f.height=h;return f.getContext('2d')}
const base=layer(170,175),cloth=layer(170,175),buf=cloth.createImageData(170,175),out=buf.data;
const ax=1180,ay=490;
const edge=new Path2D('M1226 583 L1229 581 L1231 573 L1238 569 Q1248 559 1274 558 L1294 549 L1306 544 L1315 534 L1325 553 L1320 578 L1325 605 L1321 623 L1317 629 L1306 629 L1297 625 L1291 626 L1284 633 L1274 627 L1268 624 L1264 627 L1256 627 L1248 623 L1244 616 L1245 609 L1241 601 L1234 605 L1230 602 Z');
let source,glints=[];
function prepare(){
 // Reconstruct only the narrow strip of water and hillside hidden behind the free hem.
 const bank=layer(170,175);
 bank.translate(-ax,-ay);
 bank.save();bank.translate(2446,0);bank.scale(-1,1);
 bank.drawImage(pic,1100,490,127,175,1100,490,127,175);bank.restore();
 // Match the reflected light at the same horizontal location on the lake.
 bank.drawImage(pic,1222,635,81,34,1222,591,82,44);
 const rim=bank.createLinearGradient(0,588,0,602);
 rim.addColorStop(0,'rgba(255,188,109,0)');rim.addColorStop(.14,'rgba(255,196,123,.74)');rim.addColorStop(.27,'rgba(255,196,123,0)');rim.addColorStop(1,'rgba(255,196,123,0)');
 bank.fillStyle=rim;bank.fillRect(1222,588,82,15);
 for(const [x,y] of [[0,0],[1,1],[-1,1],[0,2],[1,-1],[-1,-1]]){
   base.save();base.translate(-ax+x,-ay+y);base.clip(edge);base.drawImage(bank.canvas,ax-x,ay-y);base.restore()
 }
 cloth.save();cloth.translate(-ax,-ay);cloth.clip(edge);cloth.drawImage(pic,0,0);cloth.restore();
 source=cloth.getImageData(0,0,170,175).data;
 const lake=layer(1000,130);lake.drawImage(pic,-800,-595);
 const pixels=lake.getImageData(0,0,1000,130).data;
 for(let i=0;i<2400;i++){
  let x=Math.floor(Math.random()*1000),y=Math.floor(Math.random()*130),lum=pixels[4*(y*1000+x)];
  if(lum>86 && (x<409||x>588)&&y<103)glints.push([x+800,y+595,Math.random()*TAU,lum/255]);
 }
}
// Project a pinned three-dimensional cloth mesh. Vertices at the hip and wrist stay fixed.
// The travelling fold lags behind the wind and lifts the outer corner first.
const verts=[],faces=[],cols=20,rows=16;
for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
 const u=40+i*5.5,v=40+j*7;
 verts.push({u,v,x:u,y:v,z:0,light:1});
 if(i&&j){let n=verts.length-1;faces.push([n-cols-2,n-cols-1,n],[n-cols-2,n,n-1])}
}
function triangle(a,b,d){
 const bx=b.x-a.x,by=b.y-a.y,dx=d.x-a.x,dy=d.y-a.y,det=bx*dy-by*dx;
 if(det<.0001)return;
 const xmin=max(0,Math.floor(min(a.x,b.x,d.x))),xmax=min(169,Math.ceil(max(a.x,b.x,d.x))),ymax=min(174,Math.ceil(max(a.y,b.y,d.y)));
 for(let y=max(0,Math.floor(min(a.y,b.y,d.y)));y<=ymax;y++)for(let x=xmin;x<=xmax;x++){
  const s=((x-a.x)*dy-(y-a.y)*dx)/det,t=((y-a.y)*bx-(x-a.x)*by)/det;
  if(s<-.00001||t<-.00001||s+t>1.00001)continue;
  const u=a.u+s*(b.u-a.u)+t*(d.u-a.u),v=a.v+s*(b.v-a.v)+t*(d.v-a.v);
  const ix=u|0,iy=v|0,fx=u-ix,fy=v-iy,k=4*(iy*170+ix),m=4*(y*170+x);
  const light=a.light+s*(b.light-a.light)+t*(d.light-a.light);
  for(let ch=0;ch<4;ch++){
    const p=k+ch;
    out[m+ch]=((source[p]*(1-fx)+source[p+4]*fx)*(1-fy)+(source[p+680]*(1-fx)+source[p+684]*fx)*fy)*(ch===3?1:light);
  }
 }
}
function fabric(){
 out.fill(0);
 for(const p of verts){
   let f=max(0,min(1,(1310-ax-p.u)/83)),q=f*f*(3-2*f),phase=angle-f*4.4+p.v*.024;
   p.z=q*(5+wind*6)*sin(phase);
   const depth=480/(480-p.z);
   p.x=130+(p.u-130)*depth+q*(2.8*cos(phase)-3.5*wind);
   p.y=96+(p.v-96)*depth+q*((6+wind*4)*sin(phase)+2*sin(phase*1.9)-wind*12);
   p.light=1+q*(.12*cos(phase)+.06*sin(phase*2)+wind*.06);
 }
 for(const [a,b,d] of faces)triangle(verts[a],verts[b],verts[d]);
 cloth.putImageData(buf,0,0);c.drawImage(base.canvas,ax,ay);c.drawImage(cloth.canvas,ax,ay);
}
const flies=Array.from({length:68},()=>({x:Math.random()*W,y:Math.random()*H,a:Math.random()*TAU,r:.5+Math.random()*1.3}));
function bloom(x,y,r,strength){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,227,149,'+strength+')');g.addColorStop(.25,'rgba(255,153,55,'+strength*.55+')');g.addColorStop(1,'rgba(255,130,25,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function draw(dt){
 time+=dt;gust*=exp(-dt*.64);pulse*=exp(-dt*.9);
 wind+=(.24+.19*sin(time*1.41)+.09*sin(time*.77)+gust-wind)*(1-exp(-dt*4));angle+=dt*(3.4+wind*2.1);
 c.clearRect(0,0,W,H);fabric();
 c.globalCompositeOperation='lighter';
 const intensity=.12+.035*sin(time*2)+pulse*.35;
 const halo=c.createRadialGradient(cx,cy,116,cx,cy,246);
 halo.addColorStop(0,'rgba(255,100,0,0)');halo.addColorStop(.26,'rgba(255,147,33,'+intensity+')');halo.addColorStop(1,'rgba(255,98,0,0)');
 c.fillStyle=halo;c.fillRect(cx-250,cy-250,500,500);
 for(let i=0;i<3;i++){let a=time*.26+i*TAU/3+pulse*.85;bloom(cx+146*cos(a),cy+146*sin(a),27+pulse*32,.38+.2*sin(time*2+i))}
 for(const [x,y,a,k] of glints){
  const v=sin(a+time*2.8+y*.21);if(v<.4)continue;
  c.fillStyle='rgba(255,190,105,'+((v-.4)*k*(.52+wind*.32))+')';c.fillRect(x-7*wind+sin(time+a)*5,y,3+v*9+wind*5,.85)
 }
 for(const p of flies){
  p.x-=(3+wind*36+4*cos(p.a+time))*dt;p.y-=dt*(4+wind*7+5*sin(time*1.8+p.a));
  if(p.x<0)p.x+=W;if(p.y<0)p.y+=H;
  const f=.5+.5*sin(p.a+time*1.7),x=p.x+5*sin(time+p.a),y=p.y+4*cos(p.a+time*1.6);
  bloom(x,y,6*p.r,f*.49);c.fillStyle='rgba(255,209,105,'+f+')';c.beginPath();c.arc(x,y,p.r*.76,0,TAU);c.fill();
 }
 c.globalCompositeOperation='source-over';
}
function tick(now){
 if(now-prev>=32){draw(prev?min(.055,(now-prev)/1000):.016);prev=now}
 raf=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(raf);prev=0;
 if(visible&&loaded&&!document.hidden&&!hero.classList.contains('still'))raf=requestAnimationFrame(tick);
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
document.addEventListener('visibilitychange',sync);
new MutationObserver(sync).observe(hero,{attributes:true,attributeFilter:['class']});
media.addEventListener('change',()=>{motion(media.matches);if(media.matches)c.clearRect(0,0,W,H)});
pic.decode().then(()=>{prepare();loaded=true;sync()}).catch(()=>{});
hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||hero.classList.contains('still'))return;
 const now=performance.now();if(now-lastMove<70)return;lastMove=now;
 gust=max(gust,min(.91,Math.hypot(e.movementX,e.movementY)*.04+.25))});
hero.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a'))gust=1.1},{passive:true});
let closeTimer;
function hide(){orb.setAttribute('aria-expanded','false');orb.setAttribute('aria-label',orb.dataset.hint);clearTimeout(closeTimer)}
orb.onclick=()=>{if(orb.getAttribute('aria-expanded')==='true'){hide();read(2);return}
 orb.setAttribute('aria-expanded','true');orb.setAttribute('aria-label',orb.querySelector('.secret').innerText);pulse=1;gust=1.3;
 closeTimer=setTimeout(hide,11000)};
orb.onkeydown=e=>{if(e.key==='Escape')hide()};
orb.onblur=hide;
})();
