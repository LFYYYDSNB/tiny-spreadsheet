import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const e=v=>v&&typeof v.e==='string';
const v1={e:'#VALUE!'},v2={e:'#DIV/0!'},v3={e:'#REF!'},v4={e:'#NAME?'},v5={e:'#N/A'},v6={e:'#NUM!'},v7={e:'#CIRC!'};
const A3=Array.isArray;
const P2=Date.UTC(1899,11,30);
const T=/(\d*\.?\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/y;
const N2=/^\s*([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(%?)\s*$/;
const A=s=>[s.charCodeAt()-64,+s.slice(1)];
function W(text){
const Y=[],F2=[];
for(const l of text.split('\n')){
if(!l)continue;
const p=l.split('\t'),[c,r]=A(p[0]),s=p[1],f=s[0]==='=',x={c,r,f,t:f?s.slice(1):null,v:f?undefined:(s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s),y:0};
Y[r*32+c]=x;if(f)F2.push(x)}
const S2=[];
const V=(c,r)=>{
const x=Y[r*32+c];
if(x===undefined)return null;
if(!x.f)return x.v;
if(x.v!==undefined)return x.v;
let k=S2.indexOf(x);
if(k>=0){while(k<S2.length)S2[k++].y=1;return v7}
S2.push(x);
const z=Q(x.t);
S2.pop();
return x.v=x.y?v7:z===null?0:z};
function Q(src){
const ts=[];T.lastIndex=0;
for(let m;T.lastIndex<src.length&&(m=T.exec(src));)ts.push(m);
let i=0;
const o=z=>ts[i]?.[5]===z;
const sk=()=>{let d=0;for(;;){const t=ts[i];if(t===undefined)break;const z=t[5];if(z==='(')d++;else if(z===')'){if(!d)break;d--}else if(z===','&&!d)break;i++}};
const sa=()=>{if(!o(')')){sk();while(o(',')){i++;sk()}}i++};
const k=l=>{let a=l>4?u():k(l+1);while(l<5&&[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']][l].includes(ts[i]?.[5])){const p=ts[i++][5];a=b2(p,a,k(l+1))}return a};
const u=()=>{let a;if(o('-')){i++;a=N(u());if(!e(a))a=-a||0}else if(o('+')){i++;a=u()}else a=r();while(o('%')){i++;a=N(a);if(!e(a))a/=100}return a};
const r=()=>{
const t=ts[i++]||[];
if(t[1])return+t[1];
if(t[2])return t[2].slice(1,-1).replace(/""/g,'"');
if(t[3]){
const[q,y]=t[3].replace(/\$/g,'').split(':').map(A);
return[q[0],q[1],(y||q)[0],(y||q)[1]]}
if(t[4]){
const w=t[4].toUpperCase();
if(o('(')){
i++;
if(w==='IF'){
const c=B(k(0));i++;
if(e(c)){sa();return c}
let z;
if(c)z=k(0);else sk();
if(o(',')){i++;if(c)sk();else z=k(0)}
i++;
return z??false}
const f=G[w];
if(f===undefined){sa();return v4}
const a=[];
while(!o(')')){a.push(k(0));if(o(','))i++}
i++;
return f(a)}
return w==='TRUE'?true:w==='FALSE'?false:v4}
if(t[5]==='('){const z=k(0);i++;return z}
return v1};
return R2(k(0))}
const R2=z=>!A3(z)?z:z[0]===z[2]&&z[1]===z[3]?V(z[0],z[1]):v1;
const N=v=>{v=R2(v);return typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?+v:(m=>m===null?v1:m[2]?+m[1]/100:+m[1])(N2.exec(v))};
const S=v=>{v=R2(v);return typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)};
const B=v=>{v=R2(v);return typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:v1};
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const Z3=y=>typeof y==='number'?0:typeof y==='string'?'':false;
const U=(a,b)=>{
a??=Z3(b);b??=Z3(a);
const r=R(a)-R(b);
if(r)return r<0?-1:1;
if(R(a)===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
return+a<+b?-1:+a>+b?1:0};
const M=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
const H=a=>{const l=a.flatMap(n=>A3(n)?M(n):[N(n)]);const z=l.find(e);if(z)return z;return l.filter(z=>typeof z==='number')};
const J2=(z,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||R(x)!==R(z))continue;const o=U(x,z);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const w=z=>e(z)?z:z|0;
const d=(a,l)=>{const t=S(a[0]);if(e(t))return t;const n=a.length===2?w(N(a[1])):1;if(e(n))return n;if(n<0)return v1;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const g=(a,k)=>{let n=N(a[0]);if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return v6;const d=new Date(P2+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const Z4=z=>e(z)?z:z===null?v5:z;
const Ag=(a,f)=>{const x=H(a);return e(x)?x:f(x)};
const G={
SUM:a=>Ag(a,x=>x.reduce((s,y)=>s+y,0)),
AVERAGE:a=>Ag(a,x=>x.length?x.reduce((s,y)=>s+y,0)/x.length:v2),
MIN:a=>Ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>Ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const q of a){const r=A3(q);for(const z of r?M(q):[q])if(typeof z==='number'||!r&&(typeof z==='boolean'||typeof z==='string'&&N(z)!==v1))n++}return n},
VLOOKUP:a=>{const z=Z4(a[0]);if(e(z))return z;const q=a[1];if(!A3(q))return v1;const c=w(N(a[2]));if(e(c))return c;const p=a.length===4?B(a[3]):true;if(e(p))return p;if(c<1)return v1;if(c>q[2]-q[0]+1)return v3;const k=J2(z,M([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return v5;return V(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=a[0];if(!A3(q))return v1;let r=w(N(a[1]));if(e(r))return r;let c=1;if(a.length===3){c=w(N(a[2]));if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return v1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return v3;return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const z=Z4(a[0]);if(e(z))return z;const q=a[1];if(!A3(q))return v1;let t=1;if(a.length===3){t=w(N(a[2]));if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return v5;const k=J2(z,M(q),t);return k<0?v5:k+1},
CONCAT:a=>{let s='';for(const z of a.flatMap(n=>A3(n)?M(n):[n])){const t=S(z);if(e(t))return t;s+=t}return s},
LEFT:a=>d(a,true),
RIGHT:a=>d(a,false),
LEN:a=>{const t=S(a[0]);return e(t)?t:t.length},
DATE:a=>{const[y,m2,d2]=a.map(n=>w(N(n)));const z=[y,m2,d2].find(e);if(z)return z;if(y<1900||y>9999)return v6;const s=(Date.UTC(y,m2-1,d2)-P2)/864e5;return s<61||s>2958465?v6:s},
YEAR:a=>g(a,0),
MONTH:a=>g(a,1),
DAY:a=>g(a,2)};
function b2(o,a,b){
if(o==='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t}
if('<=>'.includes(o[0])){
a=R2(a);b=R2(b);
if(e(a))return a;
if(e(b))return b;
const r=U(a,b);
return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}
const x=N(a);if(e(x))return x;
const y=N(b);if(e(y))return y;
if(o==='^'){if(x===0&&y===0)return v6;if(x===0&&y<0)return v2;const p=x**y;return p!==p?v6:p}
return o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:y===0?v2:x/y}
const F3=z=>e(z)?z.e:typeof z==='boolean'?(z?'TRUE':'FALSE'):typeof z==='string'?JSON.stringify(z):''+(z??0);
return F2.map(x=>'@ABCDEFGHIJKLMNOP'[x.c]+x.r+'\t'+F3(V(x.c,x.r))+'\n').join('')}
for(const d of readdirSync(I)){mkdirSync(O+'/'+d,{recursive:true});writeFileSync(O+'/'+d+'/values.txt',W(readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
