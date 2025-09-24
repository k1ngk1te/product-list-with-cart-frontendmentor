const cartElement = document.getElementById('cart');
const confirmationModalElement = document.getElementById('order-confirmation-modal');
const productsListElement = document.getElementById('products-list');

/*

type cart = [{
  id: number;
  productId: number;
  quantity: number;
}]

*/

const CART_ITEM_KEY = 'CART_ITEM_KEY';

const storage = sessionStorage;

// A function to get all cart items
function getCart() {
  const cart = storage.getItem(CART_ITEM_KEY);
  if (cart === null) {
    return [];
  }
  return JSON.parse(cart);
}

// A function to save new/updated cart
function saveCart(cart) {
  // Save in session storage

  // If the cart is empty then remove the storage variable
  if (cart.length < 1) storage.removeItem(CART_ITEM_KEY);
  else storage.setItem(CART_ITEM_KEY, JSON.stringify(cart));

  // Re-render the products and cart
  renderProducts();
  renderCart();

  // Return the current cart value;
  return cart;
}

// A function to add an item to the cart
function addToCart(productId) {
  // Step 0: Check if the item is actually in our products array.
  // Step 1: Check/Retrieve the item is already in the cart.
  // Step 2: If the item is in the cart, increment the quantity value.
  // Step 3: If the item is not in the cart, then push in a new cart item.
  // Step 4: Save the Cart.

  // Step 0:
  const product = getProduct(productId);
  if (product === null) {
    console.error('Cannot find product with specified ID: ', productId);
    return;
  }

  // Step 1:
  let cart = getCart();
  const cartItem = cart.find((item) => item.productId === productId);

  // Step 2:
  if (cartItem) {
    cart = cart.map((item) => {
      // If the IDs match, increment the quantity
      if (item.id === cartItem.id) {
        return {
          ...item,
          quantity: item.quantity + 1,
        };
      }
      // If the IDs do not match skip
      return item;
    });
  } else {
    // Step 3:
    cart.push({
      id: new Date().getTime(),
      productId: productId,
      quantity: 1,
    });
  }

  // Step 4:
  saveCart(cart);
}

// A function to remove a single item from the cart
function removeSingleItemFromCart(productId) {
  // Step 0: Check if the item is actually in our products array.
  // Step 1: Check/Retrieve the item is already in the cart.
  // Step 2: If the item is in the cart, decrement the quantity value.
  // Step 3: If the current quantity is 0, then remove the item from the cart
  // Step 4: Save the Cart.

  // Step 0:
  const product = getProduct(productId);
  if (product === null) {
    console.log('Cannot find product with specified ID: ', productId);
    return;
  }

  // Step 1:
  let cart = getCart();
  const cartItem = cart.find((item) => item.productId === productId);

  // Step 2:
  if (cartItem) {
    cart = cart.map((item) => {
      // If the IDs match, decrement the quantity
      if (item.id === cartItem.id) {
        return {
          ...item,
          quantity: item.quantity - 1,
        };
      }
      // If the IDs do not match skip
      return item;
    });
  }

  // Step 3: Remove all items where the quantity is 0
  cart = cart.filter((cartItem) => cartItem.quantity > 0);

  // Step 4:
  saveCart(cart);
}

// A function to remove a cart item from the cart
function removeCartItem(cartItemId) {
  // Step 1: Generate a new cart array where the IDs of each item does not match the cartItemId
  // Step 2: Save the Cart.

  // Step 1:
  const cart = getCart();
  const newCart = cart.filter((item) => item.id !== cartItemId);

  // Step 2:
  saveCart(newCart);
}

// A function to check if a product is in the cart
function checkIfProductIsInTheCart(productId) {
  // Step 1: Get The Cart
  const cart = getCart();

  // Step 2: Use the find array method to retrieve the product
  const cartProductItem = cart.find((cartItem) => cartItem.productId === productId);

  // Step 3: Return  the product Item
  return cartProductItem;
}

// A function to get all products
function getProducts() {
  const products = [
    {
      id: 1,
      title: 'Waffle with Berries',
      category: 'Waffle',
      price: 6.5,
      thumbnail: 'assets/images/image-waffle-thumbnail.jpg',
      images: [
        'assets/images/image-waffle-mobile.jpg',
        'assets/images/image-waffle-tablet.jpg',
        'assets/images/image-waffle-desktop.jpg',
      ],
    },
    {
      id: 2,
      title: 'Vanilla Bean Crème Brûlée',
      category: 'Crème Brûlée',
      price: 7.0,
      thumbnail: 'assets/images/image-creme-brulee-thumbnail.jpg',
      images: [
        'assets/images/image-creme-brulee-mobile.jpg',
        'assets/images/image-creme-brulee-tablet.jpg',
        'assets/images/image-creme-brulee-desktop.jpg',
      ],
    },
    {
      id: 3,
      title: 'Macaron Mix of Five',
      category: 'Macaron',
      price: 8.0,
      thumbnail: 'assets/images/image-macaron-thumbnail.jpg',
      images: [
        'assets/images/image-macaron-mobile.jpg',
        'assets/images/image-macaron-tablet.jpg',
        'assets/images/image-macaron-desktop.jpg',
      ],
    },
    {
      id: 4,
      title: 'Classic Tiramisu',
      category: 'Tiramisu',
      price: 5.5,
      thumbnail: 'assets/images/image-tiramisu-thumbnail.jpg',
      images: [
        'assets/images/image-tiramisu-mobile.jpg',
        'assets/images/image-tiramisu-tablet.jpg',
        'assets/images/image-tiramisu-desktop.jpg',
      ],
    },
    {
      id: 5,
      title: 'Pistachio Baklava',
      category: 'Baklava',
      price: 4.0,
      thumbnail: 'assets/images/image-baklava-thumbnail.jpg',
      images: [
        'assets/images/image-baklava-mobile.jpg',
        'assets/images/image-baklava-tablet.jpg',
        'assets/images/image-baklava-desktop.jpg',
      ],
    },
    {
      id: 6,
      title: 'Lemon Meringue Pie',
      category: 'Pie',
      price: 5.0,
      thumbnail: 'assets/images/image-meringue-thumbnail.jpg',
      images: [
        'assets/images/image-meringue-mobile.jpg',
        'assets/images/image-meringue-tablet.jpg',
        'assets/images/image-meringue-desktop.jpg',
      ],
    },
    {
      id: 7,
      title: 'Red Velvet Cake',
      category: 'Cake',
      price: 4.5,
      thumbnail: 'assets/images/image-cake-thumbnail.jpg',
      images: [
        'assets/images/image-cake-mobile.jpg',
        'assets/images/image-cake-tablet.jpg',
        'assets/images/image-cake-desktop.jpg',
      ],
    },
    {
      id: 8,
      title: 'Salted Caramel Brownie',
      category: 'Brownie',
      price: 4.5,
      thumbnail: 'assets/images/image-brownie-thumbnail.jpg',
      images: [
        'assets/images/image-brownie-mobile.jpg',
        'assets/images/image-brownie-tablet.jpg',
        'assets/images/image-brownie-desktop.jpg',
      ],
    },
    {
      id: 9,
      title: 'Vanilla Panna Cotta',
      category: 'Panna Cotta',
      price: 6.5,
      thumbnail: 'assets/images/image-panna-cotta-thumbnail.jpg',
      images: [
        'assets/images/image-panna-cotta-mobile.jpg',
        'assets/images/image-panna-cotta-tablet.jpg',
        'assets/images/image-panna-cotta-desktop.jpg',
      ],
    },
  ];

  return products;
}

// A function to get a single product by it's ID
function getProduct(productId) {
  // Retrieve the products
  const products = getProducts();

  // Create a variable to store the product. Initially going to null;
  let product = null;

  // Loop through the products and find the product that matches the ID
  for (let currentIndex = 0; currentIndex <= products.length; currentIndex++) {
    const currentProduct = products[currentIndex];
    if (currentProduct.id === productId) {
      product = currentProduct;
      break; // Break out of the loop once product has been found
    }
  }

  return product;
}

// A function to render products to the page
function renderProducts() {
  // If ul/productList element is not found. Don't go further
  if (productsListElement === null) {
    console.error("Cannot find element with id 'products-list'.");
    return;
  }

  // Store a 'li' string of each product element to be placed in the ul element
  const productItems = [];

  const products = getProducts();

  // Loop through each product, generate the li element and push into the productItems array
  products.forEach((product) => {
    const [mobileImage, tabletImage, desktopImage] = product.images;

    const cartProductItem = checkIfProductIsInTheCart(product.id);

    const buttonText = cartProductItem
      ? `
          <div class="product-add-to-cart">
            <button onclick="removeSingleItemFromCart(${product.id})">
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2">
                <path fill="currentColor" d="M0 .375h10v1.25H0V.375Z" />
              </svg>
            </button>
            <span class="product-quantity">${cartProductItem.quantity}</span>
            <button onclick="addToCart(${product.id})">
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
                <path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" />
              </svg>
            </button>
          </div>
        `
      : `
          <button onclick="addToCart(${product.id})" class="product-cta">
                <img src="assets/images/icon-add-to-cart.svg" alt="" />
                Add to Cart
              </button>
        `;

    productItems.push(`
      <li class="product-item">
        <div class="product-image">
          <img src="${mobileImage}" alt="-M" />
          <img src="${tabletImage}" alt="-T" />
          <img src="${desktopImage}" alt="-D" />
        </div>

        ${buttonText}

        <div class="product-info">
          <h6 class="product-category">${product.category}</h6>
          <h2 class="product-title">${product.title}</h2>
          <p class="product-price">$${product.price.toFixed(2)}</p>
        </div>
      </li>
    `);
  });

  // Combine the productItems into a single string and output it out via innerHTML
  const result = productItems.join('');
  productsListElement.innerHTML = result;
}

// A function to render the cart to the page
function renderCart() {
  // If the cartElement is not found. Don't go further
  if (cartElement === null) {
    console.error("Cannot find element with id 'cart'.");
    return;
  }

  const cart = getCart();

  let totalItemQuantity = 0;
  let totalOrderPrice = 0;

  // Loop through each cart item, generate the li element save in the cartItems array using the array.map method
  const cartItems = cart.map((cartItem) => {
    const product = getProduct(cartItem.productId);
    const totalPriceForItem = product.price * cartItem.quantity;

    totalItemQuantity += cartItem.quantity;
    totalOrderPrice += totalPriceForItem;

    return `
      <li class="order-item">
        <div class="order-item-container">
          <h6 class="order-item-title">${product?.title || '----'}</h6>
          <div class="order-item-info">
            <span class="quantity">${cartItem.quantity}x</span>
            <span class="price">@ $${product.price.toFixed(2)}</span>
            <span class="total-price">$${totalPriceForItem.toFixed(2)}</span>
          </div>
        </div>
        <button class="order-item-cta" onclick="removeCartItem(${cartItem.id})">
          <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
            <path
              fill="currentColor"
              d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
            />
          </svg>
        </button>
      </li>
    `;
  });

  // Store the Cart HTML
  let cartHTML = `<h1 class="cart-title">Your Cart (${totalItemQuantity})</h1>`;

  const cartItemsHTML = `
    <div class="cart-order">
      <ul class="order-items">${cartItems.join('')}</ul>
      <div class="order-total">
        <h5 class="order-total-title">Order Total</h5>
        <h1 class="order-total-value">$${totalOrderPrice.toFixed(2)}</h1>
      </div>

      <p class="carbon-neutral-delivery">
        <img src="assets/images/icon-carbon-neutral.svg" alt="" />
        <span>This is a <b>carbon-neutral</b> delivery</span>
      </p>

      <button onclick="renderConfirmationModal()" class="order-cta">Confirm Order</button>
    </div>
  `;
  const cartEmptyHTML = `
    <div class="cart-empty">
      <div class="cart-empty-image">
        <img src="assets/images/illustration-empty-cart.svg" alt="Cart Empty" />
      </div>
      <p class="cart-empty-text">Your added items will appear here</p>
    </div>
  `;

  // Check if the total item quantity is less than 1
  if (totalItemQuantity < 1) {
    // Add the empty cart HTML to the CART HTML variable
    cartHTML += cartEmptyHTML;
    cartElement.classList.add('empty');
  } else {
    // Add the cart items to the CART HTML
    cartHTML += cartItemsHTML;
    cartElement.classList.remove('empty');
  }

  cartElement.innerHTML = cartHTML;
}

// A function to render the confirmation modal
function renderConfirmationModal() {
  // If the confirmationModalElement is not found. Don't go further
  if (confirmationModalElement === null) {
    console.error("Cannot find element with id 'order-confirmation-modal'.");
    return;
  }

  // Get the Cart
  const cart = getCart();

  let totalOrderPrice = 0;

  // Loop through each cart item, generate the li element save in the cartItems array using the array.map method
  const confirmationItems = cart.map((cartItem) => {
    const product = getProduct(cartItem.productId);
    const totalPriceForItem = product.price * cartItem.quantity;

    totalOrderPrice += totalPriceForItem;

    return `
      <li class="order-confirmation-item">
        <div class="order-confirmation-item-image">
          <img src="${product?.thumbnail || ''}" alt="${product.title || '----'}" />
        </div>
        <div class="order-confirmation-item-container">
          <div class="order-confirmation-item-content">
            <h6 class="order-item-title">${product?.title || '----'}</h6>
            <div class="order-item-info">
              <span class="quantity">${cartItem.quantity}x</span>
              <span class="price">@ $${product?.price.toFixed(2)}</span>
            </div>
          </div>
          <div class="order-confirmation-item-total-price">
            <span class="total-price">$${totalPriceForItem.toFixed(2)}</span>
          </div>
        </div>
      </li>
    `;
  });

  const orderConfirmationHTML = `
    <div class="order-confirmation">
      <img class="order-confirmation-check" src="assets/images/icon-order-confirmed.svg" alt="✅" />

      <h1 class="order-confirmation-title">Order Confirmed</h1>

      <p class="order-confirmation-description">We hope you enjoy your food!</p>

      <div class="order-confirmed">
        <ul class="order-confirmation-items">
          ${confirmationItems.join('')}
        </ul>
        <div class="order-total">
          <h5 class="order-total-title">Order Total</h5>
          <h1 class="order-total-value">$${totalOrderPrice.toFixed(2)}</h1>
        </div>
      </div>

      <button onclick="startNewOrder()" class="order-cta">Start New Order</button>
    </div>
  `;

  confirmationModalElement.innerHTML = orderConfirmationHTML;
  confirmationModalElement.classList.add('show');
}

function startNewOrder() {
  // Clear my cart
  saveCart([]);
  if (confirmationModalElement) {
    confirmationModalElement.classList.remove('show');
  } else {
    console.error("Cannot find element with id 'order-confirmation-modal'.");
  }
}

renderProducts();
renderCart();
