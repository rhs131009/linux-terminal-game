export const groups=[
{id:'basic',title:'Основные тождества',short:'Основы',description:'Синус, косинус и связи между ними',level:'Начни здесь'},
{id:'addition',title:'Сумма и разность углов',short:'Сложение углов',description:'Как раскрыть функцию от суммы или разности',level:'База ЕГЭ'},
{id:'double',title:'Двойной угол',short:'Двойной угол',description:'Один угол, два способа решения',level:'База ЕГЭ'},
{id:'half',title:'Половинный угол',short:'Половинный угол',description:'Половина угла и выбор знака',level:'База ЕГЭ'},
{id:'sum',title:'Сумма в произведение',short:'Сумма в произведение',description:'Преобразуй сумму функций в произведение',level:'Преобразования'},
{id:'product',title:'Произведение в сумму',short:'Произведение в сумму',description:'Обратный ход для сложных выражений',level:'Преобразования'},
{id:'triple',title:'Тройной угол',short:'Тройной угол',description:'Формулы для тройного аргумента',level:'Продвинутый'},
{id:'power',title:'Понижение степени',short:'Понижение степени',description:'Квадраты, кубы и старшие степени',level:'Продвинутый'},
] as const;
export type Group=typeof groups[number]['id'];
export type Formula={id:string;group:Group;title:string;lhs:string;rhs:string;wrong:string[];hint:string;domain:string};
const s=String.raw;
const allDomain='Равенство верно там, где определены обе части. Все знаменатели должны быть отличны от нуля.';
function f(id:string,group:Group,title:string,lhs:string,rhs:string,hint:string,wrong?:string[],domain=allDomain):Formula{return{id,group,title,lhs,rhs,hint,wrong:wrong??[s`-\left(${rhs}\right)`,s`2\left(${rhs}\right)`,s`\frac{${rhs}}{2}`],domain};}
export const formulas:Formula[]=[
f('pythagoras','basic','Главное тождество',s`\sin^2\alpha+\cos^2\alpha`,'1','Две координаты единичной окружности: x² + y² = 1.',['0','2',s`\sin(2\alpha)`]),
f('tan-ratio','basic','Тангенс через синус и косинус',s`\operatorname{tg}\alpha`,s`\frac{\sin\alpha}{\cos\alpha}`,'Тангенс — это y/x. Синус сверху, косинус снизу.',[s`\frac{\cos\alpha}{\sin\alpha}`,s`\sin\alpha\cos\alpha`,s`\frac{1}{\cos\alpha}`]),
f('cot-ratio','basic','Котангенс через косинус и синус',s`\operatorname{ctg}\alpha`,s`\frac{\cos\alpha}{\sin\alpha}`,'Котангенс — это x/y. Порядок обратный тангенсу.',[s`\frac{\sin\alpha}{\cos\alpha}`,s`\sin\alpha\cos\alpha`,s`\frac{1}{\sin\alpha}`]),
f('tan-square','basic','Единица плюс квадрат тангенса',s`1+\operatorname{tg}^2\alpha`,s`\frac{1}{\cos^2\alpha}`,'Раздели sin² α + cos² α = 1 на cos² α.',[s`\frac{1}{\sin^2\alpha}`,s`\cos^2\alpha`,s`1-\cos^2\alpha`]),
f('cot-square','basic','Единица плюс квадрат котангенса',s`1+\operatorname{ctg}^2\alpha`,s`\frac{1}{\sin^2\alpha}`,'Раздели главное тождество на sin² α.',[s`\frac{1}{\cos^2\alpha}`,s`\sin^2\alpha`,s`1-\sin^2\alpha`]),
f('tan-cot','basic','Взаимно обратные функции',s`\operatorname{tg}\alpha\operatorname{ctg}\alpha`,'1','Дроби sin/cos и cos/sin взаимно сокращаются.',['0','-1',s`\sin^2\alpha`]),
];
for(const plus of [true,false]){const sign=plus?'+':'-',opposite=plus?'-':'+';const id=plus?'plus':'minus';
formulas.push(
f('sin-'+id,'addition',plus?'Синус суммы':'Синус разности',s`\sin(\alpha${sign}\beta)`,s`\sin\alpha\cos\beta${sign}\cos\alpha\sin\beta`,'Синус раскрывается как «синус-косинус, косинус-синус». Знак сохраняется.',[s`\sin\alpha\cos\beta${opposite}\cos\alpha\sin\beta`,s`\cos\alpha\cos\beta${sign}\sin\alpha\sin\beta`,s`\sin\alpha${sign}\sin\beta`]),
f('cos-'+id,'addition',plus?'Косинус суммы':'Косинус разности',s`\cos(\alpha${sign}\beta)`,s`\cos\alpha\cos\beta${opposite}\sin\alpha\sin\beta`,'Косинус: «косинус-косинус, синус-синус». Знак меняется на противоположный.',[s`\cos\alpha\cos\beta${sign}\sin\alpha\sin\beta`,s`\sin\alpha\cos\beta${sign}\cos\alpha\sin\beta`,s`\cos\alpha${sign}\cos\beta`]),
f('tan-'+id,'addition',plus?'Тангенс суммы':'Тангенс разности',s`\operatorname{tg}(\alpha${sign}\beta)`,s`\frac{\operatorname{tg}\alpha${sign}\operatorname{tg}\beta}{1${opposite}\operatorname{tg}\alpha\operatorname{tg}\beta}`,'Сверху знак сохраняется, снизу — меняется. В знаменателе единица идёт первой.',[s`\frac{\operatorname{tg}\alpha${sign}\operatorname{tg}\beta}{1${sign}\operatorname{tg}\alpha\operatorname{tg}\beta}`,s`\operatorname{tg}\alpha${sign}\operatorname{tg}\beta`,s`\frac{1${opposite}\operatorname{tg}\alpha\operatorname{tg}\beta}{\operatorname{tg}\alpha${sign}\operatorname{tg}\beta}`]),
f('cot-'+id,'addition',plus?'Котангенс суммы':'Котангенс разности',s`\operatorname{ctg}(\alpha${sign}\beta)`,plus?s`\frac{\operatorname{ctg}\alpha\operatorname{ctg}\beta-1}{\operatorname{ctg}\alpha+\operatorname{ctg}\beta}`:s`\frac{\operatorname{ctg}\alpha\operatorname{ctg}\beta+1}{\operatorname{ctg}\beta-\operatorname{ctg}\alpha}`,'Для суммы сверху произведение минус 1, снизу сумма. Для разности сверху плюс 1, снизу порядок β − α.'),
);}
formulas.push(
f('sin-double','double','Синус двойного угла',s`\sin(2\alpha)`,s`2\sin\alpha\cos\alpha`,'Двойной угол — двойное произведение sin и cos.',[s`\sin\alpha\cos\alpha`,s`2\sin^2\alpha`,s`\cos^2\alpha-\sin^2\alpha`]),
f('cos-double','double','Косинус двойного угла',s`\cos(2\alpha)`,s`\cos^2\alpha-\sin^2\alpha`,'Косинус квадрата первым, затем минус квадрат синуса.',[s`\cos^2\alpha+\sin^2\alpha`,s`\sin^2\alpha-\cos^2\alpha`,s`2\sin\alpha\cos\alpha`]),
f('cos-double-c','double','Двойной угол через косинус',s`\cos(2\alpha)`,s`2\cos^2\alpha-1`,'Замени sin² α на 1 − cos² α.',[s`1-2\cos^2\alpha`,s`2\cos^2\alpha+1`,s`2\sin^2\alpha+1`]),
f('cos-double-s','double','Двойной угол через синус',s`\cos(2\alpha)`,s`1-2\sin^2\alpha`,'Замени cos² α на 1 − sin² α.',[s`2\sin^2\alpha-1`,s`1+2\sin^2\alpha`,s`1+2\cos^2\alpha`]),
f('tan-double','double','Тангенс двойного угла',s`\operatorname{tg}(2\alpha)`,s`\frac{2\operatorname{tg}\alpha}{1-\operatorname{tg}^2\alpha}`,'Подставь β = α в формулу тангенса суммы.',[s`\frac{2\operatorname{tg}\alpha}{1+\operatorname{tg}^2\alpha}`,s`\frac{1-\operatorname{tg}^2\alpha}{2\operatorname{tg}\alpha}`,s`2\operatorname{tg}\alpha`]),
f('cot-double','double','Котангенс двойного угла',s`\operatorname{ctg}(2\alpha)`,s`\frac{\operatorname{ctg}^2\alpha-1}{2\operatorname{ctg}\alpha}`,'Произведение одинаковых котангенсов даёт квадрат; снизу — удвоенный котангенс.',[s`\frac{1-\operatorname{ctg}^2\alpha}{2\operatorname{ctg}\alpha}`,s`\frac{\operatorname{ctg}^2\alpha+1}{2\operatorname{ctg}\alpha}`,s`2\operatorname{ctg}\alpha`]),
f('sin-double-tan','double','Синус двойного угла через тангенс',s`\sin(2\alpha)`,s`\frac{2\operatorname{tg}\alpha}{1+\operatorname{tg}^2\alpha}`,'Раздели числитель и знаменатель 2 sin α cos α / (sin² α + cos² α) на cos² α.'),
f('cos-double-tan','double','Косинус двойного угла через тангенс',s`\cos(2\alpha)`,s`\frac{1-\operatorname{tg}^2\alpha}{1+\operatorname{tg}^2\alpha}`,'Раздели разность и сумму квадратов на cos² α.'),
f('sin-half-square','half','Квадрат синуса половины угла',s`\sin^2\frac{\alpha}{2}`,s`\frac{1-\cos\alpha}{2}`,'Для синуса — минус. Угол внутри косинуса вдвое больше.',[s`\frac{1+\cos\alpha}{2}`,s`1-\cos\alpha`,s`\frac{1-\sin\alpha}{2}`]),
f('cos-half-square','half','Квадрат косинуса половины угла',s`\cos^2\frac{\alpha}{2}`,s`\frac{1+\cos\alpha}{2}`,'Для косинуса — плюс. Всё делится на 2.',[s`\frac{1-\cos\alpha}{2}`,s`1+\cos\alpha`,s`\frac{1+\sin\alpha}{2}`]),
f('tan-half-square','half','Квадрат тангенса половины угла',s`\operatorname{tg}^2\frac{\alpha}{2}`,s`\frac{1-\cos\alpha}{1+\cos\alpha}`,'Тангенс — sin/cos: сверху формула с минусом, снизу — с плюсом.',[s`\frac{1+\cos\alpha}{1-\cos\alpha}`,s`\frac{1-\cos\alpha}{2}`,s`\frac{1-\sin\alpha}{1+\sin\alpha}`]),
f('cot-half-square','half','Квадрат котангенса половины угла',s`\operatorname{ctg}^2\frac{\alpha}{2}`,s`\frac{1+\cos\alpha}{1-\cos\alpha}`,'Для котангенса поменяй числитель и знаменатель местами.'),
f('sin-half','half','Синус половины угла',s`\sin\frac{\alpha}{2}`,s`\pm\sqrt{\frac{1-\cos\alpha}{2}}`,'Корень даёт модуль. Выбери плюс или минус по знаку sin(α/2), то есть по четверти угла α/2.',[s`\pm\sqrt{\frac{1+\cos\alpha}{2}}`,s`\pm\sqrt{1-\cos\alpha}`,s`\frac{1-\cos\alpha}{2}`],'Знак ± не произвольный: он совпадает со знаком sin(α/2).'),
f('cos-half','half','Косинус половины угла',s`\cos\frac{\alpha}{2}`,s`\pm\sqrt{\frac{1+\cos\alpha}{2}}`,'Косинус — плюс под корнем. Внешний знак определяется четвертью угла α/2.',[s`\pm\sqrt{\frac{1-\cos\alpha}{2}}`,s`\pm\sqrt{1+\cos\alpha}`,s`\frac{1+\cos\alpha}{2}`],'Знак ± совпадает со знаком cos(α/2).'),
f('tan-half','half','Тангенс половины угла',s`\operatorname{tg}\frac{\alpha}{2}`,s`\frac{\sin\alpha}{1+\cos\alpha}`,'Умножь числитель и знаменатель sin(α/2)/cos(α/2) на 2 cos(α/2).',[s`\frac{\sin\alpha}{1-\cos\alpha}`,s`\frac{2\sin\alpha}{1+\cos\alpha}`,s`\frac{\cos\alpha}{1+\sin\alpha}`]),
f('tan-half-alt','half','Другой вид тангенса половины угла',s`\operatorname{tg}\frac{\alpha}{2}`,s`\frac{1-\cos\alpha}{\sin\alpha}`,'Умножь на сопряжённое выражение и используй 1 − cos² α = sin² α.'),
f('cot-half','half','Котангенс половины угла',s`\operatorname{ctg}\frac{\alpha}{2}`,s`\frac{1+\cos\alpha}{\sin\alpha}`,'Котангенс — обратная величина тангенса. В числителе плюс.'),
f('cot-half-alt','half','Другой вид котангенса половины угла',s`\operatorname{ctg}\frac{\alpha}{2}`,s`\frac{\sin\alpha}{1-\cos\alpha}`,'Это обратная дробь для (1 − cos α)/sin α.'),
);
for(const plus of [true,false]){const sign=plus?'+':'-',word=plus?'Сумма':'Разность',id=plus?'sum':'difference';formulas.push(
f('sin-'+id,'sum',word+' синусов',s`\sin\alpha${sign}\sin\beta`,plus?s`2\sin\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}`:s`2\sin\frac{\alpha-\beta}{2}\cos\frac{\alpha+\beta}{2}`,'Синусы дают 2 · sin · cos. В sin — та полусумма или полуразность, которая соответствует исходному знаку.'),
f('cos-'+id,'sum',word+' косинусов',s`\cos\alpha${sign}\cos\beta`,plus?s`2\cos\frac{\alpha+\beta}{2}\cos\frac{\alpha-\beta}{2}`:s`-2\sin\frac{\alpha+\beta}{2}\sin\frac{\alpha-\beta}{2}`,'Сумма косинусов даёт cos · cos; разность — минус 2 · sin · sin. Не потеряй минус!'),
f('tan-'+id,'sum',word+' тангенсов',s`\operatorname{tg}\alpha${sign}\operatorname{tg}\beta`,s`\frac{\sin(\alpha${sign}\beta)}{\cos\alpha\cos\beta}`,'Приведи sin α/cos α и sin β/cos β к общему знаменателю.'),
f('cot-'+id,'sum',word+' котангенсов',s`\operatorname{ctg}\alpha${sign}\operatorname{ctg}\beta`,plus?s`\frac{\sin(\alpha+\beta)}{\sin\alpha\sin\beta}`:s`\frac{\sin(\beta-\alpha)}{\sin\alpha\sin\beta}`,'В разности котангенсов порядок углов в синусе меняется: β − α.'),
);}
formulas.push(
f('sin-cos-sum','sum','Синус плюс косинус',s`\sin\alpha+\cos\alpha`,s`\sqrt{2}\sin\left(\alpha+\frac{\pi}{4}\right)`,'Раскрой синус суммы; sin(π/4) = cos(π/4) = √2/2.'),
f('sin-cos-diff','sum','Синус минус косинус',s`\sin\alpha-\cos\alpha`,s`\sqrt{2}\sin\left(\alpha-\frac{\pi}{4}\right)`,'Минус перед косинусом соответствует минусу внутри скобок.'),
f('sin-product','product','Произведение синусов',s`\sin\alpha\sin\beta`,s`\frac{\cos(\alpha-\beta)-\cos(\alpha+\beta)}{2}`,'Синусы превращаются в разность косинусов. Разность углов идёт первой.',[s`\frac{\cos(\alpha+\beta)-\cos(\alpha-\beta)}{2}`,s`\frac{\cos(\alpha-\beta)+\cos(\alpha+\beta)}{2}`,s`\frac{\sin(\alpha+\beta)+\sin(\alpha-\beta)}{2}`]),
f('cos-product','product','Произведение косинусов',s`\cos\alpha\cos\beta`,s`\frac{\cos(\alpha-\beta)+\cos(\alpha+\beta)}{2}`,'Косинусы превращаются в сумму косинусов, делённую на 2.'),
f('sin-cos-product','product','Синус на косинус',s`\sin\alpha\cos\beta`,s`\frac{\sin(\alpha+\beta)+\sin(\alpha-\beta)}{2}`,'В смешанном произведении получаются синусы. Сумма и разность углов делятся на 2 целиком.'),
f('tan-product','product','Произведение тангенсов',s`\operatorname{tg}\alpha\operatorname{tg}\beta`,s`\frac{\cos(\alpha-\beta)-\cos(\alpha+\beta)}{\cos(\alpha-\beta)+\cos(\alpha+\beta)}`,'Замени tg на sin/cos и примени формулы произведений.'),
f('cot-product','product','Произведение котангенсов',s`\operatorname{ctg}\alpha\operatorname{ctg}\beta`,s`\frac{\cos(\alpha-\beta)+\cos(\alpha+\beta)}{\cos(\alpha-\beta)-\cos(\alpha+\beta)}`,'Дробь обратна формуле для произведения тангенсов.'),
f('tan-cot-product','product','Тангенс на котангенс',s`\operatorname{tg}\alpha\operatorname{ctg}\beta`,s`\frac{\sin(\alpha+\beta)+\sin(\alpha-\beta)}{\sin(\alpha+\beta)-\sin(\alpha-\beta)}`,'Числитель — sin α cos β, знаменатель — cos α sin β. Двойки сокращаются.'),
f('sin-triple','triple','Синус тройного угла',s`\sin(3\alpha)`,s`3\sin\alpha-4\sin^3\alpha`,'Запомни ритм 3–4. У синуса сначала линейный член, затем куб.',[s`4\sin^3\alpha-3\sin\alpha`,s`3\sin\alpha+4\sin^3\alpha`,s`3\sin^3\alpha-4\sin\alpha`]),
f('cos-triple','triple','Косинус тройного угла',s`\cos(3\alpha)`,s`4\cos^3\alpha-3\cos\alpha`,'У косинуса куб идёт первым: 4 cos³ − 3 cos.',[s`3\cos\alpha-4\cos^3\alpha`,s`4\cos^3\alpha+3\cos\alpha`,s`4\cos\alpha-3\cos^3\alpha`]),
f('tan-triple','triple','Тангенс тройного угла',s`\operatorname{tg}(3\alpha)`,s`\frac{3\operatorname{tg}\alpha-\operatorname{tg}^3\alpha}{1-3\operatorname{tg}^2\alpha}`,'В числителе 3t − t³, в знаменателе 1 − 3t².'),
f('cot-triple','triple','Котангенс тройного угла',s`\operatorname{ctg}(3\alpha)`,s`\frac{\operatorname{ctg}^3\alpha-3\operatorname{ctg}\alpha}{3\operatorname{ctg}^2\alpha-1}`,'В числителе c³ − 3c, в знаменателе 3c² − 1.'),
f('sin-power2','power','Квадрат синуса',s`\sin^2\alpha`,s`\frac{1-\cos(2\alpha)}{2}`,'Синус — минус перед косинусом двойного угла.',[s`\frac{1+\cos(2\alpha)}{2}`,s`1-\cos(2\alpha)`,s`\frac{1-\sin(2\alpha)}{2}`]),
f('cos-power2','power','Квадрат косинуса',s`\cos^2\alpha`,s`\frac{1+\cos(2\alpha)}{2}`,'Косинус — плюс перед косинусом двойного угла.',[s`\frac{1-\cos(2\alpha)}{2}`,s`1+\cos(2\alpha)`,s`\frac{1+\sin(2\alpha)}{2}`]),
f('tan-power2','power','Квадрат тангенса',s`\operatorname{tg}^2\alpha`,s`\frac{1-\cos(2\alpha)}{1+\cos(2\alpha)}`,'Раздели формулу квадрата синуса на формулу квадрата косинуса.'),
f('cot-power2','power','Квадрат котангенса',s`\operatorname{ctg}^2\alpha`,s`\frac{1+\cos(2\alpha)}{1-\cos(2\alpha)}`,'Котангенс — обратная дробь для тангенса.'),
f('sin-cos-minus-square','power','Квадрат разности sin и cos',s`(\sin\alpha-\cos\alpha)^2`,s`1-\sin(2\alpha)`,'Раскрой квадрат: sin² + cos² = 1, а 2 sin cos = sin 2α.'),
f('sin-cos-plus-square','power','Квадрат суммы sin и cos',s`(\sin\alpha+\cos\alpha)^2`,s`1+\sin(2\alpha)`,'При раскрытии квадрата суммы смешанный член положительный.'),
f('sin-power3','power','Куб синуса',s`\sin^3\alpha`,s`\frac{3\sin\alpha-\sin(3\alpha)}{4}`,'Вырази sin³ α из формулы синуса тройного угла.'),
f('cos-power3','power','Куб косинуса',s`\cos^3\alpha`,s`\frac{3\cos\alpha+\cos(3\alpha)}{4}`,'Вырази cos³ α из формулы косинуса тройного угла. Здесь плюс.'),
f('tan-power3','power','Куб тангенса',s`\operatorname{tg}^3\alpha`,s`\frac{3\sin\alpha-\sin(3\alpha)}{3\cos\alpha+\cos(3\alpha)}`,'Раздели формулы кубов синуса и косинуса. Четвёрки сократятся.'),
f('cot-power3','power','Куб котангенса',s`\operatorname{ctg}^3\alpha`,s`\frac{3\cos\alpha+\cos(3\alpha)}{3\sin\alpha-\sin(3\alpha)}`,'Поменяй числитель и знаменатель в формуле куба тангенса.'),
f('sin-power4','power','Четвёртая степень синуса',s`\sin^4\alpha`,s`\frac{3-4\cos(2\alpha)+\cos(4\alpha)}{8}`,'Дважды используй понижение квадрата. Коэффициенты 3, −4, 1; знаменатель 8.'),
f('cos-power4','power','Четвёртая степень косинуса',s`\cos^4\alpha`,s`\frac{3+4\cos(2\alpha)+\cos(4\alpha)}{8}`,'Как у sin⁴, но все знаки в числителе положительные.'),
f('sin-power5','power','Пятая степень синуса',s`\sin^5\alpha`,s`\frac{10\sin\alpha-5\sin(3\alpha)+\sin(5\alpha)}{16}`,'Коэффициенты 10, −5, 1, аргументы α, 3α, 5α; знаменатель 16.'),
f('cos-power5','power','Пятая степень косинуса',s`\cos^5\alpha`,s`\frac{10\cos\alpha+5\cos(3\alpha)+\cos(5\alpha)}{16}`,'Та же последовательность 10, 5, 1, но все знаки положительные.'),
f('mixed-power2','power','Квадраты sin и cos в произведении',s`\sin^2\alpha\cos^2\alpha`,s`\frac{1-\cos(4\alpha)}{8}`,'sin² α cos² α = sin²(2α)/4. Затем понизь степень ещё раз.'),
f('mixed-power3','power','Кубы sin и cos в произведении',s`\sin^3\alpha\cos^3\alpha`,s`\frac{3\sin(2\alpha)-\sin(6\alpha)}{32}`,'Сначала получи sin³(2α)/8, затем используй формулу куба синуса.'),
f('mixed-power4','power','Четвёртые степени в произведении',s`\sin^4\alpha\cos^4\alpha`,s`\frac{3-4\cos(4\alpha)+\cos(8\alpha)}{128}`,'Это sin⁴(2α)/16. Подставь 2α в формулу четвёртой степени.'),
f('mixed-power5','power','Пятые степени в произведении',s`\sin^5\alpha\cos^5\alpha`,s`\frac{10\sin(2\alpha)-5\sin(6\alpha)+\sin(10\alpha)}{512}`,'Это sin⁵(2α)/32. Подставь 2α в формулу пятой степени.'),
);
export type FormulaMetric={seen:number;correct:number;run:number;review:boolean;due:number};
export type FormulaProgress={xp:number;answered:number;best:number;byId:Record<string,FormulaMetric>};
export const emptyProgress:FormulaProgress={xp:0,answered:0,best:0,byId:{}};
export function shuffled<T>(items:readonly T[],random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
export function optionsFor(f:Formula,random=Math.random){return shuffled([f.rhs,...f.wrong],random);}
export function recordAnswer(p:FormulaProgress,id:string,correct:boolean,combo:number):FormulaProgress{const old=p.byId[id];const run=correct?(old?.run??0)+1:0;return{xp:p.xp+(correct?10+(combo>0&&combo%3===0?5:0):0),answered:p.answered+1,best:Math.max(p.best,combo),byId:{...p.byId,[id]:{seen:(old?.seen??0)+1,correct:(old?.correct??0)+(correct?1:0),run,review:!correct||(!!old?.review&&run<2),due:correct?old?.due??0:p.answered+4}}};}
export function makeDeck(pool:Formula[],progress:FormulaProgress,random=Math.random){return pool.map(f=>{const m=progress.byId[f.id];const w=!m?3:m.review&&m.due<=progress.answered?8:m.run>=3?1:4;return{f,key:Math.pow(random(),1/w)}}).sort((a,b)=>b.key-a.key).slice(0,10).map(x=>x.f.id);}
export function repeatMissed(deck:string[],index:number,id:string){const result=[...deck];const position=index+4;if(position<result.length){const existing=result.indexOf(id,index+1);if(existing>=0)result.splice(existing,1);result.splice(position,0,id);result.splice(deck.length);}return result;}
