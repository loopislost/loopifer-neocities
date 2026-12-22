// Hello, this is a versatile quiz-maker template.
// Free to use, but please credit and link back to Loop (at https://loopifer.neocities.org)
// More in-depth tutorial may be found at https://loopifer.neocities.org/resources/quiz-tutorial

const quizData = [
    // You may add as many questions as you like.
    // There MUST be the same number of answerCodes as options
    // You can code multiple options with the same answer code
    // Answer Codes must match up with an option in userData
    {
        question: 'How do you prefer to be perceived?',
        options: ['I like pancakes','I like waffles',"I like cereal"],
        answerCodes: ['yes','no','maybe_so']
    },{
        question: 'How do you sleep best?',
        options: ["Orange juice","Milk","Diet Pepsi"],
        answerCodes: ['yes','no','maybe_so']
    },{
        question: 'How organized are you?',
        options: ["Morning","Afternoon","Night"],
        answerCodes: ['yes','no','no']
    },
]
let userData = { 
    // All possible results, add as many as you want. 
    // Must be initialized to a number (likely 0)
    yes:0,
    no:0,
    maybe_so:0,
}

const numQuestions = quizData.length; //DO NOT change

function startScreen() {
    // Starting screen: May be customized to user liking.
    document.getElementById("question").innerHTML = "Quiz Time! Oh yeah!"; // Insert any text here
    document.getElementById("options").innerHTML = "<button onclick=showQuestions(0)>Start Quiz</button>";
}

function showQuestions(questionNum) { // DO NOT change unless you know what you're doing.
    //Shows question
    document.getElementById("question").innerHTML = quizData[questionNum]["question"];

    //Compile HTML for the options
    len = quizData[questionNum]["options"].length;
    let optionHtml = '';
    // creates + displays all options for given question
    for (let option = 0; option < len; option++) {
        optionHtml += "<button onclick=answerSend(" + option + "," + questionNum + ")>" + quizData[questionNum]['options'][option] + "</button><br>";
    }
    document.getElementById("options").innerHTML = optionHtml;
}

//Triggered on button click
function answerSend(optionNum,questionNum) { // DO NOT change unless you know what you're doing.
    let resultCode = quizData[questionNum]['answerCodes'][optionNum];
    userData[resultCode] += 1;

    if (questionNum+1 < numQuestions) {
        showQuestions(questionNum + 1);
    } else {
        endQuiz();
    }
}
function endQuiz() {
    document.getElementById("question").innerHTML = "You reached the end!"; // Feel free to customize
    document.getElementById("options").innerHTML = "Congrats"; // Feel free to customize

    //DO NOT change unless you know what you're doing
    let max = 0;
    Object.entries(userData).forEach(([key, value]) => { // iterates through userData to find highest scoring option
        console.log(key,value);
        if (value > max) {
            max = value;
            result = String(key);
        }
    });
    
    document.getElementById("debug").innerHTML = "Your final result is " + result; // Can be customized
    document.getElementById("coding").innerHTML = "With a score of " + max; // Can be customized
}

startScreen() // Calls initial function on page startup