import*as F from'node:fs'
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
let{pow,trunc,floor,min,max,abs}=Math
let s,i,W,M,CY,CL,D,x,m,AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ',EV='#VALUE!',ED='#DIV/0!',ER='#REF!',EN='#NAME?',EA='#N/A',EU='#NUM!',EC='#CIRC!',FNS='SUM|AVERAGE|MIN|MAX|COUNT|CONCAT|IF|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY|VLOOKUP|INDEX|MATCH'.split('|')
let ty=v=>typeof v,ar=v=>Array.isArray(v),er=v=>ty(v)=='string'&&v[0]=='#',fi=v=>isFinite(v)?v:EU,w=v=>ar(v)?v.s?v[0]:EV:v,hd=(v,d)=>er(v)?v:ar(v)?EV:v==null?d:undefined
let N=v=>hd(v,0)??(ty(v)=='boolean'?v?1:0:ty(v)=='number'?v:(m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?+m[1]/(m[2]?100:1):EV)
let T=v=>hd(v,'')??(ty(v)=='boolean'?v?'TRUE':'FALSE':ty(v)=='number'?''+Number(v.toPrecision(15)):v)
let B=v=>hd(v,false)??(ty(v)=='boolean'?v:ty(v)=='number'?v!=0:(x=v.toUpperCase())=='TRUE'?true:x=='FALSE'?false:EV)
let Z=v=>er(x=N(v))?x:trunc(x)
let rk=v=>ty(v)=='number'?0:ty(v)=='string'?1:2
let cm=(a,b)=>{if(ty(a)=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
let cp=(a,o,b)=>{
 if(er(a))return a
 if(ar(a))return EV
 if(er(b))return b
 if(ar(b))return EV
 if(a==null&&b==null)return o=='='||o=='<='||o=='>='
 if(a==null)a=[0,'',false][rk(b)]
 if(b==null)b=[0,'',false][rk(a)]
 let d=rk(a)-rk(b)||cm(a,b)
 return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0
}
let V=r=>{
 if(r in M)return M[r]
 let c=W[r]
 if(c===undefined)return null
 if(CY.has(r))return M[r]=EC
 if(CL){CL.add(r);return 0}
 if(c[0]=='='){let S=s,J=i;s=c.slice(1);i=0;let v=E();s=S;i=J;return M[r]=v}
 if(c[0]=="'")return M[r]=c.slice(1)
 return M[r]=c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c
}
let rf=()=>{m=/^\$?([A-Z])\$?(\d+)/.exec(s.slice(i));if(!m)return null;i+=m[0].length;return[m[1].charCodeAt(0)-65,+m[2]]}
let rg=(a,b)=>{let o=[];for(let r=min(a[1],b[1]);r<=max(a[1],b[1]);r++)for(let c=min(a[0],b[0]);c<=max(a[0],b[0]);c++)o.push(V(AZ[c]+r));o.w=abs(a[0]-b[0])+1;return o}
let pr=()=>{
 let c=s[i]
 if(c=='('){i++;let v=E();i++;return v}
 if(c=='"'){m=/^"([^"]|"")*"/.exec(s.slice(i));i+=m[0].length;return m[0].slice(1,-1).replace(/""/g,'"')}
 if(c>='0'&&c<='9'||c=='.'){m=/^\d+\.?\d*|^\.\d+/.exec(s.slice(i));i+=m[0].length;return+m[0]}
 let r=rf()
 if(r){if(s[i]==':'){i++;return rg(r,rf())}return V(AZ[r[0]]+r[1])}
 m=/^[A-Za-z]+/.exec(s.slice(i))
 if(!m){i++;return EN}
 let nm=m[0].toUpperCase();i+=m[0].length
 if(s[i]=='('){i++;return fn(nm)}
 return nm=='TRUE'?true:nm=='FALSE'?false:EN
}
let U=()=>{
 if(s[i]=='-'){i++;x=N(U());return er(x)?x:fi(-x)}
 if(s[i]=='+'){i++;return U()}
 let v=pr()
 while(s[i]=='%'){i++;v=N(v);if(er(v))return v;v=fi(v/100);if(er(v))return v}
 return v
}
let pc=o=>{let k='&+-*/^'.indexOf(o);return k<0?1:2+(k>0)+(k>2)+(k>4)}
let E=(p=1)=>{
 let a=U()
 for(;;){
  m=/^(<>|<=|>=|=|<|>|&|\+|-|\*|\/|\^)/.exec(s.slice(i))
  if(!m)return a
  let o=m[0],q=pc(o)
  if(q<p)return a
  i+=o.length
  let b=E(q+1)
  if(o=='&')a=er(T(a))?T(a):er(T(b))?T(b):T(a)+T(b)
  else if(q==1)a=cp(a,o,b)
  else{let X=N(a),Y=N(b);a=er(X)?X:er(Y)?Y:o=='+'?fi(X+Y):o=='-'?fi(X-Y):o=='*'?fi(X*Y):o=='/'?Y?fi(X/Y):ED:X==0&&Y==0?EU:X==0&&Y<0?ED:fi(pow(X,Y))}
 }
}
let ag=()=>{
 let v=i,r=rf()
 if(r){
  if(s[i]==':'){i++;let r2=rf();if(s[i]==','||s[i]==')')return rg(r,r2)}
  else if(s[i]==','||s[i]==')'){let o=rg(r,r);o.s=1;return o}
  i=v
 }
 return E()
}
let fn=nm=>{let a=[];if(s[i]==')')i++;else for(;;){a.push(ag());if(s[i++]!=',')break}return ca(nm,a)}
let lk=(l,v,t)=>{let f=-1;for(let j=0;j<l.length;j++){x=l[j];if(x==null||er(x)||ty(x)!=ty(v))continue;let c=cm(x,v);if(!t){if(!c)return j}else if(t>0?c>0:c<0)break;else f=j}return f}
let ca=(nm,a)=>{
 let f=FNS.indexOf(nm),n=a.length
 if(f<0)return EN
 if(f<6){
  if(n<1)return EV
  let vs=[],o=''
  for(let X of a){
   if(ar(X))for(let v of X){
    if(f==4){if(ty(v)=='number')vs.push(1)}
    else if(f==5){let t=T(v);if(er(t))return t;o+=t}
    else{if(er(v))return v;if(ty(v)=='number')vs.push(v)}
   }else if(f==4){if(X!=null&&!er(X)&&(ty(X)!='string'||!er(N(X))))vs.push(1)}
   else if(f==5){let t=T(X);if(er(t))return t;o+=t}
   else{let y=N(X);if(er(y))return y;vs.push(y)}
  }
  if(f==4)return vs.length
  if(f==5)return o
  if(f==2)return vs.length?min(...vs):0
  if(f==3)return vs.length?max(...vs):0
  let t=0;for(let v of vs)t+=v
  if(!isFinite(t))return EU
  return f==0?t:vs.length?t/vs.length:ED
 }
 if(f==6){
  if(n<2||n>3)return EV
  let c=B(w(a[0]));if(er(c))return c
  return w(c?a[1]:n>2?a[2]:false)
 }
 if(f<9){
  if(n<1||n>2)return EV
  let t=T(w(a[0]));if(er(t))return t
  let k=n>1?Z(w(a[1])):1;if(er(k))return k
  if(k<0)return EV
  return f==7?t.slice(0,k):t.slice(max(0,t.length-k))
 }
 if(f==9){
  if(n!=1)return EV
  let t=T(w(a[0]));return er(t)?t:t.length
 }
 if(f==10){
  if(n!=3)return EV
  let q=a.map(v=>Z(w(v))),e=q.find(er)
  if(e)return e
  if(q[0]<1900||q[0]>9999)return EU
  let z=Date.UTC(q[0],q[1]-1,q[2])/864e5+25569
  return z>=61&&z<=2958465?z:EU
 }
 if(f<14){
  if(n!=1)return EV
  let v=N(w(a[0]));if(er(v))return v
  v=floor(v)
  if(!(v>=61&&v<=2958465))return EU
  let d=new Date((v-25569)*864e5)
  return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][f-11]
 }
 if(f==14){
  if(n<3||n>4)return EV
  let v=w(a[0]);if(er(v))return v;if(v==null)return EA
  let t=a[1];if(!ar(t))return EV
  let c=Z(w(a[2]));if(er(c))return c
  let p=n>3?B(w(a[3])):true;if(er(p))return p
  if(c<1)return EV
  if(c>t.w)return ER
  let r=lk(t.filter((_,j)=>j%t.w==0),v,p?1:0)
  return r<0?EA:t[r*t.w+c-1]
 }
 if(f==15){
  if(n<2||n>3)return EV
  let g=a[0];if(!ar(g))return EV
  let q=a.slice(1).map(v=>Z(w(v))),e=q.find(er)
  if(e)return e
  let h=g.length/g.w,r,c
  if(n==2){if(h==1&&g.w>1){r=1;c=q[0]}else{r=q[0];c=1}}else{r=q[0];c=q[1]}
  if(r<1||c<1)return EV
  if(r>h||c>g.w)return ER
  return g[(r-1)*g.w+c-1]
 }
 if(n<2||n>3)return EV
 let v=w(a[0]);if(er(v))return v;if(v==null)return EA
 let g=a[1];if(!ar(g))return EV
 let t=n>2?Z(w(a[2])):1;if(er(t))return t
 if(g.length/g.w>1&&g.w>1)return EA
 let r=lk(g,v,t>0?1:t<0?-1:0)
 return r<0?EA:r+1
}
let onC=x=>{let seen=new Set(),st=[...D[x]];while(st.length){let y=st.pop();if(y==x)return 1;if(!seen.has(y)){seen.add(y);st.push(...D[y])}}return 0}
let sv=txt=>{
 W={};M={};D={}
 let FL=[]
 for(let l of txt.split('\n')){
  let p=l.split('\t'),r=p[0],c=p[1]
  if(c==null)continue
  if(c[0]=='='){c=c.replace(/"([^"]|"")*"| /g,q=>q[0]=='"'?q:'');FL.push(r)}
  W[r]=c
 }
 CY=new Set();CL=new Set()
 for(let r of FL){CL.clear();s=W[r].slice(1);i=0;E();D[r]=[...CL].filter(y=>W[y]&&W[y][0]=='=')}
 CL=null
 for(let r of FL)if(onC(r))CY.add(r)
 let o=''
 for(let r of FL){let v=V(r);o+=r+'\t'+(v==null?'0':ty(v)=='number'?''+v:ty(v)=='boolean'?v?'TRUE':'FALSE':er(v)?v:ar(v)?EV:JSON.stringify(v))+'\n'}
 return o
}
for(let d of F.readdirSync(I)){
 let t
 try{t=F.readFileSync(I+'/'+d+'/workbook.txt','utf8')}catch{continue}
 F.mkdirSync(O+'/'+d,{recursive:true})
 F.writeFileSync(O+'/'+d+'/values.txt',sv(t))
}
