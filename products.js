let products = JSON.parse(localStorage.getItem("products") || "[]");

function addProduct() {
  let name = document.getElementById("pname").value;
  let qty = Number(document.getElementById("pqty").value);
  let price = Number(document.getElementById("pprice").value);

  products.push({name, qty, price});
  localStorage.setItem("products", JSON.stringify(products));
  loadProducts();
}

function deleteProduct(index) {
  products.splice(index,1);
  localStorage.setItem("products", JSON.stringify(products));
  loadProducts();
}

function loadProducts() {
  let container = document.getElementById("products-container");
  container.innerHTML = "";

  products.forEach((p,index) => {
    let card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <strong>${p.name}</strong><br>
        Qty: ${p.qty} | Price: ${p.price} QAR
      </div>
      <button onclick="deleteProduct(${index})">Delete</button>
    `;
    container.appendChild(card);
  });
}

loadProducts();
