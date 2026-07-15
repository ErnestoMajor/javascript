
let num1 = document.getElementById(`txtnum1`)
let num2 = document.getElementById(`txtnum2`)
let num3 = document.getElementById(`txtnum3`)

let res = document.getElementById(`res`)

function gerar() {

    // converter string em number
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)
    let n3 = Number(num3.value)


   if(num1.value === '' || num2.value === '' || num3.value === '') {
        window.alert(`Preenche todos os campos!`)
        return
   }

    let media = ((n1+n2+n3)/3) //Calcular a média

    res.innerHTML = `<br><h3>${media.toFixed(0)}</h3><br>` //mostrar a média na tela  

   if(media >= 10) {
        res.innerHTML += `<h3>Aprovado!.</h3>`
    } else {
        res.innerHTML += `<h3>Reprovado.</h3>`
    }
}
