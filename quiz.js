const questions = [
    { q: "Quem invade o castelo de Bowser no início da história?", options: ["Mario", "Peach", "Smithy Gang", "Geno"], answer: 2 },
    { q: "Qual é o nome da espada gigante que destrói a Star Road?", options: ["Excalibur", "Exor", "Blade Star", "Smithy Sword"], answer: 1 },
    { q: "Qual é o objetivo principal do grupo ao longo da história?", options: ["Derrotar Bowser", "Encontrar as Star Pieces", "Libertar Luigi", "Salvar Yoshi"], answer: 1 },
    { q: "Quem é o personagem vindo da Star Road que se junta ao grupo?", options: ["Mallow", "Toad", "Geno", "Booster"], answer: 2 },
    { q: "Qual personagem acredita inicialmente ser um girino?", options: ["Geno", "Bowser", "Mallow", "Frogfucius"], answer: 2 },
    { q: "Quem é o vilão final do jogo?", options: ["Bowser", "Exor", "Smithy", "Culex"], answer: 2 },
    { q: "Qual é o reino de origem de Mallow?", options: ["Mushroom Kingdom", "Nimbus Land", "Rose Town", "Monstro Town"], answer: 1 },
    { q: "Quem é o líder da gangue que rouba moedas de Mallow no início?", options: ["Booster", "Croco", "Mack", "Yaridovich"], answer: 1 },
    { q: "Quem sequestra Peach depois do evento inicial com Bowser?", options: ["Smithy Gang", "Booster", "Croco", "Geno"], answer: 1 },
    { q: "O que acontece com Geno ao final da história?", options: ["Ele vira rei", "Ele fica no Mushroom Kingdom", "Ele retorna à Star Road", "Ele derrota Bowser"], answer: 2 },
    { q: "Quem está possuindo o boneco chamado Geno?", options: ["Um espírito do MK", "Um guardião", "Um mensageiro da Star Road", "Um guerreiro antigo"], answer: 2 },
    { q: "Qual o nome do sábio sapo que orienta Mario no início?", options: ["Frogbert", "Frogfucius", "Tadpoleius", "Ribbitus"], answer: 1 },
    { q: "O que acontece com a Star Road após o ataque?", options: ["Desaparece", "Vira um castelo", "Destruída em Star Pieces", "Dominada por Bowser"], answer: 2 },
    { q: "Quem assume a forma de um 'falso rei' em Nimbus Land?", options: ["Croco", "Booster", "Yaridovich", "Mack"], answer: 2 },
    { q: "Qual é o papel de Bowser na maior parte da história?", options: ["Vilão", "Comerciante", "Aliado relutante", "Neutro"], answer: 2 },
    { q: "O que torna Booster um personagem peculiar?", options: ["Inteligente", "Não entende emoções", "Quer dominar o mundo", "Aliado do Geno"], answer: 1 },
    { q: "Quem guarda uma das Star Pieces em Moleville?", options: ["Croco", "Mack", "Punchinello", "Belome"], answer: 2 },
    { q: "Qual criatura vive em Kero Sewers e copia personagens?", options: ["Yaridovich", "Belome", "Smithy", "Booster"], answer: 1 },
    { q: "Qual é o verdadeiro objetivo de Smithy?", options: ["Dominar o MK", "Criar exército de armas", "Vingança", "Governar com Bowser"], answer: 1 },
    { q: "O que acontece com Bowser’s Keep após a Smithy Gang?", options: ["Destruído", "Vira fábrica", "Base inimiga", "Abandonado"], answer: 2 }
];

let shuffledQuestions = [];
let currentQuestion = 0;
let score = 0;

// FUNÇÃO MÁGICA: Embaralha o array de perguntas
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startQuiz() {
    // Cria uma cópia das perguntas e embaralha
    shuffledQuestions = shuffleArray([...questions]);
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

function loadQuestion() {
    const q = shuffledQuestions[currentQuestion];
    document.getElementById("question-text").innerText = `${currentQuestion + 1}. ${q.q}`;
    const optionsDiv = document.getElementById("options-container");
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.classList.add("btn");
        btn.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selected) {
    // Compara o índice selecionado com o índice da resposta correta no objeto original
    if (selected === shuffledQuestions[currentQuestion].answer) {
        score += 0.5;
    }
    currentQuestion++;
    
    if (currentQuestion < shuffledQuestions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("question-container").style.display = "none";
    const resultDiv = document.getElementById("result-container");
    resultDiv.style.display = "block";

    const finalScore = document.getElementById("final-score");
    const feedback = document.getElementById("feedback-text");

    finalScore.innerText = `Sua nota: ${score.toFixed(1)}`;

    if (score >= 7.0) {
        feedback.innerHTML = "🎉 <span style='color: #2ecc71'>APROVADO!</span> <br> Você recuperou as 7 estrelas!";
    } else {
        feedback.innerHTML = "💀 <span style='color: #e74c3c'>REPROVADO!</span> <br> Smithy dominou o mundo. Tente outra vez!";
    }
}

// Inicia o jogo pela primeira vez
startQuiz();