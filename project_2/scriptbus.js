const introBox = document.getElementById('intro-box');

introBox.addEventListener('click', () => {
    playSound("sfx/click_alternate.wav");
    introBox.classList.add('hidden');
    setTimeout(() => introBox.remove(), 600);
}, {once: true});
    
const ambience = document.getElementById('ambience');
let audioStarted = false; 

function startAmbience() {
    if(audioStarted) return;
    audioStarted = true;
    ambience.volume = 0.25;
    ambience.play();
}

function playSound(src, volume = 0.3) {
    const s= new Audio(src);
    s.volume = volume;
    s.play().catch(() => {});
}
document.addEventListener('click', startAmbience, {once:true});
    
    const hoverFonts = ["testtype", "testtypetwo","testtypethree", "testtypegdc", "testtypelefthand"];
      
      document.getElementById('sidetitles').addEventListener('mouseover', (e) => {
        const letter = e.target.closest('.letter');
        if (!letter) return;

        const s = new Audio("sfx/click.wav");
        s.volume = 0.1;
        s.play().catch(() => {});

        let font;
        do {
            font = hoverFonts[Math.floor(Math.random()*hoverFonts.length)];
        } while (font === letter.dataset.font);
        letter.dataset.font = font;
        letter.style.fontFamily = `"${font}", sans-serif`; 
        }
      );
      
      function sidetitles() {
    const lines = [
        "so, your relatively bored at the bus. your earbuds are dead, and your phone is about to die.",
        "you need to stay awake for a few more stops, so you can go back home (without being stranded of course).",
        "now, what do we do? honestly i dont really know.",
        "maybe you can just start reminiscing about bus rides in general, how wonderful being a passenger princess is sometimes. ",
        "i understand that the view that you’re currently having is rather disappointing, with the entire thing looking fairly… ugly.",
        "but, just try to reminisce about the good views that you used to have when you were a kid,",
        "the sunsets that you would stare at whenever you’re going home from school. ",
        "even better, do you remember your imagination running wild when you were staring at buildings,",
        "imagining on how people are continuously jumping as you look through many buildings?",
        "no yeah, just try to do that for a second.",
        "you got this, please, do not doze off.",
        "continue imagining. "
    ];

    const box = document.getElementById('sidetitles');
    let current = 0;

    function showLine() {
        const p = document.createElement('p');
        p.className = 'zeroHeight';
        box.appendChild(p);

        const hop = () => {
            const remaining = box.scrollHeight - box.clientHeight - box.scrollTop;
            if (remaining > 1) {
                box.scrollTop += Math.min(remaining,12);
                setTimeout(hop, 60 + Math.random()*60)
            }
        };
        hop();

        setTimeout(() => p.classList.remove('zeroHeight'), 100);

        typeLetters(p, lines[current].split(''));
        current = (current + 1) % lines.length; 
    }

    function typeLetters(p, letters) {
        const span = document.createElement('span');
        span.className = 'letter';
        span.textContent = letters.shift();
        span.style.animationDelay= "-" + (p.children.length * 0.15) + "s";
        p.appendChild(span);

        if (letters.length > 0) {
            let delay = 20 + Math.random() * 80;
            if (Math.random() < 0.15) delay += 80;
            setTimeout(() => typeLetters(p, letters), delay);
        } else {
            setTimeout(showLine, 400);
        }
    }

    setTimeout(showLine, 150);
}

const img = document.getElementById("myImageBus");

img.addEventListener("click", () => {
    playSound("sfx/click_alternate.wav");
    img.style.visibility = "hidden";
    document.getElementById("bg-slideshow").classList.add("darker");
})
function moveRandomly() { 
    const maxX= window.innerWidth - img.offsetWidth;
    const maxY = window.innerHeight - img.offsetHeight;

    img.style.left = Math.floor(Math.random() * maxX) + "px";
    img.style.top = Math.floor(Math.random() * maxY) + "px";
}
window.addEventListener("load", moveRandomly);
document.getElementById('myImageBus').addEventListener('click', sidetitles, { once: true });
document.addEventListener ("DOMContentLoaded", function () {
    const slides = document.querySelectorAll("#bg-slideshow .slide");
    if (slides.length === 0) return;

    let current = 0;
    slides[0].classList.add("active");

    setInterval(function () {
        slides[current].classList.remove("active");
        current = (current + 1) % slides.length;
        slides[current].classList.add("active");
    }, 3000);
    });