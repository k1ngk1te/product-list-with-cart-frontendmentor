// TRACK THE CART ITEMS
/**
 * Cart
 * [{
 *    id: number;
 *    dessertId: number;
 *    quantity: number;
 * }]
 */
let cart = [];

// TRACK THE DESSERTS
let desserts = [
	{
		id: 1,
		category: 'waffle',
		title: 'Waffle with Berries',
		thumbnail: 'assets/images/image-waffle-thumbnail.jpg',
		images: [
			'assets/images/image-waffle-mobile.jpg', // mobile
			'assets/images/image-waffle-tablet.jpg', // tablet
			'assets/images/image-waffle-desktop.jpg', // desktop
		],
		price: 6.5,
	},
	{
		id: 2,
		category: 'crème brûlée',
		title: 'Vanilla Bean Crème Brûlée',
		thumbnail: 'assets/images/image-creme-brulee-thumbnail.jpg',
		images: [
			'assets/images/image-creme-brulee-mobile.jpg', // mobile
			'assets/images/image-creme-brulee-tablet.jpg', // tablet
			'assets/images/image-creme-brulee-desktop.jpg', // desktop
		],
		price: 7,
	},
	{
		id: 3,
		category: 'macaron',
		title: 'Macaron Mix of Five',
		thumbnail: 'assets/images/image-macaron-thumbnail.jpg',
		images: [
			'assets/images/image-macaron-mobile.jpg', // mobile
			'assets/images/image-macaron-tablet.jpg', // tablet
			'assets/images/image-macaron-desktop.jpg', // desktop
		],
		price: 8,
	},
	{
		id: 4,
		category: 'tiramisu',
		title: 'Classic Tiramisu',
		thumbnail: 'assets/images/image-tiramisu-thumbnail.jpg',
		images: [
			'assets/images/image-tiramisu-mobile.jpg', // mobile
			'assets/images/image-tiramisu-tablet.jpg', // tablet
			'assets/images/image-tiramisu-desktop.jpg', // desktop
		],
		price: 5.5,
	},
	{
		id: 5,
		category: 'baklava',
		title: 'Pistachio Baklava',
		thumbnail: 'assets/images/image-baklava-thumbnail.jpg',
		images: [
			'assets/images/image-baklava-mobile.jpg', // mobile
			'assets/images/image-baklava-tablet.jpg', // tablet
			'assets/images/image-baklava-desktop.jpg', // desktop
		],
		price: 6.5,
	},
	{
		id: 6,
		category: 'pie',
		title: 'Lemon Meringue Pie',
		thumbnail: 'assets/images/image-meringue-thumbnail.jpg',
		images: [
			'assets/images/image-meringue-mobile.jpg', // mobile
			'assets/images/image-meringue-tablet.jpg', // tablet
			'assets/images/image-meringue-desktop.jpg', // desktop
		],
		price: 5,
	},
	{
		id: 7,
		category: 'cake',
		title: 'Red Velvet Cake',
		thumbnail: 'assets/images/image-cake-thumbnail.jpg',
		images: [
			'assets/images/image-cake-mobile.jpg', // mobile
			'assets/images/image-cake-tablet.jpg', // tablet
			'assets/images/image-cake-desktop.jpg', // desktop
		],
		price: 4.5,
	},
	{
		id: 8,
		category: 'brownie',
		title: 'Salted Caramel Brownie',
		thumbnail: 'assets/images/image-brownie-thumbnail.jpg',
		images: [
			'assets/images/image-brownie-mobile.jpg', // mobile
			'assets/images/image-brownie-tablet.jpg', // tablet
			'assets/images/image-brownie-desktop.jpg', // desktop
		],
		price: 5.5,
	},
	{
		id: 9,
		category: 'panna cotta',
		title: 'Vanilla Panna Cotta',
		thumbnail: 'assets/images/image-panna-cotta-thumbnail.jpg',
		images: [
			'assets/images/image-panna-cotta-mobile.jpg', // mobile
			'assets/images/image-panna-cotta-tablet.jpg', // tablet
			'assets/images/image-panna-cotta-desktop.jpg', // desktop
		],
		price: 6.5,
	},
];

// A function to return the desserts
function getDesserts() {
	return desserts;
}

// A function to render desserts to the page
function renderDesserts() {
	const desserts = getDesserts();
	const cart = getCart();

	// Get the desserts element
	const dessertElement = document.getElementById('desserts');
	if (!dessertElement) {
		throw new Error('Desserts element was not found.');
	}

	// Serialize the li elements from the desserts list
	const dessertItems = desserts.map((dessert) => {
		// Check the dessert is in the cart
		const foundCartItem = cart.find((cartItem) => cartItem.dessertId === dessert.id);

		return `
      <li class="product-item ${foundCartItem ? 'selected' : ''}">
        <div class="product-image">
          <img src="${dessert.images[0]}" alt="" />
          <img src="${dessert.images[1]}" alt="" />
          <img src="${dessert.images[2]}" alt="" />
        </div>

        ${
					foundCartItem
						? `
            <div class="product-add-to-cart">
							<button onclick="removeDessertFromCart(${dessert.id})">
								<svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2">
									<path fill="currentColor" d="M0 .375h10v1.25H0V.375Z" />
								</svg>
							</button>
							<span class="product-quantity">${foundCartItem.quantity}</span>
							<button onclick="addDessertToCart(${dessert.id})">
								<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
									<path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" />
								</svg>
							</button>
						</div>
          `
						: `
            <button onclick="addDessertToCart(${dessert.id})" class="product-cta">
            <img src="assets/images/icon-add-to-cart.svg" alt="" />
            Add to Cart
            </button>
          `
				}
      

        <div class="product-info">
          <h6 class="product-category">${dessert.category}</h6>
          <h2 class="product-title">${dessert.title}</h2>
          <p class="product-price">$${dessert.price.toFixed(2)}</p>
        </div>
      </li>  
    `;
	});

	dessertElement.innerHTML = dessertItems.join('');
}
renderDesserts();

// A function to return the cart
function getCart() {
	return cart;
}

// A function to save the cart
function saveCart(newCart) {
	cart = newCart;

	// Re-render the desserts and carts when we save cart
	renderDesserts();
	renderCart();
}

// A function to render cart
function renderCart() {
	const cartElement = document.getElementById('cart');
	if (!cartElement) {
		throw new Error('Cart element was not found');
	}

	const cart = getCart();
	const desserts = getDesserts();

	let cartItemQuantity = 0;
	// Update the cartItemQuantity
	cart.forEach((cartItem) => {
		cartItemQuantity += cartItem.quantity;
	});

	let accumulatedTotalPrice = 0;

	// Check if the cart is empty then add the empty class
	// to the cart element
	// else remove it
	if (cart.length > 0) {
		cartElement.classList.remove('empty');
	} else {
		cartElement.classList.add('empty');
	}

	const cartElementContent = `
    <h1 class="cart-title">Your Cart (${cartItemQuantity})</h1>
				<!-- Cart Not Empty -->
				<div class="cart-order">
					<ul class="order-items">
          ${cart
						.map((cartItem) => {
							const dessert = desserts.find((dessertItem) => dessertItem.id === cartItem.dessertId);
							if (!dessert) throw new Error('cart item cannot be related with any dessert');

							// Get the total price of the dessert cart item
							const totalPrice = dessert.price * cartItem.quantity;

							// Update the accumulated total price
							accumulatedTotalPrice += totalPrice;

							return `
              <li class="order-item">
                <div class="order-item-container">
                  <h6 class="order-item-title">${dessert.title}</h6>
                  <div class="order-item-info">
                    <span class="quantity">${cartItem.quantity}x</span>
                    <span class="price">@ $${dessert.price.toFixed(2)}</span>
                    <span class="total-price">$${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <button onclick="removeDessertFromCart(${cartItem.dessertId}, ${
								cartItem.quantity
							})" class="order-item-cta">
                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
                    <path
                      fill="currentColor"
                      d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
                    />
                  </svg>
                </button>
              </li>
            `;
						})
						.join('')}
					</ul>

          ${
						cart.length > 0
							? `
              <div class="order-total">
                <h5 class="order-total-title">Order Total</h5>
                <h1 class="order-total-value">$${accumulatedTotalPrice.toFixed(2)}</h1>
              </div>

              <p class="carbon-neutral-delivery">
                <img src="assets/images/icon-carbon-neutral.svg" alt="" />
                <span>This is a <b>carbon-neutral</b> delivery</span>
              </p>

              <button onclick="checkout()" class="order-cta">Confirm Order</button>
          `
							: ''
					}
				</div>

				<!-- Cart Empty -->
				<div class="cart-empty">
					<div class="cart-empty-image">
						<img src="assets/images/illustration-empty-cart.svg" alt="Cart Empty" />
					</div>
					<p class="cart-empty-text">Your added items will appear here</p>
				</div>
  `;

	cartElement.innerHTML = cartElementContent;
}
renderCart();

// A function to add a dessert to the cart
function addDessertToCart(dessertId) {
	// Get the Cart
	const cart = getCart();

	// Check if the dessert is already in the cart.
	const foundDessert = cart.find((cartItem) => cartItem.dessertId === dessertId);
	if (foundDessert) {
		// if true: increase the cart item quantity
		const newCart = cart.map((cartItem) => {
			if (cartItem.dessertId === dessertId) {
				return {
					...cartItem,
					quantity: cartItem.quantity + 1,
				};
			}
			return cartItem;
		});

		// Save the new cart
		saveCart(newCart);
	} else {
		// else: Add the dessert to the cart
		const newCart = [...cart];
		newCart.push({
			dessertId: dessertId,
			quantity: 1,
			id: Date.now(),
		});
		saveCart(newCart);
	}
}

// A function to remove a dessert from the cart
function removeDessertFromCart(dessertId, quantity = 1) {
	// Get the Cart
	const cart = getCart();

	// Check if the dessert is already in the cart.
	const foundDessert = cart.find((cartItem) => cartItem.dessertId === dessertId);
	if (!foundDessert) {
		throw new Error('Item is not in the cart');
	}

	const newCartItemQuantity = foundDessert.quantity - quantity;
	if (newCartItemQuantity < 1) {
		// Remove the item from the cart
		const newCart = cart.filter((cartItem) => cartItem.dessertId !== dessertId);
		saveCart(newCart);
	} else {
		// Replace the quantity
		const newCart = cart.map((cartItem) => {
			if (cartItem.dessertId === dessertId) {
				return {
					...cartItem,
					quantity: newCartItemQuantity,
				};
			}
			return cartItem;
		});
		saveCart(newCart);
	}
}

// A function to checkout
function checkout() {
	const confirmationModalElement = document.getElementById('order-confirmation-modal');
	if (!confirmationModalElement) {
		throw new Error('Order confirmation modal element was not found.');
	}

	// Get the cart and desserts
	const cart = getCart();
	const desserts = getDesserts();

	let accumulatedTotalPrice = 0;

	confirmationModalElement.classList.add('show');
	confirmationModalElement.innerHTML = `
    <div class="order-confirmation">
      <img class="order-confirmation-check" src="assets/images/icon-order-confirmed.svg" alt="✅" />

      <h1 class="order-confirmation-title">Order Confirmed</h1>

      <p class="order-confirmation-description">We hope you enjoy your food!</p>

      <div class="order-confirmed">
        <ul class="order-confirmation-items">
          ${cart.map((cartItem) => {
						// Get the dessert that belongs to the cart items
						const dessert = desserts.find((dessertItem) => dessertItem.id === cartItem.dessertId);
						if (!dessert) {
							throw new Error('Order confirmation: Could not relate a cart item to a dessert');
						}
						const totalPrice = cartItem.quantity * dessert.price;
						accumulatedTotalPrice += totalPrice;

						return `
                <li class="order-confirmation-item">
                  <div class="order-confirmation-item-image">
                    <img src="${dessert.thumbnail}" alt="" />
                  </div>
                  <div class="order-confirmation-item-container">
                    <div class="order-confirmation-item-content">
                      <h6 class="order-item-title">${dessert.title}</h6>
                      <div class="order-item-info">
                        <span class="quantity">${cartItem.quantity}x</span>
                        <span class="price">@ $${dessert.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <div class="order-confirmation-item-total-price">
                      <span class="total-price">$${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </li>
              `;
					})}
        </ul>
        <div class="order-total">
          <h5 class="order-total-title">Order Total</h5>
          <h1 class="order-total-value">$${accumulatedTotalPrice.toFixed(2)}</h1>
        </div>
      </div>

      <button onclick="startNewOrder()" class="order-cta">Start New Order</button>
    </div>
  `;
}

// A function to start a new order
function startNewOrder() {
	const confirmationModalElement = document.getElementById('order-confirmation-modal');
	if (!confirmationModalElement) {
		throw new Error('Order confirmation modal element was not found.');
	}

	// Hide the confirmation modal
	confirmationModalElement.classList.remove('show');

	// Clear the cart
	saveCart([]);
}
