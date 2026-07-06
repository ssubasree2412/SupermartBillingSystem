// ==========================================
// NEXVORA Billing Management System
// Sales History
// ==========================================

// Load Sales Data
let sales = JSON.parse(localStorage.getItem("sales")) || [];

// Get Table Body
let table = document.getElementById("salesTable");

// Clear Existing Data
table.innerHTML = "";

// No Sales Found
if (sales.length === 0) {

    table.innerHTML = `
        <tr>
            <td colspan="7" class="text-center text-danger fw-bold">
                No Sales Records Found
            </td>
        </tr>
    `;

}

// Display Sales
else {

    sales.forEach((sale) => {

        table.innerHTML += `

        <tr>

            <td>${sale.billId}</td>

            <td>${sale.customerName}</td>

            <td>${sale.mobile}</td>

            <td>${sale.age}</td>

            <td>₹${sale.grandTotal}</td>

            <td>
                <span class="badge bg-success">
                    ${sale.paymentMethod}
                </span>
            </td>

            <td>${sale.date}</td>

        </tr>

        `;

    });

}