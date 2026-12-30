const exercises = [
    {
        id: 1,
        title: 'В чем разница между null и undefined?',
        fullText: 'В чем разница между null и undefined?',
        answer: `null - Это просто специальное значение, которое представляет собой «ничего», «пусто» или «значение неизвестно». 
    undefined - означает, что «значение не было присвоено». Если переменная объявлена, но ей не присвоено никакого значения, то её значением будет undefined:`,
        code: null
    },
    {
        id: 2,
        title: 'Почему вывод в консоль obj.someprop.x приводит к ошибке?',
        fullText: `Почему вывод в консоль obj.someprop.x приводит к ошибке? <pre><code>const obj = {}; console.log(obj.someprop.x);</code></pre>`,
        answer: `obj.someprop возвращает undefined, потому что свойства someprop у объекта нет. Затем ".x" пытается прочитать свойство "x" у undefined. Поэтому возникает TypeError.`,
        code: `const obj = {};
console.log(obj.someprop.x);`,
        run: function(print) {
            const obj = {};
            try {
                console.log(obj.someprop.x);
            } catch (error) {
                print(`${error.name} — ${error.message}`);
            }
        }
    },
    {
        id: 3,
        title: 'Как проверить, является ли значение массивом?',
        fullText: 'Как проверить, является ли значение массивом?',
        answer: 'Использовать метод Array.isArray().',
        code: `//3. Как проверить, является ли значение массивом?
alert('Задание 3: Как проверить, является ли значение массивом?');
const testArray = [1, 2, 3, 4]; 
const isArray = Array.isArray(testArray); 
alert(isArray ? 'Да, это массив' : 'Нет, это не массив');`,
        run: function(print) {
            const testArray = [1, 2, 3, 4];
            const isArray = Array.isArray(testArray);
            print(isArray ? 'Да, это массив' : 'Нет, это не массив');
        }
    },
    {
        id: 4,
        title: 'Напишите функцию, которая будет находить позицию первого нуля в строке.',
        fullText: `Дана некоторая строка. Напишите функцию, которая будет находить позицию первого нуля в строке. <pre><code>const str = 'М0л0к0';</code></pre>`,
        answer: '',
        code: `//4. Дана некоторая строка. Напишите функцию, которая будет находить позицию первого нуля в строке.
alert('Задание 4: Функция находящая позицию символа');
const str = 'М0л0к0';
const targetSymbol = prompt('Введите символ из слова М0л0к0');

function findLetterPosition(str, targetSymbol) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] == targetSymbol) {
            alert(i+1);
            return;
        }
    }
alert ('Не найдено совпадений')
}

findLetterPosition(str, targetSymbol);`,
        run: function(print) {
            const str = 'М0л0к0';
            const targetSymbol = prompt('Введите символ из слова М0л0к0');

            if (targetSymbol === null) {
                print('Ввод отменён');
                return;
            }

            function findLetterPosition(str, targetSymbol) {
                for (let i = 0; i < str.length; i++) {
                    if (str[i] == targetSymbol) {
                        print(`Символ «${targetSymbol}» найден на позиции: ${i + 1}`);
                        return;
                    }
                }
                print('Не найдено совпадений');
            }

            findLetterPosition(str, targetSymbol);
        }
    },
    {
        id: 5,
        title: 'Совпадают ли первые цифры двух чисел?',
        fullText: 'Напишите функцию, которая будет принимать два числа и выводить "true", если первые цифры этих чисел совпадают. Если нет, выводить "false".',
        answer: '',
        code: `//5. Напишите функцию, которая будет принимать два числа и выводить "true", если первые цифры этих чисел совпадают. Если нет, выводить "false".
        
        const firstNumber = prompt('Введите 1ое число');
            const secondNumber = prompt('Введите 2ое число');

            if (firstNumber === null || secondNumber === null) {
                alert('Ввод отменён');
                return;
            }

             if (firstNumber.trim() === '' || 
                 secondNumber.trim() === '' || 
                 Number.isNaN(Number(firstNumber)) || 
                 Number.isNaN(Number(secondNumber))) {
                    alert('Не число');
                    return;
            }

            function firstNumberComprassion() {
                if (firstNumber[0] == secondNumber[0]) {
                    return true;
                } else {
                    return false;
                }
            }

            alert(firstNumberComprassion());
        }`,
        run: function(print) {
            const firstNumber = prompt('Введите 1ое число');
            const secondNumber = prompt('Введите 2ое число');

            if (firstNumber === null || secondNumber === null) {
                print('Ввод отменён');
                return;
            }

             if (firstNumber.trim() === '' || 
                 secondNumber.trim() === '' || 
                 Number.isNaN(Number(firstNumber)) || 
                 Number.isNaN(Number(secondNumber))) {
                    print('Не число');
                    return;
            }

            function firstNumberComprassion() {
                if (firstNumber[0] == secondNumber[0]) {
                    return true;
                } else {
                    return false;
                }
            }

            print(firstNumberComprassion());
        }
    },
    {
        id: 6,
        title: 'Увеличить каждое число массива на 10%',
        fullText: `Дан массив с числами. Напишите функцию, которая увеличит каждое число из массива на 10%. Вывести результат в консоль.
<pre><code>const arr = [1, 3, 7, 24, 78]</code></pre>`,
        answer: '',
        code: `//6. Дан массив с числами. Напишите функцию, которая увеличит каждое число из массива на 10%. Вывести результат в консоль.
const arr = [1, 3, 7, 24, 78];

function increasePercent(plusPercents) {
    const increasedNumbers = [];
    for (let i = 0; i < plusPercents.length; i++){
        increasedNumbers.push(Math.round(plusPercents[i] * 110) / 100);
    }
    return (increasedNumbers);
}
alert(increasePercent(arr));`,
        run: function(print) {
            const arr = [1, 3, 7, 24, 78];

            function increasePercent(plusPercents) {
                const increasedNumbers = [];
                for (let i = 0; i < plusPercents.length; i++){
                    increasedNumbers.push(Math.round(plusPercents[i] * 110) / 100);
                }
                return (increasedNumbers);
            }

            print(increasePercent(arr));
        }
    },
    {
        id: 7,
        title: 'Проверить, является ли целое число квадратом',
        fullText: 'Проверить, является ли целое число квадратом, не используя математические функции.',
        answer: '',
        code: `//7. Проверить, является ли целое число квадратом, не используя математические функции.
const enteredNumber = prompt('Введите число:');

if (enteredNumber >= 0 && (enteredNumber ** 0.5) % 1 === 0) {
    alert ('Является квадратом целого числа');
} else {
    alert('Не является квадратом целого числа');
}`,
        run: function(print) {
            const enteredNumber = prompt('Введите число:');

            if (enteredNumber === null) {
                print('Ввод отменён');
                return;
            }

            const number = Number(enteredNumber);

            if (number >= 0 && (number ** 0.5) % 1 === 0) {
                print('Является квадратом целого числа');
            } else {
                print('Не является квадратом целого числа');
            }
        }
    },
    {
        id: 8,
        title: 'Проверить, является ли строка палиндромом',
        fullText: `Написать функцию, которая принимает в качестве аргумента строку и возвращает значение true, если строка является палиндромом, и false, если это не так. При решении задачи необходимо учитывать пробелы и знаки препинания, регистр символов в заданной строке не учитывать.

   Палиндром — это слово, предложение или последовательность символов, которая читается слева направо так же, как и справа налево. Например, «racecar» и «Anna» являются палиндромами, а «Table» и «John» — нет.
<pre><code>
   Пример:
   palindrome('racecar')  вернет true
   palindrome('Table')  вернет false
</pre></code>`,
        answer: '',
        code: `/*
8. Написать функцию, которая принимает в качестве аргумента строку и возвращает значение true, если строка является палиндромом, и false, если это не так. При решении задачи необходимо учитывать пробелы и знаки препинания, регистр символов в заданной строке не учитывать.
*/
const enteredString = prompt('Введите текст:');

function palindromCheck (enteredString) {
    for (let i = 0; i < enteredString.length / 2; i++) {
        const rightPart = enteredString.length - 1 -i;
        if (enteredString.toLowerCase()[i] !== enteredString.toLowerCase()[rightPart]) {
            return 'Слово не явялется палиндромом';
        }    
    }
    return 'Слово является палиндромом'
}
alert(palindromCheck(enteredString));`,
        run: function(print) {
            const enteredString = prompt('Введите текст:');

            function palindromCheck(enteredString) {
                for (let i = 0; i < enteredString.length / 2; i++) {
                    const rightPart = enteredString.length - 1 -i;
                    if (enteredString.toLowerCase()[i] !== enteredString.toLowerCase()[rightPart]) {
                        return 'Слово не явялется палиндромом';
                    }    
                }
                return 'Слово является палиндромом'
            }
            print(palindromCheck(enteredString));
        }
    },
    {
        id: 9,
        title: 'Найти сумму элементов объекта',
        fullText: 'Дан следующий объект. Найдите сумму элементов этого объекта.',
        answer: 'Сумма элементов объекта равна 177.',
        code: `/*
9. Дан следующий объект:
    Найдите сумму элементов этого объекта.
*/
const obj = {
        1: {
            1: 11,
            2: 12,
            3: 13,
        },
        2: {
            1: 21,
            2: 22,
           3: 23,
        },
        3: {
            1: 24,
            2: 25,
            3: 26,
        },
    } 

let objSum = 0;

for (let outerKey in obj) {
    for (let innerKey in obj[outerKey]) {
        objSum = objSum + obj[outerKey][innerKey];
    }
}
alert (objSum);`,
        run: function(print) {
            const obj = {
                1: {
                    1: 11,
                    2: 12,
                    3: 13,
                },
                2: {
                    1: 21,
                    2: 22,
                    3: 23,
                },
                3: {
                    1: 24,
                    2: 25,
                    3: 26,
                },
            };

            let objSum = 0;

            for (let outerKey in obj) {
                for (let innerKey in obj[outerKey]) {
                    objSum = objSum + obj[outerKey][innerKey];
                }
            }

            print(objSum);
        }
    },
    {
        id: 10,
        title: 'Преобразовать дату в объект',
        fullText: `Дана дата в формате '2024-07-24'. Преобразуйте эту дату в объект с полями year, month и day.`,
        answer: `{ year: '2024', month: '07', day: '24' }`,
        code: `/*
10. Дана дата в следующем формате:
    '2024-07-24'
    Преобразуйте эту дату в следующий объект:
    {
        year: '2024',
        month: '07',
        day: '24',
    }
*/
const innerDate = '2024-07-24';
const dateObj = {
    year: innerDate.slice(0, 4),
    month: innerDate.slice(5, 7),
    day: innerDate.slice(8,10),
}

alert(\`\${dateObj.day}.\${dateObj.month}.\${dateObj.year} г.\`);`,
        run: function(print) {
            const innerDate = '2024-07-24';
            const dateObj = {
                year: innerDate.slice(0, 4),
                month: innerDate.slice(5, 7),
                day: innerDate.slice(8, 10),
            };

            print(`${dateObj.day}.${dateObj.month}.${dateObj.year} г.`);
        }
    },
    {
        id: 11,
        title: 'Сумма N первых чисел Фибоначчи',
        fullText: 'Напишите функцию, которая возвращает сумму N первых чисел последовательности Фибоначчи, где N — число, переданное в функцию.',
        answer: 'Для fibonacci(3) функция возвращает 4.',
        code: `//11. Напишите функцию, которая возвращает сумму N первых чисел последовательности Фибоначчи, где N — это число, которое вы передаёте в качестве аргумента функции.
const enterNumber = prompt('Введите позицию числа Фибоначчи');
const n = Number(enterNumber);

function fibonacci(n) {
    if (n < 0) return 'Позиция числа не может быть отрицательной'
    if (n === 0) return 0;

    let previousNumber = 0;
    let currentNumber = 1;
    let previousSum = 1;

    for (let i = 2; i <= n; i++) {
        const nextNumber = previousNumber + currentNumber;
        previousNumber = currentNumber;
        currentNumber = nextNumber;
        previousSum = previousSum + currentNumber;
    }
    return previousSum;
}

alert (\`Сумма первых чисел F\${n} = \${fibonacci(n)}\`);`,
        run: function(print) {
            const enterNumber = prompt('Введите позицию числа Фибоначчи');

            if (enterNumber === null) {
                print('Ввод отменён');
                return;
            }

            const n = Number(enterNumber);

            function fibonacci(n) {
                if (n < 0) return 'Позиция числа не может быть отрицательной';
                if (n === 0) return 0;

                let previousNumber = 1;
                let currentNumber = 0;
                let previousSum = 0;

                for (let i = 2; i <= n; i++) {
                    const nextNumber = previousNumber + currentNumber;
                    previousNumber = currentNumber;
                    currentNumber = nextNumber;
                    previousSum = previousSum + currentNumber;
                }

                return previousSum;
            }

            print(`Сумма первых чисел F${n} = ${fibonacci(n)}`);
        }
    },
    {
        id: 12,
        title: 'Анализ кода с setTimeout',
        fullText: 'Проанализируйте, что делает следующий код.',
        answer: 'Все таймеры создаются синхронно. Затем они выполняются асинхронно в порядке окончания задержки. Сначала выводится 0, затем 1, 3, 4, 6, 7, 8, 28, 34, 39, 72.',
        code: `//12. Анализ кода
const nums = [0, 39, 28, 34, 1, 3, 6, 8, 4, 72, 7]; //объявление массива
//const nums = [-1000, 2000, 3000, 4000, 5000]
//цикл последовательного отображения в консоль.
    nums.forEach(num => { 
        //Включается таймер для вывода, равный значению массива в миллисекундах
        setTimeout(() => {console.log(num)}, num);
    });`,
        run: function(print) {
            const nums = [0, 39, 28, 34, 1, 3, 6, 8, 4, 72, 7];

            nums.forEach(num => {
                setTimeout(() => {
                    print(num);
                }, num);
            });
        }
    },
    {
        id: 13,
        title: 'Рейтинг игроков в командах',
        fullText: 'Каждая команда состоит из трех человек. Определите, существует ли такой строгий рейтинг, где каждый следующий участник лучше предыдущего.',
        answer: 'team_1: да; team_2: нет; team_3: да.',
        code: `//13. Рейтинг игроков в командах.
            const team_1 = ['1 2 3', '2 3 4', '2 3 5'];
            const team_2 = ['1 2 3', '2 3 4', '2 3 4'];
            const team_3 = ['5 6 5', '1 2 3', '2 3 4'];

            // Преобразование массива в объекты: команды -> участники -> оценки навыков
            function teamToObject(teamList) {
                const result = {};
                const characters = ['industriousness', 'intelligence', 'persistence'];

                for (let i = 0; i < teamList.length; i++) {
                    result['team_' + (i + 1)] = {};

                    for (let j = 0; j < teamList[i].length; j++) {
                        result['team_' + (i + 1)]['member_' + (j + 1)] = {};
                        const stats = teamList[i][j].split(' ');

                        for (let k = 0; k < stats.length; k++) {
                            result['team_' + (i + 1)]['member_' + (j + 1)][characters[k]] = Number(stats[k]);
                        }
                    }
                }
                return result;
            }

            const teams = teamToObject([team_1, team_2, team_3]);

            // Функция проверки на "строго лучше"
            function isMemberBetter(checkingMember1, checkingMember2) {
                return (
                    checkingMember1.industriousness >= checkingMember2.industriousness &&
                    checkingMember1.intelligence >= checkingMember2.intelligence &&
                    checkingMember1.persistence >= checkingMember2.persistence &&
                    (
                        checkingMember1.industriousness > checkingMember2.industriousness ||
                        checkingMember1.intelligence > checkingMember2.intelligence ||
                        checkingMember1.persistence > checkingMember2.persistence
                    )
                );
            }

            // Проверка всей команды
            function checkTeam(teamObject) {
                const count = Object.keys(teamObject).length;
                const members = [];

                for (let i = 1; i <= count; i++) {
                    members.push(teamObject['member_' + i]);
                }

                // 1. Сортируем участников по возрастанию
                members.sort((a, b) => {
                    const sumA = a.industriousness + a.intelligence + a.persistence;
                    const sumB = b.industriousness + b.intelligence + b.persistence;
                    return sumA - sumB;
                });

                // 2. Проверяем, что каждый следующий строго лучше предыдущего
                function isStrictOrder(order) {
                    for (let i = 1; i < order.length; i++) {
                        if (!isMemberBetter(order[i], order[i - 1])) {
                            return false;
                        }
                    }
                    return true;
                }

                return isStrictOrder(members) ? 'да' : 'нет';
            }

            // Вывод
            for (const teamName in teams) {
                alert(\`\${teamName}: \${checkTeam(teams[teamName])}\`\);
            }
        }`,
        run: function(print) {
            const team_1 = ['1 2 3', '2 3 4', '2 3 5'];
            const team_2 = ['1 2 3', '2 3 4', '2 3 4'];
            const team_3 = ['5 6 5', '1 2 3', '2 3 4'];

            // Преобразование массива в объекты: команды -> участники -> оценки навыков
            function teamToObject(teamList) {
                const result = {};
                const characters = ['industriousness', 'intelligence', 'persistence'];

                for (let i = 0; i < teamList.length; i++) {
                    result['team_' + (i + 1)] = {};

                    for (let j = 0; j < teamList[i].length; j++) {
                        result['team_' + (i + 1)]['member_' + (j + 1)] = {};
                        const stats = teamList[i][j].split(' ');

                        for (let k = 0; k < stats.length; k++) {
                            result['team_' + (i + 1)]['member_' + (j + 1)][characters[k]] = Number(stats[k]);
                        }
                    }
                }
                return result;
            }

            const teams = teamToObject([team_1, team_2, team_3]);

            // Функция проверки на "строго лучше"
            function isMemberBetter(checkingMember1, checkingMember2) {
                return (
                    checkingMember1.industriousness >= checkingMember2.industriousness &&
                    checkingMember1.intelligence >= checkingMember2.intelligence &&
                    checkingMember1.persistence >= checkingMember2.persistence &&
                    (
                        checkingMember1.industriousness > checkingMember2.industriousness ||
                        checkingMember1.intelligence > checkingMember2.intelligence ||
                        checkingMember1.persistence > checkingMember2.persistence
                    )
                );
            }

            // Проверка всей команды
            function checkTeam(teamObject) {
                const count = Object.keys(teamObject).length;
                const members = [];

                for (let i = 1; i <= count; i++) {
                    members.push(teamObject['member_' + i]);
                }

                // 1. Сортируем участников по возрастанию
                members.sort((a, b) => {
                    const sumA = a.industriousness + a.intelligence + a.persistence;
                    const sumB = b.industriousness + b.intelligence + b.persistence;
                    return sumA - sumB;
                });

                // 2. Проверяем, что каждый следующий строго лучше предыдущего
                function isStrictOrder(order) {
                    for (let i = 1; i < order.length; i++) {
                        if (!isMemberBetter(order[i], order[i - 1])) {
                            return false;
                        }
                    }
                    return true;
                }

                return isStrictOrder(members) ? 'да' : 'нет';
            }

            // Вывод
            for (const teamName in teams) {
                print(`${teamName}: ${checkTeam(teams[teamName])}`);
            }
        }
    }
]