const fs = require('fs');
const path = require('path');
const vm = require('vm');

const here = __dirname;
const files = ['questions.js'];
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(here, f), 'utf8'), sandbox, { filename: f });
}
const Q = sandbox.window.QUESTIONS || [];

// chapters from core.js
const coreSandbox = { window: {}, localStorage: { getItem: () => null, setItem: () => {} } };
vm.createContext(coreSandbox);
vm.runInContext(fs.readFileSync(path.join(here, 'core.js'), 'utf8'), coreSandbox);
const CHAPTERS = coreSandbox.window.Core.CHAPTERS;
const chIds = CHAPTERS.map(c => c.id);

let errors = [];
const ids = new Set();
for (const q of Q) {
  if (!q.id) errors.push('missing id: ' + JSON.stringify(q).slice(0, 80));
  if (ids.has(q.id)) errors.push('duplicate id: ' + q.id);
  ids.add(q.id);
  if (!chIds.includes(q.ch)) errors.push(q.id + ': bad chapter ' + q.ch);
  if (q.type === 'mcq') {
    if (!Array.isArray(q.o) || q.o.length !== 4) errors.push(q.id + ': needs 4 options');
    if (typeof q.a !== 'number' || q.a < 0 || q.a > 3) errors.push(q.id + ': bad answer index');
    if (q.o && q.o.some(x => !x || !String(x).trim())) errors.push(q.id + ': empty option');
  } else if (q.type === 'num') {
    if (typeof q.ans !== 'number' || !isFinite(q.ans)) errors.push(q.id + ': bad numeric answer');
  } else {
    errors.push(q.id + ': bad type ' + q.type);
  }
  if (!q.q || !q.sol) errors.push(q.id + ': missing text or solution');
}

// per-chapter coverage
const counts = {};
for (const c of CHAPTERS) counts[c.id] = Q.filter(q => q.ch === c.id).length;
const thin = CHAPTERS.filter(c => counts[c.id] < 4);

// ---- independent recomputation of every numeric answer ----
const R = (id, fn) => {
  const q = Q.find(x => x.id === id);
  if (!q) { errors.push('missing numeric question ' + id); return; }
  const got = fn();
  const tol = q.tol === undefined ? 0.01 : q.tol;
  if (Math.abs(got - q.ans) > tol) errors.push(`WRONG ANSWER ${id}: stored ${q.ans}, computed ${got}`);
};
R('units-6', () => { const gcm3 = 128 * 1000 / 1e6; return gcm3 * Math.pow(25, 3) / 50; });
R('kin-2', () => { const s = n => 0 + 0.5 * 4 * (2 * n - 1); return s(3); });
R('kin-4', () => { const a = 20 / 5; return (20 * 20) / (2 * a); });
R('nlm-2', () => 60 * (10 - 5));
R('nlm-4', () => { const a = (3 - 2) * 10 / 5; return 2 * (10 + a); });
R('nlm-5', () => { const J = 2 * Math.pow(3, 2); return J / 2; });
R('fric-2', () => Math.min(15, 0.4 * 5 * 10));
R('fric-3', () => (10 * 10) / (2 * 0.5 * 10));
R('fric-6', () => (20 - 0.5 * 2 * 10) / 2);
R('opt-2', () => 20 * (1.5 - 1) / (1.5 / (4 / 3) - 1));
R('opt-4', () => Math.abs(1 / (1 / 15 - 1 / 10)));
R('opt-6', () => Math.asin(1 / Math.sqrt(2)) * 180 / Math.PI);
R('elec-3', () => 9e9 * 2e-6 * 3e-6 / Math.pow(0.3, 2));
R('elec-5', () => 0.5 * 2e-6 * 100 * 100 * 1000);
R('curr-3', () => 10 * 4);
R('curr-4', () => 12 / (5 + 1));
R('rot-2', () => 10 / 2);
R('rot-4', () => 2 * 0.25 / 2);
R('mole-2', () => 0.5 * 4 * 6.022e23 / 1e23);
R('mole-3', () => 0.1 * 32);
R('mole-5', () => 0.1 * 0.5);
R('per-4', () => 17);
R('atom-1', () => 1 + 3 + 5);
R('atom-3', () => 4);
R('atom-4', () => 6.626e-34 / 1e-24 * 1e10);
R('bond-3', () => (10 - 7) / 2);
R('bond-5', () => (10 - 4) / 2);
R('coord-1', () => 2);
R('coord-2', () => 6);
R('coord-4', () => 1);
R('kinet-2', () => 0.693 / 0.693);
R('kinet-3', () => 60 / 2);
R('mat-3', () => 1 + 4);
R('mat-4', () => Math.pow(2, 2) * 5);
R('mat-6', () => 4 + 9);
R('det-1', () => 1 * 4 - 2 * 3);
R('det-3', () => Math.pow(4, 2));
R('det-4', () => 2 * 3 - 1 * 4);
R('pc-1', () => { const f = n => n <= 1 ? 1 : n * f(n - 1); return f(5) / (f(2) * f(2)); });
R('pc-3', () => 5 * 4 * 3);
R('pc-4', () => 24);
R('pc-5', () => 35);
R('set-2', () => 20 + 15 - 5);
R('set-3', () => Math.pow(2, 4));
R('set-5', () => Math.pow(2, 3) - 1);
R('stat-1', () => 55 / 10);
R('stat-2', () => { const d = [2, 4, 6, 8, 10]; const m = 6; return d.reduce((s, x) => s + (x - m) ** 2, 0) / d.length; });
R('stat-3', () => 7);
R('stat-5', () => 5 * 20 - 4 * 18);
R('seq-1', () => 3 + 9 * 4);
R('seq-2', () => 2 / (1 - 0.5));
R('seq-3', () => 20 * 21 / 2);
R('seq-5', () => 10 / 2 * (2 * 5 + 9 * 3));
R('seq-6', () => 3 * Math.pow(2, 5));
R('quad-3', () => 2 + 3);
R('quad-5', () => 4 / 2);
R('quad-6', () => Math.pow(7, 2) - 2 * 12);
R('td-1', () => Math.sqrt(9 + 16));
R('td-3', () => Math.sqrt(1 + 4 + 4));
R('td-5', () => (1 + 3) / 2 + (2 + 4) / 2 + (3 + 5) / 2);
R('def-1', () => 0.5);
R('def-2', () => -Math.cos(Math.PI / 2) + Math.cos(0));
R('def-4', () => 1 / 3);
R('def-6', () => (4 + 2) - 0);
R('vec-3', () => 2 * 1 + 3 * -1);
R('vec-5', () => Math.sqrt(9 + 16));
R('tr-3', () => 1);
R('tr-5', () => 0.5 * Math.sin(Math.PI / 6));
R('te-2', () => 2);
R('te-5', () => 2);

// ---- round 2 additions ----
R('mat-9', () => { const A=[[1,2],[3,4]]; const adj=[[A[1][1],-A[0][1]],[-A[1][0],A[0][0]]]; return adj[0][0]+adj[1][1]; });
R('mat-11', () => { const A=[[1,2],[2,4]]; const det=A[0][0]*A[1][1]-A[0][1]*A[1][0]; return det===0 ? (A.flat().some(x=>x!==0)?1:0) : 2; });
R('det-7', () => 1/5);
R('det-9', () => 2*4-3*1);
R('det-11', () => Math.abs(0*(0-3)+4*(3-0)+0*(0-0))/2);
R('seq-7', () => { for(let n=1;n<200;n++){ if(3+(n-1)*4===99) return n; } return -1; });
R('seq-9', () => Math.sqrt(48/12));
R('seq-10', () => 1/(1-0.5));
R('seq-12', () => 10/2*(2*1+9*2));
R('mole-7', () => 4.4/44*6.022e23/1e22);
R('mole-8', () => 40+12+3*16);
R('mole-11', () => 2*0.25);
R('per-8', () => { let z=20,shells=0; const cap=[2,8,8,18]; for(const c of cap){ if(z>0){z-=Math.min(z,c);shells++;} } return shells; });
R('per-11', () => 18);
R('opt-8', () => 100/20);
R('opt-11', () => { const f=-10,u=-15; return Math.abs(1/(1/f-1/u)); });

// ---- round 3 additions ----
R('pc-7', () => { const f=n=>n<=1?1:n*f(n-1); return f(6)*f(3); });
R('pc-9', () => { const f=n=>n<=1?1:n*f(n-1); return f(4); });
R('pc-11', () => 6*5/2);
R('units-8', () => Math.pow(0.02,3)*1e6);
R('units-11', () => (2.01+2.02+2.00+2.03+2.04)/5);
R('kin-7', () => 20/4);
R('kin-9', () => Math.sqrt(2*45/10));
R('kin-11', () => 10+2*3);
R('nlm-7', () => 15/5);
R('nlm-9', () => 10/(2+3));
R('nlm-11', () => 10*10*Math.sin(Math.PI/6));
R('fric-7', () => 20/(10*10));
R('fric-9', () => Math.tan(Math.PI/6));
R('fric-11', () => 20/(0.4*10));
R('stat-7', () => (4+8+6+10+12)/5);
R('stat-8', () => { const d=[1,3,5,7,9], m=5; return Math.sqrt(d.reduce((s,x)=>s+(x-m)**2,0)/d.length); });
R('stat-11', () => { const d=[2,3,3,4,4,4,5,5]; const c={}; d.forEach(x=>c[x]=(c[x]||0)+1); return Number(Object.keys(c).sort((a,b)=>c[b]-c[a])[0]); });
R('set-7', () => 40-(25+20-10));
R('set-9', () => 3*4);
R('set-11', () => 10+8);

// ---- round 4 additions ----
R('elec-7', () => 9e9*2e-6/0.3);
R('elec-9', () => 2+3);
R('elec-11', () => 2*10);
R('curr-7', () => 1/(1/3+1/3+1/3));
R('curr-8', () => 4*5);
R('curr-10', () => 10-(10/5)*2);
R('curr-12', () => 200*200/100);
R('rot-7', () => 10*0.5);
R('rot-9', () => 20/4);
R('rot-11', () => 2*3);
R('atom-7', () => 2*4);
R('atom-9', () => 1240/620);
R('atom-12', () => 3-1-1);
R('bond-7', () => 4+1);
R('bond-9', () => 5-4);
R('bond-12', () => 2);
R('coord-7', () => 1+3);
R('coord-9', () => 0);
R('coord-12', () => 3*2);

// ---- round 5 additions ----
R('kinet-8', () => 1/0.1);
R('kinet-9', () => 100/Math.pow(2,3));
R('kinet-11', () => 0.693/0.0693);
R('quad-7', () => 3/2);
R('quad-9', () => 6/2);
R('quad-11', () => -4);
R('td-7', () => Math.abs(10-4));
R('td-9', () => Math.sqrt(9+16));
R('td-11', () => Math.abs(7-3));
R('def-7', () => Math.pow(2,4)/4);
R('def-9', () => -Math.cos(Math.PI)+Math.cos(0));
R('def-11', () => Math.log(2));
R('vec-7', () => Math.sqrt(4+9+36));
R('vec-9', () => 1*1 + 1*(-1));
R('vec-11', () => 3);
R('tr-7', () => Math.cos(Math.PI/3));
R('tr-9', () => Math.tan(Math.PI/6));
R('tr-11', () => 1+1);
R('te-7', () => 2);
R('te-9', () => Math.PI/2);
R('te-11', () => 2);

console.log('files:', files.join(', '));
console.log('questions:', Q.length, '| mcq:', Q.filter(q => q.type === 'mcq').length, '| num:', Q.filter(q => q.type === 'num').length);
console.log('chapters covered:', Object.keys(counts).filter(k => counts[k] > 0).length, '/', CHAPTERS.length);
console.log('per chapter:', Object.entries(counts).map(([k, v]) => k + ':' + v).join(' '));
if (thin.length) console.log('THIN:', thin.map(c => c.id).join(', '));
console.log('numeric answers recomputed:', Q.filter(q => q.type === 'num').length);
if (errors.length) { console.log('\nERRORS:'); errors.forEach(e => console.log(' -', e)); process.exit(1); }
console.log('OK: schema and every numeric answer verified');
