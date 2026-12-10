'use strict';
const topics={all:'Все темы',paths:'Навигация и пути',files:'Файлы и папки',text:'Чтение и сравнение текста',search:'Поиск и шаблоны',vars:'Переменные и вычисления',pipes:'Конвейеры и условия',rights:'Права и ссылки'};
const explanations={
 pwd:'Показывает полный путь текущей папки.', cd:'Меняет текущую папку; путь стоит после команды.',
 ls:'Показывает список имён; флаги меняют состав или формат списка.', mkdir:'Создаёт каталог. С флагом -p создаёт и недостающие родительские каталоги.',
 touch:'Создаёт пустой файл, если его нет; существующий файл не очищает.', cp:'Копирует, не убирая исходник; -r нужен для обхода каталогов.',
 mv:'Перемещает или переименовывает: сначала источник, затем назначение.', rm:'Удаляет указанный объект, обычно без корзины.',
 cat:'Выводит строки в обычном порядке; флаги могут добавить номера.', tac:'Выводит строки в обратном порядке, а не переворачивает буквы.',
 head:'Читает начало файла.', wc:'Считает строки при флаге -l.', diff:'Сравнивает содержимое и показывает отличия.',
 grep:'Ищет совпадающие строки в содержимом файла.', find:'Обходит дерево папок и отбирает объекты по условиям.',
 locate:'Ищет имя по готовой базе; база может быть неактуальной.', basename:'Оставляет последний компонент пути.',
 echo:'Печатает аргумент.', printf:'Печатает по формату и умеет обработать перевод строки в формате.',
 unset:'Убирает переменную из оболочки.', declare:'С флагом -p показывает объявление переменной.',
 seq:'Печатает последовательность чисел.', date:'Показывает или форматирует дату.', awk:'Выполняет выражение внутри блока BEGIN.',
 uname:'Показывает сведения о системе.', test:'Возвращает код результата проверки.'
};
const $=id=>document.getElementById('metro-'+id);
const raw=(window.LINUX_OLD||[]).map(([topic,q,a,concept,id])=>({topic,q,a,concept,id}));
const extra=(window.LINUX_EXTRA||[]).map(([topic,q,a,wrong,why],i)=>({topic,q,a,wrong,why,id:'m'+i}));
const bank=[...raw,...extra],valid=new Set(bank.map(q=>q.id));
const key='praktikum-linux-metro-v1';
function read(){try{const p=JSON.parse(localStorage.getItem(key));if(p&&Array.isArray(p.wrong)&&Number.isSafeInteger(p.total)&&Number.isSafeInteger(p.correct)){return {...p,wrong:[...new Set(p.wrong.filter(id=>valid.has(id)))]}}}catch{}return {wrong:[],total:0,correct:0}}
const state=read(), params=new URLSearchParams(location.search);
let topic=Object.hasOwn(topics,params.get('topic'))?params.get('topic'):'all',errorMode=params.get('errors')==='1',deck=[],current=null,answered=false;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const topicPool=()=>bank.filter(q=>topic==='all'||q.topic===topic);
const pool=()=>topicPool().filter(q=>!errorMode||state.wrong.includes(q.id));
const command=s=>s.split(/\s+/)[0];
function choices(q){
 if(q.wrong)return shuffle([q.a,...q.wrong]);
 const others=raw.filter(t=>t.concept===q.concept&&t.a!==q.a&&(q.concept||command(t.a)!==command(q.a))&&!([q.a,t.a].every(x=>x==='cd'||x==='cd ~')));
 const c=shuffle(others.filter(x=>x.topic===q.topic)).concat(shuffle(others.filter(x=>x.topic!==q.topic)));
 return shuffle([q.a,...[...new Set(c.map(x=>x.a))].slice(0,3)]);
}
function meter(){
 const n=topicPool().filter(q=>state.wrong.includes(q.id)).length;
 $('meter').textContent=state.correct+' / '+state.total+' верно · '+(errorMode?n+' к повторению':topicPool().length+' в подборке');
 $('errors').textContent='Мои ошибки'+(n?' · '+n:'');$('errors').setAttribute('aria-pressed',String(errorMode));
}
function choose(v){
 if(answered||!current)return;answered=true;const ok=v===current.a;state.total++;
 if(ok){state.correct++;state.wrong=state.wrong.filter(id=>id!==current.id)}else if(!state.wrong.includes(current.id))state.wrong.push(current.id);
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
 for(const b of $('options').children){b.disabled=true;if(b.textContent===current.a)b.dataset.mark='right';else if(b.textContent===v)b.dataset.mark='wrong'}
 const why=current.why||(!current.concept?explanations[command(current.a)]:'')||'Сравни ответ с условием. Если нужна опора, рядом есть теория по теме.';
 $('feedback').textContent=(ok?'Верно. ':'Ответ: '+current.a+'. ')+why;
 $('feedback').style.color=ok?'#d3f98a':'#ffc4b5';$('next').hidden=false;meter();
}
function render(){
 const old=current?.id,eligible=pool(),ids=new Set(eligible.map(q=>q.id));deck=deck.filter(id=>ids.has(id));
 if(!deck.length){deck=shuffle([...ids]);if(deck.length>1&&deck[0]===old)[deck[0],deck[1]]=[deck[1],deck[0]]}
 const nextId=deck.shift();current=bank.find(q=>q.id===nextId);answered=false;$('next').hidden=true;$('feedback').textContent='';$('options').replaceChildren();meter();
 $('rule').href='theory.html'+((current?.topic||topic)!=='all'?'#'+(current?.topic||topic):'');
 $('advanced').href='train.html'+(topic==='all'?'':'?topic='+topic);
 $('kind').textContent=current?'Выбери один вариант.':'';
 $('question').textContent=current?.q||(errorMode?'Здесь пока нет ошибок':'В этой теме пока нет заданий');
 if(!current)return;
 for(const v of choices(current)){const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=v;b.onclick=()=>choose(v);$('options').append(b)}
}
for(const [id,title] of Object.entries(topics))$('topic').add(new Option(title,id));
$('topic').value=topic;
function switchMode(){const p=new URLSearchParams();if(topic!=='all')p.set('topic',topic);if(errorMode)p.set('errors','1');history.replaceState(null,'',location.pathname+(p.size?'?'+p:''));deck=[];render()}
$('topic').onchange=e=>{topic=e.target.value;switchMode()};$('errors').onclick=()=>{errorMode=!errorMode;switchMode()};
$('next').onclick=()=>{render();$('question').focus({preventScroll:true});if($('question').getBoundingClientRect().top<8)$('question').scrollIntoView({block:'start'})};
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target instanceof Element&&e.target.closest('select, input'))return;if(!answered&&/^[1-4]$/.test(e.key))$('options').children[Number(e.key)-1]?.click();else if(answered&&e.key==='Enter'&&!(e.target instanceof Element&&e.target.closest('button,a'))){e.preventDefault();$('next').click()}});
render();
