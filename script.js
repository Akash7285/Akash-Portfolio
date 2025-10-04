const roles = ["Java Developer",  "Backend Developer", "Full Stack Developer", "Web Developer"];
let roleIndex = 0;
let charIndex = 0;
const roleElement = document.getElementById("role");

function typeEffect() {
  if (charIndex < roles[roleIndex].length) {
    roleElement.innerHTML += roles[roleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 2000);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    roleElement.innerHTML = roles[roleIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 500);
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);
