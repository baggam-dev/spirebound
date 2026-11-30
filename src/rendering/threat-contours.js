export function strokeWarning(c){
 c.save();c.lineWidth*=.8;c.globalAlpha*=.55;c.stroke();c.restore();
}

// Draw the dark backing and colored edge on the same path.
export function strokeThreat(c){
 const color=c.strokeStyle,width=c.lineWidth,alpha=c.globalAlpha;
 const dashed=!!c.getLineDash?.().length,scale=dashed?.64:.8;
 c.strokeStyle='#15131c';c.lineWidth=(width+2)*scale;
 if(dashed)c.globalAlpha=alpha*.35;
 c.stroke();
 c.strokeStyle=color;c.lineWidth=width*scale;
 if(dashed)c.globalAlpha=alpha*.55;
 c.stroke();c.lineWidth=width;c.globalAlpha=alpha;
}
export function drawThreatCircle(c,x,y,r,{warning=false,progress=0,opacity=1}={}){
 if(!(r>0))return;c.save();c.globalAlpha*=opacity;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();c.strokeStyle=warning?'#e9b278':'#c3a1d4';c.lineWidth=1.6;c.setLineDash(warning?[5,4]:[]);c.beginPath();c.arc(x,y,r-.8,0,Math.PI*2);strokeThreat(c);
 c.setLineDash([]);c.lineWidth*=.8;
 for(let i=0;i<(warning?8:6);i++){const a=i*Math.PI*2/(warning?8:6),rr=r-3;c.beginPath();c.moveTo(x+Math.cos(a-.045)*(rr-3),y+Math.sin(a-.045)*(rr-3));c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);c.lineTo(x+Math.cos(a+.045)*(rr-3),y+Math.sin(a+.045)*(rr-3));if(warning)strokeWarning(c);else c.stroke();}
 c.restore();
}
export function drawHazardContours(c,room){
 c.save();c.beginPath();c.rect(25,45,910,455);c.clip();
 for(const h of room.hazards||[])if(h.phase==='warning')drawThreatCircle(c,h.x,h.y,h.r,{warning:true,opacity:.8});
 c.restore();
}
