// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


// ==============================
// Navbar Active Link
// ==============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


// ==============================
// Sticky Header
// ==============================

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        header.style.background="rgba(8,8,10,.95)";

        header.style.boxShadow="0 5px 25px rgba(0,0,0,.4)";

    }

    else{

        header.style.background="rgba(8,8,10,.75)";

        header.style.boxShadow="none";

    }

});


// ==============================
// Reveal Animation
// ==============================

const reveal=document.querySelectorAll(

".info-card,.skill-box,.edu-card,.project-row,.certificate-card,.achievement-card,.contact-item"

);

function revealElements(){

    reveal.forEach(item=>{

        const windowHeight=window.innerHeight;

        const top=item.getBoundingClientRect().top;

        if(top<windowHeight-100){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll",revealElements);

revealElements();


// ==============================
// Scroll To Top Button
// ==============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topBtn.style.display="flex";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
// ======================================
// Typing Effect
// ======================================

const roles = [

    "Java Developer",

    "Java Full Stack Developer",

    "Web Developer",

    "Cloud Computing Learner"

];

let roleIndex = 0;

let charIndex = 0;

let currentText = "";

let isDeleting = false;

const typingElement = document.querySelector(".home-left h2 span");

function typeEffect() {

    currentText = roles[roleIndex];

    if (!isDeleting) {

        typingElement.textContent = currentText.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentText.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1800);

            return;

        }

    }

    else {

        typingElement.textContent = currentText.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            roleIndex++;

            if (roleIndex === roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 120);

}

typeEffect();




// ======================================
// Achievement Counter Animation
// ======================================

const counters = document.querySelectorAll(".achievement-card h1");

const speed = 80;

counters.forEach(counter => {

    const updateCounter = () => {

        const target = counter.innerText;

        const value = parseFloat(target);

        if (isNaN(value)) return;

        let current = 0;

        const increment = value / speed;

        const timer = setInterval(() => {

            current += increment;

            if (current >= value) {

                counter.innerText = target;

                clearInterval(timer);

            }

            else {

                if (target.includes("%")) {

                    counter.innerText = current.toFixed(1) + "%";

                }

                else if (target.includes(".")) {

                    counter.innerText = current.toFixed(2);

                }

                else {

                    counter.innerText = Math.floor(current);

                }

            }

        }, 20);

    };

    updateCounter();

});


// ======================================
// Image Hover Glow
// ======================================

image.addEventListener("mousemove", () => {

    image.style.boxShadow = "0 0 45px rgba(168,85,247,.6)";

});

image.addEventListener("mouseleave", () => {

    image.style.boxShadow = "0 20px 50px rgba(168,85,247,.35)";

});