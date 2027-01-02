/* A recorded line. The same squares as draw2dLine, with two differences: it can be part drawn, and where
   lines of the same group run over the same squares they share each square in stripes, so none is hidden. */
function recRowAt(ln,c){            /* the line (row) this line is on in column c, or null where it has not been drawn */
  const M=ln.M;if(c<1||c>M.A||c>ln.cut)return null;
  let lo=1,hi=M.L;while(lo<hi){const m=(lo+hi)>>1;if(M.a[m]>=c)hi=m;else lo=m+1}return M.b[lo]}
function drawRecLine(x,ln,V){
  const M=ln.M,{x0,x1,yTop,yBot,cell,SX,SY,L}=V,part=rcPart(ln);
  const mates=L.filter(o=>o.rec&&o.rec.group===ln.rec.group).sort((a,b)=>a.i-b.i),visY=y=>y>=yBot-2&&y<=yTop+2;
  if(cell>=1.2){
    x.fillStyle=ln.color;const gap=cell>=6?1:0,a=Math.max(1,Math.floor(x0)-1),b=Math.min(M.A,Math.ceil(x1)+1,Math.floor(ln.cut));
    let run=null;const flush=()=>{if(!run)return;const h=(cell-gap)/run.n;x.fillRect(SX(run.c)+gap/2,SY(run.y)+gap/2+h*run.k,(run.to-run.c+1)*cell-gap,h);run=null};
    for(let c=a;c<=b;c++){const y=recRowAt(ln,c);if(!visY(y)){flush();continue}
      const on=mates.filter(o=>o===ln||recRowAt(o,c)===y),n=on.length,k=on.indexOf(ln);
      if(run&&!gap&&run.y===y&&run.n===n&&run.k===k)run.to=c;else{flush();run={c,to:c,y,n,k}}}
    flush();
    if(x0<=1&&x1>=-1&&visY(0)){x.fillStyle='#ffffff';x.fillRect(SX(0)+1,SY(0)+1,cell-2,cell-2);x.strokeStyle='#000';x.lineWidth=Math.max(1,Math.min(2,cell/6));x.strokeRect(SX(0)+1,SY(0)+1,cell-2,cell-2)}
  }else{
    const off=(part-1)*2.4;x.strokeStyle=ln.color;x.lineWidth=ln.active?2.2:1.6;x.lineJoin='round';x.beginPath();x.moveTo(SX(0)+cell/2,SY(0)+cell/2+off);
    for(let k=1;k<=M.L;k++){const from=M.a[k-1];if(from>ln.cut)break;const to=Math.min(M.a[k],ln.cut),y=M.b[k-1]+(M.b[k]-M.b[k-1])*(to-from)/(M.a[k]-from);
      x.lineTo(SX(to)+cell/2,SY(y)+cell/2+off)}
    x.stroke();
    if(x0<=1){x.beginPath();x.arc(SX(0)+cell/2,SY(0)+cell/2,5,0,7);x.fillStyle='#ffffff';x.fill();x.strokeStyle='#000';x.lineWidth=1.5;x.stroke()}
  }
  /* the check number, marked as Analyzer marks it, once the line has got that far */
  const v=getV(M,ln.check),hit=v.kind==='hit'?v.at:v.kind==='pass-then-hit'?v.hitAt:null,pass=v.kind==='pass'||v.kind==='pass-then-hit'?v.at:null;
  if(cell>=1.2){
    if(hit&&hit.x<=ln.cut&&hit.x>=x0-1&&hit.x<=x1+1){x.fillStyle='#1D9E75';x.fillRect(SX(hit.x)+.5,SY(hit.y)+.5,cell-1,cell-1);x.strokeStyle='#000';x.lineWidth=1;x.strokeRect(SX(hit.x)+.5,SY(hit.y)+.5,cell-1,cell-1)}
    if(pass&&pass.x<=ln.cut&&pass.x>=x0-50&&pass.x-Math.abs(pass.step)<=x1+1){const s=Math.abs(pass.step);
      x.save();x.setLineDash([4,3]);x.strokeStyle='#d2452f';x.lineWidth=2;x.strokeRect(SX(pass.x-s+1)-2,SY(pass.y)-2,s*cell+4,cell+4);x.restore()}
  }else{const dot=(l,f,s)=>{if(!l||l.x>ln.cut||l.x<x0-5||l.x>x1+5)return;x.beginPath();x.arc(SX(l.x)+cell/2,SY(l.y)+cell/2,5,0,7);x.fillStyle=f;x.fill();x.strokeStyle=s;x.lineWidth=1.5;x.stroke()};
    dot(hit,'#1D9E75','#000');dot(pass,'#ffffff','#d2452f')}
}
