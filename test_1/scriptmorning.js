       function sidetitles() {
    const lines = [
        "one little sheep",
        "two little sheep",
        "three little sheep",
        "four little sheep",
        "five little sheep",
       "six little sheep",
        "seven little sheep",
        "eight little sheep",
        "nine little sheep",
        "ten little sheep"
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