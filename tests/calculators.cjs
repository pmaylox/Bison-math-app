const assert=require('node:assert/strict');const f=require('../app/src/main/assets/fractions.js');
for(const [op,a,b,w] of [['+','1/2','1/4','3/4'],['-','3/4','1/2','1/4'],['*','2/3','3/4','1/2'],['/','1/2','1/4','2'],['convert','8/12',undefined,'2/3'],['convert','-1 1/2',undefined,'-3/2'],['convert','0.125',undefined,'1/8'],['+','1/-2','1/2','0'],['compare','1/2','2/4','1/2 = 1/2'],['common','1/2','1/3','3/6 and 2/6']])assert.equal(f.solve(op,a,b).split('\n')[0],w);
assert.throws(()=>f.solve('+','1/0','1/2'));assert.throws(()=>f.solve('/','1/2','0'));assert.throws(()=>f.parse('abc'));assert.throws(()=>f.parse(''));assert.match(f.solve('convert','3/4'),/75%/);console.log('15 fraction checks passed');
const fs=require('node:fs'),vm=require('node:vm');const html=fs.readFileSync('app/src/main/assets/index.html','utf8');const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(script);const prefix=script.split('const $ = id')[0];const ctx={Fractions:f};vm.createContext(ctx);vm.runInContext(prefix+';globalThis.equations=data;',ctx);const d=ctx.equations;assert.equal(d['Basic mathematics'][0][3](2,3),5);assert.equal(d['Electrical & electronics'][0][3](2,6),12);assert.equal(d['Radio & RF'][4][3](100,0),1);assert.equal(d['Geometry'][0][3](2),4*Math.PI);assert.equal(d['Trigonometry'][0][3](90),1);assert.equal(d['Physics & engineering'][0][3](2,3),6);console.log('6 existing equation checks and script syntax passed');
const tan=d['Trigonometry'].find(x=>x[0]==='Tangent')[3];assert.equal(tan(0),0);assert.equal(tan(45),1);assert.equal(tan(135),-1);assert.equal(tan(-45),-1);assert.throws(()=>tan(90));assert.throws(()=>tan(270));assert.ok(Math.abs(tan(30)-1/Math.sqrt(3))<1e-12);console.log('7 tangent checks passed');

const circuitEquations=d['HAM/GMRS'];
assert.equal(circuitEquations[0][0],'Interactive circuit calculator');
const gainEquation=circuitEquations.find(row=>row[0]==='Power Gain');
assert.deepEqual(Array.from(gainEquation[2]),['Input power (W)','Output power (W)']);
const gain=gainEquation[3];
for (const [input,output,answer] of [[5,10,'3.0103 dB'],[10,5,'-3.0103 dB'],[5,5,'0 dB'],[2,20,'10 dB'],[0.001,0.01,'10 dB'],[1e-300,1e300,'6000 dB']]){
  assert.equal(gain(input,output),answer);
}
for (const [input,output] of [[0,5],[5,0],[-1,2],[1,-2],[Infinity,2],[2,NaN]]){
  assert.throws(()=>gain(input,output),/greater than 0 W/);
}
console.log('Power Gain placement, input labels, gain/loss, equal power, and validation passed');

const diodeEntry=d['Electrical & electronics'].find(row=>row[0]==='Diode / LED Series Resistor');
assert.deepEqual(Array.from(diodeEntry[2]),['Supply voltage (V)','Diode forward voltage (V)','Target forward current (mA)']);
const diode=diodeEntry[3];
for(const [vs,vf,i,want] of [[5,1.7,10,'330 Ω'],[5,2,10,'300 Ω'],[12,3,20,'450 Ω'],[3.3,2,0.5,'2600 Ω']])assert.equal(diode(vs,vf,i),want);
for(const [vs,vf,i,reason] of [[5,5,10,/higher/],[3,4,10,/higher/],[5,0,10,/Forward voltage/],[5,-2,10,/Forward voltage/],[5,2,0,/greater than 0 mA/],[5,2,-1,/greater than 0 mA/],[5,2,Infinity,/finite/],[5,2,Number.MIN_VALUE,/outside/]])assert.throws(()=>diode(vs,vf,i),reason);
console.log('Diode series resistor placement, mA conversion, four calculations and eight invalid inputs passed');
