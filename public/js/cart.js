
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartContainer = document.querySelector("#cart-container");

function displayCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<h3>Your cart is empty!</h3>";
        return;
    }

    cart.forEach((product, index) => {
        let productTotal = product.price * product.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${product.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <p>Subtotal: ₹${productTotal}</p>

                <button onclick="removeProduct(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    let grandTotal = cart.reduce((total, product) => {
        return total + product.price * product.quantity;
    }, 0);

    cartContainer.innerHTML += `
    <div class="cart-total">
        <h2>Grand Total: ₹${grandTotal}</h2>
        <button onclick="checkout()">Proceed to Checkout</button>
    </div>
`;
}


function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

   window.location.href = "/checkout";
}

function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function removeProduct(index) {
    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

displayCart();
