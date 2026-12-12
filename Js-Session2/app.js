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

// Stage 5
// const parent = document.querySelector("#parent");
// const child = document.querySelector("#child");

// parent.addEventListener("click", (event) => {
//   console.log("Target:", event.target);
//   console.log("Current:", event.currentTarget);
// });

// const products = [
//   { id: 1, name: "Laptop", price: 120 },
//   { id: 2, name: "Mouse", price: 50 },
//   { id: 3, name: "Keyboard", price: 90 },
// ];

// let cartCount = 0;

// const cartCountElement = document.querySelector("#cart-count");
// const productList = document.querySelector("#product-list");

// const render = () => {
//   productList.innerHTML = "";

//   products.forEach((product) => {
//     const li = document.createElement("li");

//     const productName = document.createElement("span");
//     productName.textContent = product.name;

//     const price = document.createElement("span");
//     price.textContent = ` Price: ${product.price}  `;

//     const btnCart = document.createElement("button");
//     btnCart.textContent = "Add To Cart";

//     btnCart.dataset.action = "add-to-cart";
//     btnCart.dataset.productId = product.id;

//     li.append(productName, price, btnCart);
//     productList.append(li);
//   });

//   cartCountElement.textContent = cartCount;
// };

// productList.addEventListener("click", (event) => {
//   const btn = event.target.closest("[data-action= 'add-to-cart']");

//   if (!btn || !productList.contains(btn)) {
//     return;
//   }

//   const productId = Number(btn.dataset.productId);

//   const product = products.find((item) => {
//     return item.id === productId;
//   });

//   cartCount++;

//   console.log(`${product.name} added To Cart`);

//   render();
// });

// render();

// Stage 6
let submittedAsk = null;

const askForm = document.querySelector("#ask-form");
const confirmation = document.querySelector("#confimation");

const render = () => {
  if (!submittedAsk) {
    confirmation.textContent = "";
    return;
  }

  confirmation.textContent = `Thank you ${submittedAsk.name} Your Ask Is Submitted`;
};

askForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(askForm);

  submittedAsk = {
    name: formData.get("name"),
    email: formData.get("email"),
    msg: formData.get("msg"),
  };

  render();
  askForm.reset();
});

render();
