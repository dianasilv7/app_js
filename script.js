const textoResposta = document.getElementById('resposta');
const botao = document.getElementById('botao-perguntar');
console.log('JavaScript está ligado!');
console.log('Encontrei a caixa de resposta:', textoResposta);
console.log('Encontrei o botão:', botao);

const botaoLimpar = document.getElementById('botao-limpar');
const contadorPerguntas = document.getElementById('contador-perguntas');
let numeroPerguntas = 0;
console.log('Encontrei o botão de limpar:', botaoLimpar);
console.log('Encontrei o contador de perguntas:', contadorPerguntas);

botao.addEventListener('click', function() {
    textoResposta.textContent = 'Clicaste no botão!';
    console.log('Botão foi clicado!');
});
botaoLimpar.addEventListener('click', function() {
    textoResposta.textContent = 'A tua resposta vai aparecer aqui...';
    console.log('Resposta Limpa!');
});

const respostas = [
    'Sim, definitivamente!',
    'Nem pensar!',
    'Talvez... pergunta mais tarde',
    'Absolutamente!',
    'Não contes com isso',
    'Está com bom aspecto!',
    'Muito duvidoso',
    'Pergunta-me amanhã',
    'Os sinais apontam para sim',
    'Melhor não te dizer agora',
    'Vai dar uma volta e depois perguntas',
    'Não sei, vou dormir',
    'Tu é que sabes',
];

console.log(respostas.length);
console.log(respostas[0]);
console.log(respostas[respostas.length - 12]);

botao.addEventListener('click', function() {
    const indiceAleatorio = Math.floor(Math.random() * respostas.length);
    const respostaAleatoria = respostas[indiceAleatorio];
      textoResposta.textContent = respostaAleatoria;
console.log('Índice aleatório:', indiceAleatorio);
console.log('Resposta:', respostaAleatoria);
});

botao.addEventListener('click', function() {
    numeroPerguntas++;
    contadorPerguntas.textContent = `Perguntas feitas: ${numeroPerguntas}`;
    console.log('Número de perguntas feitas:', numeroPerguntas);
});

botaoLimpar.addEventListener('click', function() {
    numeroPerguntas = 0;
    contadorPerguntas.textContent = `Perguntas feitas: ${numeroPerguntas}`;
    console.log('Contador de perguntas reiniciado.');
});

// Inject CSS into the document (CSS cannot appear directly inside a .js file)
const style = document.createElement('style');
style.textContent = `
@keyframes abanar {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-5deg); }
    75% { transform: rotate(5deg); }
}

.a-abanar {
    animation: abanar 0.5s;
}
`;
document.head.appendChild(style);

style.textContent += `
@keyframes verde-feliz {
    0%, 100% { background-color: #ffffff; }
    50% { background-color: #00ff00; }
}

.a-verde-feliz {
    animation: verde-feliz 1s;
}

@keyframes vermelho-triste {
    0%, 100% { background-color: #ffffff; }
    50% { background-color: #ff0000; }
}

.a-vermelho-triste {
    animation: vermelho-triste 1s;
}
`;

botao.addEventListener('click', function() {
    botao.classList.add('a-abanar');
    textoResposta.classList.add('a-verde-feliz');

    setTimeout(function() {
        botao.classList.remove('a-abanar');
    }, 500);

    setTimeout(function() {
        textoResposta.classList.remove('a-verde-feliz');
    }, 1000);

    const indiceAleatorio = Math.floor(Math.random() * respostas.length);
    const respostaAleatoria = respostas[indiceAleatorio];
    textoResposta.textContent = respostaAleatoria;

    if (respostaAleatoria.includes('Não') || respostaAleatoria.includes('duvidoso')) {
        textoResposta.classList.add('a-vermelho-triste');

        setTimeout(function() {
            textoResposta.classList.remove('a-vermelho-triste');
        }, 1000);
    }

    if (numeroPerguntas >= 10) {
        alert("Já perguntaste muito! Toma as tuas próprias decisões! 😄")
    }
});

// const numero = Math.floor(Math.random() * 10);

// if (numero > 5) {
//     console.log('Número grande!');
// } else {
//     console.log('Número pequeno!');
// }

// if (numeroPerguntas === 0) {
//     console.log('Ainda não fizeste nenhuma pergunta.');
// } else if (numeroPerguntas < 5) { 
//     color= 'blue';
//     console.log('Fizeste algumas perguntas.');
// } else { color= 'orange';  
//     console.log('Fizeste muitas perguntas!');
// }   

// element.style.color = 'green' // Muda a cor do texto para verde;

