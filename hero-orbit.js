/* StartupOS knowledge globe. A small, self-contained 3D canvas renderer. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2;
  const CX = 226, CY = 150, R = 91, CAMERA = 4.8;
  const palette = ['#d1c4ff', '#a58aff', '#7ddcff'];
  let current = null;

  function rotateX(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
  }
  function rotateY(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
  }
  function rotateZ(p, a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
  }
  function project(p) {
    const k = CAMERA / (CAMERA - p[2]);
    return [CX + p[0] * R * k, CY + p[1] * R * k, p[2]];
  }
  function globePoint(lat, lon, t) {
    const p = [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
    return rotateZ(rotateX(rotateY(p, t * .19 + .38), -.23), -.12);
  }
  function orbitPoint(a, ring, t) {
    const radius = ring ? 1.58 : 1.40;
    let p = [Math.cos(a) * radius, 0, Math.sin(a) * radius];
    p = rotateX(p, ring ? .93 : -.48);
    p = rotateZ(p, ring ? -.56 : .39);
    return rotateY(p, ring ? -.12 : .15);
  }
  function circle(ctx, x, y, radius, fill) {
    ctx.beginPath(); ctx.arc(x, y, radius, 0, TAU);
    ctx.fillStyle = fill; ctx.fill();
  }
  function trace(ctx, points, color, width) {
    if (points.length < 2) return;
    ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }
  function depthCurve(ctx, points, front, color, width) {
    let part = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i], visible = front ? p[2] >= 0 : p[2] < 0;
      if (visible) {
        if (!part.length && i) part.push(points[i - 1]);
        part.push(p);
      } else if (part.length) {
        part.push(p); trace(ctx, part, color, width); part = [];
      }
    }
    if (part.length) trace(ctx, part, color, width);
  }
  function glow(ctx, x, y, radius, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(130,105,255,0)');
    circle(ctx, x, y, radius, g);
  }
  function drawRing(ctx, ring, t, front) {
    const pts = [];
    for (let i = 0; i <= 144; i++) pts.push(project(orbitPoint(i / 144 * TAU, ring, t)));
    depthCurve(ctx, pts, front, ring ? 'rgba(126,207,255,.48)' : 'rgba(200,180,255,.67)', ring ? .85 : 1.1);
    const count = ring ? 2 : 3;
    for (let n = 0; n < count; n++) {
      const a = t * (ring ? -.24 : .32) + n * TAU / count + (ring ? .8 : .25);
      const world = orbitPoint(a, ring, t);
      if ((world[2] >= 0) !== front) continue;
      const p = project(world);
      const trail = [];
      for (let j = 0; j <= 12; j++) {
        const q = orbitPoint(a - (ring ? -1 : 1) * (12 - j) * .013, ring, t);
        if ((q[2] >= 0) === front) trail.push(project(q));
      }
      trace(ctx, trail, ring ? 'rgba(112,214,255,.65)' : 'rgba(215,195,255,.7)', 1.65);
      glow(ctx, p[0], p[1], 9, ring ? 'rgba(105,210,255,.7)' : 'rgba(201,174,255,.8)');
      circle(ctx, p[0], p[1], front ? 2.5 : 1.7, '#f5efff');
    }
  }
  function drawCore(ctx, t) {
    // The dimensional StartupOS mark turns slightly toward the viewer.
    const outline=[[5,23],[5,12],[12,8],[12,19],[19,15],[19,6],[27,2],[27,18],[12,27]];
    const angle=Math.sin(t*.48)*.20-.10;
    const point=(xy,z)=>project(rotateZ(rotateX(rotateY(
      [(xy[0]-16)*.027,(xy[1]-14.5)*.027,z],angle),-.08),-.06));
    const front=outline.map(p=>point(p,.10)), back=outline.map(p=>point(p,-.10));
    function polygon(pts,fill,stroke){
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
      pts.slice(1).forEach(p=>ctx.lineTo(p[0],p[1]));ctx.closePath();
      ctx.fillStyle=fill;ctx.fill();
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.7;ctx.stroke();}
    }
    glow(ctx,CX,CY,46,'rgba(186,157,255,.48)');
    polygon(back,'#4934a7');
    const sides=outline.map((_,i)=>{
      const j=(i+1)%outline.length,pts=[back[i],back[j],front[j],front[i]];
      return {pts,z:pts.reduce((a,p)=>a+p[2],0)/4,i};
    }).sort((a,b)=>a.z-b.z);
    for(const side of sides)polygon(side.pts,side.i%2?'#6650c8':'#9278ec','rgba(204,187,255,.45)');
    const fill=ctx.createLinearGradient(CX-22,CY-30,CX+24,CY+30);
    fill.addColorStop(0,'#ffffff');fill.addColorStop(1,'#d7caff');
    polygon(front,fill,'rgba(255,255,255,.75)');
    polygon([[19,15],[27,10],[27,18],[19,23]].map(p=>point(p,.101)),'#b5a0ff');
  }
  function drawConnections(ctx,t){
    const locations=[[-.72,.2],[-.32,.70],[.18,1.04],[.62,.55],[.48,-.12],
      [-.12,-.50],[-.62,-.72],[.12,-1.14],[.78,-.65]];
    const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[5,7],[4,8],[8,7]];
    for(const [a,b] of edges){
      const [la,lo]=locations[a],[lb,ln]=locations[b],pts=[];
      for(let n=0;n<=14;n++){
        const u=n/14;
        pts.push(project(globePoint(la+(lb-la)*u,lo+(ln-lo)*u,t)));
      }
      depthCurve(ctx,pts,true,'rgba(130,215,255,.50)',.95);
    }
    locations.forEach(([lat,lon],i)=>{
      const p=project(globePoint(lat,lon,t));
      if(p[2]<.25)return;
      glow(ctx,p[0],p[1],5.5,'rgba(123,215,255,.48)');
      circle(ctx,p[0],p[1],1.65+.2*Math.sin(t*.8+i),'#c7f0ff');
    });
  }
  function draw(ctx, t) {
    ctx.lineCap = 'round';ctx.lineJoin = 'round';
    glow(ctx, CX, CY, 151, 'rgba(123,94,255,.30)');
    // A few fixed points give the sphere depth without filling the background.
    const stars = [[65,67],[98,226],[343,58],[376,189],[322,263],[141,39],[46,167],[390,100]];
    stars.forEach(([x,y],i) => circle(ctx,x,y, i%3===0 ? 1.7 : 1,
      'rgba(211,201,255,' + (.35 + .12 * Math.sin(t*.7+i)) + ')'));
    drawRing(ctx,0,t,false);drawRing(ctx,1,t,false);
    const radius = R * CAMERA / Math.sqrt(CAMERA * CAMERA - 1);
    const glass = ctx.createRadialGradient(CX-36,CY-47,3,CX,CY,radius);
    glass.addColorStop(0,'rgba(138,116,244,.94)');
    glass.addColorStop(.45,'rgba(78,60,164,.95)');
    glass.addColorStop(.82,'rgba(52,40,118,.96)');
    glass.addColorStop(1,'rgba(119,93,219,.86)');
    circle(ctx,CX,CY,radius,glass);
    ctx.beginPath();ctx.arc(CX,CY,radius,0,TAU);
    ctx.strokeStyle='rgba(206,189,255,.78)';ctx.lineWidth=1.3;ctx.stroke();
    const curves=[];
    for(let n=1;n<10;n++){
      const lat=-Math.PI/2+n*Math.PI/10, pts=[];
      for(let i=0;i<=80;i++)pts.push(project(globePoint(lat,i/80*TAU,t)));
      curves.push(pts);
    }
    for(let n=0;n<16;n++){
      const lon=n*TAU/16,pts=[];
      for(let i=0;i<=64;i++)pts.push(project(globePoint(-Math.PI/2+i/64*Math.PI,lon,t)));
      curves.push(pts);
    }
    curves.forEach(p=>depthCurve(ctx,p,false,'rgba(179,157,255,.16)',.65));
    drawCore(ctx,t);
    curves.forEach(p=>depthCurve(ctx,p,true,'rgba(207,190,255,.36)',.76));
    drawConnections(ctx,t);
    for(let n=0;n<21;n++){
      const lat=-1.05+(n%5)*.49;
      const lon=n*2.39996;
      const p=project(globePoint(lat,lon,t));
      if(p[2]<.15)continue;
      const alpha=.58+.2*Math.sin(t*.9+n*1.7);
      circle(ctx,p[0],p[1],1.15,'rgba(222,210,255,'+alpha+')');
    }
    // A soft highlight on the glass catches the light.
    const shine=ctx.createRadialGradient(CX-36,CY-51,0,CX-36,CY-51,44);
    shine.addColorStop(0,'rgba(219,210,255,.17)');shine.addColorStop(1,'rgba(219,210,255,0)');
    circle(ctx,CX-36,CY-51,44,shine);
    drawRing(ctx,0,t,true);drawRing(ctx,1,t,true);
  }
  function attach(canvas) {
    if(current && current.canvas===canvas)return;
    if(current)current.destroy();
    const ctx=canvas.getContext('2d',{alpha:true});
    if(!ctx)return;
    let frame=0, last=0, time=2.8, visible=true, destroyed=false;
    function paint(){
      const rect=canvas.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      const dpr=Math.min(devicePixelRatio||1,2);
      const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
      const scale=Math.min(w/420,h/300)*.94;
      ctx.setTransform(scale,0,0,scale,(w-420*scale)/2,(h-300*scale)/2);
      draw(ctx,time);
    }
    function allowed(){
      return !destroyed && visible && !document.hidden && !reduced.matches &&
        document.documentElement.dataset.motion!=='off';
    }
    function tick(now){
      frame=0;if(!allowed())return;
      if(!last||now-last>=25){
        if(last)time+=Math.min((now-last)/1000,.08);
        last=now;paint();
      }
      frame=requestAnimationFrame(tick);
    }
    function sync(){
      if(frame)cancelAnimationFrame(frame);
      frame=0;last=0;paint();
      if(allowed())frame=requestAnimationFrame(tick);
    }
    const resize=new ResizeObserver(()=>{paint();});
    resize.observe(canvas);
    const intersection=new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;sync();
    });
    intersection.observe(canvas);
    const motion=new MutationObserver(sync);
    motion.observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
    reduced.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    current={canvas,destroy(){
      destroyed=true;if(frame)cancelAnimationFrame(frame);
      resize.disconnect();intersection.disconnect();motion.disconnect();
      reduced.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);
    }};
    sync();
  }
  function findCanvas(){
    const canvas=document.querySelector('canvas.orbit-canvas');
    if(canvas)attach(canvas);
    else if(current){current.destroy();current=null;}
  }
  const main=document.getElementById('main');
  if(main)new MutationObserver(findCanvas).observe(main,{childList:true});
  findCanvas();
})();
