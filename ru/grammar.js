'use strict';
const BANK=[
['speech','На перемене ребята {обсудили} новый фильм.','Глагол','Отвечает на вопрос «что сделали?» и обозначает действие в прошедшем времени.'],
['speech','На столе лежала {тетрадь}.','Существительное','Отвечает на вопрос «что?» и называет предмет.'],
['speech','У подъезда стоял {синий} велосипед.','Прилагательное','Отвечает на вопрос «какой?» и обозначает цвет предмета.'],
['speech','Экскурсия длилась {три} часа.','Числительное','Отвечает на вопрос «сколько?» и обозначает количество.'],
['speech','{Мы} встретились после занятий.','Местоимение','Указывает на говорящего и других людей, не называя их.'],
['speech','Дождь закончился {внезапно}.','Наречие','Относится к глаголу «закончился», отвечает на вопрос «как?» и не изменяется.'],
['speech','На столе лежало письмо, {написанное} бабушкой.','Причастие','Обозначает признак письма по действию: письмо написала бабушка.'],
['speech','{Прочитав} условие, Маша записала решение.','Деепричастие','Отвечает на вопрос «что сделав?» и называет добавочное действие Маши.'],
['speech','Мы укрылись {под} навесом.','Предлог','Связывает слово «навесом» с глаголом «укрылись».'],
['speech','Задание было трудным, {но} интересным.','Союз','Соединяет однородные члены предложения и выражает противопоставление.'],
['speech','Я {не} забыл про встречу.','Частица','Добавляет к глаголу значение отрицания.'],
['speech','{Ах}, какой красивый вид!','Междометие','Выражает восхищение, не называя это чувство.'],
['speech','Мы увидели лодку, {плывущую} к берегу.','Причастие','Обозначает признак лодки по действию: лодка плывёт к берегу.'],
['speech','{Улыбаясь}, девочка помахала рукой.','Деепричастие','Отвечает на вопрос «что делая?» и обозначает добавочное действие.'],
['speech','Ребята {строят} модель ракеты.','Глагол','Отвечает на вопрос «что делают?» и обозначает действие в настоящем времени.'],
['speech','После тренировки мы {сразу} пошли домой.','Наречие','Относится к глаголу «пошли», отвечает на вопрос «когда?» и не изменяется.'],
['member','{Листья} осыпались с деревьев.','Подлежащее','Листья — то, о чём говорится. Что осыпалось? Листья.'],
['member','Собака громко {залаяла}.','Сказуемое','Обозначает действие подлежащего: собака что сделала? Залаяла.'],
['member','Ученик закрыл {учебник}.','Дополнение','Обозначает объект действия: закрыл что? Учебник.'],
['member','На столе стояла {стеклянная} ваза.','Определение','Зависит от слова «ваза» и отвечает на вопрос «какая?».'],
['member','Туристы {медленно} шли по тропе.','Обстоятельство','Относится к сказуемому «шли» и отвечает на вопрос «как?».'],
['member','Над домами показалась {луна}.','Подлежащее','Луна — то, что показалось. Она стоит в именительном падеже.'],
['member','Вечером сестра {позвонила} бабушке.','Сказуемое','Обозначает действие подлежащего: что сделала сестра? Позвонила.'],
['member','Мальчик помог {соседу}.','Дополнение','Зависит от глагола «помог» и отвечает на вопрос «кому?».'],
['member','У {старого} дома рос клён.','Определение','Обозначает признак дома и отвечает на вопрос «какого?».'],
['member','{Вчера} мы закончили проект.','Обстоятельство','Отвечает на вопрос «когда закончили?» и обозначает время.'],
['member','Письмо {доставил} курьер.','Сказуемое','Обозначает действие подлежащего «курьер»: курьер что сделал? Доставил.'],
['member','Письмо доставил {курьер}.','Подлежащее','Отвечает на вопрос «кто доставил?» и стоит в именительном падеже.'],
['member','В классе стоял {деревянный} шкаф.','Определение','Обозначает признак шкафа и отвечает на вопрос «какой?».'],
['member','Ребята бросили {мяч} в корзину.','Дополнение','Обозначает предмет действия и отвечает на вопрос «что бросили?».'],
['member','После уроков Миша пошёл {домой}.','Обстоятельство','Отвечает на вопрос «куда пошёл?» и обозначает направление.'],
['member','Девочка гордится {победой}.','Дополнение','Зависит от сказуемого «гордится» и отвечает на вопрос «чем?».']
].map(([mode,text,answer,explain],id)=>({mode,text,answer,explain,id}));
const key='praktikum-grammar-v1';
const read=()=>{try{const p=JSON.parse(localStorage.getItem(key));if(p&&Number.isInteger(p.total)&&Number.isInteger(p.correct)&&Array.isArray(p.errors))return p}catch{}return {total:0,correct:0,errors:[]}};
const $=id=>document.getElementById('grammar-'+id), buttons=[...document.querySelectorAll('[data-mode]')];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const types={speech:[...new Set(BANK.filter(q=>q.mode==='speech').map(q=>q.answer))],member:[...new Set(BANK.filter(q=>q.mode==='member').map(q=>q.answer))]};
const confusable=['Глагол','Причастие','Деепричастие','Прилагательное'];
let state=read(),mode='speech',current=null,answered=false,deck=[];
function score(){$('score').textContent=state.correct+' / '+state.total+' верно · ошибок на повторение: '+state.errors.length}
function options(q){const variants=confusable.includes(q.answer)?confusable:types[q.mode];return shuffle([q.answer,...shuffle(variants.filter(x=>x!==q.answer)).slice(0,3)])}
function pick(value){
 if(answered||!current)return;answered=true;
 const ok=value===current.answer;state.total++;if(ok){state.correct++;state.errors=state.errors.filter(id=>id!==current.id)}else if(!state.errors.includes(current.id))state.errors.push(current.id);
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
 for(const b of $('choices').children){b.disabled=true;if(b.textContent===current.answer)b.dataset.mark='right';else if(b.textContent===value)b.dataset.mark='wrong'}
 $('feedback').textContent=(ok?'Верно. ':'Правильный ответ: '+current.answer+'. ')+current.explain;$('feedback').style.color=ok?'#d3f98a':'#ffc4b5';$('next').hidden=false;score();
}
function render(){
 const old=current?.id,eligible=BANK.filter(q=>mode==='errors'?state.errors.includes(q.id):q.mode===mode);
 deck=deck.filter(id=>eligible.some(q=>q.id===id));
 if(!deck.length){deck=shuffle(eligible.map(q=>q.id));if(deck.length>1&&deck[0]===old)[deck[0],deck[1]]=[deck[1],deck[0]]}
 current=BANK[deck.shift()];answered=false;$('choices').replaceChildren();$('feedback').textContent='';$('next').hidden=true;$('prompt').textContent='';score();
 if(!current){$('sentence').textContent='Ошибок для повторения пока нет.';return}
 $('prompt').textContent=current.mode==='speech'?'Какая это часть речи?':'Какой это член предложения?';
 const [before,word,after]=current.text.split(/[{}]/);const mark=document.createElement('mark');mark.textContent=word;
 $('sentence').replaceChildren(document.createTextNode(before),mark,document.createTextNode(after));
 for(const label of options(current)){const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=label;b.onclick=()=>pick(label);$('choices').append(b)}
}
function switchMode(value){mode=value;deck=[];buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));render()}
buttons.forEach(b=>b.onclick=()=>switchMode(b.dataset.mode));
$('next').onclick=()=>{render();$('choices').querySelector('button')?.focus()};
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;if(!answered&&/^[1-4]$/.test(e.key))$('choices').children[Number(e.key)-1]?.click();else if(answered&&e.key==='Enter'&&!(e.target instanceof Element&&e.target.closest('button,a'))){e.preventDefault();$('next').click()}});
switchMode('speech');
