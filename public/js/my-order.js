
let orders = JSON.parse(localStorage.getItem("orders")) || [];

let ordersContainer = document.querySelector("#orders-container");

function displayOrders() {
    ordersContainer.innerHTML = "";

    if (orders.length === 0) {
        ordersContainer.innerHTML = "<h3>No orders found!</h3>";
        return;
    }

    orders.forEach((order, index) => {
        ordersContainer.innerHTML += `
            <div class="order-card">
                <h2>Order #${index + 1}</h2>

                <h3>Customer Details</h3>
                <p>Name: ${order.customer.name}</p>
                <p>Email: ${order.customer.email}</p>
                <p>Phone: ${order.customer.phone}</p>
                <p>Address: ${order.customer.address}</p>

                <h3>Ordered Products</h3>

                ${order.products.map(product => `
                    <p>
                        ${product.name} × ${product.quantity}
                        — ₹${product.price * product.quantity}
                    </p>
                `).join("")}

                <h3>Grand Total: ₹${order.total}</h3>
                <p>Order Date: ${order.orderDate}</p>
                <p class="order-status">
    Order Status: ${order.status || "Placed"}
</p>

                <button onclick="cancelOrder(${index})">
                    Cancel Order
                </button>
            </div>
        `;
    });
}

function cancelOrder(index) {
    let confirmation = confirm("Are you sure you want to cancel this order?");

    if (confirmation) {
        orders.splice(index, 1);

        localStorage.setItem("orders", JSON.stringify(orders));

        displayOrders();

        alert("Order cancelled successfully!");
    }
}

displayOrders();
