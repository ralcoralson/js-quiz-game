var quizQuestions = [
  { question: "What is the capital of India?", answer: "delhi" },
  { question: "Which language is used to make web pages interactive?", answer: "javascript" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Which tag is used for the largest heading in HTML?", answer: "h1" },
  { question: "What is the full form of CSS?", answer: "cascading style sheets" }
];

function runQuiz() {
  var score = 0;

  for (var i = 0; i < quizQuestions.length; i++) {
    var userAnswer = prompt(quizQuestions[i].question);
    userAnswer = userAnswer.toLowerCase().trim();

    if (userAnswer === quizQuestions[i].answer) {
      score++;
      alert("Correct answer!");
    } else {
      alert("Wrong answer. Correct answer is " + quizQuestions[i].answer);
    }
  }

  alert("Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();