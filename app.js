const cartElement = document.querySelector('#cart');
const dessertsElement = document.querySelector('#products-list');
const orderConfirmationModalElement = document.querySelector('#order-confirmation-modal');

let cart = [];

// A function to render the products to the screen
function renderProducts() {
	const products = getProducts();
	const cart = getCart();

	const productElements = products.map((product) => {
		const cartProductItem = cart.find((item) => product.id === item.productId);
		const cartQuantity = cartProductItem?.quantity;

		return `
      <li class="product-item ${cartQuantity > 0 ? 'selected' : ''}">
        <div class="product-image">
          ${product.images.map((image) => `<img src="${image}" alt="X" />`).join('')}
        </div>

        ${
					cartQuantity > 0
						? `<div class="product-add-to-cart">
							<button onclick="removeItemsFromCart(${product.id})">
								<svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2">
									<path fill="currentColor" d="M0 .375h10v1.25H0V.375Z" />
								</svg>
							</button>
							<span class="product-quantity">${cartQuantity}</span>
							<button onclick="addItemToCart(${product.id})">
								<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
									<path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" />
								</svg>
							</button>
						</div>`
						: `<button onclick="addItemToCart(${product.id})" class="product-cta">
          <img src="assets/images/icon-add-to-cart.svg" alt="" />
          Add to Cart
        </button>`
				}

        <div class="product-info">
          <h6 class="product-category">${product.category}</h6>
          <h2 class="product-title">${product.title}</h2>
          <p class="product-price">$${product.price.toFixed(2)}</p>
        </div>
      </li>
    `;
	});

	// Convert the product elements to a single string
	const productElementsHTML = productElements.join('');

	// Render the HTML to the page
	dessertsElement.innerHTML = productElementsHTML;
}

// Call the renderProducts function
renderProducts();

// A function to render the cart items to the screen
function renderCart() {
	const cart = getCart();
	const cartQuantity = cart.reduce((acc, cartItem) => {
		return acc + cartItem.quantity;
	}, 0);
	const totalPrice = cart.reduce((acc, cartItem) => {
		const product = getProduct(cartItem.productId);
		if (product) {
			return acc + cartItem.quantity * product.price;
		}
		return acc;
	}, 0);

	if (cartQuantity < 1) {
		cartElement.classList.add('empty');
	} else {
		cartElement.classList.remove('empty');
	}

	cartElement.innerHTML = `
    <h1 class="cart-title">Your Cart (${cartQuantity})</h1>
      ${
				cartQuantity < 1
					? `
        <div class="cart-empty">
          <div class="cart-empty-image">
            <img src="assets/images/illustration-empty-cart.svg" alt="Cart Empty" />
          </div>
          <p class="cart-empty-text">Your added items will appear here</p>
        </div>
      `
					: `
        <div class="cart-order">
          <ul class="order-items">
            ${cart
							.map((cartItem) => {
								const product = getProduct(cartItem.productId);

								return `
                  <li class="order-item">
                  <div class="order-item-container">
                    <h6 class="order-item-title">${product?.title}</h6>
                    <div class="order-item-info">
                      <span class="quantity">${cartItem.quantity}x</span>
                      <span class="price">@ $${product?.price.toFixed(2)}</span>
                      <span class="total-price">$${(product?.price * cartItem.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                  <button onclick="removeItemsFromCart(${product.id}, ${cartItem.quantity})" class="order-item-cta">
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
            <h1 class="order-total-value">$${totalPrice.toFixed(2)}</h1>
          </div>

          <p class="carbon-neutral-delivery">
            <img src="assets/images/icon-carbon-neutral.svg" alt="" />
            <span>This is a <b>carbon-neutral</b> delivery</span>
          </p>

          <button onclick="confirmOrder()" class="order-cta">Confirm Order</button>
        </div>  
      `
			}      
  `;
}
renderCart();

// A function to confirm order
function confirmOrder() {
	const cart = getCart();

	const totalPrice = cart.reduce((acc, cartItem) => {
		const product = getProduct(cartItem.productId);
		if (product) {
			return acc + cartItem.quantity * product.price;
		}
		return acc;
	}, 0);

	orderConfirmationModalElement.innerHTML = `
    <div class="order-confirmation">
				<img class="order-confirmation-check" src="assets/images/icon-order-confirmed.svg" alt="✅" />

				<h1 class="order-confirmation-title">Order Confirmed</h1>

				<p class="order-confirmation-description">We hope you enjoy your food!</p>

				<div class="order-confirmed">
					<ul class="order-confirmation-items">
            ${cart
							.map((cartItem) => {
								const product = getProduct(cartItem.productId);

								return `
                <li class="order-confirmation-item">
                  <div class="order-confirmation-item-image">
                    <img src="${product?.thumbnail}" alt="X" />
                  </div>
                  <div class="order-confirmation-item-container">
                    <div class="order-confirmation-item-content">
                      <h6 class="order-item-title">${product?.title}</h6>
                      <div class="order-item-info">
                        <span class="quantity">${cartItem.quantity}x</span>
                        <span class="price">@ $${product?.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <div class="order-confirmation-item-total-price">
                      <span class="total-price">$${(product?.price * cartItem.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </li>
              `;
							})
							.join('')}
					</ul>
					<div class="order-total">
						<h5 class="order-total-title">Order Total</h5>
						<h1 class="order-total-value">$${totalPrice.toFixed(2)}</h1>
					</div>
				</div>

				<button onclick="startNewOrder()" class="order-cta">Start New Order</button>
			</div>
  `;

	orderConfirmationModalElement.classList.add('show');
}

// A function start a new order
function startNewOrder() {
	setCart([]);
	orderConfirmationModalElement.classList.remove('show');
}

// A function to add an item to the cart
function addItemToCart(productId) {
	let newCart = getCart();
	// Check if the product is already in the cart
	const cartItem = cart.find((item) => item.productId === productId);
	if (cartItem) {
		newCart = newCart.map((item) => {
			if (item.productId === productId) {
				return {
					...item,
					quantity: item.quantity + 1,
				};
			}
			return item;
		});
	} else {
		newCart.push({ productId, quantity: 1, id: new Date().getTime() });
	}

	setCart(newCart);
}

// A function to remove a number of items from the cart
function removeItemsFromCart(productId, quantityToRemove = 1) {
	let newCart = getCart();

	newCart = newCart
		.map((item) => {
			if (item.productId === productId) {
				return {
					...item,
					quantity: item.quantity - quantityToRemove,
				};
			}
			return item;
		})
		.filter((item) => item.quantity > 0);

	setCart(newCart);
}

// A function to get the cart items
function getCart() {
	return cart;
}

// A function to set the new cart items
function setCart(newCart) {
	cart = newCart;
	// Re-render the products and cart
	renderProducts();
	renderCart();

	return cart;
}

// A function to get a single product
function getProduct(productId) {
	const products = getProducts();
	const product = products.find((item) => item.id === productId);

	if (product) {
		return product;
	} else {
		window.alert('Product not found');
	}

	return null;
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
