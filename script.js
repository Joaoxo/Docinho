// Seleciona todas as imagens do carrossel
const imagens = document.querySelectorAll(".lista");
let estadobotao = true;

// Começamos com a primeira imagem (índice 0)
let index = 0;
let indexinicial = 0;

function imagementrada(mode= true){
    
    if (mode){
        imagens.forEach(s => s.classList.remove("ativo"));
        imagens[indexinicial].classList.remove("marinha");
        imagens[indexinicial].classList.add("ritinha");
        imagens[indexinicial].classList.add("ativo");
    }else{
        imagens.forEach(s => s.classList.remove("ativo"));
        imagens[indexinicial].classList.remove("ritinha");
        imagens[indexinicial].classList.add("marinha");
        index = 0;
        imagens[index].classList.add("ativo");
    }
}


// Função que troca a imagem atual para a próxima
function trocarImagem() {

    // Remove a classe "ativo" da imagem que está sendo mostrada atualmente
    imagens[index].classList.remove("ativo");

    // Passa para a próxima imagem
    index++;

    // Se chegamos ao final da lista, volta para a primeira imagem
    if(index >= imagens.length){
        index = 0;
    }

    // Adiciona a classe "ativo" na próxima imagem para exibi-la
    imagens[index].classList.add("ativo");
}
let carrossel = null;
function botaocarrossel() {
    if (estadobotao){
        // Troca a imagem automaticamente a cada 6000ms (6 segundos)
        carrossel = setInterval(trocarImagem, 6000);
        imagementrada(false);
        estadobotao = false;
    } else {
        carrossel = clearInterval(carrossel);
        imagementrada();
        estadobotao = true;

    }
    
}
