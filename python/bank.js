window.PY_ERRORS = [
 {
  "id": "syntax-1",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "if age >= 18\n    print(\"Можно\")",
  "why": "После условия if нужно двоеточие: if age >= 18:. Без него Python не может разобрать код."
 },
 {
  "id": "syntax-2",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "print(\"Привет\"",
  "why": "Открывающей скобке ( не хватает пары ). Добавь ) в конце строки."
 },
 {
  "id": "syntax-3",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "title = \"Практикум",
  "why": "Строка началась с двойной кавычки, но не закрылась. Напиши title = \"Практикум\"."
 },
 {
  "id": "syntax-4",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "2score = 10",
  "why": "Имя переменной не может начинаться с цифры. Например, score2 — допустимое имя."
 },
 {
  "id": "syntax-5",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "def greet(name)\n    return name",
  "why": "После заголовка функции нужно двоеточие: def greet(name):."
 },
 {
  "id": "syntax-6",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "if score = 10:\n    print(\"Да\")",
  "why": "Одно = присваивает значение. Для сравнения в условии нужно ==: if score == 10:."
 },
 {
  "id": "syntax-7",
  "group": "syntax",
  "answer": "IndentationError",
  "code": "if True:\nprint(\"Старт\")",
  "why": "После двоеточия тело if должно быть с отступом. Обычно используют четыре пробела."
 },
 {
  "id": "syntax-8",
  "group": "syntax",
  "answer": "IndentationError",
  "code": "print(\"Первый\")\n    print(\"Второй\")",
  "why": "Вторая строка сдвинута вправо, но открытого блока нет. Убери лишний отступ."
 },
 {
  "id": "syntax-9",
  "group": "syntax",
  "answer": "IndentationError",
  "code": "def greet():\nreturn \"Привет\"",
  "why": "Тело функции должно быть правее строки def. Поставь четыре пробела перед return."
 },
 {
  "id": "syntax-10",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "print([1, 2))",
  "why": "Список открывается квадратной скобкой [, значит сначала закрой его ], а затем вызов print скобкой )."
 },
 {
  "id": "syntax-11",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "def square(x:\n    return x * x",
  "why": "У списка параметров нет закрывающей скобки. Заголовок должен выглядеть так: def square(x):."
 },
 {
  "id": "syntax-12",
  "group": "syntax",
  "answer": "SyntaxError",
  "code": "message = 'Python\"",
  "why": "Кавычки должны совпадать: здесь строка началась с одинарной, а закончилась двойной."
 },
 {
  "id": "values-1",
  "group": "values",
  "answer": "NameError",
  "code": "print(total)",
  "why": "Имя total ещё не определено. Сначала присвой ему значение, например total = 0."
 },
 {
  "id": "values-2",
  "group": "values",
  "answer": "NameError",
  "code": "score = 10\nprint(Score)",
  "why": "Python различает регистр букв. score и Score — два разных имени."
 },
 {
  "id": "values-3",
  "group": "values",
  "answer": "NameError",
  "code": "lenght = 3\nprint(length)",
  "why": "В присваивании и print имена написаны по-разному. Используй одно написание, например length."
 },
 {
  "id": "values-4",
  "group": "values",
  "answer": "NameError",
  "code": "print(\"Длина:\", len(items))",
  "why": "Функция len есть, но у неё ещё нет аргумента: имя items не определено. Создай список до вызова."
 },
 {
  "id": "values-5",
  "group": "values",
  "answer": "TypeError",
  "code": "print(\"5\" + 2)",
  "why": "\"5\" — строка, а 2 — число. Для сложения чисел преобразуй строку: int(\"5\") + 2."
 },
 {
  "id": "values-6",
  "group": "values",
  "answer": "TypeError",
  "code": "print(len(42))",
  "why": "len считает элементы строки, списка и других коллекций. У целого числа нет длины; len(str(42)) посчитает цифры."
 },
 {
  "id": "values-7",
  "group": "values",
  "answer": "TypeError",
  "code": "answer = None\nprint(answer + 1)",
  "why": "None означает отсутствие значения, а не ноль. Перед сложением проверь или замени это значение."
 },
 {
  "id": "values-8",
  "group": "values",
  "answer": "TypeError",
  "code": "print(\"3\" < 10)",
  "why": "Python 3 не упорядочивает строки и числа через <. Если строка содержит число, сравни int(\"3\") с 10."
 },
 {
  "id": "values-9",
  "group": "values",
  "answer": "ValueError",
  "code": "print(int(\"три\"))",
  "why": "int принимает строки, но \"три\" нельзя прочитать как целое число. int(\"3\") сработает."
 },
 {
  "id": "values-10",
  "group": "values",
  "answer": "ValueError",
  "code": "print(int(\"2.5\"))",
  "why": "Строка \"2.5\" содержит дробь. Для неё подходит float(\"2.5\"), а не прямое преобразование через int."
 },
 {
  "id": "values-11",
  "group": "values",
  "answer": "ValueError",
  "code": "print(float(\"3,14\"))",
  "why": "float ожидает точку как десятичный разделитель. Вызов float(\"3.14\") вернёт число."
 },
 {
  "id": "values-12",
  "group": "values",
  "answer": "ValueError",
  "code": "a, b = [1, 2, 3]",
  "why": "Два имени слева, три значения справа. Добавь третье имя или укажи, что собрать остаток: a, *b = [1, 2, 3]."
 },
 {
  "id": "collections-1",
  "group": "collections",
  "answer": "IndexError",
  "code": "nums = [10, 20, 30]\nprint(nums[3])",
  "why": "Индексы списка начинаются с нуля: здесь есть 0, 1 и 2. Чтобы взять 30, используй nums[2]."
 },
 {
  "id": "collections-2",
  "group": "collections",
  "answer": "IndexError",
  "code": "names = []\nprint(names[0])",
  "why": "Пустой список не содержит ни одного элемента. Перед обращением к первому проверь, что список не пуст."
 },
 {
  "id": "collections-3",
  "group": "collections",
  "answer": "IndexError",
  "code": "word = \"кот\"\nprint(word[4])",
  "why": "У трёхбуквенной строки доступны индексы 0, 1, 2. Индекс 4 выходит за границы."
 },
 {
  "id": "collections-4",
  "group": "collections",
  "answer": "IndexError",
  "code": "colors = [\"red\", \"blue\"]\nprint(colors[-3])",
  "why": "С конца доступны -1 и -2. Отрицательный индекс тоже может выйти за границы."
 },
 {
  "id": "collections-5",
  "group": "collections",
  "answer": "IndexError",
  "code": "tasks = []\ntasks.pop()",
  "why": "pop без аргумента удаляет последний элемент. У пустого списка последнего элемента нет."
 },
 {
  "id": "collections-6",
  "group": "collections",
  "answer": "KeyError",
  "code": "user = {\"name\": \"Ира\"}\nprint(user[\"age\"])",
  "why": "В словаре нет ключа \"age\". Если ключ необязателен, user.get(\"age\") вернёт None вместо ошибки."
 },
 {
  "id": "collections-7",
  "group": "collections",
  "answer": "KeyError",
  "code": "scores = {1: 100}\nprint(scores[\"1\"])",
  "why": "Число 1 и строка \"1\" — разные ключи. Ключ в scores записан числом: scores[1]."
 },
 {
  "id": "collections-8",
  "group": "collections",
  "answer": "KeyError",
  "code": "data = {\"x\": 1}\ndel data[\"y\"]",
  "why": "del пытается удалить ключ \"y\", но такого ключа нет. Можно проверить \"y\" in data."
 },
 {
  "id": "collections-9",
  "group": "collections",
  "answer": "TypeError",
  "code": "items = [\"чай\"]\nprint(items[\"0\"])",
  "why": "Индекс списка должен быть целым числом или срезом. \"0\" — строка; нужен items[0]."
 },
 {
  "id": "collections-10",
  "group": "collections",
  "answer": "TypeError",
  "code": "record = {}\nrecord[[\"x\"]] = 1",
  "why": "Список меняется и не может быть ключом словаря. Используй строку \"x\" или кортеж (\"x\",)."
 },
 {
  "id": "collections-11",
  "group": "collections",
  "answer": "ValueError",
  "code": "numbers = [1, 2, 3]\nnumbers.remove(8)",
  "why": "remove ищет значение, а не номер позиции. Значения 8 в списке нет."
 },
 {
  "id": "collections-12",
  "group": "collections",
  "answer": "ValueError",
  "code": "letters = [\"a\", \"b\"]\nprint(letters.index(\"z\"))",
  "why": "index ищет позицию значения. \"z\" нет в списке. Можно сначала проверить \"z\" in letters."
 },
 {
  "id": "runtime-1",
  "group": "runtime",
  "answer": "ZeroDivisionError",
  "code": "print(10 / 0)",
  "why": "Деление на ноль не определено. Если делитель приходит из ввода, проверь его до деления."
 },
 {
  "id": "runtime-2",
  "group": "runtime",
  "answer": "ZeroDivisionError",
  "code": "print(7 % 0)",
  "why": "% считает остаток от деления, поэтому нулевой делитель здесь тоже недопустим."
 },
 {
  "id": "runtime-3",
  "group": "runtime",
  "answer": "ZeroDivisionError",
  "code": "steps = 3 - 3\nprint(12 // steps)",
  "why": "steps равно 0. Целочисленное деление // тоже не допускает нулевой делитель."
 },
 {
  "id": "runtime-4",
  "group": "runtime",
  "answer": "AttributeError",
  "code": "word = \"кот\"\nword.append(\"ы\")",
  "why": "У строки нет метода append; он есть у списка. Строки можно соединять через +."
 },
 {
  "id": "runtime-5",
  "group": "runtime",
  "answer": "AttributeError",
  "code": "items = [1, 2]\nprint(items.upper())",
  "why": "upper есть у строк, но не у списков. Даже список строк нельзя целиком вызвать через .upper()."
 },
 {
  "id": "runtime-6",
  "group": "runtime",
  "answer": "AttributeError",
  "code": "answer = None\nprint(answer.strip())",
  "why": "strip — метод строки. None означает отсутствие значения, у него такого метода нет."
 },
 {
  "id": "runtime-7",
  "group": "runtime",
  "answer": "ModuleNotFoundError",
  "code": "import metro_demo_missing_xyz  # модуля нет",
  "why": "Python не нашёл модуль. Проверь имя и то, установлен ли пакет в том Python, из которого ты запускаешь код."
 },
 {
  "id": "runtime-8",
  "group": "runtime",
  "answer": "ImportError",
  "code": "from math import metro_demo_missing_xyz",
  "why": "Модуль math найден, но внутри него нет такого имени. Это не то же самое, что отсутствие самого модуля."
 },
 {
  "id": "runtime-9",
  "group": "runtime",
  "answer": "FileNotFoundError",
  "code": "open(\"план.txt\", \"r\")  # файла нет",
  "why": "Режим r открывает существующий файл для чтения. Проверь имя и путь относительно рабочей папки."
 },
 {
  "id": "runtime-10",
  "group": "runtime",
  "answer": "RecursionError",
  "code": "def repeat():\n    repeat()\nrepeat()",
  "why": "Функция бесконечно вызывает сама себя. Нужен базовый случай, при котором вызовы прекращаются."
 },
 {
  "id": "runtime-11",
  "group": "runtime",
  "answer": "UnboundLocalError",
  "code": "score = 10\ndef update():\n    score = score + 1\nupdate()",
  "why": "Присваивание делает score локальным внутри update, а справа она читается до присваивания. Проще передать score как аргумент."
 },
 {
  "id": "runtime-12",
  "group": "runtime",
  "answer": "AssertionError",
  "code": "score = 3\nassert score >= 5",
  "why": "assert проверяет условие. При обычном запуске оно ложно, поэтому возникает AssertionError."
 }
];
