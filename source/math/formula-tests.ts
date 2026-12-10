import assert from 'node:assert/strict';
import katex from 'katex';
import {formulas,groups,optionsFor,emptyProgress,recordAnswer,repeatMissed,makeDeck} from './src/formulas.ts';
// Evaluate the actual displayed LaTeX, independently of the formula data.
function evaluate(latex:string,a:number,b:number){
 const clean=latex.replace(/\\operatorname\{(tg|ctg)\}/g,'\\$1').replace(/\\left|\\right|\\[,;!]/g,'');
 const tokens=clean.match(/\\[a-z]+|\d+|[{}()+\-*/^]/g)??[];
 assert.equal(tokens.join(''),clean.replace(/\s/g,''),`Unsupported LaTeX: ${latex}`);
 let i=0;
 function group(){const open=tokens[i++];assert.ok(open==='{'||open==='(');const v=sum();assert.equal(tokens[i++],open==='{'?'}':')');return v;}
 function exponent(){if(tokens[i]==='^'){i++;return tokens[i]==='{'?group():atom()}return 1;}
 function atom():number{const t=tokens[i];if(t==='-'||t==='+'){i++;return (t==='-'?-1:1)*atom()}if(t==='\\pm'){i++;return atom()}if(t==='{'||t==='(')return group();i++;if(t==='\\alpha')return a;if(t==='\\beta')return b;if(t==='\\pi')return Math.PI;if(t==='\\frac'){const n=group(),d=group();return n/d}if(t==='\\sqrt')return Math.sqrt(group());if(['\\sin','\\cos','\\tg','\\ctg'].includes(t)){const p=exponent();const arg=atom();const v=t==='\\sin'?Math.sin(arg):t==='\\cos'?Math.cos(arg):t==='\\tg'?Math.tan(arg):1/Math.tan(arg);return Math.pow(v,p)}if(/^\d+$/.test(t??''))return Number(t);throw new Error(`Unknown token ${t} in ${latex}`);}
 function power(){let v=atom();if(tokens[i]==='^'){i++;v=Math.pow(v,tokens[i]==='{'?group():atom())}return v;}
 function product(){let v=power();while(i<tokens.length&&!['+','-',')','}'].includes(tokens[i])){const op=tokens[i];if(op==='*'||op==='/')i++;const next=power();v=op==='/'?v/next:v*next}return v;}
 function sum(){let v=product();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++];v+=product()*(op==='-'?-1:1)}return v;}
 const result=sum();assert.equal(i,tokens.length,latex);return result;
}
const samples=Array.from({length:80},(_,i)=>[-3.1+(i+.3)*.079,-2.8+((i*37)%83+.2)*.071]);
let checks=0;
assert.equal(new Set(formulas.map(f=>f.id)).size,formulas.length);
for(const g of groups)assert.ok(formulas.some(f=>f.group===g.id));
for(const f of formulas){
 for(const expr of [f.lhs,f.rhs,...f.wrong])katex.renderToString(expr,{throwOnError:true,strict:'error'});
 assert.equal(f.wrong.length,3,f.id);assert.equal(new Set([f.rhs,...f.wrong]).size,4,f.id);
 const magnitude=f.rhs.includes('\\pm');
 for(const [a,b] of samples){let left=evaluate(f.lhs,a,b),right=evaluate(f.rhs,a,b);if(magnitude){left=Math.abs(left);right=Math.abs(right)}if(!Number.isFinite(left)||!Number.isFinite(right)||Math.abs(left)>1e6||Math.abs(right)>1e6)continue;assert.ok(Math.abs(left-right)<1e-8*(1+Math.abs(left)),`${f.id}: ${a},${b}: ${left} != ${right}`);checks++;}
 const choices=[f.rhs,...f.wrong];for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){const equivalent=samples.every(([a,b])=>{let x=evaluate(choices[j],a,b),y=evaluate(choices[k],a,b);if(magnitude){x=Math.abs(x);y=Math.abs(y)}return Math.abs(x-y)<1e-8*(1+Math.abs(x))});assert.ok(!equivalent,`${f.id}: equivalent options ${choices[j]} and ${choices[k]}`);}
 const opts=optionsFor(f,()=>.4);assert.equal(opts.length,4);assert.equal(opts.filter(x=>x===f.rhs).length,1);
}
let p=emptyProgress;for(let i=1;i<=3;i++)p=recordAnswer(p,formulas[0].id,true,i);assert.equal(p.xp,35);assert.equal(p.byId[formulas[0].id].run,3);p=recordAnswer(p,formulas[0].id,false,0);assert.equal(p.byId[formulas[0].id].run,0);assert.equal(p.byId[formulas[0].id].review,true);assert.equal(p.byId[formulas[0].id].due,p.answered+3);p=recordAnswer(p,formulas[0].id,true,1);assert.equal(p.byId[formulas[0].id].review,true);p=recordAnswer(p,formulas[0].id,true,2);assert.equal(p.byId[formulas[0].id].review,false);
const deck=makeDeck(formulas,p);assert.equal(deck.length,10);assert.equal(new Set(deck).size,10);const repeated=repeatMissed(deck,0,deck[0]);assert.equal(repeated[4],deck[0]);assert.equal(repeated.length,10);assert.deepEqual(repeatMissed(deck,8,deck[8]),deck);
console.log(`Формулы: ${formulas.length} равенств, ${checks} числовых проверок; LaTeX, варианты, XP, освоение и очередь повторений — OK.`);

const small=makeDeck(formulas.filter(f=>f.group==='basic'),p);assert.equal(repeatMissed(small,0,small[0]).length,small.length);
