function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    showPage('main');
});

function submitQuiz() {
    const correctAnswers = {
        q1: 'B', q2: 'A', q3: 'A', q4: 'B', q5: 'A',
        q6: 'A', q7: 'B', q8: 'A', q9: 'A', q10: 'B',
        q11: 'A', q12: 'A', q13: 'D', q14: 'A', q15: 'B',
        q16: 'B', q17: 'B', q18: 'A', q19: 'B', q20: 'A'
    };

    let score = 0;
    const form = document.getElementById('quiz-form');
    const formData = new FormData(form);

    for (const [question, answer] of Object.entries(correctAnswers)) {
        if (formData.get(question) === answer) {
            score++;
        }
    }

    // Блок с результатами
    const resultDiv = document.getElementById('result');
    const totalQuestions = Object.keys(correctAnswers).length;
    
    // Выводим результат
    resultDiv.innerHTML = `<h2>Сіздің ұпайыңыз: ${score} / ${totalQuestions}</h2>`;

    // Цвет оценки
    if (score >= totalQuestions * 0.8) {
        resultDiv.style.color = 'green';
    } else if (score >= totalQuestions * 0.5) {
        resultDiv.style.color = 'orange';
    } else {
        resultDiv.style.color = 'red';
    }

    // Делаем результат видимым
    resultDiv.style.display = 'block';

    // Плавный скролл немного ниже результата
    window.scrollTo({
        top: resultDiv.offsetTop - 100, // Смещаем вверх на 100px, чтобы не было слишком высоко
        behavior: 'smooth'
    });
}





function checkTask() {
    let feedback = document.getElementById("feedback");
    feedback.innerHTML = ""; // Очищаем старые результаты
    let resultHTML = "<h3>Нәтиже:</h3>";
    let allCorrect = true;

    // **1-ПРАКТИКАЛЫҚ ТАПСЫРМА (АЛГОРИТМ)**
    let correctSteps = {
        "4.": "Оңға бұрылу",
        "5.": "Бір қадам алға жүру",
        "7.": "Екі қадам алға жүру",
        "8.": "Оңға бұрылу",
        "9.": "Бір қадам алға жүру"
    };

    resultHTML += "<h4>1-практикалық тапсырма:</h4>";
    for (let key in correctSteps) {
        let inputField = document.getElementById(key);
        let userInput = inputField ? inputField.value.trim() : "";

        if (userInput === correctSteps[key]) {
            resultHTML += `<p>✅ ${key}: дұрыс!</p>`;
        } else {
            resultHTML += `<p>❌ ${key}: қате! Дұрыс жауап: <b>${correctSteps[key]}</b></p>`;
            allCorrect = false;
        }
    }

    // **2-ПРАКТИКАЛЫҚ ТАПСЫРМА (ШАРТТЫ ОПЕРАТОРЛАР)**
    resultHTML += "<h4>2-практикалық тапсырма:</h4>";

    // Вопрос 1: Как определить четное число?
    let selectedRadio = document.querySelector('input[name="q14"]:checked');
    let correctAnswerQ1 = "B"; // if(a%2==0)
    
    if (selectedRadio) {
        if (selectedRadio.value === correctAnswerQ1) {
            resultHTML += "<p>✅ Санның жұп екенін анықтау дұрыс таңдалды!</p>";
        } else {
            resultHTML += "<p>❌ Қате! Дұрыс жауап: <b>if(a%2==0)</b></p>";
            allCorrect = false;
        }
    } else {
        resultHTML += "<p>⚠ Жауап таңдалмады!</p>";
        allCorrect = false;
    }

    // Вопрос 2: Проверка кода на нахождение чисел в диапазоне [2,5]
    let correctCode = {
        "1": "<iostream>",
        "2": "int",
        "3": "cin",
        "4": "(a >= 2 && a <= 5)",
        "5": "(b >= 2 && b <= 5)",
        "6": "(c >= 2 && c <= 5)"
    };

    for (let key in correctCode) {
        let inputField = document.getElementById(key);
        let userInput = inputField ? inputField.value.trim() : "";

        if (userInput === correctCode[key]) {
            resultHTML += `<p>✅ ${key}: дұрыс!</p>`;
        } else {
            resultHTML += `<p>❌ ${key}: қате! Дұрыс жауап: <b>${correctCode[key]}</b></p>`;
            allCorrect = false;
        }
    }

    if (allCorrect) {
        resultHTML += "<p>🎉 Барлық жауаптар дұрыс! Жарайсың!</p>";
    }

    feedback.innerHTML = resultHTML;
    feedback.scrollIntoView({ behavior: "smooth" });
}

