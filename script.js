const addToCart = document.querySelector("#add-to-cart");

let cart = [];

addToCart.addEventListener("click", () => {
  console.log("Button clicked");

  const productCard = addToCart.closest(".card");

  console.log(productCard.className);
});
