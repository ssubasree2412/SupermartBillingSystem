const PRODUCT_API = "https://localhost:44377/api/Products";

let products = [];
let billItems = [];
let grandTotal = 0;

// =======================
// Load Products
// =======================
async function loadProducts() {

    try {

        const response = await fetch(PRODUCT_API);

        if (!response.ok) {
            alert("Cannot load products.");
            return;
        }

        products = await response.json();

        let productSelect = document.getElementById("product");

        productSelect.innerHTML = "<option value=''>Select Product</option>";

        products.forEach(p => {

            productSelect.innerHTML += `
                <option value="${p.id}">
                    ${p.name}
                </option>
            `;
        });

    }
    catch (err) {

        console.error(err);
        alert("Backend API not running.");

    }

}

// =======================
// Product Changed
// =======================
document.getElementById("product").addEventListener("change", function () {

    let id = parseInt(this.value);

    let product = products.find(x => x.id === id);

    if (product) {

        document.getElementById("price").value = product.price;

        calculateTotal();

    }

});

// =======================
// Qty Changed
// =======================
document.getElementById("qty").addEventListener("keyup", calculateTotal);
document.getElementById("qty").addEventListener("change", calculateTotal);

function calculateTotal() {

    let price = Number(document.getElementById("price").value);

    let qty = Number(document.getElementById("qty").value);

    document.getElementById("total").value = price * qty;

}

// =======================
// Add Item
// =======================
function addItem() {

    let productId = parseInt(document.getElementById("product").value);

    let qty = Number(document.getElementById("qty").value);

    if (!productId || qty <= 0) {

        alert("Select product and enter quantity.");

        return;

    }

    let product = products.find(x => x.id === productId);

    let total = product.price * qty;

    billItems.push({

        productId: product.id,
        productName: product.name,
        price: product.price,
        qty: qty,
        total: total

    });

    let table = document.getElementById("billTable");

    table.innerHTML += `

    <tr>

        <td>${product.name}</td>

        <td>₹${product.price}</td>

        <td>${qty}</td>

        <td>₹${total}</td>

    </tr>

    `;

    grandTotal += total;

    document.getElementById("grandTotal").innerText = grandTotal;

    document.getElementById("qty").value = "";
    document.getElementById("total").value = "";

}

// =======================
// Save Bill
// =======================
function saveBill() {

    if (billItems.length == 0) {

        alert("No products added.");

        return;

    }

    let bill = {

        customerName: document.getElementById("customerName").value,

        mobile: document.getElementById("mobile").value,

        age: document.getElementById("age").value,

        paymentMethod: document.getElementById("paymentMethod").value,

        items: billItems,

        grandTotal: grandTotal,

        billDate: new Date()

    };

    let bills = JSON.parse(localStorage.getItem("Bills")) || [];

    bills.push(bill);

    localStorage.setItem("Bills", JSON.stringify(bills));

    alert("Bill Saved Successfully.");

    printBill();

    clearBill();

}

// =======================
// Clear
// =======================
function clearBill() {

    document.getElementById("customerName").value = "";

    document.getElementById("mobile").value = "";

    document.getElementById("age").value = "";

    document.getElementById("qty").value = "";

    document.getElementById("price").value = "";

    document.getElementById("total").value = "";

    document.getElementById("billTable").innerHTML = "";

    document.getElementById("grandTotal").innerText = "0";

    grandTotal = 0;

    billItems = [];

}

// =======================
// Print Bill
// =======================
function printBill() {

    let customerName = document.getElementById("customerName").value;

    let mobile = document.getElementById("mobile").value;

    let paymentMethod = document.getElementById("paymentMethod").value;

    let invoice = window.open("", "", "width=900,height=700");

    invoice.document.write(`

    <html>

    <head>

    <title>NEXVORA Invoice</title>

    <style>

    body{
        font-family:Arial;
        padding:20px;
    }

    table{
        width:100%;
        border-collapse:collapse;
        margin-top:20px;
    }

    th,td{
        border:1px solid black;
        padding:10px;
        text-align:center;
    }

    h2{
        text-align:center;
    }

    </style>

    </head>

    <body>

    <h2>NEXVORA BILLING SYSTEM</h2>

    <hr>

    <p><b>Customer :</b> ${customerName}</p>

    <p><b>Mobile :</b> ${mobile}</p>

    <p><b>Payment :</b> ${paymentMethod}</p>

    <table>

    <tr>

    <th>Product</th>

    <th>Price</th>

    <th>Qty</th>

    <th>Total</th>

    </tr>

    ${billItems.map(item=>`

    <tr>

    <td>${item.productName}</td>

    <td>${item.price}</td>

    <td>${item.qty}</td>

    <td>${item.total}</td>

    </tr>

    `).join("")}

    </table>

    <h2 style="text-align:right">

    Grand Total : ₹${grandTotal}

    </h2>

    <script>

    window.print();

    </script>

    </body>

    </html>

    `);

    invoice.document.close();

}

// =======================
// Start
// =======================
window.onload = loadProducts;