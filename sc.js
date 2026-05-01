const imagens = [
    "imgs/ser1.png",
    "imgs/ser2.png",
    "imgs/ser3.png",
    "imgs/ser4.png"
];

let atual = 0;

function trocarFundo() {
    document.body.style.backgroundImage = `url('${imagens[atual]}')`;

    atual++;

    if (atual >= imagens.length) {
        atual = 0;
    }
}

// primeira imagem
trocarFundo();

// troca a cada 5 segundos
setInterval(trocarFundo, 2000);