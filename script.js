const questionData = {
    html:[
    {
    question:"What does HTML stand for?", 
    answers:["HyperTransfer Makeup Log","HyperText Markup Language", "HyperText Messenger Lounge","HyperText Markup Logs"],
   correct: 1
},

  {
    question:"Choose the correct HTML element for the largest heading:", 
    answers:["<heading>","<h1>", "<h6>","head"],
   correct: 1
},

{
    question:"What is the correct HTML element for inserting a line break?", 
    answers:["<br>","<break>", "<hr>","break;"],
   correct: 0
},
{
    question:"What is the correct HTML for adding a background color?", 
    answers:["<body style='background-color:yellow'>", "<body bg ='yellow'>","<background>yellow</background>"],
   correct: 0
},

{
    question:"Choose the correct HTML element to define important text:", 
    answers:["<strong>", "<b>","<i>", "<important>"],
   correct: 2
},
    ],
 //Css
    css: [
        {
        question: "What does CSS stand for?",
        answers:["CyberText Style Sheet","Computer Style Sheet", "Creative Style Sheet", "Cascading Style Sheet"],
        correct : 3
        },

    { 
    question: "Which property changes text color?", 
    answers: ["color", "font-color", "text-color", "foreground"], 
    correct: 0
 },

 { 
    question: "What is the correct HTML for referring to an external style sheet?", 
    answers: ["<style src='mystyle.css'>", "<link rel='stylesheet' type='text/css' href='mystyle.css'>", "<stylesheet>mystyle.css</stylesheet"], 
    correct: 1
 },
   
 { 
    question: "Where in an HTML document is the correct place to refer to an external style sheet?", 
    answers: ["At the end of the document", "In the head <head> section", "In the <body> section"], 
    correct: 1
 },

 { 
    question: "Which HTML tag is used to define an internal style sheet?", 
    answers: ["<script>", "<css> ", "<style>"], 
    correct: 1
 },

  { 
    question: "Which HTML attribute is used to define inline styles?", 
    answers: ["styles", "class", "style", "font"], 
    correct: 1
 },
    ],

    //General Knowledge
general: [
        {
        question: "How many regions do we have in Ghana currently?",
        answers:["1","16", "10", "5"],
        correct : 1
        },

    { 
    question: "What color do you get when you mix blue and yellow?", 
    answers: ["wine", "purple", "voilet", "green"], 
    correct: 0
 },

 { 
    question: "What software company is headquartered in Redmond, Washington?", 
    answers: ["Microsoft", "Alibaba", "Oracle"], 
    correct: 0
 },
   
 { 
    question: "What company was initially known as 'Blue Ribbon Sports'?", 
    answers: ["Puma", "Nike", "Adidas"], 
    correct: 1
 },

 { 
    question: "Who was the Ancient Greek God of the Sun?", 
    answers: ["Aurelius", "Zeus ", "Apollo"], 
    correct: 1
 },

  { 
    question: "How many minutes are in a full week?", 
    answers: ["10080", "200000", "86400", "500"], 
    correct: 0
 },
    ],

    //History
    history: [
        {
        question: "How many regions did we have in Ghana initially?",
        answers:["1","16", "10", "5"],
        correct : 2
        },

    { 
    question: "In what year did World War II end?", 
    answers: ["2000", "1900", "1954", "1945"], 
    correct: 3
 },

 { 
    question: "What year was the United Nations established? ", 
    answers: ["1957", "1945", "1853"], 
    correct: 1
 },
   
 { 
    question: "In what decade was the internet created?", 
    answers: ["1960", "2002", "1957"], 
    correct: 0
 },

 { 
    question: "What was the name of the first computer virus? ", 
    answers: ["Trojan", "Creeper", "Ohio"], 
    correct: 1
 },

  { 
    question: "What was the name of the ancient Egyptian sun god?", 
    answers: ["Salah", "Zeus", "Ra", "Apollo"], 
    correct: 2
 },
    ],
};

let questions = []; //It stores the selected category's question list 
let index = 0; //Which question number the user is on.
let score = 0; //How many correct answers the user has
let timer; //It holds the countdown interval
let timerLeft = 10; //Seconds left for each question

const categoryScreen = document.getElementById("categoryScreen");
const categoryBtn =  document.querySelectorAll(".category-btn");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const nextBtn = document.getElementById("nextButton");
const restartBtn = document.getElementById("restartButton");
const timerText = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const answerDiv = document.getElementById("answers");
const questionText = document.getElementById("question");
const scoreText = document.getElementById("scoreText");
const highScoreText = document.getElementById("highScore");

categoryBtn.forEach(button => {
    button.addEventListener("click", () => {
    const category = button.dataset.category; //name of category the user selected
    questions = questionData[category]; // load the question and store them inside this question[]
    startQuiz();
    categoryScreen.classList.add('hidden');
    quizScreen.classList.remove("hidden");
    })
})

//start Quiz
function startQuiz() {
 index = 0;
 score = 0;
 loadQuestion();
 updateProgressBar();
}

//load Question
function loadQuestion() {
    nextBtn.disabled = true;
    answerDiv.innerHTML = ""; //clears previous answers
    timerLeft = 10; // reset timer for each question
    timerText.textContent = `Time: ${timerLeft}s`; // timer display on screen
    startTimer(); //start the timer
   
    //Display questions
let currentQuestion = questions[index]; // Gets the current question
questionText.textContent = currentQuestion.question; //Show the question text

//Loop through answers
currentQuestion.answers.forEach((ans,i) => {
    //Create an answer button
    const button = document.createElement("div");
    button.className = "answer px-6 py-2 font-semibold bg-gray-200 rounded-lg hover:bg-gray-300 cursor-pointer transition";
 
    //Add the answer text to the button
    button.textContent = ans;

    //Add a click function 
    button.onclick = () => selectAnswer(i,button);

    answerDiv.appendChild(button);
})
}
// Start Timer 
function startTimer() {
    clearInterval(timer); //Clear previous timer
    
    timer = setInterval(() => {
        timerLeft--;
        timerText.textContent = `Time: ${timerLeft}s`;

        if(timerLeft <= 0) {
            clearInterval(timer);
            lockAnswers();
            nextBtn.disabled = false;
        }
    },1000)
}

//Select An Answer
function selectAnswer(i,element) {
    clearInterval(timer);

    const correctAnswer = questions[index].correct;

    if(i === correctAnswer) element.classList.add("bg-green-400");
    else element.classList.add("bg-red-400");

    if(i === correctAnswer) score++;

    lockAnswers();
    nextBtn.disabled = false;
}

//Lock An Answer
function lockAnswers() {
    const allAnswers = document.querySelectorAll(".answer");
    const correctAnswer = questions[index].correct;

    allAnswers.forEach((btn, i) => {
        btn.onclick = null;
        if(i === correctAnswer) btn.classList.add("bg-green-400");
    })
}

//Next Button
nextBtn.onclick = () =>{
    index++;
 updateProgressBar();

 if(index >= questions.length) showResult();
 else loadQuestion();
}

//Progress Bar
function updateProgressBar() {
    const progress = (index / questions.length) * 100;
    progressBar.style.width = progress + "%";
}

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    scoreText.textContent = `Your Score: ${score} / ${questions.length}`
    
    let highScore = localStorage.getItem("highScore") || 0;
    if(score > highScore) localStorage.setItem("highScore", score);

    highScoreText.textContent = `High Score: ${localStorage.getItem("highScore")}`
}

restartBtn.onclick = () => {
    resultScreen.classList.add("hidden");
    categoryScreen.classList.remove("hidden");
}