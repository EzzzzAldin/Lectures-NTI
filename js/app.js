const fullName = "Ezz Aldin";
const role = "Web development";
let theme = "dark";

console.log(fullName + "-" + role + "theme: " + theme);
console.log(`${fullName} - ${role} - theme: ${theme}`);
console.log(`Years Of Study : ${2026 - 2024}`);

const title = document.querySelector("#title");
const bio = document.querySelector("#bio");
const themeBtn = document.querySelector("#theme-btn");
const aboutHeading = document.querySelector("#about h2");
const headings = document.querySelectorAll("h2");

title.textContent = 2;
console.log(title.textContent);
console.log(title.id);
console.log(bio.className);

headings.forEach(function (heading) {
  console.log(heading.textContent);
});

headings.forEach((heading) => {
  console.log(heading.textContent);
});

// function double(n) {
//     console.log(n * n);
// };

const double = (n) => {
  console.log(n * n);
};

double(2);
