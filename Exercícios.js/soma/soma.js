let num1 = document.getElementById(`n1`)
let num2 = document.getElementById(`n2`)
let res = document.getElementById(`res`)

function somar() {
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)
    let re = n1 + n2

    if(n1 === "" || n2 === ""){
        window.alert(`Preenche todos os campos!`)
    } else {
        res.innerHTML = `<h4> A soma de ${n1} e ${n2} é igual a ${re}. </h4>`
    }
}