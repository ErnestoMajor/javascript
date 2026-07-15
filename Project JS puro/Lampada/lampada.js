const turnOn = document.getElementById('turnOn');
const turnOff = document.getElementById('turnOff');
const lampada = document.getElementById('lamp');
const lampContainer = document.getElementById('lampContainer');

let quebrada = false;

function acender() {
    if (quebrada) return;
    lampada.src = './img/Ligada1.avif';
}

function desligar() {
    if (quebrada) return;
    lampada.src = './img/Desligad1.png';
}

function lampOff() {
    desligar();
}

function quebrarLampada() {
    quebrada = true;
    lampada.src = './img/Partida01.png';
}

turnOn.addEventListener('click', acender);
turnOff.addEventListener('click', desligar);
lampContainer.addEventListener('mouseover', acender);
lampContainer.addEventListener('mouseout', desligar);
lampContainer.addEventListener('dblclick', quebrarLampada);