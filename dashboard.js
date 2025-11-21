let salesToday = 0;
let items = 0;

function addSale() {
    let products = JSON.parse(localStorage.getItem("products") || "[]");

    if (products.length === 0) {
        alert("No products available!");
        return;
    }

    salesToday += products[0].price;
    items++;

    localStorage.setItem("salesToday", salesToday);

    document.getElementById("sales-today").textContent = salesToday + " QAR";
    document.getElementById("items-sold").textContent = items;
}

// chart
setTimeout(() => {
    const ctx = document.getElementById('chart');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Today'],
            datasets: [{
                label: 'Sales',
                data: [salesToday],
                borderWidth: 1
            }]
        }
    });
}, 500);
