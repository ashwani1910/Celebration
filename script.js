let text = "Tannu 🎈";
let i = 0;

function type() {
    if (i < text.length) {
        document.getElementById("name").innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 100);
    }
}

if(document.getElementById("name")) type();
function startConfetti() {

    let emojis = ["🎉","🎈","🎊","✨","🥳"];

    for (let i = 0; i < 30; i++) {
        let e = document.createElement("div");
        e.className = "emoji";
        e.innerText = emojis[Math.floor(Math.random()*emojis.length)];

        e.style.left = Math.random()*100 + "vw";
        e.style.animationDuration = (Math.random()*3 + 3) + "s";

        document.body.appendChild(e);

        setTimeout(() => e.remove(), 5000);
    }
}