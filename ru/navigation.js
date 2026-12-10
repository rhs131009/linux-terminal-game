(()=>{const zone=document.querySelector('main > header');const nav=document.createElement('div');nav.innerHTML="<header class=\"mast\"><a class=\"logo\" href=\"../\">практикум<i>.</i></a><nav class=\"subjects\" aria-label=\"Предметы\"><a href=\"./\" aria-current=\"true\">Русский</a><a href=\"../math/\">Математика</a><a href=\"../linux/\">Linux</a></nav></header>";document.body.prepend(nav.firstElementChild);if(!zone)return;const key=location.pathname.split('/').pop().split('.')[0];const breadcrumb=document.createElement('nav');breadcrumb.className='practice-tabs tabs';breadcrumb.innerHTML='<a href="./">Все темы</a><a href="theory.html#'+key+'">Теория</a><a href="'+key+'.html" aria-current="page">Практика</a>';zone.after(breadcrumb)})();

(()=>{const q=document.querySelector('#word');if(!q)return;const topic=location.pathname.split('/').pop().split('.')[0];
const cues={
korni:'Сначала реши, какой это корень: проверяемый, чередующийся или словарный. Для проверяемого произнеси про себя однокоренное слово с ударением.',
padezhi:'Прочитай фразу и задай вопрос от слова, от которого зависит выделенное. Обрати внимание на предлог и смысл, а не только на окончание.',
skloneniya:'Произнеси слово в начальной форме (кто? что?), затем определи род и окончание. С мягким знаком особенно важен род.',
udareniya:'Произнеси слово про себя с разными ударениями. Смотри именно на эту форму слова и на контекст, если он дан.',
soyuzy:'Прочитай первую часть и вспомни пару целиком, например «не только… но и». Сравни, одинаковы ли элементы, которые связывает союз.',
complex:'Сначала найди основы по обе стороны знака. Части равноправны, одна зависит от другой или союза вообще нет?',
suffixes:'Смотри на часть речи. В паре сначала восстанови букву в первом слове, потом во втором и сравни их.',
adverbs:'Найди исходное прилагательное: приставка уже была в нём или появилась только при образовании наречия?'
};if(!cues[topic])return;const el=document.createElement('details'),sum=document.createElement('summary'),p=document.createElement('p');el.className='peg-hint';sum.textContent='Как рассуждать без записи';p.textContent=cues[topic];el.append(sum,p);const choices=document.querySelector('#answers');if(choices)choices.before(el);else q.after(el);
const close=()=>{el.open=false};document.querySelector('#next')?.addEventListener('click',close);document.querySelector('#mode')?.addEventListener('change',close);document.querySelector('#format')?.addEventListener('change',close);})();
