const API_URL = "https://localhost:44377/api/Bills";

// =========================
// LOAD BILL HISTORY
// =========================
async function loadBills() {

    const response = await fetch(API_URL);
    const bills = await response.json();

    let table = document.getElementById("billHistoryTable");
    table.innerHTML = "";

    bills.forEach(bill => {

        table.innerHTML += `
        <tr>
            <td>${bill.id}</td>
            <td>${bill.customerName}</td>
            <td>${bill.mobile}</td>
            <td>₹${bill.total}</td>
            <td>${bill.paymentMethod}</td>
            <td>${new Date(bill.date).toLocaleString()}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteBill(${bill.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}

// =========================
// DELETE BILL
// =========================
async function deleteBill(id) {

    if (!confirm("Delete this bill?")) return;

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    alert("Bill Deleted!");
    loadBills();
}

// Load on page open
window.onload = loadBills;