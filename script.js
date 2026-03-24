// Setup interactive flowers
const flowerEmojis = ['🌸', '🌼', '🌺', '🌻', '🌷', '🌸', '🌼', '🌺', '🌻', '🌷'];
const flowersBox = document.getElementById('flowersBox');

flowerEmojis.forEach((emoji, index) => {
    const span = document.createElement('span');
    span.classList.add('flower-item');
    span.innerText = emoji;
    
    span.onclick = (e) => {
        e.stopPropagation(); // Prevent cookie crack
        span.classList.remove('pop');
        void span.offsetWidth; // Trigger reflow to restart animation
        span.classList.add('pop');
        
        // Add a cute little random persistent rotation
        const randomRot = Math.floor(Math.random() * 40 - 20);
        setTimeout(() => {
            span.style.transform = `scale(1) rotate(${randomRot}deg)`;
        }, 500);
    };

    flowersBox.appendChild(span);
});

const fortunes = [
    "Good things are coming to you today.",
    "Expect a sudden and wonderful plot twist in your life.",
    "You are exactly where you need to be to succeed.",
    "A beautiful, smart, and loving person will be coming into your life.",
    "Your intuition is your superpower. Trust it completely.",
    "The universe is conspiring to help you succeed right now.",
    "Good energy flows to you easily and effortlessly.",
    "Your energy is magnetic and attracts the best opportunities.",
    "Today is going to be a ridiculously good day for you.",
    "You are a magnet for miracles and unexpected blessings."
];

let isCracked = false;

function crackCookie() {
    if (isCracked) return;
    isCracked = true;
    
    const wrapper = document.getElementById('wrapper');
    const slip = document.getElementById('fortuneSlip');
    const btn = document.getElementById('resetBtn');

    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    slip.innerText = randomFortune;

    wrapper.classList.add('cracking');
    
    setTimeout(() => {
        slip.classList.add('revealed');
        
        setTimeout(() => {
            btn.classList.add('visible');
        }, 300);
    }, 500); 
}

function resetCookie() {
    if (!isCracked) return;
    
    const wrapper = document.getElementById('wrapper');
    const slip = document.getElementById('fortuneSlip');
    const btn = document.getElementById('resetBtn');

    slip.classList.remove('revealed');
    btn.classList.remove('visible');
    
    setTimeout(() => {
        wrapper.classList.remove('cracking');
        isCracked = false;
        
        // Also reset flowers
        document.querySelectorAll('.flower-item').forEach(f => {
            f.style.transform = '';
            f.classList.remove('pop');
        });
    }, 600);
}
