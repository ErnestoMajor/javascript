let numt = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let res = document.getElementById('res')

function verp(){

    let cont = 0

    for(let i = 0; i < numt.length; i++){

        if(numt[i] % 2 == 0){
            cont++
        }
    }

    res.innerHTML = `<h3>Existem ${cont} números pares</h3>`
}