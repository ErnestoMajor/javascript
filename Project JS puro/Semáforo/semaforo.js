
const img = document.getElementById('img')
const vermelho = document.getElementById('vermelho')
const amarelo = document.getElementById('amarelo')
const verde = document.getElementById('verde')
const automatico = document.getElementById('automatico')
const botoes = document.getElementById('botoes')

let intervalo = null

function pararAutomatico() {
    if (intervalo) {
        clearInterval(intervalo)
        intervalo = null
    }
}

function mostrarVermelho() {
    img.src = './img/vermelho1.png'
}

function mostrarAmarelo() {
    img.src = './img/amarelo1.png'
}

function mostrarVerde() {
    img.src = './img/verde1.png'
}

function ligarAutomatico() {
    pararAutomatico()

    const cores = [mostrarVermelho, mostrarAmarelo, mostrarVerde]
    let indice = 0

    intervalo = setInterval(() => {
        cores[indice]()
        indice = (indice + 1) % cores.length
    }, 1000)
}

botoes.addEventListener('click', (event) => {
    if (event.target === vermelho) {
        pararAutomatico()
        mostrarVermelho()
    } else if (event.target === amarelo) {
        pararAutomatico()
        mostrarAmarelo()
    } else if (event.target === verde) {
        pararAutomatico()
        mostrarVerde()
    } else if (event.target === automatico) {
        ligarAutomatico()
    }
})