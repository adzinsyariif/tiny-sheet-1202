import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs'
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
let er=v=>typeof v=='string'&&v[0]=='#',ar=v=>Array.isArray(v),F=x=>isFinite(x)?x:'#NUM!'
let N=v=>{
 if(er(v))return v
 if(ar(v))return'#VALUE!'
 if(v==null)return 0
 if(typeof v=='boolean')return v?1:0
 if(typeof v=='number')return v
 let m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v)
 return m?+m[1]/(m[2]?100:1):'#VALUE!'
}
let T=v=>{
 if(er(v))return v
 if(ar(v))return'#VALUE!'
 if(v==null)return''
 if(typeof v=='boolean')return v?'TRUE':'FALSE'
 if(typeof v=='number')return v?String(Number(v.toPrecision(15))):'0'
 return v
}
let B=v=>{
 if(er(v))return v
 if(ar(v))return'#VALUE!'
 if(v==null)return false
 if(typeof v=='boolean')return v
 if(typeof v=='number')return v!=0
 let u=v.toUpperCase()
 return u=='TRUE'?true:u=='FALSE'?false:'#VALUE!'
}
let Z=v=>{let x=N(v);return er(x)?x:Math.trunc(x)}
let A2=(a,op,b)=>{
 let x=N(a);if(er(x))return x
 let y=N(b);if(er(y))return y
 if(op=='+')return F(x+y)
 if(op=='-')return F(x-y)
 if(op=='*')return F(x*y)
 if(op=='/')return y?F(x/y):'#DIV/0!'
 if(x==0&&y==0)return'#NUM!'
 if(x==0&&y<0)return'#DIV/0!'
 return F(Math.pow(x,y))
}
let C3=(a,b)=>{
 if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}
 return a<b?-1:a>b?1:0
}
let CP=(a,op,b)=>{
 if(er(a))return a
 if(ar(a))return'#VALUE!'
 if(er(b))return b
 if(ar(b))return'#VALUE!'
 if(a==null&&b==null)return op=='='||op=='<='||op=='>='
 if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false
 if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false
 let ra=typeof a=='number'?0:typeof a=='string'?1:2,rb=typeof b=='number'?0:typeof b=='string'?1:2,d
 if(ra!=rb)d=ra<rb?-1:1
 else d=C3(a,b)
 return op=='='?d==0:op=='<>'?d!=0:op=='<'?d<0:op=='>'?d>0:op=='<='?d<=0:d>=0
}
let s,i,W,M,CY
let sp=()=>{while(s[i]==' ')i++}
let V=r=>{
 if(r in M)return M[r]
 let c=W[r]
 if(c===undefined)return null
 if(CY.has(r))return M[r]='#CIRC!'
 if(c[0]=='='){let S=s,J=i;s=c.slice(1);i=0;let v=E();s=S;i=J;return M[r]=v}
 if(c[0]=="'")return M[r]=c.slice(1)
 if(c=='TRUE')return M[r]=true
 if(c=='FALSE')return M[r]=false
 if(/^-?\d+(\.\d+)?$/.test(c))return M[r]=+c
 return M[r]=c
}
let RF=()=>{
 let m=/^\$?([A-Za-z])\$?(\d+)/.exec(s.slice(i))
 if(!m)return null
 i+=m[0].length
 return[m[1].toUpperCase().charCodeAt(0)-65,+m[2]]
}
let RG=(a,b)=>{
 let c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]),o=[]
 for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(V(String.fromCharCode(65+c)+r))
 o.w=c2-c1+1
 return o
}
let PR=()=>{
 sp()
 let c=s[i]
 if(c=='('){i++;let v=E();sp();i++;return v}
 if(c=='"'){
  i++;let o=''
  while(i<s.length){
   if(s[i]=='"'){if(s[i+1]=='"'){o+='"';i+=2}else{i++;break}}
   else o+=s[i++]
  }
  return o
 }
 if(c>='0'&&c<='9'||c=='.'){let m=/^\d+\.?\d*|^\.\d+/.exec(s.slice(i));i+=m[0].length;return+m[0]}
 let r=RF()
 if(r){
  sp()
  if(s[i]==':'){i++;sp();return RG(r,RF())}
  return V(String.fromCharCode(65+r[0])+r[1])
 }
 let m=/^[A-Za-z]+/.exec(s.slice(i))
 if(!m){i++;return'#NAME?'}
 let nm=m[0].toUpperCase();i+=m[0].length
 sp()
 if(s[i]=='('){i++;return FN(nm)}
 if(nm=='TRUE')return true
 if(nm=='FALSE')return false
 return'#NAME?'
}
let U=()=>{
 sp()
 if(s[i]=='-'){i++;let v=U();if(er(v))return v;let x=N(v);return er(x)?x:F(-x)}
 if(s[i]=='+'){i++;return U()}
 let v=PR()
 for(;;){
  sp()
  if(s[i]!='%')return v
  i++
  if(er(v))return v
  let x=N(v);if(er(x))return x
  v=F(x/100);if(er(v))return v
 }
}
let PC={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
let E=(p=1)=>{
 let a=U()
 for(;;){
  sp()
  let m=/^(<>|<=|>=|=|<|>|&|\+|-|\*|\/|\^)/.exec(s.slice(i))
  if(!m||PC[m[0]]<p)return a
  i+=m[0].length
  let b=E(PC[m[0]]+1),op=m[0]
  if(op=='&'){let x=T(a);if(er(x))return x;let y=T(b);if(er(y))return y;a=x+y}
  else if(PC[op]==1)a=CP(a,op,b)
  else a=A2(a,op,b)
 }
}
let uv=x=>ar(x)?x.s?x[0]:'#VALUE!':x
let ARG=()=>{
 sp()
 let sv=i,r=RF()
 if(r){
  sp()
  if(s[i]==':'){i++;sp();let r2=RF();sp();if(s[i]==','||s[i]==')')return RG(r,r2)}
  else if(s[i]==','||s[i]==')'){let o=RG(r,r);o.s=1;return o}
  i=sv
 }
 return E()
}
let FN=nm=>{
 let a=[]
 sp()
 if(s[i]==')'){i++;return CALL(nm,a)}
 for(;;){
  a.push(ARG())
  sp()
  if(s[i]==','){i++;continue}
  i++
  break
 }
 return CALL(nm,a)
}
let LK=(list,val,ty)=>{
 let f=-1
 for(let j=0;j<list.length;j++){
  let v=list[j]
  if(v==null||er(v)||typeof v!=typeof val)continue
  let c=C3(v,val)
  if(ty==0){if(c==0)return j}
  else if(ty>0){if(c>0)break;f=j}
  else{if(c<0)break;f=j}
 }
 return f
}
let CALL=(nm,a)=>{
 let n=a.length
 if(nm=='IF'){
  if(n<2||n>3)return'#VALUE!'
  let c=B(uv(a[0]));if(er(c))return c
  return uv(c?a[1]:n>2?a[2]:false)
 }
 if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'||nm=='COUNT'||nm=='CONCAT'){
  if(n<1)return'#VALUE!'
  let vs=[],o=''
  for(let x of a){
   if(ar(x)){
    for(let v of x){
     if(nm=='COUNT'){if(typeof v=='number')vs.push(1)}
     else if(nm=='CONCAT'){let t=T(v);if(er(t))return t;o+=t}
     else{if(er(v))return v;if(typeof v=='number')vs.push(v)}
    }
   }else if(nm=='COUNT'){
    if(typeof x=='number'||typeof x=='boolean')vs.push(1)
    else if(typeof x=='string'&&!er(x)&&!er(N(x)))vs.push(1)
   }else if(nm=='CONCAT'){let t=T(x);if(er(t))return t;o+=t}
   else{let y=N(x);if(er(y))return y;vs.push(y)}
  }
  if(nm=='COUNT')return vs.length
  if(nm=='CONCAT')return o
  if(nm=='MIN')return vs.length?Math.min(...vs):0
  if(nm=='MAX')return vs.length?Math.max(...vs):0
  let t=0;for(let v of vs)t+=v
  if(!isFinite(t))return'#NUM!'
  return nm=='SUM'?t:vs.length?t/vs.length:'#DIV/0!'
 }
 if(nm=='LEFT'||nm=='RIGHT'){
  if(n<1||n>2)return'#VALUE!'
  let t=T(uv(a[0]));if(er(t))return t
  let k=n>1?Z(uv(a[1])):1;if(er(k))return k
  if(k<0)return'#VALUE!'
  return nm=='LEFT'?t.slice(0,k):t.slice(Math.max(0,t.length-k))
 }
 if(nm=='LEN'){
  if(n!=1)return'#VALUE!'
  let t=T(uv(a[0]));return er(t)?t:t.length
 }
 if(nm=='DATE'){
  if(n!=3)return'#VALUE!'
  let y=Z(uv(a[0]));if(er(y))return y
  let m=Z(uv(a[1]));if(er(m))return m
  let d=Z(uv(a[2]));if(er(d))return d
  if(y<1900||y>9999)return'#NUM!'
  let z=Date.UTC(y,m-1,d)/864e5+25569
  return z>=61&&z<=2958465?z:'#NUM!'
 }
 if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){
  if(n!=1)return'#VALUE!'
  let x=N(uv(a[0]));if(er(x))return x
  x=Math.floor(x)
  if(!(x>=61&&x<=2958465))return'#NUM!'
  let d=new Date((x-25569)*864e5)
  return nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()
 }
 if(nm=='VLOOKUP'){
  if(n<3||n>4)return'#VALUE!'
  let val=uv(a[0]);if(er(val))return val;if(val==null)return'#N/A'
  let tb=a[1];if(!ar(tb))return'#VALUE!'
  let col=Z(uv(a[2]));if(er(col))return col
  let ap=n>3?B(uv(a[3])):true;if(er(ap))return ap
  if(col<1)return'#VALUE!'
  if(col>tb.w)return'#REF!'
  let f=[];for(let j=0;j<tb.length;j+=tb.w)f.push(tb[j])
  let r=LK(f,val,ap?1:0)
  return r<0?'#N/A':tb[r*tb.w+col-1]
 }
 if(nm=='INDEX'){
  if(n<2||n>3)return'#VALUE!'
  let rg=a[0];if(!ar(rg))return'#VALUE!'
  let h=rg.length/rg.w,row,col
  if(n==2){
   let k=Z(uv(a[1]));if(er(k))return k
   if(h==1&&rg.w>1){row=1;col=k}else{row=k;col=1}
  }else{
   row=Z(uv(a[1]));if(er(row))return row
   col=Z(uv(a[2]));if(er(col))return col
  }
  if(row<1||col<1)return'#VALUE!'
  if(row>h||col>rg.w)return'#REF!'
  return rg[(row-1)*rg.w+col-1]
 }
 if(nm=='MATCH'){
  if(n<2||n>3)return'#VALUE!'
  let val=uv(a[0]);if(er(val))return val;if(val==null)return'#N/A'
  let rg=a[1];if(!ar(rg))return'#VALUE!'
  let ty=n>2?Z(uv(a[2])):1;if(er(ty))return ty
  ty=ty>0?1:ty<0?-1:0
  if(rg.length/rg.w>1&&rg.w>1)return'#N/A'
  let r=LK(rg,val,ty)
  return r<0?'#N/A':r+1
 }
 return'#NAME?'
}
let solve=txt=>{
 W={};M={}
 let F=[]
 for(let line of txt.split('\n')){
  if(!line)continue
  let t=line.indexOf('\t')
  if(t<0)continue
  let r=line.slice(0,t),c=line.slice(t+1)
  W[r]=c
  if(c[0]=='=')F.push(r)
 }
 let deps={}
 for(let r of F){
  let f=W[r],set=new Set()
  for(let m of f.matchAll(/\$?([A-Za-z])\$?(\d+):\$?([A-Za-z])\$?(\d+)/g)){
   let c1=m[1].toUpperCase().charCodeAt(0)-65,c2=m[3].toUpperCase().charCodeAt(0)-65,r1=+m[2],r2=+m[4]
   for(let rr=Math.min(r1,r2);rr<=Math.max(r1,r2);rr++)for(let cc=Math.min(c1,c2);cc<=Math.max(c1,c2);cc++)set.add(String.fromCharCode(65+cc)+rr)
  }
  for(let m of f.matchAll(/\$?([A-Za-z])\$?(\d+)/g))set.add(m[1].toUpperCase()+ +m[2])
  deps[r]=[...set].filter(x=>W[x]&&W[x][0]=='=')
 }
 CY=new Set(F.filter(x=>{
  let seen=new Set(),st=[...deps[x]]
  while(st.length){
   let y=st.pop()
   if(y==x)return true
   if(seen.has(y))continue
   seen.add(y)
   for(let d of deps[y])st.push(d)
  }
  return false
 }))
 let out=''
 for(let r of F){
  let v=V(r)
  out+=r+'\t'+(v==null?'0':typeof v=='number'?String(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):er(v)?v:ar(v)?'#VALUE!':JSON.stringify(v))+'\n'
 }
 return out
}
for(let d of readdirSync(I)){
 let txt
 try{txt=readFileSync(I+'/'+d+'/workbook.txt','utf8')}catch{continue}
 mkdirSync(O+'/'+d,{recursive:true})
 writeFileSync(O+'/'+d+'/values.txt',solve(txt))
}
