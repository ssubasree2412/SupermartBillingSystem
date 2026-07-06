const API_URL = "https://localhost:44377/api/Products";

let editId = null;

// =========================
// LOAD PRODUCTS
// =========================
async function displayProducts() {

    const response = await fetch(API_URL);
    const products = await response.json();

    let table = document.getElementById("productTable");
    table.innerHTML = "";

    products.forEach(product => {

        table.innerHTML += `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>₹${product.price}</td>
            <td>${product.stock}</td>
            <td>
                <button class="btn btn-warning btn-sm me-2"
                    onclick="editProduct(${product.id}, '${product.name}', ${product.price}, ${product.stock})">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm"
                    onclick="deleteProduct(${product.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}

// =========================
// ADD / UPDATE PRODUCT
// =========================
async function addProduct() {

    let name = document.getElementById("productName").value;
    let price = document.getElementById("price").value;
    let stock = document.getElementById("stock").value;

    let product = {
        name: name,
        price: parseFloat(price),
        stock: parseInt(stock)
    };

    if (!name || !price || !stock) {
        alert("Please fill all fields");
        return;
    }

    // UPDATE
    if (editId != null) {

        await fetch(`${API_URL}/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        alert("Product Updated!");
        editId = null;
        document.getElementById("saveBtn").innerHTML =
            '<i class="bi bi-plus-circle"></i> Add';

    }
    // ADD
    else {

        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        alert("Product Added!");
    }

    clearForm();
    displayProducts();
}

// =========================
// EDIT PRODUCT
// =========================
function editProduct(id, name, price, stock) {

    editId = id;

    document.getElementById("productName").value = name;
    document.getElementById("price").value = price;
    document.getElementById("stock").value = stock;

    document.getElementById("saveBtn").innerHTML =
        '<i class="bi bi-pencil-square"></i> Update';
}

// =========================
// DELETE PRODUCT
// =========================
async function deleteProduct(id) {

    if (!confirm("Delete this product?")) return;

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    alert("Product Deleted!");
    displayProducts();
}

// =========================
// SEARCH
// =========================
function searchProduct() {

    let search = document.getElementById("searchProduct").value.toLowerCase();
    let rows = document.querySelectorAll("#productTable tr");

    rows.forEach(row => {
        row.style.display =
            row.innerText.toLowerCase().includes(search)
                ? ""
                : "none";
    });
}

// =========================
// CLEAR FORM
// =========================
function clearForm() {

    document.getElementById("productName").value = "";
    document.getElementById("price").value = "";
    document.getElementById("stock").value = "";
}

// LOAD ON START
window.onload = displayProducts;