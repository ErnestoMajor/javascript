let list = document.querySelectorAll('.item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');

let count = list.length; // total number of items 
let active = 0;

next.onclick = () => {
    let activeold = document.querySelector('.active');
    activeold.classList.remove('active'); 

    active = (active + 1) % count; // increment active index and wrap around
    list[active].classList.add('active');
}

prev.onclick = () => {
    let activeold = document.querySelector('.active');
    activeold.classList.remove('active'); 

    active = (active - 1 + count) % count; // decrement active index and wrap around
    list[active].classList.add('active');
}