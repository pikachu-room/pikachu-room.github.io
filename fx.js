/* ぴかちゅーHP 演出：電気の流れ・スパーク・稲妻（絵ではなく、コードで動かす光の演出） */
(function(){
  const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  window.PIKAFX={burst(){},bigZap(){},zapTo(){}};
  if(reduce) return;
  const mk=(id,z)=>{const c=document.createElement("canvas");c.id=id;c.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${z}`;document.body.appendChild(c);return c};
  const back=mk("fx-back",1), front=mk("fx-front",110);
  const bx=back.getContext("2d"), fx=front.getContext("2d");
  let W=0,H=0,dpr=Math.min(devicePixelRatio||1,2);
  const size=()=>{W=innerWidth;H=innerHeight;for(const c of[back,front]){c.width=W*dpr;c.height=H*dpr}bx.setTransform(dpr,0,0,dpr,0,0);fx.setTransform(dpr,0,0,dpr,0,0)};
  size();addEventListener("resize",size);
  const R=(a,b)=>a+Math.random()*(b-a);
  const COL=["#f7dc7c","#ffe9a0","#e8546b","#fff6dc"];

  // ぎざぎざの稲妻の点列
  function bolt(x1,y1,x2,y2,jit,depth){
    let pts=[[x1,y1],[x2,y2]];
    for(let d=0;d<depth;d++){
      const n=[pts[0]];
      for(let i=0;i<pts.length-1;i++){
        const a=pts[i],b=pts[i+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
        const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;
        const o=R(-jit,jit)*(L/ (Math.hypot(x2-x1,y2-y1)||1))*1.6;
        n.push([mx+(-dy/L)*o*Math.hypot(x2-x1,y2-y1)*0.5,my+(dx/L)*o*Math.hypot(x2-x1,y2-y1)*0.5],pts[i+1]);
      }
      pts=n;
    }
    return pts;
  }
  const bolts=[];   // 背景の稲妻（背面）
  const fronts=[];  // 前面の稲妻（タップ・演出）
  const parts=[];   // 火花
  let flash=0;      // 画面フラッシュ

  function addBolt(list,x1,y1,x2,y2,o={}){
    const pts=bolt(x1,y1,x2,y2,o.jit||0.18,o.depth||5);
    const b={pts,life:o.life||380,age:0,w:o.w||2,a:o.a||1,branches:[]};
    if(o.branch!==false){
      const k=Math.floor(R(1,4));
      for(let i=0;i<k;i++){
        const p=pts[Math.floor(R(pts.length*.2,pts.length*.8))];
        const ang=Math.atan2(y2-y1,x2-x1)+R(-1.1,1.1),len=R(30,110)*(o.scale||1);
        b.branches.push(bolt(p[0],p[1],p[0]+Math.cos(ang)*len,p[1]+Math.sin(ang)*len,.25,3));
      }
    }
    list.push(b);return b;
  }
  function drawBolt(ctx,b){
    const t=b.age/b.life,fl=(Math.sin(b.age*.09)>-.3)?1:.35;
    const al=Math.max(0,1-t)*b.a*fl;
    const line=(pts,w,col,blur)=>{ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const p of pts)ctx.lineTo(p[0],p[1]);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.shadowColor=blur;ctx.shadowBlur=14;ctx.lineJoin="round";ctx.stroke()};
    ctx.globalAlpha=al;
    line(b.pts,b.w+3,"rgba(232,84,107,.55)","#e8546b");
    line(b.pts,b.w,"#fff6dc","#f7dc7c");
    for(const br of b.branches){line(br,b.w*.6+2,"rgba(232,84,107,.4)","#e8546b");line(br,b.w*.6,"#ffe9a0","#f7dc7c")}
    ctx.shadowBlur=0;ctx.globalAlpha=1;
  }

  function burst(x,y,n=16){
    for(let i=0;i<n;i++){const a=R(0,6.283),s=R(1.5,6);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:R(380,780),age:0,r:R(1.2,3),c:COL[Math.floor(R(0,COL.length))]})}
    for(let i=0;i<3;i++){const a=R(0,6.283),L=R(12,30);addBolt(fronts,x,y,x+Math.cos(a)*L,y+Math.sin(a)*L,{life:200,w:1.1,depth:3,branch:false})}
  }
  function bigZap(q=1){
    flash=q*.5;
    const x=R(W*.3,W*.7);
    addBolt(fronts,x,-10,x+R(-50,50),H*R(.18,.3),{life:380,w:1.6,jit:.2,depth:5,scale:.5,a:.65,branch:false});
    for(let i=0;i<(q<1?5:10);i++)parts.push({x:x,y:R(0,H*.2),vx:R(-2,2),vy:R(-1,3),life:R(300,600),age:0,r:R(1,2),c:COL[Math.floor(R(0,COL.length))]});
  }
  function zapTo(a,b){ // 要素aから要素bへ電気が走る
    const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
    addBolt(fronts,ra.left+ra.width/2,ra.top+ra.height/2,rb.left+rb.width/2,rb.top+rb.height/2,{life:420,w:2.2,depth:5});
  }
  window.PIKAFX={burst,bigZap,zapTo};

  // 背景：ときどき端から稲妻が走る
  function ambient(){
    const side=Math.random();
    let x1,y1,x2,y2;
    if(side<.5){x1=R(0,W);y1=-10;x2=x1+R(-50,50);y2=R(H*.08,H*.2)}
    else if(side<.75){x1=-10;y1=R(0,H*.4);x2=R(30,90);y2=y1+R(30,90)}
    else{x1=W+10;y1=R(0,H*.4);x2=W-R(30,90);y2=y1+R(30,90)}
    addBolt(bolts,x1,y1,x2,y2,{life:R(300,500),w:1,a:.22,depth:5,scale:.3,branch:false});
    setTimeout(ambient,R(14000,24000));
  }
  setTimeout(ambient,5000);

  // 操作：タップで火花、指やマウスの軌跡にも小さな火花
  addEventListener("pointerdown",e=>burst(e.clientX,e.clientY,14),{passive:true});
  let last=0;
  addEventListener("pointermove",e=>{const t=performance.now();if(t-last<45)return;last=t;
    if(e.pointerType==="mouse"&&!e.buttons&&Math.random()<.5)return;
    for(let i=0;i<2;i++)parts.push({x:e.clientX,y:e.clientY,vx:R(-1.2,1.2),vy:R(-1.2,1.2),life:R(260,520),age:0,r:R(1,2.2),c:COL[Math.floor(R(0,COL.length))]});
  },{passive:true});

  // 描画ループ
  let prev=performance.now();
  function frame(now){
    const dt=Math.min(40,now-prev);prev=now;
    bx.clearRect(0,0,W,H);fx.clearRect(0,0,W,H);
    for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.age+=dt;if(b.age>b.life){bolts.splice(i,1);continue}drawBolt(bx,b)}
    for(let i=fronts.length-1;i>=0;i--){const b=fronts[i];b.age+=dt;if(b.age>b.life){fronts.splice(i,1);continue}drawBolt(fx,b)}
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.age+=dt;if(p.age>p.life){parts.splice(i,1);continue}
      p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;p.vx*=.97;p.vy*=.97;
      fx.globalAlpha=1-p.age/p.life;fx.fillStyle=p.c;fx.shadowColor=p.c;fx.shadowBlur=8;fx.beginPath();fx.arc(p.x,p.y,p.r,0,6.283);fx.fill();fx.shadowBlur=0;fx.globalAlpha=1}
    if(flash>0){fx.fillStyle=`rgba(255,240,170,${flash*.3})`;fx.fillRect(0,0,W,H);flash=Math.max(0,flash-dt/260)}
    requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange",()=>{prev=performance.now()});
  requestAnimationFrame(frame);
})();
