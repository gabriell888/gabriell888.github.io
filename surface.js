// A line drawing generated in normalised surface coordinates. No continuous animation.
(() => {
  const canvas = document.querySelector('#surface');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = 620, h = 430;
  const gauss = (x,y) => Math.exp(-x*x-y*y);
  let offset = 0, aim = 0, frame = 0;
  const point = (u,v) => {
    const z = 193*gauss((u-.62-.1*v-offset)/.185,(v-.38)/.40)
        + 109*gauss((u-.33)/.19,(v-.68-offset)/.32)
        - 56*gauss((u-.48)/.20,(v-.7)/.3)
        + 25*Math.sin(8*u-3*v)*Math.sin(3.14*v);
    return [18+u*448+135*v,234+168*v-85*u-z];
  };
  function line(x0,y0,x1,y1) {
    ctx.beginPath(); ctx.moveTo(x0,y0); ctx.lineTo(x1,y1); ctx.stroke();
  }
  function draw() {
    ctx.clearRect(0,0,w,h);
    // The dotted reference plane fades before the edge of the illustration.
    for(let x=14;x<w;x+=17)for(let y=9;y<h;y+=17){
      const alpha= .30*Math.max(0,1-Math.pow(Math.hypot((x-319)/317,(y-216)/219),3));
      ctx.fillStyle='rgba(53,91,162,'+alpha+')';ctx.fillRect(x,y,1.25,1.25);
    }
    ctx.strokeStyle='#abb9d6'; ctx.lineWidth=.9;
    for(const [x,y] of [[99,116],[524,65],[201,389],[576,337]]){
      line(x-4,y,x+4,y);line(x,y-4,x,y+4);
    }
    const gridX=62,gridY=45;
    const fade=ctx.createLinearGradient(15,150,600,300);
    for(const [n,s] of [[0,.04],[.18,.62],[.45,1],[.76,.94],[1,.13]])fade.addColorStop(n,'rgba(31,82,238,'+s+')');
    const fill=ctx.createLinearGradient(290,5,290,410);
    fill.addColorStop(0,'#c7d7ff');fill.addColorStop(.45,'#ecf2ff');fill.addColorStop(.89,'#ffffff');
    ctx.lineJoin='round';ctx.strokeStyle=fade;
    // Fill successive strips to hide the far side of each fold.
    for(let j=0;j<=gridY;j++){
      const v=j/gridY;
      ctx.beginPath();
      for(let i=0;i<=gridX*2;i++)ctx.lineTo(...point(i/(gridX*2),v));
      if(j>0){
        for(let i=gridX*2;i>=0;i--)ctx.lineTo(...point(i/(gridX*2),v-1/gridY));
        ctx.fillStyle=fill;ctx.fill();
      }
      ctx.beginPath();
      for(let i=0;i<=gridX*2;i++)ctx.lineTo(...point(i/(gridX*2),v));
      ctx.lineWidth=.93;
      ctx.stroke();
      if(j>0) {
        ctx.beginPath();
        for(let i=0;i<=gridX;i++){
          ctx.moveTo(...point(i/gridX,v-1/gridY));
          ctx.lineTo(...point(i/gridX,v));
        }
        ctx.lineWidth=.62;ctx.stroke();
      }
    }
    for(const [u,v,dy] of [[.306,.68,-62],[.69,.53,-66],[.80,.82,60]]){
      const [x,y]=point(u,v);
      ctx.strokeStyle='#4668ba';ctx.lineWidth=1;ctx.setLineDash([3,4]);
      line(x,y,x,y+dy);ctx.setLineDash([]);
      ctx.beginPath();ctx.arc(x,y,5.1,0,Math.PI*2);ctx.fillStyle='#164cf3';ctx.fill();
      ctx.strokeStyle='#ffffff';ctx.lineWidth=1.6;ctx.stroke();
      ctx.beginPath();ctx.arc(x,y+dy,2.2,0,Math.PI*2);ctx.fillStyle='#5983ef';ctx.fill();
    }
  }
  function resize(){
    const scale=Math.min(3,Math.max(2,window.devicePixelRatio||1));
    canvas.width=scale*w;canvas.height=scale*h;ctx.setTransform(scale,0,0,scale,0,0);draw();
  }
  resize();
  function step(){
    offset+=(aim-offset)*.13;draw();
    frame=Math.abs(aim-offset)>.00012?requestAnimationFrame(step):0;
  }
  function move(t){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    aim=t;if(!frame)frame=requestAnimationFrame(step);
  }
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const r=canvas.getBoundingClientRect();
    move(e.clientX<r.left?0:Math.min(.028,(e.clientX-r.left)/r.width*.065-.0325));
  });
  hero.addEventListener('pointerleave',()=>move(0));
})();
