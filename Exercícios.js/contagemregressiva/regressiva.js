

function contar(){
    let res = document.getElementById('res')
        res.innerHTML = ''

    for(let i = 10; i >= 0; i--){
        res.innerHTML += i + '<br>'
    }

    res.innerHTML += 'FIM DO PROGRAMA.'
}
 