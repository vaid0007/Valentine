const yes = document.getElementById("yes");
const no = document.getElementById("no");
const gif = document.getElementById("gif");
const text = document.getElementById("text");
const video = document.getElementById("bgVideo");

let noClicks = 0;

// WhatsApp
const phone = "918920144124";
const message = encodeURIComponent("Hey! I said YES 😘❤️");

// Button size control
let yesWidth = 40;
let yesHeight = 60;
let noWidth = 40;
let noHeight = 60;

// Initial styles
yes.style.width = yesWidth + "%";
no.style.width = noWidth + "%";
yes.style.height = yesHeight + "px";
no.style.height = noHeight + "px";

yes.style.transition = "all 0.25s ease";
no.style.transition = "all 0.25s ease";

// 💓 YES button pulse
setInterval(() => {
  yes.style.transform = "scale(1.05)";
  setTimeout(() => {
    yes.style.transform = "scale(1)";
  }, 300);
}, 1800);

// 🏃 NO button run away
function moveNoButton() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 120 - 60;
  no.style.transform = `translate(${x}px, ${y}px)`;
}

// 🎉 Confetti hearts
function createHearts() {
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = Math.random() * 20 + 20 + "px";
    heart.style.animation = "floatUp 3s linear forwards";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }
}

// Inject animation CSS (JS-only)
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
  to {
    transform: translateY(-120vh);
    opacity: 0;
  }
}`;
document.head.appendChild(style);

// ❌ NO button logic
no.addEventListener("click", () => {
  noClicks++;

  // YES grows
  yesWidth += 10;
  yesHeight += 10;

  // NO shrinks
  noWidth -= 8;
  noHeight -= 8;

  yes.style.width = Math.min(yesWidth, 95) + "%";
  yes.style.height = yesHeight + "px";

  no.style.width = Math.max(noWidth, 12) + "%";
  no.style.height = Math.max(noHeight, 30) + "px";

  // NO runs away for first 3 clicks
  if (noClicks <= 3) moveNoButton();

  if (noClicks === 1) {
    gif.src = "resources/rusure.gif";
    text.textContent = "You meant to press YES right? 🤨";
  } 
  else if (noClicks === 2) {
    gif.src = "resources/3shocked-1.gif";
    text.textContent = "Your hand must have slipped right? 🥹";
  } 
  else if (noClicks === 3) {
    gif.src = "resources/4.crying.gif";
    text.textContent = "I'm gonna cry 😭";
  } 
  else if (noClicks >= 4) {
    gif.src = "resources/5.crying.gif";
    text.textContent = "Pretty please 🥺😘";
    no.style.display = "none";
  }
});

// ✅ YES button logic
yes.addEventListener("click", () => {
  gif.src = "resources/idc.gif";
  text.textContent = "Knew it babe 😘";

  // Hearts + video
  createHearts();
  video.currentTime = 0;
  video.style.opacity = "1";
  video.play().catch(() => {});

  yes.textContent = "Message me";
  no.style.display = "none";

  yes.onclick = () => {
    window.open(
      `https://wa.me/${phone}?text=${message}`,
      "_blank"
    );
  };

  setTimeout(() => {
    video.style.opacity = "0";
    video.pause();
  }, 9000);
});
