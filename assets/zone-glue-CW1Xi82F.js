import{c$ as V,d0 as Gi,d1 as I,d2 as k,d3 as qi,d4 as Hi,d5 as $i,d6 as le,d7 as Vi,d8 as Vs,d9 as Ys,da as Yi,db as ji,dc as Bt,dd as Zi,de as Ki,df as Xt,dg as Qi,dh as Ji,di as ta,dj as ea,dk as sa,dl as js,dm as ia,dn as aa,dp as ra,b as Xe,bx as na,cM as oa,dq as la,dr as ca,ds as ha}from"./boot-vQhjR2CY.js";import{A as ua,z as Pt,F as Ye}from"./app-hf0ZvaGI.js";import{C as X,R as Z,b as U,s as D,a as ce,N,c as G,H as tt,d as wt,e as Kt,h as Zs,u as Ks,r as O,p as Ft,f as q,G as fa,g as Qs,l as je,D as da,Z as $t}from"./levels-DSHw-U5s.js";import"./vendor-DHsdD_W9.js";import"./hosting-CDCoTIix.js";import"./error-log-DToBhgTt.js";const ht=8,kt=256;function _e(){return V.map(i=>Gi(i))}function Ze(i){const t=[];for(let e=0;e<i.length;e++)(i[e]===0||i[e]===1)&&t.push(e);if(t.length>4)throw new RangeError("zoneMeterChannels: more than four main-curtain components");return t}function Ke(i){for(let t=0;t<i.length;t++)if(i[t]===2)return t;return-1}function ma(i,t,e){const s=Math.PI/180,a=Math.tan(Math.min(80,Math.max(.01,i))*s),r=ht,n=e??Math.min(kt,Math.max(4*r,Math.ceil(2*a/Math.tan(Math.max(.001,t)*s)/r)*r));if(n%r||n>kt)throw new RangeError(`zoneMeterGrid: side ${n} not a multiple of ${r} up to ${kt}`);let o=0;for(let l=0;l<n;l++)for(let c=0;c<n;c++)pa(c,l,n)&&o++;return{n,tanR:a,count:o}}const pa=(i,t,e)=>{const s=2*i+1-e,a=2*t+1-e;return s*s+a*a<=e*e};function va(i){const t=Math.hypot(i[0],i[1],i[2]),e=[i[0]/t,i[1]/t,i[2]/t];let s=e[1],a=-e[0];const r=Math.hypot(s,a);return r<1e-6?(s=1,a=0):(s/=r,a/=r),{F:e,R:[s,a,0],U:[a*e[2],-s*e[2],s*e[1]-a*e[0]]}}function Qe(i){if(!i.length)return null;const t=V.length,e=new Float64Array(t),s=new Float64Array(t);let a=0;for(const r of i){const n=r.A??r.B,o=r.B??r.A;if(!n||!o){a++;continue}const l=Math.min(1,Math.max(0,r.alpha)),c=Math.max(0,r.share);for(let h=0;h<t;h++){const u=n.count?n.sums[h]/n.count:0,f=o.count?o.sums[h]/o.count:0;e[h]=e[h]+c*((1-l)*u+l*f),s[h]=s[h]+c*((1-l)*n.box[h]+l*o.box[h])}}return{means:e,box:s,pending:a}}const xa=(i,t)=>V.map(e=>t[e]>0?i[e]*t[e]:0);function Je(i,t,e,s,a){xa(i,t);let r=0,n=0;s&&V.forEach((l,c)=>{(e[c]===0||e[c]===1||e[c]===2)&&(r+=i[l]*s.means[c],n+=i[l]*s.box[c])});const o=ba();return{mean:r+o.mean,peak:n+o.peak}}function ba(i,t,e){return{mean:0,peak:0}}const We=.06,wa=8,Ea=2,Vt=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Js=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],he=i=>{const t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]};function ya(i){const t={axis:[0,0,1],rate:0};if(i.length<2)return t;const e=i[0],s=i[i.length-1],a=(s.t-e.t)/1e3;if(!(a>.001))return t;const r=Js(e.d,s.d),n=Math.hypot(r[0],r[1],r[2]),o=Math.atan2(n,Vt(e.d,s.d))*180/Math.PI;return n>1e-9?{axis:[r[0]/n,r[1]/n,r[2]/n],rate:o/a}:t}function ue(i,t){const e=Vt(t,i.f);if(!(e>.001))return 0;const s=Math.max(Math.abs(Vt(t,i.r)/(e*i.tanH)),Math.abs(Vt(t,i.up)/(e*i.tanH)));if(s>1)return 0;const a=Math.min(1,Math.max(0,(1-s)/We));return Math.max(1e-6,a*a*(3-2*a))}const ti=(i,t)=>Math.min(1,Math.max(0,i*Math.max(1,t)/Math.min(wa,Math.max(1,t))));function ga(i,t,e,s,a){if(i>=1&&t>=1)return{a:1-s,b:s,c:0};const r=i*(1-s),n=t*(a+(s-a)*i);return{a:r,b:n,c:Math.max(0,1-r-n)*e}}function ts(i,t,e,s,a,r,n,o=25,l=1){const c=he(i),h=Math.hypot(c[0],c[1])>1e-6?he([c[1],-c[0],0]):[1,0,0],u=Js(h,c),f=Math.tan(t),d=ti(r,n),m={n:0,nA:0,nB:0,nC:0,sA:0,sB:0,sC:0,none:0,fallbackOnly:0,shown:0};for(let p=0;p<o;p++)for(let v=0;v<o;v++){const b=(2*v+1-o)/o,w=(2*p+1-o)/o;if(b*b+w*w>1)continue;const E=he([c[0]+f*(b*h[0]+w*u[0]),c[1]+f*(b*h[1]+w*u[1]),c[2]+f*(b*h[2]+w*u[2])]),y=e?ue(e,E):0,g=s?ue(s,E):0,A=a==="cube"?1:a?ue(a,E):0,T=ga(y,g,0,r,d),R=T.a*l,M=T.b*l,S={a:R,b:M,c:Math.max(0,1-R-M)*A};m.n++,y>0&&m.nA++,g>0&&m.nB++,A>0&&m.nC++,m.sA+=S.a,m.sB+=S.b,m.sC+=S.c,y<=0&&g<=0&&A<=0?m.none++:y<=0&&g<=0&&m.fallbackOnly++,m.shown+=S.a+S.b+S.c}const x=Math.max(1,m.n);return m.none/=x,m.fallbackOnly/=x,m.shown/=x,m}function fe(i,t,e,s){const a=s*Math.sqrt(Math.max(0,t*t-i*i));return[i<=-t*e?-t:i*e-a,i>=t*e?t:i*e+a]}function Ta(i,t){const e=1/Math.hypot(1,t),s=t*e,[a,r]=fe(i[2],1,e,s);if(r<.059)return null;const n=(d,m)=>Math.sqrt((d*U)**2+m*(2*U+m))-d*U,o=n(r,88),l=Math.min(970,n(Math.max(.059,a),366)),[c,h]=fe(i[0],1,e,s),[u,f]=fe(i[1]+X*i[2],Math.hypot(1,X),e,s);return{west:Math.min(c*o,c*l),east:Math.max(h*o,h*l),south:Math.min(u*o,u*l)-Z*X,north:Math.max(f*o,f*l)-Z*X}}function Aa(i,t,e,s,a=s?32:16){if(!i)return[0,0,0,0];const r=36;function n(p,v,b,w){const E=Math.min(1,Math.max(0,.5+p/b))+(w?r:-r)/b;return Math.min(v,Math.max(0,a*(w?Math.ceil(E*v/a):Math.floor(E*v/a))))}const{west:o,east:l,south:c,north:h}=i;if(s&&(o>90||l<-90||c>56||h<-104))return[0,0,0,0];const u=s?160:1280,f=s?160:1120,d=s?-24:0,m=n(o,t,u,!1),x=n(c-d,e,f,!1);return[m,x,n(l,t,u,!0)-m,n(h-d,e,f,!0)-x]}function es(i,t){const e=[],s=i/2,a=i/24;for(let r=0;r<24;r++){const n=r*a,o=Math.max(0,s-n-a,n-s);if(o>t*s)continue;const l=Math.sqrt((t*s)**2-o**2),c=Math.max(0,Math.floor((s-l)/8)*8),h=e[e.length-1];h&&h[0]===c?h[3]+=a:e.push([c,n,i-2*c,a])}return e}function Ra(i,t){const e=i[0],s=i[1]+X*i[2],a=Math.hypot(e,s),r=Math.hypot(1,X)*t/Math.hypot(1,t);if(a<=r)return[0,0,0,0];const n=r/a,o=Math.sqrt(1-n*n);return[(n*e+o*s)/a,(n*s-o*e)/a,(n*e-o*s)/a,(n*s+o*e)/a]}function Wt(i,t){return i.seed!==t.seed||i.level!==t.level||i.extinction!==t.extinction||i.radiusDeg!==t.radiusDeg||t.t<i.t||t.t-i.t>.4?!1:i.axis[0]*t.axis[0]+i.axis[1]*t.axis[1]+i.axis[2]*t.axis[2]>=Math.cos(.45*t.radiusDeg*Math.PI/180)}class Sa{constructor(t=!1){this.mobile=t}mobile;dragStart=-1/0;movedAt=-1/0;turnUntil=-1/0;turning(t){return t<this.turnUntil}changedAt=-1/0;betweenFields=!1;viewStart(t,e){return this.betweenFields?e:Math.max(t,this.changedAt/1e3)}deferCollect(t,e){return!!(this.mobile&&e&&this.latest&&this.current&&t-this.current.at<40&&t-this.latest.at<145)}current;latest;frozenKey="";settleSnapshot(t,e,s){return e||(this.frozenKey=""),!e||!s||!t||t===this.frozenKey?!1:(this.frozenKey=t,!0)}request(t,e,s,a=!1){const r=this.latest,n=this.current;if(!n||e||n.seed!==t.seed||n.level!==t.level||n.radiusDeg!==t.radiusDeg||n.extinction!==t.extinction||t.t<n.t||t.t-n.t>.4)this.turnUntil=-1/0;else{const o=Math.max(0,t.t-n.t),l=t.axis.reduce((h,u,f)=>h+u*n.axis[f],0),c=Math.min(.45,Math.max(.12,4*o))*t.radiusDeg;l<Math.cos(c*Math.PI/180)&&(this.turning(t.at)||(this.changedAt=t.at),this.turnUntil=t.at+550)}return this.current=t,this.betweenFields=!1,n&&t.axis.some((o,l)=>Math.abs(o-n.axis[l])>1e-5)&&(t.at-this.movedAt>155&&(this.dragStart=t.at),this.movedAt=t.at),this.mobile&&a&&n&&r&&this.turning(t.at)&&!e&&t.at-this.dragStart>=150&&t.at-r.at<320&&t.at-this.movedAt<72&&t.t-r.t<.4?t.at-r.at>=100&&Wt(r,t)?s?"hold":"queue":(this.betweenFields=!Wt(r,t),"hold"):!r||!Wt(r,t)||e||t.at-r.at>400?"sync":this.mobile&&t.at-r.at<105&&t.t-r.t<.105&&t.axis.reduce((l,c,h)=>l+c*r.axis[h],0)>=Math.cos(.09*t.radiusDeg*Math.PI/180)||this.mobile&&a&&s?"hold":s<2?"queue":"hold"}accept(t){const e=this.current;return!e||t.gen>e.gen||!Wt(t,e)||this.latest&&t.gen<=this.latest.gen&&t!==e?!1:(this.betweenFields=!1,this.latest=t,!0)}}const lt=9640,ut=84,Nt=2*Math.PI;function Fe(i,t){return ut*(.5+.17*Math.sin(2.4*i+1.7*t))}function Qt(i){return i<=0?0:i>=1?1:i-Math.sin(Nt*i)/Nt}function Ma(i,t,e){const s=i-lt,a=ut*t/Nt,r=20-3*e;function n(f){const d=Math.floor(f/ut),m=Fe(d,t);return d+Qt(.5+(f-d*ut-m)/r)}const o=n(s+a)-n(a),l=(f,d)=>Math.sin(f*s+d)-Math.sin(d),c=lt+.134*s+.095*l(.13,t)+.32*l(.051,2*t+1.9)+1.3*o,h=lt+.231*s+.21*l(.121,t+1.3)+3.2*o,u=lt+1.04*s+.87*l(.177,3*t)+3*o;return{sheet:c,front:h,fibre:u}}function _a(i,t){const e=t/Nt+.38+i*.6180339887498949,s=e-Math.floor(e);return .02+.06*s+.92*s**8}function Fa(i){const t=8.5-Math.abs(i),e=1.75,s=17-e;if(t>=e)return .5+i/s;const a=e*Qt(Math.max(0,t)/(2*e))/s;return i<0?a:1-a}function ka(i,t,e,s){const a=Ma(i,t,e),r=ut*t/Nt,n=Math.floor((i-lt+r)/ut),o=n*ut+Fe(n,t)-r,l=i-lt-o;if(Math.abs(l)>=10||Math.abs(o)<10)return a;const c=s.levelAtOnset(lt+o-10);if(c<2)return a;const h=_a(n,t)*(c===3?1:.8),u=Qt(.5+l/6.65),f=u-Qt(.5+l/(20-3*e)),d=Math.abs(r-Fe(0,t))<10,m=(u-Fa(l))*(d?.6:1);return a.sheet+=h*(1.3*f+1.5*m),a.front+=h*(3.2*f+2.78*m),a}const de=[{activity:.08,kR:4.8},{activity:.39,kR:11},{activity:.75,kR:28},{activity:1,kR:46}];class Ca{from=de[0];at=0;previous=-1/0;target=-1;preceding=-1;onset=NaN;onsetLevel=-1;levelAtOnset(t){return this.onset!==t&&(this.onset=t,this.onsetLevel=t<this.at?this.preceding:this.target),this.onsetLevel}sample(t){const e=de[this.target];if(t>=this.at+2.8)return e;const s=Math.max(0,(t-this.at)/2.8),a=s*s*(3-2*s);return{activity:this.from.activity+a*(e.activity-this.from.activity),kR:this.from.kR*Math.pow(e.kR/this.from.kR,a)}}update(t,e){return this.target<0||e<this.previous||t!==this.target&&e===this.previous?(this.onset=NaN,this.preceding=t,this.from=de[t],this.at=e-3):t!==this.target&&(this.preceding=this.target,this.from=this.sample(e),this.at=e),this.target=t,this.previous=e,this.sample(e)}}const Dt=[[166,38.7,1,26,-1],[-23.4,47.2,.77,14,-1],[81,88.7,.72,19,1],[308,71.1,.83,23,1]],ke=.43,Lt=20,Yt=20,vt=20,me=15,dt=8,ne=2*vt+1,Jt=Dt.findIndex(([i])=>i<0)*ne,Y=ne*Dt.length,et=2*Lt+1,Ba=[1280,960],Tt=[800,600],It=114,Ge=[256,192],yt=8,ei=Math.ceil(et/yt),si=i=>[i[0]*yt,i[1]*ei];si(Ge);class ii{constructor(t){this.random=t}random;data=new Float32Array(Y*et*4);knots=new Float64Array(Y*4);mid=new Float64Array(Y*4);n(t,e){const s=Math.floor(t),a=Math.floor(e),r=D(t-s),n=D(e-a),o=l=>this.random[(l&255)*256+(s&255)]*(1-r)+this.random[(l&255)*256+(s+1&255)]*r;return 2*((1-n)*o(a)+n*o(a+1))/255-1}seed(t,e){let s=0;const a=.18+.82*D((e-.12)/.7);for(const[r,n,o,l]of Dt){const c=r<0,h=n+this.n(n,17)*4.7;for(let u=-vt;u<=vt;u++){const f=me*u,d=Math.exp(-.5*(f/80)**2),m=D((Math.abs(f)-82)/134),x=Math.sin(f*.023-.01675*t+n)+.53*Math.cos(f*.038+.020875*t-2*n),p=Math.sin(.027*f+.057*t+h)+.56*Math.sin(.049*f-.088*t-h*1.23),v=f/Math.sqrt(1+f*f/44944),b=m*(9+6*e)*Math.sin(.016*f+.047*t+h)-(r>80?89e-5:79e-5)*v*v+v*(.063*Math.cos(h)+(c?-.064:-.04))+a*o*(1-.75*m)*(15*this.n(f/144-t*.009,n+.012*t)+(9+10*e)*p),w=r+b*(1-(c?.67:.77)*d)-a*d*x*(c?2.7:(12.3+21.1*e)*o);this.knots[s++]=f,this.knots[s++]=w+(c?.12:.52)*l*Math.sin(f*.024+.106*t+h),this.knots[s++]=l*l,this.knots[s++]=0}}}groups=new Float64Array(Math.ceil(Y/dt)*4);step(t,e,s){const a=this.knots,r=Math.hypot(1,ke);for(let n=0;n<t.length;n+=dt*4){let o=1/0,l=-1/0,c=1/0,h=-1/0;for(let f=n;f<Math.min(t.length,n+dt*4);f+=4){const d=5*Math.sqrt(t[f+2]),m=t[f],x=t[f+1];o=Math.min(o,m-r*d),l=Math.max(l,m+r*d),c=Math.min(c,x-d),h=Math.max(h,x+d)}const u=n/dt;this.groups[u]=o,this.groups[u+1]=l,this.groups[u+2]=c,this.groups[u+3]=h}for(let n=0;n<t.length;n+=4){const o=t[n],l=t[n+1];let c=0,h=0;for(let u=0;u<this.groups.length;u+=4)if(!(o<this.groups[u]||o>this.groups[u+1]||l<this.groups[u+2]||l>this.groups[u+3]))for(let f=u*dt;f<Math.min(t.length,(u+4)*dt);f+=4){const d=f>=4*Jt&&f<4*(Jt+ne)?0:ke,m=l-t[f+1],x=o-t[f]-d*m,p=x*x+m*m,v=t[f+2];if(p>=25*v)continue;const b=1-p/(25*v),w=b*b*t[f+3]/(p+v);c+=(d*x-m)*w,h+=x*w}e[n]=a[n]+s*c,e[n+1]=a[n+1]+s*h,e[n+2]=a[n+2]}}update(t,e){this.seed(t,e);for(let s=et-1;s>=0;s--){const a=Yt*s/(2*Lt),r=Yt/Lt*D((Yt-a)/6),n=s%2?this.mid:this.knots;let o=0;for(const[l,c,h,,u]of Dt){const f=t-(l===166?(a-5)*.62:a);for(let d=-vt;d<=vt;d++){const m=me*d,x=l<0?.81+.71*Math.cos(.045*m-.14*f+c)+.54*this.n(m/56+f*.041,c+.031*f)+.2*Math.sin(.063*m+.163*f-c):.81+1.05*Math.cos(.046*m-.165*f+c)+.64*this.n(m/81+f*.032,c+.031*f)+.73*Math.sin(.038*m+.13*f-c),p=l===81?e*.85*D((this.n(m/136-t*.011,72+.029*t)+.81)/1.04):l<0?D((e-.22)/.75):l>300?.32:1;n[o+3]=me*u*p*h*(.37+3.3*e)*D(e/.71)*x*D((vt-Math.abs(d))/12);const v=s*n.length+o;this.data[v]=n[o],this.data[v+1]=n[o+1],this.data[v+2]=n[o+2],this.data[v+3]=r*n[o+3],o+=4}}s>0&&this.step(n,s%2?this.knots:this.mid,s%2?r:r/2)}}}const ai=i=>I+`
uniform sampler2D uKnots;
out vec2 o;
void main() {
  vec2 tc = gl_FragCoord.xy / vec2(${i.join(",")});
  ivec2 cell = ivec2(tc);
  int row = cell.y*${yt}+cell.x;
  if (row >= ${et}) { o = vec2(0.0); return; }
  vec2 p = (fract(tc)-0.5)*vec2(${Tt.join(",")})+vec2(0,${It});
  vec2 v = vec2(0.0);
  for (int i=0; i<${Y}; i++) {
    vec4 k = texelFetch(uKnots,ivec2(i,row),0);
    vec2 r = p-k.xy;
    float tilt = i>=${Jt} && i<${Jt+ne} ? 0.0 : ${ke};
    r.x -= tilt*r.y;
    float d = dot(r,r);
    float w = max(0.0,1.0-d/(25.0*k.z));
    v += vec2(r.x,r.y-tilt*r.x)*(w*w*k.w/(d+k.z));
  }
  o = vec2(-v.y,v.x);
}
`,ri=(i,t)=>I+`
uniform sampler2D uVelocity;
out vec4 o;
vec2 stepAt(vec2 p, int row) {
  vec2 uv = (p-vec2(0,${It}))/vec2(${Tt.join(",")})+0.5;
  vec2 inset = 0.5/vec2(${i.join(",")});
  vec2 cell = vec2(row%${yt}, row/${yt});
  return textureLod(uVelocity,(cell+clamp(uv,inset,1.0-inset))/vec2(${yt},${ei}),0.0).xy;
}
void main() {
  vec2 uv = gl_FragCoord.xy / vec2(${t.join(",")});
  vec2 p = (uv-0.5)*vec2(${Tt.join(",")})+vec2(0,${It});
  vec2 q = p, d = vec2(0.0);
  for(int i=0; i<${2*Lt}; i+=2) {
    vec2 mid = q - 0.5*stepAt(q,i);
    vec2 stepBack = stepAt(mid,i+1);
    q -= stepBack;
    // Relax older displacements with a synthetic 50 s e-folding time.
    d -= stepBack*exp(-(float(i)+1.0)*${Yt/(2*Lt)/50});
  }
  vec2 edge = abs(uv-0.5);
  d *= (1.0-smoothstep(0.38,0.49,max(edge.x,edge.y)));
  // Coarse km and remainder. Both interpolate linearly even across a carry.
  vec2 whole = floor(d);
  o = vec4(whole,d-whole);
}
`,Pa=ai(Ge),Na=ri(Ge,Ba);class Da{solver;left=new Float32Array(Y*et*4);right=new Float32Array(Y*et*4);lower=NaN;power=NaN;constructor(t){this.solver=new ii(t)}get data(){return this.solver.data}update(t,e){const s=Math.floor(4*t);(this.power!==e||s!==this.lower)&&(this.power===e&&s===this.lower+1?[this.left,this.right]=[this.right,this.left]:(this.solver.update(s/4,e),this.left.set(this.data)),this.solver.update((s+1)/4,e),this.right.set(this.data),this.lower=s,this.power=e);const a=this.data,r=t*4-s;for(let n=0;n<a.length;n++)a[n]=this.left[n]+r*(this.right[n]-this.left[n])}}const La=`
uniform float uPhase;
vec4 packets() {
  float a = 0.119*uTime+uPhase;
  float b = 0.164*uTime-1.8*uPhase;
  vec2 pos = vec2(41.0*sin(a+1.56)+12.0*sin(b-1.9),23.0*cos(b)+7.0*sin(1.47*a));
  float storm = smoothstep(0.34,1.0,uActivity);
  float start = mix(0.88,0.02,storm);
  vec2 rhythm = sin(vec2(0.273*uTime+0.27+uPhase,0.356*uTime+0.4-uPhase))+
                0.24*cos(vec2(a,b));
  vec2 life = smoothstep(vec2(start),vec2(start+0.64),rhythm);
  return vec4(pos,life*(0.46*smoothstep(0.13,0.39,uActivity)));
}
vec4 windowAt(float y, vec4 pair) {
  // Adjacent folds pass the active front at different times. Keep this
  // offset independent of height, so a single field line remains straight.
  float drift = sin(0.120*y-0.39*uTime+uPhase);
  return y > 53.0 ? vec4(pair.x+3.15*drift,166.0,0.64*pair.z,1.0)
                  : vec4(pair.y+0.71*drift,-23.4,pair.w,0.54);
}
float fraction(vec2 p, vec4 f, vec4 w) {
  vec2 d = (p-w.xy)/(vec2(22.0,86.0)*w.w);
  float inside = 1.0-smoothstep(0.14,1.0,dot(d,d));
  float taut = clamp(f.w/max(1.e-6,f.x),0.0,1.0);
  return w.z*inside*smoothstep(0.0,0.62,taut)*smoothstep(0.055,0.45,f.x);
}
// A handful of small, unequal concentrations inside ONE travelling envelope.
// Inverse map x -> x + sum(k*d/sqrt(1+d^2)). Strictly monotone, with
// analytic derivative. Apply only to the fraction already set aside.
float gatherAt(inout vec2 p, vec4 w) {
  float a = sin(0.44*uTime+uPhase+0.013*p.y);
  vec3 width = vec3(2.32+0.56*a,1.45-0.31*a,1.34)*w.w;
  vec3 d = ((p.x-w.x)+vec3(-0.8,3.8+0.6*a,-5.9)*w.w)/width;
  vec3 inv = inversesqrt(1.0+d*d);
  vec3 k = vec3(4.7,1.9-a*1.40,2.02+a*1.70)*w.w;
  p.x += dot(k,d*inv);
  return 1.0+dot(k/width,inv*inv*inv);
}
`,ni=I+`
uniform sampler2D uFoot, uLocal;
uniform vec2 uSpan;
uniform vec3 uAxis, uRight, uUp;
uniform float uTime, uActivity, uTan, uN;
out vec4 o;
const float R = ${U}.0;
vec3 direction() {
  vec2 q = (2.0*gl_FragCoord.xy/uN-1.0)*uTan;
  return normalize(uAxis + q.x*uRight + q.y*uUp);
}
float rangeAt(float z, float h) {
  return sqrt((R*z)*(R*z) + h*(2.0*R+h)) - R*z;
}
// Field lines are straight in the observer's local frame. Sample the
// spherical altitude along the ray and slide horizontally to the foot plane.
vec2 foot(vec3 r) {
  return r.xy + vec2(0.0,(r.z-${Z}.0)*${X});
}
float heightKm(vec3 r) {
  float v = dot(r,r)+2.0*R*r.z;
  return v/(R+sqrt(R*R+v));
}
float bell(float d) { return exp2(-0.72135*d*d); }
`,oi=(i,t,e)=>ni+La+`
float broadening(float h) {
  return 0.065+2.84*smoothstep(110.0,145.0,h);
}
vec4 sampleFoot(vec3 r, vec2 p, float footprint, float dt, float spread) {
  float lod = log2(max(1.0,max(footprint*dt*1.32,${e}*(length(r)*0.00028+spread))));
  vec4 f = textureLod(uFoot,p/uSpan+0.5,lod);
  vec2 nearUV = (p-vec2(0.0,-24.0))/160.0;
  float edge = max(abs(nearUV.x),abs(nearUV.y));
  if (edge < 0.49) {
    float localLod = log2(max(1.0,max(footprint*dt*5.0,${4*e}*(length(r)*0.00028+spread))));
    f = mix(textureLod(uLocal,nearUV+0.5,localLod),f,smoothstep(0.38,0.49,edge));
  }
  return f;
}
// Reconstruct the source on the same spherical shell, including the
// original projected quadrature footprint. The new path may be much longer.
vec4 donor(vec2 p, float h) {
  float tilt = ${X};
  float y = p.y+${Z}.0*tilt;
  float b = R-tilt*y;
  float c = h*(2.0*R+h)-p.x*p.x-y*y;
  float z = c/(b+sqrt(b*b+(1.0+tilt*tilt)*c));
  vec3 r = vec3(p.x,y-tilt*z,z);
  vec3 d = normalize(r);
  float start = rangeAt(d.z,88.0);
  float span = min(rangeAt(d.z,224.0),830.0)-start;
  float dz = sqrt(0.0484+3.12*clamp((length(r)-start)/span,0.0,1.0));
  float footprint = length(vec2(d.x,d.y+tilt*d.z))*float(textureSize(uFoot,0).x)/uSpan.x;
  return sampleFoot(r,p,footprint,span*dz/${i}.0,broadening(h));
}
float flash(vec2 p, float along, float tail) {
  float lag = 0.052*tail;
  float local = uTime - lag;
  float a = 1.23*local-0.053*along+0.016*p.y;
  float b = 0.81*local+0.048*along+0.029*p.y;
  float train = 0.61+0.39*sin(0.43*local-0.017*along-0.024*p.y);
  float surge = train*bell((1.0-cos(a+0.82*sin(b)))/0.41)
              + (1.0-0.71*train)*bell((1.0-cos(b-0.57*sin(0.52*a)))/0.28);
  // Along the far wings many pulse fronts overlap in depth. Approach
  // their synthetic mean rather than resolving a stripe for every crest.
  float edgeFade = smoothstep(102.0,234.0,abs(p.x));
  return mix(0.69+3.33*uActivity*surge,0.69+1.01*uActivity,edgeFade*0.827*smoothstep(0.12,0.72,uActivity));
}
void main() {
  o = vec4(0.0);
  vec3 d = direction();
  if (d.z < 0.06) return;
  float start = rangeAt(d.z,88.0);
  float stop = min(rangeAt(d.z,224.0),830.0);
  if (stop <= start) return;
  // Concentrate quadrature points in the thin luminous hem. Match both
  // the ray step and the projected footprint to the foot texture.
  float footprint = length(vec2(d.x,d.y+d.z*${X}))*float(textureSize(uFoot,0).x)/uSpan.x;
  vec4 pair = packets();
  vec2 light = vec2(0.0);
  for (int i=0; i<${i}; ++i) {
    float u = (float(i)+0.5)/${i}.0;
    float dt = (stop-start)*(0.22+1.56*u)/${i}.0;
    vec3 r = d*mix(start,stop,u*(0.22+0.78*u));
    vec2 p = foot(r);
    // A sheet of finite lateral extent. Keep the narrow core at the
    // lower border, spread the diffuse upper part of the column in km.
    // The screen pixel also has a width when looking straight up-field.
    float h = heightKm(r);
    float spread = broadening(h);
    vec4 f = sampleFoot(r,p,footprint,dt,spread);
    if (f.x <= 0.00001) continue;
    float hard = f.y/f.x;
    float z = h - (111.0-15.0*hard);
    float hem = smoothstep(-3.8,1.7,z);
    float tail = max(z,0.0);
    // Reparameterise the thin line core about its peak. Evaluate the
    // pulse at the source height; the inverse width is the Jacobian.
    float tight = clamp(f.w/f.x,0.0,1.0);
    float width = mix(1.43,0.83,tight);
    float sourceZ = (z-2.5)/width+2.5;
    float core = smoothstep(-3.8,1.7,sourceZ)*bell((sourceZ-2.5)/(2.35-0.97*hard))/width;
    float sheet = exp2(-tail*0.083);
    float high = exp2(-tail*0.036)*(1.0-smoothstep(79.0,109.0,tail));
    high *= 1.0-fraction(p,f,windowAt(p.y,pair));
    // Arrival coordinate is transported through the same curl as the
    // precipitation. Opposing broad fronts have independent active windows.
    // Retarded time across the height makes a flash climb the whole sheet.
    float along = 512.0*f.z/f.x;
    float pulse = flash(p,along,tail);
    float prompt = f.x*(0.023*sheet+0.024*high);
    light.x += dt*f.x*0.178*core*flash(p,along,max(0.0,sourceZ));
    float green = f.x*(0.083*bell((z-5.3)/3.8)+0.014*high);
    light += dt * hem * vec2(prompt*pulse,green*mix(1.0,pulse,0.71));
  }
  // Transport only the reserved part of the high tail. The inverse map is
  // triangular in foot x and altitude. Its determinant is slope / scale.
  // Keep the original quadrature at the hem, resolve these tall rays alone.
  if (max(pair.z,pair.w)>0.0) {
    float base = rangeAt(d.z,88.0);
    float dt = (min(rangeAt(d.z,366.0),970.0)-base)/${t}.0;
    for (int i=0; i<${t}; ++i) {
      vec3 r = d*(base+(float(i)+0.5)*dt);
      vec2 p = foot(r);
      vec4 w = windowAt(p.y,pair);
      if (abs(p.x-w.x)>22.0*w.w || abs(p.y-w.y)>86.0*w.w || w.z==0.0) continue;
      float slope = gatherAt(p,w);
      float h = heightKm(r);
      float scale = 1.62+0.25*sin(0.17*(p.x-w.x)+0.17*uTime);
      float sourceH = 105.0+(h-116.0)/scale;
      if (sourceH<91.0 || sourceH>220.0) continue;
      vec4 f = donor(p,sourceH);
      if (f.x <= 0.00001) continue;
      float z = sourceH-(111.0-15.0*f.y/f.x);
      float t = max(0.0,z);
      float amount = f.x*fraction(p,f,w)*slope/scale;
      float pulse = flash(p,512.0*f.z/f.x,t);
      float high = smoothstep(-3.8,1.7,z)*exp2(-t*0.036)*(1.0-smoothstep(79.0,109.0,t));
      light += dt*amount*high*vec2(0.024*pulse,0.014*mix(1.0,pulse,0.71));
    }
  }
  o.xy = light;
}
`,li=(i,t)=>ni+`
void main() {
  o = vec4(0.0);
  vec3 d = direction();
  if (d.z < 0.07) return;
  float start = rangeAt(d.z,138.0), stop = min(rangeAt(d.z,340.0),930.0);
  if (stop <= start) return;
  float dt = (stop-start)/${i}.0;
  float red = 0.0;
  for (int i=0; i<${i}; ++i) {
    vec3 r = d*(start+(float(i)+0.5)*dt);
    float h = heightKm(r);
    float profile = bell((h-219.0)/39.0)*smoothstep(139.0,176.0,h);
    vec2 p = foot(r);
    red += profile * textureLod(uFoot,p/uSpan+0.5,${Number.isInteger(t)?t+".0":t}).w;
  }
  o.z = red*dt*0.011*(0.62+0.42*uActivity);
}
`,Ia=oi(512,320,2.8),Oa=li(64,4),za=I+`
uniform sampler2D uFlow, uRaw, uRandom;
uniform vec2 uSpan, uCentre;
uniform float uTime;
out vec4 o;
float n(vec2 p) {
  vec2 f = fract(p);
  return 2.0*textureLod(uRandom,(floor(p)+f*f*(3.0-2.0*f)+0.5)/256.0,0.0).r-1.0;
}
float crossSheet(vec2 uv,vec2 stepKm) {
  vec4 d = textureLod(uFlow,uv+stepKm/vec2(${Tt.join(",")}),0.0);
  return stepKm.y+d.y+d.w;
}
void main() {
  vec2 st = gl_FragCoord.xy/vec2(textureSize(uRaw,0));
  vec2 p = (st-0.5)*uSpan+uCentre;
  vec2 uv = (p-vec2(0,${It}))/vec2(${Tt.join(",")})+0.5;
  vec4 d = textureLod(uFlow,uv,0.0);
  vec2 q = p+d.xy+d.zw;
  // Inverse stretch across the parent oval, bounded at very tight turns.
  // Use a fixed stencil in km on both maps, independent of texel pitch.
  vec2 e = vec2(1.8,0.0);
  vec2 grad = vec2(crossSheet(uv,e)-crossSheet(uv,-e),
                   crossSheet(uv,e.yx)-crossSheet(uv,-e.yx))/(2.0*e.x);
  float squeeze = clamp(log2(max(0.5,length(grad))),-1.0,1.6);
  vec2 s = mix(p,q,0.55);
  float nearArc = 1.0-smoothstep(38.0,104.0,abs(p.y+24.0));
  s += nearArc*0.87*vec2(s.x,s.y+24.0);
  float lane = n(s/vec2(53.0,61.0)+uTime*vec2(0.041,-0.027));
  float front = sin(dot(s,vec2(0.055,0.033))-0.446*uTime+1.75*lane);
  float live = 0.67*front+0.42*lane+0.47*squeeze+0.52*n(s/26.0+0.053*uTime);
  vec3 raw = texelFetch(uRaw,ivec2(gl_FragCoord.xy),0).xyz;
  // Thin bright rims survive even when their surrounding sheet fans out.
  // A neighbouring fold need not soften with the first one.
  float rim = smoothstep(0.28,2.9,raw.x);
  float ripple = n(mix(p,q,0.36)/vec2(13.7,11.2)+uTime*vec2(0.126,0.074));
  float taut = smoothstep(-0.33,0.62,live+0.21*nearArc+0.37*ripple+0.089);
  taut += (1.0-taut)*rim*(0.32+0.11*ripple);
  // At a fold seen edge-on, spread a fraction of the compressed
  // sheet sideways. Split at the source, so no energy appears at a rim.
  float tangent = smoothstep(0.74,0.99,abs(grad.x)/max(0.4,length(grad)));
  taut *= 1.0-0.59*tangent*smoothstep(60.0,116.0,p.y);
  o = vec4(raw*((0.71-0.33*nearArc)*(1.0-taut)),taut);
}
`,ci=`
// Explicit nearest-even conversion avoids accumulating a negative bias
// on backends that truncate fragment outputs to the half-float attachment.
vec4 nearestHalf(vec4 v) {
  vec4 ulp = exp2(floor(log2(max(abs(v),vec4(0.00006103515625))))-10.0);
  return roundEven(v/ulp)*ulp;
}
`,Ua=I+ci+`
uniform sampler2D uMist;
uniform int uSide;
out vec4 o;
void main() {
  ivec2 start = ivec2(gl_FragCoord.xy)*uSide;
  vec3 sum = vec3(0.0);
  for (int j=0; j<uSide; ++j)
    for (int i=0; i<uSide; ++i)
      sum += texelFetch(uMist,start+ivec2(i,j),0).xyz;
  o = nearestHalf(vec4(sum/float(uSide*uSide),0.0));
}
`,hi=i=>I+ci+`
uniform sampler2D uRaw, uMist, uCoarse;
uniform int uSide;
out vec4 o;
vec3 diffuse(vec2 st) {
  vec2 size = vec2(textureSize(uCoarse,0));
  vec2 x = st*size-0.5, f = fract(x), a = 1.0-f;
  vec2 w0 = a*a*a/6.0, w3 = f*f*f/6.0;
  vec2 lo = w0+(4.0-6.0*f*f+3.0*f*f*f)/6.0;
  vec2 l = (floor(x)+0.5-w0/lo)/size;
  vec2 h = (floor(x)+1.5+w3/(1.0-lo))/size;
  float k = 0.0;
  return mix(mix(textureLod(uCoarse,h,k),textureLod(uCoarse,vec2(l.x,h.y),k),lo.x),
             mix(textureLod(uCoarse,vec2(h.x,l.y),k),textureLod(uCoarse,l,k),lo.x),lo.y).xyz;
}
// Exchange the retained component pairwise across the lip. The same
// donor loses precisely what its neighbour gains, including both moments.
// Four neighbours can take at most 4*0.14 of the retained light.
vec3 transfer(vec3 a, ivec2 ij) {
  if (any(lessThan(ij,ivec2(0))) || any(greaterThanEqual(ij,textureSize(uRaw,0)))) return vec3(0.0);
  vec3 b = texelFetch(uRaw,ij,0).xyz-texelFetch(uMist,ij,0).xyz;
  return (a.x < b.x ? a : b)*(0.14*(a.x-b.x)/max(1e-7,a.x+b.x));
}
void main() {
  vec2 st = gl_FragCoord.xy/vec2(textureSize(uRaw,0));
  ivec2 i = ivec2(gl_FragCoord.xy);
  vec4 raw = texelFetch(uRaw,i,0);
  vec3 a = raw.xyz-texelFetch(uMist,i,0).xyz;
  int w = ${i?"int(round(0.375*float(uSide)))":"uSide == 8 ? 3 : 12"};
  ivec2 x = ivec2(w,0), y = x.yx;
  vec3 net = transfer(a,i+x)+transfer(a,i-x)+transfer(a,i+y)+transfer(a,i-y);
  vec3 f = a+net+diffuse(st);
  o = nearestHalf(vec4(f,f.x*texelFetch(uMist,i,0).a));
}
`,Xa=hi(!1);function ct(i,t,e){if(!i.includes(t))throw new Error("Astra eye shader: missing "+t);return i.replace(t,e)}function Wa(i){const t="uRate[c] * (k == 0 ? m.x : k == 1 ? m.y : m.z) * auExt(c, x)",e="float x = hzX(up), v = 0.0;",s="o = vec4(v * off, 0.0, 0.0, 0.0);";let a=ct(i,"uniform float uRate[5];","uniform float uRate[5], uHueScale;");return a=ct(a,e,e+" vec3 parts = vec3(0.0);"),a=ct(a,"v += "+t+";","float part = "+t+"; v += part; parts[k] += part;"),ct(a,s,s+`
  if (uHueScale > 0.0) o = vec4(parts * (uHueScale * v * off / max(dot(parts,vec3(1.0)),1e-25)), 0.0);`)}function ss(){const i="vec3(clamp(encodeSrgb(lin) + ditherCode(), 0.0, 1.0))",t="vec3 srgb = clamp(vec3(encodeSrgb(lin.r), encodeSrgb(lin.g), encodeSrgb(lin.b))";let s=ct($i,"void main() {",`
uniform sampler2D uAuroraChroma;
vec3 eyeHue(vec3 grey, vec2 pos, float intensity) {
  vec3 flux = max(vec3(0.0),textureLod(uAuroraChroma,pos/vec2(textureSize(uAuroraChroma,0)),0.0).xyz);
  float aurora = dot(flux,vec3(1.0));
  // The colour follows each extincted component. Violet N2/N2+ at the
  // base and OI red are deliberately more conspicuous than dark vision.
  vec3 weights = flux * vec3(0.20,1.0,4.3);
  vec3 rgb = mat3(vec3(1.44,0.36,2.2),vec3(0.043,1.36,0.37),vec3(3.3,0.28,1.32))*weights;
  rgb /= max(dot(rgb,vec3(0.2126,0.7152,0.0722)),1e-10);
  float total = max(0.0,intensity/u_eyeTubeMechanism.x-u_eyeTubeMechanism.y)*1e-6;
  float share = min(1.0,aurora/max(total,1e-8));
  float strength = 0.93*share*smoothstep(0.0,0.011,grey.g);
  vec3 c = grey*rgb;
  strength = limitT(strength,c.r,grey.r);
  strength = limitT(strength,c.g,grey.g);
  strength = limitT(strength,c.b,grey.b);
  return mix(grey,c,strength);
}
vec3 encodeHue(vec3 c) { return vec3(encodeSrgb(c.r),encodeSrgb(c.g),encodeSrgb(c.b)); }
`+"void main() {");return s=ct(s,i,"clamp(encodeHue(eyeHue(vec3(lin),tex,intensity)) + ditherCode(), 0.0, 1.0)"),ct(s,t,"vec3 srgb = clamp(encodeHue(eyeHue(lin,tex,intensity))")}class Ga{constructor(t){this.res=t}res;map=null;program=null;scale=0;alpha=1;previous="";time=-1/0;prepare(){return this.program=this.res.programDeferred("astraEye",k,ss(),!0)}begin(t){const{gl:e,gridSize:s,gridSizeY:a,res:r}=t;if(this.scale=0,!t.opts.noiseless){this.previous="";return}this.scale=1e-6/qi(t.geometry.pitchMm,t.haloShare,t.shift),(this.map?.w!==s||this.map.h!==a)&&(this.map&&r.deleteTarget(this.map),this.map=null,e.activeTexture(e.TEXTURE15),this.map=r.transaction(()=>r.target(s,a,e.RGBA16F,e.RGBA)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),r.bindTarget(t.targets.starDyn),this.previous="");const n=[s,a,t.geometry.focalMm,t.geometry.pitchMm,...t.originMm,...t.view.point,...t.view.skyFrame?.axis??[],...t.depositScissor].join(","),o=t.opts.snapshot||n!==this.previous||t.timeS<=this.time;this.alpha=Hi(t.dtSeconds,t.opts.integrationSeconds??0,o),this.previous=n,this.time=t.timeS}project(t,e){if(!this.scale||!this.map)return;const s=this.res.gl,a=s.getParameter(s.DRAW_FRAMEBUFFER_BINDING);s.bindFramebuffer(s.DRAW_FRAMEBUFFER,this.map.fbo),s.uniform1f(t.loc.get("uHueScale"),this.scale);const r=s.getParameter(s.BLEND_COLOR);s.blendColor(0,0,0,this.alpha),s.blendFunc(s.CONSTANT_ALPHA,s.ONE_MINUS_CONSTANT_ALPHA);try{e()}finally{s.blendFunc(s.ONE,s.ONE),s.blendColor(r[0],r[1],r[2],r[3]),s.uniform1f(t.loc.get("uHueScale"),0),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,a)}}display(){if(!this.scale||!this.map)return null;const t=this.program??=this.res.program("astraEye",k,ss());return this.res.gl.useProgram(t.prog),this.res.bindTex(15,this.map.tex,t,"uAuroraChroma"),t}dispose(){this.map&&this.res.deleteTarget(this.map);const t=this.res.gl;this.program&&t.getParameter(t.CURRENT_PROGRAM)===this.program.prog&&t.useProgram(null),this.res.deleteProgram(this.program?.prog)}}const Gt=Dt.map(i=>i.slice(0,3).map(t=>t.toFixed(2)).join(",")),qa=`  // Integrate along the transverse gradient. Three taps reproduce the
  // centre and variance of a unit square projected onto this normal.
  vec2 normal = vec2(dx.y,dy.y);
  normal *= inversesqrt(max(0.0001,dot(normal,normal)));
  vec2 stepN = 0.35355339*(dx*normal.x+dy*normal.y);
  for (int i=0; i<3; i++) {
    float k = float(i)-1.0;
    f += (i==1 ? 1.0-aa*2.0/3.0 : aa/3.0)*fraction*precipitation(centre+k*stepN,p,split);
  }
`,Ha=`  vec2 a = 0.2*dx+0.4*dy, b = 0.4*dx-0.2*dy;
  int count = 5;
  for (int i=0; i<count; i++) {
    vec2 delta = i==0 ? vec2(0) : i==1 ? a : i==2 ? -a : i==3 ? b : -b;
    f += (i==0 ? 1.0-0.8*aa : 0.2*aa)*fraction*precipitation(centre+delta,p,split);
  }
`,$a=`  vec2 q = p+vec2(0,${Z*X});
  if (min(dot(q,uWedge.xy),dot(q,uWedge.zw)) < -44.0 && max(edge.x,edge.y)<0.46) {
    o = vec4(0.0);
    return;
  }
`,ui=i=>I+`
uniform sampler2D uRandom, uFlow;
uniform float uTime, uActivity;
uniform vec2 uLightTime; // travelling front, fine field-aligned flicker
uniform vec2 uSpan, uSize, uCentre;
${i!=="desktop"?`uniform vec4 uWedge;
`:""}out vec4 o;

float n(float x, float y) {
  vec2 p = vec2(x,y), f = fract(p);
  return 2.0*textureLod(uRandom,(floor(p)+f*f*(3.0-2.0*f)+0.5)/256.0,0.0).r-1.0;
}
float bell(float d) { return exp2(-0.72135*d*d); }

// Short scallops at the lip, in transported material coordinates.
vec2 roll(vec2 p, float u, float a, float b, float key, float power) {
  float x = (p.x+u)/a;
  float i = floor(0.5*x+0.5);
  float k = key + 5.7;
  float spin = n(i,k);
  float phase = 3.9*spin + n(i,k+9.0)*2.7;
  float along = x-2.0*i, h = 1.0-along*along;
  float skew = 0.42*sin(phase);
  float width = b*(1.0+0.23*n(i,k+3.0));
  float crossY = p.y/width-skew*along-0.26*cos(phase+0.076*uTime);
  float turn = power*(1.85 + 1.23*sin(phase+0.19*uTime) + 0.57*sin(0.37*uTime-2.1*phase));
  float angle = turn * (spin < 0.0 ? -1.0 : 1.0) * h*h*exp(-2.65*(along*along + crossY*crossY));
  float c = cos(angle), s = sin(angle);
  vec2 dv = mat2(c,s,-s,c)*vec2(along,crossY) - vec2(along,crossY);
  return p + vec2(a*dv.x,width*(dv.y+skew*dv.x));
}

vec4 arc(vec2 p, vec2 footXY, float axis, float key, float size, float amplitude) {
${i==="phone"?`  if (abs(p.y-axis)>184.0) return vec4(0.0);
`:""}  float t = uTime, power = uActivity;
  float engaged = smoothstep(0.12,0.82,power);
  float fold = 0.18+0.82*engaged;
  bool polar = axis < 0.0;
  vec2 r = vec2(p.x,p.y-axis);
  float focus = bell(p.x/80.0);
  // The long undulation of the parent oval, with its lip in the flow.
  float swell = sin(p.x*0.023 - 0.01675*t + key) + 0.53*cos(p.x*0.038 + 0.020875*t-key*2.0);
  r.y += fold*focus*swell*(polar ? 2.7 : (12.3+21.1*power)*size);
  r.x += fold*((2.6+3.6*power)*sin(r.y/25.0+0.17*t+key) + 1.3*sin(r.y/9.6-0.21*t-key));
  float x = r.x;
  float side = smoothstep(82.0,216.0,abs(x));
  // Remote banks carry a broad travelling swell and little scalloping.
  float relief = axis > 210.0 ? 0.37 : polar ? 0.78 : 0.88;
  float wrinkle = fold*relief*(1.0-0.78*side);
  r.y += wrinkle*(3.8*n(p.x/23.0+0.091*t,p.y/23.0-0.065*t)
       + 1.6*n(p.x/8.4-0.20*t,p.y/9.8-0.080*t));
  float phase = key + n(key,17.0)*4.7;
  float bend = sin(0.027*x+0.057*t+phase) + 0.56*sin(0.049*x-0.088*t-phase*1.23);
  // The poleward arcs flatten on the flanks. Extending their central
  // parabolas unbounded would cut straight across the southern bank.
  float arm = x*inversesqrt(1.0+x*x/(212.0*212.0));
  float path = axis - (axis>80.0 ? 0.00089 : 0.00079)*arm*arm + arm*(0.063*cos(phase)+(polar ? -0.064 : -0.04)) + fold*size*(1.0-0.75*side)*(
    15.0*n(x/144.0-t*0.009, key+0.012*t) + (9.0+10.0*power)*bend);
  // Successive folds approach the flanks at unequal angles.
  path += (1.0-0.67*engaged*smoothstep(150.0,380.0,abs(x)))*side*(9.0+6.0*power)*sin(0.016*x+0.047*t+phase);
  float y = r.y-(path-axis)*(1.0-(polar ? 0.67 : 0.77)*focus);
  if(abs(y)>${i==="phone"?"78.0":"124.0*size"}) return vec4(0.0);
  vec2 q = vec2(x,y);
  q.x += fold*size*9.0*sin(0.027*x+0.012*y-0.067*t+phase);
  float shear = 1.0-0.84*side;
  q.y += wrinkle*((3.3+3.0*power)*sin(0.102*q.x+0.015*q.y+0.162*t+phase)
       + 4.1*n(0.044*q.x-0.071*t,key+0.021*q.y+0.031*t));
  q = roll(q,-t*1.31+31.0*phase,29.0*size,18.0*size,key+18.4,fold*relief*shear*(0.2+0.52*power)*(1.0-0.37*focus));
  float s = q.x+0.1*q.y;
  float slow = n(s/52.0-0.038*t,key+0.021*t);
  float wave = n(s/21.0+0.121*t,key+11.6+0.052*t);
  float detail = n(s/9.0-0.25*t,key+1.3+0.085*t);
  float small = n(s/4.2+0.37*t,key-1.7+0.14*t);
  float d = q.y - wrinkle*size*(5.0*slow + 2.2*wave + 1.1*detail + 0.44*small);
  float packet = n(s/17.0-0.17*t,key+0.094*t+2.8);
  float lace = fold*smoothstep(0.0,0.85,packet+0.45*wave);
  float branch = n(s/29.0+0.080*t,key+8.9-0.014*t);
  // An illuminated bank splits only within a finite active patch.
  float cleft = 0.9 + (7.2+3.8*wave)*lace;
  float froth = bell((d-cleft-2.2*branch)/(0.78+0.32*wave))*lace;
  float width = (axis>210.0 ? 0.44 : 0.0) + 1.05*(1.0-engaged) + (0.84 + 0.37*slow + 0.30*wave)*(1.06+0.19*detail);
  float life = smoothstep(-0.88,0.19,0.8*n(s/90.0+0.024*t,key+14.2)+0.55*slow+0.55*wave);
  // Keep a quiet connected sheet underneath the active patches.
  float floorFlux = mix(0.49,axis>210.0 ? 0.55 : 0.093,engaged);
  float light = amplitude*(floorFlux+(1.0-floorFlux)*life*
    exp2((0.45+0.55*engaged*relief)*(0.97*wave+0.52*detail+0.68*slow+0.26*small)));
  float sheet = bell(d/width);
  float haze = bell((d-2.3*slow)/(5.7+2.9*wave));
  float hard = clamp(0.51+0.21*slow+wrinkle*(0.16*wave+0.044*detail),0.0,1.0);
  float flux = light*(1.53*sheet + 0.119*haze + 0.015*bell(d/16.0) + 0.96*froth);
  float group = smoothstep(-0.33,0.75,packet+0.39*detail+0.24*wave);
  float fibres = n((0.38*s+0.62*p.x)/2.25+uLightTime.y*0.52,key+31.2+0.36*uLightTime.y);
  float streak = exp2(0.92*fibres+0.82*small+0.74*detail);
  float beam = relief*(0.09+0.63*group)*light*(0.42*haze+0.91*sheet+0.63*froth)*streak;
  // Premultiply the hardness and the wave travel coordinate. When banks
  // merge the incident flux controls both quantities, including in the mips.
  float driftX = 0.24*s + 0.76*p.x + 2.6*n(p.x/23.7+0.043*t,p.y/34.0+0.021*t);
  float spark = n(driftX/1.28-1.03*uLightTime.y,p.y/8.4+0.72*uLightTime.y);
  float thread = n(driftX/2.7-0.64*uLightTime.y,p.y/13.4+0.36*uLightTime.y);
  float brush = bell(d/(8.4+3.8*slow));
  float feather = brush*exp2(1.32*thread+1.21*spark+0.59*detail);
  flux += 0.39*beam + light*power*(0.077+0.18*group)*feather;
  hard = clamp(hard+wrinkle*(0.033*small+0.092*branch),0.0,1.0);
  // Fine striation grows in short packets along an active front. Vary
  // the characteristic energy across a packet, also in the diffuse tail.
  float tufts = smoothstep(-0.48,0.78,detail-0.47*wave+0.67*packet);
  float wisps = n((driftX+1.1*thread)/0.83+0.83*uLightTime.y,p.y/11.3+0.54*uLightTime.y);
  flux *= exp2(relief*power*tufts*(0.95*wisps+0.79*thread+0.46*spark));
  hard = clamp(hard+wrinkle*tufts*(0.014*wisps+0.027*thread),0.0,1.0);
  // The sheet advects the envelope; a broader, earth-fixed field of
  // activity breaks up the brightness of folds viewed along their length.
  float front = n(footXY.x/12.6-0.112*uLightTime.x,footXY.y/20.3+0.063*uLightTime.x);
  float fan = n(footXY.x/5.4-0.21*uLightTime.x,footXY.y/27.0-0.101*uLightTime.x);
  // Resolve narrow packets on the foot plane, elongated across depth.
  // Height changes never enter their phase. A ray follows the same
  // column even as the broad envelope peels away from it.
  float line = footXY.x+0.036*footXY.y;
  float drift = 2.8*n(line/17.0+0.08*uLightTime.x,key+0.093*uLightTime.x)+0.67*uLightTime.x;
  float knots = n((line+drift)/1.13,key+footXY.y/7.3+uLightTime.y*0.29);
  float glint = n((footXY.x+drift)/0.64,key+footXY.y/12.1-uLightTime.y*0.32);
  float fine = smoothstep(-0.24,0.84,fan+0.49*front-0.32*detail);
  float filaments = fine*(1.03*knots+0.82*glint-0.1*fine);
  // Near the magnetic meridian the longest strands of the overhead
  // sheet can project onto one another. Lose just the fine modulation.
  float aligned = bell(footXY.x/6.5)*bell((footXY.y+39.0)/26.0);
  flux *= exp2(power*(1.06*front+0.72*fan+(1.0-0.97*aligned)*filaments));
  // Looking along an arm, the near-side knots would repeat down the
  // same ray. Let them merge into a broader, continuous deposit.
  float range = abs(footXY.x);
  float distal = smoothstep(145.0,390.0,range);
  float flank = engaged*smoothstep(114.0,268.0,range);
  float sigma = 2.05 + 2.55*distal;
  float offset = mix(d,y,0.68*distal);
  float soft = amplitude*(0.99+0.31*slow+0.17*wave+0.14*front)
             *(0.114*bell(offset/11.0)+(3.83/sigma)*bell(offset/sigma));
  float coverage = flank*0.825;
  float fade = 1.0-0.84*engaged*smoothstep(268.0,531.0,range);
  flux = mix(flux,soft,coverage)*fade;
  hard = mix(hard,0.52+0.063*slow+0.03*wave,coverage);
  float along = s+key*0.76+5.7*slow;
  float redPatch = n(x/76.0-0.016*t,key+3.3+0.009*t);
  float red = amplitude*bell((y-8.0*redPatch)/(16.0+5.0*slow))
            * (0.025+0.26*smoothstep(-0.67,0.62,redPatch-0.42*slow));
  return vec4(flux,flux*hard,flux*(along/512.0),red);
}

// Broad quiet ribbons on the equatorward side. Their long waves are
// independent. The transverse normal accounts for the flanks bending
// towards east and west. Distances and relative flux are synthetic.
vec4 quietBank(vec2 p, float axis, float key, float curvature, float amount, vec2 origin) {
  float x = p.x, t = uTime;
  float k = 1.0/(1.0+x*x/(250.0*250.0));
  float tilt = 0.085*cos(key);
  float slope = 2.0*curvature*x*k*k+tilt;
  float y = axis + curvature*x*x*k + x*tilt;
  if (abs(p.y-y)>110.0) return vec4(0.0);
  float a = n(x/108.0-0.010*t,key+0.019*t);
  float b = n(x/43.0+0.032*t,key+10.7-0.015*t);
  float c = n(x/13.5-0.073*t,key+6.5+0.038*t);
  // The main and horizon banks run at different depths. Let each crest
  // move along its own arc coordinate, slowly bunching the existing light.
  float activeSouth = smoothstep(0.13,0.85,uActivity)*(1.0-smoothstep(-80.0,-12.0,origin.y));
  float depth = axis==0.0 ? 1.0 : axis < -175.0 ? 0.81 : 0.42;
  float motion = activeSouth*depth*(1.0-smoothstep(68.0,189.0,abs(origin.x)));
  float phase = origin.x*(axis==0.0 ? 0.030 : 0.045)+key + t*(axis==0.0 ? 0.075 : -0.113);
  float swell = sin(phase+0.76*a+0.37*b);
  float lobe = n(x/29.0+0.057*t,key+0.017*t);
  float crest = n(x/64.0-0.033*t,key+10.0+0.02*t);
  float bow = motion*(13.0*swell+7.5*lobe+8.0*crest);
  float d = (p.y-y-(11.0+14.0*uActivity)*a-7.5*b-1.35*c-bow)/sqrt(1.0+slope*slope);
  float width = (axis==0.0 ? 4.6 : 2.8)+0.85*b+0.45*c;
  float glow = bell(d/width)+0.148*bell(d/9.7);
  float threads = n(x/3.8+0.31*uLightTime.y,key+13.3+0.12*uLightTime.y);
  float energy = amount*exp2(0.84*a+0.91*b+0.41*c+0.39*uActivity*threads);
  energy *= exp2(motion*0.94*(0.82*crest-0.53*lobe+0.43*swell-0.21));
  float f = energy*glow;
  return vec4(f,f*(0.49+0.12*b+0.048*c),f*((x+key*2.5)/512.0),energy*0.17*bell(d/21.0));
}

vec4 precipitation(vec2 p, vec2 footXY, float split) {
  // The main and overhead sheets roll. Distant banks follow their own
  // long waves outside that vortex sheet. Their parent arcs, activity
  // envelopes and pulse origins are independent. Partition the existing
  // precipitation between the front and the cooler return folds.
  float storm = smoothstep(0.39,0.82,uActivity);
  vec4 f = arc(p,footXY,${Gt[0]},1.0-split);
  float overhead = 0.098+0.866*smoothstep(0.22,0.97,uActivity);
  float rim = 0.21+0.10*n(p.x/67.0-0.042*uTime,93.0+0.034*uTime);
  f += arc(p,footXY,${Gt[1]},overhead*(1.0-rim));
  f += arc(p,footXY,-1.4,23.5,0.65,overhead*rim);
  float front = n(p.x/136.0-uTime*0.011,72.0+0.029*uTime);
  f += arc(p,footXY,${Gt[2]},0.74*uActivity*mix(smoothstep(-0.81,0.23,front),0.70,0.35*storm));
  return f;
}

// The quiet banks have no displacement to filter. Evaluate once per
// physical texel, with the same partition as the rolled bank.
vec4 distant(vec2 origin, float split) {
  float outer = n(origin.x/106.0+uTime*0.027,49.2-uTime*0.014);
  vec4 f = arc(origin,origin,${Gt[3]},0.045+0.21*smoothstep(-0.09,0.72,outer));
  if (split > 0.0) {
    f += arc(origin,origin,231.0,65.8,0.92,split*0.47);
    f += arc(origin,origin,115.0,94.3,0.78,split*0.53);
  }
  f += quietBank(origin,-227.0,11.8,0.00089,0.10+0.17*uActivity,origin);
  f += quietBank(origin,-119.0,52.6,0.00032,0.043+0.087*uActivity,origin);
  // A single, asymmetric continuation around the distant horizon.
  // A linear phase on the foot plane, not azimuth, avoids a wrap seam.
  float reach = length((origin-vec2(19.0,3.0))*vec2(1.24,1.0));
  float bearing = 0.79*origin.x + 0.61*origin.y;
  float radius = 388.0 + 34.0*n((origin.x-origin.y)/146.0+uTime*0.013,51.0);
  // Fade the horizon arc before it intersects both receding arms.
  float overlap = smoothstep(90.0,231.0,abs(origin.x))*smoothstep(0.12,0.72,uActivity);
  f += quietBank(vec2(bearing,reach-radius),0.0,36.2,0.0,
                 (0.053+0.088*uActivity)*(1.0-overlap)*(1.0-0.67*uActivity*bell(origin.y/103.0))*(1.0-0.81*smoothstep(85.0,287.0,origin.y)),origin);
  return f;
}

// A cubic B-spline keeps the slope of the transported coordinate
// continuous as a tight fold crosses a displacement texel (four filtered taps).
vec2 displacement(vec2 p) {
  vec2 uv = (p-vec2(0,${It}))/vec2(${Tt.join(",")})+0.5;
  vec2 n = vec2(textureSize(uFlow,0));
  vec2 x = uv*n-0.5;
  vec2 f = fract(x), a = 1.0-f;
  vec2 w0 = a*a*a / 6.0, w3 = f*f*f / 6.0;
  vec2 lo = w0 + (4.0-6.0*f*f+3.0*f*f*f)/6.0;
  vec2 l = (floor(x)+0.5-w0/lo)/n;
  vec2 h = (floor(x)+1.5+w3/(1.0-lo))/n;
  vec4 m = mix(mix(textureLod(uFlow,h,0.0),textureLod(uFlow,vec2(l.x,h.y),0.0),lo.x),
               mix(textureLod(uFlow,vec2(h.x,l.y),0.0),textureLod(uFlow,l,0.0),lo.x),lo.y);
  return m.xy + m.zw;
}

// Cross-stream variations at the end of the trajectory, below the main
// vortex core scale. Two short shears keep the lip from turning
// about a single rigid axis. Defined in km, before any view projection.
vec2 material(vec2 p) {
  float t = uTime;
  float strength = smoothstep(0.23,0.93,uActivity)*(1.0-smoothstep(95.0,260.0,abs(p.x)));
  p.x += 0.4*strength*(7.9*n(p.y/17.8-0.096*t,5.0+0.034*t) + 3.1*sin(p.y*0.143-0.26*t) + 1.7*n(p.y/8.7+0.096*t,24.8+0.046*t));
  float offsetY = (p.y-166.0)/48.0;
  // Stagger the two shoulders in depth, before tracing the flow.
  // A smooth shear carries all heights of a field line together.
  float offset = offsetY+0.31*sin(0.147*t);
  p.x += strength*bell(offsetY)*(19.0*offsetY - 7.5*bell(offset/0.56) + 4.0*sin(0.173*t));
  float north = smoothstep(9.0,97.0,p.y);
  p.y += 0.48*strength*((3.6+4.4*north)*n(p.x/18.7+0.103*t,85.1+0.028*t) + 2.1*cos(0.118*p.x+0.17*t)
                 + (3.9+5.2*north)*n(p.x/31.6-0.059*t,p.y/47.0+0.047*t));
  // A long, travelling displacement of the oval. It tips the front
  // and opens the fold without winding it around a second vortex.
  float wave = 14.0*sin(-0.022*p.x-0.127*t)+15.0*sin(-0.025*p.x-0.135*t);
  float pole = 6.2*sin(0.045*p.x+0.173*t);
  p.y += strength*mix(pole,wave,north);
  return p + displacement(p);
}

void main() {
  vec2 p = (gl_FragCoord.xy/uSize-0.5)*uSpan+uCentre;
  vec2 edge = abs(p/vec2(1280.0,1120.0));
  // Under a large strain one texel may span several km of the original
  // ribbon. Integrate that same material once on a rotated subpixel grid.
  // The weight ramps continuously from zero to avoid switching at a fold.
${i==="desktop"?"":$a}  vec2 centre = material(p);
  vec2 e = uSpan/uSize*0.5;
  vec2 dx = material(p+vec2(e.x,0.0))-material(p-vec2(e.x,0.0));
  vec2 dy = material(p+vec2(0.0,e.y))-material(p-vec2(0.0,e.y));
  float aa = smoothstep(${i==="detail"?"1.0,1.45":i==="phone"?"1.42,2.16":"0.53,1.18"},sqrt(max(dot(dx,dx),dot(dy,dy))));
  float mask = 1.0-smoothstep(0.38,0.499,max(edge.x,edge.y));
  float storm = smoothstep(0.39,0.82,uActivity);
  float wake = storm*smoothstep(-0.76,0.22,n(p.x/88.0+0.029*uTime,8.3+0.017*uTime));
  float split = storm*(0.06+0.14*wake);
  vec4 farLight = distant(p,split);
  // Treat strong stretching as dilution of a narrow precipitation patch.
  // Leave a broad return unaffected where the flow turns edge-on.
  vec2 across = vec2(dx.y,dy.y)/(2.0*e);
  float stretch = length(across);
  float tension = smoothstep(0.79,2.6,stretch);
  float oblique = abs(across.x)/max(0.01,stretch);
  float fraction = 1.0-0.74*tension*smoothstep(0.64,1.0,oblique)*smoothstep(44.0,108.0,p.y);
  // At a tight return a broad area of the oval maps onto very little
  // source material. Thin that interior, leaving the two lips intact.
  float folded = smoothstep(134.0,174.0,p.y)*(1.0-smoothstep(214.0,258.0,p.y))
               * smoothstep(0.43,0.74,uActivity)*(1.0-smoothstep(34.0,86.0,abs(p.x)));
  float hollow = 1.0-smoothstep(0.34,0.98,stretch);
  // If the local normal is nearly across the radial, the eye looks
  // through a long stretch of the same bend. Taper the side-on return.
  vec2 radial = p+vec2(0.0,23.4);
  radial /= max(1.0,length(radial));
  float grazing = 1.0-smoothstep(0.08,0.53,abs(dot(radial,across))/max(0.25,stretch));
  float returning = 1.0-smoothstep(0.0,0.98,across.y);
  // A shallow gradient also occurs along a straightening curtain. Only
  // deepen the hollow where the transverse material order has reversed.
  float interior = smoothstep(0.05,0.50,-across.y);
  fraction *= 1.0-folded*max((0.36+0.24*interior)*hollow,0.46*returning*grazing);
  if (aa <= 0.0) {
    o = (farLight+fraction*precipitation(centre,p,split))*mask;
    return;
  }
  vec4 f = farLight;
${i==="desktop"?Ha:qa}  o = f*mask;
}
`,Va=ui("desktop");function is(i,t,e=1536){const s=Math.hypot(...i),[a,r,n]=i.map(c=>c/s),o=n<-.9?-1:1,l=1/(1+o*n);return{f:[a,r,n],r:[1-a*a*l,-a*r*l,-o*a],up:[o*a*r*l,o*(r*r*l-1),r],tanH:Math.tan(t*Math.PI/360)/(1-We-.035),size:e}}const qt=[1280,1120],Ht=.93;class fi{constructor(t,e,s="desktop",a,r=new Ca){this.r=t,this.tier=s,this.power=r;const n=t.gl;this.eye=new Ga(t),this.phase=2*Math.PI*ce(e)/4294967296,n.activeTexture(n.TEXTURE0);const o=Uint8Array.from({length:256*256},(E,y)=>ce(y^ce(e))>>>24);this.noise=t.texture(256,256,n.R8,n.RED,n.UNSIGNED_BYTE,o),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.REPEAT),this.linear(),this.sheet=s!=="desktop"?new Da(o):new ii(o);const{tile:l,flow:c,side:h,main:u,tail:f,red:d}=le[s],m=s!=="desktop";this.meter=new Sa(m);const x=[l,l*3/4],p=[c,c*3/4];this.footSource=m?ui(s):Va,this.curtainSource=m?oi(u,f,h*.35):Ia,this.redSource=m?li(d,Math.log2(2*h)):Oa,this.knots=t.texture(Y,et,n.RGBA32F,n.RGBA,n.FLOAT,null);const v=E=>{a?a.push(()=>t.transaction(E)):E()};v(()=>{this.velocity=t.target(...si(x),n.RG16F,n.RG),this.linear(),this.flow=t.target(p[0],p[1],n.RGBA16F,n.RGBA),this.linear()}),v(()=>{this.foot=this.densityTarget(448*h,392*h)}),v(()=>{this.local=this.densityTarget(224*h,224*h)}),v(()=>{this.mist=t.target(this.foot.w,this.foot.h,n.RGBA16F,n.RGBA)});for(const E of[0,1])v(()=>{const y=E?this.local:this.foot,{w:g,h:A}=y,T=E?4*h:h,R=E?t.target(g,A,n.RGBA16F,n.RGBA):this.densityTarget(g,A),M=t.target(g/T,A/T,n.RGBA16F,n.RGBA);this.linear(),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.MIRRORED_REPEAT),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.MIRRORED_REPEAT),this.layers.push({raw:R,coarse:M,density:y,side:T})});const b=()=>[()=>this.kernel=w("astraVelocity",m?ai(x):Pa),()=>this.transport=w("astraFlow",m?ri(x,p):Na),()=>this.diffuse=w("astraDiffuse",za),()=>this.reservoir=w("astraReservoir",Ua),()=>this.relief=w("astraRelief",m?hi(!0):Xa)],w=(E,y)=>{if(!a)return t.program(E,k,y);const g=t.programDeferred(E,k,y,!0);return this.pending.push(g),g};if(a)a.push(...b(),()=>this.pending.push(this.eye.prepare()));else try{for(const E of b())E()}catch(E){throw this.dispose(),E}}r;tier;power;size=0;coreBands=[];redBands=[];curtainSource;redSource;footSource;eye;meter;phase;transport;flow;knots;sheet;velocity;kernel;noise;diffuse;reservoir;relief;layers=[];mist;foot;local;pending=[];patch(t){return Vi(this.tier,t)}densityTarget(t,e,s=le[this.tier].mip){const a=this.r,r=a.gl,n=a.target(t,e,r.RGBA16F,r.RGBA);this.linear(),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAX_LEVEL,s);for(let o=1;o<=s;o++)a.recordTexture(n.tex,t>>o,e>>o,r.RGBA16F,o);return n}linear(){const t=this.r.gl;t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR)}draw(t,e,s,a,r,n,o=!1){const l=this.r,c=l.gl;this.size!==t.n&&(this.size=t.n,this.coreBands=es(t.n,Ht),this.redBands=es(t.n/2,Ht));const h=o?{activity:1,kR:46}:this.power.update(e,s);c.disable(c.SCISSOR_TEST),c.disable(c.BLEND),c.disable(c.CULL_FACE),c.disable(c.DEPTH_TEST);const u=o?{sheet:s,front:s,fibre:s}:ka(s,this.phase,h.activity,this.power);this.sheet.update(u.sheet,h.activity),c.useProgram(this.kernel.prog),l.bindTarget(this.velocity),l.bindTex(0,this.knots,this.kernel,"uKnots"),c.texSubImage2D(c.TEXTURE_2D,0,0,0,Y,et,c.RGBA,c.FLOAT,this.sheet.data),c.drawArrays(c.TRIANGLES,0,3),c.useProgram(this.transport.prog),l.bindTarget(this.flow),l.bindTex(0,this.velocity.tex,this.transport,"uVelocity"),c.drawArrays(c.TRIANGLES,0,3);const f=Ta(t.cam.f,t.cam.tanH*Ht),d=this.tier==="desktop"?null:Ra(t.cam.f,t.cam.tanH*Ht),m=v=>{c.scissor(...v),c.drawArrays(c.TRIANGLES,0,3)};c.enable(c.SCISSOR_TEST);const x=(v,b,w)=>{c.useProgram(v.prog),l.bindTarget(b),c.uniform1f(v.loc.get("uTime"),w?u.sheet:u.front),w&&c.uniform2f(v.loc.get("uLightTime"),u.front,u.fibre),c.uniform1f(v.loc.get("uActivity"),h.activity);const E=b===this.layers[1].raw;if(c.uniform2f(v.loc.get("uSpan"),E?160:qt[0],E?160:qt[1]),w?(c.uniform2f(v.loc.get("uCentre"),0,E?-24:0),l.bindTex(1,this.flow.tex,v,"uFlow"),l.bindTex(0,this.noise,v,"uRandom"),c.uniform2f(v.loc.get("uSize"),b.w,b.h),d&&c.uniform4fv(v.loc.get("uWedge"),d)):(v===r&&(c.uniform1f(v.loc.get("uPhase"),this.phase),l.bindTex(1,this.local.tex,v,"uLocal")),l.bindTex(0,v===n?this.layers[0].raw.tex:this.foot.tex,v,"uFoot"),c.uniform1f(v.loc.get("uN"),b.h),c.uniform1f(v.loc.get("uTan"),t.cam.tanH),c.uniform3fv(v.loc.get("uAxis"),t.cam.f),c.uniform3fv(v.loc.get("uRight"),t.cam.r),c.uniform3fv(v.loc.get("uUp"),t.cam.up)),w)m(w);else{c.disable(c.SCISSOR_TEST),c.clearBufferfv(c.COLOR,0,[0,0,0,0]),c.enable(c.SCISSOR_TEST);for(const y of v===n?this.redBands:this.coreBands)m(y);c.disable(c.SCISSOR_TEST)}},p=this.mist;for(const{raw:v,coarse:b,density:w,side:E}of this.layers){const y=w===this.local;if(d&&y&&f&&f.south>54.6)continue;const g=Aa(f,v.w,v.h,y,le[this.tier].alignment);if(!g[2]||!g[3])continue;x(a,v,g),y||(c.bindTexture(c.TEXTURE_2D,v.tex),c.generateMipmap(c.TEXTURE_2D));const A=this.diffuse;c.useProgram(A.prog),l.bindTarget(p),y&&c.viewport(0,0,v.w,v.h),c.uniform1f(A.loc.get("uTime"),u.sheet),c.uniform2f(A.loc.get("uCentre"),0,y?-24:0),c.uniform2f(A.loc.get("uSpan"),y?160:qt[0],y?160:qt[1]),l.bindTex(2,this.flow.tex,A,"uFlow"),l.bindTex(1,this.noise,A,"uRandom"),l.bindTex(0,v.tex,A,"uRaw"),m(g);const T=this.reservoir;c.useProgram(T.prog),l.bindTarget(b),c.uniform1i(T.loc.get("uSide"),E),l.bindTex(0,p.tex,T,"uMist"),m([g[0]/E,g[1]/E,g[2]/E,g[3]/E]);const R=this.relief;c.useProgram(R.prog),l.bindTarget(w),c.uniform1i(R.loc.get("uSide"),E),l.bindTex(2,b.tex,R,"uCoarse"),l.bindTex(1,p.tex,R,"uMist"),l.bindTex(0,v.tex,R,"uRaw"),m(g),c.bindTexture(c.TEXTURE_2D,w.tex),c.generateMipmap(c.TEXTURE_2D)}x(r,t.core,null),x(n,t.env,null),t.kR=h.kR,t.T=s,t.gen++}dispose(){this.eye.dispose(),this.r.deleteProgram(this.diffuse?.prog),this.r.deleteProgram(this.reservoir?.prog),this.r.deleteProgram(this.relief?.prog),this.mist&&this.r.deleteTarget(this.mist);for(const{raw:t,coarse:e}of this.layers)this.r.deleteTarget(t),this.r.deleteTarget(e);this.r.deleteProgram(this.transport?.prog),this.r.deleteTexture(this.knots),this.flow&&this.r.deleteTarget(this.flow),this.velocity&&this.r.deleteTarget(this.velocity),this.r.deleteProgram(this.kernel?.prog),this.r.deleteTexture(this.noise),this.foot&&this.r.deleteTarget(this.foot),this.local&&this.r.deleteTarget(this.local)}}class Ya{constructor(t,e,s,a){this.r=t,this.sky=t.transaction(()=>new fi(t,e,s,this.jobs,a.power));for(const[r,n]of[["astraFoot",this.sky.footSource],["astraCurtain",this.sky.curtainSource],["astraRed",this.sky.redSource]])this.jobs.push(()=>this.programs.push(t.programDeferred(r,k,n,!0)))}r;jobs=[];sky;programs=[];advance(){const t=!!this.r.gl.getExtension("KHR_parallel_shader_compile");if(this.jobs.length){if(!t){const s=this.programs.at(-1)??this.sky.pending.at(-1);if(s&&!s.done())return null;s?.check()}do this.jobs.shift()();while(t&&this.jobs.length);if(this.jobs.length)return null}const e=this.sky.pending.concat(this.programs);if(!e.every(s=>s.done()))return null;for(const s of e)s.check();return[this.programs[0],this.programs[1],this.programs[2]]}dispose(){this.sky.dispose();for(const t of this.programs)this.r.deleteProgram(t.prog)}}function ja(i){return!i.every(Number.isFinite)||!(i[8]>0)?"invalid":[0,1,2,3,12].some(t=>i[t]>0)?"light":"dark"}class Za{batch;until=0;expired(t,e){return t!==this.batch&&(this.batch=t,this.until=e+12e4),!!t&&e>=this.until}}const jt=20,Ce=.25,di=6,H=61,Ka=5,Qa=12,te=256,ee=193,Ja=5,tr=16,er=(i,t)=>{const e=U*t,s=i*(2*U+i);return s/(e+Math.sqrt(e*e+s))};function sr(i){const t=i+1+2*(jt+1),e=new Float64Array(t*H*(i+1)),s=[.1834346424956498,.525532409916329,.7966664774136267,.9602898564975363],a=[.362683783378362,.3137066458778873,.2223810344533745,.1012285362903763],r=new Float64Array(i+1);for(let n=0;n<H;n++){const o=2**(n/di)-1;for(let l=0;l<t;l++){let c=0,h;l<=i?h=l/i:l<=i+1+jt?(c=-1,h=(l-i-1)*Ce):(c=1,h=(l-i-2-jt)*Ce);const u=p=>c===0?Math.exp(-.5*(o*(p-h))**2):(()=>{const v=c<0?p:1-p;return Math.exp(-h*o*v-.5*o*o*v*v)})(),f=c===0?Math.max(0,o>0?h-9/o:0):c<0?0:Math.max(0,o>0?1-9/o:0),d=c===0?Math.min(1,o>0?h+9/o:1):c<0?Math.min(1,o>0?9/o:1):1;r.fill(0);let m=0;for(let p=f;p<d-1e-14;){const v=(Math.floor(p*i+1e-9)+1)/i,b=Math.min(d,v,p+(o>0?1/o:1)),w=.5*(b-p),E=.5*(p+b);for(let y=0;y<4;y++)for(const g of[-1,1]){const A=E+g*w*s[y],T=a[y]*w*u(A),R=A*i,M=Math.min(i-1,Math.max(0,Math.floor(R))),S=R-M;r[M]=r[M]+T*(1-S),r[M+1]=r[M+1]+T*S,m+=T}p=b}const x=(n*t+l)*(i+1);for(let p=0;p<=i;p++)e[x+p]=m>0?r[p]/m:p===Math.round(h*i)?1:0}}return{width:t,alpha:e}}function ir(i,t,e){const s=i[0].length,a=i.map(l=>Float64Array.from(l)),r=[],n=i.map(()=>[]);let o=0;for(;;){o=0;let l=-1,c=0;for(let d=0;d<a.length;d++)for(let m=0;m<s;m++){const x=Math.abs(a[d][m]);x>o&&(o=x,l=d,c=m)}if(o<=t||r.length>=e||l<0)break;const h=Float64Array.from(a[l]);let u=0;for(const d of h)u=Math.max(u,Math.abs(d));for(let d=0;d<s;d++)h[d]=h[d]/u;const f=h[c];for(let d=0;d<a.length;d++){const m=a[d],x=m[c]/f;if(n[d].push(x),x!==0)for(let p=0;p<s;p++)m[p]=m[p]-x*h[p]}r.push(h)}return{basis:r,coef:n.map(l=>Float64Array.from(l)),resid:o}}function ar(i){const t=nr(i);return{meta:{B:i.B,n:i.n,bandW:i.bandW,width:i.width,height:i.height,layers:i.layers,nl:i.nl,groupRows:i.groupRows,ngroup:i.ngroup,tol:i.tol,tiledW:i.tiled.w,tiledH:i.tiled.h,tilesX:i.tiled.tilesX,residMax:i.stats.residMax,rankMax:i.stats.rankMax,ms:i.stats.ms},half:lr(i.tiled.data),coef:t.data,coefW:t.w,coefH:t.h}}function as(i,t=16,e=.002,s=Qa,a=Ka){const r=typeof performance<"u"?performance.now():0,n=Math.ceil((N-1)/a),o=Math.round((wt-tt)/Kt/t),l=o*Kt,c=i.h,h=i.data,{width:u,alpha:f}=sr(o),d=(S,_,F,C)=>h[4*((S*c+_)*G+F)+C],m=new Float64Array(N*c*4);for(let S=0;S<N;S++)for(let _=0;_<c;_++)for(let F=0;F<4;F++){let C=0;for(let B=0;B<G;B++)C=Math.max(C,Math.abs(d(S,_,B,F)));m[(S*c+_)*4+F]=C}const x=[],p=[];let v=0,b=0,w=0;const E=[...Array(c).keys()];for(let S=0;S<t;S++){const _=S*o,F=[];for(let C=0;C<n;C++){const B=C*a,At=Math.min(N-1,B+a),zt=At-B+1,ft=[],He=[];for(const[K,it]of[[0,[0]],[1,[0]],[2,E],[3,E]])for(let z=B;z<=At;z++)for(const at of it){const St=m[(z*c+at)*4+K],rt=new Float64Array(o+1);if(St>0)for(let nt=0;nt<=o;nt++)rt[nt]=d(z,at,_+nt,K)/St;ft.push(rt),He.push({pk:St})}const Rt=ir(ft,e,s),st=Rt.basis.length;b=Math.max(b,st),w=Math.max(w,Rt.resid);const $e=new Float64Array(ft.length*Math.max(1,st));He.forEach((K,it)=>{for(let z=0;z<st;z++)$e[it*st+z]=K.pk*Rt.coef[it][z]});const oe=Math.ceil(st/4),Xi=v;v+=oe;for(let K=0;K<oe;K++){const it=new Float32Array(u*H*4);for(let z=0;z<H;z++)for(let at=0;at<u;at++){const St=(z*u+at)*(o+1);for(let rt=0;rt<4;rt++){const nt=4*K+rt;if(nt>=st)break;let Ve=0;const Wi=Rt.basis[nt];for(let Ut=0;Ut<=o;Ut++)Ve+=f[St+Ut]*Wi[Ut];it[(z*u+at)*4+rt]=Ve}}p.push(it)}F.push({r:st,chunks:oe,layer0:Xi,coef:$e,c0:B,nc:zt,nl:c,resid:Rt.resid})}x.push({i0:_,ha:tt+S*l,groups:F})}const y=Math.min(Math.floor(4096/u),v),g=Math.ceil(v/y),A=y*u,T=g*H,R=new Float32Array(A*T*4);for(let S=0;S<v;S++){const _=S%y*u,F=Math.floor(S/y)*H,C=p[S];for(let B=0;B<H;B++)R.set(C.subarray(B*u*4,(B+1)*u*4),((F+B)*A+_)*4)}const M=typeof performance<"u"?performance.now()-r:0;return{B:t,n:o,bandW:l,width:u,height:H,layers:v,tiled:{data:R,w:A,h:T,tilesX:y},bands:x,nl:c,groupRows:a,ngroup:n,tol:e,stats:{rankMax:b,residMax:w,ms:M}}}function rr(i,t){if(t===16)return as(i,16);let e=null;for(const s of[5,3,2,1])if(e=as(i,t,.002,12,s),e.stats.residMax<=.0021)break;return e}function nr(i){const t=i.ngroup,e=o=>2*o.nc+2*o.nc*o.nl;let s=0;for(const o of i.bands)for(const l of o.groups)s=Math.max(s,e(l));const a=1+3*s,r=i.B*t,n=new Float32Array(a*r*4);return i.bands.forEach((o,l)=>o.groups.forEach((c,h)=>{const u=l*t+h,f=u*a*4,d=c.r;n.set([c.layer0,c.chunks,c.nc,d],f);for(let m=0;m<e(c);m++)for(let x=0;x<d;x++)n[f+4*(1+3*m+(x>>2))+(x&3)]=c.coef[m*d+x]})),{data:n,w:a,h:r}}const or=i=>new Float32Array(i*N*2).fill(1);function lr(i){const t=new Uint16Array(i.length),e=new Float32Array(1),s=new Uint32Array(e.buffer);for(let a=0;a<i.length;a++){e[0]=i[a];const r=s[0],n=r>>>16&32768,o=r>>>23&255,l=r&8388607;if(o===255){t[a]=n|31744|(l?512:0);continue}const c=o-127+15;if(c>=31){t[a]=n|31744;continue}if(c<=0){if(c<-10){t[a]=n;continue}const f=l|8388608,d=14-c,m=f>>>d,x=f&(1<<d)-1,p=1<<d-1;t[a]=n|m+(x>p||x===p&&m&1?1:0);continue}let h=c<<10|l>>>13;const u=l&8191;(u>4096||u===4096&&h&1)&&h++,t[a]=n|h}return t}const se=[{cell:2.4,epoch:5,prob:.6,w:[.18,.45],lnS:.9,life:[5,14],drift:.15,seed:61},{cell:6.8,epoch:8,prob:.55,w:[.35,.9],lnS:.6,life:[8,22],drift:.12,seed:62}];let mi=1,pi=1;const vi=se.map(i=>({cell:NaN,time:NaN,seed:NaN,count:0,events:new Float64Array(20*(Math.ceil(i.life[1]/i.epoch)+2))}));function cr(i,t,e,s){const a=se[i],r=vi[i],n=Math.floor(e/a.epoch);let o=0;for(let l=n-Math.ceil(a.life[1]/a.epoch)-1;l<=n;l++)for(let c=t-2;c<=t+2;c++){const h=Zs(c,l,9e3+a.seed+131*s);if(Ks(h)>=a.prob)continue;const u=(l+O(h,1))*a.epoch,f=Ft(a.life,O(h,2)),d=(e-u)/f;if(!(d>0&&d<1))continue;r.events[o++]=(c+O(h,3))*a.cell+a.drift*(2*O(h,4)-1)*(e-u),r.events[o++]=Ft(a.w,O(h,5));const m=Math.sqrt(-2*Math.log(Math.max(1e-9,O(h,6))))*Math.cos(2*Math.PI*O(h,7));r.events[o++]=Math.exp(a.lnS*m-.5*a.lnS*a.lnS)*D(d/.25)*(1-D((d-.7)/.3)),r.events[o++]=O(h,8)}r.cell=t,r.time=e,r.seed=s,r.count=o}function hr(i,t,e=0,s={f:0,lam:0,fb:0}){let a=0,r=0,n=0;for(let o=0;o<se.length;o++){const l=se[o],c=Math.floor(i/l.cell),h=vi[o];(h.cell!==c||h.time!==t||h.seed!==e)&&cr(o,c,t,e);for(let u=0;u<h.count;u+=4){const f=(i-h.events[u])/h.events[u+1];if(f*f>16)continue;const d=h.events[u+2]*Math.exp(-.5*f*f),m=h.events[u+3];a+=d,r+=d*m*m*m,l.cell>5&&(n+=d)}}return s.f=a*mi,s.fb=n*pi,s.lam=a>1e-9?r/a:.3,s}{let i=0,t=0,e=0;const s={f:0,lam:0,fb:0};for(let a=0;a<6e3;a++)hr(a*.731+13,50+a*.37,0,s),i+=s.f,t+=s.fb,e++;mi=e/i,pi=e/t}const rs=[116,109,102,96],ns=[30,26,22,18],ur=3.5;function fr(i){const t=Qs(i,0,1)*3,e=Math.min(2,Math.floor(t)),s=t-e;return{peak:je(rs[e],rs[e+1],s),up:je(ns[e],ns[e+1],s),lo:ur}}const dr=i=>1/(1+Math.exp(-(i-101)/2.5)),mr=i=>1-D((i-(wt-30))/30),os=2.2,ls=4.5,cs=1.6,hs=Math.sqrt(Math.PI/2);function pr(i,t,e){const s=i-t.peak,a=s>=0?Math.exp(-s/t.up):Math.exp(-.5*(s/os)**2),r=s>=0?Math.exp(-.5*(s/ls)**2):Math.exp(-.5*(s/cs)**2);return(1-e)*a+e*(os*hs+t.up)/((cs+ls)*hs)*r}const us=20,vr=120,xr=i=>Qs(.3+.6*i,.3,.85),br=.8;function wr(i,t,e){const s=i-(t.peak+1+12*e*e);return s<=0?0:(1-Math.exp(-s/(6+8*e)))*Math.exp(-s/(us+(vr-us)*e))}let pe=null;function xi(){if(pe)return pe;const i=G,t=[new Float32Array(N*i),new Float32Array(N*i)],e=[new Float32Array(N*q*i),new Float32Array(N*q*i)];for(let s=0;s<N;s++){const a=s/(N-1),r=fr(a),n=xr(a);r.up*=br;for(let o=0;o<i;o++){const l=tt+o*Kt,c=mr(l),h=dr(l),u=pr(l,r,n)*c;t[0][s*i+o]=u,t[1][s*i+o]=u*h;for(let f=0;f<q;f++){const d=wr(l,r,f/(q-1))*c,m=(s*q+f)*i+o;e[0][m]=d,e[1][m]=d*h}}}return pe={n:i,low:t,ray:e,nlam:q}}function Er(){const i=xi(),t=q,e=new Float32Array(G*t*N*4);for(let s=0;s<N;s++)for(let a=0;a<t;a++)for(let r=0;r<G;r++){const n=4*((s*t+a)*G+r),o=s*G+r,l=(s*q+a)*G+r;e[n]=i.low[0][o],e[n+1]=i.low[1][o],e[n+2]=i.ray[0][l],e[n+3]=i.ray[1][l]}return{data:e,w:G,h:t,d:N}}const yr=1,fs=.7;function gr(i,t,e,s,a){const r=i.pulse5,n=[];if(r==null)return n;const o=Math.ceil((360/r.vz[0]+3)/r.P)+1;for(let l=Math.floor(t/r.P)-o;l<=Math.floor(t/r.P)+1;l++)for(let c=Math.floor((s-500)/r.cell);c<=Math.floor((a+500)/r.cell);c++){const h=Zs(c,l,7331+101*e);Ks(h)>=r.prob||n.push({t0:(l+.8*O(h,1))*r.P,vz:Ft(r.vz,O(h,2)),amp:r.amp*(.6+.4*O(h,3)),xc:(c+O(h,4))*r.cell,w:Ft(r.w,O(h,5)),lag:(O(h,6)<.5?-1:1)*Ft(r.lag,O(h,7))/100})}return n}function Tr(i,t,e){const s=(t-i.xc)/i.w,a=Math.exp(-.5*s*s);if(a<.02)return null;const r=e-(i.t0+(t-i.xc)*i.lag);if(!(r>0))return null;const n=70+i.vz*r;return n>420?null:[i.amp*a*D(r/.3)*Math.exp(-Math.max(0,n-110)/180)*(fs+(1-fs)*D((n-100)/25)),n]}const bi=70,wi=.25,ie=1401;function Ar(i){const t=xi(),e=t.n,s=new Float32Array(ie),a=i.pulse5;if(!a)return s;const r=Math.round(i.hard0*(N-1)),n=t.low[0],o=t.ray[0],l=(r*q+3)*e;let c=0;for(let h=0;h<e;h++)c+=n[r*e+h]+.15*o[l+h];for(let h=0;h<ie;h++){const u=bi+h*wi;let f=0;for(let d=0;d<e;d++){const m=tt+d*Kt;f+=(n[r*e+d]+.15*o[l+d])*fa((m-u)/a.sig)}s[h]=f/c}return s}function Rr(i,t){const e=Math.min(ie-1,Math.max(0,(t-bi)/wi)),s=Math.min(ie-2,Math.floor(e)),a=e-s;return i[s]*(1-a)+i[s+1]*a}const ve=4,Sr=2,Ei=800;function Mr(i,t,e,s,a,r=yr){const n=Sr,o=Math.max(1,Math.min(Ei,Math.ceil((a-s)/n))),l=new Float32Array(o*12),c=new Float64Array(o),h=new Uint8Array(o);for(const u of i){const f=Math.max(0,Math.floor((u.xc-2.8*u.w-s)/n)),d=Math.min(o-1,Math.ceil((u.xc+2.8*u.w-s)/n));for(let m=f;m<=d;m++){const x=Tr(u,s+(m+.5)*n,t);if(!x)continue;c[m]=c[m]+x[0]*Rr(e,x[1]),h[m]=Math.min(255,h[m]+1);let p=Math.min(ve,h[m])-1;const v=b=>(b>>1)*4*o+4*m+2*(b&1);if(!(p===ve-1&&h[m]>ve&&!(x[0]>l[v(p)+1]))){for(;p>0&&x[0]>l[v(p-1)+1];){const b=v(p),w=v(p-1);l[b]=l[w],l[b+1]=l[w+1],p--}l[v(p)]=x[1],l[v(p)+1]=x[0]}}}for(let u=0;u<o;u++)l[8*o+4*u]=1/(1+r*c[u]),l[8*o+4*u+1]=h[u];return{x0:s,dx:n,n:o,data:l}}function _r(i,t,e,s,a,r=16){if(!i.pulse5||t.noPulse||t.ticks)return{events:[],dropped:0};const n=gr(i,e,t.seed??0,s,a).filter(o=>{const l=Math.max(s,o.xc-2.8*o.w),c=Math.min(a,o.xc+2.8*o.w);return c>=l?[l,c,Math.min(c,Math.max(l,o.xc))].some(h=>{const u=e-(o.t0+(h-o.xc)*o.lag);return u>0&&70+o.vz*u<=420}):!1});return n.sort((o,l)=>l.amp-o.amp),{events:n.slice(0,r),dropped:Math.max(0,n.length-r)}}const L={DX:8,HALF:720,SIG_N:16,HP:62,H0:150,H1:620,NSEG:24,TAU_RAD:110,Q200:.098,QH:42},Zt=Math.round(2*L.HALF/L.DX)+1,Fr=i=>1/(1/L.TAU_RAD+L.Q200*Math.exp(-(i-200)/L.QH)),kr=i=>i<=L.H0?0:D((i-L.H0)/20)*Math.exp(-(i-L.H0)/L.HP)*(Fr(i)/L.TAU_RAD)*(1-D((i-(L.H1-60))/60));let xe=null;function Cr(){if(xe)return xe;const i=L,t=4700,e=(i.H1-i.H0)/t,s=new Float64Array(t+1);for(let n=0;n<t;n++)s[n+1]=s[n]+kr(i.H0+(n+.5)*e)*e;const a=[];let r=0;for(let n=0;n<i.NSEG;n++){const o=s[t]*(n+.5)/i.NSEG;for(;s[r+1]<o;)r++;a.push(i.H0+(r+(o-s[r])/(s[r+1]-s[r]))*e)}return xe={mid:a,norm:s[t]}}const yi=(90-da)*Math.PI/180,Be=Math.cos(yi),Pe=Math.sin(yi),gi=.025,ds=4,Br=[[[0,1,0],[1,0,0],[0,0,1]],[[1,0,0],[0,-1,0],[0,0,1]],[[0,-1,0],[-1,0,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]]];function Ti(i,t=2){const e=t/2,s=Math.max(8,Math.round(1/(e*Math.tan(i*Math.PI/180)))*e),a=2*(s+ds),r=(s+ds)/s;return Br.map(([n,o,l])=>({f:[...n],r:[...o],up:[...l],tanH:r,size:a}))}function ms(i,t){const e=([s,a,r])=>[s,Be*a-Pe*r,Pe*a+Be*r];return Ti(i,t).map(s=>({...s,f:e(s.f),r:e(s.r),up:e(s.up)}))}function Ne(i,t){return i<4?{x0:i%2*2*t,y0:i<2?0:t/2,w:2*t,h:t/2}:{x0:4*t,y0:0,w:t,h:t}}function De(i,t){return i===1||i===3?{x0:i===1?0:4*t,y0:0,w:4*t,h:2*t}:{x0:i===4?9*t:8*t,y0:i===2?t:0,w:t,h:t}}const P=i=>{const t=String(i);return/[.eE]/.test(t)?t:t+".0"},Le=[];for(const i of[-1,1])for(const t of[-1,1])for(const e of[-1,1])Le.push(`c ${i<0?"-":"+"} A ${t<0?"-":"+"} E ${e<0?"-":"+"} N`);const be=["rPL0","rPL1","rPF00","rPF01","rPF10","rPF11"],we=["rGL0","rGL1","rGF00","rGF01","rGF10","rGF11"],Pr=["wl0","wl1","wf00","wf01","wf10","wf11"],mt=(i,t)=>i.map((e,s)=>`${Pr[s]} * cf(${e}, ${t}.0, yy)`).join(" + "),Nr=I+`out vec4 o; void main() { o = vec4(0.0); }
`,Dr=I+`
layout(location = 0) in vec4 aS0a;
layout(location = 1) in vec4 aS0b;
layout(location = 2) in vec4 aS0c;
layout(location = 3) in vec4 aS1a;
layout(location = 4) in vec4 aS1b;
layout(location = 5) in vec4 aS1c;
layout(location = 6) in vec4 aS2a;
layout(location = 7) in vec4 aS2b;
layout(location = 8) in vec4 aS2c;
layout(location = 9) in vec4 aS3a;
layout(location = 10) in vec4 aS3b;
layout(location = 11) in vec4 aS3c;
layout(location = 12) in float aJ;
uniform vec3 uF, uR, uU;
uniform float uTanH, uPx, uTightBounds;
uniform vec2 uAtlasPixel;
uniform vec4 uCW;
uniform float uU2, uWC;
uniform float uSlice, uNS;
uniform float uB, uBW, uCutB;
uniform float uNG, uGR, uNL;
uniform float uObsX, uPulse;
uniform sampler2D uCoef;
uniform sampler2D uK;
// (task BH, zone-curtain-gl.md §AJ: the map's waves over the foot x — profile.ts pulseTable; uPTD (x0, dx, cells, on))
uniform sampler2D uPT;
uniform vec4 uPTD;
flat out vec4 vRx, vRy, vAn, vP0, vP1, vP2, vG0, vG1, vG2, vQa, vQb, vW0, vW1;
const float RE = ${P(U)}, REFH = ${P(Z)}, COTD = ${X}, HLO = ${P(tt)}, NCH = ${P(N)}, TWO_PI = 6.283185307179586;
vec3 pj(vec3 P) { float z = dot(P, uF), iz = 1.0 / (max(z, 1e-3) * uTanH); return vec3(dot(P, uR) * iz, dot(P, uU) * iz, z); }
// (task BG, zone-curtain-gl.md §AI: a point's distances outside the map's four side planes, the field widened by the
// quad's pixel margin — the half spaces through the observer hold the frustum whatever the point's depth sign)
vec4 outs(vec3 P) { float z = dot(P, uF) * uTanH * (1.0 + uPx), r = dot(P, uR), u = dot(P, uU); return vec4(r - z, -r - z, u - z, -u - z); }
float sincS(float a2) { return 1.0 - a2 * (0.16666666666666666 - a2 * (0.008333333333333333 - a2 * (1.984126984126984e-4 - a2 * 2.755731922398589e-6))); }
float coscS(float a2) { return 0.5 - a2 * (0.041666666666666664 - a2 * (0.001388888888888889 - a2 * (2.48015873015873e-5 - a2 * 2.755731922398589e-7))); }
float sincD(float a2) { return -0.16666666666666666 + a2 * (0.016666666666666666 - a2 * (5.952380952380952e-4 - a2 * 1.1022927689594356e-5)); }
float coscD(float a2) { return -0.041666666666666664 + a2 * (0.002777777777777778 - a2 * (7.44047619047619e-5 - a2 * 1.1022927689594356e-6)); }
vec3 world(float x, float y, float h) {
  float n = y - (h - REFH) * COTD, a2 = (x * x + n * n) / (RE * RE), s = (RE + h) / RE * sincS(a2);
  return vec3(s * x, s * n, h - (RE + h) * a2 * coscS(a2));
}
vec4 cf(float row, float q, float yy) { return texelFetch(uCoef, ivec2(int(1.0 + 3.0 * row + q + 0.5), int(yy + 0.5)), 0); }
vec2 kAt(float l, float c) { return texelFetch(uK, ivec2(int(l + 0.5), int(c + 0.5)), 0).xy; }
void main() {
  vRx = vec4(0.0); vRy = vec4(0.0); vAn = vec4(0.0); vP0 = vec4(0.0); vP1 = vec4(0.0); vP2 = vec4(0.0); vG0 = vec4(0.0); vG1 = vec4(0.0); vG2 = vec4(0.0);
  vQa = vec4(0.0); vQb = vec4(0.0, 0.0, 0.0, 2.0); vW0 = vec4(0.0); vW1 = vec4(0.0);
  gl_Position = vec4(2.0, 2.0, 0.0, 1.0); gl_PointSize = 1.0;
  float on0 = aS0c.w, on1 = aS1c.w, on2 = aS2c.w, on3 = aS3c.w;
  if (on1 < 0.5 && on2 < 0.5) return;
  vec4 g1a = on1 > 0.5 ? aS1a : vec4(aS2a.xy, 0.0, 0.0), g1b = on1 > 0.5 ? aS1b : aS2b;
  vec4 g2a = on2 > 0.5 ? aS2a : vec4(aS1a.xy, 0.0, 0.0), g2b = on2 > 0.5 ? aS2b : aS1b;
  float l1 = on1 > 0.5 ? aS1c.x : aS2c.x, l2 = on2 > 0.5 ? aS2c.x : aS1c.x;
  vec4 g0a = on0 > 0.5 ? aS0a : vec4(g1a.xy, 0.0, 0.0), g0b = on0 > 0.5 ? aS0b : g1b;
  vec4 g3a = on3 > 0.5 ? aS3a : vec4(g2a.xy, 0.0, 0.0), g3b = on3 > 0.5 ? aS3b : g2b;
  float l0 = on0 > 0.5 ? aS0c.x : l1, l3 = on3 > 0.5 ? aS3c.x : l2;
  vec4 P0 = g0a * uCW.x + g1a * uCW.y + g2a * uCW.z + g3a * uCW.w;
  vec4 P1 = g0b * uCW.x + g1b * uCW.y + g2b * uCW.z + g3b * uCW.w;
  float lam = clamp(l0 * uCW.x + l1 * uCW.y + l2 * uCW.z + l3 * uCW.w, 0.0, 1.0);
  float ph = on1 > 0.5 ? aS1c.y : aS2c.y, mask = on1 > 0.5 ? aS1c.z : aS2c.z;
  float x = P0.x, y = P0.y, wl = max(P0.z, 0.0), wr = max(P0.w, 0.0), sxx = P1.x, sxy = P1.y, syy = P1.z, chi = clamp(P1.w, 0.0, 1.0);
  if (uWC > 0.5) { wl = clamp(wl, min(g1a.z, g2a.z), max(g1a.z, g2a.z)); wr = clamp(wr, min(g1a.w, g2a.w), max(g1a.w, g2a.w)); }
  if (!(sxx > 0.0 && sxx * syy - sxy * sxy > 0.0)) { vec4 Lb = g1b * (1.0 - uU2) + g2b * uU2; sxx = Lb.x; sxy = Lb.y; syy = Lb.z; }
  float dd = uSlice - ph + 16.0 * uNS, b = dd - uNS * floor((dd + 0.5) / uNS) + aJ * uNS;
  if (b > uB - 0.5) return;
  float bit = floor((mask + 0.5) * exp2(-b)); bit = bit - 2.0 * floor((bit + 0.5) * 0.5);
  if (bit < 0.5) return;
  float det = sxx * syy - sxy * sxy;
  if (!(det > 0.0) || !(wl > 0.0 || wr > 0.0)) return;
  float amp = 1.0 / (TWO_PI * sqrt(det)), sx = sqrt(sxx), co = sxy / sxx, sy = sqrt(syy - sxy * co);
  float tc = clamp(chi * (NCH - 1.0), 0.0, NCH - 1.0), ic = min(NCH - 2.0, floor(tc)), fc = tc - ic;
  float g = min(uNG - 1.0, floor((ic + 0.5) / uGR));
  float many = uNL > 1.5 ? 1.0 : 0.0, tl = many * clamp(lam * (uNL - 1.0), 0.0, uNL - 1.0), il = many * min(uNL - 2.0, floor(tl)), fl = tl - il, n1 = many;
  vec2 k00 = kAt(il, ic), k01 = kAt(il + n1, ic), k10 = kAt(il, ic + 1.0), k11 = kAt(il + n1, ic + 1.0);
  float kr = (k00.x * (1.0 - fl) + k01.x * fl) * (1.0 - fc) + (k10.x * (1.0 - fl) + k11.x * fl) * fc, kl = k00.y * (1.0 - fc) + k10.y * fc;
  float yy = b * uNG + g;
  vec4 info = texelFetch(uCoef, ivec2(0, int(yy + 0.5)), 0);
  float nc = info.z, cc = ic - g * uGR, nl = uNL;
  float rPL0 = cc, rPL1 = cc + 1.0, rGL0 = nc + cc, rGL1 = nc + cc + 1.0;
  float rPF00 = 2.0 * nc + cc * nl + il, rPF01 = rPF00 + n1, rPF10 = 2.0 * nc + (cc + 1.0) * nl + il, rPF11 = rPF10 + n1;
  float rGF00 = 2.0 * nc + (nc + cc) * nl + il, rGF01 = rGF00 + n1, rGF10 = 2.0 * nc + (nc + cc + 1.0) * nl + il, rGF11 = rGF10 + n1;
  float wl0 = wl * kl * (1.0 - fc), wl1 = wl * kl * fc, wf00 = wr * kr * (1.0 - fc) * (1.0 - fl), wf01 = wr * kr * (1.0 - fc) * fl * n1, wf10 = wr * kr * fc * (1.0 - fl), wf11 = wr * kr * fc * fl * n1;
  vP0 = ${mt(be,0)};
  vG0 = ${mt(we,0)};
  if (info.y > 1.5) {
    vP1 = ${mt(be,1)};
    vG1 = ${mt(we,1)};
  }
  if (info.y > 2.5) {
    vP2 = ${mt(be,2)};
    vG2 = ${mt(we,2)};
  }
  float ha = HLO + b * uBW, hb = ha + uBW, hm = 0.5 * (ha + hb);
  vec3 p = world(x, y, ha), q = world(x, y, hb), cm = world(x, y, hm);
  vec3 sag = cm - 0.5 * (p + q), an = p + (2.0 / 3.0) * sag;
  float nm = y - (hm - REFH) * COTD, a2 = (x * x + nm * nm) / (RE * RE), km = (RE + hm) / RE, S = sincS(a2), Sd = sincD(a2) * 2.0 / (RE * RE), Cz = -(RE + hm) * (coscS(a2) + a2 * coscD(a2)) * 2.0 / (RE * RE);
  vec3 e = vec3(km * (S + x * x * Sd), km * nm * x * Sd, Cz * x), nn = vec3(km * x * nm * Sd, km * (S + nm * nm * Sd), Cz * nm);
  vec3 a = (q - p) / uBW, na = cross(nn, a), ae = cross(a, e);
  float jac = dot(e, na);
  vec3 re = na / jac, rn = ae / jac, rx = re / sx, ry = (rn - co * re) / sy;
  float sagL = length(sag), le = length(e), ln = length(nn), la = length(a) * uBW, hsx = uCutB * sx, hsy = uCutB * sqrt(syy);
  float mE = (hsx * le + sagL + 0.05) / le, mN = (hsy * ln + sagL + 0.05) / ln, mA = (0.5 * la + 0.5 + sagL) / la;
  vec3 c = an + 0.5 * uBW * a, A = mA * uBW * a, E = mE * e, N = mN * nn;
  // (task BH: the part's cell of the wave table — its strongest four waves (front, amplitude) and the normalisation, once
  // per segment here instead of every wave in every fragment)
  if (uPulse > 0.5 && uPTD.w > 0.5) {
    float fx = clamp(floor((x + uObsX - uPTD.x) / uPTD.y), 0.0, uPTD.z - 1.0);
    vW0 = texelFetch(uPT, ivec2(int(fx), 0), 0);
    vW1 = texelFetch(uPT, ivec2(int(fx), 1), 0);
    amp *= texelFetch(uPT, ivec2(int(fx), 2), 0).x;
  }
  vRx = vec4(rx, amp); vRy = vec4(ry, info.x); vAn = vec4(an, ha);
${Le.map((i,t)=>`  vec3 p${t} = pj(${i});`).join(`
`)}
  float zmin = min(min(min(p0.z, p1.z), min(p2.z, p3.z)), min(min(p4.z, p5.z), min(p6.z, p7.z)));
  float zmax = max(max(max(p0.z, p1.z), max(p2.z, p3.z)), max(max(p4.z, p5.z), max(p6.z, p7.z)));
  vec3 q0 = pj(c - A), q1 = pj(c + A);
  vec2 ax = q1.xy - q0.xy;
  float axl = length(ax);
  vec2 dr = axl > 1e-6 ? ax / axl : vec2(1.0, 0.0);
  vec2 pr = vec2(-dr.y, dr.x);
${[0,1,2,3,4,5,6,7].map(i=>`  vec2 s${i} = vec2(dot(p${i}.xy, dr), dot(p${i}.xy, pr));`).join(`
`)}
  // Project a whole texel along each box axis. The coarse row pitch should
  // not pad a near-vertical strand by four columns on a rectangular tile.
  vec2 pad = vec2(uPx);
  if (uAtlasPixel.x > 0.0) pad = min(pad, vec2(dot(abs(dr), uAtlasPixel), dot(abs(pr), uAtlasPixel)));
  vec2 lo = min(min(min(s0, s1), min(s2, s3)), min(min(s4, s5), min(s6, s7))) - pad;
  vec2 hi = max(max(max(s0, s1), max(s2, s3)), max(max(s4, s5), max(s6, s7))) + pad;
  // Across the projected centreline every point on the segment axis has the same coordinate.
  // Its 4-sigma ellipse is inside the old box. Bound its width by its support along this
  // plane normal, divided by the smallest possible perspective depth of the old box.
  if (uTightBounds > 0.5 && zmin > 0.5 && axl > 1e-6) {
    float mid = dot(q0.xy, pr);
    vec3 plane = pr.x*uR + pr.y*uU - (mid*uTanH)*uF;
    float east = dot(plane,e), north = dot(plane,nn);
    float radius = uCutB * length(vec2(sx*(east + co*north), sy*north));
    float allowance = (sagL + 0.05) * (abs(east)/le + abs(north)/ln);
    float halfWidth = (radius + allowance)/(zmin*uTanH) + pad.y;
    lo.y = max(lo.y, mid - halfWidth);
    hi.y = min(hi.y, mid + halfWidth);
  }
  float big = max(max(abs(lo.x), abs(lo.y)), max(abs(hi.x), abs(hi.y)));
  float mode = 0.0;
  if (zmin < 0.5 || big > 1e4) mode = 1.0;
  if (zmax < 0.5) mode = 2.0;
  // (task BG, §AI: the segment's box wholly outside one side plane of the map is not drawn — it reaches no pixel of it.
  // Before, a box within half a kilometre of the observer's plane square to the axis — a part near 90° off the map's
  // axis, which a moving view's wide cull (up to 89°) and the fallback's hold — drew a whole-map quad: one slice of a
  // moving map 190–450 ms on the integrated GPU, every fragment adding 0)
${Le.map((i,t)=>`  vec4 o${t} = outs(${i});`).join(`
`)}
  vec4 om = min(min(min(o0, o1), min(o2, o3)), min(min(o4, o5), min(o6, o7)));
  if (max(max(om.x, om.y), max(om.z, om.w)) > 0.0) mode = 2.0;
  vQa = vec4(lo, hi); vQb = vec4(dr, info.y, mode);
}
`,Ot=["vRx","vRy","vAn","vP0","vP1","vP2","vG0","vG1","vG2","vQa","vQb","vW0","vW1"],J=Ot.length*4,Ai=I+`
layout(location = 0) in vec2 aQ;
layout(location = 1) in vec4 aRx;
layout(location = 2) in vec4 aRy;
layout(location = 3) in vec4 aAn;
layout(location = 4) in vec4 aP0;
layout(location = 5) in vec4 aP1;
layout(location = 6) in vec4 aP2;
layout(location = 7) in vec4 aG0;
layout(location = 8) in vec4 aG1;
layout(location = 9) in vec4 aG2;
layout(location = 10) in vec4 aQa;
layout(location = 11) in vec4 aQb;
layout(location = 12) in vec4 aW0;
layout(location = 13) in vec4 aW1;
uniform float uSwapXY;
flat out vec4 vRx, vRy, vAn, vP0, vP1, vP2, vG0, vG1, vG2, vW0, vW1;
flat out float vCh;
void main() {
  vRx = aRx; vRy = aRy; vAn = aAn; vP0 = aP0; vP1 = aP1; vP2 = aP2; vG0 = aG0; vG1 = aG1; vG2 = aG2; vW0 = aW0; vW1 = aW1; vCh = aQb.z;
  vec2 dr = aQb.xy, pr = vec2(-dr.y, dr.x), st = mix(aQa.xy, aQa.zw, aQ), pos = dr * st.x + pr * st.y;
  if (aQb.w > 0.5) pos = mix(vec2(-1.0), vec2(1.0), aQ);
  if (uSwapXY > 0.5) pos = pos.yx;
  if (aQb.w > 1.5) pos = vec2(2.0);
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,Ri=i=>I+`
uniform vec3 uF, uR, uU;
uniform vec2 uRasterSize;
uniform float uTanH, uOff, uYOff, uBW, uN, uCut2, uSwapXY;
uniform sampler2D uTab;${i?`
uniform sampler2D uWindowMass;`:""}
uniform vec4 uTabD;
uniform float uTexH;
uniform float uPInv;
flat in vec4 vRx, vRy, vAn, vP0, vP1, vP2, vG0, vG1, vG2, vW0, vW1;
flat in float vCh;
out vec4 oCol;
const float RE = ${P(U)}, SQ_PI_2 = 1.2533141373155003, NZF = ${jt.toFixed(1)}, ZST = ${Ce}, POCT = ${di.toFixed(1)}, SMAX = ${(H-1).toFixed(1)};
float erfcx(float x) {
  float t = 1.0 / (1.0 + 0.5 * x);
  return t * exp(-1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
}
float massI(float k, float m) {
  if (k < 0.25) { float a = 1.0 - m, k2 = k * k, A2 = (a * a * a + m * m * m) / 3.0, A4 = (a * a * a * a * a + m * m * m * m * m) / 5.0, A6 = (pow(a, 7.0) + pow(m, 7.0)) / 7.0;
    return 1.0 - 0.5 * k2 * A2 + 0.125 * k2 * k2 * A4 - k2 * k2 * k2 * A6 / 48.0; }
  float x = k * m * 0.7071067811865476, y = k * (1.0 - m) * 0.7071067811865476;
  return SQ_PI_2 / k * (2.0 - erfcx(x) * exp(-x * x) - erfcx(y) * exp(-y * y));
}
float massS(float k, float z) {
  if (k < 0.25) {
    float s = 0.1739274225687269 * exp(-z * k * 0.0694318442029737 - 0.5 * k * k * 0.0048207809);
    s += 0.3260725774312731 * exp(-z * k * 0.3300094782075719 - 0.5 * k * k * 0.1089062557);
    s += 0.3260725774312731 * exp(-z * k * 0.6699905217924281 - 0.5 * k * k * 0.4488872757);
    s += 0.1739274225687269 * exp(-z * k * 0.9305681557970263 - 0.5 * k * k * 0.8659570714);
    return s; }
  float a = z * 0.7071067811865476, b = (z + k) * 0.7071067811865476;
  return SQ_PI_2 / k * (erfcx(a) - erfcx(b) * exp(-z * k - 0.5 * k * k));
}
float shellL(float h, float du) { float ru = RE * du, b = h * (2.0 * RE + h); return b / (ru + sqrt(ru * ru + b)); }
float gGZ, gM, gK; vec2 gTC;
bool look(vec3 E, vec3 V) {
  float k2 = dot(V, V), mr = k2 > 1e-20 ? -dot(E, V) / k2 : 0.5, m = clamp(mr, 0.0, 1.0);
  vec3 C = E + m * V;
  float d2 = dot(C, C);
  if (d2 > uCut2) return false;
  ${i?`float k = sqrt(k2), lk = log2(1.0 + k), g = exp(-0.5 * d2), x;
  bool inside = !(k2 > 1e-20) || (mr > 0.0 && mr < 1.0);
  float sx;
  if (inside) {
    x = m * uN;
    sx = min(m, 1.0-m) * max(2.0,k);
  } else {
    sx = abs(dot(C,V)) / k;
    x = (mr <= 0.0 ? uN + 1.0 : uN + 2.0 + NZF) + min(NZF, sx / ZST);
  }
  vec2 uv = (vec2(0.5) + vec2(${(te-1).toFixed(1)}, ${(ee-1).toFixed(1)})
    * min(vec2(1.0), vec2(sx/${Ja.toFixed(1)},lk/${tr.toFixed(1)})))
    / vec2(${te.toFixed(1)}, ${ee.toFixed(1)});
  vec2 masses = textureLod(uWindowMass, uv, 0.0).rg;
  float Z = (inside ? masses.x : masses.y) / max(1.0,k);
  gGZ = g * Z; gTC = vec2(x, min(SMAX, POCT * lk)); gM = m; gK = k;`:`float k = sqrt(k2), g = exp(-0.5 * d2), x, Z;
  if (!(k2 > 1e-20) || (mr > 0.0 && mr < 1.0)) { x = m * uN; Z = massI(k, m); }
  else { float z = abs(dot(C, V)) / k; x = (mr <= 0.0 ? uN + 1.0 : uN + 2.0 + NZF) + min(NZF, z / ZST); Z = massS(k, z); }
  gGZ = g * Z; gTC = vec2(x, min(SMAX, POCT * log2(1.0 + k))); gM = m; gK = k;`}
  return true;
}
// Task BH (zone-curtain-gl.md §AJ; profile.ts pulseBandWeight): a wave's weight on the band's window — the height Gaussian
// at the window's place on the traversal (h_a + m·Δh), widened by the window's spread along it (variance min(1/k², 1/12))
float gWc, gWb, gWq;
float wave(float hw, float A) { float z = (gWc - hw) * uPInv + gM * gWb; return A * exp(-0.5 * z * z / gWq) * inversesqrt(gWq); }
vec4 fetchL(float L) {
  float ty = floor(L / uTabD.z), tx = L - ty * uTabD.z;
  vec2 uv = (vec2(tx * uTabD.x, ty * uTabD.y) + gTC + 0.5) / vec2(uTabD.w, uTexH);
  return textureLod(uTab, uv, 0.0);
}
vec2 resp() {
  vec4 m0 = fetchL(vRy.w);
  vec2 r = vec2(dot(vP0, m0), dot(vG0, m0));
  if (vCh > 1.5) { vec4 m1 = fetchL(vRy.w + 1.0); r += vec2(dot(vP1, m1), dot(vG1, m1)); }
  if (vCh > 2.5) { vec4 m2 = fetchL(vRy.w + 2.0); r += vec2(dot(vP2, m2), dot(vG2, m2)); }
  return r;
}
void main() {
  // (task BH, §AJ: uOff — the tile's first column: a wide map's face drawn into its place in the shared target; 0 for a fine map)
  vec2 p = (2.0 * (gl_FragCoord.xy - vec2(uOff, uYOff)) / uRasterSize - 1.0) * uTanH;
  if (uSwapXY > 0.5) p = p.yx;
  vec3 d = normalize(uF + p.x * uR + p.y * uU);
  oCol = vec4(0.0);
  if (!(d.z > 0.02)) return;
  float ha = vAn.w, la = shellL(ha, d.z), dl = shellL(ha + uBW, d.z) - la;
  vec3 P = la * d - vAn.xyz;
  vec2 E = vec2(dot(vRx.xyz, P), dot(vRy.xyz, P)), V = dl * vec2(dot(vRx.xyz, d), dot(vRy.xyz, d));
  vec2 acc = vec2(0.0);
  float hits = 0.0;
  if (look(vec3(E, 0.0), vec3(V, 0.0))) {
    float f = 1.0;
    // (task BH: the part's waves from the expansion — the strongest first, none: A0 0; the normalisation is in vRx.w)
    if (vW0.y > 0.0) {
      gWc = ha; gWb = uBW * uPInv; gWq = 1.0 + gWb * gWb * (gK * gK > 12.0 ? 1.0 / (gK * gK) : 1.0 / 12.0);
      f += wave(vW0.x, vW0.y) + wave(vW0.z, vW0.w) + wave(vW1.x, vW1.y) + wave(vW1.z, vW1.w);
    }
    acc = gGZ * f * resp(); hits = 1.0;
  }
  oCol = vec4(acc * (vRx.w * dl), 0.0, hits);
}
`,Si=Ri(!1),Lr=Ri(!0),Mi=i=>`
// (task BH, zone-curtain-gl.md §AJ: ox — the tile's first column in the target: the wide map's five faces lie side by side
// in one target, each read clamped to its own tile; a fine map's ox is 0)
vec4 bil(sampler2D t, vec2 u, float n, int ox) {
  vec2 x = u - 0.5, i = clamp(floor(x), vec2(0.0), vec2(n - 2.0)), f = clamp(x - i, 0.0, 1.0);
  ivec2 p = ivec2(i) + ivec2(ox, 0);
  vec4 a = texelFetch(t, p, 0), b = texelFetch(t, p + ivec2(1, 0), 0), c = texelFetch(t, p + ivec2(0, 1), 0), d = texelFetch(t, p + ivec2(1, 1), 0);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
// Task AX item 3b (zone-curtain-gl.md §AF): the core map magnified 4–5 times onto the fine cells bilinearly drew a slanted
// ray's edge as steps of a map cell; Catmull–Rom (interpolating: the cells' own values kept, its integral the cells' sum)
// draws it smooth. 16 texelFetch, written out (no arrays); clamped at the map's edge; negative undershoot set to 0. uCubic 0:
// the bilinear (checks; the meter and the display set it alike).
uniform float uCubic;
uniform float uAtlasFilter;
vec4 crRow(sampler2D t, int y, int x0, int m, vec4 w, int ox) {
  return w.x * texelFetch(t, ivec2(clamp(x0 - 1, 0, m) + ox, y), 0) + w.y * texelFetch(t, ivec2(clamp(x0, 0, m) + ox, y), 0)
    + w.z * texelFetch(t, ivec2(clamp(x0 + 1, 0, m) + ox, y), 0) + w.w * texelFetch(t, ivec2(clamp(x0 + 2, 0, m) + ox, y), 0);
}
vec4 crW(float f) { return vec4(f * (-0.5 + f * (1.0 - 0.5 * f)), 1.0 + f * f * (-2.5 + 1.5 * f), f * (0.5 + f * (2.0 - 1.5 * f)), f * f * (-0.5 + 0.5 * f)); }
vec4 cub(sampler2D t, vec2 u, float n, int ox) {
  if (uCubic < 0.5) return bil(t, u, n, ox);
  vec2 x = u - 0.5, i = floor(x), f = x - i;
  vec4 wx = crW(f.x), wy = crW(f.y);
  int m = int(n) - 1, x0 = int(i.x), y0 = int(i.y);
  vec4 s = wy.x * crRow(t, clamp(y0 - 1, 0, m), x0, m, wx, ox) + wy.y * crRow(t, clamp(y0, 0, m), x0, m, wx, ox)
    + wy.z * crRow(t, clamp(y0 + 1, 0, m), x0, m, wx, ox) + wy.w * crRow(t, clamp(y0 + 2, 0, m), x0, m, wx, ox);
  return max(s, vec4(0.0));
}
// The middle Catmull–Rom weights are nonnegative. Combine those two taps with
// half-float linear filtering, retaining the two negative lobes explicitly.
// A cube face has four guard texels on each edge, so no tap crosses into its neighbor.
struct CubicFootprint {
  vec3 x, y, X, Y;
  float total;
};
CubicFootprint atlasCubicFootprint(vec2 u, float n, float h, float ox) {
  vec2 i = floor(u - 0.5) + 0.5, f = u - i;
  vec4 wx = crW(f.x), wy = crW(f.y);
  vec3 x = (i.x + ox + vec3(-1.0, wx.z / (wx.y + wx.z), 2.0)) / (5.0 * n);
  vec3 y = (i.y + vec3(-1.0, wy.z / (wy.y + wy.z), 2.0)) / h;
  vec3 X = vec3(wx.x, wx.y + wx.z, wx.w), Y = vec3(wy.x, wy.y + wy.z, wy.w);
  float total = 1.0 - (X.x + X.z) * (Y.x + Y.z);
  return CubicFootprint(x, y, X, Y, total);
}
vec2 atlasCubic(sampler2D t, CubicFootprint s) {
  vec2 b = s.X.x * textureLod(t, vec2(s.x.x, s.y.y), 0.0).xy + s.X.y * textureLod(t, vec2(s.x.y, s.y.y), 0.0).xy
    + s.X.z * textureLod(t, vec2(s.x.z, s.y.y), 0.0).xy;
  vec2 v = s.Y.x * textureLod(t, vec2(s.x.y, s.y.x), 0.0).xy + s.Y.z * textureLod(t, vec2(s.x.y, s.y.z), 0.0).xy;
  return max((s.Y.y * b + s.X.y * v) / s.total, vec2(0.0));
}
// A monotone cubic along field lines keeps a bright lower edge from ringing into dark sky.
// The main chart stores that direction vertically, the rotated envelopes horizontally.
struct CurveFootprint {
  vec2 a, b, c, d;
  float f;
};
CurveFootprint atlasCurveFootprint(vec2 texel, vec2 axis, vec2 size) {
  float pos = dot(texel, axis), f = fract(pos - 0.5);
  vec2 mid = texel - f * axis;
  return CurveFootprint((mid - axis) / size, mid / size, (mid + axis) / size, (mid + 2.0 * axis) / size, f);
}
vec3 monotoneAlong(sampler2D t, CurveFootprint s) {
  vec3 a = textureLod(t, s.a, 0.0).xyz;
  vec3 b = textureLod(t, s.b, 0.0).xyz;
  vec3 c = textureLod(t, s.c, 0.0).xyz;
  vec3 d = textureLod(t, s.d, 0.0).xyz;
  float f = s.f;
  ${i?`vec3 step = 2.0*(c-b), lo = min(step,vec3(0.0)), hi = max(step,vec3(0.0));
  vec3 m0=clamp(0.5*(c-a),lo,hi), m1=clamp(0.5*(d-b),lo,hi);`:`vec3 step = c-b, dir = sign(step), limit = 2.0*abs(step);
  vec3 m0 = dir*clamp(0.5*(c-a)*dir, vec3(0.0), limit);
  vec3 m1 = dir*clamp(0.5*(d-b)*dir, vec3(0.0), limit);`}
  return mix(b,c,f*f*(3.0-2.0*f)) + f*(1.0-f)*((1.0-f)*m0-f*m1);
}
vec4 gS;
// (task AX, zone-curtain-gl.md §AF: the value is the map's edge weight — 1 inside, a smoothstep to 0 across the outer
// ZONE_EDGE of its half side, at least 1e-6 anywhere in the square; 0 outside. The meter tests it > 0 only.)
float samp(vec3 d, vec3 F, vec3 R, vec3 U, vec2 T, sampler2D C, sampler2D E) {
  gS = vec4(0.0);
  float z = dot(d, F);
  if (!(z > 1e-3)) return 0.0;
  vec2 q = vec2(dot(d, R), dot(d, U)) / (z * T.x);
  float m = max(abs(q.x), abs(q.y));
  if (m > 1.0) return 0.0;
  vec2 u = (q + 1.0) * 0.5 * T.y;
  vec4 e = bil(E, 0.5 * u, 0.5 * T.y, 0);
  gS = vec4(cub(C, u, T.y, 0).xy + e.xy, e.z, 1.0);
  float r = clamp((1.0 - m) * ${P(1/We)}, 0.0, 1.0);
  return max(1e-6, r * r * (3.0 - 2.0 * r));
}
// Task BH (zone-curtain-gl.md §AJ): the wide map — the observer's cube in east / north / up, five gnomonic faces side by
// side in one target (sim/zone-curtain/wide.ts: 0 north, 1 east, 2 south, 3 west, 4 zenith; face k's tile from column k·n),
// T = (tan of a face's half side with its edge texels, n). The face is the direction's largest axis (below the horizon a
// side face, read clamped: nothing is drawn there). gS as samp's; it covers every direction (1).
vec3 cubeCoords(vec3 d, vec2 T) {
  if (uAtlasFilter > 0.5) {
    const float c = ${P(Be)}, s = ${P(Pe)};
    d.yz = vec2(c*d.y + s*d.z, c*d.z - s*d.y);
  }
  vec3 a = abs(d);
  float k = 0.0; vec2 q = vec2(0.0);
  if (d.z >= a.x && d.z >= a.y) { k = 4.0; q = d.xy / d.z; }
  else if (a.y >= a.x) { if (d.y > 0.0) { k = 0.0; q = vec2(d.x, d.z) / d.y; } else { k = 2.0; q = vec2(d.x, -d.z) / d.y; } }
  else { if (d.x > 0.0) { k = 1.0; q = vec2(-d.y, d.z) / d.x; } else { k = 3.0; q = vec2(-d.y, -d.z) / d.x; } }
  return vec3((q / T.x + 1.0) * 0.5 * T.y, k);
}
vec3 atlasLight(vec2 core, vec3 envelope) { return vec3(core + envelope.xy, envelope.z); }
struct EnvelopeOverlap { vec2 horizon, zenith, weight; };
vec3 atlasJoinEnvelope(sampler2D t, vec3 e, EnvelopeOverlap join) {
  vec3 value = e;
  if (join.weight.x > 0.0) value += join.weight.x * (textureLod(t, join.horizon, 0.0).xyz - e);
  if (join.weight.y > 0.0) value += join.weight.y * (textureLod(t, join.zenith, 0.0).xyz - e);
  return value;
}
// The two times share a chart and texel footprint. Reconstruct and clamp each
// time separately before interpolating the light. Alpha zero also serves the meter.
vec3 atlasPair(vec3 loc, vec2 T, sampler2D C, sampler2D E, sampler2D D, sampler2D F, float alpha) {
  vec2 u = loc.xy, size = vec2(textureSize(C, 0));
  vec2 envSize = vec2(textureSize(E, 0));
  float k = loc.z, env = 0.5 * envSize.y, ox = 4.0 * T.y;
  bool side = k == 1.0 || k == 3.0;
  bool rectCore = k < 3.5;
  vec2 core = rectCore ? u*vec2(2.0, 0.5) + vec2(mod(k, 2.0)*2.0*T.y, k > 1.5 ? T.y*0.5 : 0.0) : u + vec2(ox, 0.0);
  vec2 epos = u * (env / T.y);
  // See atlasEnvelopeTile. Two transposed side faces fill the first eight columns.
  epos = side ? vec2(4.0 * epos.y + (k - 1.0) * 2.0 * env, 2.0 * epos.x)
              : epos + env * vec2(k == 4.0 ? 9.0 : 8.0, k == 2.0 ? 1.0 : 0.0);
  EnvelopeOverlap join = EnvelopeOverlap(vec2(0.0), vec2(0.0), vec2(0.0));
  if (side) {
    vec2 q = (2.0 * u / T.y - 1.0) * T.x;
    const float start = ${P(1-gi)};
    float sideSign = 2.0 - k, along = abs(q.x);
    if (along > start) {
      float north = sign(-sideSign * q.x);
      vec2 edge = vec2(north * sideSign, clamp(q.y / along, -1.0, 1.0));
      join.horizon = ((edge / T.x + 1.0) * 0.5 + vec2(8.0, north < 0.0 ? 1.0 : 0.0)) * env / envSize;
      join.weight.x = smoothstep(start, 1.0, along);
    }
    if (q.y > start) {
      vec2 edge = vec2(sideSign, clamp(-sideSign * q.x / q.y, -1.0, 1.0));
      join.zenith = ((edge / T.x + 1.0) * 0.5 + vec2(9.0, 0.0)) * env / envSize;
      join.weight.y = smoothstep(start, 1.0, q.y);
    }
    if (min(join.weight.x, join.weight.y) > 0.0) {
      // At a three-face corner each edge still converges to its own neighbouring chart.
      // Partition the overlap weight by the distances to the opposite edges.
      float total = 1.0 - (1.0 - join.weight.x) * (1.0 - join.weight.y);
      vec2 weights = join.weight * max(vec2(0.0), 1.0 - vec2(q.y, along));
      float sum = weights.x + weights.y;
      join.weight = sum > 0.0 ? weights * (total / sum) : vec2(0.0, 1.0);
    }
  }
  if (uCubic < 0.5) {
    vec2 cuv = core / size, euv = epos / envSize;
    vec3 a = atlasLight(textureLod(C, cuv, 0.0).xy, atlasJoinEnvelope(E, textureLod(E, euv, 0.0).xyz, join));
    if (alpha <= 0.0) return a;
    vec3 b = atlasLight(textureLod(D, cuv, 0.0).xy, atlasJoinEnvelope(F, textureLod(F, euv, 0.0).xyz, join));
    return mix(a, b, alpha);
  }
  if (side) {
    CurveFootprint cc = atlasCurveFootprint(core, vec2(0.0, 1.0), size);
    CurveFootprint ee = atlasCurveFootprint(epos, vec2(1.0, 0.0), envSize);
    vec3 a = atlasLight(monotoneAlong(C, cc).xy, atlasJoinEnvelope(E, monotoneAlong(E, ee), join));
    if (alpha <= 0.0) return a;
    vec3 b = atlasLight(monotoneAlong(D, cc).xy, atlasJoinEnvelope(F, monotoneAlong(F, ee), join));
    return mix(a, b, alpha);
  }
  if (rectCore) {
    CurveFootprint cc = atlasCurveFootprint(core, vec2(0.0, 1.0), size);
    vec2 euv = epos / envSize;
    vec3 a = atlasLight(monotoneAlong(C, cc).xy, textureLod(E, euv, 0.0).xyz);
    if (alpha <= 0.0) return a;
    vec3 b = atlasLight(monotoneAlong(D, cc).xy, textureLod(F, euv, 0.0).xyz);
    return mix(a, b, alpha);
  }
  CubicFootprint cc = atlasCubicFootprint(u, T.y, size.y, ox);
  vec2 euv = epos / envSize;
  vec3 a = atlasLight(atlasCubic(C, cc), textureLod(E, euv, 0.0).xyz);
  if (alpha <= 0.0) return a;
  vec3 b = atlasLight(atlasCubic(D, cc), textureLod(F, euv, 0.0).xyz);
  return mix(a, b, alpha);
}
float cubeAt(vec3 d, vec2 T, sampler2D C, sampler2D E) {
  vec3 loc = cubeCoords(d, T);
  if (uAtlasFilter > 0.5) {
    gS = vec4(atlasPair(loc, T, C, E, C, E, 0.0), 1.0);
    return 1.0;
  }
  float k = loc.z;
  vec2 u = loc.xy;
  vec4 e = bil(E, 0.5 * u, 0.5 * T.y, int(k * 0.5 * T.y + 0.5));
  gS = vec4(cub(C, u, T.y, int(k * T.y + 0.5)).xy + e.xy, e.z, 1.0);
  return 1.0;
}
`,_i=Mi(!1),Ir=I+`
uniform vec3 uF, uR, uU;
uniform vec2 uRasterSize;
uniform float uTanH, uOff, uYOff, uSwapXY;
uniform sampler2D uLine;
uniform vec2 uObs;
out vec4 oCol;
const float RE = ${P(U)}, REFH = ${P(Z)}, COTD = ${X}, X0 = ${P(-720)}, DXL = ${P(L.DX)}, FMAX = ${P(Zt-1.001)}, SIGN = ${P(L.SIG_N)};
const float NORM = ${P(1/(Math.sqrt(2*Math.PI)*L.SIG_N*L.NSEG))};
float gU, gCh, gHe, gHn, gRu;
float redAt(float h) {
  float b = 2.0 * RE * h + h * h, rt = sqrt(gRu * gRu + b), l = b / (gRu + rt), g = RE * atan(l * gCh, RE + l * gU);
  float f = clamp((g * gHe + uObs.x - X0) / DXL, 0.0, FMAX), i0 = floor(f);
  int i = int(i0);
  vec2 L = mix(texelFetch(uLine, ivec2(i, 0), 0).xy, texelFetch(uLine, ivec2(i + 1, 0), 0).xy, f - i0);
  float un = (g * gHn + (h - REFH) * COTD + uObs.y - L.y) / SIGN;
  return L.x * exp(-0.5 * un * un) * (RE + h) / rt;
}
void main() {
  vec2 p = (2.0 * (gl_FragCoord.xy - vec2(uOff, uYOff)) / uRasterSize - 1.0) * uTanH;
  if (uSwapXY > 0.5) p = p.yx;
  vec3 d = normalize(uF + p.x * uR + p.y * uU);
  oCol = vec4(0.0);
  if (!(d.z > 0.02)) return;
  gU = d.z; gCh = length(d.xy); gHe = gCh > 1e-9 ? d.x / gCh : 0.0; gHn = gCh > 1e-9 ? d.y / gCh : 1.0; gRu = RE * gU;
  float I = 0.0;
${Cr().mid.map(i=>`  I += redAt(${P(i)});`).join(`
`)}
  oCol = vec4(0.0, 0.0, I * NORM, 0.0);
}
`,Or=I+`
uniform sampler2D uT;
out vec4 o;
void main() { o = vec4(textureLod(uT, vec2(0.5, 0.5), 0.0).r, 0.25, 0.0, 0.0); }
`,Fi=_i+`uniform vec3 aF, aR, aU, bF, bR, bU;
uniform vec2 aT, bT, cT;
uniform sampler2D aC, aE, bC, bE, cC, cE, dC, dE;
uniform float uAlpha, uReveal, uFine, uHasW, uAlphaW, uKC;
// The two finished fine maps crossfaded by α (DISP6_FS), task AX (sim/zone-curtain/follow.ts displayWeights, the same
// arithmetic): both whole → (1 − α, α); else A at ea·(1 − α), B at eb·mix(ρ, α, ea) — sky only the newer B covers comes
// in with the reveal ρ. Task BH (§AJ): their weights × uFine (the fine layer's share: 0 while the view moves, in over
// 0.6 s once it stands) over the wide pair (C, D: cubeAt, crossfaded by uAlphaW, × uKC — its kR over A's), which fills
// whatever the fine weights leave (uHasW 0: no wide pair yet). xyz: prompt, 557.7, 630.0; w: the weight shown (1: whole).
vec4 mapsAt(vec3 d) {
  float wa = 0.0, wb = 0.0;
  vec3 v = vec3(0.0);
  if (uFine > 0.0) {
    float ea = samp(d, aF, aR, aU, aT, aC, aE); vec4 A = gS;
    float eb = samp(d, bF, bR, bU, bT, bC, bE); vec4 B = gS;
    if (ea >= 1.0 && eb >= 1.0) { wa = 1.0 - uAlpha; wb = uAlpha; }
    else { wa = ea * (1.0 - uAlpha); wb = eb * mix(uReveal, uAlpha, ea); }
    wa *= uFine; wb *= uFine;
    v = wa * A.xyz + wb * B.xyz;
  }
  float w = wa + wb;
  if (uHasW > 0.5 && w < 1.0) {
    vec3 W;
    if (uAtlasFilter > 0.5) W = atlasPair(cubeCoords(d, cT), cT, cC, cE, dC, dE, uAlphaW);
    else {
      cubeAt(d, cT, cC, cE); W = gS.xyz;
      cubeAt(d, cT, dC, dE); W = mix(W, gS.xyz, uAlphaW);
    }
    v += (1.0 - w) * uKC * W; w = 1.0;
  }
  return vec4(v, w);
}
`,zr=I+`
uniform vec3 uF, uR, uU;
uniform float uTanH, uSize;
out vec4 o;
`+Fi+`
void main() {
  float px = (2.0 * gl_FragCoord.x / uSize - 1.0) * uTanH, py = (2.0 * gl_FragCoord.y / uSize - 1.0) * uTanH;
  o = mapsAt(normalize(uF + px * uR + py * uU));
}
`,ki=(i,t)=>Vs("STAR_SKY")+Ys+Yi+ji+`
uniform float uRate[5];
uniform int uClass[5];
uniform sampler2D u_auExt;
uniform int u_auExtOn;
uniform float u_auRatioCap;
out vec4 o;
`+i+`
float auExt(int c, float x) {
  if (u_auExtOn == 0) return 1.0;
  int i0 = int(floor(x)), i1 = min(i0 + 1, u_hzNodes - 1);
  return mix(texelFetch(u_auExt, ivec2(i0, c), 0).r, texelFetch(u_auExt, ivec2(i1, c), 0).r, x - float(i0));
}
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 cd = cellDir(p);
  if (cd.w == 0.0 || u_hzOn == 0) { o = vec4(0.0); return; }
  float up = dot(cd.xyz, u_zenith);
  if (!(up > 0.0)) { o = vec4(0.0); return; }
  if (up < u_hzEdgeMax) { if (up < hzEdge(cd.xyz)) { o = vec4(0.0); return; } }
  vec4 m = mapsAt(vec3(dot(cd.xyz, u_hzEast), dot(cd.xyz, u_hzNorth), up));
  ${t}
  if (u_cloudMode != 0) {
    float tn = cloudTauN(cd.xyz);
    if (tn > 0.0) v *= min(u_auRatioCap, exp(min(tn, 80.0)) / (1.0 + u_cloudTau.y * tn));
  }
  float r = length(u_originMm + vec2(p) * u_pitchMm), sky0 = lutAt(1, 0.0).x;
  float off = sky0 > 0.0 ? max(0.0, lutAt(1, atan(r / u_focalMm)).x) / sky0 : 1.0;
  o = vec4(v * off, 0.0, 0.0, 0.0);
}
`,Ee=ki(Fi,`float x = hzX(up), v = 0.0;
  for (int c = 0; c < 5; c++) {
    int k = uClass[c];
    v += uRate[c] * (k == 0 ? m.x : k == 1 ? m.y : m.z) * auExt(c, x);
  }`),Ci=ki(Mi(!0)+`
uniform vec2 cT;
uniform sampler2D cC, cE, dC, dE;
uniform float uAlphaW, uKC;
uniform vec3 uLight[${Bt}];
vec4 mapsAt(vec3 d) {
  return vec4(uKC * atlasPair(cubeCoords(d, cT), cT, cC, cE, dC, dE, uAlphaW), 1.0);
}
`,`float x = hzX(up);
  int i = int(floor(x));
  float v = dot(m.xyz, mix(uLight[i], uLight[min(i + 1, ${Bt-1})], x - float(i)));`),Ur=`
uniform sampler2D u_auExt;
uniform int u_auExtOn;
float auExt(int c, float x) {
  if (u_auExtOn == 0) return 1.0;
  int i0 = int(floor(x)), i1 = min(i0 + 1, u_hzNodes - 1);
  return mix(texelFetch(u_auExt, ivec2(i0, c), 0).r, texelFetch(u_auExt, ivec2(i1, c), 0).r, x - float(i0));
}
`,Xr=Vs("STAR_SKY")+Ys+`
uniform vec3 uMF, uMR, uMU;
uniform float uTanR, uN;
uniform vec3 mF, mR, mU;
uniform vec2 mT;
uniform float mCube;
uniform sampler2D mC, mE;
uniform int uComp[4], uCls[4];
uniform float uK[4];
out vec4 o;
`+Ur+_i+`
float chan(int k, vec3 m, float x) { return uK[k] * (uCls[k] == 0 ? m.x : uCls[k] == 1 ? m.y : m.z) * auExt(uComp[k], x); }
void main() {
  vec2 ab = 2.0 * floor(gl_FragCoord.xy) + 1.0 - uN;
  if (ab.x * ab.x + ab.y * ab.y > uN * uN || u_hzOn == 0) { o = vec4(0.0); return; }
  vec2 g = ab / uN;
  vec3 d = normalize(uMF + uTanR * (g.x * uMR + g.y * uMU));
  float up = d.z;
  if (!(up > 0.0)) { o = vec4(0.0); return; }
  vec3 di = d.x * u_hzEast + d.y * u_hzNorth + d.z * u_zenith;
  if (up < u_hzEdgeMax) { if (up < hzEdge(di)) { o = vec4(0.0); return; } }
  // (task BH, §AJ: mCube — the map is the wide one, its five faces in one target)
  float cov = 0.0;
  if (mCube > 0.5) cov = cubeAt(d, mT, mC, mE); else cov = samp(d, mF, mR, mU, mT, mC, mE);
  if (!(cov > 0.0)) { o = vec4(0.0); return; }
  vec3 m = gS.xyz;
  float x = hzX(up), sky0 = lutAt(1, 0.0).x;
  float off = sky0 > 0.0 ? max(0.0, lutAt(1, atan(uTanR * length(g))).x) / sky0 : 1.0;
  o = vec4(chan(0, m, x), chan(1, m, x), chan(2, m, x), chan(3, m, x)) * off;
}
`,Wr=I+`
uniform sampler2D uS;
uniform float uN;
uniform vec4 uW;
out vec4 o;
vec4 at(ivec2 q, int n) { return q.x < 0 || q.y < 0 || q.x >= n || q.y >= n ? vec4(0.0) : texelFetch(uS, q, 0); }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int blk = p.x / 3, kind = p.x - 3 * blk, n = int(uN);
  ivec2 b0 = ivec2(blk, p.y) * ${ht};
  vec4 s = vec4(0.0), bb = vec4(0.0);
  float best = -1.0, cnt = 0.0;
  for (int j = 0; j < ${ht}; j++) for (int i = 0; i < ${ht}; i++) {
    ivec2 q = b0 + ivec2(i, j);
    float a = 2.0 * float(q.x) + 1.0 - uN, b = 2.0 * float(q.y) + 1.0 - uN;
    if (a * a + b * b > uN * uN) continue;
    cnt += 1.0;
    s += texelFetch(uS, q, 0);
    vec4 bx = vec4(0.0);
    for (int dj = -1; dj <= 1; dj++) for (int di = -1; di <= 1; di++) bx += at(q + ivec2(di, dj), n);
    bx /= 9.0;
    float t = dot(uW, bx);
    if (t > best) { best = t; bb = bx; }
  }
  o = kind == 0 ? s : kind == 1 ? bb : vec4(cnt, best, 0.0, 0.0);
}
`,Gr=I+`
uniform sampler2D uB;
uniform int uNB, uOff;
out vec4 o;
void main() {
  int kind = int(gl_FragCoord.x) - uOff;
  vec4 s = vec4(0.0), bb = vec4(0.0);
  float best = -1.0, cnt = 0.0;
  for (int j = 0; j < ${kt/ht}; j++) {
    if (j >= uNB) break;
    for (int i = 0; i < ${kt/ht}; i++) {
      if (i >= uNB) break;
      ivec2 q = ivec2(3 * i, j);
      s += texelFetch(uB, q, 0);
      vec4 c = texelFetch(uB, q + ivec2(2, 0), 0);
      cnt += c.x;
      if (c.y > best) { best = c.y; bb = texelFetch(uB, q + ivec2(1, 0), 0); }
    }
  }
  o = kind == 0 ? s : kind == 1 ? bb : vec4(cnt, best, 0.0, 0.0);
}
`,ye={maxTextureSize:4096,maxVertexAttribs:1+Ot.length,maxTfInterleaved:J,maxVertexTextureUnits:3,maxTextureUnits:16,maxFragmentUniformVectors:64,maxVertexUniformVectors:64},ps={filter:.02,blend:.001},qe=i=>i?"rgba32f":"rgba16f",qr={maxTextureSize:"MAX_TEXTURE_SIZE",maxVertexAttribs:"MAX_VERTEX_ATTRIBS",maxTfInterleaved:"MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS",maxVertexTextureUnits:"MAX_VERTEX_TEXTURE_IMAGE_UNITS",maxTextureUnits:"MAX_TEXTURE_IMAGE_UNITS",maxFragmentUniformVectors:"MAX_FRAGMENT_UNIFORM_VECTORS",maxVertexUniformVectors:"MAX_VERTEX_UNIFORM_VECTORS"};function vs(i){if(!i.colorBufferFloat)return"EXT_color_buffer_float missing (float colour targets)";if(!i.fence)return"fenceSync missing (the meter's read-back)";for(const t of Object.keys(ye))if(!(i[t]>=ye[t]))return`${qr[t]} ${i[t]} < ${ye[t]}`;return i.probeError?`probe: ${i.probeError}`:i.filterProbe===null||!(Math.abs(i.filterProbe-.5)<=ps.filter)?`RGBA16F linear filtering: probe ${i.filterProbe} (0.5 expected)`:i.blendProbe===null||!(Math.abs(i.blendProbe-.5)<=ps.blend)?`additive blending into ${qe(i.floatBlend).toUpperCase()}: probe ${i.blendProbe} (0.5 expected)`:null}const xs=.5,Hr=8,$r=i=>Math.min(Math.max(0,i),xs/Hr)/xs;function Vr(i){const t=Zi("auroral-zone",i);return V.map(e=>t[e])}function Yr(i,t,e,s){i.fill(0);for(let a=0;a<t.length;a++){const r=e[a],n=t[a];for(let o=0;o<Bt;o++){const l=3*o+r;i[l]=i[l]+n*(s?s[a*Bt+o]:1)}}}function ge(i,t,e,s,a,r=1){const n=i.length,o=new Float32Array(n),l=new Float32Array(n),c=Math.min(1,Math.max(0,a));for(let h=0;h<n;h++){const u=t[h]===0||t[h]===1||t[h]===2,f=e[h];o[h]=u&&f>0?i[h]*(s/f)*c*r:0,l[h]=u?i[h]*(1-c):i[h]}return{map:o,coarse:l}}const Q=12,$=["core","env","glow"],jr=i=>[(-i*i*i+2*i*i-i)/2,(3*i*i*i-5*i*i+2)/2,(-3*i*i*i+4*i*i+i)/2,(i*i*i-i*i)/2],bs=(i,t)=>({w:i==="linear"?[0,1-t,t,0]:jr(t),u2:t,wc:i==="cubicw"?1:0});function Zr(i,t,e,s){const a=Math.PI/180,r=i*a,n=t*a,o=[Math.sin(r)*Math.cos(n),Math.cos(r)*Math.cos(n),Math.sin(n)],l=[Math.cos(r),-Math.sin(r),0],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]].map(u=>-u),h=c[2]<0?c.map(u=>-u):c;return{f:o,r:l,up:h,tanH:Math.tan(.5*e*a),size:s}}function ws(i,t,e,s,a=5,r=1){const n=Math.PI/180,o=Math.tan(.5*e*n),l=Math.min(80,.5*e+a),c=Math.tan(l*n),h=2*Math.max(2,Math.round(.5*s*r*c/o));return Zr(i,t,2*l,h)}const Kr="",Qr="",Jr="",tn="";function Bi(i){return 2*Math.floor((i-2)/2)}function Pi(i,t,e){if(e<2||!Number.isFinite(e))throw new RangeError("point size too small");const s=[];for(let a=0;a<t;a+=e)for(let r=0;r<i;r+=e)s.push([r,a,Math.min(e,i-r),Math.min(e,t-a)]);return s}function en(i,t,e,s,a,r){const n=(c,h)=>{const u=a?1-c:c,f=Math.max(r[c],Math.floor((1+e[u]-s[u])*h/2)-1),d=Math.min(r[c]+r[c+2],Math.ceil((1+e[u]+s[u])*h/2)+1);return{lo:f,hi:d,mid:Math.floor((f+d)/2)}},o=n(0,i),l=n(1,t);return o.hi<=o.lo||l.hi<=l.lo?null:{x:o,y:l,size:2*Math.ceil(Math.max(o.hi-o.lo,l.hi-l.lo)/2)+2}}function sn(i,t){const e=i.gl,s=Bi(t);if(s<2)throw new Error("usable point size below 4 px");if(e.getParameter(e.MAX_VERTEX_ATTRIBS)<13||e.getParameter(e.MAX_VARYING_VECTORS)<14||e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS)<3||e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)<2)throw new Error("too few vertex attributes, varyings or texture units");const a=Math.min(s,1024)+3,r=3,n=e.getParameter(e.SCISSOR_BOX),o=e.getParameter(e.PIXEL_PACK_BUFFER_BINDING);let l=null,c=null;try{c=i.program("zoneCurtainPointProbe",Jr,tn),e.activeTexture(e.TEXTURE15),l=i.target(a+2,r+2,e.RGBA16F,e.RGBA),i.bindTarget(l),e.bindVertexArray(null),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),e.disable(e.RASTERIZER_DISCARD),e.disable(e.SCISSOR_TEST),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.enable(e.BLEND),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ONE),e.useProgram(c.prog),e.viewport(1,1,a,r),e.uniform2f(c.loc.get("uRasterSize"),a,r);const h=Pi(a,r,s),u=e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)===e.HALF_FLOAT,f=u?new Uint16Array(l.w*l.h*4):new Float32Array(l.w*l.h*4),d=u?[15360,14336,13312,16384]:[1,.5,.25,2],m=[{center:[1.25,0],radius:[2.5,1],swap:!1},{center:[0,1.25],radius:[1,.5],swap:!0}];for(const{center:x,radius:p,swap:v}of m){e.disable(e.SCISSOR_TEST),e.clearBufferfv(e.COLOR,0,[0,0,0,0]),e.enable(e.SCISSOR_TEST),e.uniform4f(c.loc.get("uProbe"),x[0],x[1],p[0],p[1]),e.uniform1f(c.loc.get("uSwapXY"),Number(v));const b=new Uint8Array(l.w*l.h);for(const w of h){const[E,y,g,A]=w;e.uniform4f(c.loc.get("uPointBox"),E,y,E+g,y+A),e.scissor(E+1,y+1,g,A),e.drawArrays(e.POINTS,0,2);const T=en(a,r,x,p,v,w);if(T)for(let R=y;R<y+A;R++)for(let M=E;M<E+g;M++)Math.abs(M+.5-T.x.mid)<T.size/2&&Math.abs(R+.5-T.y.mid)<T.size/2&&(b[(R+1)*l.w+M+1]=1)}e.readPixels(0,0,l.w,l.h,e.RGBA,u?e.HALF_FLOAT:e.FLOAT,f);for(let w=0;w<b.length;w++)for(let E=0;E<4;E++)if(f[w*4+E]!==(b[w]?d[E]:0))throw new Error(`RGBA16F point probe mismatch (pixel ${w}, channel ${E}, transposed ${Number(v)})`)}}finally{e.bindBuffer(e.PIXEL_PACK_BUFFER,o),e.scissor(n[0],n[1],n[2],n[3]),e.disable(e.SCISSOR_TEST),e.disable(e.BLEND),l&&i.deleteTarget(l),i.deleteProgram(c?.prog)}return i.program("zoneCurtainAtlasPoints",Kr,Qr)}const an=`
bool invalidTap = false;
vec4 checkedLod(sampler2D tex, vec2 uv, float lod) {
  ivec2 size = textureSize(tex,0), base = ivec2(floor(uv*vec2(size)-0.5));
  ivec2 hi = size-ivec2(1), lo = ivec2(0);
  if (texelFetch(tex,clamp(base,lo,hi),0).a < 0.0 ||
      texelFetch(tex,clamp(base+ivec2(1,0),lo,hi),0).a < 0.0 ||
      texelFetch(tex,clamp(base+ivec2(0,1),lo,hi),0).a < 0.0 ||
      texelFetch(tex,clamp(base+ivec2(1),lo,hi),0).a < 0.0) invalidTap = true;
  return textureLod(tex,uv,lod);
}
`;function rn(){const i=Ci,t=i.indexOf("vec4 bil("),e=i.lastIndexOf("void main()"),s=i.indexOf("vec4 m = mapsAt(",e),a=i.indexOf(";",s);if(t<0||e<t||s<e||a<s)throw Error("cannot locate the fixed-atlas sampling code");return i.slice(0,t)+an+i.slice(t,e).replaceAll("textureLod(","checkedLod(")+i.slice(e,a+1)+`
  o = vec4(0.0,0.0,0.0,invalidTap ? m.w : 0.0);
}`}const Ct=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function Es(i,t,e=0){let s=i;const a=[[0,0,1],...[t.r,t.up].flatMap(r=>[-1,1].map(n=>t.f.map((o,l)=>(1+e)*o+n*r[l])))];for(const r of a){if(!s.length)break;const n=[];let o=s.at(-1),l=Ct(r,o)+1e-6;for(const c of s){const h=Ct(r,c)+1e-6;l>=0!=h>=0&&n.push(o.map((u,f)=>u+(c[f]-u)*l/(l-h))),h>=0&&n.push(c),o=c,l=h}s=n}return s}function ys(i,t,e,s){const{x0:a=0,y0:r=0,w:n,h:o}=e;let l=n,c=0,h=o,u=0;for(const p of i){const v=Ct(p,t.f)*t.tanH,b=(1+Ct(p,s?t.up:t.r)/v)*n/2,w=(1+Ct(p,s?t.r:t.up)/v)*o/2;l=Math.min(l,b),c=Math.max(c,b),h=Math.min(h,w),u=Math.max(u,w)}const f=Math.max(0,Math.floor(l)-3),d=Math.min(n,Math.ceil(c)+3),m=Math.max(0,Math.floor(h)-3),x=Math.min(o,Math.ceil(u)+3);return[a+f,r+m,d-f,x-m]}function gs(i,t,[e,s,a,r],n){if(a<=0||r<=0||a===t.w&&r===t.h)return[];const{x0:o=0,y0:l=0}=t,c=(h,u,f,d)=>{const m=(2*Math.max(0,u-1)/d-1)*i.tanH,x=(2*Math.min(d,u+f+1)/d-1)*i.tanH;return[h.map((p,v)=>p-m*i.f[v]),h.map((p,v)=>x*i.f[v]-p)]};return[...c(n?i.up:i.r,e-o,a,t.w),...c(n?i.r:i.up,s-l,r,t.h)]}const gt=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2];function Ts(i,t){const e=[0,1].map(r=>[Math.max(-i.radius,i.origin[r]-i.pitch),Math.min(i.radius,i.origin[r]+i.size[r]*i.pitch)]);if(!(i.focal>0&&i.pitch>0&&i.radius>0))return null;if(e.some(([r,n])=>n<r))return[];const s=i.focal*Math.tan(t*Math.PI/180)*(1+(i.radius/i.focal)**2),a=[];for(const[r,n]of[[0,0],[1,0],[1,1],[0,1]]){const o=(e[0][r]+(r?s:-s))/i.focal,l=(e[1][n]+(n?s:-s))/i.focal,c=[0,1,2].map(f=>i.point[f]*o+i.point[3+f]*l+i.point[6+f]);if(!(c[2]>1e-5))return null;const h=[0,1,2].map(f=>i.sky[0][f]*c[0]+i.sky[1][f]*c[1]+i.sky[2][f]*c[2]),u=[gt(h,i.horizon[0]),gt(h,i.horizon[1]),gt(h,i.horizon[2])];if(!u.every(Number.isFinite))return null;a.push(u)}return a}function As(i,t){const e=i.map((a,r)=>{const n=Ne(r,a.size),o=De(r,a.size/4);if(!t)return{core:[n.x0,n.y0,n.w,n.h],env:[o.x0,o.y0,o.w,o.h]};const l=r===1||r===3,c=Es(t,a),h=l?c:Es(t,a,1/(1-gi)-1);if(!h.length)return null;const u=h.map(f=>{const d=gt(f,a.f),m=Math.max(-1,Math.min(1,gt(f,a.r)/d)),x=Math.max(-1,Math.min(1,gt(f,a.up)/d));return a.f.map((p,v)=>p+m*a.r[v]+x*a.up[v])});return{core:c.length?ys(c,a,n,!1):[n.x0,n.y0,0,0],env:ys(u,a,o,l)}});if(!t)return e;const s=e.map(a=>a&&{...a});for(const a of["core","env"]){const r=i.map((n,o)=>a==="core"?Ne(o,n.size):De(o,n.size/4));e.forEach((n,o)=>{const l=n?.[a];if(!l||!l[2]||!l[3])return;const[c,h,u,f]=l,d=r[o],m=c-(c===d.x0?3:0),x=c+u+(c+u===d.x0+d.w?3:0),p=h-(h===d.y0?3:0),v=h+f+(h+f===d.y0+d.h?3:0);r.forEach((b,w)=>{if(w===o)return;const E=Math.max(m,b.x0),y=Math.min(x,b.x0+b.w),g=Math.max(p,b.y0),A=Math.min(v,b.y0+b.h);if(y<=E||A<=g)return;const T=s[w]??={core:Et(),env:Et()};T[a]=Oe(T[a],[E,g,y-E,A-g])})})}return s}function Ie(i,t){return!t[2]||!t[3]||i[0]<=t[0]&&i[1]<=t[1]&&i[0]+i[2]>=t[0]+t[2]&&i[1]+i[3]>=t[1]+t[3]}function Ni(i,t){return t.every((e,s)=>{const a=i[s];return!e||!!a&&Ie(a.core,e.core)&&Ie(a.env,e.env)})}const Et=()=>[0,0,0,0];function Oe(i,t){if(!i[2]||!i[3])return t;if(!t[2]||!t[3])return i;const e=Math.min(i[0],t[0]),s=Math.min(i[1],t[1]);return[e,s,Math.max(i[0]+i[2],t[0]+t[2])-e,Math.max(i[1]+i[3],t[1]+t[3])-s]}function Rs(i,t){if(Ie(i,t))return[];if(!i[2]||!i[3])return[t];const[e,s,a,r]=t,[n,o,l,c]=i;return[[e,s,a,o-s],[e,o+c,a,s+r-o-c],[e,o,n-e,c],[n+l,o,e+a-n-l,c]].filter(u=>u[2]>0&&u[3]>0)}function Di(i,t){const e=[];return{next:i.map((a,r)=>{const n=t[r],o=[];if(e.push(o),!n)return a;const l=a??{core:Et(),env:Et()},c=Oe(l.core,n.core),h=Oe(l.env,n.env),u=Rs(l.core,c),f=Rs(l.env,h);for(let d=0;d<Math.max(u.length,f.length);d++)o.push({core:u[d]??Et(),env:f[d]??Et()});return{core:c,env:h}}),strips:e}}function nn(i,t){if(!t)return null;const e=Ts(t,0),s=Ts(t,6);if(!e||!s)return null;const a=As(i,e),r=As(i,s),n=Ni(r,a)?r:Di(r,a).next;return{required:a,reserve:n}}const on=1e4,ln=15e3,cn=250;class hn{lastFrame=null;activeMs=0;stateSince=null;tableSince=null;listening=!1;visibility=typeof document>"u"?null:document;resetFrame=()=>{this.lastFrame=null};waitForStates(){this.stateSince=this.activeMs,this.listen()}stateArrived(t){this.stateSince!==null&&(this.stateSince=t?null:this.activeMs,this.stopIfDone())}waitForTables(){this.tableSince=this.activeMs,this.listen()}tablesArrived(){this.tableSince=null,this.stopIfDone()}stalled(){if(!this.listening)return null;if(this.visibility?.hidden)return this.resetFrame(),null;const t=performance.now();return this.lastFrame!==null&&(this.activeMs+=Math.max(0,Math.min(cn,t-this.lastFrame))),this.lastFrame=t,this.stateSince!==null&&this.activeMs-this.stateSince>=on?"zoneCurtainStateWorker: no progress towards first four states":this.tableSince!==null&&this.activeMs-this.tableSince>=ln?"zoneCurtainTableWorker: no tables received":null}dispose(){this.stateSince=this.tableSince=null,this.stopIfDone()}listen(){this.listening||(this.listening=!0,this.visibility?.addEventListener("visibilitychange",this.resetFrame))}stopIfDone(){!this.listening||this.stateSince!==null||this.tableSince!==null||(this.listening=!1,this.resetFrame(),this.visibility?.removeEventListener("visibilitychange",this.resetFrame))}}class un{clock=null;shown=null;advance(t,e,s,a,r){const n=this.clock;if(this.clock=t,s===null||(this.shown??=e??s,n===null||t<=n||e===null))return;let o=(s-e)/Math.max(1,a);if(r!==void 0&&o>2.05*r){const l=Math.min(t-n,1.5*r),c=.15*(t-this.shown-l);o=l+Math.max(-.25*l,Math.min(.25*l,c))}this.shown=Math.min(s,this.shown+o)}alpha(t,e){return e>t&&this.shown!==null?Math.min(1,Math.max(0,(this.shown-t)/(e-t))):0}mayRotate(t){return t===null||this.shown!==null&&this.shown>=t-1e-8}}function fn(i,t,e,s,a){const r=i+2*t,n=a===null?r:Math.max(a+t/4,Math.min(a+2*t,r)),o=Math.max(e,n);return a!==null&&Math.min(s,o)<=a+1e-8?null:o}const dn=750,mn=30,pn=32,vn=8,xn=3e3;function bn(i){const t=new URLSearchParams(i).get("zoneAtlasNative");return t==="1"?1:t==="2"?2:t==="4"?4:t==="8"?8:null}function wn(i,t,e){if(t>=i)return 1;const s=Math.floor(t*e/i);return Math.ceil(i*(s+1)/e)-t}class En{interval=1;fps=null;displayPerNative=1;start=null;last=null;changedAt=-1/0;frames=0;nativeGap=null;slowWindows=0;fastWindows=0;suspend(){this.start=this.last=this.fps=null,this.nativeGap=null,this.frames=this.slowWindows=this.fastWindows=0}presented(t,e){if(this.last!==null&&t<=this.last)return;if(this.nativeGap!==null&&this.nativeGap++,e&&(this.nativeGap!==null&&(this.displayPerNative+=.5*(Math.min(3,this.nativeGap)-this.displayPerNative)),this.nativeGap=0),this.start===null||this.last===null){this.start=this.last=t;return}this.last=t,this.frames++;const s=t-this.start;if(s<dn)return;const a=this.fps=1e3*this.frames/s;if(a<mn-1e-6)this.fastWindows=0,++this.slowWindows>=2&&(this.interval<vn&&(this.interval*=2,this.changedAt=t),this.slowWindows=0);else{this.slowWindows=0;const r=this.interval>1&&a>=pn;this.fastWindows=r?this.fastWindows+1:0,this.fastWindows>=3&&t-this.changedAt>=xn&&(this.interval/=2,this.changedAt=t,this.fastWindows=0)}this.start=t,this.frames=0}batchesPerNative(t){const e=Math.max(1,Math.floor(this.interval/this.displayPerNative+1e-6));return Math.ceil(t/e)}}const Li=[8,12,16,24],Ss=2.6,yn=.75,Ms=3,gn=16,Tn=6,An=40,_s=55,Rn=40,Fs=(i=Li[0])=>({n:i,down:0,changes:0});function ks(i){if(i.length<Tn)return null;const t=[...i].sort((e,s)=>e-s);return t[t.length>>1]}function Sn(i,t,e){const s=Li,a=s.indexOf(i.n);if(a<0||t===null)return i;const r=c=>({n:c,down:0,changes:i.changes+(c!==i.n?1:0)});if(t!==void 0){const c=f=>s.find(d=>t/d<=f)??s[s.length-1],h=c(Ss),u=c(Ss*yn);return h>i.n?r(h):u<i.n?i.down+1>=Ms?r(s[a-1]):{...i,down:i.down+1}:i.down?{...i,down:0}:i}if(e>1/An&&a<s.length-1)return{...r(s[a+1]),cool:Rn};const n=i.cool??0,o=Math.max(0,n-1),l=c=>n?{...c,cool:o}:c;return n>0&&e<1/_s?{...i,down:0,cool:o}:e<1/_s&&a>0?i.down+1>=Ms?r(s[a-1]):l({...i,down:i.down+1}):i.down||n?l({...i,down:0}):i}const Mn=12,_n=1.6,Fn=.25,kn=.3,Cn=.22,Bn=1.5;function _t(i,t){const e=i.axis[0]*t.axis[0]+i.axis[1]*t.axis[1]+i.axis[2]*t.axis[2],s=Math.min(i.radiusDeg,t.radiusDeg),a=.15*s*Math.PI/180;return e>=Math.cos(a)&&Math.abs(i.radiusDeg-t.radiusDeg)<.05*s}function Pn(i,t,e){return i?_t(i,t)?i:{...t,fastUntil:e+Bn}:{...t,fastUntil:-1/0}}const Ii=Math.LN2/.4;function Nn(i,t,e,s,a=Mn,r=_n){const n=Math.max(0,s-i.t),o=-Math.expm1(-n/a),l=Math.exp(-n/Fn),c=Math.exp(Ii*n),h=(u,f)=>{if(!(f>0)||!(u>0))return Math.max(0,f);const d=u+o*(f-u),m=f*r,x=f/r,p=d>m?m+(d-m)*l:d<x?x-(x-d)*l:d;return Math.min(u*c,Math.max(u/c,p))};return{t:s,mean:h(i.mean,t),peak:h(i.peak,e)}}function Cs(i,t,e,s,a=Cn){const r=Math.max(0,s-i.t),n=-Math.expm1(-r/a),o=Math.exp(Ii*r),l=(c,h)=>{const u=.5*h,f=c+n*(h-c);return Math.min((c+u)*o-u,Math.max((c+u)/o-u,f))};return{t:s,mean:l(i.mean,t),peak:l(i.peak,e)}}const Bs=.05,Dn=32,Ps=.12,Ln=.2;function In(i,t,e,s){if(!i||e<i.t||e-i.t>2)return{t:e,target:t,shown:t};const a=e-i.t;if(!s)return{t:e,target:t,shown:t+(i.shown-i.target)*Math.exp(-a/Ln)};const r=Math.min(t+Bs,Math.max(t-Bs,i.shown)),n=i.shown-Math.expm1(-a/Dn)*(r-i.shown),o=Math.min(t+Ps,Math.max(t-Ps,n));return{t:e,target:t,shown:o}}const Te=48,On=6;function zn(i,t,e,s,a,r,n){const o=Math.max(...i.map(u=>u.n)),l=s.map(()=>[]),c=s.map((u,f)=>{const d=u.tanH*(1+r),m=[u.r,u.up].flatMap(p=>[-1,1].map(v=>u.f.map((b,w)=>d*b+v*p[w]))),x=n?.[f];return x?[...m,...x]:m}),h=e.reduce((u,f)=>u+Math.max(0,-f),0);for(let u=0;u<o;u+=Te){const f=u/Te*On;let d=1/0,m=-1/0,x=1/0,p=-1/0,v=0,b=0;for(const _ of t)f>=_.length||(d=Math.min(d,_[f]),m=Math.max(m,_[f+1]),x=Math.min(x,_[f+2]),p=Math.max(p,_[f+3]),v=Math.max(v,_[f+4]),b=Math.max(b,_[f+5]));if(d>m)continue;const w=(m-d)*h,E=(p-x)*h;d-=w,m+=w,x-=E+(wt-Z)*X,p+=E-(tt-Z)*X;const y=Math.max(d*d,m*m)+Math.max(x*x,p*p),g=y/(U*U),A=(1+tt/U)*(1-g/6),T=1+wt/U,R=T*a*Math.sqrt(1+h)*(Math.sqrt(v)+Math.sqrt(b))+4,M=[Math.min(A*d,T*d)-R,Math.min(A*x,T*x)-R,tt-(U+wt)*g/2-R],S=[Math.max(A*m,T*m)+R,Math.max(A*p,T*p)+R,wt+R];for(let _=0;_<c.length;_++){if(g<=.0625&&c[_].some(([At,zt,ft])=>At*(At<0?M[0]:S[0])+zt*(zt<0?M[1]:S[1])+ft*(ft<0?M[2]:S[2])<0))continue;const F=l[_],C=F[F.length-1],B=Math.min(Te,o-u);C&&C[0]+C[1]===u?F[F.length-1]=[C[0],C[1]+B]:F.push([u,B])}}return l}const Ns=.32,Un=4,ae=4,Xn=8,Wn=8,Gn=i=>[{set:"core",tgt:"core",tab:0,pulse:1},{set:"env",tgt:"env",tab:i,pulse:1},{set:"glow",tgt:"env",tab:i,pulse:0}],Ds=new Float32Array([0,0,1,0,0,1,1,1]);function qn(i,t){const e=i.createProgram(),s=!!i.getExtension("KHR_parallel_shader_compile");t.programs.add(e);const a=[[i.VERTEX_SHADER,Dr],[i.FRAGMENT_SHADER,Nr]].map(([h,u])=>{const f=i.createShader(h);return i.shaderSource(f,u),i.compileShader(f),i.attachShader(e,f),{s:f}});i.transformFeedbackVaryings(e,Ot,i.INTERLEAVED_ATTRIBS),i.linkProgram(e);let r=!1,n=null;const o=()=>!s||i.getProgramParameter(e,37297)===!0;t.deferred.set(e,{shaders:a,ready:o});const l=()=>{if(t.deferred.has(e))try{for(const{s:h}of a)if(!i.getShaderParameter(h,i.COMPILE_STATUS))throw new Error(`zoneCurtainExpand compile: ${i.getShaderInfoLog(h)}`);if(!i.getProgramParameter(e,i.LINK_STATUS))throw new Error(`zoneCurtainExpand link: ${i.getProgramInfoLog(e)}`);r=!0}catch(h){n=h instanceof Error?h:new Error(String(h))}finally{for(const{s:h}of a)i.getAttachedShaders(e)?.includes(h)&&i.detachShader(e,h),i.deleteShader(h);a.length=0,t.deferred.delete(e)}},c=new Map;return{prog:e,loc:{get:h=>(c.has(h)||c.set(h,i.getUniformLocation(e,h)),c.get(h))},done:()=>r||n!==null||t.deferred.has(e)&&o(),check:()=>{if(l(),n)throw n}}}class Hn{debugRedOff=!1;pX=null;pR=null;debugAtlasCull=!0;debugAtlasPixelPadding=!0;res=null;scene=null;tables=null;windowMass=null;ring=[];cap={core:0,env:0,glow:0};pRed=null;redTex=null;progQueue=[];expandInputs=new Map;vaoR=null;vaoD=null;quad=null;tfo=null;out=null;kTex=null;ptPool=[];accFmt=0;trash=[];wx=null;atlasSlots={kept:0,all:0,faces:[0,0,0,0,0]};selectAccumulation(t,e){if(!t.getExtension("EXT_color_buffer_float"))throw new Error("EXT_color_buffer_float missing");this.accFmt=qe(e||!!t.getExtension("EXT_float_blend"))==="rgba32f"?t.RGBA32F:t.RGBA16F,this.stats.target=this.accFmt===t.RGBA32F?"rgba32f":"rgba16f"}rasterProgramRequests(t,e){return[()=>{this.pX=qn(t,e)},()=>{this.pR=e.programDeferred("zoneCurtainRaster",Ai,this.fastAtlasBake?Lr:Si)},()=>{this.pRed=e.programDeferred("zoneCurtainRed",k,Ir)}]}askPrograms(t){for(let e=0;e<t&&this.progQueue.length;e++)this.progQueue.shift()()}initRasterObjects(t,e){t.activeTexture(t.TEXTURE15),this.redTex=e.texture(Zt,1,t.RG32F,t.RG,t.FLOAT,new Float32Array(2*Zt)),t.activeTexture(t.TEXTURE0),this.vaoR=t.createVertexArray(),this.vaoD=t.createVertexArray();for(const a of[this.vaoR,this.vaoD])e.vaos.add(a);this.quad=t.createBuffer(),e.buffers.add(this.quad),e.recordBuffer(this.quad,Ds.byteLength),t.bindVertexArray(this.vaoR),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.bufferData(t.ARRAY_BUFFER,Ds,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);for(let a=1;a<=Ot.length;a++)t.enableVertexAttribArray(a),t.vertexAttribDivisor(a,1);for(const a of $){const r=t.createVertexArray();e.vaos.add(r),t.bindVertexArray(r);for(let n=0;n<12;n++)t.enableVertexAttribArray(n);this.expandInputs.set(a,{vao:r,buffers:[]})}t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),this.tfo=t.createTransformFeedback();const s=t.createBuffer();e.buffers.add(s),this.out={buf:s,cap:0},t.activeTexture(t.TEXTURE15),this.kTex=e.texture(9,N,t.RG32F,t.RG,t.FLOAT,or(9)),t.activeTexture(t.TEXTURE0)}uploadState(t,e){const s=this.res,a={},r={};for(const n of $)this.grow(t,n,e.sets[n].n),r[n]=e.sets[n].n;for(const n of $){const o=t.createBuffer();s.buffers.add(o),t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,Math.max(1,this.cap[n])*Q*4,t.DYNAMIC_DRAW),s.recordBuffer(o,Math.max(1,this.cap[n])*Q*4),r[n]&&t.bufferSubData(t.ARRAY_BUFFER,0,e.sets[n].data,0,r[n]*Q),this.stats.uploadBytes+=r[n]*Q*4,a[n]=o}t.bindBuffer(t.ARRAY_BUFFER,null),this.ring.push({t:e.t,k:e.k,n:r,buf:a,msg:e}),this.stats.states++,this.stats.first.state??=performance.now(),this.ring.length===4&&(this.stats.first.statesReady??=performance.now()),e.wx&&(this.wx=e.wx);for(const n of $)this.stats.slots[n]=Math.max(this.stats.slots[n],r[n])}grow(t,e,s){if(s<=this.cap[e])return;const a=Math.max(4096,Math.ceil(s*1.5/1024)*1024),r=this.res,n=[];for(const o of this.ring){const l=t.createBuffer();r.buffers.add(l),t.bindBuffer(t.COPY_WRITE_BUFFER,l),t.bufferData(t.COPY_WRITE_BUFFER,a*Q*4,t.DYNAMIC_DRAW),r.recordBuffer(l,a*Q*4),o.n[e]&&(t.bindBuffer(t.COPY_READ_BUFFER,o.buf[e]),t.copyBufferSubData(t.COPY_READ_BUFFER,t.COPY_WRITE_BUFFER,0,0,o.n[e]*Q*4)),n.push(o.buf[e]),o.buf[e]=l}n.length&&this.defer(()=>{for(const o of n)r.deleteBuffer(o)}),t.bindBuffer(t.COPY_READ_BUFFER,null),t.bindBuffer(t.COPY_WRITE_BUFFER,null),this.cap[e]=a}defer(t){this.trash.push(t)}flush(){if(this.trash.length)for(const t of this.trash.splice(0))t()}tablesFor(t,e){return this.tables}tableTextures(t,e){const s=this.res;t.activeTexture(t.TEXTURE15);try{return e.map(a=>{const r=s.texture(a.meta.tiledW,a.meta.tiledH,t.RGBA16F,t.RGBA,t.HALF_FLOAT,a.half);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR);const n=s.texture(a.coefW,a.coefH,t.RGBA32F,t.RGBA,t.FLOAT,a.coef);return{meta:a.meta,tex:r,coef:n}})}finally{t.activeTexture(t.TEXTURE0)}}uploadTables(t,e){const s=this.res,a=e[0]?.windowMass;if(this.fastAtlasBake&&(!a||a.length!==2*te*ee))throw new Error("invalid atlas window mass texture");const{tables:r,windowMass:n}=s.transaction(()=>{const o=this.tableTextures(t,e);let l=this.windowMass;if(a&&!l){t.activeTexture(t.TEXTURE15);try{l=s.texture(te,ee,t.RG16F,t.RG,t.HALF_FLOAT,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR)}finally{t.activeTexture(t.TEXTURE0)}}return{tables:o,windowMass:l}});this.tables=r,this.windowMass=n,this.stats.tableLayers=e.map(o=>o.meta.layers),this.stats.first.tables??=performance.now()}ptTexOf(t,e){let s=this.ptPool.find(n=>n.job===e);if(s)return s.tex;const a=this.res;t.activeTexture(t.TEXTURE15),this.ptPool.length<3?(s={tex:a.texture(Ei,3,t.RGBA32F,t.RGBA,t.FLOAT,null),job:null},this.ptPool.push(s)):(s=this.ptPool.shift(),this.ptPool.push(s));const r=e.pt;return t.bindTexture(t.TEXTURE_2D,s.tex),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.texSubImage2D(t.TEXTURE_2D,0,0,0,r.n,3,t.RGBA,t.FLOAT,r.data),t.activeTexture(t.TEXTURE0),s.job=e,s.tex}cullAtlas(t,e,s){const a=e.X.S;if(!this.debugAtlasCull||a.some(o=>!o.msg.bounds))return;const r={},n=this.atlasSlots;n.faces.fill(0),n.all=0;for(const o of $){const l=a.map(f=>f.msg.sets[o]),c=Math.max(...l.map(f=>f.n)),h=o==="core"?"core":"env",u=zn(l,a.map(f=>f.msg.bounds[o]),e.X.w,t.cube,this.opt.cut,2/(h==="core"?t.n/2:t.n/ae),s?.[h]);for(let f=0;f<u.length;f++)for(const[,d]of u[f])n.faces[f]=n.faces[f]+d;n.all+=c*u.length,r[o]=u}n.kept=n.faces.reduce((o,l)=>o+l,0),e.spans=r}newWideMap(t,e=!1){const s=this.res,a=s.gl,r=t[0].size;a.activeTexture(a.TEXTURE15);const n=r/(e?ae:2),o=e?a.RGBA16F:this.accFmt,l=s.target(5*r,r,o,a.RGBA),c=e?s.target(10*n,2*n,o,a.RGBA):s.target(5*n,n,o,a.RGBA),h={cam:t[0],n:r,core:l,env:c,T:0,kR:0,reading:null,readKey:"",gen:0,red:null,cube:t,filtered:e};if(e)for(const{tex:u}of[l,c])a.bindTexture(a.TEXTURE_2D,u),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR);return a.activeTexture(a.TEXTURE0),h}faceOf(t,e){const s=t.n,a=t.env.h,r={...t.core,...t.filtered?Ne(e,s):{w:s,h:s,x0:e*s}},n={...t.env,...t.filtered?De(e,a/2):{w:a,h:a,x0:e*a}};return{...t,faceIndex:e,cam:t.cube[e],core:r,env:n}}delMap(t){t.gen++;const e=this.res;e&&(e.deleteTarget(t.core),t.env.fbo!==t.core.fbo&&e.deleteTarget(t.env))}clearMap(t,e){e.reading=null,e.readKey="",e.gen++,t.disable(t.SCISSOR_TEST);for(const s of e.core.fbo===e.env.fbo?[e.core]:[e.core,e.env])t.bindFramebuffer(t.FRAMEBUFFER,s.fbo),t.viewport(0,0,s.w,s.h),t.clearBufferfv(t.COLOR,0,[0,0,0,0])}drawRed(t,e,s){e.red=s.red;const a=this.pRed;if(!a||!this.redTex||!s.red||this.debugRedOff)return;const r=Zt,n=new Float32Array(2*r);for(let l=0;l<r;l++)n[2*l]=s.red.A[l],n[2*l+1]=s.red.Y[l];t.activeTexture(t.TEXTURE15),t.bindTexture(t.TEXTURE_2D,this.redTex),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.texSubImage2D(t.TEXTURE_2D,0,0,0,r,1,t.RG,t.FLOAT,n),t.useProgram(a.prog),t.bindVertexArray(this.vaoD),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.blendEquation(t.FUNC_ADD),t.colorMask(!1,!1,!0,!1);const o=l=>a.loc.get(l);t.uniform2f(o("uObs"),0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.redTex),t.uniform1i(o("uLine"),0),t.bindFramebuffer(t.FRAMEBUFFER,e.env.fbo);for(const l of e.cube?e.cube.map((c,h)=>this.faceOf(e,h)):[e]){const c=l.cam,h=l.env,u=h.x0??0,f=h.y0??0;t.viewport(u,f,h.w,h.h),l.meterCrop&&(t.enable(t.SCISSOR_TEST),t.scissor(...l.meterCrop.env)),t.uniform3fv(o("uF"),c.f),t.uniform3fv(o("uR"),c.r),t.uniform3fv(o("uU"),c.up),t.uniform1f(o("uTanH"),c.tanH),t.uniform2f(o("uRasterSize"),h.w,h.h),t.uniform1f(o("uSwapXY"),h.w>h.h?1:0),t.uniform1f(o("uOff"),u),t.uniform1f(o("uYOff"),f),t.drawArrays(t.TRIANGLES,0,3)}t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),t.bindVertexArray(null),e.meterCrop&&t.disable(t.SCISSOR_TEST),this.stats.redPasses++}drawSlice(t,e,s,a,r){let n=[];for(const o of e.cube?e.cube.map((l,c)=>this.faceOf(e,c)):[e])n=this.drawFaceSlice(t,o,s,a,r);return n}segmentRanges(t,e,s,a){return e.faceIndex!==void 0&&a?.spans?a.spans[t][e.faceIndex]:[[0,Math.max(...s.S.map(r=>r.n[t]))]]}drawFaceSlice(t,e,s,a,r){const n=this.expandSlice(t,s.X,a,r,e,s);return this.rasterSlice(t,e,n,s),n}groups(t=this.tables){return Gn(t.length>1?1:0)}rasterProgram(t){return this.pR}bindSegmentView(t,e,s,a,r,n,o,l){const c=s.cam,h=f=>e.loc.get(f);t.uniform3fv(h("uF"),c.f),t.uniform3fv(h("uR"),c.r),t.uniform3fv(h("uU"),c.up),t.uniform1f(h("uTanH"),c.tanH),t.uniform4fv(h("uCW"),Float32Array.from(a.w)),t.uniform1f(h("uU2"),a.u2),t.uniform1f(h("uWC"),a.wc),t.uniform1f(h("uSlice"),r),t.uniform1f(h("uNS"),n),t.uniform1f(h("uCutB"),this.opt.cut),t.uniform1f(h("uObsX"),0),t.uniform1f(h("uTightBounds"),s.filtered?1:0);const u=o?.pt??null;if(u){const f=this.ptTexOf(t,o);t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,f)}else l&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.kTex));t.uniform1i(h("uPT"),3),t.uniform4f(h("uPTD"),u?.x0??0,u?.dx??1,u?.n??1,u?1:0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,this.kTex),t.uniform1i(h("uK"),1)}bindSegmentGroup(t,e,s,a,r,n){const o=n.meta,l=d=>e.loc.get(d),{w:c,h}=s[r.tgt],u=r.tgt==="env"&&c>h;t.uniform1f(l("uPx"),2/Math.min(c,h)),s.filtered&&this.debugAtlasPixelPadding?t.uniform2f(l("uAtlasPixel"),2/(u?h:c),2/(u?c:h)):t.uniform2f(l("uAtlasPixel"),0,0),t.uniform1f(l("uB"),o.B),t.uniform1f(l("uBW"),o.bandW),t.uniform1f(l("uNG"),o.ngroup),t.uniform1f(l("uGR"),o.groupRows),t.uniform1f(l("uNL"),o.nl),t.uniform1f(l("uPulse"),r.pulse),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,n.coef),t.uniform1i(l("uCoef"),2);const f=this.expandInputs.get(r.set);t.bindVertexArray(f.vao),a.S.forEach((d,m)=>{const x=d.buf[r.set];if(f.buffers[m]!==x){t.bindBuffer(t.ARRAY_BUFFER,x);for(let p=0;p<3;p++)t.vertexAttribPointer(3*m+p,4,t.FLOAT,!1,Q*4,16*p);f.buffers[m]=x}}),t.bindBuffer(t.ARRAY_BUFFER,null)}expandSlice(t,e,s,a,r,n=null){const o=this.tablesFor(t,!!r.filtered),l=this.pX,c=this.out,h=this.groups(o),u=h.map(p=>this.segmentRanges(p.set,r,e,n)),f=u.map(p=>p.reduce((v,[,b])=>v+b,0)),d=h.reduce((p,v,b)=>p+Math.ceil(o[v.tab].meta.B/a)*f[b],0);if(!d)return this.stats.segsLastSlice=0,[];d*J*4>c.cap&&(c.cap=Math.ceil(d*J*4*1.25),t.bindBuffer(t.ARRAY_BUFFER,c.buf),t.bufferData(t.ARRAY_BUFFER,c.cap,t.DYNAMIC_COPY),this.res.recordBuffer(c.buf,c.cap),t.bindBuffer(t.ARRAY_BUFFER,null)),t.useProgram(l.prog),t.enable(t.RASTERIZER_DISCARD),this.bindSegmentView(t,l,r,e,s,a,n,!1),t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,this.tfo),d&&(t.bindBufferRange(t.TRANSFORM_FEEDBACK_BUFFER,0,c.buf,0,d*J*4),t.beginTransformFeedback(t.POINTS));const m=[];let x=0;for(const[p,v]of h.entries()){const b=o[v.tab],w=b.meta,E=Math.ceil(w.B/a),y=f[p];if(!y){m.push({tgt:v.tgt,tab:v.tab,pulse:v.pulse,first:x,count:0});continue}this.bindSegmentGroup(t,l,r,e,v,b),n?.bake&&(n.bake.calls+=E*u[p].length,n.bake.vertices+=E*y);for(let g=0;g<E;g++){t.vertexAttrib1f(12,g);for(const[A,T]of u[p])t.drawArrays(t.POINTS,A,T)}m.push({tgt:v.tgt,tab:v.tab,pulse:v.pulse,first:x,count:E*y}),x+=E*y}return d&&t.endTransformFeedback(),t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER,0,null),t.bindTransformFeedback(t.TRANSFORM_FEEDBACK,null),t.disable(t.RASTERIZER_DISCARD),t.bindVertexArray(null),t.activeTexture(t.TEXTURE0),this.stats.segsLastSlice=x,m}rasterSlice(t,e,s,a){if(!s.length)return;const r=this.fastAtlasBake&&e.filtered,n=this.tablesFor(t,!!e.filtered),o=this.rasterProgram(r),l=e.cam,c=f=>o.loc.get(f);t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.useProgram(o.prog),t.bindVertexArray(this.vaoR),r&&this.res.bindTex(1,this.windowMass,o,"uWindowMass"),t.uniform3fv(c("uF"),l.f),t.uniform3fv(c("uR"),l.r),t.uniform3fv(c("uU"),l.up),t.uniform1f(c("uTanH"),l.tanH),t.uniform1f(c("uCut2"),this.opt.cut**2),t.uniform1f(c("uPInv"),1/($t[this.scene.level].pulse5?.sig??14)),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.blendEquation(t.FUNC_ADD);let h=null,u=-1;t.bindBuffer(t.ARRAY_BUFFER,this.out.buf);for(const f of s){if(!f.count)continue;const d=f.tgt==="env"?e.env:e.core;if(d!==h){d.fbo!==h?.fbo&&t.bindFramebuffer(t.FRAMEBUFFER,d.fbo),h=d;const m=d,x=m.x0??0,p=m.y0??0;t.viewport(x,p,d.w,d.h),t.uniform2f(c("uRasterSize"),d.w,d.h),t.uniform1f(c("uOff"),x),t.uniform1f(c("uYOff"),p),e.meterCrop&&(t.enable(t.SCISSOR_TEST),t.scissor(...e.meterCrop[f.tgt])),t.uniform1f(c("uSwapXY"),f.tgt==="env"&&d.w>d.h?1:0)}if(f.tab!==u){u=f.tab;const m=n[f.tab],x=m.meta;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m.tex),t.uniform1i(c("uTab"),0),t.uniform1f(c("uBW"),x.bandW),t.uniform1f(c("uN"),x.n),t.uniform4f(c("uTabD"),x.width,x.height,x.tilesX,x.tiledW),t.uniform1f(c("uTexH"),x.tiledH)}for(let m=0;m<Ot.length;m++)t.vertexAttribPointer(1+m,4,t.FLOAT,!1,J*4,(f.first*J+4*m)*4);t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,f.count)}t.bindBuffer(t.ARRAY_BUFFER,null),t.disable(t.BLEND),t.bindVertexArray(null),t.activeTexture(t.TEXTURE0),e.meterCrop&&t.disable(t.SCISSOR_TEST)}}const j=()=>ua&&!Ki("astra"),$n=6,Vn=bn(Pt()),Mt=null,Ae={N:8,dt:.25,margin:5,envBands:16,cut:4,mode:"cubic",maxMapSize:512,pitchDegMax:.25,fixedAtlas:!1},Yn=16,ze=3,W=6,Ls=16*W*ze,ot=(i,t)=>{i.push(t),i.length>600&&i.shift()};function Is(i,t,e){const s=i.msg.red,a=t.msg.red;if(!s||!a)return null;const r=s.A.length,n=new Float32Array(r),o=new Float32Array(r);for(let l=0;l<r;l++)n[l]=s.A[l]+(a.A[l]-s.A[l])*e,o[l]=s.Y[l]+(a.Y[l]-s.Y[l])*e;return{A:n,Y:o}}const Os=.5,Re=16,jn=2,Zn=300,Kn=.6,Qn=.12,zs=16,Jn=16,Us=64,pt=[.25,1/3,.5],to=.75,eo=.4,Xs=12,so=3e3,Se=()=>({A:null,B:null,acc:null,job:null,slice:0,rot:0,startedAt:0,blendFrames:null,nativeInterval:null,time:new un});let Me=null;const Ws=120,Gs=1e3,io=30,Oi=(i,t)=>({level:Math.min(3,Math.max(0,Math.round(i))),seed:t}),ao=(i,t)=>({...Oi(i,t),weather:{seed:t}});function ro(i,t,e,s,a){const r=[];for(let n=0;n<i.length;n+=$n){const o={t0:i[n],vz:i[n+1],amp:i[n+2],xc:i[n+3],w:i[n+4],lag:i[n+5]},l=Math.max(e,o.xc-2.8*o.w),c=Math.min(s,o.xc+2.8*o.w);c>=l&&[l,c,Math.min(c,Math.max(l,o.xc))].some(h=>{const u=t-(o.t0+(h-o.xc)*o.lag);return u>0&&70+o.vz*u<=420})&&r.push(o)}return r.sort((n,o)=>o.amp-n.amp),{events:r.slice(0,a),dropped:Math.max(0,r.length-a)}}const zi=[0,1,2,3,15];function xt(i){const t=a=>i.getParameter(a),e=t(i.ACTIVE_TEXTURE),s=zi.map(a=>(i.activeTexture(i.TEXTURE0+a),t(i.TEXTURE_BINDING_2D)));return i.activeTexture(e),{prog:t(i.CURRENT_PROGRAM),vao:t(i.VERTEX_ARRAY_BINDING),array:t(i.ARRAY_BUFFER_BINDING),copyRead:t(i.COPY_READ_BUFFER_BINDING),copyWrite:t(i.COPY_WRITE_BUFFER_BINDING),tfo:t(i.TRANSFORM_FEEDBACK_BINDING),tfBuffer:t(i.TRANSFORM_FEEDBACK_BUFFER_BINDING),discard:i.isEnabled(i.RASTERIZER_DISCARD),blend:i.isEnabled(i.BLEND),viewport:t(i.VIEWPORT),scissor:i.isEnabled(i.SCISSOR_TEST),drawFb:t(i.DRAW_FRAMEBUFFER_BINDING),readFb:t(i.READ_FRAMEBUFFER_BINDING),cull:i.isEnabled(i.CULL_FACE),depth:i.isEnabled(i.DEPTH_TEST),unpack:t(i.UNPACK_ALIGNMENT),unit:e,tex:s}}function bt(i,t){if(i.isContextLost()||!t.viewport)return;const e=(s,a)=>{a?i.enable(s):i.disable(s)};e(i.RASTERIZER_DISCARD,t.discard),i.bindTransformFeedback(i.TRANSFORM_FEEDBACK,t.tfo),i.bindBuffer(i.TRANSFORM_FEEDBACK_BUFFER,t.tfBuffer),i.bindVertexArray(t.vao),i.bindBuffer(i.ARRAY_BUFFER,t.array),i.bindBuffer(i.COPY_READ_BUFFER,t.copyRead),i.bindBuffer(i.COPY_WRITE_BUFFER,t.copyWrite),i.vertexAttrib4f(12,0,0,0,1),i.useProgram(t.prog),e(i.BLEND,t.blend),i.blendFunc(i.ONE,i.ONE),i.blendEquation(i.FUNC_ADD),e(i.CULL_FACE,t.cull),e(i.DEPTH_TEST,t.depth),e(i.SCISSOR_TEST,t.scissor),i.viewport(t.viewport[0],t.viewport[1],t.viewport[2],t.viewport[3]),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,t.drawFb),i.bindFramebuffer(i.READ_FRAMEBUFFER,t.readFb),i.pixelStorei(i.UNPACK_ALIGNMENT,t.unpack),zi.forEach((s,a)=>{i.activeTexture(i.TEXTURE0+s),i.bindTexture(i.TEXTURE_2D,t.tex[a]??null)}),i.activeTexture(t.unit)}function no(i,t,e){const s=performance.now(),a=c=>Number(i.getParameter(c)),r=i.getSupportedExtensions()??[],n=!!i.getExtension("EXT_color_buffer_float"),o=e||!!i.getExtension("EXT_float_blend"),l={colorBufferFloat:n,floatBlend:o,fence:typeof i.fenceSync=="function",maxTextureSize:a(i.MAX_TEXTURE_SIZE),maxVertexAttribs:a(i.MAX_VERTEX_ATTRIBS),maxTfInterleaved:a(i.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS),maxVertexTextureUnits:a(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureUnits:a(i.MAX_TEXTURE_IMAGE_UNITS),maxFragmentUniformVectors:a(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxVertexUniformVectors:a(i.MAX_VERTEX_UNIFORM_VECTORS),filterProbe:null,blendProbe:null,probeError:null,reason:null,target:qe(o),timerQuery:r.includes("EXT_disjoint_timer_query_webgl2"),floatLinear:r.includes("OES_texture_float_linear"),probeMs:0};if(vs({...l,filterProbe:.5,blendProbe:.5})===null){const c=xt(i),h=i.getParameter(i.PIXEL_PACK_BUFFER_BINDING);let u=null,f=null,d=null,m=null;try{i.activeTexture(i.TEXTURE15),u=t.texture(2,1,i.RGBA16F,i.RGBA,i.FLOAT,new Float32Array([0,0,0,0,1,1,1,1])),i.bindTexture(i.TEXTURE_2D,u),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),f=t.target(1,1,o?i.RGBA32F:i.RGBA16F,i.RGBA),d=t.program("zoneCurtainProbe",k,Or),m=i.createVertexArray(),i.bindVertexArray(m),i.useProgram(d.prog),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,u),i.uniform1i(d.loc.get("uT"),0),i.bindFramebuffer(i.FRAMEBUFFER,f.fbo),i.viewport(0,0,1,1),i.disable(i.SCISSOR_TEST),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.clearBufferfv(i.COLOR,0,[0,0,0,0]),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),i.blendEquation(i.FUNC_ADD),i.drawArrays(i.TRIANGLES,0,3),i.drawArrays(i.TRIANGLES,0,3);const x=new Float32Array(4);i.bindBuffer(i.PIXEL_PACK_BUFFER,null),i.readPixels(0,0,1,1,i.RGBA,i.FLOAT,x);const p=i.getError();p!==i.NO_ERROR&&(l.probeError=`GL error 0x${p.toString(16)}`),l.filterProbe=x[0]/2,l.blendProbe=x[1]}catch(x){l.probeError=(x instanceof Error?x.message:String(x)).split(`
`)[0].slice(0,200)}finally{m&&i.deleteVertexArray(m),d&&(i.deleteProgram(d.prog),t.programs.delete(d.prog)),f&&t.deleteTarget(f),u&&t.deleteTexture(u),bt(i,c),i.bindBuffer(i.PIXEL_PACK_BUFFER,h)}}return l.reason=vs(l),l.probeMs=performance.now()-s,l}class oo extends Hn{opt;caps=null;stats={frames:0,maps:0,misses:0,miss3:0,states:0,workerMs:[],uploadBytes:0,tablesMs:null,tableLayers:[],slots:{core:0,env:0,glow:0},segsLastSlice:0,eventsDropped:0,mainMs:[],glErrors:0,failed:null,target:"",stillFrames:0,restarts:0,composed:0,w:0,meterReads:0,meterBack:0,meterTimeouts:0,meterLatency:0,meterMs:[],meterN:0,meterSteps:[],collectMs:[],collectSteps:[],meterWorkerMs:[],redPasses:0,first:{made:typeof performance<"u"?performance.now():0,programs:null,linked:null,tables:null,state:null,statesReady:null,maps:null,metered:null,faded:null,tablesCached:!1},lostCalls:0,follow:{rate:0,wideMaps:0,wideFrames:0,wideMs:0,wideSize:0,wideMisses:0,fine:0,fineDropped:0,standingMaps:0},auto:{n:0,via:"",sliceMs:null,mapMs:null,changes:0},workerMsParts:[]};lost(t){return t.isContextLost()?(this.stats.lostCalls++,!0):!1}debugMeterN=null;meterIn=null;debugW=null;debugCompose=!0;debugFadeHold=!1;debugClassGain=null;debugRedSource=null;debugN=null;get nNow(){return this.nCur}nCur;autoN=Fs();wide=Se();astra=null;astraAttempt=!1;checkDark=!1;darkVerified=!1;astraDiameter=416;astraTier="desktop";linkDeadline=new Za;preparing=null;switchAstra(t){const e=this.astra,s=t.lite?"phone":this.astraTier,a=t.res;if(this.preparing&&this.preparing.sky.tier!==s&&(this.preparing.dispose(),this.preparing=null,Xt.delete(this)),e.tier===s)return;this.preparing??=new Ya(a,this.seed,s,e),Xt.add(this);const r=this.preparing.advance();if(!r)return;const n=[this.pX,this.pR,this.pRed];[this.pX,this.pR,this.pRed]=r,this.astra=this.preparing.sky,this.preparing=null,Xt.delete(this),this.defer(()=>{e.dispose();for(const o of n)a.deleteProgram(o?.prog)})}standSince=null;phi=0;phiAt=null;debugWide=!0;debugFine=!0;get atlasActive(){return this.opt.fixedAtlas&&this.debugN===null&&this.debugWide}debugAtlasReference=new URLSearchParams(Pt()).get("zoneAtlasBake")==="reference";get fastAtlasBake(){return this.opt.fixedAtlas&&!this.debugAtlasReference}get atlasBakeSlices(){return this.fastAtlasBake?Un:Wn}get demandEnabled(){return(Mt==="demand"||Mt==="demand-points")&&this.fastAtlasBake}demandGuard=new URLSearchParams(Pt()).get("zoneBakeGuard")==="1";demandRequest=null;demandEnds=new Map;demandRanges=new WeakMap;demandFaces=null;demandCheck=null;demandMask=null;demandStats={extensions:0,full:0,checked:0};setDemandView(t){if(!this.demandEnabled)return;const e=this.demandFaces??=ms(Ns,ae);this.demandRequest=nn(e,t)}startAtlasJob(t,e,s){const a=this.demandEnabled&&(this.useBackgroundMeter()||this.debugHold)?this.demandRequest?.reserve:null;if(this.demandEnds.delete(e),a?(this.demandEnds.set(e,{job:s,valid:a}),this.demandRanges.set(s,a),this.cullDemand(e,s,a)):this.cullAtlas(e,s),this.clearMap(t,e),a&&this.demandGuard){t.enable(t.SCISSOR_TEST);for(let r=0;r<e.cube.length;r++){const n=this.faceOf(e,r);for(const o of["core","env"]){const l=n[o];t.bindFramebuffer(t.FRAMEBUFFER,l.fbo),t.scissor(l.x0??0,l.y0??0,l.w,l.h),t.clearBufferfv(t.COLOR,0,[-65504,-65504,o==="env"?0:-65504,-65504])}}t.disable(t.SCISSOR_TEST);for(const r of a)r&&this.clearDemandCrop(t,e,r)}this.rememberMeterJob(e,s),this.drawRed(t,e,s)}cullDemand(t,e,s){const a={core:[],env:[]};s.forEach((r,n)=>{if(!r)return;const o=this.faceOf(t,n);a.core[n]=gs(o.cam,o.core,r.core,!1),a.env[n]=gs(o.cam,o.env,r.env,n===1||n===3)}),this.cullAtlas(t,e,a)}clearDemandCrop(t,e,s,a=!1){t.enable(t.SCISSOR_TEST);for(const r of["core","env"])!s[r][2]||!s[r][3]||(t.bindFramebuffer(t.FRAMEBUFFER,e[r].fbo),t.scissor(...s[r]),a&&r==="env"&&t.colorMask(!0,!0,!1,!0),t.clearBufferfv(t.COLOR,0,[0,0,0,0]),a&&r==="env"&&t.colorMask(!0,!0,!0,!0));t.disable(t.SCISSOR_TEST)}coverDemand(t,e,s=!1){const a=e&&this.demandEnds.get(e);if(!e||!a)return;const r=!s&&(this.useBackgroundMeter()||this.debugHold)?this.demandRequest:null;if(r&&Ni(a.valid,r.required))return;const n=a.job,o=this.atlasBakeSlices;if(!r){this.demandEnds.delete(e),this.demandRanges.delete(n),delete n.spans,this.cullAtlas(e,n),t.disable(t.SCISSOR_TEST),t.bindFramebuffer(t.FRAMEBUFFER,e.core.fbo),t.clearBufferfv(t.COLOR,0,[0,0,0,0]),t.bindFramebuffer(t.FRAMEBUFFER,e.env.fbo),t.colorMask(!0,!0,!1,!0),t.clearBufferfv(t.COLOR,0,[0,0,0,0]),t.colorMask(!0,!0,!0,!0);for(let h=0;h<o;h++)this.drawSlice(t,e,n,h,o);this.demandStats.full++;return}const{next:l,strips:c}=Di(a.valid,r.reserve);this.cullDemand(e,n,l),this.demandRanges.delete(n),c.forEach((h,u)=>{for(const f of h){const d=this.faceOf(e,u);delete d.cube,d.meterCrop=f,this.clearDemandCrop(t,e,f,!0);for(let m=0;m<o;m++)this.drawFaceSlice(t,d,n,m,o)}}),a.valid=l,this.demandStats.extensions++}points=null;bakeStats={actual:"tf",limit:0,fallback:"",calls:0,vertices:0};initDiagnosticBake(t,e){if(!["tf","points","demand","demand-points"].includes(Mt??""))return;const s=this.bakeStats;if(s.limit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1],Mt==="tf")return;if(!this.fastAtlasBake){s.fallback="needs the fast fixed atlas";return}if(this.demandEnabled&&(s.actual="demand"),Mt==="demand")return;const a=xt(t);try{this.points=sn(e,s.limit),s.actual=this.demandEnabled?"demand-points":"points"}catch(r){s.fallback=r instanceof Error?r.message:String(r)}finally{bt(t,a)}}newAtlas(){return this.newWideMap(ms(Ns,ae),!0)}debugWideMoving=null;atlasCadence=null;observePresentation(t,e){!this.atlasActive||this.stats.failed||this.debugAtlasReference||this.debugWideMoving!==null||(this.atlasCadence??=new En).presented(t,e)}atlasBatchCount(){if(this.debugWideMoving!==null)return this.debugWideMoving;const t=5*this.atlasBakeSlices,e=this.wide.job?this.wide.nativeInterval:this.nextAtlasNativeInterval();return e!==null?wn(t,this.wide.job?this.wide.slice:0,e):this.atlasCadence?.batchesPerNative(t)??1}nextAtlasNativeInterval(){return this.atlasCadence&&this.w>0&&!this.debugAtlasReference&&this.debugWideMoving===null?Vn:null}shown=[];noteShown(t,e,s,a){this.shown.push({at:performance.now(),lag:t-e,onTime:!a.miss&&!a.miss3&&e>s+1e-6}),this.shown.length>300&&this.shown.shift()}atlasPresentation(){const t=this.wide,{clock:e,shown:s}=t.time;if(!this.atlasActive||e===null||s===null||!t.B)return null;const a=t.A?.T??t.B.T,r=t.B.T;return{clock:e,shown:s,lag:e-s,a,b:r,alpha:t.time.alpha(a,r)}}updateRate(t=5e3){const e=performance.now(),s=this.shown.filter(r=>e-r.at<=t),a=s.map(r=>r.lag).sort((r,n)=>r-n);return{perS:1e3*s.length/t,onTimePerS:1e3*s.filter(r=>r.onTime).length/t,lagMed:a.length?a[a.length>>1]:null,lagP90:a.length?a[Math.floor(.9*(a.length-1))]:null,n:s.length}}tq=void 0;autoCost=[];timeBegin(t){const e=this.tq;if(!e||e.pend.length>=6||t.getQuery(e.ext.TIME_ELAPSED_EXT,t.CURRENT_QUERY))return null;const s=t.createQuery();return s&&t.beginQuery(e.ext.TIME_ELAPSED_EXT,s),s}timeEnd(t,e,s){const a=this.tq;t.endQuery(a.ext.TIME_ELAPSED_EXT),a.pend.push({q:e,n:s})}timePoll(t){if(this.tq===void 0){const a=this.caps?.timerQuery===!1?null:t.getExtension("EXT_disjoint_timer_query_webgl2");this.tq=a?{ext:a,pend:[]}:null}const e=this.tq;if(!e||!e.pend.length)return;const s=!!t.getParameter(e.ext.GPU_DISJOINT_EXT);for(;e.pend.length&&t.getQueryParameter(e.pend[0].q,t.QUERY_RESULT_AVAILABLE);){const a=e.pend.shift();if(!s){const r=Number(t.getQueryParameter(a.q,t.QUERY_RESULT))/1e6;this.autoCost.push(r*a.n),this.autoCost.length>gn&&this.autoCost.shift(),this.stats.auto.sliceMs=r}t.deleteQuery(a.q)}}seed;debugMaps=null;debugHold=!1;debugScene=null;debugSceneExtra=null;worker=null;firstImage=new hn;makeWorker;key="";referenceTables=null;referenceRaster=null;tablesAsked=!1;pending=[];inFlight=!1;nextT=0;reqId=0;pD=null;pC=null;referenceCompose=null;spectralRows=new Float32Array(3*Bt);lastSpectrum=null;tableWorker=null;pM=[];mS=null;mB=null;mF=null;pbos=[];reads=[];extIds=new WeakMap;extNext=1;refCpu=new Map;A=null;B=null;acc=null;Ta=0;Tb=0;cur=null;slice=0;fdts=[];lastT=null;waitSince=null;hist=[];omega={axis:[0,0,1],rate:0};view=null;w=0;lastWall=null;unmetered=0;retiring=null;retShare=0;retOut=null;outAt=null;holdS=0;retiringShare(t){return this.retiring?this.retShare*(this.retOut??1-t):0}meterPairs(){if(this.retOut===null||!this.retiring||this.debugMaps||this.debugW!==null)return this.pairs();if(!this.programReady())return[];const t=[],e=this.maps(),s=this.retShare*(1-this.w);return s>0&&t.push({m:this.retiring,share:s}),e&&this.w>0&&t.push({m:e,share:this.w}),t}weather;constructor(t={},e,s=0,a=!1){super(),this.opt={...Ae,...t},this.nCur=this.opt.N,this.seed=s>>>0,this.weather=a,this.autoN=Fs(this.opt.N),this.makeWorker=e??(()=>new Worker(new URL(""+new URL("zone-curtain.worker-DYBlnMAI.js",import.meta.url).href,import.meta.url),{type:"module"}))}maps(){if(this.stats.failed)return null;if(this.debugMaps)return this.debugMaps;if(!this.linked)return null;const t=this.wide,e=t.A??(this.opt.fixedAtlas?t.B:null);if(this.astra&&t.B)return{A:t.B,B:t.B,alpha:0,fine:1};const s=this.opt.fixedAtlas?this.atlasBakeSlices:Re,a=this.debugWide&&e&&t.B?{A:e,B:t.B,alpha:this.atlasActive?t.time.alpha(e.T,t.B.T):Math.min(1,t.rot/(5*s))}:null;return!this.atlasActive&&this.A&&this.B?{A:this.A,B:this.B,alpha:this.alphaNow(),wide:a,fine:a?this.phi:1}:a?{A:a.A,B:a.B,alpha:a.alpha,wide:a,fine:0}:null}coverageNow(t,e,s=25){const a=this.debugMaps??this.maps();if(!a)return{n:0,nA:0,nB:0,nC:0,sA:0,sB:0,sC:0,none:1,fallbackOnly:0,shown:0};const r=a.fine??1,n=ts(t,e,r>0?a.A.cam:null,r>0?a.B.cam:null,a.wide?"cube":null,a.alpha,this.nCur,s,r);return{...n,shown:n.shown*this.weight()}}coverageOfView(t=15){const e=this.view;return e?this.coverageNow(e.dir,e.fovDeg*Math.PI/360,t):null}layersOf(t){const e=[];for(const{m:s,share:a}of t){const r=s.fine??1;r>0&&e.push({A:s.A,B:s.B,alpha:s.alpha,share:a*r}),s.wide&&r<1&&e.push({A:s.wide.A,B:s.wide.B,alpha:s.wide.alpha,share:a*(1-r)})}return e}alphaNow(){return Math.min(1,this.rotFrames/Math.max(1,this.rotN))}rotFrames=0;rotN=Ae.N;pairs(){if(!this.programReady())return[];if(this.debugMaps)return[{m:this.debugMaps,share:this.debugW??this.w}];const t=[],e=this.maps(),s=this.debugW??this.w;if(this.retiring&&this.debugW===null){const a=this.retiringShare(s);a>0&&t.push({m:this.retiring,share:a})}return e&&s>0&&t.push({m:e,share:s}),t}weight(){return(this.debugMaps??this.maps())&&this.programReady()?this.debugW??this.w:0}shares(){let t=0,e=0;for(const s of this.pairs())s.m===this.retiring?e=s.share:t=s.share;return{current:t,retiring:e}}coarseRates(t,e){return this.stats.failed?t:this.debugW!==null?this.debugW>0?ge(t,e,t,1,this.debugW).coarse:t:ge(t,e,t,1,1).coarse}compose(t,e,s,a,r,n,o,l){const c=this.pairs();if(!c.length||!this.pC||!this.debugCompose||this.lost(t))return!1;const h=this.opt.fixedAtlas&&l!==void 0&&c.every(({m})=>m.fine===0&&m.wide?.A.filtered&&m.wide.B.filtered),u=this.opt.fixedAtlas&&!h&&!this.astra?this.referenceCompose??=this.res.program("zoneCurtainReferenceCompose",k,Ee):this.pC;if(h&&this.demandEnabled&&this.demandGuard&&!this.checkDemandSamples(t,c,n,o))return!1;t.useProgram(u.prog),n(u),h||t.uniform1iv(u.loc.get("uClass"),Int32Array.from(s));const f=Vr(a),d=this.debugClassGain;for(const{m,share:x}of c){this.bindMaps(t,u,m,2,h);const p=ge(e,s,f,m.A.kR,x,r).map;if(d)for(let v=0;v<p.length;v++)p[v]=p[v]*(d[s[v]]??1);h?this.bindSpectrum(t,u,l??null,p,s):t.uniform1fv(u.loc.get("uRate"),p),o(),this.astra?.eye.project(u,o)}return t.activeTexture(t.TEXTURE0),this.stats.composed++,!0}checkDemandSamples(t,e,s,a){const r=this.demandCheck??=this.res.program("zoneCurtainDemandGuard",k,rn()),n=t.getParameter(t.VIEWPORT),o=n[0]+n[2],l=n[1]+n[3],c=t.getParameter(t.DRAW_FRAMEBUFFER_BINDING),h=t.getParameter(t.READ_FRAMEBUFFER_BINDING),u=t.getParameter(t.PIXEL_PACK_BUFFER_BINDING),f=t.getParameter(t.COLOR_WRITEMASK),d=t.isEnabled(t.SCISSOR_TEST),m=t.isEnabled(t.BLEND);try{(!this.demandMask||this.demandMask.target.w!==o||this.demandMask.target.h!==l)&&(this.demandMask&&this.res.deleteTarget(this.demandMask.target),t.activeTexture(t.TEXTURE15),this.demandMask={target:this.res.target(o,l,t.RGBA8,t.RGBA),bytes:new Uint8Array(o*l*4)});const{target:x,bytes:p}=this.demandMask;t.bindFramebuffer(t.FRAMEBUFFER,x.fbo),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),t.useProgram(r.prog),s(r);for(const{m:v}of e)if(t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,[0,0,0,0]),d&&t.enable(t.SCISSOR_TEST),this.bindMaps(t,r,v,2,!0),a(),t.readPixels(0,0,o,l,t.RGBA,t.UNSIGNED_BYTE,p),this.demandStats.checked++,p.includes(255))return this.fail("fixed-atlas sample hit an invalid cell"),!1}finally{t.bindFramebuffer(t.DRAW_FRAMEBUFFER,c),t.bindFramebuffer(t.READ_FRAMEBUFFER,h),t.bindBuffer(t.PIXEL_PACK_BUFFER,u),t.colorMask(f[0],f[1],f[2],f[3]),m&&t.enable(t.BLEND),d?t.enable(t.SCISSOR_TEST):t.disable(t.SCISSOR_TEST)}return!0}bindSpectrum(t,e,s,a,r){const n=this.lastSpectrum;n&&n.ext===s&&a.every((o,l)=>o===n.rate[l]&&r[l]===n.cls[l])||(Yr(this.spectralRows,a,r,s),t.uniform3fv(e.loc.get("uLight[0]"),this.spectralRows),this.lastSpectrum={ext:s,rate:a,cls:Int32Array.from(r)})}meterField(t){const e=s=>t&&s.readKey!==t.key?t.row:this.readingOf(s);return Qe(this.layersOf(this.meterPairs()).map(s=>({A:e(s.A),B:e(s.B),alpha:s.alpha,share:s.share})))}meterStats(t,e){const s=performance.now()/1e3,a=this.slowLight,r=this.retiring!==null||this.w<1,n=this.meteredView,o=!r&&!this.meterHeld&&!!n&&s<n.fastUntil&&_t(this.meterPose,n),l=Je(t,e,_e(),this.meterField(o?this.meteredReading:void 0)),c=this.retOut===null?l.mean:Je(t,e,_e(),Qe(this.layersOf(this.pairs()).map(f=>({A:this.readingOf(f.A),B:this.readingOf(f.B),alpha:f.alpha,share:f.share})))).mean;if(this.debugMeterFast)return this.slowLight=null,this.meterLag=0,{...l,shown:c};const h=r||this.meterSettling?kn:this.debugGainTau??void 0;let u={t:s,mean:l.mean,peak:l.peak};if(a&&s-a.t>=0&&s-a.t<2){const f=this.astra&&l.mean>1.65*a.mean,d=this.astra?.meter;if(d?.turning(s*1e3)&&!r){const m=d.viewStart(a.t,s);u=Cs({...a,t:m},l.mean,l.peak,s);const x=Math.max(a.mean,l.mean/8);u.mean=Math.min(u.mean,a.mean+x*Math.expm1(2*(s-m)))}else u=o||f?Cs(a,l.mean,l.peak,s,h):Nn(a,l.mean,l.peak,s,h)}return this.slowLight=u,this.meterLag=Math.abs(u.mean-l.mean)/Math.max(u.mean,l.mean,Number.MIN_VALUE),{mean:u.mean,peak:u.peak,shown:c}}meterSettling=!1;meterLag=0;slowLight=null;meteredView=null;meteredReading;meterPose={axis:[0,0,1],radiusDeg:0};get highlightMeterStale(){const t=this.meteredView;return!this.stats.failed&&!!t&&(!_t(this.meterPose,t)||performance.now()/1e3<t.fastUntil)}displayEv=null;clearDisplayEv(){this.displayEv=null}followDisplayEv(t,e,s,a){const r=this.displayEv?.controls===s?this.displayEv:null,n=In(r,t,e,a&&!this.meterHeld&&!this.highlightMeterStale&&!this.retiring&&this.w>=1);return this.displayEv={...n,controls:s},n.shown}acceptMeteredView(t,e,s,a){this.meterHeld||this.debugMaps||!_t(this.meterPose,t)||(this.meteredView=Pn(this.meteredView,{axis:t.axis,radiusDeg:t.radiusDeg},a/1e3),this.meteredReading={key:e,row:s})}debugMeterFast=!1;debugGainTau=null;meterOptics=null;meterWake;meterHeld=!1;debugKeepStates=!1;meterWorker=null;meterWorkerReady=!1;meterNoInputAt=null;meterWaitingAt=null;meterActiveMs=0;meterLastCollect=null;meterOpticsKey="";meterLuts=new WeakMap;meterLutId=0;meterRequest=null;meterResult=null;meterId=0;meterMapId=0;meterPausedForDrag=!1;meterFrame=0;meterGrid=null;get meterBackend(){return this.stats.failed?"legacy":this.useBackgroundMeter()?"worker":"gpu-reference"}get meterFading(){return!this.stats.failed&&(this.astraAttempt||this.useBackgroundMeter())&&!this.debugHold&&(!!this.preparing||this.w<1)}enableBackgroundMeter(t){try{const e=this.meterWorker=t();e.onmessage=({data:s})=>{this.meterWorker!==e||this.stats.failed||(s.cmd==="ready"?(this.meterWorkerReady=!0,this.meterWake?.()):s.cmd==="error"?this.failBackgroundMeter(s.message):this.meterRequest?.id===s.id&&(this.meterResult=s,this.meterWake?.()))},e.onerror=s=>{this.meterWorker===e&&this.failBackgroundMeter(s.message||"worker unavailable")},e.onmessageerror=()=>{this.meterWorker===e&&this.failBackgroundMeter("invalid worker message")},this.postMeter({cmd:"init",envBands:this.opt.envBands,cut:this.opt.cut,atlasFast:this.fastAtlasBake})}catch(e){this.failBackgroundMeter(e instanceof Error?e.message:String(e))}}failBackgroundMeter(t){this.stats.failed||(this.stats.meterTimeouts+=this.meterRequest?.maps.length??0,this.fail(`zoneCurtainMeterWorker: ${t}`))}fail(t,e="compile"){this.stats.failed===null&&(this.stats.failed=t||"zoneCurtain: unknown failure",this.astraAttempt&&j()&&Qi("astra",e,this.stats.failed),this.meterWake&&queueMicrotask(this.meterWake))}postMeter(t,e=[]){if(this.meterWorker)try{this.meterWorker.postMessage(t,e)}catch(s){this.failBackgroundMeter(s instanceof Error?s.message:String(s))}}useBackgroundMeter(){return!!this.meterWorker&&this.debugMaps===null&&this.debugMeterN===null}backgroundSample(t){const e=this.meterOptics,s=performance.now(),a=this.maps(),r=this.retiring;if(!this.meterWorkerReady||!a&&!r)return;if(!e){this.meterActiveMs-(this.meterNoInputAt??=this.meterActiveMs)>5e3&&this.failBackgroundMeter("optical field unavailable");return}this.meterNoInputAt=null;const n=a&&(!a.A.reading||!a.B.reading)&&this.w===0;if(n&&this.meterActiveMs-(this.meterWaitingAt??=this.meterActiveMs)>5e3){this.failBackgroundMeter("initial readings could not be used");return}if(n||(this.meterWaitingAt=null),this.meterHeld&&!t.snapshot&&this.w>=1&&!r){this.meterPausedForDrag=!0;return}const o=this.meterShape(t.radiusDeg),l=t.ext?this.extinctionKey(t.ext):0;let c=this.meterLuts.get(e.sky.buffer);c===void 0&&this.meterLuts.set(e.sky.buffer,c=++this.meterLutId);const h=V.map(w=>t.rates[w]??0),u=Math.max(...h)||1,f=`${o.n}|${o.tanR.toFixed(6)}|${l}|${e.key}|${c}|${h.map(w=>(w/u).toFixed(7)).join(",")}`,d=this.meterOpticsKey!==f;if(this.meterOpticsKey=f,this.meterRequest||!this.meterPausedForDrag&&!t.snapshot&&!d&&!n&&s-this.lastReduceAt<Gs)return;this.meterPausedForDrag=!1;const m=`${t.axis.map(w=>w.toFixed(4)).join(",")}|${f}`,x=a?[a.A,a.B]:[];a?.wide&&x.push(a.wide.A,a.wide.B),r&&(x.push(r.A,r.B),r.wide&&x.push(r.wide.A,r.wide.B));const p=[...new Set(x)].filter(w=>w.meterJob&&w.readKey!==m).slice(0,2);if(!p.length)return;const v=Array.from(t.cls);this.meterIn={axis:[...t.axis],radiusDeg:t.radiusDeg,n:o.n,tanR:o.tanR,count:o.count,level:t.level,cls:v,weights:h},this.lastReduceAt=s;const b=++this.meterId;this.meterRequest={id:b,key:m,opticsKey:f,optics:e,axis:t.axis,radiusDeg:t.radiusDeg,start:this.meterActiveMs,frame:this.meterFrame,sceneEpoch:this.stats.restarts,maps:p.map(w=>({map:w,gen:w.gen,time:w.T,level:w.meterJob.level}))},this.stats.meterReads+=p.length,this.stats.meterN=o.n,this.postMeter({cmd:"measure",id:b,view:{axis:t.axis,n:o.n,tanR:o.tanR,cls:v,weights:h,ext:t.ext,optics:e},jobs:p.map(w=>w.meterJob)}),ot(this.stats.meterMs,performance.now()-s)}collectBackground(){this.meterFrame++;const t=performance.now(),e=this.meterRequest,s=this.meterResult;if(this.meterLastCollect!==null&&(this.meterActiveMs+=Math.min(250,t-this.meterLastCollect)),this.meterLastCollect=t,!s&&(!this.meterWorkerReady&&this.meterActiveMs>1e4||e&&this.meterActiveMs-e.start>5e3)){this.failBackgroundMeter("worker did not return a reading");return}if(!e||!s)return;this.meterRequest=this.meterResult=null;const a=this.meterOptics,r=e.opticsKey!==this.meterOpticsKey||!a||e.optics.sky.buffer!==a.sky.buffer||e.optics.key!==a.key;let n=null;for(const[o,{map:l,gen:c,time:h,level:u}]of e.maps.entries()){const f=s.rows[o];if(!f||r){this.stats.meterTimeouts++;continue}const d=u===this.scene?.level;if(l.gen===c)l.reading=f,l.readKey=e.key;else if(!(this.atlasCadence&&this.w>0&&d&&e.sceneEpoch===this.stats.restarts&&this.lastT!==null&&Math.abs(this.lastT-h)<1&&_t(this.meterPose,e))){this.stats.meterTimeouts++;continue}d&&(this.lastReading=n=f),this.stats.meterBack++}n&&this.acceptMeteredView(e,e.key,n,t),this.stats.meterLatency=this.meterFrame-e.frame;for(const o of s.ms)ot(this.stats.meterWorkerMs,o);ot(this.stats.collectMs,performance.now()-t)}meterShape(t){const e=this.meterGrid,s=this.debugMeterN;if(e&&e.radius===t&&e.override===s)return e.value;const a=ma(t,Math.min(this.opt.pitchDegMax,2*t/128),s??void 0);return this.meterGrid={radius:t,override:s,value:a},a}extinctionKey(t){const e=this.extIds.get(t);if(e!==void 0)return e;const s=this.extNext++;return this.extIds.set(t,s),s}meter(t,e){if(this.meterPose.axis=e.axis,this.meterPose.radiusDeg=e.radiusDeg,this.stats.failed)return;if(this.useBackgroundMeter()){this.backgroundSample(e);return}if(!this.pM.length||this.lost(t)||!this.programReady())return;this.reads.some(p=>p.passed)&&(this.catchUp&&t.deleteSync(this.catchUp),this.catchUp=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0));const s=this.debugMaps?null:this.maps(),a=[];for(const p of this.layersOf(this.meterPairs()).sort((v,b)=>b.share-v.share))a.push(p.A,p.B);if(s&&(a.push(s.A,s.B),s.wide&&a.push(s.wide.A,s.wide.B)),!a.length)return;const r=this.meterShape(e.radiusDeg),n=e.ext?this.extinctionKey(e.ext):0,o=this.astra&&s?{axis:[...e.axis],radiusDeg:e.radiusDeg,level:e.level,seed:this.seed,gen:s.B.gen,t:s.B.T,extinction:n,at:performance.now()}:void 0,l=`${e.axis.map(p=>p.toFixed(4)).join(",")}|${r.n}|${r.tanR.toFixed(6)}|${n}`+(o?"|"+o.gen:""),c=[];for(const p of a)c.length>=ze||c.includes(p)||p.readKey===l||!(o&&e.snapshot)&&this.reads.some(v=>v.items.some(b=>b.M===p&&b.gen===p.gen&&b.key===l))||c.push(p);const h=V.map(p=>e.rates[p]??0);this.meterIn={axis:[...e.axis],radiusDeg:e.radiusDeg,n:r.n,tanR:r.tanR,count:r.count,level:e.level,cls:Array.from(e.cls),weights:h},o&&!c.length&&s?.B.readKey===l&&this.settleSnapshot(l,e);const u=o&&c.length?this.astra.meter.request(o,!!e.snapshot,this.reads.length,this.meterHeld):void 0;if(u==="hold")return;if(!u){const p=this.w<1||this.retiring!==null||this.debugMaps!==null||this.debugW!==null||c.some(v=>v.reading!==null&&v.readKey==="");c.length&&!p&&(this.reads.length>0||performance.now()-this.lastReduceAt<Gs)&&(c.length=0)}if(!c.length)return;this.lastReduceAt=performance.now();const f=this.steps,d=performance.now(),m=xt(t),x=t.getParameter(t.PIXEL_PACK_BUFFER_BINDING);f.fill(0),f[1]=performance.now()-d;try{const p=Ze(e.cls),v=Ke(e.cls);c.forEach((A,T)=>this.reduce(t,A,e,r,T));const b=performance.now(),w=this.res;if(u==="sync"){const A=new Float32Array(4*W*c.length);t.bindFramebuffer(t.FRAMEBUFFER,this.mF.fbo),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.readPixels(0,0,W*c.length,1,t.RGBA,t.FLOAT,A),this.astra.meter.accept(o),this.acceptReadback({items:c.map(T=>({M:T,gen:T.gen,key:l,chan:p,red:v})),frames:0,axis:e.axis,radiusDeg:e.radiusDeg},A,b),s?.B.readKey===l&&this.settleSnapshot(l,e),this.stats.meterReads+=c.length,this.stats.meterN=r.n,f[5]=performance.now()-b;return}let E=this.pbos.pop();E||(E=t.createBuffer(),w.buffers.add(E),t.bindBuffer(t.PIXEL_PACK_BUFFER,E),t.bufferData(t.PIXEL_PACK_BUFFER,Ls,t.STREAM_READ),w.recordBuffer(E,Ls)),t.bindFramebuffer(t.FRAMEBUFFER,this.mF.fbo),t.bindBuffer(t.PIXEL_PACK_BUFFER,E),t.readPixels(0,0,W*c.length,1,t.RGBA,t.FLOAT,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null);const y=performance.now();f[5]=y-b;const g=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(f[6]=performance.now()-y,!g)throw this.pbos.push(E),new Error("fenceSync returned null");this.reads.push({items:c.map(A=>({M:A,gen:A.gen,key:l,chan:p,red:v})),sync:g,pbo:E,frames:0,axis:e.axis,radiusDeg:e.radiusDeg}),o&&(this.reads[this.reads.length-1].astra=o),t.activeTexture(t.TEXTURE0),this.stats.meterReads+=c.length,this.stats.meterN=r.n}catch(p){this.lost(t)||this.fail(`zoneCurtainMeter: ${p instanceof Error?p.message:String(p)}`)}finally{const p=performance.now();bt(t,m),t.bindBuffer(t.PIXEL_PACK_BUFFER,x);const v=performance.now();f[0]=v-d,f[7]=v-p,ot(this.stats.meterMs,f[0]),ot(this.stats.meterSteps,Array.from(f))}}steps=new Float64Array(8);lastReduceAt=-1/0;lastReading=null;catchUp=null;readingOf(t){return t.reading??(this.debugMaps?null:this.lastReading)}collect(t){if(this.stats.failed)return;if(!this.debugHold){const r=this.firstImage.stalled();if(r){this.fail(r);return}}if(this.useBackgroundMeter()){this.collectBackground();return}if(!this.reads.length||this.lost(t)||this.astra?.meter.deferCollect(performance.now(),this.meterHeld))return;const e=performance.now(),s=t.getParameter(t.PIXEL_PACK_BUFFER_BINDING),a=[0,0,0];try{this.poll(t,a)}catch(r){this.lost(t)||this.fail(`zoneCurtainMeter: ${r instanceof Error?r.message:String(r)}`)}finally{t.bindBuffer(t.PIXEL_PACK_BUFFER,s),a[0]=performance.now()-e,ot(this.stats.collectMs,a[0]),ot(this.stats.collectSteps,a)}}poll(t,e){for(const s of[...this.reads]){const a=performance.now(),r=s.passed?t.ALREADY_SIGNALED:t.clientWaitSync(s.sync,0,0);e[1]=e[1]+performance.now()-a;const n=r===t.ALREADY_SIGNALED||r===t.CONDITION_SATISFIED;if(!s.astra&&n&&!s.passed){s.passed=!0,s.frames++;continue}if(s.passed&&this.catchUp&&++s.frames<=Ws/2){const o=t.clientWaitSync(this.catchUp,0,0);if(o!==t.ALREADY_SIGNALED&&o!==t.CONDITION_SATISFIED&&o!==t.WAIT_FAILED)continue}if(!(!n&&r!==t.WAIT_FAILED&&++s.frames<=Ws)){if(this.reads.splice(this.reads.indexOf(s),1),t.deleteSync(s.sync),n){const o=new Float32Array(4*W*s.items.length),l=performance.now();if(t.bindBuffer(t.PIXEL_PACK_BUFFER,s.pbo),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,o),e[2]=e[2]+performance.now()-l,s.astra)this.astra?.meter.accept(s.astra)&&this.acceptReadback(s,o,l);else{let c=null;for(const[h,u]of s.items.entries()){const f=4*W*h,d=V.length,m=new Float64Array(d),x=new Float64Array(d);u.chan.forEach((p,v)=>{m[p]=o[f+v],x[p]=o[f+4+v]}),u.red>=0&&(m[u.red]=o[f+12],x[u.red]=o[f+16]),u.M.gen===u.gen&&(u.M.reading={sums:m,count:o[f+8],box:x,boxTotal:o[f+9]+(u.red>=0?Math.max(0,o[f+21]):0)},u.M.readKey=u.key,this.lastReading=u.M.reading,c={key:u.key,row:u.M.reading})}c&&this.acceptMeteredView(s,c.key,c.row,l),this.stats.meterBack+=s.items.length,this.stats.meterLatency=s.frames}}else this.stats.meterTimeouts+=s.items.length;this.pbos.push(s.pbo)}}}reduce(t,e,s,a,r){const n=Ze(s.cls),o=Ke(s.cls);this.reduceSet(t,e,s,a,n,W*r),o>=0&&this.reduceSet(t,e,s,a,[o],W*r+3)}settleSnapshot(t,e){this.astra?.meter.settleSnapshot(t,!!e.snapshot,this.w>=1)&&(this.slowLight=null,this.meterWake&&queueMicrotask(this.meterWake))}verifyDark(t){const e=t.gl,s=e.getParameter(e.PIXEL_PACK_BUFFER_BINDING),a=is([0,.819152,.573576],55,64),r=t.res.transaction(()=>this.newMap(t,a));try{e.bindVertexArray(this.vaoD),this.astra.draw(r,3,9650,this.pX,this.pR,this.pRed,!0),e.bindFramebuffer(e.FRAMEBUFFER,r.core.fbo),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);const n=new Float32Array(r.n*r.n*4);e.readPixels(0,0,r.n,r.n,e.RGBA,e.FLOAT,n),(!n.every(Number.isFinite)||!n.some((o,l)=>l%4<3&&o>0))&&this.fail("Astra control sky returned zero or non-finite radiance","wrong"),this.darkVerified=!0,this.checkDark=!1}finally{e.bindBuffer(e.PIXEL_PACK_BUFFER,s),this.delMap(r)}}acceptReadback(t,e,s){const a=ja(e);if(a==="invalid"){this.fail("Invalid Astra meter reduction","wrong");return}a==="light"&&(this.darkVerified=!1),this.checkDark=a==="dark"&&!this.darkVerified,this.checkDark&&this.meterWake&&queueMicrotask(this.meterWake);let r=null;for(const[n,o]of t.items.entries()){const l=4*W*n,c=V.length,h=new Float64Array(c),u=new Float64Array(c);o.chan.forEach((f,d)=>{h[f]=e[l+d],u[f]=e[l+4+d]}),o.red>=0&&(h[o.red]=e[l+12],u[o.red]=e[l+16]),(t.astra||o.M.gen===o.gen)&&(o.M.reading={sums:h,count:e[l+8],box:u,boxTotal:e[l+9]+(o.red>=0?Math.max(0,e[l+21]):0)},o.M.readKey=o.key,this.lastReading=o.M.reading,r={key:o.key,row:o.M.reading})}r&&this.acceptMeteredView(t,r.key,r.row,s),this.stats.meterBack+=t.items.length,this.stats.meterLatency=t.frames}reduceSet(t,e,s,a,r,n){const o=this.res,l=a.n,c=l/ht,h=this.pM[0],u=this.pM[1],f=this.pM[2],d=this.steps,m=performance.now(),x=(T,R,M)=>{if(T&&T.w===R&&T.h===M)return T;if(T){const _=T;this.defer(()=>o.deleteTarget(_))}t.activeTexture(t.TEXTURE15);const S=o.target(R,M,t.RGBA32F,t.RGBA);return t.activeTexture(t.TEXTURE0),S},p=this.mS=x(this.mS,l,l),v=this.mB=x(this.mB,3*c,c),b=this.mF=x(this.mF,W*ze,1),w=va(s.axis),E=this.meterIn.weights,y=[0,1,2,3].map(T=>r[T]??0),g=[0,1,2,3].map(T=>r[T]!==void 0?e.kR:0),A=[0,1,2,3].map(T=>r[T]!==void 0?E[r[T]]??0:0);t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindVertexArray(this.vaoD),t.useProgram(h.prog),s.bind(h),t.uniform3fv(h.loc.get("uMF"),w.F),t.uniform3fv(h.loc.get("uMR"),w.R),t.uniform3fv(h.loc.get("uMU"),w.U),t.uniform1f(h.loc.get("uTanR"),a.tanR),t.uniform1f(h.loc.get("uN"),l),t.uniform3fv(h.loc.get("mF"),e.cam.f),t.uniform3fv(h.loc.get("mR"),e.cam.r),t.uniform3fv(h.loc.get("mU"),e.cam.up),t.uniform2f(h.loc.get("mT"),e.cam.tanH,e.n),t.uniform1f(h.loc.get("mCube"),e.cube?1:0),t.uniform1f(h.loc.get("uAtlasFilter"),e.filtered?1:0),t.uniform1f(h.loc.get("uCubic"),this.debugCubic?1:0),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,e.core.tex),t.uniform1i(h.loc.get("mC"),2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,e.env.tex),t.uniform1i(h.loc.get("mE"),3),t.uniform1iv(h.loc.get("uComp"),Int32Array.from(y)),t.uniform1iv(h.loc.get("uCls"),Int32Array.from(y.map(T=>s.cls[T]??0))),t.uniform1fv(h.loc.get("uK"),Float32Array.from(g)),t.bindFramebuffer(t.FRAMEBUFFER,p.fbo),t.viewport(0,0,l,l),t.drawArrays(t.TRIANGLES,0,3),t.useProgram(u.prog),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,p.tex),t.uniform1i(u.loc.get("uS"),2),t.uniform1f(u.loc.get("uN"),l),t.uniform4fv(u.loc.get("uW"),Float32Array.from(A)),t.bindFramebuffer(t.FRAMEBUFFER,v.fbo),t.viewport(0,0,3*c,c),t.drawArrays(t.TRIANGLES,0,3),t.useProgram(f.prog),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,v.tex),t.uniform1i(f.loc.get("uB"),2),t.uniform1i(f.loc.get("uNB"),c),t.uniform1i(f.loc.get("uOff"),n),t.bindFramebuffer(t.FRAMEBUFFER,b.fbo),t.viewport(n,0,3,1),t.drawArrays(t.TRIANGLES,0,3),d[4]=d[4]+performance.now()-m}debugMeterSamples(t){return this.mS?this.readTarget(t,this.mS):null}frame(t){if(this.stats.failed||this.debugHold||this.lost(t.gl))return;const e=performance.now(),s=t.gl,a=xt(s);let r;this.holdS=Math.max(0,t.holdS??0);try{this.res=t.res,this.flush();const n=this.debugScene??(this.weather?ao:Oi)(t.level,t.seed),o=this.debugSceneExtra&&!this.debugScene?{...n,...this.debugSceneExtra}:n,l=this.debugScene?JSON.stringify(o):`${o.level}|${o.seed}${this.debugSceneExtra?"|"+JSON.stringify(this.debugSceneExtra):""}`,c=this.ring.length?this.ring[0].t:null,h=this.lastT!==null&&t.tModel<this.lastT-1e-6,u=this.lastT!==null&&(t.tModel>this.lastT+5||h&&(c===null||t.tModel<c-1e-6));if(j()&&this.atlasActive&&!this.debugScene){this.astraAttempt=!0;const y=this.key!==l;if(this.key=l,this.scene=o,this.track(t),!this.astra)this.programs(s,t);else if(this.progQueue.length){const T=this.pM[this.pM.length-1]??this.pC??this.pRed??this.pR??this.pX??this.astra.pending[this.astra.pending.length-1];if(T&&!T.done())return;T?.check(),this.askPrograms(1)}if(!this.programReady())return;this.switchAstra(t);const g=this.wide;if(this.checkDark&&(this.verifyDark(t),this.stats.failed))return;const A=is(t.dir,t.fovDeg,this.astra.patch(this.astraDiameter));if(!y&&g.B&&g.B.n===A.size&&g.B.T===t.tModel&&g.B.cam.tanH===A.tanH&&g.B.cam.f.every((T,R)=>T===A.f[R])){this.stats.stillFrames++;return}if(!g.B||g.B.n!==A.size){const T=t.res.transaction(()=>this.newMap(t,A));g.B?(r={...g.B},g.B.core=T.core,g.B.env=T.env,g.B.n=T.n):g.B=T}g.B.cam=A,s.bindVertexArray(this.vaoD),this.astra.draw(g.B,t.level,t.tModel,this.pX,this.pR,this.pRed),this.lastT=g.time.clock=g.time.shown=t.tModel,this.stats.first.maps??=performance.now(),this.stats.frames++,this.stats.maps++,this.stats.follow.wideMaps++,this.stats.follow.wideSize=g.B.n;return}this.worker&&(l!==this.key||u)&&this.restart(l!==this.key),this.key=l,this.scene=o,this.worker||this.start(t),this.pX?this.askPrograms(1):this.programs(s,t),this.take(s),this.timePoll(s);const f=this.lastT!==null&&t.tModel===this.lastT;if(this.track(t),this.want(t.tModel),t.dtSeconds>0&&!f&&(this.fdts.push(t.dtSeconds),this.fdts.length>31&&this.fdts.shift()),this.lastT=t.tModel,this.atlasActive){const y=this.wide,g=y.blendFrames??5*this.atlasBakeSlices/this.atlasBatchCount();y.time.advance(t.tModel,y.A?.T??null,y.B?.T??null,g,this.atlasCadence?this.fdt():void 0),this.tables&&this.ring.length>=4&&this.programReady()&&((!f||!this.wide.B)&&this.wideStep(s,t,!0)&&this.stats.frames++,f&&this.wide.B&&this.stats.stillFrames++),this.demandEnabled&&(this.coverDemand(s,y.A),this.coverDemand(s,y.B)),this.trim();return}const d=performance.now(),m=this.debugN===null&&this.omega.rate>=Ea;m?this.standSince=null:this.standSince??=d;const x=this.debugFine&&(this.debugN!==null||this.standSince!==null&&d-this.standSince>=Zn);if(this.stepFine(x,d,f),this.stats.follow.rate=this.omega.rate,!this.tables||this.ring.length<4||!this.programReady()){this.ring.length>zs&&this.trim();return}const p=!f&&this.wideStep(s,t,m||!this.debugFine);if(m&&this.slice>0&&(this.slice=0,this.stats.follow.fineDropped++),!x){this.trim(),p&&this.stats.frames++;return}if(this.slice===0){const y=this.debugN??Math.max(t.lite?Yn:this.opt.N,this.tq?this.autoN.n:this.tq===null?Jn:this.opt.N);this.nCur=y}const v=this.fdt(),b=this.nCur,w=f&&!!this.A&&!!this.B&&this.standingNeedsMap();if(w&&this.slice>0&&this.cur&&Math.abs(this.cur.T-t.tModel)>1e-6&&(this.slice=0),!this.A||!this.B){const y=performance.now();if(this.waitSince??=y,this.ring[this.ring.length-1].t<t.tModel+2*b*v+this.dtCur&&y-this.waitSince<1500)return;this.waitSince=null,this.A=this.fillMap(s,this.newMap(t),t.tModel),this.B=this.fillMap(s,this.newMap(t),t.tModel+b*v),this.Ta=this.A.T,this.Tb=this.B.T,this.slice=0,this.stats.first.maps??=performance.now(),this.rotFrames=0,this.rotN=b}else if(f&&!w){this.stats.stillFrames++;return}if(this.slice===0){if(this.acc=this.recenter(t,this.acc),this.cur=this.job(w?t.tModel:t.tModel+2*b*v,this.acc.cam),this.acc.T=this.cur.T,this.acc.kR=this.cur.X.S[1].msg.kR,this.stats.maps++,this.cur.miss&&this.stats.misses++,w&&this.stats.follow.standingMaps++,this.clearMap(s,this.acc),this.rememberMeterJob(this.acc,this.cur),this.drawRed(s,this.acc,this.cur),this.rotN=b,this.debugN===null&&this.tq){this.autoN=Sn(this.autoN,ks(this.autoCost),v);const y=this.stats.auto;y.n=this.autoN.n,y.changes=this.autoN.changes,y.via="timer",y.mapMs=ks(this.autoCost)}else if(this.debugN===null&&this.tq===null){const y=this.stats.auto;y.n=b,y.via="frames"}}const E=this.timeBegin(s);if(this.drawSlice(s,this.acc,this.cur,this.slice,b),E&&this.timeEnd(s,E,b),++this.slice===b){this.noteShown(t.tModel,this.acc.T,this.Tb,this.cur);const y=this.A;this.A=this.B,this.B=this.acc,this.acc=y,this.Ta=this.Tb,this.Tb=this.B.T,this.slice=0,this.rotFrames=w?b:0}else this.rotFrames++;this.trim(),this.stats.frames++}catch(n){this.lost(s)||this.fail(n instanceof Error?n.message:String(n))}finally{if(this.stats.failed||this.fade(),t.depositScissor&&(this.demandEnabled||this.points||this.astra)&&!s.isContextLost()&&s.scissor(...t.depositScissor),bt(s,a),r&&!s.isContextLost()&&this.delMap(r),this.astra&&!this.stats.failed&&!s.isContextLost()){const o=this.linked?this.preparing:this.astra;this.linkDeadline.expired(o??void 0,performance.now())&&this.fail("Astra shader link did not complete within 120 s")}const n=performance.now()-e;this.stats.mainMs.push(n),this.stats.mainMs.length>600&&this.stats.mainMs.shift()}}failureRetired=!1;retireFailure(){this.stats.failed===null||this.failureRetired||(this.failureRetired=!0,this.dispose())}dispose(){this.firstImage.dispose(),Xt.delete(this),this.preparing&&!this.res?.gl.isContextLost()&&this.preparing.dispose(),this.preparing=null,this.astra&&(this.res?.gl.isContextLost()?j()&&Ji(typeof document<"u"&&document.visibilityState==="visible"):this.astra.dispose()),this.astra=null,this.meterWorker?.terminate(),this.meterWorker=null,this.meterWorkerReady=!1,this.meterRequest=null,this.meterResult=null,this.worker?.terminate(),this.worker=null,this.tableWorker?.terminate(),this.tableWorker=null,this.progQueue=[];const t=this.res;if(t&&!t.gl.isContextLost()){const e=t.gl;this.flush();for(const r of this.ring)for(const n of $)t.deleteBuffer(r.buf[n]);const s=this.wide,a=new Set([this.A,this.B,this.acc,s.A,s.B,s.acc,this.retiring?.A,this.retiring?.B,this.retiring?.wide?.A,this.retiring?.wide?.B]);for(const r of a)r&&(t.deleteTarget(r.core),t.deleteTarget(r.env));for(const r of[...this.tables??[],...this.referenceTables??[]])t.deleteTexture(r.tex),t.deleteTexture(r.coef);this.windowMass&&t.deleteTexture(this.windowMass),t.deleteProgram(this.referenceRaster?.prog),t.deleteProgram(this.points?.prog),t.deleteProgram(this.demandCheck?.prog),this.demandMask&&t.deleteTarget(this.demandMask.target),this.kTex&&t.deleteTexture(this.kTex),this.redTex&&t.deleteTexture(this.redTex);for(const r of this.ptPool)t.deleteTexture(r.tex);this.out&&t.deleteBuffer(this.out.buf),this.quad&&t.deleteBuffer(this.quad);for(const r of[...Array.from(this.expandInputs.values(),n=>n.vao),this.vaoR,this.vaoD])r&&(e.deleteVertexArray(r),t.vaos.delete(r));this.tfo&&e.deleteTransformFeedback(this.tfo),t.deleteProgram(this.pD?.prog),t.deleteProgram(this.referenceCompose?.prog);for(const r of[this.pX,this.pR,this.pRed,this.pC,...this.pM])t.deleteProgram(r?.prog);for(const r of[this.mS,this.mB,this.mF])r&&t.deleteTarget(r);for(const r of this.reads)e.deleteSync(r.sync),this.pbos.push(r.pbo);this.catchUp&&(e.deleteSync(this.catchUp),this.catchUp=null);for(const r of this.pbos)t.deleteBuffer(r);for(const r of this.tq?.pend??[])e.deleteQuery(r.q)}this.tq=void 0,this.demandEnds.clear(),this.demandRequest=null,this.demandCheck=null,this.demandMask=null,this.points=null,Object.assign(this.bakeStats,{actual:"tf",limit:0,fallback:"",calls:0,vertices:0}),this.pM=[],this.mS=this.mB=this.mF=null,this.pbos=[],this.reads=[],this.linked=!1,this.wide=Se(),this.phi=0,this.phiAt=null,this.standSince=null,this.res=null,this.ring=[],this.pending=[],this.tables=null,this.tablesAsked=!1,this.A=this.B=this.acc=null,this.cur=null,this.trash=[],this.retiring=null,this.retShare=0,this.retOut=null,this.outAt=null,this.w=0,this.lastWall=null,this.pX=this.pR=this.pD=this.pC=this.pRed=null,this.redTex=null,this.vaoR=this.vaoD=null,this.quad=null,this.tfo=null,this.out=null,this.kTex=null,this.ptPool=[],this.expandInputs.clear(),this.referenceCompose=null,this.lastSpectrum=null,this.referenceTables=null,this.referenceRaster=null,this.windowMass=null,this.cap={core:0,env:0,glow:0},this.inFlight=!1,this.lastT=null,this.key="",this.pendingTables=null,this.debugMaps=null,this.refCpu.clear(),this.meterOptics=null,this.meterWake=void 0,this.stats.w=0}start(t){const e=this.makeWorker();if(e.onmessage=s=>{this.worker===e&&this.onMessage(s.data)},e.onerror=s=>{this.worker===e&&this.fail(`worker: ${s.message}`)},e.onmessageerror=()=>{this.worker===e&&this.fail("zoneCurtainStateWorker: invalid worker message")},this.worker=e,this.inFlight=!1,this.nextT=t.tModel-this.dtCur,this.debugHold||this.firstImage.waitForStates(),this.post({cmd:"init",scene:this.scene,obs:[0,0],red:this.debugRedSource??"dynamic",light:!this.debugEmitStd,atlas:this.opt.fixedAtlas,forwardOnly:this.opt.fixedAtlas,...this.fastAtlasBake&&!this.debugEmitStd?{spacingKm:1}:{}}),!this.tablesAsked){this.tablesAsked=!0;const s=this.fastAtlasBake?[Xn]:this.referenceBands(),a=(this.fastAtlasBake?"atlas:":"")+s.join(",");if(Me?.bands===a)this.pendingTables=Me.tables,this.stats.tablesMs=0,this.stats.first.tablesCached=!0;else{const r=this.tableWorker=this.makeWorker();this.debugHold||this.firstImage.waitForTables(),r.onmessage=n=>{if(this.tableWorker!==r||this.stats.failed)return;const o=n.data;if(o.cmd==="tables"){this.firstImage.tablesArrived(),Me={bands:a,tables:o.tables},this.pendingTables=o.tables,this.stats.tablesMs=o.ms;for(const l of this.waiters.splice(0))l()}else if(o.cmd==="error")this.fail(`worker: ${o.message}`);else return;r.terminate(),this.tableWorker===r&&(this.tableWorker=null)},r.onerror=n=>{this.tableWorker===r&&this.fail(`worker: ${n.message}`)},r.onmessageerror=()=>{this.tableWorker===r&&this.fail("zoneCurtainTableWorker: invalid worker message")},r.postMessage({cmd:"tables",bands:s,atlasFast:this.fastAtlasBake})}}}post(t){this.worker.postMessage(t)}restart(t=!1){this.worker?.terminate(),this.worker=null,this.stats.restarts++,t&&(this.lastReading=null,this.wx=null);const e=this.res,s=this.ring;this.demandEnabled&&e&&(this.coverDemand(e.gl,this.wide.A,!0),this.coverDemand(e.gl,this.wide.B,!0)),s.length&&this.postMeter({cmd:"forget",ids:s.map(l=>l.msg.id)}),e&&this.defer(()=>{for(const l of s)for(const c of $)e.deleteBuffer(l.buf[c])}),this.ring=[],this.pending=[],this.cur=null,this.slice=0,this.cap={core:0,env:0,glow:0},this.waitSince=null;const a=this.maps(),r=this.wide,n=a?this.w:0,o=this.retiringShare(this.w);if(a&&n>0&&n>=o){const l=this.retiring;l&&this.defer(()=>this.delPair(l)),this.retiring={...a,wide:a.wide?{...a.wide}:null},this.retShare=n}else{for(const l of new Set([this.A,this.B,r.A,r.B]))l&&this.defer(()=>this.delMap(l));this.retiring&&(this.retShare=o)}if(r.acc){const l=r.acc;this.defer(()=>this.delMap(l))}this.wide=Se(),this.phi=0,this.phiAt=null,this.retOut=this.retiring&&(t||this.retOut!==null)?1:null,this.outAt=null,this.A=this.B=null,this.w=0,!this.tables&&!this.pendingTables&&!this.tableWorker&&(this.tablesAsked=!1)}debugWorkerSlow=1;debugEmitStd=!1;dtCur=Ae.dt;dtAt=-1/0;get dtNow(){return this.dtCur}batchP90(){const t=this.stats.workerMs.slice(-Xs);if(t.length<4)return 0;const e=[...t].sort((s,a)=>s-a);return e[Math.floor(.9*(e.length-1))]/1e3}adaptDt(){if(this.debugEmitStd||this.opt.dt!==pt[0]||this.stats.workerMs.length<Xs)return;const t=performance.now();if(t-this.dtAt<so)return;const e=this.batchP90(),s=pt.indexOf(this.dtCur);s<0||(e>to*this.dtCur&&s<pt.length-1?(this.dtCur=pt[s+1],this.dtAt=t):s>0&&e<eo*pt[s-1]&&(this.dtCur=pt[s-1],this.dtAt=t))}slowed=new WeakSet;onMessage(t){if(!this.stats.failed&&!(t.cmd==="state"&&this.lastT!==null&&(!this.inFlight||t.id!==this.reqId))){if(t.cmd==="state"&&this.debugWorkerSlow>1&&!this.slowed.has(t)){const e=this.debugWorkerSlow,s=this.worker,a={...t,ms:{...t.ms,total:t.ms.total*e}};this.slowed.add(a),setTimeout(()=>{this.worker===s&&this.onMessage(a)},(e-1)*t.ms.total);return}if(t.cmd==="error"){this.fail(`worker: ${t.message}`);return}if(t.cmd==="init"&&this.firstImage.stateArrived(!1),t.cmd==="state"){this.inFlight=!1,this.pending.push(t),this.stats.workerMs.push(t.ms.total),this.stats.workerMs.length>120&&this.stats.workerMs.shift(),this.firstImage.stateArrived(this.ring.length+this.pending.length>=4),this.stats.workerMsParts.push(t.ms),this.stats.workerMsParts.length>120&&this.stats.workerMsParts.shift(),this.adaptDt(),this.lastT!==null&&this.want(this.lastT);for(const e of this.waiters.splice(0))e()}}}pendingTables=null;waiters=[];want(t){if(this.inFlight||!this.worker)return;const e=this.opt.fixedAtlas?this.atlasBakeSlices:Re,a=2*(this.atlasActive&&this.atlasCadence?Math.ceil(5*e/this.atlasBatchCount()):Math.max(this.nCur,this.debugWide?5*e:0))*this.fdt()+2*this.dtCur+.3+(this.debugEmitStd?0:this.batchP90());this.nextT<=t+a&&(this.inFlight=!0,this.post({cmd:"state",id:++this.reqId,t:this.nextT,cull:null}),this.nextT+=this.dtCur)}take(t,e=!1){for(this.pendingTables&&(this.uploadTables(t,this.pendingTables),this.pendingTables=null);this.pending.length;){const s=this.pending.shift();this.uploadState(t,s),this.meterWorker&&!e&&!this.debugHold&&this.postMeter({cmd:"state",state:s},this.debugKeepStates?[]:$.map(a=>s.sets[a].data.buffer))}}trim(){const t=this.res,e=a=>!!(this.cur?.X.S.includes(a)||this.wide.job?.X.S.includes(a)),s=[];for(;this.ring.length>zs&&!e(this.ring[0]);){const a=this.ring.shift();if(this.demandEnabled)for(const r of[this.wide.A,this.wide.B])r&&this.demandEnds.get(r)?.job.X.S.includes(a)&&this.coverDemand(t.gl,r,!0);s.push(a.msg.id),this.defer(()=>{for(const r of $)t.deleteBuffer(a.buf[r])})}s.length&&this.postMeter({cmd:"forget",ids:s})}stepFine(t,e,s){const a=this.phiAt===null?0:Math.min(.25,Math.max(0,(e-this.phiAt)/1e3));this.phiAt=e,!(s&&this.A&&this.B)&&(this.wide.A&&this.wide.B?t&&this.A&&this.B&&!this.standingNeedsMap()?this.phi=Math.min(1,this.phi+a/Kn):this.phi=Math.max(0,this.phi-a/Qn):this.phi=this.A&&this.B?1:0,this.stats.follow.fine=this.phi)}delPair(t){for(const e of new Set([t.A,t.B,t.wide?.A,t.wide?.B]))e&&this.delMap(e)}fade(){const t=performance.now(),e=this.lastWall===null?0:$r((t-this.lastWall)/1e3);if(this.lastWall=t,this.debugFadeHold)return;const s=this.maps(),a=!!s&&!!s.A.reading&&!!s.B.reading;this.unmetered=s&&!a?this.unmetered+1:0,a&&(this.stats.first.metered??=t),this.w>=1&&(this.stats.first.faded??=t);const r=s!==null&&this.programReady()&&(a||this.w>0||!this.useBackgroundMeter()&&this.unmetered>io);this.retiring&&this.retOut!==null&&r&&(this.retOut=Math.max(0,this.retOut-e)),this.retOut===0&&this.outAt===null&&(this.outAt=t);const n=!!this.retiring&&this.retOut!==null&&(this.retOut>0||t-(this.outAt??t)<1e3*this.holdS),o=r&&(!n||this.w>0);if(this.w=o?Math.min(1,this.w+e):0,this.retiring&&this.w>=1){const l=this.retiring;this.retiring=null,this.retShare=0,this.retOut=null,this.outAt=null,this.defer(()=>this.delPair(l))}this.stats.w=this.w}programReady(){if(this.stats.failed)return!1;if(this.linked)return!0;if(this.progQueue.length||!this.pX||!this.pR||!this.pRed||!this.pC||this.pM.length<3)return!1;const t=[this.pX,this.pR,this.pRed,this.pC,...this.pM,...this.astra?.pending??[]];if(!t.every(e=>e.done()))return!1;try{for(const e of t)e.check();return this.linked=!0,this.stats.first.linked??=performance.now(),!0}catch(e){return this.fail(`zoneCurtainCompose: ${e instanceof Error?e.message:String(e)}`),!1}}linked=!1;fdt(){if(!this.fdts.length)return 1/60;const t=[...this.fdts].sort((e,s)=>e-s);return Math.min(.1,Math.max(1/240,t[t.length>>1]))}programs(t,e){const s=e.res;if(this.selectAccumulation(t,e.floatBlend),this.stats.first.programs??=performance.now(),j()&&this.atlasActive&&!this.debugScene&&!this.debugHold){const a=this.astra=s.transaction(()=>new fi(s,this.seed,e.lite?"phone":this.astraTier,this.progQueue));this.accFmt=t.RGBA16F,this.stats.target="rgba16f",this.vaoD=t.createVertexArray(),s.vaos.add(this.vaoD),this.progQueue.push(()=>{this.pX=s.programDeferred("astraFoot",k,a.footSource,!0)},()=>{this.pR=s.programDeferred("astraCurtain",k,a.curtainSource,!0)},()=>{this.pRed=s.programDeferred("astraRed",k,a.redSource,!0)})}else this.progQueue=this.rasterProgramRequests(t,s);this.progQueue.push(()=>{this.pC=s.programDeferred("zoneCurtainCompose",k,this.astra?Wa(Ee):this.opt.fixedAtlas?Ci:Ee,!!this.astra)},()=>{this.pM.push(s.programDeferred("zoneCurtainMeter",k,Xr,!!this.astra))},()=>{this.pM.push(s.programDeferred("zoneCurtainMeterBlock",k,Wr,!!this.astra))},()=>{this.pM.push(s.programDeferred("zoneCurtainMeterFinal",k,Gr,!!this.astra))}),t.getExtension("KHR_parallel_shader_compile")?this.askPrograms(1/0):this.astra||this.askPrograms(1),this.astra||this.initRasterObjects(t,s)}referenceBands(){return this.opt.envBands===16?[16]:[16,this.opt.envBands]}tablesFor(t,e){return!this.fastAtlasBake||e?this.tables:this.referenceTables??=this.res.transaction(()=>this.tableTextures(t,this.referenceBands().map(s=>ar(rr(Er(),s)))))}ptOf(t,e,s,a){if(!t.length)return null;const r=this.scene.level;let n=this.refCpu.get(r);return n||(n=Ar($t[r]),this.refCpu.set(r,n)),Mr(t,e,n,s,a)}wavesOf(t,e,s,a){const r=$t[this.scene.level],[n,o]=a?[-760,760]:this.footRange(s);return{x0:n,x1:o,ev:t.msg.wx?ro(t.msg.wx.pulses,e,n,o,Us):_r(r,this.scene,e,n,o,Us)}}mapCameraOf(t,e=this.opt.margin,s=1){const[a,r,n]=t.dir,o=Math.atan2(a,r)*180/Math.PI,l=Math.asin(Math.max(-1,Math.min(1,n)))*180/Math.PI,c=Math.min(150,Math.max(.5,t.fovDeg)),h=Math.min(t.pitchDeg??this.opt.pitchDegMax,c/128)*s;let u=ws(o,l,c,Math.round(c/h),e);return u.size>this.opt.maxMapSize&&(u=ws(o,l,c,Math.round(c/h*this.opt.maxMapSize/u.size),e)),u}track(t){const e=performance.now(),s=[t.dir[0],t.dir[1],t.dir[2]],a=this.hist;for(this.view={dir:s,fovDeg:t.fovDeg},a.push({t:e,d:s});a.length>2&&e-a[0].t>150;)a.shift();this.omega=a.length>=2&&e-a[0].t<=400?ya(a):{axis:[0,0,1],rate:0}}standingNeedsMap(){const t=this.view;if(!t||!this.A||!this.B)return!1;const e=ts(t.dir,t.fovDeg*Math.PI/360,this.A.cam,this.B.cam,null,this.alphaNow(),this.nCur,9);return e.sA+e.sB<e.n-.001}wideStep(t,e,s){const a=this.wide;if(!this.debugWide||this.debugMaps)return!1;const r=this.opt.fixedAtlas,n=r?this.atlasBakeSlices:Re,o=n*5,l=r&&this.atlasCadence!==null&&this.debugWideMoving===null,c=r?this.atlasBatchCount():this.debugWideMoving??(s?jn:1);let h=!1;for(let u=0;u<c;u++){if(!a.job){const f=r?this.nextAtlasNativeInterval():null,d=(f??(l?Math.ceil(o/c):o/c))*this.fdt(),m=this.atlasActive?fn(e.tModel,d,this.ring[0].t,this.ring.at(-1).t,a.B?.T??null):e.tModel+2*d;if(m===null)return h;a.acc??=r?this.newAtlas():this.newWideMap(Ti(Os)),a.job=this.job(m,a.acc.cam,!0),a.nativeInterval=f,r&&!this.demandEnabled&&this.cullAtlas(a.acc,a.job),a.acc.T=a.job.T,a.acc.kR=a.job.X.S[1].msg.kR,a.slice=0,a.startedAt=performance.now(),a.job.miss&&this.stats.follow.wideMisses++,this.demandEnabled&&r?this.startAtlasJob(t,a.acc,a.job):(this.clearMap(t,a.acc),this.rememberMeterJob(a.acc,a.job),this.drawRed(t,a.acc,a.job))}if(a.slice<o&&(this.drawFaceSlice(t,this.faceOf(a.acc,a.slice%5),a.job,Math.floor(a.slice/5),n),a.slice++,h=!0),a.slice===o){if(this.atlasActive&&!a.time.mayRotate(a.B?.T??null)||l&&this.useBackgroundMeter()&&this.w===0&&a.B)return h;r&&(this.demandEnabled&&this.coverDemand(t,a.acc),a.job.bake&&Object.assign(this.bakeStats,a.job.bake),this.noteShown(e.tModel,a.acc.T,a.B?.T??-1/0,a.job),this.stats.first.maps??=performance.now(),a.time.shown??=a.acc.T);const f=a.A;a.A=a.B,a.B=a.acc,a.acc=f,a.job=null,a.rot=0,a.blendFrames=l?a.nativeInterval??Math.ceil(o/c):null;const d=this.stats.follow;if(d.wideMaps++,d.wideFrames=a.blendFrames??o/c,d.wideMs=performance.now()-a.startedAt,d.wideSize=a.B.n,l)return h}else a.rot++}return h}newMap(t,e=this.mapCameraOf(t)){const s=this.res,a=s.gl;a.activeTexture(a.TEXTURE15);const r={cam:e,n:e.size,core:s.target(e.size,e.size,this.accFmt,a.RGBA),env:s.target(e.size/2,e.size/2,this.accFmt,a.RGBA),T:0,kR:0,reading:null,readKey:"",gen:0,red:null};return a.activeTexture(a.TEXTURE0),r}delMap(t){this.demandEnabled&&this.demandEnds.delete(t),this.releaseMeterJob(t),super.delMap(t)}recenter(t,e){const s=this.mapCameraOf(t);if(e&&e.n===s.size)return e.cam=s,e;if(e){const a=e;this.defer(()=>this.delMap(a))}return this.newMap(t,s)}clearMap(t,e){this.releaseMeterJob(e),super.clearMap(t,e)}rememberMeterJob(t,e){if(!this.useBackgroundMeter()||this.debugHold||!t.filtered||!t.cube)return;const{S:s,w:a,u2:r,wc:n}=e.X,o=s.map(l=>l.msg.id);t.meterJob={id:++this.meterMapId,t:e.T,level:this.scene.level,ids:o,interp:{w:a,u2:r,wc:n},kR:s[1].msg.kR,red:e.red,pulse:e.pt,atlas:t.cube,atlasFast:this.fastAtlasBake},this.postMeter({cmd:"pin",ids:o})}releaseMeterJob(t){t.meterJob&&(this.postMeter({cmd:"unpin",ids:t.meterJob.ids}),t.meterJob=null)}job(t,e,s=!1){const a=this.ring;let r=-1;for(let p=0;p<a.length-1;p++)a[p].t<=t+1e-9&&(r=p);let n=!1;r<0&&(r=0),t>a[a.length-1].t+1e-9&&(n=!0,t=a[a.length-1].t,r=a.length-2);const o=!a[r+2],l=a[Math.max(0,r-1)],c=a[r],h=a[r+1],u=a[r+2]??(this.stats.miss3++,h),f=Math.min(1,Math.max(0,(t-c.t)/(h.t-c.t))),{x0:d,x1:m,ev:x}=this.wavesOf(c,t,e,s);return this.stats.eventsDropped+=x.dropped,{T:t,X:{S:[l,c,h,u],...bs(this.opt.mode,f)},events:x.events,dropped:x.dropped,miss:n,red:Is(c,h,f),miss3:o,pt:this.ptOf(x.events,t,d,m)}}footRange(t){let e=1/0,s=-1/0;for(const a of[-1,0,1])for(const r of[-1,0,1]){const n=[0,1,2].map(c=>t.f[c]+a*t.tanH*t.r[c]+r*t.tanH*t.up[c]),o=Math.hypot(n[0],n[1],n[2]),l=n[2]/o;if(!(l>.02)){e=Math.min(e,-700),s=Math.max(s,700);continue}for(const c of[84,300]){const h=er(c,l)*n[0]/o;e=Math.min(e,h),s=Math.max(s,h)}}return[Math.max(-760,e-60),Math.min(760,s+60)]}fillMap(t,e,s){const a=this.job(s,e.cam,!!e.cube),r=e.filtered?this.atlasBakeSlices:this.nCur;e.T=a.T,e.kR=a.X.S[1].msg.kR,e.pt=a.pt,e.filtered&&this.demandEnabled?this.startAtlasJob(t,e,a):(e.filtered&&this.cullAtlas(e,a),this.clearMap(t,e),this.rememberMeterJob(e,a),this.drawRed(t,e,a));for(let n=0;n<r;n++)this.drawSlice(t,e,a,n,r);return a.bake&&Object.assign(this.bakeStats,a.bake),e}segmentRanges(t,e,s,a){const r=e.meterCrop?.[t==="core"?"core":"env"];return r&&(!r[2]||!r[3])?[]:super.segmentRanges(t,e,s,a)}drawFaceSlice(t,e,s,a,r){if(this.bakeStats.limit&&e.filtered&&(s.bake??={calls:0,vertices:0}),this.demandEnabled&&e.faceIndex!==void 0&&!e.meterCrop){const h=this.demandRanges.get(s);if(h){const u=h[e.faceIndex];if(!u)return[];e.meterCrop=u}}const n=this.points;if(!n||!e.filtered)return this.demandEnabled&&!s.pt&&(t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,this.kTex)),super.drawFaceSlice(t,e,s,a,r);const o=this.tablesFor(t,!0),l=h=>n.loc.get(h);t.useProgram(n.prog),this.bindSegmentView(t,n,e,s.X,a,r,s,!0),this.res.bindTex(15,this.windowMass,n,"uWindowMass"),t.uniform1f(l("uCut2"),this.opt.cut**2),t.uniform1f(l("uPInv"),1/($t[this.scene.level].pulse5?.sig??14)),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.blendEquation(t.FUNC_ADD),t.enable(t.SCISSOR_TEST);let c=0;for(const h of this.groups(o)){const u=this.segmentRanges(h.set,e,s.X,s);if(!u.length)continue;const f=o[h.tab],d=f.meta,m=Math.ceil(d.B/r),x=e[h.tgt],p=x.x0??0,v=x.y0??0,{w:b,h:w}=x;this.bindSegmentGroup(t,n,e,s.X,h,f),this.res.bindTex(0,f.tex,n,"uTab"),t.uniform1f(l("uN"),d.n),t.uniform4f(l("uTabD"),d.width,d.height,d.tilesX,d.tiledW),t.uniform1f(l("uTexH"),d.tiledH),t.bindFramebuffer(t.FRAMEBUFFER,x.fbo),t.viewport(p,v,b,w),t.uniform2f(l("uRasterSize"),b,w),t.uniform1f(l("uOff"),p),t.uniform1f(l("uYOff"),v),t.uniform1f(l("uSwapXY"),h.tgt==="env"&&b>w?1:0);const E=e.meterCrop?.[h.tgt];for(const[y,g,A,T]of Pi(E?.[2]??b,E?.[3]??w,Bi(this.bakeStats.limit))){const R=y+(E?E[0]-p:0),M=g+(E?E[1]-v:0);t.scissor(p+R,v+M,A,T),t.uniform4f(l("uPointBox"),R,M,R+A,M+T);for(let S=0;S<m;S++){t.vertexAttrib1f(12,S);for(const[_,F]of u)F&&(t.drawArrays(t.POINTS,_,F),s.bake.calls++,c+=F)}}}return s.bake.vertices+=c,this.stats.segsLastSlice=c,t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.bindVertexArray(null),t.activeTexture(t.TEXTURE0),[]}rasterProgram(t){return this.fastAtlasBake&&!t?this.referenceRaster??=this.res.program("zoneCurtainReferenceRaster",Ai,Si):this.pR}sliceSegs(t,e,s){const a=this.tablesFor(this.res.gl,s?!!s.filtered:this.opt.fixedAtlas);return this.groups(a).reduce((r,n)=>r+Math.ceil(a[n.tab].meta.B/e)*Math.max(...t.S.map(o=>o.n[n.set])),0)}bindMaps(t,e,s,a,r=!1){const n=s.wide??null,o=s.fine??1;if(n?.A.filtered&&n.B.filtered&&o===0){const l=n.alpha===1?n.B:n.A,c=l===n.B?0:n.alpha;if(t.activeTexture(t.TEXTURE0+a),t.bindTexture(t.TEXTURE_2D,l.core.tex),t.activeTexture(t.TEXTURE1+a),t.bindTexture(t.TEXTURE_2D,l.env.tex),t.activeTexture(t.TEXTURE2+a),t.bindTexture(t.TEXTURE_2D,n.B.core.tex),t.activeTexture(t.TEXTURE3+a),t.bindTexture(t.TEXTURE_2D,n.B.env.tex),t.uniform1i(e.loc.get("cC"),a),t.uniform1i(e.loc.get("cE"),a+1),t.uniform1i(e.loc.get("dC"),a+2),t.uniform1i(e.loc.get("dE"),a+3),!r){for(const h of["aC","aE","bC","bE"])t.uniform1i(e.loc.get(h),a);t.uniform1f(e.loc.get("uFine"),0),t.uniform1f(e.loc.get("uHasW"),1)}t.uniform2f(e.loc.get("cT"),n.A.cam.tanH,n.A.n),t.uniform1f(e.loc.get("uAlphaW"),c),t.uniform1f(e.loc.get("uKC"),s.A.kR>0?n.A.kR/s.A.kR:1),t.uniform1f(e.loc.get("uCubic"),this.debugCubic?1:0),t.uniform1f(e.loc.get("uAtlasFilter"),1);return}[["a",s.A,a],["b",s.B,a+2],["c",n?.A??s.A,a+4],["d",n?.B??s.B,a+6]].forEach(([l,c,h])=>{(l==="a"||l==="b")&&(t.uniform3fv(e.loc.get(l+"F"),c.cam.f),t.uniform3fv(e.loc.get(l+"R"),c.cam.r),t.uniform3fv(e.loc.get(l+"U"),c.cam.up),t.uniform2f(e.loc.get(l+"T"),c.cam.tanH,c.n)),t.activeTexture(t.TEXTURE0+h),t.bindTexture(t.TEXTURE_2D,c.core.tex),t.uniform1i(e.loc.get(l+"C"),h),t.activeTexture(t.TEXTURE1+h),t.bindTexture(t.TEXTURE_2D,c.env.tex),t.uniform1i(e.loc.get(l+"E"),h+1)}),t.uniform2f(e.loc.get("cT"),n?n.A.cam.tanH:1,n?n.A.n:2),t.uniform1f(e.loc.get("uAlpha"),s.alpha),t.uniform1f(e.loc.get("uReveal"),ti(s.alpha,this.nCur)),t.uniform1f(e.loc.get("uFine"),n?o:1),t.uniform1f(e.loc.get("uHasW"),n?1:0),t.uniform1f(e.loc.get("uAlphaW"),n?.alpha??0),t.uniform1f(e.loc.get("uKC"),n&&s.A.kR>0?n.A.kR/s.A.kR:1),t.uniform1f(e.loc.get("uCubic"),this.debugCubic?1:0),t.uniform1f(e.loc.get("uAtlasFilter"),n?.A.filtered?1:0)}debugCubic=!0;display(t,e,s,a,r,n,o=null,l=1){const c=this.res;this.pD??=c.program("zoneCurtainDisplay",k,zr);const h=this.pD;t.useProgram(h.prog),t.bindVertexArray(this.vaoD),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.viewport(0,0,e.w,e.h),t.uniform3fv(h.loc.get("uF"),s.f),t.uniform3fv(h.loc.get("uR"),s.r),t.uniform3fv(h.loc.get("uU"),s.up),t.uniform1f(h.loc.get("uTanH"),s.tanH),t.uniform1f(h.loc.get("uSize"),e.w);const u=o&&"A"in o&&"alpha"in o?o:null;this.bindMaps(t,h,{A:a,B:r,alpha:n,wide:u,fine:l},0),t.drawArrays(t.TRIANGLES,0,3),t.bindVertexArray(null),t.activeTexture(t.TEXTURE0)}debugShown(t,e,s){const a=this.maps();a&&((a.fine??1)===0&&a.wide?this.display(t,e,s,a.wide.A,a.wide.B,a.wide.alpha,a.wide,0):this.display(t,e,s,a.A,a.B,a.alpha,a.wide??null,a.fine??1))}debugShownOf(t,e,s,a){a.cube?this.display(t,e,s,a,a,0,{A:a,B:a,alpha:0},0):this.display(t,e,s,a,a,0,null,1)}debugReferenceKinds=["fine","wide"];debugReference(t,e,s){if(this.lastT===null||this.ring.length<4)return null;const a=xt(t),r={dir:[s.dir[0],s.dir[1],s.dir[2]],fovDeg:s.fovDeg};try{const n=Math.min(this.opt.pitchDegMax,Math.min(150,Math.max(.5,s.fovDeg))/128),o=this.newMap(r,e==="wide"?this.mapCameraOf(r,this.opt.margin,Os/n):this.mapCameraOf(r));return this.fillMap(t,o,this.lastT)}finally{bt(t,a)}}debugReferenceDone(t){this.delMap(t)}debugState(){return{ring:this.ring.map(t=>({t:t.t,k:t.k,sets:t.msg.sets})),tables:this.tables?.map(t=>t.meta)??null,scene:this.scene,A:this.A,B:this.B,Ta:this.Ta,Tb:this.Tb,trash:this.trash.length,w:this.w,retiring:this.retiring!==null,retShare:this.retShare}}debugJob(t,e,s,a){const r=t.map(c=>this.ring[c]),{x0:n,x1:o,ev:l}=this.wavesOf(r[1],s,a,!1);return{T:s,X:{S:r,...bs(this.opt.mode,e)},events:l.events,dropped:l.dropped,miss:!1,red:Is(r[1],r[2],e),pt:this.ptOf(l.events,s,n,o)}}async debugRun(t,e,s,a,r){this.res=e,this.worker&&this.restart(),this.flush(),this.scene=s,this.key=JSON.stringify(s),this.lastT=null,this.start({tModel:a[0]+this.opt.dt}),this.pX||(this.initDiagnosticBake(t,e),this.programs(t,{res:e,floatBlend:r})),this.askPrograms(1/0),this.inFlight=!0;for(const l of a)this.post({cmd:"state",id:++this.reqId,t:l,cull:null});const n=performance.now();for(;this.pending.length<a.length||!(this.tables||this.pendingTables)||!this.programReady();){if(this.stats.failed)throw new Error(this.stats.failed);if(performance.now()-n>12e4)throw new Error("zoneCurtain debugRun: no states after 120 s");await new Promise(l=>{this.waiters.push(l),setTimeout(l,100)})}const o=xt(t);try{this.take(t,!0)}finally{bt(t,o)}}readOut(t,e,s){const a=new Float32Array(s*J);return t.bindBuffer(t.ARRAY_BUFFER,this.out.buf),t.getBufferSubData(t.ARRAY_BUFFER,e*J*4,a),t.bindBuffer(t.ARRAY_BUFFER,null),a}readTarget(t,e){const s=new Float32Array(e.w*e.h*4);return t.bindFramebuffer(t.FRAMEBUFFER,e.fbo),t.readPixels(e.x0??0,e.y0??0,e.w,e.h,t.RGBA,t.FLOAT,s),s}}const qs=[2,5,5],Hs=/  int r = max\(max\(u_r1, u_r2\), u_r3\);\n  for \(int i = 1; i < 128; i\+\+\) \{\n    if \(i > r\) break;\n([\s\S]+?)\n  \}/;function lo(i){const t=Hs.exec(i)?.[1];if(!t)throw new Error("Expected the fused output-spot loop");const e=t.replace(/if \(inBounds\([ab], size\)\) /g,""),s=Array.from({length:Math.max(...qs)},(a,r)=>{const n=r+1;return`  {
${e.replace(/^    if \(i <= u_r([123])\) (\{.*\})$/gm,(l,c,h)=>n<=qs[Number(c)-1]?`    ${h}`:"").replace(/\bi\b/g,String(n))}
  }`});return i.replace(Hs,s.join(`
`)).replace(/^uniform int u_r[123];\n/gm,"").replace(/u_t1\[32\]/,"u_t1[1]").replace(/(u_t[23])\[32\]/g,"$1[2]")}class go{constructor(t){this.res=t,this.parallel=!!t.gl.getExtension("KHR_parallel_shader_compile")}res;h=null;pending=null;idle=null;stopped=!1;parallel;pair=null;error=null;get state(){return this.error?"failed":this.pair?"ready":this.h?this.pending?"linking-v":"waiting-v":this.pending?"linking-h":"waiting-h"}warm(t){this.stopped||this.error||this.pair||this.idle!==null||typeof requestIdleCallback!="function"||(this.idle=requestIdleCallback(e=>{if(this.idle=null,!(this.stopped||e.timeRemaining()<=0||this.res.gl.isContextLost()||!t()))try{if(this.pending){if(!this.pending.done())return;this.pending.check(),this.accept(this.pending),this.pending=null}else{const s=this.h?"zoneSpotDragV":"zoneSpotDragH",a=lo(this.h?ta:ea);this.parallel?this.pending=this.res.programDeferred(s,k,a):this.accept(this.res.program(s,k,a))}}catch(s){this.error=String(s),this.release()}}))}cancelWarmup(){this.idle!==null&&(cancelIdleCallback(this.idle),this.idle=null)}accept(t){this.h?this.pair={h:this.h,v:t}:this.h=t}dispose(){this.stopped=!0,this.cancelWarmup(),this.release()}release(){for(const t of[this.h,this.pair?.v,this.pending])this.res.deleteProgram(t?.prog);this.h=this.pending=this.pair=null}}function co(){const i=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;return ha(i,new URLSearchParams(Pt()).get("astraTier"),Xe.getState().compare.enabled)}const ho=_e();function Ue(i,t=i.view.centerMm){const e=i.horizonFrame,s=i.view.point,a=i.view.skyFrame,r=i.geometry.focalMm;if(!e||!a)return null;const n=[t[0]/r,t[1]/r,1],o=[0,1,2].map(u=>s[u]*n[0]+s[3+u]*n[1]+s[6+u]*n[2]);if(!(o[2]>1e-6))return null;const l=[0,1,2].map(u=>a.axis[u]+o[0]/o[2]*a.west[u]+o[1]/o[2]*a.north[u]),c=Math.hypot(l[0],l[1],l[2]),h=u=>(l[0]*u[0]+l[1]*u[1]+l[2]*u[2])/c;return[h(e.east),h(e.north),h(e.zenith)]}const re={testSeed:null,on:sa()};function uo(i){const t={pinned:Ye.zoneSeed,automated:Ye.automation,reducedMotion:oa(),random:la};return re.testSeed??i?.seedOf(t)??ca(t)}function $s(i){const t=i.zoneCurtain;if(t?.astraAttempt&&!j()){t.stats.failed?t.retireFailure():t.dispose(),i.zoneCurtain=null;return}!t||t.stats.failed||(t.meterOptics=i.setup?.zoneMeterOptics??null,t.meterWake=i.setup?.zoneMeterWake,t.meterHeld=i.setup?.zoneMeterHeld??!1)}function To(i,t,e){const s=i.zoneCurtain;return(s?s.atlasActive:re.on)?(fo(i,t,e),!0):!1}function fo(i,t,e){if(i.zoneCurtain?.astraAttempt&&!j()&&$s(i),i.zoneCurtain?.stats.failed)return null;const s=j()&&re.on?Ue(t,[0,0]):Ue(t),a=s??(i.zoneCurtain?.demandEnabled?[0,0,1]:null);if(!a)return i.zoneCurtain;let r=i.zoneCurtain;if(!r){r=i.zoneCurtain=new oo({fixedAtlas:re.on},void 0,uo(i.zoneObservation),aa()),r.caps=no(t.gl,t.res,t.floatBlend),r.meterWake=i.setup?.zoneMeterWake,r.caps.reason&&r.fail(`capability: ${r.caps.reason}`),r.caps.reason&&console.warn("[zoneCurtain] this device cannot run the new curtain; the old aurora stays:",r.caps.reason);const m=new URLSearchParams(Pt());if(r.debugKeepStates=m.get("zoneKeepStates")==="1",!j()&&!r.stats.failed&&r.opt.fixedAtlas&&m.get("zoneMeterRef")!=="1"&&r.enableBackgroundMeter(()=>new Worker(new URL(""+new URL("zone-meter.worker-D6d0ZQ-3.js",import.meta.url).href,import.meta.url),{type:"module"})),r.stats.failed)return null;r.initDiagnosticBake(t.gl,t.res)}$s(i);const n=t.geometry,o=2*Math.atan(n.cathodeRadiusMm/n.focalMm)*180/Math.PI;j()&&(r.astraTier=co(),r.astraDiameter=2*n.cathodeRadiusMm/n.pitchMm);const l=ra(n.pitchMm,n.focalMm)*Math.atan(n.pitchMm/n.focalMm)*180/Math.PI;if(r.demandEnabled){const m=t.view.skyFrame,x=t.horizonFrame;r.setDemandView(s&&m&&x?{sky:[m.west,m.north,m.axis],horizon:[x.east,x.north,x.zenith],origin:t.originMm,pitch:n.pitchMm,size:[t.gridSize,t.gridSizeY],radius:n.cathodeRadiusMm,focal:n.focalMm,point:t.view.point}:null)}const c=mo(t.gl,r),h=r.stats.frames,u=Xe.getState().view.integrationMs,f=u>0?u/1e3:na,d=t.depositScissor?.[2]>0?t.depositScissor:void 0;return r.frame({gl:t.gl,res:t.res,tModel:e.timeS-(i.setup?.startS??0),dir:a,fovDeg:o,level:e.level??0,seed:r.seed,floatBlend:t.floatBlend,dtSeconds:t.dtSeconds,lite:e.detail==="lite",pitchDeg:l,holdS:f,depositScissor:d}),c&&po(t.gl,c,r.stats.frames>h),r.stats.failed?null:r}const Ui={on:!1,sliceMs:[],otherMs:[],disjoint:0,queries:[]};function mo(i,t){const e=Ui;if(!e.on&&!e.queries.length||t.caps?.timerQuery===!1)return null;const s=i.getExtension("EXT_disjoint_timer_query_webgl2");if(!s)return null;for(;e.queries.length;){const{q:r,slice:n}=e.queries[0];if(!i.getQueryParameter(r,i.QUERY_RESULT_AVAILABLE))break;e.queries.shift(),i.getParameter(s.GPU_DISJOINT_EXT)?e.disjoint++:(n?e.sliceMs:e.otherMs).push(Number(i.getQueryParameter(r,i.QUERY_RESULT))/1e6),i.deleteQuery(r)}if(!e.on||e.queries.length>=8)return null;const a=i.createQuery();return a&&i.beginQuery(s.TIME_ELAPSED_EXT,a),a}function po(i,t,e){const s=i.getExtension("EXT_disjoint_timer_query_webgl2");i.endQuery(s.TIME_ELAPSED_EXT),Ui.queries.push({q:t,slice:e})}function Ao(i,t,e,s,a,r){if(i.astra){if(!i.weight())return;try{i.astra.eye.begin(t)}catch(o){t.res.bindTarget(t.targets.starDyn),i.fail(String(o));return}}i.compose(t.gl,s.u_auRate,s.u_auClass,e.level??0,1,o=>{t.viewUniforms(o),t.bindHorizon(o,0),t.bindLut(o,1),t.res.bindTex(10,a,o,"u_auExt"),t.res.bindTex(11,r,o,"u_cloud"),js(t.gl,o,{u_auExtOn:s.u_auExtOn,u_auRatioCap:s.u_auRatioCap,...ia(e.cloud)})},()=>t.draw(),e.extinction)}function Ro(i,t,e,s){const a=Ue(t,[0,0]);if(!a)return;const r=t.geometry;i.meter(t.gl,{axis:a,radiusDeg:Math.atan(r.cathodeRadiusMm/r.focalMm)*180/Math.PI,level:e.level??0,cls:ho,rates:e.rates,ext:e.extinction,snapshot:Xe.getState().view.paused,bind:n=>{t.bindHorizon(n,0),t.bindLut(n,1),t.res.bindTex(4,s,n,"u_auExt"),js(t.gl,n,{u_auExtOn:e.extinction?1:0})}})}export{go as ZoneSpotDrag,To as prepareZoneFrame,$s as syncZoneMeter,Ue as viewAxisEnu,re as zoneAtlas,Ao as zoneCompose,fo as zoneFrame,Ui as zoneGpuTimer,Ro as zoneMeter,uo as zoneWeatherSeed};
