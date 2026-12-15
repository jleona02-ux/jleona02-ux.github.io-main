       function sidetitles() {
    const lines = [
        "one baseball",
        "two baseball",
        "three baseball",
        "four baseball",
        "five baseball",
        "six baseball",
        "seven baseball",
        "eight baseball",
        "nine baseball",
        "ten baseball",
    ];

    const box = document.getElementById('sidetitles');
    let current = 0;

    function showLine() {
        const p = document.createElement('p');
        p.className = 'zeroHeight';
        box.appendChild(p);

        setTimeout(() => p.classList.remove('zeroHeight'), 40);

        typeLetters(p, lines[current].split(''));
        current = (current + 1) % lines.length; 
    }

    function typeLetters(p, letters) {
        p.textContent += letters.shift();

        if (letters.length > 0) {
            setTimeout(() => typeLetters(p, letters), 10 + Math.random() * 80);
        } else {
            setTimeout(showLine, 2000);
        }
    }

    setTimeout(showLine, 3000);
}

sidetitles();