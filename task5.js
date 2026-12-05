const colors = ["red", "blue", "green", "dark"];

const palette = document.querySelector("#palette");
const current = document.querySelector("#current");

const paint = (color) => {
  for (let i = 0; i < colors.length; i++) {
    document.body.classList.remove(colors[i]);
  }

  document.body.classList.add(color);
  current.textContent = "Current color: " + color;
  localStorage.setItem("theme", color);
};

for (let i = 0; i < colors.length; i++) {
  const btn = document.createElement("button");
  btn.textContent = colors[i];
  btn.classList.add(colors[i]);

  btn.addEventListener("click", () => {
    paint(colors[i]);
  });

  palette.append(btn);
}

const saved = localStorage.getItem("theme");

if (saved !== null) {
  paint(saved);
}
