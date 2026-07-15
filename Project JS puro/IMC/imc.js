const nome = document.getElementById('txtnome')
const alt = document.getElementById('altura')
const peso = document.getElementById('peso')
const res = document.getElementById('resultado')

function calcular() {

    if (nome.value.trim() === '' || alt.value.trim() === '' || peso.value.trim() === '') {
        alert('Por favor, preencha todos os campos.')
        return
    }

    const altura = Number(alt.value)
    const pesoValue = Number(peso.value)

    if (altura <= 0 || pesoValue <= 0) {
        alert('Por favor, insira valores válidos para altura e peso.')
        return
    }

    const imc = pesoValue / (altura * altura)
    let mensagem = ''

    if (imc < 18.5) {
        mensagem = 'estás abaixo do peso'
    } else if (imc >= 18.5 && imc < 25) {
        mensagem = 'estás com o peso normal'
    } else {
        mensagem = 'estás acima do peso'
    }

    res.textContent = `${nome.value}, o seu IMC é ${imc.toFixed(1)} e ${mensagem}.`
}