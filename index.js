const listaFrases = [
    "Amor que não cabe no peito ❤️", "Minha maior inspiração!", "Sempre juntas!",
    "O melhor abraço do mundo", "Obrigada por tudo, mamãe", "Nossos momentos felizes",
    "Você é luz na minha vida!", "Minha rainha 👑", "Sorrisos que valem ouro",
    "Sempre cuidando de mim...", "Minha melhor amiga!", "Te amo daqui até o infinito",
    "Cada clique, um carinho", "A melhor mãe que eu poderia ter", "Parceira de todas as horas",
    "Você me faz tão bem!", "Momentos inesquecíveis com você", "Minha base, meu porto seguro",
    "Exemplo de força e amor", "Obrigada por me apoiar sempre", "Sua alegria me contagia!",
    "Amor de mãe é único", "Para sempre ao seu lado", "Nossa conexão é especial",
    "Minha vida é mais colorida com você", "Você merece o mundo!", "Feliz Dia das Mães, te amo! ❤️"
];

// Gera os nomes das fotos automaticamente f1.jpeg até f27.jpeg
const listaImagens = [];
for (let i = 1; i <= 27; i++) {
    listaImagens.push(`fotos/f${i}.jpeg`);
}

const fraseElement = document.getElementById('frase');
const imagemElement = document.getElementById('imagem');
const numAtualElement = document.getElementById('num-atual');
const musica = document.getElementById('musicaFundo');
const btnMusica = document.getElementById('btnMusica');
const iconePlay = document.getElementById('icone-play');
const iconePause = document.getElementById('icone-pause');

let indiceAtual = 0;

function atualizarConteudo() {
    imagemElement.style.opacity = 0;
    setTimeout(() => {
        fraseElement.textContent = listaFrases[indiceAtual];
        imagemElement.src = listaImagens[indiceAtual];
        numAtualElement.textContent = indiceAtual + 1;
        imagemElement.style.opacity = 1;
    }, 200);
}

function proximaFoto() {
    if (musica.paused && musica.currentTime === 0) {
        toggleMusica();
    }
    indiceAtual = (indiceAtual + 1) % listaImagens.length;
    atualizarConteudo();
}

function toggleMusica() {
    if (musica.paused) {
        musica.play().catch(e => console.log("Áudio aguardando clique."));
        btnMusica.classList.add('tocando');
        iconePlay.classList.add('escondido');
        iconePause.classList.remove('escondido');
    } else {
        musica.pause();
        btnMusica.classList.remove('tocando');
        iconePlay.classList.remove('escondido');
        iconePause.classList.add('escondido');
    }
}

window.onload = atualizarConteudo;