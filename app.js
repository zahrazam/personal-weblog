let items = document.querySelectorAll('.item')

let currentIndex = 0;
items[currentIndex].classList.add('active')

setInterval(()=>{
    items[currentIndex].classList.remove('active');
    
    currentIndex = (currentIndex + 1) % items.length;

    items[currentIndex].classList.add('active')
}, 3000)