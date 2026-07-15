let num1 = document.getElementById(`txtn1`)
let num2 = document.getElementById(`txtn2`)
let re = document.getElementById(`res`)

function verificar(){
    let n1 = Number(num1.value)
    let n2 = Number(num2.value)

    if(n1 > n2){
        re.innerHTML = `<h3>${n1} é o maior número!.</h3>`
    } else {
        re.innerHTML = `<h3>${n2} é o maior número!.</h3>`
    }
    num1.value = ``
    num2.value = ``


}