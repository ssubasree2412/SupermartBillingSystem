const PRODUCT_API = "https://localhost:44377/api/Products";
const BILL_API = "https://localhost:44377/api/Bills";

// =========================
// LOAD DASHBOARD DATA
// =========================
async function loadDashboard() {

    try {

        // PRODUCTS
        const pRes = await fetch(PRODUCT_API);
        const products = await pRes.json();
        document.getElementById("totalProducts").innerText = products.length;

        // BILLS
        const bRes = await fetch(BILL_API);
        const bills = await bRes.json();
        document.getElementById("totalBills").innerText = bills.length;

        // TOTAL REVENUE
        let totalRevenue = 0;

        bills.forEach(b => {
            totalRevenue += b.total;
        });

        document.getElementById("totalRevenue").innerText = "₹ " + totalRevenue;

        // TODAY SALES (optional simple version)
        let today = new Date().toDateString();
        let todaySales = 0;

        bills.forEach(b => {
            let billDate = new Date(b.date).toDateString();
            if (billDate === today) {
                todaySales += b.total;
            }
        });

        document.getElementById("todaySales").innerText = "₹ " + todaySales;

    }
    catch (error) {
        console.error("Dashboard error:", error);
    }
}

// =========================
// SHOW LOGGED USER
// =========================
function showUser() {

    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (user) {
        document.getElementById("loggedUser").innerText = user.username || "User";
    }
}

// INIT
window.onload = function () {
    loadDashboard();
    showUser();
};