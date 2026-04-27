//Data
const charStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const charArr = charStr.split("");
const board = document.getElementById("board");

// Random color generator
const getRandomColor = () =>
  `hsl(${Math.floor(Math.random() * 360)}, 80%, 60%)`;

// Create Elements

const spanElements = charArr.map((char) => {
  const span = document.createElement("span");
  span.textContent = char;
  span.classList.add("char");
  span.style.color = getRandomColor();
  board.appendChild(span);
  return span;
});

//Animation
const playAnimation = () => {
  spanElements.forEach((span) => (span.style.opacity = "0"));

  setTimeout(() => {
    // Arka plan rengini değiştir
    document.body.style.backgroundColor = getRandomColor();

    // Karakterlerin renklerini değiştir ve opaklığı geri aç
    spanElements.forEach((span) => {
      span.style.color = getRandomColor();
      span.style.opacity = "1";
    });
  }, 2000);
};
// İlk çalıştırma
playAnimation();

// Her 4 saniyede bir döngüyü tekrarla (2s kapanış + 2s açılış)
setInterval(playAnimation, 4000);
