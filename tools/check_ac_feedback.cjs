/* Mathematical checks for the six-chapter feedback revision and adapted examples.
 * Run: node tools/check_ac_feedback.cjs
 * Finite checks supplement the written proofs; they do not prove universal claims.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
let checks = 0;
function check(condition,message) { checks++; assert.ok(condition,message); }
function same(actual,expected,message) { checks++; assert.deepEqual(actual,expected,message); }
function group(name,fn) { fn(); console.log('PASS '+name); }
const gcd = (a,b) => b === 0n ? (a < 0n ? -a : a) : gcd(b,a%b);
const mod = (a,m) => ((a%m)+m)%m;
function power(a,n,m) { let result=1n; for(let i=0;i<n;i++) result=mod(result*a,m); return result; }
const prime = n => n>=2 && !Array.from({length:Math.max(0,Math.floor(Math.sqrt(n))-1)},(_,i)=>i+2).some(d=>n%d===0);
const key = value => JSON.stringify(value);
const union = (a,b) => new Set([...a,...b]);
const intersection = (a,b) => new Set([...a].filter(x=>b.has(x)));
const difference = (a,b) => new Set([...a].filter(x=>!b.has(x)));
const equalSets = (a,b) => a.size===b.size && [...a].every(x=>b.has(x));
const subset = (a,b) => [...a].every(x=>b.has(x));
const product = (a,b) => new Set([...a].flatMap(x=>[...b].map(y=>key([x,y]))));
const smallSets = Array.from({length:8},(_,mask)=>new Set([0,1,2].filter(x=>mask&(1<<x))));

group('Six chapters; two new bilingual adapted questions per chapter; unique IDs',()=>{
  const data = {};
  const context = vm.createContext({CourseHub:{data:()=>data}});
  for(const file of fs.readdirSync(path.join(root,'courses/j1ac/chapters'))) vm.runInContext(fs.readFileSync(path.join(root,'courses/j1ac/chapters',file),'utf8'),context,{filename:file});
  same(Object.keys(data).length,6);
  const ids = new Set();
  for(const chapter of Object.values(data)) {
    const added = chapter.practiceQuestions.filter(q=>/^q-ch[1-6]-feedback-[12]$/.test(q.id));
    same(added.length,2,chapter.id+' should have two adapted questions');
    for(const q of [...chapter.lectureExercises,...chapter.practiceQuestions]) {
      check(!ids.has(q.id),'Duplicate question '+q.id);
      ids.add(q.id);
    }
    for(const q of added) for(const lang of ['En','Zh']) for(const field of ['sourceTag','question','hint','answerShort','solution']) {
      check(typeof q[field+lang]==='string' && q[field+lang].length>0,q.id+' missing '+field+lang);
      check(!q[field+lang].includes('\uFFFD'),q.id+' invalid encoding');
    }
  }
});
group('Cartesian-product difference: all 4096 small-set systems; equality criterion',()=>{
  for(const a of smallSets) for(const b of smallSets) for(const c of smallSets) for(const d of smallSets) {
    const lhs = difference(product(a,c),product(b,d));
    const rhs = union(product(difference(a,b),c),product(a,difference(c,d)));
    check(equalSets(lhs,rhs),'Product-difference identity');
  }
  for(const a of smallSets) for(const b of smallSets) for(const c of smallSets) {
    same(equalSets(union(a,b),intersection(a,c)),subset(b,a)&&subset(a,c),'Set equality iff two inclusions');
  }
  const inputs=[0,1,4];
  const outputs=(x,ys,offset=0)=>ys.filter(y=>y*y===x+offset);
  same(inputs.map(x=>outputs(x,[-2,-1,0,1,2]).length),[1,2,2]);
  same(inputs.map(x=>outputs(x,[0,1,2])),[[0],[1],[2]]);
  same(inputs.map(x=>outputs(x,[0,1,2],1)),[[1],[],[]]);
});
group('Induction witnesses and Bernoulli sign/endpoint checks',()=>{
  const fib=[0n,1n]; for(let n=2;n<=126;n++) fib.push(fib[n-1]+fib[n-2]);
  let a=0n,b=1n;
  for(let n=1;n<=40;n++) {
    same(a*fib[3*(n+1)]+b*fib[3*n],2n,'Fibonacci witness');
    same(gcd(fib[3*(n+1)],fib[3*n]),2n,'Fibonacci hcf');
    [a,b]=[b,a-4n*b];
  }
  const u=[0n,1n]; for(let n=2;n<=42;n++) u.push(3n*u[n-1]-u[n-2]);
  [a,b]=[1n,0n];
  for(let n=0;n<=40;n++) {same(a*u[n+1]+b*u[n],1n,'New recurrence witness'); [a,b]=[-b,a+3n*b];}
  for(let numerator=-8n;numerator<=24n;numerator++) for(let n=1n;n<=12n;n++) {
    check((8n+numerator)**n >= 8n**n+n*numerator*8n**(n-1n),'Bernoulli rational check');
  }
  check((-3)**3 < 1+3*(-4),'Counterexample when x=-4');
});
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const minus=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const times=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const norm=a=>Math.hypot(...a);
const divide=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d];};
const cpow=(a,n)=>{let r=[1,0];for(let k=0;k<n;k++)r=times(r,a);return r;};
group('Complex substitution: n=1..20, no duplicates, original equation; polynomial roots',()=>{
  for(let n=1;n<=20;n++) {
    const roots=[];
    for(let k=0;k<n;k++) {
      const theta=(2*k+1)*Math.PI/n;
      const w=[Math.cos(theta),Math.sin(theta)];
      check(norm(minus(w,[1,0]))>1e-9,'Nonzero inverse-substitution denominator');
      const z=divide(plus(w,[1,0]),minus(w,[1,0]));
      const zp=plus(z,[1,0]),zm=minus(z,[1,0]);
      const relative=norm(plus(cpow(zp,n),cpow(zm,n)))/(norm(zp)**n+norm(zm)**n);
      check(relative<1e-9,'Candidate must satisfy the original equation');
      check(roots.every(old=>norm(minus(old,z))>1e-9),'No duplicate roots');
      roots.push(z);
    }
    same(roots.length,n);
  }
  for(const z of [[1,1],[1,-1],[0.5,0.5],[0.5,-0.5]]) {
    let value=[1,0];
    for(const coefficient of [-3,4.5,-3,1]) value=plus(times(value,z),[coefficient,0]);
    check(norm(value)<1e-12,'Quartic root');
  }
  same(times([2,-1],[2,-1]),[3,-4]);
  same(times([-2,1],[-2,1]),[3,-4]);
});
group('Prime hypotheses, factorial blocks, and n^4+4 boundary',()=>{
  for(const n of [23,31,127,223]) check(prime(n),'Expected prime '+n);
  for(const n of [25,49,221,2047]) check(!prime(n),'Expected composite '+n);
  for(let p=5;p<300;p++) if(prime(p)&&prime(p+2)) same((p+1)%6,0,'Twin-prime necessary condition');
  let factorial=1n;
  for(let r=1n;r<=30n;r++) {
    factorial*=r+1n;
    for(let j=2n;j<=r+1n;j++) {same((factorial+j)%j,0n);check(j>1n&&j<factorial+j,'Proper factor');}
  }
  for(let n=1n;n<=80n;n++) {
    const first=n*n-2n*n+2n,second=n*n+2n*n+2n;
    same(first*second,n**4n+4n,'Quartic factorisation');
    if(n>=2n) check(first>1n&&second>1n,'Nontrivial factors for n>=2');
  }
  same(1**4+4,5);
});
group('Bézout certificates, nonunique coefficients, and complete square-product pairs',()=>{
  same(125n*751n-187n*502n,1n);
  same(627n*751n-938n*502n,1n);
  same(-73n*671n+156n*314n,1n);
  same(gcd(6n,10n),2n);
  same(-6n+10n,4n);
  for(let t=1n;t<=40n;t++) same(6n*(2n*t)+10n*(-t),2n*t,'Explicit witnesses');
  const pairs=[];
  for(let a=1;a<=36;a++) if(1296%a===0) {const b=1296/a;if(gcd(BigInt(a),BigInt(b))===6n) pairs.push([a,b]);}
  same(pairs,[[6,216],[24,54]]);
});
group('Congruence lifting, CRT completeness, nonlinear roots and RSA round trip',()=>{
  same(Array.from({length:35},(_,x)=>x).filter(x=>(15*x-25)%35===0),[4,11,18,25,32]);
  same(Array.from({length:35},(_,x)=>x).filter(x=>(15*x-26)%35===0),[]);
  same(Array.from({length:60},(_,x)=>x).filter(x=>x%3===1&&x%4===2&&x%5===3),[58]);
  same(Array.from({length:42},(_,x)=>x).filter(x=>(6*x-12)%18===0&&(3*x-1)%14===0),[5]);
  same(Array.from({length:210},(_,x)=>x).filter(x=>(6*x-9)%15===0&&(4*x-8)%14===0),[9,44,79,114,149,184]);
  same(Array.from({length:15},(_,x)=>x).filter(x=>(6*x-10)%15===0),[]);
  same(Array.from({length:29},(_,x)=>x).filter(x=>power(BigInt(x),86,29n)===64n%29n),[8,21]);
  same([...new Set(Array.from({length:7},(_,x)=>x*x%7))].filter(x=>x!==0).sort(),[1,2,4]);
  same(power(5n,20,21n),4n);
  same(power(5n,2026,21n),16n);
  same(3n*747n%1120n,1n);
  same(power(42n,3,1189n),370n);
  same(power(370n,747,1189n),42n);
});
console.log('PASS '+checks+' assertions. Written proofs remain the justification of universal statements.');
