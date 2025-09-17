const questions = [
    {
        question: "Quelle est l'année de création d'Ubisoft ?",
        answer: "1986"
    },
    {
        question: "Qui sont les deux fondateurs d'Ubisoft ?",
        answer: "Michel Guillemot et Yves Guillemot"},
    {
        question: "Le jeu Far Cry 5 est-il une propriété d'Ubisoft ? Vrai ou Faux ?",
        answer: "Vrai"
    },
    {
        question: "Quel est le plus grand des actionnaires d'Ubisoft ?",
        answer: "Famille Guillemot "
    }
]
var questionsHtml = [];

for (let index = 0; index < questions.length; index++) {
    const element = questions[index];

    var _template = `
        <p class="question_title"><strong>${element.question}</strong></p>
        <div class="qcm-bloc-container">
            <label for="">Réponse:</label>
            <input type="text" id="question_${index}" class="input-qcm" />
        </div>
        <div class="ligne_new"></div>
    `;
   
    questionsHtml.push(_template);
}

document.getElementById("questions").innerHTML = questionsHtml.join("");

document.getElementById("valider").addEventListener("click", ()=>{
    var reponses = [];

    for (let index = 0; index < questions.length; index++) {
        const element = questions[index];
        var reponse = document.getElementById("question_" + index).value;

        if(element.answer == reponse){
            reponses.push({question: element, reponse: true, id: index});
        } else {
            reponses.push({question: element, reponse: false, id: index});
        }

        
    }

    const result = document.getElementById("result");

    const _BonneReponse = reponses.filter(reponse => reponse.reponse == true);
    const _MauvaiseReponse = reponses.filter(reponse => reponse.reponse == false);

    for (let index = 0; index < _MauvaiseReponse.length; index++) {
        const element = _MauvaiseReponse[index];
        document.getElementById("question_" + element.id).style.border = "1px solid #f00";
    }

    for (let index = 0; index < _BonneReponse.length; index++) {
        const element = _BonneReponse[index];
        document.getElementById("question_" + element.id).style.border = "1px solid #0f0";
    }

    result.innerText = `Bonne réponse: ${_BonneReponse.length} / Mauvaise réponse: ${_MauvaiseReponse.length}`;
    result.style.display = "block";
})