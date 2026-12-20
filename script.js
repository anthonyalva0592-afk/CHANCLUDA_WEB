
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const message = document.getElementById("message");

let attempts = 0;

const begging = [
  "¿Seguro que no quieres ser mi novia? 🥺",
  "No seas así, ándale di que sí 🥺",
  "Una última oportunidad, ¿sí? No me rompas el corazoncito 🥺🌹"
];

no.addEventListener("click", () => {
  attempts++;

  if (attempts <= 3) {
    message.textContent = begging[attempts - 1];
  } else {
    message.textContent =
      "Ahh ok no te rogaré, chancluda 😛";

    no.disabled = true;
  }
});

yes.addEventListener("click", () => {
  message.innerHTML =
    "¡Wow, perfecto! Ahora somos novios ❤️<br><br>" +
    "🌹 Toma una rosa para que veas que sí te quiero.";

  document.querySelector("h1").textContent =
    "¡Tenemos una respuesta! 💗";

  yes.disabled = true;
  no.disabled = true;
});

