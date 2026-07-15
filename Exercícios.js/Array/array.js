let res = document.getElementById('res')
let nom = ["Ernesto", "Agustinho", "António", "Domingos", "Gabriel"]

function ver() {
    res.innerHTML = `<ul>` + nom.map(nome => `<li>${nome}</li>`).join('') + `</ul>`
}