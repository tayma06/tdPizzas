const cart = [];
import prices , { computePrice } from "./prices.mjs";
export function displayPizzas(container, pizzas) {
  container.innerHTML = ""; 

  const table = document.createElement("table");
  table.classList.add("table", "table-striped", "table-bordered");

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  const thName = document.createElement("th");
  thName.textContent = "Nom";
  headerRow.appendChild(thName);

  const thIng = document.createElement("th");
  thIng.textContent = "Ingrédients";
  headerRow.appendChild(thIng);

  const thPrice = document.createElement("th");
  thPrice.textContent = "Prix";
  headerRow.appendChild(thPrice);

  const thOrder = document.createElement("th");
  thOrder.textContent = "Commander";
  headerRow.appendChild(thOrder);

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  pizzas.forEach(p => {
    const row = document.createElement("tr");

  
    const tdName = document.createElement("td");
    tdName.textContent = p.name;
    
    const tdIng = document.createElement("td");
    tdIng.textContent = p.ingredients.join(", ");
    
    const tdPrix = document.createElement("td");
    
    const total = computePrice(p.ingredients, prices);
    tdPrix.textContent = `${total} €`;

    const tdOrder = document.createElement("td");
    const orderButton = document.createElement("button");
    orderButton.classList.add("btn", "btn-primary");
    orderButton.textContent = "Ajouter 🛒";
    orderButton.addEventListener("click", () => {
      cart.push(p);
      displayCart();
    });
    tdOrder.appendChild(orderButton);
    

    row.appendChild(tdName);
    row.appendChild(tdIng);
    row.appendChild(tdPrix);
    row.appendChild(tdOrder);


    tbody.appendChild(row);
  });
    table.appendChild(tbody);
  container.appendChild(table);
}

function displayCart() {
  const cartContainer = document.querySelector("#cart-table");
  cartContainer.innerHTML = "";

  const table = document.createElement("table");
  table.classList.add("table", "table-striped", "table-bordered");

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  const thName = document.createElement("th");
  thName.textContent = "Pizza";
  headerRow.appendChild(thName);

  const thPrice = document.createElement("th");
  thPrice.textContent = "Prix";
  headerRow.appendChild(thPrice);

  const thRemove = document.createElement("th");
  thRemove.textContent = "Supprimer";
  headerRow.appendChild(thRemove);

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  let total = 0;

  cart.forEach((p, index) => {
    const row = document.createElement("tr");

    const tdName = document.createElement("td");
    tdName.textContent = p.name;

    const tdPrice = document.createElement("td");
    const pizzaPrice = computePrice(p.ingredients, prices);
    tdPrice.textContent = pizzaPrice + " €";
    total += pizzaPrice;

    const tdRemove = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.classList.add("btn", "btn-danger");
    removeBtn.textContent = "✖";
    removeBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      displayCart(); // refresh
    });
    tdRemove.appendChild(removeBtn);

    row.appendChild(tdName);
    row.appendChild(tdPrice);
    row.appendChild(tdRemove);

    tbody.appendChild(row);
  });

  table.appendChild(tbody);

  // ➜ Ligne TOTAL
  const tfoot = document.createElement("tfoot");
  const totalRow = document.createElement("tr");

  const tdLabel = document.createElement("td");
  tdLabel.textContent = "Total";
  tdLabel.classList.add("font-weight-bold");

  const tdTotal = document.createElement("td");
  tdTotal.textContent = total + " €";
  tdTotal.classList.add("font-weight-bold");

  const tdEmpty = document.createElement("td"); // colonne vide

  totalRow.appendChild(tdLabel);
  totalRow.appendChild(tdTotal);
  totalRow.appendChild(tdEmpty);

  tfoot.appendChild(totalRow);
  table.appendChild(tfoot);

  cartContainer.appendChild(table);
}




