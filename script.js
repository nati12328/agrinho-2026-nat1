let nivel = 20;
let litros = 0;

function explorarProjeto(){
    alert("🌱 Bem-vindo ao EcoAgro!");
}

function ligarIrrigacao(){

    document.getElementById("status")
    .innerHTML = "💧 Ligada";
}

function trocarClima(){

    const climas = [
        "☀️ Ensolarado",
        "🌧️ Chuvoso",
        "⛅ Nublado",
        "🌩️ Tempestade"
    ];

    let sorteio =
    Math.floor(Math.random() * climas.length);

    document.getElementById("clima")
    .innerHTML = climas[sorteio];
}

function economizarAgua(){

    litros += 50;

    document.getElementById("agua")
    .innerHTML =
    litros + " Litros Economizados";
}

function melhorarNivel(){

    if(nivel < 100){

        nivel += 20;

        document.getElementById("progresso")
        .style.width = nivel + "%";
    }
}

function respostaCerta(){

    document.getElementById("resultado")
    .innerHTML =
    "✅ Correto! Você ajudou o meio ambiente.";
}

function respostaErrada(){

    document.getElementById("resultado")
    .innerHTML =
    "❌ Errado! Precisamos preservar a natureza.";
}