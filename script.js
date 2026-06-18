const flashcards = [
{
question: "What is HTML?",
answer: "HTML stands for HyperText Markup Language."
},
{
question: "What is CSS?",
answer: "CSS is used for styling web pages."
},
{
question: "What is JavaScript?",
answer: "JavaScript makes web pages interactive."
},
{
question: "What is Python?",
answer: "Python is a popular programming language."
}
];

let currentCard = 0;

function displayCard(){
document.getElementById("question").innerText =
flashcards[currentCard].question;

document.getElementById("answer").innerText =
flashcards[currentCard].answer;

document.getElementById("answer").style.display = "none";
}

function showAnswer(){
document.getElementById("answer").style.display = "block";
}

function nextCard(){
currentCard = (currentCard + 1) % flashcards.length;
displayCard();
}

function prevCard(){
currentCard = (currentCard - 1 + flashcards.length) % flashcards.length;
displayCard();
}

displayCard();