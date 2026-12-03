
const Fractions=(()=>{
const abs=n=>n<0n?-n:n;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
const norm=(n,d)=>{if(!d)throw Error('Denominator cannot be zero.');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
function parse(s){s=s.trim();if(s.length>100)throw Error('Input too long.');let m;
if(m=s.match(/^([+-]?)(\d+)\s+(\d+)\/(\d+)$/)){let d=BigInt(m[4]),n=BigInt(m[2])*d+BigInt(m[3]);return norm(m[1]==='-'?-n:n,d)}
if(m=s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/))return norm(BigInt(m[1]),BigInt(m[2]));
if(m=s.match(/^([+-]?)(\d*)(?:\.(\d+))?$/)){if(!m[2]&&!m[3])throw Error('Enter a number.');let d=10n**BigInt((m[3]||'').length),n=BigInt((m[2]||'0')+(m[3]||''));return norm(m[1]==='-'?-n:n,d)}
throw Error('Use a fraction, mixed number or decimal.');}
const fmt=([n,d])=>d===1n?String(n):n+'/'+d;
function solve(op,a,b){let [n,d]=parse(a),[p,q]=b===undefined?[0n,1n]:parse(b),r;
switch(op){case '+':r=norm(n*q+p*d,d*q);break;case '-':r=norm(n*q-p*d,d*q);break;case '*':r=norm(n*p,d*q);break;case '/':r=norm(n*q,d*p);break;case 'compare':return fmt([n,d])+(n*q===p*d?' = ':n*q<p*d?' < ':' > ')+fmt([p,q]);case 'common':{let l=d/gcd(d,q)*q;return (n*(l/d))+'/'+l+' and '+(p*(l/q))+'/'+l}default:r=[n,d]}
let [x,y]=r,whole=abs(x)/y,rem=abs(x)%y;let mixed=whole&&rem?(x<0n?'-':'')+whole+' '+rem+'/'+y:fmt(r);return fmt(r)+'\nMixed: '+mixed+'\nDecimal (approx.): '+Number(x)/Number(y)+'\nPercent (approx.): '+(100*Number(x)/Number(y))+'%'}
return {solve,parse,fmt};
})();
if(typeof module!=='undefined')module.exports=Fractions;
