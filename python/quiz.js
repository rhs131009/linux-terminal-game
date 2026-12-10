'use strict';
const cards=window.PY_ERRORS;
const ids=new Set(cards.map(q=>q.id));
const key='praktikum-python-errors-v1';
const params=new URLSearchParams(location.search);
const $=id=>document.getElementById(id);
const groups=new Set(cards.map(q=>q.group));
const other={
 SyntaxError:['IndentationError','NameError','TypeError'],
 IndentationError:['SyntaxError','NameError','TypeError'],
 NameError:['TypeError','ValueError','AttributeError'],
 TypeError:['ValueError','NameError','IndexError'],
 ValueError:['TypeError','NameError','IndexError'],
 IndexError:['KeyError','TypeError','ValueError'],
 KeyError:['IndexError','NameError','TypeError'],
 ZeroDivisionError:['ValueError','TypeError','NameError'],
 AttributeError:['NameError','TypeError','KeyError'],
 ModuleNotFoundError:['ImportError','NameError','FileNotFoundError'],
 ImportError:['ModuleNotFoundError','AttributeError','NameError'],
 FileNotFoundError:['ModuleNotFoundError','KeyError','ValueError'],
 RecursionError:['NameError','ValueError','ZeroDivisionError'],
 UnboundLocalError:['NameError','AttributeError','TypeError'],
 AssertionError:['ValueError','TypeError','SyntaxError']
};
function shuffle(list){
 const copy=[...list];
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function readMistakes(){
 try{const x=JSON.parse(localStorage.getItem(key));if(Array.isArray(x))return new Set(x.filter(id=>ids.has(id)))}catch{}
 return new Set();
}
const missed=readMistakes();
let mode=['test','mistakes'].includes(params.get('mode'))?params.get('mode'):'metro';
let topic=groups.has(params.get('topic'))?params.get('topic'):'all';
if(mode==='test')topic='all';
let queue,current,answered,done,right,last;
const filtered=()=>cards.filter(q=>(topic==='all'||q.group===topic)&&(mode!=='mistakes'||missed.has(q.id)));
const countMistakes=()=>cards.filter(q=>(topic==='all'||q.group===topic)&&missed.has(q.id)).length;
function sync(){
 const url=new URL(location.href);
 if(mode==='metro')url.searchParams.delete('mode');else url.searchParams.set('mode',mode);
 if(topic==='all')url.searchParams.delete('topic');else url.searchParams.set('topic',topic);
 history.replaceState(null,'',url);
}
function controls(){
 $('mode-title').textContent={metro:'Метро-режим',test:'Проверочный тест',mistakes:'Мои ошибки'}[mode];
 $('topic').parentElement.hidden=mode==='test';
 $('topic').value=topic;
 $('mistakes').hidden=mode==='test';
 $('mistakes').textContent='Мои ошибки'+(countMistakes()?' · '+countMistakes():'');
 $('mistakes').setAttribute('aria-pressed',String(mode==='mistakes'));
 $('theory').href='theory.html'+((current?.group||topic)!=='all'?'#'+(current?.group||topic):'');
}
function round(){
 // Two cards per topic, then two more at random. No repeats within a test.
 const packs=[...groups].map(group=>shuffle(cards.filter(q=>q.group===group)));
 return shuffle([...packs.flatMap(pack=>pack.splice(0,2)),...shuffle(packs.flat()).slice(0,2)]);
}
function start(focus=false){
 queue=mode==='test'?round():[];current=null;answered=false;done=0;right=0;last=null;
 showNext(focus);
}
function wrapUp(title,message,focus){
 current=null;controls();
 $('question').hidden=true;$('summary').hidden=false;
 $('meter').textContent='';
 $('summary-title').textContent=title;
 $('summary-text').textContent=message;
 $('restart').textContent=mode==='mistakes'?'Вернуться к тренировке':'Новый тест';
 $('review').hidden=mode!=='test'||!missed.size;
 if(focus)$('summary-title').focus();
}
function showNext(focus=false){
 if(mode==='test'&&!queue.length){wrapUp(right+' из 10',right===10?'Все ошибки определены верно.':'Разбери неверные ответы в разделе «Мои ошибки».',focus);return}
 if(mode!=='test'){
  const pool=filtered();
  const valid=new Set(pool.map(q=>q.id));
  queue=queue.filter(q=>valid.has(q.id));
  if(!queue.length){
   queue=shuffle(pool);
   if(queue.length>1&&queue[0].id===last)[queue[0],queue[1]]=[queue[1],queue[0]];
  }
  if(!queue.length){wrapUp('Ошибок для повторения нет','Ошибки появятся здесь после неверного ответа. Можно вернуться к обычной тренировке.',focus);return}
 }
 current=queue.shift();last=current.id;answered=false;controls();
 $('summary').hidden=true;$('question').hidden=false;
 $('meter').textContent=mode==='test'?'Вопрос '+(done+1)+' из 10':right+' из '+done+' верно · '+filtered().length+' в подборке';
 $('snippet').textContent=current.code;$('feedback').textContent='';$('why').textContent='';
 $('note').hidden=true;$('next').hidden=true;$('options').replaceChildren();
 for(const a of shuffle([current.answer,...other[current.answer]])){
  const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=a;b.onclick=()=>choose(a);$('options').append(b);
 }
 if(focus)$('prompt').focus();
}
function choose(answer){
 if(answered||!current)return;
 answered=true;done+=1;
 const ok=answer===current.answer;
 if(ok){right+=1;missed.delete(current.id)}else missed.add(current.id);
 try{localStorage.setItem(key,JSON.stringify([...missed]))}catch{}
 for(const b of $('options').children){
  b.disabled=true;
  if(b.textContent===current.answer)b.dataset.mark='right';
  else if(b.textContent===answer)b.dataset.mark='wrong';
 }
 $('feedback').textContent=ok?'Верно':'Правильный ответ: '+current.answer;
 $('feedback').dataset.result=ok?'right':'wrong';
 $('why').textContent=current.why;$('note').hidden=false;
 $('next').textContent=mode==='test'&&done===10?'Показать результат':'Следующее задание';$('next').hidden=false;
 if(mode!=='test')$('meter').textContent=right+' из '+done+' верно · '+filtered().length+' в подборке';
 controls();
}
$('next').onclick=()=>showNext(true);
$('topic').onchange=e=>{topic=e.target.value;sync();start()};
$('mistakes').onclick=()=>{mode=mode==='mistakes'?'metro':'mistakes';sync();start(true)};
$('restart').onclick=()=>{if(mode==='mistakes'){mode='metro';sync()}start(true)};
$('review').onclick=()=>{mode='mistakes';topic='all';sync();start(true)};
start();
