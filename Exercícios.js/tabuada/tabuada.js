
function tabuada(){
    let n = document.getElementById(`num`)
    let re = document.getElementById(`res`)

    if(n.value.length == 0){
        window.alert(`Por favor, digite um número!.`)
        return
    }
    let numero = Number(n.value)
    let resultado = ``

    for(let i = 1; i <= 10; i++){
        resultado += `${numero} x ${i} = ${numero * i}<br>`
    }
   
    re.innerHTML = resultado
    n.value = ""
}