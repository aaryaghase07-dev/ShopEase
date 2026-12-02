
const addToCartBtn = document.querySelector("#addToCart");

addToCartBtn.addEventListener("click", () => {

    // Get product details
    const productId = addToCartBtn.dataset.id;
    const productName = addToCartBtn.dataset.name;
    const productPrice = Number(addToCartBtn.dataset.price);

    // Get selected quantity
    const quantity = Number(document.querySelector("#quantity").value);

    if (quantity < 1 || !Number.isInteger(quantity)) {
        alert("Please enter a valid quantity");
        return;
    }

    // Get existing cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check whether product already exists
    let existingProduct = cart.find(
        (item) => item.id == productId
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: quantity
        });
    }

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart successfully!");
});
