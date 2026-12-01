// JavaScript for the carousel functionality
const slides = [
    {
        image: "images/lowfidelity1.png",
        title: "Homepage Mobile"
    },
    {
        image: "images/lowfidelity2.png",
        title: "Homepage Desktop"
    },
    {
        image: "images/lowfidelity3.png",
        title: "Desktop Search and Homepage"
    },
    {
        image: "images/lowfidelity4.png",
        title: "Desktop Search"
    }
];

let currentIndex = 0;

const image = document.getElementById("carousel-image");
const title = document.getElementById("carousel-title");
const text = document.getElementById("carousel-text");

function showSlide(index) {
    image.src = slides[index].image;
    title.textContent = slides[index].title;
    text.textContent = slides[index].text;
}

document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
});

document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
});

showSlide(currentIndex);