/* Made from the game by site_sync.py: the heroes are drawn with the same code the game uses. */
window.UJPRICE={b:1500,r:3000};
(function(){
var PW=18,PH=26,SPEED=168,T=0,ctx=null,P=null,TS=32,H=352,W=640,HALO=true,lvl=0,ele={on:true,x:0,dir:1,anim:0},CALM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function rr(x,y,w,h,r){
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
var CHC={b:{o:'#0a35f0',m:'#1d9dff',i:'#b4f6ff',e:'#e8fdff',rim:'#39bdff',g:'60,150,255'},r:{o:'#b30808',m:'#ff4518',i:'#ffc668',e:'#ffe9d6',rim:'#ff4a2a',g:'255,60,30'}};
function drawSil(k){
  var p=P,C=CHC[k],i,l,run=Math.min(1,Math.abs(p.vx)/SPEED),lean=-run*9,hot=CALM?0:T;
  ctx.save();ctx.translate(p.x+PW/2,p.gf?p.y:p.y+PH);ctx.scale(p.face,p.gf?-1:1);
  var gl=ctx.createRadialGradient(0,-14,3,0,-14,32);gl.addColorStop(0,'rgba('+C.g+',.55)');gl.addColorStop(1,'rgba('+C.g+',0)');
  ctx.fillStyle=gl;ctx.beginPath();ctx.arc(0,-14,32,0,6.283);ctx.fill();
  [[C.o,37,6.5],[C.m,29,5],[C.i,18,3.4]].forEach(function(f,li){
    ctx.fillStyle=f[0];ctx.globalAlpha=li?.9:.8;ctx.beginPath();
    for(i=0;i<9;i++){
      var bx=(i-4)*2.9*(li?.86:1),hh=f[1]*(1-Math.abs(i-4)*.115)*(i%2?.78:1)*(.86+.16*Math.sin(hot*(10+i*1.3)+i*2.1+li)),wv=Math.sin(hot*11+i*1.7)*1.8;
      ctx.moveTo(bx-f[2],0);ctx.quadraticCurveTo(bx-f[2]*1.15,-hh*.5,bx+wv+lean,-hh);ctx.quadraticCurveTo(bx+f[2]*1.15,-hh*.5,bx+f[2],0);
    }
    ctx.fill();
  });
  ctx.fillStyle=C.m;for(i=0;i<5;i++){var et=(hot*(.8+i*.13)+i*.37)%1;ctx.globalAlpha=1-et;ctx.fillRect((i-2)*5+Math.sin(hot*5+i*3)*3+lean*et*1.6,-12-et*30,1.7,1.7);}
  ctx.globalAlpha=1;ctx.lineCap='round';ctx.lineJoin='round';
  var fl=Math.sin(hot*14)*2,moving=p.onGround&&Math.abs(p.vx)>20,sw=moving?Math.sin(p.anim*1.8)*5:0;
  if(k==='r'){ctx.strokeStyle='#ff2a18';ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(-6,-20);ctx.quadraticCurveTo(-12,-20+fl,-16,-16+fl*1.6);ctx.moveTo(-6,-19.4);ctx.quadraticCurveTo(-10,-16+fl,-13,-11+fl*1.3);ctx.stroke();}
  for(l=0;l<2;l++){
    var g=l?0:.9;ctx.fillStyle=ctx.strokeStyle=l?'#050406':C.rim;
    ctx.lineWidth=4.2+g*2;ctx.beginPath();
    if(p.onGround){ctx.moveTo(-2.4,-6);ctx.lineTo(-2.8+sw,-1.6);ctx.moveTo(2.4,-6);ctx.lineTo(2.8-sw,-1.6);}else{ctx.moveTo(-2.4,-6);ctx.lineTo(-5,-3);ctx.moveTo(2.4,-6);ctx.lineTo(5,-4.6);}
    ctx.stroke();
    ctx.lineWidth=3.2+g*2;ctx.beginPath();
    if(p.onGround){ctx.moveTo(-3.6,-12);ctx.lineTo(-6.2-sw*.35,-7.6);ctx.moveTo(3.6,-12);ctx.lineTo(6.2+sw*.35,-7.6);}else{ctx.moveTo(-3.6,-12);ctx.lineTo(-7.6,-15.6);ctx.moveTo(3.6,-12);ctx.lineTo(7.8,-16);}
    ctx.stroke();
    rr(-4.6-g,-14.4-g,9.2+g*2,9.6+g*2,2.6);ctx.fill();
    rr(-7-g,-25.4-g,14+g*2,12+g*2,3.6);ctx.fill();
    {ctx.lineWidth=g*2+.01;ctx.beginPath();
      if(k==='b'){ctx.moveTo(-7,-22);ctx.lineTo(-9.4,-26.4);ctx.lineTo(-5,-25.6);ctx.lineTo(-5,-29.4);ctx.lineTo(-.6,-26);ctx.lineTo(2,-29);ctx.lineTo(4,-25.6);ctx.lineTo(7,-26.6);ctx.lineTo(7,-22);}
      else{ctx.moveTo(-6.4,-23);ctx.lineTo(-7.4,-30.6);ctx.lineTo(-1.8,-25.2);ctx.lineTo(1.8,-25.2);ctx.lineTo(7,-30.6);ctx.lineTo(6.6,-23);}
      ctx.closePath();ctx.fill();if(!l)ctx.stroke();}
  }
  if(k==='r'){ctx.fillStyle='#ff2a18';ctx.fillRect(-7,-22.6,14,1.9);}
  ctx.fillStyle=C.e;ctx.beginPath();ctx.moveTo(-1.4,-20.4);ctx.lineTo(1.9,-18.9);ctx.lineTo(1.7,-16.7);ctx.lineTo(-1,-17.3);ctx.closePath();ctx.moveTo(6.2,-20.4);ctx.lineTo(3.2,-18.9);ctx.lineTo(3.4,-16.7);ctx.lineTo(5.9,-17.3);ctx.closePath();ctx.fill();
  ctx.restore();
}
/* The premium hero: a made-up village politician. A tall black rock-and-roll quiff, big googly eyes with one eyebrow raised, a pointed goatee, a gold earring and a gold tooth, a thin black moustache curled up at the ends, a proud belly, white national dress and a red shawl with gold ends. No real person.
   Drawn on a 200-unit figure and scaled down, so it stays crisp on the character screen. */
function drawMan(){
  var p=P,c=ctx,moving=p.onGround&&Math.abs(p.vx)>20,air=!p.onGround,S=moving?Math.sin(p.anim*1.8):0,run=Math.min(1,Math.abs(p.vx)/SPEED),w=CALM?0:T*11,i;
  var SK='#c98752',SD='#a5673a',WH='#fffdf6',LV='#d6d0ee',OL='#120d0c',RD='#d8231f',DR='#97101a',GD='#ffc21a',HR='#17131c';
  c.save();c.translate(p.x+PW/2,p.gf?p.y:p.y+PH);c.scale(p.face,p.gf?-1:1);c.lineCap='round';c.lineJoin='round';
  var g=c.createRadialGradient(0,-14,4,0,-14,29);g.addColorStop(0,'rgba(255,205,80,.42)');g.addColorStop(1,'rgba(255,205,80,0)');c.fillStyle=g;c.beginPath();c.arc(0,-14,29,0,6.283);c.fill();
  if(!CALM)for(i=0;i<4;i++){var st=(T*.6+i*.25)%1,sx=Math.cos(i*2.4+1)*17,sy=-14+Math.sin(i*2.4+1)*15-st*5,sr=2.5*Math.sin(st*3.14);c.fillStyle='#fff0b0';c.beginPath();c.moveTo(sx,sy-sr);c.lineTo(sx+sr*.3,sy);c.lineTo(sx,sy+sr);c.lineTo(sx-sr*.3,sy);c.closePath();c.moveTo(sx-sr,sy);c.lineTo(sx,sy-sr*.3);c.lineTo(sx+sr,sy);c.lineTo(sx,sy+sr*.3);c.closePath();c.fill();}
  c.scale(.152,.152);if(air)c.translate(0,-9);if(moving){c.translate(0,-3-Math.abs(Math.cos(p.anim*1.8))*7);c.rotate(.05);}
  function path(f,col,lw){c.beginPath();f();if(col){c.fillStyle=col;c.fill();}if(lw){c.strokeStyle=OL;c.lineWidth=lw;c.stroke();}}
  function limb(pts,col,wd){c.beginPath();c.moveTo(pts[0],pts[1]);c.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);c.strokeStyle=OL;c.lineWidth=wd+8;c.stroke();c.strokeStyle=col;c.lineWidth=wd;c.stroke();}
  function fist(x,y,r){path(function(){c.arc(x,y,10.5,0,6.283);},SK,4);c.strokeStyle=OL;c.lineWidth=2.2;c.beginPath();for(var k=-1;k<2;k++){c.moveTo(x+Math.cos(r)*3+k*4.4*Math.sin(r),y+Math.sin(r)*3-k*4.4*Math.cos(r));c.lineTo(x+Math.cos(r)*8.5+k*4.4*Math.sin(r),y+Math.sin(r)*8.5-k*4.4*Math.cos(r));}c.stroke();}
  function leg(x,a){c.save();c.translate(x,-42);c.rotate(-a);limb([0,0,0,12,0,24],SK,14);path(function(){c.moveTo(-12,22);c.lineTo(10,21);c.quadraticCurveTo(14,29,28,31);c.quadraticCurveTo(35,34,33,42);c.lineTo(-12,42);c.closePath();},'#1d1a20',4);c.strokeStyle='#8b8794';c.lineWidth=2.4;c.beginPath();c.moveTo(12,30);c.quadraticCurveTo(18,34,26,35);c.stroke();c.restore();}
  // shawl streaming behind
  var f1=Math.sin(w)*7,f2=Math.sin(w+1.4)*10,bx=-46-run*34,by=-66-run*22;
  path(function(){c.moveTo(-14,-120);c.quadraticCurveTo(-34,-112+f1*.4,bx*.72,by-12+f1);c.quadraticCurveTo(bx*.9,by-8+f2*.7,bx-12,by-14+f2);c.lineTo(bx-4,by+18+f2);c.quadraticCurveTo(bx*.74,by+18+f1,-18,-92);c.closePath();},RD,4.5);
  path(function(){c.moveTo(-18,-104);c.quadraticCurveTo(-34,-96+f1*.4,bx*.74,by+6+f1);c.lineTo(bx*.76,by+13+f1);c.quadraticCurveTo(-36,-84,-18,-95);c.closePath();},DR);
  c.strokeStyle=GD;c.lineWidth=4;c.beginPath();c.moveTo(bx-5,by-11+f2);c.lineTo(bx+3,by+14+f2);c.moveTo(bx+4,by-9+f2*.9);c.lineTo(bx+11,by+14+f2*.9);c.stroke();
  // back arm and legs
  if(air){limb([-22,-104,-46,-108,-52,-130],LV,17);fist(-53,-140,-1.4);}
  else if(moving){limb([-22,-104,-52-S*8,-98,-46-S*20,-72+S*6],LV,17);fist(-44-S*22,-63+S*8,.9);}
  else{limb([-22,-104,-44,-90,-36,-68],LV,17);fist(-34,-58,1.3);}
  leg(-10,air?-.75:moving?-S*.85:-.06);leg(13,air?.7:moving?S*.85:.08);
  // sarong
  path(function(){c.moveTo(-32,-66);c.lineTo(38,-64);c.quadraticCurveTo(46+run*4,-42,38+Math.max(0,S)*12,-24);c.quadraticCurveTo(20,-15,4,-20);c.quadraticCurveTo(-14,-13,-34-Math.max(0,-S)*10,-24);c.quadraticCurveTo(-40,-46,-32,-66);},WH,4.5);
  path(function(){c.moveTo(-30,-60);c.quadraticCurveTo(-20,-36,-26,-22);c.quadraticCurveTo(-14,-18,-8,-20);c.quadraticCurveTo(-8,-42,6,-56);c.closePath();},LV);
  c.strokeStyle=LV;c.lineWidth=3.5;c.beginPath();c.moveTo(24,-54);c.quadraticCurveTo(28,-38,22,-24);c.stroke();
  // jacket and belly
  path(function(){c.moveTo(-24,-118);c.bezierCurveTo(-40,-102,-42,-76,-36,-56);c.quadraticCurveTo(4,-45,44,-55);c.bezierCurveTo(70,-70,62,-104,30,-119);c.closePath();},WH,4.5);
  path(function(){c.moveTo(-32,-78);c.bezierCurveTo(-26,-60,20,-54,56,-74);c.quadraticCurveTo(54,-62,43,-57.5);c.quadraticCurveTo(4,-48,-33.5,-58);c.closePath();},LV);
  // shawl over the chest, ends hanging in front
  path(function(){c.moveTo(20,-121);c.lineTo(34,-116);c.bezierCurveTo(40,-98,34,-76,34+f1*.4,-46);c.lineTo(17+f1*.4,-44);c.bezierCurveTo(18,-70,24,-96,20,-121);c.closePath();},DR,4);
  path(function(){c.moveTo(-24,-120);c.lineTo(-7,-123);c.bezierCurveTo(2,-104,24,-92,29,-74);c.quadraticCurveTo(31,-56,26+f1*.5,-36);c.lineTo(7+f1*.5,-36);c.quadraticCurveTo(13,-58,8,-70);c.bezierCurveTo(-2,-86,-20,-96,-24,-120);c.closePath();},RD,4);
  path(function(){c.arc(13,-91,7.5,0,6.283);},GD,3.4);c.strokeStyle='#a86a00';c.lineWidth=2;c.beginPath();c.arc(13,-91,3.4,0,6.283);c.stroke();
  c.strokeStyle=GD;c.lineWidth=3.6;c.beginPath();c.moveTo(10.5+f1*.5,-41);c.lineTo(24+f1*.5,-41);c.moveTo(12+f1*.4,-48);c.lineTo(25+f1*.4,-48);c.stroke();
  // head
  path(function(){c.moveTo(-14,-196);c.bezierCurveTo(-42,-194,-46,-166,-37,-142);c.quadraticCurveTo(-33,-132,-24,-134);c.lineTo(-10,-160);c.closePath();},HR,4);
  path(function(){c.moveTo(-28,-158);c.bezierCurveTo(-30,-200,46,-204,48,-158);c.bezierCurveTo(52,-126,38,-110,12,-110);c.bezierCurveTo(-14,-110,-27,-128,-28,-158);c.closePath();},SK,4.5);
  path(function(){c.moveTo(-25,-150);c.bezierCurveTo(-20,-120,14,-112,42,-128);c.bezierCurveTo(34,-113,24,-112.5,12,-112.5);c.bezierCurveTo(-12,-112.5,-23,-128,-25,-150);c.closePath();},SD);
  path(function(){c.ellipse(-20,-148,8,11,-.15,0,6.283);},SK,3.6);c.strokeStyle=SD;c.lineWidth=2.6;c.beginPath();c.arc(-19,-148,4,1.2,5);c.stroke();
  // short hair at the sides, a tall quiff rolling forward
  path(function(){c.moveTo(-29,-150);c.quadraticCurveTo(-32,-176,-20,-190);c.lineTo(-2,-186);c.quadraticCurveTo(-13,-176,-13,-160);c.lineTo(-19,-160);c.quadraticCurveTo(-24,-158,-24,-148);c.closePath();},HR);
  var q1=CALM?0:Math.sin(w*.6)*1.5;
  path(function(){c.moveTo(-24,-178);c.bezierCurveTo(-34,-206,-8,-226+q1,18,-223+q1);c.bezierCurveTo(48,-222+q1,68,-206,60,-190+q1);c.bezierCurveTo(56,-180,44,-182,45,-190);c.bezierCurveTo(38,-178,14,-176,0,-180);c.bezierCurveTo(-8,-182,-14,-178,-18,-170);c.closePath();},HR,3);
  c.strokeStyle='#5a5070';c.lineWidth=3.4;c.beginPath();c.moveTo(-18,-192);c.bezierCurveTo(-8,-212,20,-216+q1,44,-206+q1);c.moveTo(-8,-190);c.bezierCurveTo(6,-203,24,-205+q1,40,-198+q1);c.stroke();
  // laughing mouth
  path(function(){c.moveTo(6,-131);c.quadraticCurveTo(24,-126,42,-132);c.quadraticCurveTo(42,-113,25,-113);c.quadraticCurveTo(9,-114,6,-131);c.closePath();},'#6d0f1c',3.6);
  path(function(){c.ellipse(26,-117,8,3.6,0,0,6.283);},'#ff8a94');path(function(){c.moveTo(9,-130);c.quadraticCurveTo(24,-126,40,-131);c.lineTo(38.5,-124.5);c.quadraticCurveTo(24,-121,11,-124);c.closePath();},'#fff');
  // googly eyes, one brow raised; now and then he blinks
  var bl=!CALM&&(T%3.4)<.13;
  [[7,-155,13],[36,-156,11.5]].forEach(function(e){path(function(){c.arc(e[0],e[1],e[2],0,6.283);},bl?SK:'#fff',4);
    if(bl){c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.moveTo(e[0]-e[2],e[1]+1);c.lineTo(e[0]+e[2],e[1]+1);c.stroke();}
    else{path(function(){c.arc(e[0]+3.5+run*2,e[1]+(air?-4:1.5),5.4,0,6.283);},OL);path(function(){c.arc(e[0]+5.4+run*2,e[1]+(air?-6:-.5),1.8,0,6.283);},'#fff');}});
  c.strokeStyle=HR;c.lineWidth=6;c.beginPath();c.moveTo(-7,-172);c.quadraticCurveTo(4,-177,17,-171);c.moveTo(27,-176);c.quadraticCurveTo(38,-185,49,-175);c.stroke();
  // earring, gold tooth, goatee
  c.strokeStyle=OL;c.lineWidth=5.4;c.beginPath();c.arc(-21,-133,4.6,0,6.283);c.stroke();c.strokeStyle=GD;c.lineWidth=2.8;c.stroke();
  path(function(){c.rect(28,-129,6,5.6);},GD,1.6);
  path(function(){c.moveTo(13,-113.5);c.quadraticCurveTo(25,-110,37,-114);c.quadraticCurveTo(34,-99,27,-92);c.quadraticCurveTo(17,-99,13,-113.5);c.closePath();},HR,2.5);
  // nose and moustache
  path(function(){c.moveTo(20,-150);c.bezierCurveTo(10,-140,16,-134,24,-135);c.bezierCurveTo(35,-134,37,-142,27,-150);},SK,3.2);
  c.strokeStyle=HR;c.lineWidth=6;c.beginPath();c.moveTo(24,-134);c.bezierCurveTo(14,-126,0,-126,-8,-136);c.bezierCurveTo(-13,-145,-3,-149,-2,-142);c.moveTo(24,-134);c.bezierCurveTo(34,-126,48,-126,55,-137);c.bezierCurveTo(60,-146,50,-150,49,-143);c.stroke();
  // front arm
  if(air){limb([10,-104,38,-108,54,-132],WH,18);fist(57,-143,-1.1);}
  else if(moving){limb([8,-104,34+S*8,-80,50+S*14,-96-S*8],WH,18);fist(57+S*14,-106-S*9,-1);}
  else{limb([6,-104,18,-84,40,-80],WH,18);fist(50,-80,-.1);}
  c.restore();
}
function drawPlayer(kind){
  var p=P;
  if(kind==='g'){drawMan();return;}
  if(kind!=='n'){drawSil(kind);return;}
  ctx.save();ctx.translate(p.x+PW/2,p.gf?p.y:p.y+PH);ctx.scale(p.face,p.gf?-1:1);
  var moving=p.onGround&&Math.abs(p.vx)>20,sw=moving?Math.sin(p.anim*6)*5:0;
  var SK='#c78d62',WH='#f6f3ea',RD='#d63a2e',OL='#1a1512';
  ctx.lineCap='round';
  // legs
  ctx.strokeStyle=SK;ctx.lineWidth=3.2;ctx.beginPath();
  if(p.onGround){ctx.moveTo(-2.5,-8);ctx.lineTo(-2.5+sw,0);ctx.moveTo(2.5,-8);ctx.lineTo(2.5-sw,0);}
  else{ctx.moveTo(-2.5,-8);ctx.lineTo(-5,-3);ctx.moveTo(2.5,-8);ctx.lineTo(5,-5);}
  ctx.stroke();
  // scarf tail (behind)
  ctx.strokeStyle=RD;ctx.lineWidth=3;ctx.beginPath();
  var fl=Math.sin(T*14)*2;
  ctx.moveTo(-3,-19);ctx.quadraticCurveTo(-9,-18+fl,-12,-14+fl*1.5);ctx.stroke();
  // sarong
  ctx.fillStyle=WH;ctx.strokeStyle=OL;ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(-4.5,-12);ctx.lineTo(4.5,-12);ctx.lineTo(6.5,-4);ctx.lineTo(-6.5,-4);ctx.closePath();ctx.fill();ctx.stroke();
  // arms
  ctx.strokeStyle=SK;ctx.lineWidth=2.6;ctx.beginPath();
  if(p.onGround){ctx.moveTo(0,-17);ctx.lineTo(sw*.7,-10);}
  else{ctx.moveTo(0,-17);ctx.lineTo(-6,-22);ctx.moveTo(0,-17);ctx.lineTo(7,-23);}
  ctx.stroke();
  // shirt
  ctx.fillStyle=WH;ctx.strokeStyle=OL;ctx.lineWidth=1;
  rr(-5,-20,10,9,3);ctx.fill();ctx.stroke();
  // red scarf band + knot
  ctx.fillStyle=RD;ctx.fillRect(-5,-20.5,10,2.6);
  ctx.beginPath();ctx.arc(3.5,-19,2.2,0,6.283);ctx.fill();
  // head
  ctx.fillStyle=SK;ctx.beginPath();ctx.arc(0,-PH+7.5,6.5,0,6.283);ctx.fill();
  ctx.strokeStyle=OL;ctx.lineWidth=1;ctx.stroke();
  // hair
  ctx.fillStyle=OL;ctx.beginPath();ctx.arc(-.5,-PH+6.5,6.7,Math.PI*1.02,Math.PI*1.98);ctx.fill();
  // eye
  ctx.fillStyle='#fffff6';ctx.beginPath();ctx.arc(3,-PH+8,1.7,0,6.283);ctx.fill();
  ctx.fillStyle='#050505';ctx.beginPath();ctx.arc(3.5,-PH+8,.8,0,6.283);ctx.fill();
  ctx.restore();
}
function coinShape(x,y,r,a){
  var w=Math.max(.16,Math.abs(Math.cos(a)));
  ctx.fillStyle='#4a2600';ctx.beginPath();ctx.ellipse(x,y,r*w+1.4,r+1.4,0,0,6.283);ctx.fill();
  ctx.fillStyle='#ffb80f';ctx.beginPath();ctx.ellipse(x,y,r*w,r,0,0,6.283);ctx.fill();
  ctx.fillStyle='#ffe37a';ctx.beginPath();ctx.ellipse(x-r*.12*w,y-r*.12,r*.62*w,r*.62,0,0,6.283);ctx.fill();
}
function drawElephant(){
  if(!ele.on)return;
  ctx.save();
  if(HALO){ctx.shadowColor='rgba(170,200,255,.8)';ctx.shadowBlur=7;}
  if(ele.dir<0){ctx.translate(2*(ele.x+38),0);ctx.scale(-1,1);}
  var ex=ele.x,gy=9*TS,sw=Math.sin(ele.anim)*7;
  ctx.fillStyle='#040404';ctx.strokeStyle='#040404';ctx.lineCap='round';
  ctx.lineWidth=9;ctx.beginPath();
  [30,41,60,71].forEach(function(o,i){var s=(i%2?-1:1)*sw;ctx.moveTo(ex+o,gy-16);ctx.lineTo(ex+o+s,gy-1);});
  ctx.stroke();
  rr(ex+22,gy-48,56,34,14);ctx.fill();
  ctx.beginPath();ctx.arc(ex+19,gy-34,16,0,6.283);ctx.fill();
  ctx.beginPath();ctx.ellipse(ex+32,gy-36,9,14,0.1,0,6.283);ctx.fill();
  ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(ex+8,gy-30);ctx.quadraticCurveTo(ex-8,gy-24,ex-2+Math.sin(ele.anim*.5)*3,gy-5);ctx.stroke();
  ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex+78,gy-40);ctx.lineTo(ex+84,gy-24);ctx.stroke();
  if(lvl>=10){
    ctx.shadowColor='#ff2a18';ctx.shadowBlur=10;ctx.fillStyle='#ff2e1a';ctx.beginPath();ctx.arc(ex+14,gy-38,3,0,6.283);ctx.fill();
    ctx.fillStyle='#ffb0a0';ctx.beginPath();ctx.arc(ex+14,gy-38,1,0,6.283);ctx.fill();
  }else{ctx.fillStyle='#fffff6';ctx.beginPath();ctx.arc(ex+14,gy-38,1.8,0,6.283);ctx.fill();}
  ctx.restore();
}
window.UJHero=function(c,k,on,t){
  T=t;var d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);}
  ctx=c.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
  var fy=h-14,z=Math.min((h-18)/48,w/62);
  ctx.fillStyle='#050405';ctx.fillRect(0,fy,w,14);ctx.fillStyle=k==='n'?'#8d8578':k==='g'?'#ffc21a':CHC[k].rim;ctx.fillRect(0,fy-1,w,2);
  P={x:-PW/2,y:-PH,vx:on&&!CALM?SPEED:0,vy:0,onGround:true,face:1,anim:k==='n'?T*2.2:T*7,gf:false};
  ctx.translate(w/2,fy-1);ctx.scale(z,z);drawPlayer(k);
};
/* The chase at the foot of the castle: four heroes run from the elephant, jumping every row of spikes. */
window.UJRun=function(c,t){
  T=t;var d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);}
  ctx=c.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
  var z=w<700?1.55:2.2,U=w/z,G=h/z-16,off=t*112,gap=250,i,x,big=U>420;
  ctx.scale(z,z);
  ctx.fillStyle='#050405';ctx.fillRect(0,G,U,20);ctx.fillStyle='rgba(255,110,70,.55)';ctx.fillRect(0,G-.6,U,1.2);
  ctx.strokeStyle='#050405';ctx.lineWidth=1.3;ctx.lineCap='round';ctx.beginPath();
  for(i=0;i<U/6+2;i++){x=i*6-off%6;var q=Math.floor(off/6)+i,r=Math.sin(q*127.1)*43758.5;r-=Math.floor(r);ctx.moveTo(x,G);ctx.lineTo(x+(r-.5)*4,G-3-r*6);}
  ctx.stroke();
  var ex=big?U*.5-190:-6,hx=[],first=big?U*.5-60:U-128,step=big?46:32;for(i=0;i<4;i++)hx.push(first+i*step);
  for(i=-1;i<U/gap+2;i++){
    x=i*gap-off%gap+gap*.6;
    if(x>ex+62&&x<U+20){ctx.fillStyle='#d8231f';for(var s=0;s<3;s++){ctx.beginPath();ctx.moveTo(x-12+s*8,G+.5);ctx.lineTo(x-8+s*8,G-17);ctx.lineTo(x-4+s*8,G+.5);ctx.fill();}}
    for(var k=-1;k<2;k++){var cx=x+k*22;if(cx>hx[3]+8&&cx<U+12)coinShape(cx,G-46+Math.abs(k)*9,5.4,t*3.2+k);}
  }
  ctx.save();ctx.translate(0,G-9*TS);ele.x=ex;ele.anim=t*11;ele.dir=-1;drawElephant();ctx.restore();
  ['g','n','b','r'].forEach(function(k,j){
    var y=0,best=1e9;for(i=-1;i<U/gap+2;i++){x=i*gap-off%gap+gap*.6;if(Math.abs(x-hx[j])<Math.abs(best))best=x-hx[j];}
    if(Math.abs(best)<38)y=34*(1-best*best/1444);
    P={x:hx[j]-PW/2,y:G-PH-y,vx:CALM?0:SPEED,vy:0,onGround:y<=0,face:1,anim:(k==='n'?t*2.2:t*7)+j,gf:false};drawPlayer(k);
  });
};
})();
