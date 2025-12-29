// Product object using literal notation
const product = {
    name: "Laptop",
    price: 55000,
    stock: 10,

    // Method to update stock
    updateStock(quantity) {
        if (quantity > 0) {
            this.stock += quantity;
            document.getElementById("pstock").innerText = this.stock;
        }
    },

    // Method to calculate total price
    calculate(quantity) {
        if (quantity <= this.stock) {
            return this.price * quantity;
        } else {
            return "Not enough stock available";
        }
    }
};

// Display product details on page load
document.getElementById("pname").innerText = product.name;
document.getElementById("pprice").innerText = product.price;
document.getElementById("pstock").innerText = product.stock;

// Calculate total price
function calculateTotal() {
    let qty = Number(document.getElementById("quantity").value);
    let result = product.calculate(qty);
    document.getElementById("result").innerText = "Total Amount: ₹" + result;
}

// Add stock
function addStock() {
    let qty = Number(document.getElementById("quantity").value);
    product.updateStock(qty);
    document.getElementById("result").innerText = "Stock updated successfully!";
}

// Object destructuring
const { name, price, stock } = product;
console.log("Destructured:", name, price, stock);

// JSON conversion
const productJSON = JSON.stringify(product);
console.log("JSON Format:", productJSON);

const productObject = JSON.parse(productJSON);
console.log("Back to Object:", productObject);
