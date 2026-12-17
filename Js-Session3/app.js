let product = null;

let quantity = 5;
const shippingPrice = 15;
let subtotal = 0;
let total = 0;

const quantityInput = document.querySelector("#quantity");
const calculateBtn = document.querySelector("#calculate-order");

const subtotalElement = document.querySelector("#subtotal");
const shippingElement = document.querySelector("#shipping");
const totalElement = document.querySelector("#total");
const cartMsg = document.querySelector("#cart-message");

// Simulate To Get Data From Server
const loadProduct = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const productData = {
        name: "Wireless Headphones",
        price: 100,
      };

      resolve(productData);
    }, 2000);
  });
};

const calculateSubtotal = () => {
  subtotal = product.price * quantity;
  return subtotal;
};

const calculateShipping = () => {
  return shippingPrice;
};

const calculateTotal = () => {
  const currentSubtotal = calculateSubtotal();
  const currentShipping = calculateShipping();

  total = currentSubtotal + currentShipping;

  return total;
};

const showMsg = () => {
  cartMsg.textContent = "Added To cart successfully";
  cartMsg.hidden = false;

  setTimeout(() => {
    cartMsg.hidden = true;
    console.log("In Callback Queue");
  }, 2000);

  console.log("After SetTimeout");
  //   const endTime = Date.now() + 4000;
  //   while (Date.now() < endTime) {}
};
const renderOrder = () => {
  const orderTotal = calculateTotal();

  subtotalElement.textContent = `$${subtotal}`;
  shippingElement.textContent = `$${shippingPrice}`;
  totalElement.textContent = `$${orderTotal}`;
};

calculateBtn.addEventListener("click", () => {
  quantity = Number(quantityInput.value);

  renderOrder();
  showMsg();
});

const initPage = async () => {
  try {
    const productData = await loadProduct();
      product = productData;
      const timer = await new Promise((resolve, reject) => {
          setTimeout(() => {}, 2000);
      })
    renderOrder();
  } catch (error) {
    console.log(error);
  }
};

// loadProduct()
//   .then((productData) => {
//     product = productData;
//     renderOrder();
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {});

// console.log("start");

// setTimeout(() => {
//   console.log("Timer Callback");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Promise Callback");
// });

// console.log("End");
