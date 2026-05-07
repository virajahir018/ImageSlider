let slides = document.querySelectorAll(".slider img");
let prev = document.querySelector(".prev");
let next = document.querySelector(".next");


let current = 0;
showSlide(current);

function showSlide(index) {
    slides.forEach((slide) => {
        slide.style.display = "none";
    });

    slides[index].style.display = "block"
}

next.addEventListener("click", () =>{
    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);
})

prev.addEventListener("click", () =>{
    current--;

    if (current < 0) {
        current = slides.length - 1;
    }

    showSlide(current);
})

setInterval(() => {
    current++;

    if (current >= slides.length) {
        current = 0;
    }

    showSlide(current);
}, 4000);