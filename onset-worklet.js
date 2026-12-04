// זיהוי מכת פריטה (onset) – רץ בתוך מנוע השמע, דיוק של ~3ms
class O extends AudioWorkletProcessor{
  constructor(){super();this.a=.002;this.p=0;this.l=-1;this.th=.012;this.port.onmessage=e=>{if(e.data.th)this.th=e.data.th;};}
  process(i){const c=i[0]&&i[0][0];if(!c)return true;let s=0;for(let k=0;k<c.length;k++)s+=c[k]*c[k];
    const r=Math.sqrt(s/c.length),t=currentTime;
    if(r>this.th&&r>this.a*2.4&&r>this.p*1.25&&t-this.l>.09){this.l=t;this.port.postMessage(t);}
    this.a=this.a*.97+r*.03;this.p=r;return true;}
}
registerProcessor('onset',O);
