// رسم بطاقة الإهداء (تُستخدم في الصفحة الرئيسية وصفحة المحررين)
// ثلاثة تصاميم يختار منها المتبرع: 1 الخمري، 2 القوس، 3 صورة القبة
export const CARD_W = 1080, CARD_H = 1350;
export const DESIGNS = [1, 2, 3];
function img(src) {
  const i = new Image(); i.src = src;
  return { i, p: new Promise(r => { i.onload = r; i.onerror = r; if (i.complete) r(); }) };
}
export function loadLogo(src = 'logo.png') {
  const l = img(src), d = img('photos/b3.jpg');
  const ready = Promise.all([l.p, d.p,
    document.fonts ? Promise.all(['700 80px "Aref Ruqaa"', '800 60px Tajawal', '500 40px Tajawal', '700 50px Amiri']
      .map(f => document.fonts.load(f).catch(() => {}))) : null]);
  return { img: l.i, dome: d.i, ready };
}
const W = CARD_W, H = CARD_H, M = '#6e2b2b', MD = '#4a1c1c', PINK = '#e9b9b2', INK = '#1d1a1a', SOFT = '#5f5a59', BG = '#efeeec';
const MOSQUE=[['r',16,96,268,30],['p','M104 96 C92 66 136 56 150 30 C164 56 208 66 196 96 Z'],['p','M150 30 V18'],['p','M146 14 a6 6 0 1 0 9 -7 a5 5 0 1 1 -9 7 Z'],
 ['r',36,44,18,52],['p','M33 44 L45 20 L57 44 Z'],['r',31,58,28,5],['r',246,44,18,52],['p','M243 44 L255 20 L267 44 Z'],['r',241,58,28,5],
 ['p','M70 96 C64 80 80 74 86 66 C92 74 108 80 102 96 Z'],['p','M198 96 C192 80 208 74 214 66 C220 74 236 80 230 96 Z'],['r',122,104,10,16],['r',145,104,10,16],['r',168,104,10,16]];
function mosque(c,x,y,w,mode,color,lw=2.2){const s=w/300;c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=color;c.fillStyle=color;c.lineWidth=lw/s*s;c.lineJoin='round';
 for(const e of MOSQUE){const p=new Path2D(); if(e[0]==='r')p.rect(e[1],e[2],e[3],e[4]); else p.addPath(new Path2D(e[1])); if(mode==='fill')c.fill(p); c.stroke(p);} c.restore();}
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();};
function line(c,t,y,font,size,color,max=880,x=W/2){let s=size;do{c.font=font.replace('#',s);if(c.measureText(t).width<=max)break;s-=2;}while(s>26);c.fillStyle=color;c.fillText(t,x,y);}
function circleLogo(c,x,y,r,ring,logo){if(!logo||!logo.naturalWidth){return;}c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle='#fff';c.fill();c.drawImage(logo,x-r,y-r,2*r,2*r);c.restore();c.strokeStyle=ring;c.lineWidth=5;c.beginPath();c.arc(x,y,r+3,0,7);c.stroke();}

// A: maroon night with skyline
function designA(c,name,donor,logo,dome,tx){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5a2222');g.addColorStop(1,'#2f1212');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(255,255,255,.05)';for(let y=60;y<H;y+=60)for(let x=(y/60%2)*30+30;x<W;x+=60){c.beginPath();c.arc(x,y,3,0,7);c.fill();}
 c.strokeStyle='rgba(233,185,178,.55)';c.lineWidth=3;rr(c,50,50,W-100,H-100,34);c.stroke();
 for(let i=0;i<4;i++) mosque(c,-40+i*290,H-200,300,'fill','rgba(0,0,0,.35)');
 circleLogo(c,W/2,230,120,PINK,logo);
 line(c,tx.t,500,'700 #px "Aref Ruqaa", serif',130,'#fff');
 c.fillStyle=PINK;c.fillRect(W/2-90,535,180,4);c.beginPath();c.arc(W/2,537,9,0,7);c.fill();
 line(c,tx.to,625,'500 #px Tajawal, sans-serif',44,PINK);
 line(c,name,720,'800 #px Tajawal, sans-serif',88,'#fff');
 line(c,tx.ln,820,'500 #px Tajawal, sans-serif',44,'#f1e6e4');
 line(c,donor,905,'800 #px Tajawal, sans-serif',66,PINK);
 line(c,'في بناء مسجد العليم',985,'500 #px Tajawal, sans-serif',44,'#f1e6e4');
 line(c,tx.dua,1080,'700 #px Amiri, serif',56,'#fff');
 line(c,'مسجد العليم · العامرات / العتكية - المدر',H-80,'700 #px Tajawal, sans-serif',32,'rgba(255,255,255,.8)');
 }
// B: arch frame on light paper
function designB(c,name,donor,logo,dome,tx){
 c.fillStyle='#f6f2ef';c.fillRect(0,0,W,H);
 const ax=120,aw=W-240,ay=120,ah=H-260,top=ay+300;
 const arch=new Path2D();arch.moveTo(ax,ay+ah);arch.lineTo(ax,top);arch.bezierCurveTo(ax,ay+120,W/2-60,ay+60,W/2,ay);arch.bezierCurveTo(W/2+60,ay+60,ax+aw,ay+120,ax+aw,top);arch.lineTo(ax+aw,ay+ah);arch.closePath();
 c.fillStyle='#fff';c.fill(arch);c.strokeStyle=M;c.lineWidth=10;c.stroke(arch);
 c.save();c.translate(W/2,H/2);c.scale(.92,.95);c.translate(-W/2,-H/2);c.strokeStyle='rgba(110,43,43,.35)';c.lineWidth=3;c.stroke(arch);c.restore();
 c.fillStyle=M;c.fillRect(0,H-110,W,110);
 circleLogo(c,W/2,ay+250,105,'#d9d5d2',logo);
 line(c,tx.t,ay+480,'700 #px "Aref Ruqaa", serif',112,M,700);
 line(c,tx.to,ay+575,'500 #px Tajawal, sans-serif',42,SOFT);
 line(c,name,ay+665,'800 #px Tajawal, sans-serif',82,INK,700);
 line(c,tx.ln,ay+760,'500 #px Tajawal, sans-serif',42,SOFT,700);
 line(c,donor,ay+840,'800 #px Tajawal, sans-serif',62,M,700);
 line(c,'في بناء مسجد العليم',ay+915,'500 #px Tajawal, sans-serif',42,SOFT,700);
 line(c,tx.dua,ay+1000,'700 #px Amiri, serif',52,INK,700);
 line(c,'مسجد العليم · العامرات / العتكية - المدر',H-42,'700 #px Tajawal, sans-serif',34,'#fff');
 }
// C: photo of the dome on top
function designC(c,name,donor,logo,dome,tx){
 c.fillStyle='#fff';c.fillRect(0,0,W,H);
 const ph=560;c.save();c.beginPath();c.rect(0,0,W,ph);c.clip();c.fillStyle='#8a7d78';c.fillRect(0,0,W,ph);if(dome&&dome.naturalWidth){const dw=dome.naturalWidth,dh=dome.naturalHeight,sc=Math.max(W/dw,ph/dh);c.drawImage(dome,(W-dw*sc)/2,(ph-dh*sc)*0.3,dw*sc,dh*sc);}
 const g=c.createLinearGradient(0,ph-260,0,ph);g.addColorStop(0,'rgba(74,28,28,0)');g.addColorStop(1,'rgba(74,28,28,.92)');c.fillStyle=g;c.fillRect(0,0,W,ph);
 c.fillStyle='rgba(74,28,28,.25)';c.fillRect(0,0,W,ph);c.restore();
 line(c,tx.t,ph-70,'700 #px "Aref Ruqaa", serif',130,'#fff');
 circleLogo(c,W-130,130,78,'#fff',logo);
 c.fillStyle=M;c.fillRect(0,ph,W,12);
 line(c,tx.to,ph+110,'500 #px Tajawal, sans-serif',44,SOFT);
 line(c,name,ph+205,'800 #px Tajawal, sans-serif',88,INK);
 line(c,tx.ln,ph+305,'500 #px Tajawal, sans-serif',44,SOFT);
 line(c,donor,ph+390,'800 #px Tajawal, sans-serif',66,M);
 line(c,'في بناء مسجد العليم',ph+470,'500 #px Tajawal, sans-serif',44,SOFT);
 line(c,tx.dua,ph+570,'700 #px Amiri, serif',56,INK);
 c.fillStyle=BG;c.fillRect(0,H-90,W,90);
 line(c,'مسجد العليم · العامرات / العتكية - المدر',H-34,'700 #px Tajawal, sans-serif',32,M);
 }


// 10: الزوج والزوجة، وردي هادئ وقلبين
export function designSpouse(c,name,donor,logo,dome,tx){
 c.fillStyle='#f8eeec';c.fillRect(0,0,W,H);const R='#a8465a',R2='#d79aa5';
 c.fillStyle='#f1dcdc';c.beginPath();c.arc(W/2,-300,780,0,7);c.fill();
 c.strokeStyle=R;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();c.strokeStyle=R2;c.lineWidth=2;rr(c,66,66,W-132,H-132,26);c.stroke();
 const heart=(x,y,s,col,fill)=>{c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,30);c.bezierCurveTo(-70,-15,-45,-65,0,-35);c.bezierCurveTo(45,-65,70,-15,0,30);if(fill){c.fillStyle=col;c.fill();}else{c.strokeStyle=col;c.lineWidth=5/s;c.stroke();}c.restore();};
 heart(W/2-38,H-180,1.15,R2,true);heart(W/2+38,H-176,1.15,R,false);
 frameText(c,name,donor,logo,tx,{ring:R2,title:R,accent:R2,soft:'#7a5c60',ink:'#3d2228',accent2:R,ty:480});
}
// 11: الأخ والأخت، أزرق هادئ وغصنين
export function designSibling(c,name,donor,logo,dome,tx){
 c.fillStyle='#edf2f5';c.fillRect(0,0,W,H);const B='#3f6683',B2='#8fb0c5';
 c.fillStyle='#dde8ef';c.fillRect(0,0,W,300);c.beginPath();c.ellipse(W/2,300,W/2,90,0,0,Math.PI);c.fill();
 c.strokeStyle=B;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();
 const sprig=(x,y,dir)=>{c.save();c.translate(x,y);c.scale(dir,1);c.strokeStyle=B2;c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(70,-30,150,-90);c.stroke();c.fillStyle=B2;for(let i=1;i<6;i++){const t=i/6,px=150*t,py=-90*t*t-10*t;c.save();c.translate(px,py);c.rotate(-0.6);c.beginPath();c.ellipse(0,-18,9,22,0,0,7);c.fill();c.restore();c.save();c.translate(px,py);c.rotate(0.9);c.beginPath();c.ellipse(0,-18,9,22,0,0,7);c.fill();c.restore();}c.restore();};
 sprig(W/2-20,H-120,-1);sprig(W/2+20,H-120,1);
 frameText(c,name,donor,logo,tx,{ring:B2,title:B,accent:B2,soft:'#5a6670',ink:'#22323d',accent2:B,ty:480});
}
// 12: الصديق والصديقة، رملي ونجوم
export function designFriend(c,name,donor,logo,dome,tx){
 c.fillStyle='#f6efe3';c.fillRect(0,0,W,H);const S='#9a6a28',S2='#d4ad6a';
 c.fillStyle='rgba(154,106,40,.08)';for(let y=80;y<H-60;y+=46)for(let x=(y/46%2)*23+80;x<W-60;x+=46){c.beginPath();c.arc(x,y,2.5,0,7);c.fill();}
 c.strokeStyle=S;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();
 [[-120,16],[0,24],[120,16]].forEach(([dx,r])=>star(c,W/2+dx,H-175,r,S2));
 c.strokeStyle=S2;c.lineWidth=3;c.beginPath();c.moveTo(W/2-260,H-175);c.lineTo(W/2-160,H-175);c.moveTo(W/2+160,H-175);c.lineTo(W/2+260,H-175);c.stroke();
 frameText(c,name,donor,logo,tx,{ring:S2,title:S,accent:S2,soft:'#6e6253',ink:'#33291b',accent2:S,ty:480});
}
// 13: أمي وأبي، بنفسجي غامق وذهبي وورود
export function designDear(c,name,donor,logo,dome,tx){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#33243f');g.addColorStop(1,'#1d1426');c.fillStyle=g;c.fillRect(0,0,W,H);const G='#d9b66c',G2='#a88a4f';
 c.strokeStyle=G;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();c.strokeStyle='rgba(217,182,108,.45)';c.lineWidth=2;rr(c,68,68,W-136,H-136,26);c.stroke();
 const rose=(x,y,r)=>{c.save();c.translate(x,y);c.fillStyle='rgba(217,182,108,.9)';for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.beginPath();c.ellipse(0,-r*.55,r*.38,r*.6,0,0,7);c.fill();}c.fillStyle='#33243f';c.beginPath();c.arc(0,0,r*.28,0,7);c.fill();c.restore();};
 rose(W/2,H-180,34);rose(W/2-90,H-160,22);rose(W/2+90,H-160,22);
 [[95,95],[W-95,95]].forEach(([x,y])=>rose(x,y,20));
 frameText(c,name,donor,logo,tx,{ring:G,title:G,accent:G2,soft:'#cbbfd6',ink:'#f5eee6',accent2:G,ty:480});
}
// 14: الخال والخالة والعم والعمة، خزامى وفانوس
export function designKin(c,name,donor,logo,dome,tx){
 c.fillStyle='#f1edf5';c.fillRect(0,0,W,H);const L='#6b4f8a',L2='#b3a0c8';
 c.fillStyle='#e6dff0';c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,250);c.quadraticCurveTo(W/2,380,0,250);c.closePath();c.fill();
 c.strokeStyle=L;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();
 const lantern=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle=L;c.fillStyle=L2;c.lineWidth=3;c.beginPath();c.moveTo(0,-70);c.lineTo(0,-50);c.stroke();c.beginPath();c.moveTo(-18,-50);c.lineTo(18,-50);c.lineTo(28,-30);c.lineTo(-28,-30);c.closePath();c.fill();c.beginPath();c.moveTo(-28,-30);c.lineTo(28,-30);c.lineTo(22,30);c.lineTo(-22,30);c.closePath();c.fill();c.stroke();c.fillStyle='#fff6d8';c.beginPath();c.ellipse(0,0,10,18,0,0,7);c.fill();c.fillStyle=L;c.fillRect(-26,30,52,10);c.restore();};
 lantern(W/2,H-150,1.2);lantern(W/2-130,H-165,0.8);lantern(W/2+130,H-165,0.8);
 frameText(c,name,donor,logo,tx,{ring:L2,title:L,accent:L2,soft:'#655a70',ink:'#2d2238',accent2:L,ty:480});
}
// 16: جدي وجدتي، بني دافئ وغصن زيتون وهلال
export function designGrand(c,name,donor,logo,dome,tx){
 c.fillStyle='#f5eee4';c.fillRect(0,0,W,H);const Bn='#7a5230',Bn2='#b8956a';
 c.fillStyle='#ece0cf';c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,230);c.bezierCurveTo(W*.75,330,W*.25,330,0,230);c.closePath();c.fill();
 c.strokeStyle=Bn;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();c.strokeStyle=Bn2;c.lineWidth=2;rr(c,66,66,W-132,H-132,26);c.stroke();
 // غصن زيتون
 const olive=(x,y,dir)=>{c.save();c.translate(x,y);c.scale(dir,1);c.strokeStyle=Bn;c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(90,-20,170,-70);c.stroke();
  for(let i=1;i<7;i++){const t=i/7,px=170*t,py=-70*t*t-20*t*(1-t);c.fillStyle='#8a9a5b';c.save();c.translate(px,py);c.rotate(-0.5);c.beginPath();c.ellipse(0,-14,7,18,0,0,7);c.fill();c.restore();c.save();c.translate(px,py);c.rotate(2.4);c.beginPath();c.ellipse(0,-14,7,18,0,0,7);c.fill();c.restore();}
  c.fillStyle=Bn2;c.beginPath();c.arc(120,-30,8,0,7);c.fill();c.restore();};
 olive(W/2-30,H-140,-1);olive(W/2+30,H-140,1);
 c.fillStyle=Bn2;c.beginPath();c.arc(W/2,H-175,26,0,7);c.fill();c.fillStyle='#f5eee4';c.beginPath();c.arc(W/2+11,H-182,22,0,7);c.fill();
 frameText(c,name,donor,logo,tx,{ring:Bn2,title:Bn,accent:Bn2,soft:'#6d5c4b',ink:'#3a2a1c',accent2:Bn,ty:480});
}
// 15: للمريض، أخضر نعناعي وقطرة وأوراق
export function designSick(c,name,donor,logo,dome,tx){
 c.fillStyle='#ecf5f2';c.fillRect(0,0,W,H);const T='#2f7a6d',T2='#8cc3b6';
 c.fillStyle='#d9ece6';c.beginPath();c.arc(W/2,-320,800,0,7);c.fill();
 c.strokeStyle=T;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();
 const leaf=(x,y,r)=>{c.save();c.translate(x,y);c.rotate(r);c.fillStyle=T2;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(40,-50,0,-110);c.quadraticCurveTo(-40,-50,0,0);c.fill();c.strokeStyle='#ecf5f2';c.lineWidth=3;c.beginPath();c.moveTo(0,-8);c.lineTo(0,-96);c.stroke();c.restore();};
 leaf(W/2-12,H-120,-0.7);leaf(W/2+12,H-120,0.7);leaf(W/2,H-125,0);
 frameText(c,name,donor,logo,tx,{ring:T2,title:T,accent:T2,soft:'#566a64',ink:'#1f3a34',accent2:T,ty:480});
}
// نصوص البطاقة حسب المناسبة
export const OCC = {
  none: { label: 'بدون مناسبة', t: 'إهداء بمحبة', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'نسأل الله القبول والبركة' },
  grad: { label: 'تخرج', t: 'مبارك التخرج', to: 'إلى', ln: 'بمناسبة تخرجك، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله لك التوفيق والسداد' },
  wedding: { label: 'زواج', t: 'مبارك الزواج', to: 'إلى', ln: 'بمناسبة زواجك، مساهمة خيرية مهداة إليك من', dua: 'بارك الله لكما وبارك عليكما' },
  parents: { label: 'للوالدين', t: 'إهداء للوالدين', to: 'إلى', ln: 'برًّا وإحسانًا، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويجزيك خير الجزاء' },
  memorial: { label: 'لشخص متوفى', t: 'صدقة جارية', to: 'عن روح', ln: 'مساهمة خيرية صدقة جارية من', dua: 'اللهم ارحم موتانا وموتى المسلمين' },
  // لأحبابك: العنوان حسب صلة القرابة، والتصميم من 10 إلى 14
  wife: { label: 'زوجتي', t: 'زوجتي العزيزة', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'جمعنا الله على الخير في الدنيا والآخرة', d: 10 },
  husband: { label: 'زوجي', t: 'زوجي العزيز', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'جمعنا الله على الخير في الدنيا والآخرة', d: 10 },
  sister: { label: 'أختي', t: 'أختي الغالية', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'أدام الله المحبة بيننا', d: 11 },
  brother: { label: 'أخي', t: 'أخي الغالي', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'أدام الله المحبة بيننا', d: 11 },
  friendM: { label: 'صديقي', t: 'صديقي', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'جمعنا الله وإياك في جنات النعيم', d: 12 },
  friendF: { label: 'صديقتي', t: 'صديقتي', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'جمعنا الله وإياك في جنات النعيم', d: 12 },
  mother: { label: 'أمي', t: 'أمي الغالية', to: 'إلى', ln: 'برًّا وإحسانًا، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويبارك في عمرك', d: 13 },
  father: { label: 'أبي', t: 'أبي الغالي', to: 'إلى', ln: 'برًّا وإحسانًا، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويبارك في عمرك', d: 13 },
  khala: { label: 'خالتي', t: 'خالتي الغالية', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويسعدك', d: 14 },
  amma: { label: 'عمتي', t: 'عمتي الغالية', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويسعدك', d: 14 },
  khal: { label: 'خالي', t: 'خالي الغالي', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويسعدك', d: 14 },
  amm: { label: 'عمي', t: 'عمي الغالي', to: 'إلى', ln: 'مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويسعدك', d: 14 },
  jadd: { label: 'جدي', t: 'جدي الغالي', to: 'إلى', ln: 'برًّا وإحسانًا، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويبارك في عمرك', d: 16 },
  jadda: { label: 'جدتي', t: 'جدتي الغالية', to: 'إلى', ln: 'برًّا وإحسانًا، مساهمة خيرية مهداة إليك من', dua: 'نسأل الله أن يحفظك ويبارك في عمرك', d: 16 },
  sick: { label: 'للمريض', t: 'لا بأس طهور', to: 'إلى', ln: 'بنية الشفاء، مساهمة خيرية مهداة إليك من', dua: 'لا بأس طهور إن شاء الله، شفاك الله وعافاك', d: 15 }
};
export const DESIGN_NAMES = { 1: 'الخمري', 2: 'القوس', 3: 'صورة القبة', 4: 'التخرج', 5: 'الزواج', 6: 'الوالدين', 7: 'الصدقة الجارية', 8: 'النقوش', 9: 'الحجر', 10: 'الزوجين', 11: 'الإخوان', 12: 'الأصدقاء', 13: 'أمي وأبي', 14: 'الأقارب', 15: 'للمريض', 16: 'الأجداد' };
// العبارات اللي يختارها المتبرع فوق البطاقة
export const TITLES = ['wife', 'husband', 'mother', 'father', 'sister', 'brother', 'friendM', 'friendF', 'khala', 'amma', 'khal', 'amm', 'jadd', 'jadda', 'sick'];
export const NOTE_MAX = 80;
const NOTE_H = 230, QR_H = 270;
function wrapLines(c, t, max, n) {
  const words = String(t).split(/\s+/).filter(Boolean), out = []; let cur = '';
  for (const w of words) { const tr = cur ? cur + ' ' + w : w; if (c.measureText(tr).width <= max || !cur) cur = tr; else { out.push(cur); cur = w; } }
  if (cur) out.push(cur); return out.slice(0, n);
}
export function drawGiftCard(cv, { name, donor, design = 1, occasion = 'none', note = '', qr = '' }, logo, dome) {
  const tx = OCC[occasion] || OCC.none;
  note = String(note || '').trim().slice(0, NOTE_MAX);
  const qrOk = qr && typeof globalThis.qrcode === 'function';
  cv.width = W; cv.height = H + (note ? NOTE_H : 0) + (qrOk ? QR_H : 0);
  const c = cv.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.direction = 'rtl'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  if (logo && logo.img) { dome = logo.dome; logo = logo.img; }
  const d = Number(design);
  ({2:designB,3:designC,8:designPattern,9:designStone,4:designGrad,5:designWedding,6:designParents,7:designMemorial,10:designSpouse,11:designSibling,12:designFriend,13:designDear,14:designKin,15:designSick,16:designGrand}[d] || designA)(c, name, donor, logo, dome, tx);
  let y = H;
  if (note) {
    c.fillStyle = '#fbf8f6'; c.fillRect(0, y, W, NOTE_H); c.fillStyle = M; c.fillRect(0, y, W, 8);
    line(c, 'رسالة من المُهدي', y + 62, '700 #px Tajawal, sans-serif', 34, SOFT);
    let fs = 54, ls; do { c.font = `700 ${fs}px Amiri, serif`; ls = wrapLines(c, note, 900, 3); if (ls.length <= 2) break; fs -= 4; } while (fs > 34);
    ls = wrapLines(c, note, 900, 2);
    c.fillStyle = INK; ls.forEach((t, i) => c.fillText(t, W / 2, y + (ls.length === 1 ? 150 : 128 + i * (fs + 12))));
    y += NOTE_H;
  }
  if (qrOk) {
    c.fillStyle = '#ffffff'; c.fillRect(0, y, W, QR_H); c.fillStyle = M; c.fillRect(0, y, W, 8);
    const q = globalThis.qrcode(0, 'M'); q.addData(qr); q.make();
    const n = q.getModuleCount(), box = 220, cell = Math.floor(box / (n + 2)), size = cell * (n + 2), qx = 70, qy = y + (QR_H - size) / 2 + 4;
    c.fillStyle = '#fff'; c.fillRect(qx, qy, size, size); c.fillStyle = '#1d1a1a';
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) c.fillRect(qx + (k + 1) * cell, qy + (r + 1) * cell, cell, cell);
    c.textAlign = 'right';
    line(c, 'امسح الرمز', y + 120, '800 #px Tajawal, sans-serif', 52, M, 640, W - 80);
    line(c, 'تفتح صفحة الإهداء الخاصة بهذه البطاقة', y + 190, '500 #px Tajawal, sans-serif', 36, SOFT, 640, W - 80);
    c.textAlign = 'center';
  }
}
// يضغط صورة الإيصال إلى JPEG صغير يناسب Firestore
export async function compressImage(file, limit = 380000) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = url; });
    if (!img) return null;
    let max = 1400, q = 0.75, out = '';
    for (let k = 0; k < 7; k++) {
      const sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * sc); cv.height = Math.round(img.naturalHeight * sc);
      const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(img, 0, 0, cv.width, cv.height);
      out = cv.toDataURL('image/jpeg', q);
      if (out.length < limit) return out;
      max = Math.round(max * 0.82); q = Math.max(0.5, q - 0.05);
    }
    return null;
  } finally { URL.revokeObjectURL(url); }
}
export function normPhone(v) {
  const d = String(v || '').replace(/\D/g, '');
  return /^\d{8}$/.test(d) ? '968' + d : '';
}

// ===== تصاميم المناسبات =====
function frameText(c,name,donor,logo,tx,col){
 circleLogo(c,W/2,col.ly||230,110,col.ring,logo);
 line(c,tx.t,col.ty||500,'700 #px "Aref Ruqaa", serif',124,col.title);
 c.fillStyle=col.accent;c.fillRect(W/2-90,(col.ty||500)+35,180,4);c.beginPath();c.arc(W/2,(col.ty||500)+37,9,0,7);c.fill();
 const y0=(col.ty||500)+125;
 line(c,tx.to,y0,'500 #px Tajawal, sans-serif',44,col.soft);
 line(c,name,y0+95,'800 #px Tajawal, sans-serif',88,col.ink);
 line(c,tx.ln,y0+195,'500 #px Tajawal, sans-serif',42,col.soft,860);
 line(c,donor,y0+280,'800 #px Tajawal, sans-serif',66,col.accent2||col.accent);
 line(c,'في بناء مسجد العليم',y0+360,'500 #px Tajawal, sans-serif',44,col.soft);
 line(c,tx.dua,y0+455,'700 #px Amiri, serif',56,col.ink);
}
function star(c,x,y,r,col){c.save();c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr2=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}c.closePath();c.fill();c.restore();}
// 4: graduation, deep navy + gold, cap and stars
export function designGrad(c,name,donor,logo,dome,tx){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14213d');g.addColorStop(1,'#0b1326');c.fillStyle=g;c.fillRect(0,0,W,H);
 const GOLD='#d9b45a';
 for(let i=0;i<40;i++){const x=(i*197)%W,y=(i*331)%(H-300)+40;star(c,x,y,4+(i%3)*2,'rgba(217,180,90,.35)');}
 c.strokeStyle=GOLD;c.lineWidth=4;rr(c,50,50,W-100,H-100,30);c.stroke();c.lineWidth=1.5;rr(c,66,66,W-132,H-132,24);c.stroke();
 // cap
 c.save();c.translate(W/2,H-170);c.fillStyle=GOLD;c.beginPath();c.moveTo(-130,0);c.lineTo(0,-55);c.lineTo(130,0);c.lineTo(0,55);c.closePath();c.fill();
 c.fillStyle='#b8963f';c.beginPath();c.moveTo(-70,25);c.lineTo(-70,75);c.quadraticCurveTo(0,105,70,75);c.lineTo(70,25);c.lineTo(0,55);c.closePath();c.fill();
 c.strokeStyle=GOLD;c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(105,15);c.lineTo(105,80);c.stroke();c.beginPath();c.arc(105,88,10,0,7);c.fill();c.restore();
 frameText(c,name,donor,logo,tx,{ring:GOLD,title:'#fff',accent:GOLD,soft:'#c9cfdd',ink:'#fff',ty:480});
}
// 5: wedding, ivory + soft gold + blush, rings and leaves
export function designWedding(c,name,donor,logo,dome,tx){
 c.fillStyle='#fbf7f1';c.fillRect(0,0,W,H);
 const GOLD='#b8925a',BL='#e8c9c1';
 c.strokeStyle=GOLD;c.lineWidth=3;rr(c,50,50,W-100,H-100,40);c.stroke();
 const leaf=(x,y,a,s,col)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*.5,-s*.35,s,0);c.quadraticCurveTo(s*.5,s*.35,0,0);c.fill();c.restore();};
 const branch=(x,y,dir)=>{c.strokeStyle='#9bb08f';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dir*120,y+40,x+dir*230,y+150);c.stroke();for(let i=0;i<7;i++){const t=i/7,px=x+dir*230*t,py=y+150*t*t+10;leaf(px,py,dir>0?.6+t:Math.PI-.6-t,46,i%2?'#a9bf9c':'#c7d6bd');leaf(px,py,dir>0?-.4+t:Math.PI+.4-t,40,'#b9cbab');}
  for(let i=0;i<3;i++){c.fillStyle=BL;c.beginPath();c.arc(x+dir*(40+i*80),y+20+i*35,16,0,7);c.fill();}};
 branch(80,90,1);branch(W-80,90,-1);
 c.save();c.translate(W,H);c.rotate(Math.PI);branch(80,90,1);branch(W-80,90,-1);c.restore();
 // rings
 c.strokeStyle=GOLD;c.lineWidth=7;c.beginPath();c.arc(W/2-28,H-185,42,0,7);c.stroke();c.beginPath();c.arc(W/2+28,H-185,42,0,7);c.stroke();
 frameText(c,name,donor,logo,tx,{ring:GOLD,title:'#8a5a3c',accent:GOLD,soft:'#7a6a60',ink:'#3a2a22',accent2:'#8a5a3c',ty:480});
}
// 6: parents, warm sage green + cream, heart of leaves
export function designParents(c,name,donor,logo,dome,tx){
 c.fillStyle='#f3f1e8';c.fillRect(0,0,W,H);
 const G='#5f7a5a',G2='#8aa283';
 c.fillStyle='#e3e8d9';c.beginPath();c.arc(W/2,-260,760,0,7);c.fill();
 c.strokeStyle=G;c.lineWidth=4;rr(c,50,50,W-100,H-100,34);c.stroke();
 // heart
 c.save();c.translate(W/2,H-185);c.scale(1.25,1.25);c.fillStyle=G2;c.beginPath();c.moveTo(0,30);c.bezierCurveTo(-70,-15,-45,-65,0,-35);c.bezierCurveTo(45,-65,70,-15,0,30);c.fill();c.restore();
 for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;star(c,W/2+Math.cos(a)*170,H-185+Math.sin(a)*-60+30,0,G2);}
 frameText(c,name,donor,logo,tx,{ring:G2,title:G,accent:G2,soft:'#6b6a5f',ink:'#2f3a2c',accent2:G,ty:480});
}
// 7: memorial, calm grey-blue, crescent and soft light
export function designMemorial(c,name,donor,logo,dome,tx){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#e9eef1');g.addColorStop(1,'#cfd8de');c.fillStyle=g;c.fillRect(0,0,W,H);
 const B='#4f6573',S='#7f929e';
 c.strokeStyle='rgba(79,101,115,.6)';c.lineWidth=3;rr(c,50,50,W-100,H-100,34);c.stroke();
 for(let i=0;i<4;i++) mosque(c,-40+i*290,H-200,300,'fill','rgba(79,101,115,.12)');
 // crescent
 c.save();c.translate(W/2,H-170);c.fillStyle='rgba(79,101,115,.5)';c.beginPath();c.arc(0,0,34,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(14,-8,30,0,7);c.fill();c.restore();
 frameText(c,name,donor,logo,tx,{ring:S,title:B,accent:S,soft:'#5f6f78',ink:'#2b3a43',accent2:B,ty:480});
}

function oct(c,x,y,r){c.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,rr2=i%2?r*.72:r;c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);}c.closePath();}
// 8: geometric border, cream + maroon
export function designPattern(c,name,donor,logo,dome,tx){
 c.fillStyle='#faf6f2';c.fillRect(0,0,W,H);
 const MM='#6e2b2b';
 c.save();c.beginPath();c.rect(0,0,W,H);c.rect(110,110,W-220,H-220);c.clip('evenodd');c.fillStyle=MM;c.fillRect(0,0,W,H);
 c.strokeStyle='rgba(243,217,139,.55)';c.lineWidth=2.5;for(let y=0;y<H+60;y+=90)for(let x=((y/90)%2)*45;x<W+60;x+=90){oct(c,x,y,34);c.stroke();}c.restore();
 c.strokeStyle='#c9a227';c.lineWidth=4;rr(c,110,110,W-220,H-220,8);c.stroke();
 frameText(c,name,donor,logo,tx,{ring:'#c9a227',title:MM,accent:'#c9a227',soft:'#6b5f5c',ink:'#2a1d1d',accent2:MM,ty:500,ly:265});
}
// 9: stone grey + line-art mosque
export function designStone(c,name,donor,logo,dome,tx){
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#ecebe8');g.addColorStop(1,'#d6d3cf');c.fillStyle=g;c.fillRect(0,0,W,H);
 const MM='#4a1c1c';
 mosque(c,W/2-300,H-260,600,'stroke','rgba(110,43,43,.3)',3);
 c.fillStyle=MM;c.fillRect(0,0,W,24);c.fillRect(0,H-24,W,24);
 c.strokeStyle='rgba(74,28,28,.5)';c.lineWidth=2;rr(c,60,70,W-120,H-140,20);c.stroke();
 frameText(c,name,donor,logo,tx,{ring:'#fff',title:MM,accent:'#8a5a3c',soft:'#5f5a59',ink:'#1d1a1a',accent2:'#6e2b2b',ty:480});
}
