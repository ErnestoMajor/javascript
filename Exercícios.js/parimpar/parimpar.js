let n = document.getElementById(`num`)
let res = document.getElementById(`re`)

function verificar() {
    let n1 = Number(n.value)

    if(n1 == 0 || n1 < 0){
        window.alert(`Adicione o valor para verificar.`)
        // Limpa tudo e para aqui
        res.innerHTML = ""
        n.value = ""
        return

    } 
    res.innerHTML = ``

    if(n1%2 === 0){
        res.innerHTML = `<h3> O ${n1} é PAR!!</h3>`
    } else {
        res.innerHTML = `<h3> O ${n1} é Ímpar!</h3>`
    }
    n.value = ``
    
}