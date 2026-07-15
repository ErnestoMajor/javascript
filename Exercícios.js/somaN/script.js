
let n1 = document.getElementById('num') 
let res = document.getElementById('res')

function somar(){

    if(n1.value.length == 0){
        window.alert('Digite um número!')
        return
    }

    let n = Number(n1.value)
    let soma = 0
    let texto = ''
    
    for(let i = 1; i <= n; i++){
        soma += i
        texto += i

        if(i < n){
            texto += ' + '
        }
    }

    res.innerHTML = `${texto} = ${soma}`
}