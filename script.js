const questions = [
    {
        question: "ما هي أطول سورة في القرآن الكريم؟",
        options: ["سورة آل عمران", "سورة البقرة", "سورة النساء", "سورة الأعراف"],
        answer: 1 // رقم الخيار الصحيح (يبدأ العد من 0)
    },
    {
        question: "من هو الصحابي الذي لُقّب بـ (سيف الله المسلول)؟",
        options: ["عمر بن الخطاب", "علي بن أبي طالب", "خالد بن الوليد", "أبو عبيدة بن الجراح"],
        answer: 2
    },
    {
        question: "كم عدد أركان الإسلام؟",
        options: ["أربعة أركان", "خمسة أركان", "ستة أركان", "سبعة أركان"],
        answer: 1
    },
    {
        question: "في أي شهر هجري فُرض الصيام؟",
        options: ["شعبان", "رجب", "رمضان", "محرم"],
        answer: 2
    },
    {
        question: "ما اسم الغار الذي كان يتعبد فيه النبي ﷺ قبل البعثة؟",
        options: ["غار ثور", "غار حراء", "غار الجبل", "غار النور"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
    nextBtn.classList.add("hidden");
    optionsContainer.innerHTML = "";
    
    const q = questions[currentQuestion];
    questionText.textContent = `${currentQuestion + 1}. ${q.question}`;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");
        button.onclick = () => checkAnswer(index, button);
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex, selectedBtn) {
    const correctIndex = questions[currentQuestion].answer;
    const allButtons = optionsContainer.querySelectorAll(".option-btn");

    // تعطيل جميع الأزرار بعد الاختيار
    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add("correct");
        score++;
        scoreDisplay.textContent = score;
    } else {
        selectedBtn.classList.add("wrong");
        allButtons[correctIndex].classList.add("correct");
    }

    nextBtn.classList.remove("hidden");
}

nextBtn.onclick = () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    finalScore.textContent = `${score} من ${questions.length}`;
}

restartBtn.onclick = () => {
    currentQuestion = 0;
    score = 0;
    scoreDisplay.textContent = score;
    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    loadQuestion();
};

// بدء المسابقة
loadQuestion();
