let imagens = [
    "imgs/img1.png",
    "imgs/img2.png",
    "imgs/img3.png",
    "imgs/img4.png"
];

let textos = [
    "Quando a gente fez um casal de personagens, mesmo o final deles\nnão sendo bom, eu me diverti demais fazendo eles",
    "Também tem quando você combrou um chaveiro combinando comigo,\neu fiquei muito boiolinha",
    "A semana que eu fiquei sozinho e a gente ficou em ligação o dia todo e a semana toda,\nfoi uma semana muito perfeita",
    "Quando a gente começa a flertar e em vez de ficar um clima contrangedor,\nfica um clima leve :3"
];

let atual = 0;

function mostrar(){
    document.getElementById("foto").src = imagens[atual];
    document.getElementById("texto").innerText = textos[atual];
}

function proxima(){
    atual++;
    if(atual > 3){
        atual = 0;
    }
    mostrar();
}

function anterior(){
    atual--;
    if(atual < 0){
        atual = 3;
    }
    mostrar();
}

window.onload = mostrar;


/* Djabos */


// mostra primeira imagem
trocarFundo();

// troca a cada 5 segundos
setInterval(trocarFundo, 1000);