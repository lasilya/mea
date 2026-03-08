let questions = [];
let testQuestions = [];
let current = 0;
let score = 0;

fetch("questions.json")
.then(res => res.json())
.then(data => questions = data);

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startTest(count) {

    document.getElementById("menu").style.display = "none";
    document.getElementById("quiz").style.display = "block";

    testQuestions = shuffle([...questions]).slice(0, count);
    current = 0;
    score = 0;

    showQuestion();
}

function showQuestion() {

    const q = testQuestions[current];

    document.getElementById("questionNumber").innerText =
        `Question ${current + 1} / ${testQuestions.length}`;

    document.getElementById("questionText").innerText = q.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    ["A","B","C","D"].forEach(letter => {

        const btn = document.createElement("button");

        btn.className = "answer";

        btn.innerText = letter + ". " + q[letter];

        btn.onclick = () => checkAnswer(btn, letter);

        answersDiv.appendChild(btn);

    });

    document.getElementById("nextBtn").style.display = "none";
}

function checkAnswer(button, letter) {

    const correct = testQuestions[current].correct;

    const buttons = document.querySelectorAll(".answer");

    buttons.forEach(btn => btn.disabled = true);

    buttons.forEach(btn => {

        if (btn.innerText.startsWith(correct)) {
            btn.classList.add("correct");
        }

    });

    if (letter !== correct) {
        button.classList.add("wrong");
    } else {
        score++;
    }

    document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {

    current++;

    if (current >= testQuestions.length) {

        document.getElementById("quiz").innerHTML =
            `<h2>Test finished</h2>
             <p>Your score: ${score} / ${testQuestions.length}</p>
             <button onclick="location.reload()">Restart</button>`;

        return;
    }

    showQuestion();
}
