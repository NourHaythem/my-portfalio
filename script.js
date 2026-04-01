let index = 0;
const slides = document.getElementById("slides");
const total = slides.children.length;

function move(dir){
  index = (index + dir + total) % total;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(() => move(1), 4000);