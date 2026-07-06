// Get Last Bill
const bill = JSON.parse(localStorage.getItem("lastBill"));

if (!bill) {
    alert("No bill found!");
    window.location.href = "billing.html";
}

// ===============================
// Customer Details
// ===============================
document.getElementById("customerName").textContent = bill.customerName;
document.getElementById("customerMobile").textContent = bill.mobile;
document.getElementById("customerAge").textContent = bill.age || "N/A";
document.getElementById("paymentMethod").textContent = bill.paymentMethod;

// ===============================
// Invoice Number
// ===============================
let invoiceNo = localStorage.getItem("invoiceNo");

if (!invoiceNo) {
    invoiceNo = "INV" + Date.now();
    localStorage.setItem("invoiceNo", invoiceNo);
}

document.getElementById("invoiceNo").textContent = invoiceNo;

// ===============================
// Date & Time
// ===============================
const now = new Date();

const options = {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
};

document.getElementById("invoiceDate").textContent =
    now.toLocaleString("en-IN", options);

// ===============================
// Load Invoice Items
// ===============================
const table = document.getElementById("invoiceItems");

let grandTotal = 0;

bill.items.forEach((item, index) => {

    grandTotal += Number(item.total);

    table.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.productName}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>${item.qty}</td>
            <td>₹${item.total.toFixed(2)}</td>
        </tr>
    `;
});

// ===============================
// Grand Total
// ===============================
document.getElementById("grandTotal").textContent =
    grandTotal.toFixed(2);