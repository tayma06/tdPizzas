import pizzas from "./pizzas.mjs";
import prices from "./prices.mjs";
import { displayPizzas } from "./displayPizzas.mjs";

console.log("pizzas :", pizzas);
console.log("prices :", prices);

const root = document.querySelector("#pizza-table");
displayPizzas(root, pizzas);


  
