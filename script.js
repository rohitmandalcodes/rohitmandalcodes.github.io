function hireMe(){

alert(
"Thanks for visiting!\n\nContact me for:\n\n• AI Chatbots\n• Websites\n• API Integration"
);

}

// Smooth scrolling

document.querySelectorAll('nav a').forEach(link=>{

link.addEventListener('click',function(e){

e.preventDefault();

document.querySelector(this.getAttribute('href')).scrollIntoView({

behavior:'smooth'

});

});

});

// Fade animation

const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top=card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

card.style.opacity="1";
card.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(50px)";
card.style.transition="0.8s";

});

const words = [
  "AI Developer",
  "Website Builder",
  "Chatbot Developer",
  "API Integrator"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;
const text = document.getElementById("changing-text");

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    text.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;

    if (letterIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500); // Pause after typing
      return;
    }
  } else {
    text.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;

    if (letterIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();