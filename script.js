let starter = document.getElementById("starter");
let exam = document.getElementById("exam");
let userInput = document.getElementById("user");
let startBtn = document.getElementById("starter-btn");
let timer = document.getElementById("timer");
let question = document.getElementById("question");
let options = document.getElementById("options");
let prevBtn = document.getElementById("prev-btn");
let nextBtn = document.getElementById("next-btn");
let submitBtn = document.getElementById("submit-btn");
let result = document.getElementById("result");
let score = document.getElementById("score");

let questions = [];
let currentQuestion = 0;
let userAns = [];
let username = "";
let time = 15 * 60;
let timerInterval;
let isFinished = false;


startBtn.addEventListener("click", async function () {
    username = userInput.value.trim();
    if (username === "") {
        alert("Please Enter your name");
        return;
    }
    try {
        let response = await fetch("question.json");
        questions = await response.json();
    } catch (error) {
        alert("Error in laoding Questions");
        console.log(error);
        return;
    }
    userAns = new Array(questions.length).fill(null);

    starter.hidden = true;
    exam.hidden = false;

    showQuestions();

    timerInterval = setInterval(updateTimer, 1000);
});

function showQuestions() {
    let q = questions[currentQuestion];

    question.innerText = "Question " + (currentQuestion + 1) + ": " + q.question;
    options.innerHTML = "";
    q.options.forEach(function (option, index) {
        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        radio.checked = (userAns[currentQuestion] === index);
        radio.addEventListener("change", function () {
            userAns[currentQuestion] = index;
        });
        let label = document.createElement("label");

        label.className = "option-item";

        label.appendChild(radio);
        label.append(option);

        options.appendChild(label);
    });
    prevBtn.hidden = (currentQuestion === 0);
    nextBtn.hidden = (currentQuestion === questions.length - 1);
    submitBtn.hidden = (currentQuestion !== questions.length - 1);
}

function updateTimer() {
    time--;
    let mins = Math.floor(time / 60);
    let secs = time % 60;
    timer.innerText = mins + ":" + String(secs).padStart(2, "0");

    if (time <= 0) {
        finishExam();
    }
}

nextBtn.addEventListener("click", function () {
    if(userAns[currentQuestion] === null){
        alert("Choose an answer");
        return;
    }
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestions();
    }
});

prevBtn.addEventListener("click", prevQuestion);

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestions();
    }
}

submitBtn.addEventListener("click", finishExam);

function finishExam() {
    if (isFinished) {
        return;
    }
    isFinished = true;
    clearInterval(timerInterval);
    let totalScore = 0;
    for (let i = 0; i < questions.length; i++) {
        if (userAns[i] === questions[i].answer) {
            totalScore++;
        }
    }

    exam.hidden = true;
    result.hidden = false;

    score.innerHTML = username + " your score is " +
    '<span style="color:blue"> ' +
    totalScore + "/" + questions.length + '</span>'; 
}
