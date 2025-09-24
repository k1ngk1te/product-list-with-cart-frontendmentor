// Get the HTML elements
const dessertListElement = document.querySelector('#products-list');
if (!dessertListElement) throw new Error('Desserts element was not found');

const cartElement = document.querySelector('#cart');
if (!cartElement) throw new Error('Cart element was not found');

const confirmationModalElement = document.getElementById('order-confirmation-modal');
if (!confirmationModalElement) throw new Error('Confirmation modal element was not found');

function getStorage() {
	return localStorage;
}

const CART_KEY = 'cart';

// TRACK THE DESSERTS
const desserts = [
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

/**
 *
 * Cart Data
 * let cart: CartItem[] = []
 *
 * type CartItem = {
 *    id: number;
 *    dessertId: number;
 *    quantity: number;
 * }
 */
// NOTE: CART WILL NOW BE RETRIEVED FROM LOCAL/SESSION STORAGE
// let cart = [
// 	{
// 		id: 1,
// 		dessertId: 2,
// 		quantity: 3,
// 	},
// 	{
// 		id: 2,
// 		dessertId: 3,
// 		quantity: 19,
// 	},
// ];

// A function to get the desserts
function getDesserts() {
	return desserts;
}

// A function to get a dessert by it's ID or throw an error if not found
function getDessertByID(dessertId) {
	const desserts = getDesserts();
	const foundDessert = desserts.find((currentDessert) => currentDessert.id === dessertId);
	if (!foundDessert) throw new Error(`Dessert with the ID ${dessertId} was not found.`);
	return foundDessert;
}

// A function to get the cart
function getCart() {
	// Get the storage
	const storage = getStorage();

	// Get the cart from the storage
	const storageCart = storage.getItem(CART_KEY);

	// If the cart was not found
	if (!storageCart) return [];

	// Transform the cart from a string back to an array
	const cart = JSON.parse(storageCart);

	return cart;
}

// A function to check if an item is in the cart and return the cart data
function getDessertItemFromCart(dessertId) {
	const cart = getCart();
	const cartItem = cart.find((item) => item.dessertId === dessertId);
	return cartItem;
}

// A function to render the desserts to the page
function renderDesserts() {
	const desserts = getDesserts();

	const liElements = desserts.map((dessertItem) => {
		const dessertCartItem = getDessertItemFromCart(dessertItem.id);

		return `
      <li class="product-item ${dessertCartItem ? 'selected' : ''}">
        <div class="product-image">
          ${dessertItem.images.map((image) => `<img src="${image}" alt="" />`).join('')}
        </div>

        ${
					dessertCartItem
						? `
            <div class="product-add-to-cart">
							<button onclick="removeItemFromCart(${dessertItem.id})">
								<svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2">
									<path fill="currentColor" d="M0 .375h10v1.25H0V.375Z" />
								</svg>
							</button>

							<span class="product-quantity">${dessertCartItem.quantity}</span>

							<button onclick="addItemToCart(${dessertItem.id})">
								<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
									<path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" />
								</svg>
							</button>
						</div>
          `
						: `
            <button onclick="addItemToCart(${dessertItem.id})" class="product-cta">
              <img src="assets/images/icon-add-to-cart.svg" alt="" />
              Add to Cart
            </button>
          `
				}

        <div class="product-info">
          <h6 class="product-category">${dessertItem.category}</h6>
          <h2 class="product-title">${dessertItem.title}</h2>
          <p class="product-price">$${dessertItem.price.toFixed(2)}</p>
        </div>
      </li>
    `;
	});

	dessertListElement.innerHTML = liElements.join('');
}
renderDesserts();

// A function to render the cart
function renderCart() {
	const cart = getCart();

	// Get summary: Get the total cart quantity and total price
	const summary = cart.reduce(
		(acc, currentCartItem) => {
			const dessert = getDessertByID(currentCartItem.dessertId);
			const newAccValue = {
				totalCartQuantity: acc.totalCartQuantity + currentCartItem.quantity,
				totalCartPrice: acc.totalCartPrice + currentCartItem.quantity * dessert.price,
			};
			return newAccValue;
		},
		{ totalCartQuantity: 0, totalCartPrice: 0 }
	);

	// Get the cart length
	const cartLength = cart.length;

	// Add the empty class to the cart element if there are no elements in the cart array
	if (cartLength < 1) cartElement.classList.add('empty');
	else cartElement.classList.remove('empty');

	const cartContent = `
		<h1 class="cart-title">Your Cart (${summary.totalCartQuantity})</h1>
		${
			cartLength > 0
				? `
					<!-- Cart Not Empty -->
						<div class="cart-order">
							<ul class="order-items">
								${cart
									.map((cartItem) => {
										const dessert = getDessertByID(cartItem.dessertId);

										return `
										<li class="order-item">
											<div class="order-item-container">
												<h6 class="order-item-title">${dessert.title}</h6>
												<div class="order-item-info">
													<span class="quantity">${cartItem.quantity}x</span>
													<span class="price">@ $${dessert.price}</span>
													<span class="total-price">$${(cartItem.quantity * dessert.price).toFixed(2)}</span>
												</div>
											</div>
											<button onclick="removeItemFromCart(${cartItem.dessertId}, ${cartItem.quantity})" class="order-item-cta">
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
							<div class="order-total">
								<h5 class="order-total-title">Order Total</h5>
								<h1 class="order-total-value">$${summary.totalCartPrice.toFixed(2)}</h1>
							</div>
							<p class="carbon-neutral-delivery">
								<img src="assets/images/icon-carbon-neutral.svg" alt="" />
								<span>This is a <b>carbon-neutral</b> delivery</span>
							</p>
							<!-- <a href="home.html#order-confirmation-modal" class="order-cta">Confirm Order</a> -->
							<button onclick="renderConfirmationModal()" class="order-cta">Confirm Order</button>
						</div>
				`
				: `
				<!-- Cart Empty -->
				<div class="cart-empty">
					<div class="cart-empty-image">
						<img src="assets/images/illustration-empty-cart.svg" alt="" />
					</div>
					<p class="cart-empty-text">Your added items will appear here</p>
				</div>
			`
		}
	`;

	cartElement.innerHTML = cartContent;
}
renderCart();

// A function to save the cart items
function saveCart(newCart) {
	// Save the cart to the storage
	const storage = getStorage();
	const storageCart = JSON.stringify(newCart);
	storage.setItem(CART_KEY, storageCart);

	// Re-render the desserts and the cart
	renderDesserts();
	renderCart();
}

// A function to add an item to the cart
function addItemToCart(dessertId, quantity = 1) {
	const cart = getCart();

	// Check if the dessert is already in the cart
	// if it is update the quantity else add it in
	const foundDessert = cart.find((cartItem) => cartItem.dessertId === dessertId);
	if (foundDessert) {
		// Update the quantity
		const newCart = cart.map((cartItem) => {
			if (cartItem.dessertId === dessertId) {
				return {
					...cartItem,
					quantity: cartItem.quantity + quantity,
				};
			}
			return cartItem;
		});

		// Save the cart
		saveCart(newCart);
	} else {
		// Add the cart item
		const newCartItem = {
			id: Date.now(),
			quantity,
			dessertId,
		};
		const newCart = [newCartItem, ...cart];

		// Save the cart
		saveCart(newCart);
	}
}

// A function to remove an item from the cart
function removeItemFromCart(dessertId, quantity = 1) {
	const cart = getCart();

	// Check if the item is in the cart
	const foundDessert = cart.find((cartItem) => cartItem.dessertId === dessertId);
	if (!foundDessert) {
		window.alert('No dessert with the specified id was found');
		return;
	}

	// Get the new quantity
	const newQuantity = foundDessert.quantity - quantity;

	// if the new quantity is less than 1
	if (newQuantity < 1) {
		// Filter out the cart item involved
		const newCart = cart.filter((cartItem) => cartItem.dessertId !== dessertId);
		saveCart(newCart);
	} else {
		// Update the new cart quantity
		const newCart = cart.map((cartItem) => {
			if (cartItem.dessertId === dessertId) {
				return {
					...cartItem,
					quantity: newQuantity,
				};
			}
			return cartItem;
		});

		// Save the cart
		saveCart(newCart);
	}
}

// A function to render the confirmation modal
function renderConfirmationModal() {
	const cart = getCart();

	// Add the "show" class to the confirmation modal element
	confirmationModalElement.classList.add('show');

	// Get the cart total cart price
	const totalCartPrice = cart.reduce((acc, currentCartItem) => {
		const dessert = getDessertByID(currentCartItem.dessertId);
		const newAccValue = acc + dessert.price * currentCartItem.quantity;
		return newAccValue;
	}, 0);

	confirmationModalElement.innerHTML = `
		<div class="order-confirmation">
				<img class="order-confirmation-check" src="assets/images/icon-order-confirmed.svg" alt="" />
				<h1 class="order-confirmation-title">Order Confirmed</h1>
				<p class="order-confirmation-description">We hope you enjoy your food!</p>
				<div class="order-confirmed">
					<ul class="order-confirmation-items">
						${cart.map((cartItem) => {
							const dessert = getDessertByID(cartItem.dessertId);
							const totalPrice = dessert.price * cartItem.quantity;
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
												<span class="price">@ ${dessert.price.toFixed(2)}</span>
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
						<h1 class="order-total-value">$${totalCartPrice.toFixed(2)}</h1>
					</div>
					<!-- <a href="home.html" class="order-cta">Start New Order</a> -->
					<button onclick="checkout()" class="order-cta">Start New Order</button>
				</div>
			</div>
	`;
}

// A function to checkout the cart
function checkout() {
	// Clear the cart
	const newCart = [];
	saveCart(newCart);

	// Close the confirmation modal
	confirmationModalElement.classList.remove('show');
}
