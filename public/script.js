const menuElement = document.getElementById('task-menu');
const taskCard = document.getElementById('task-card');
const placeholderText = document.getElementById('placeholder-text');

const cardTitle = document.getElementById('card-title');
const cardFullText = document.getElementById('card-full-text');
const solveBtn = document.getElementById('solve-btn');

const solutionBox = document.getElementById('solution-box');
const answerOutput = document.getElementById('answer-output');
const codeOutput = document.getElementById('code-output');
const codeTag = codeOutput.querySelector('code');
const consoleOutput = document.getElementById('console-output');

const openJqueryBtn = document.getElementById('open-jquery-btn');
const jqueryFrame = document.getElementById('jquery-frame');
const openListBtn = document.getElementById('open-list-btn');
const listFrame = document.getElementById('list-frame');

let currentTask = null;

function printResult(message) {
    consoleOutput.classList.remove('hidden');
    if (consoleOutput.textContent) {
        consoleOutput.textContent += `\n${message}`;
    } else {
        consoleOutput.textContent = `Результат:\n${message}`;
    }
}

exercises.forEach(function(item) {
    const li = document.createElement('li');
    li.classList.add('menu-item');
    li.textContent = `Задание ${item.id}`;

    li.addEventListener('click', function() {
        currentTask = item;

        document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
        li.classList.add('active');

        placeholderText.classList.add('hidden');
        taskCard.classList.remove('hidden');

        jqueryFrame.classList.add('hidden');
        listFrame.classList.add('hidden');
        solutionBox.classList.remove('hidden');

        answerOutput.textContent = 'Нажмите кнопку «Решение», чтобы увидеть ответ';
        codeOutput.classList.add('hidden');
        consoleOutput.classList.add('hidden');
        consoleOutput.textContent = '';

        cardTitle.textContent = `Задание ${item.id}. ${item.title}`;
        cardFullText.innerHTML = item.fullText;
    });

    menuElement.appendChild(li);
});

solveBtn.addEventListener('click', function() {
    if (!currentTask) return;

    answerOutput.textContent = currentTask.answer;
    consoleOutput.classList.add('hidden');
    consoleOutput.textContent = '';

    if (currentTask.code) {
        codeOutput.classList.remove('hidden');
        codeTag.textContent = currentTask.code;
    } else {
        codeOutput.classList.add('hidden');
    }

    if (typeof currentTask.run === 'function') {
        currentTask.run(printResult);
    }
});

openJqueryBtn.addEventListener('click', function() {
    document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
    solutionBox.classList.add('hidden');
    listFrame.classList.add('hidden');
    jqueryFrame.classList.remove('hidden');
});

openListBtn.addEventListener('click', function() {
    document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
    solutionBox.classList.add('hidden');
    jqueryFrame.classList.add('hidden');
    listFrame.classList.remove('hidden');
});
