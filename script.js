const envelope = document.getElementById("envelope");
const letterWrapper = document.getElementById("letter-wrapper");
const flip = document.getElementById("page-flip");
const typed = document.getElementById("typed-letter");
const signature = document.getElementById("signature");
const music = document.getElementById("music");
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];
let i = 0;

/* =====MESSAGE===== */
const letterText = `Dear Rolandie,

It's been 21 years since you came into this world, and I believe—and God knows—that you have a meaningful purpose to everyone you'll meet, and I'm grateful that I get to be one of those people.

I never really thought I'd end up calling you my friend and having you this close. Back in Grade 11, I always wondered what it feels like to have a gay friend. I just knew life would be more fun with someone like you, Roland.

That’s why whenever I used to see you with your friends, I would always smile. I was happy already just seeing that they have you in their lives. I didn't think I'd become one of your friends too.

I always admire how passionate you are with leadership, dancing, and your academics, and how you handle things on your own. I know life hasn't been easy for you, but I hope you know I'm one of your friends you can always talk to. Even if i'm not the friend who's always present and I don't always show my care in obvious ways, I hope you know it's there.

Whatever you're going through right now, you don't always have to carry it alone. It's okay to take a break, to feel tired, and to not have everything together all the time. You don't always need to be strong in front of everyone. There are people who care about you, and I hope you let yourself lean on them sometimes, even just a little.

Always remember that God didn't let you go through those things because you can't handle them, but because He knows your strength and He believes in your capability to overcome them. Continue living, because everything will be worth it in the end.

Thank you for letting me be part of your life.

Ever since then, life's been more fun because you're in it. 🤍`;

/* ===== TYPEWRITER ===== */
function typeWriter(){
    if(i < letterText.length){
        typed.textContent += letterText.charAt(i);
        i++;
        setTimeout(typeWriter, 35);
    } else {
        signature.style.opacity = 1;
    }
}

/* ===== CONFETTI ===== */
function createConfetti(){
    confetti = [];

    const colors = ["#fff", "#ffd6a5", "#ffcad4", "#bde0fe", "#caffbf"];

    for(let i = 0; i < 180; i++){
        confetti.push({
            x: Math.random() * canvas.width,
            y: -20,
            r: Math.random() * 6 + 2,
            d: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            tiltAngle: 0
        });
    }

    animateConfetti();
}

function animateConfetti(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    confetti.forEach(c => {
        c.y += c.d;
        c.x += Math.sin(c.tiltAngle += 0.05);

        ctx.fillStyle = c.color;
        ctx.fillRect(c.x, c.y, c.r, c.r * 0.6);
    });

    confetti = confetti.filter(c => c.y < canvas.height + 20);

    if(confetti.length > 0){
        requestAnimationFrame(animateConfetti);
    }
}

/* ===== ENVELOPE CLICK ===== */
envelope.addEventListener("click", () => {

    if(envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    createConfetti();

    setTimeout(() => {

        document.getElementById("envelope-container").style.display = "none";
        letterWrapper.style.display = "flex";

        music.play().catch(() => {});

        setTimeout(() => {
            flip.classList.add("flip");
        }, 150);

        setTimeout(() => {
            typeWriter();
        }, 1200);

    }, 700);
});