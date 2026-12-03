import fs from'node:fs';
var TRUE=true,FALSE=false,X='#CIRC! #REF! #VALUE! #NAME? #DIV/0! #N/A #NUM!'.split(' '),
g=s=>s?.[0]=='#'?E(X.indexOf(s)):s,
E=i=>{throw X[i]},
e=v=>+v===v?String(+v.toPrecision(15)):v===!!v?v?'TRUE':'FALSE':g(v)||'',
y=v=>v.split?+v.replace('%','e-2')||E(2):+v||0,
l=u=>typeof u=='string'?u.toLowerCase():u,
R=r=>{var[v,x]=r.split(':'),m=[];for(var n=+v.slice(1);n<=x.slice(1);n++){for(var c=v.charCodeAt();c<=x.charCodeAt();c++)m.push(q(String.fromCharCode(c)+n));m.w||=m.length}return m},
H=(n,...m)=>{n='SU3AV7MI3MA3CO5CO6LE4RI5LE3DA4YE4MO5DA3IN5VL7MA5IF2'.indexOf(n[0]+n[1]+n.length)/3;n<0&&E(3);if(n>15)return m[0]()!='FALSE'&&m[0]()?m[1]():m[2]?m[2]():false;if(n<5){var q=n<4,a=m.flatMap(t=>{var c=t();return c.w?(q&&c.map(g),c):[q?y(c):+c]}).filter(f=>+f===f),i=eval(a.join('+'));return[i,i/a.length,Math.min(...a),Math.max(...a),a.length][n]}if(n<6)return m.flatMap(t=>{var c=t();return c.w?c:[c]}).map(e).join('');m=m.map(t=>t());var[v,x,u]=m,i=m[17-n]!=0,w=0;if(n>12)return n<14?(u??=1,x<1?E(2):x*v.w>v.length?E(1):v[(x-1)*v.w+u-1]):(w=(z=x.filter((c,o)=>!(o%x.w)),i?z.filter(c=>c<=v).length:z.indexOf(v)+1),n<15&&u>x.w?E(1):!w?E(5):n<15?x[(w-1)*x.w+u-1]:w);return n<9?n>7?e(v).length:v.slice(n<7?0:-x||-1,n<7?x:9e9):n<10?v<1900?E(6):25569+Date.UTC(v,x-1,u)/864e5:+new Date((v-25569)*864e5).toJSON().split(/\D/)[n-10]},
q=s=>{if(s in x)m[s]=0;else if(m[s]){x[s]=X[0];try{var v=eval(T(m[s]))}catch(e){v=e}if(m[s])x[s]=v!=v||1/v==0?X[m[s].includes('^')?6:4]:m[s]=='0^0'?X[6]:v}return x[s]},
p=s=>g(q(s))??0,
T=s=>s.replace(/--/g,'- -').replace(/("[^"]*"|[A-Z]\d+)(?==|<>)|(?<==|<>)("[^"]*"|[A-Z]\d+)/g,'l($1$2)').replace(/<"[^"]*"/g,'<1e9').replace(/"[^"]*"(?=[+*])/g,'y($&)').replace(/<>/g,'!=').replace(/(?<![<>!])=/g,'==').replace(/%(?!")/g,'/100').replace(/\^/g,'**').replace(/TRUE&/g,'"TRUE"+').replace(/&/g,'+').replace(/([A-Z]\d+:[A-Z]\d+)/g,'R("$1")').replace(/(^|[(,+\-*/<>=])([A-Z]\d+)/g,'$1p("$2")').replace(/,/g,',()=>').replace(/([A-Z]{2,})\(/g,'H("$1",()=>'),x,m,z;
for(var o of fs.readdirSync('/input')){m={};x={};var i='',v,n='/output/'+o;(fs.readFileSync('/input/'+o+'/workbook.txt')+'').replace(/[$ ]/g,'').replace(/(.+)\t(.+)/g,(u,f,s)=>s[0]=='='?m[f]=s.slice(1):x[f]=s[0]=="'"?s.slice(1):s==+s?+s:s=='TRUE'||s!='FALSE'&&s);for(var f in m)v=q(f),i+=f+'\t'+(+v===v||v[0]=='#'?v:v===!!v?e(v):'"'+v+'"')+'\n';fs.mkdirSync(n);fs.writeFileSync(n+'/values.txt',i)}
