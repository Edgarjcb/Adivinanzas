const riddles = [
    {
     question:"Blanca por dentro, verde por fuera. Si quieres que te lo diga, espera",
     answer:"pera"
    },
    {
    question:"Oro parece, plata no es",
    answer:"platano"
    },
    {
    question:"Todos me pisan, pero nadie me toca",
    answer:"sombra"
    },
    {
    question:"Siempre va hacia arriba y nunca baja, aunque llueva o haga sol",
    answer:"humo"
    },
    {
    question: "Tiene agujas pero no pincha, y da la hora sin hablar",
    answer:"reloj"
    },
];

let currentRiddles;
let correctAnswer = 0;

function loadNewRiddle(){
    currentRiddles = riddles[Math.floor(Math.random() * riddles.length)]
    const riddlesElement = document.getElementById("riddles");
    if(riddlesElement) riddlesElement.textContent = currentRiddles.question;
    const input = document.getElementById("answer-input");
    if(input){
        input.value = "";
        input.focus();
    }
    const result = document.getElementById("result")
    if(result) result.textContent = "";
}

document.addEventListener("DOMContentLoaded", function(){
   loadNewRiddle();
   const input = document.getElementById("answer-input");
   if(input){
    input.addEventListener('keydown',function (e){
        if(e.key === "Enter"){
            e.preventDefault();
            checkAnswer();
        }
    });
   }
});

function checkAnswer() {
    const inputElement = document.getElementById("answer-input");
    if(!inputElement)return;
    const raw = inputElement.value ||"";
    const userAnswer = raw.trim().toLowerCase();
    const resultElement = document.getElementById("result");

    if(!currentRiddles){
        if(resultElement){
            resultElement.textContent = "No hay adivinanza cargada!";
            resultElement.style.color ="orange";
        }
        return;
    }
    if(!userAnswer){
        if(resultElement){
            resultElement.textContent = "Escribe una respesta";
            resultElement.style.color ="orange";
        }
        return;
    }
    if(userAnswer === currentRiddles.answer.toLowerCase()){
        if(resultElement){
            resultElement.textContent = "Correcto!!";
            resultElement.style.color ="green";
        }
        correctAnswer++;
        const scoreElement = document.getElementById("correctCount");
        if(scoreElement) scoreElement.textContent = String(correctAnswer);
        setTimeout(loadNewRiddle, 500);
    }else{
        if(resultElement){
            resultElement.textContent = "Intentalo de nuevo";
            resultElement.style.color ="red";
        }
        inputElement.focus();
    }
}
