// Data & States
// let likes = 0;

// Elements
// const count = document.querySelector("#count");
// const likeBtn = document.querySelector("#like");
// const restBtn = document.querySelector("#reset");

// Create Function Render
// const render = () => {
//   count.textContent = likes;
//   restBtn.disabled = likes === 0;
// };

// Events
// likeBtn.addEventListener("click", () => {
//   likes++;
//   render();
// });

// restBtn.addEventListener("click", () => {
//   likes = 0;
//   render();
// });

// Call Render
// render();

// Stage 2
// let isFav = false;

// const favStatus = document.querySelector("#fav-status");
// const favBtn = document.querySelector("#fav-btn");

// const render = () => {
//   favStatus.textContent = isFav ? "Added To Favorites" : "Not In Favorites";

//   favBtn.textContent = isFav ? "Remove From Favs" : "Add To Favs";
// };

// favBtn.addEventListener("click", () => {
//   isFav = !isFav;
//   render();
// });

// render();

// Stage 3
// const images = ["Front View", "Side View", "Case View"];

// let currentImageIndex = 0;
// let showBackTop = false;

// const mainPreview = document.querySelector("#main-preview");
// const thumbnails = document.querySelectorAll(".thumbnail");
// const backToTopBtn = document.querySelector("#back-to-top");
// const gallery = document.querySelector("#gallery");

// const render = () => {
//   mainPreview.textContent = images[currentImageIndex];

//   backToTopBtn.hidden = !showBackTop;
// };

// thumbnails.forEach((thumbnail, index) => {
//   thumbnail.addEventListener("mouseover", () => {
//     currentImageIndex = index;
//     render();
//   });
// });

// gallery.addEventListener("keydown", (event) => {
//   if (event.key === "ArrowRight") {
//     currentImageIndex = (currentImageIndex + 1) % images.length;
//     render();
//   }
//   if (event.key === "ArrowLeft") {
//     currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
//     render();
//   }
// });

// window.addEventListener("scroll", () => {
//   showBackTop = window.scrollY > 300;
//   render();
// });

// backToTopBtn.addEventListener("click", () => {
//   window.scrollTo({
//     top: 0,
//     behavior: "smooth",
//   });
// });
// render();

// Stage 4
// const products = ["Laptop", "PS5", "Mouse", "Headphones"];
// let search = "";

// const searchInput = document.querySelector("#search-input");
// const searchPreview = document.querySelector("#search-preview");
// const productList = document.querySelector("#product-list");

// const render = () => {
//   searchPreview.textContent = `Searching For : ${search}`;

//   const filterProducts = products.filter((product) => {
//     return product.toLowerCase().includes(search.toLowerCase());
//   });

//   productList.innerHTML = "";
//   filterProducts.forEach((product) => {
//     const li = document.createElement("li");
//     li.textContent = product;
//     productList.append(li);
//   });
// };

// searchInput.addEventListener("input", (event) => {
//   console.log(event.target.value);

//   search = event.target.value;
//   render();
// });
// searchInput.addEventListener("change", (event) => {
//   search = event.target.value;
//   render();
// });

// searchInput.addEventListener("focus", (event) => {
//   console.log(event.target.value);
// });

// searchInput.addEventListener("blur", (event) => {
//   console.log(event.target.value);
// });

// render();
