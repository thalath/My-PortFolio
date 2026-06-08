const themeBtn =
document.getElementById("themeBtn");

const savedTheme =
localStorage.getItem("theme");

if(savedTheme === "light"){
    document.body.classList.add("light");
    themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        localStorage.setItem("theme","light");
        themeBtn.innerHTML="☀️";
    }
    else{
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML="🌙";
    }

});

const words = [
    "Flutter Developer",
    "Python Developer",
    "Full Stack Developer",
    "Spring Boot Developer"
];

let wordIndex = 0;
let charIndex = 0;

const typing =
document.getElementById("typing");

function typeEffect(){

    const current =
    words[wordIndex];

    typing.textContent =
    current.substring(0,charIndex);

    charIndex++;

    if(charIndex > current.length){

        setTimeout(()=>{
            charIndex = 0;
            wordIndex =
            (wordIndex + 1) %
            words.length;
        },1500);
    }

    setTimeout(typeEffect,100);
}

typeEffect();