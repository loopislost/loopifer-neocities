
// Quiz Data: Questions, options, what the options are coded as
const quizData = [
    {
        question: 'How do you prefer to be perceived?',
        options: ['I want to be invisible','I want to seem friendly/approachable',"I want others to actively avoid me","I want to seem mysterious","I want others to envy me","I don't usually think about how others see me"],
        answerCodes: ['prey','pet','predator','exotic','exotic','farm']
    },{
        question: 'How do you sleep best?',
        options: ["I need it to be completely dark and quiet","With comforting sounds in the background","In a classroom","I can sleep anywhere"],
        answerCodes: ['prey','farm','predator','pet']
    },{
        question: 'How organized are you?',
        options: ["I live in filth and don't care","I clean compulsively","I think about cleaning more but I'm too busy","I don't mind a bit of a mess","I rarely spend time at home anyway"],
        answerCodes: ['pet','prey','predator','farm','exotic']
    }, {
        question: 'What is your go to unhealthy method for dealing with stress?',
        options: ['I isolate myself','I surround myself with people/distractions','Abusing substances','Getting angry at others'],
        answerCodes: ['prey','pet','exotic','predator']
    },{
        question: 'How in touch do you feel with reality?',
        options: ["I tend to drift off in daydreams","I stay grounded in the present","I am very alert/perceptive but struggle to actually interact with the outside world"],
        answerCodes: ['exotic','predator','pet']
    },{
        question: 'Which seven deadly sin describes you best?',
        options: ['Pride','Greed','Gluttony','Wrath','Lust','Sloth'],
        answerCodes: ['exotic','prey','pet','predator','exotic','pet']
    },{
        question: 'Within your social circles, how do you view yourself?',
        options: ["I'm the mom/dad friend","I'm the funny one","I'm the group punching bag","I don't have a friend group","I'm the leader"],
        answerCodes: ['farm','exotic','prey','exotic','predator']
    },{
        question: 'What is your ideal drink?',
        options: ['Gasoline', 'Piss', 'Blood', 'Pepto Bismol', 'NyQuil/Dayquil'],
        answerCodes: ['exotic', 'prey', 'predator', 'farm', 'pet']
    },{
        question: 'What is your ideal relationship?',
        options: ['Monogomous', 'Polyamorous', 'One night stand', 'Harem', 'AI Girlfriend'],
        answerCodes: ['pet', 'farm', 'prey', 'predator', 'exotic']
    }
]
const animalTypeData = [
    {
        question: 'What environment is most interesting to you?',
        options: ['The Ocean','Outer Space','Urban Areas','Forests'],
        //answerCodes: ['prey 4;pet 2;predator 4;exotic 2;farm 4','prey 3;pet 4;predator 1;exotic 0;farm 2','prey 0;pet 1;predator 3;exotic 4;farm ','prey']
    },
]
const animalTypes = {
    options: ['The Ocean','Outer Space','Urban Areas','Forests'],
    prey: ['shrimp','mouse','rabbit','deer'],
    pet: ['turtle','cockatiel','dog','cat'],
    predator: ['shark','hawk','wolf','pine marten'],
    exotic: ['axolotl','secretary bird','chameleon','gecko'],
    farm: ['crab','cow','seagull','goat']
}
const numQuestions = quizData.length;
const numQuestionsp2 = animalTypeData.length;

//Tracks user's responses
let userData = {
    //Insert possible results here, initialized to zero
    prey:0,
    pet:0,
    predator:0,
    exotic:0,
    farm:0,
}
const animalTypesb = {
    prey: ['rabbit','deer','mouse','squirrel','shrimp'],
    pet: ['cat','dog','turtle','bearded dragon','cockatiel'],
    predator: ['pine marten','hawk','praying mantis','wolf','shark'],
    exotic: ['flamingo','octopus','axolotl','secretary bird','chameleon'],
    farm: ['goat','cow','llama','chicken','crab']
}


function startScreen() {
    document.getElementById("question").innerHTML = "Quiz Time! Oh yeah!";
    document.getElementById("options").innerHTML = "<button onclick=showQuestions(0)>Start Quiz</button>";
}

function showQuestions(questionNum) {
    //Show question
    document.getElementById("question").innerHTML = quizData[questionNum]["question"];

    //Compile HTML for the options
    len = quizData[questionNum]["options"].length;
    let optionHtml = '';
    for (let option = 0; option < len; option++) {
        //document.getElementById("debug").innerHTML = "debug>> " + option;
        optionHtml += "<button onclick=answerSend(" + option + "," + questionNum + ")>" + quizData[questionNum]['options'][option] + "</button><br>";
    }
    //Insert HTML to options on page
    document.getElementById("options").innerHTML = optionHtml;
}

//Triggered on button click, sends result
function answerSend(optionNum,questionNum) {
    let resultCode = quizData[questionNum]['answerCodes'][optionNum];
    userData[resultCode] += 1;
    //document.getElementById("coding").innerHTML = userData[resultCode];

    if (questionNum+1 < numQuestions) {
        showQuestions(questionNum + 1);
    } else {
        phaseTwo();
        //document.getElementById("debug").innerHTML = "phaseTwo"
    }
}
function getType() {
    let max = 0;
    let result = 'you should not see this';
    Object.entries(userData).forEach(([key, value]) => {
        //document.getElementById("debug").innerHTML = "are here";
        console.log(key,value);
        if (value > max) {
            max = value;
            result = key;
        }
    });
    document.getElementById("debug").innerHTML = result;

    return result;
}
function answerSendb(optionNum,questionNum) {
    let type = getType();
    let animal_final = animalTypes[type][optionNum];
    endQuiz2(animal_final);
}
function phaseTwo() {//Show question
    let questionNum = 0;
    document.getElementById("question").innerHTML = animalTypeData[questionNum]["question"];

    //Compile HTML for the options
    len = animalTypeData[questionNum]["options"].length;
    let optionHtml = '';
    for (let option = 0; option < len; option++) {
        //document.getElementById("debug").innerHTML = "debug>> " + option;
        optionHtml += "<button onclick=answerSendb(" + option + "," + questionNum + ")>" + animalTypeData[questionNum]['options'][option] + "</button><br>";
    }
    //Insert HTML to options on page
    document.getElementById("options").innerHTML = optionHtml;
}
function endQuiz() {
    document.getElementById("question").innerHTML = "You reached the end!";
    document.getElementById("options").innerHTML = "Congrats";

    let max = 0;
    let result = 'you should not see this';
    Object.entries(userData).forEach(([key, value]) => {
        //document.getElementById("debug").innerHTML = "are here";
        console.log(key,value);
        if (value > max) {
            max = value;
            result = String(key);
        }
    });
   document.getElementById("debug").innerHTML = "Your final result is " + result + " animal"; 
   document.getElementById("coding").innerHTML = "With a score of " + max;
}
function endQuiz2(result) {
    document.getElementById("question").innerHTML = "You reached the end!";
    document.getElementById("options").innerHTML = "Congratulations!";
    document.getElementById("result").innerHTML = "You got " + result + '!<br>Thank you for taking the quiz.';
    document.getElementById("coding").innerHTML = '';
    document.getElementById("debug").innerHTML = '';
}

startScreen()