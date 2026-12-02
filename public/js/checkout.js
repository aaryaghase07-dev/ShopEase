
let checkoutForm = document.querySelector("#checkoutForm");

checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Get customer details
    let customer = {
        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        phone: document.querySelector("#phone").value,
        address: document.querySelector("#address").value
    };

    // Get cart products
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Calculate total
    let total = cart.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);

    // Create order
    let order = {
    customer: customer,
    products: cart,
    total: total,
    orderDate: new Date().toLocaleString(),
    status: "Placed"
};
    // Save order
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    // Save customer details
    localStorage.setItem("customer", JSON.stringify(customer));

    // Display order summary
    let summary = document.querySelector("#order-summary");

    summary.innerHTML = `
        <h2>Order Summary</h2>
        <h3>Customer: ${customer.name}</h3>
        <p>Address: ${customer.address}</p>
        <hr>
        ${cart.map(product => `
            <p>${product.name} × ${product.quantity} — ₹${product.price * product.quantity}</p>
        `).join("")}
        <h3>Grand Total: ₹${total}</h3>
        <h2>Order Placed Successfully!</h2>
    `;

    // Clear cart
    localStorage.removeItem("cart");

    alert("Your order has been placed successfully!");
});
