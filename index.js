const items = ["Khachapuri", "Satsivi", "Khinkali", "Fries", "Lobiani"];

const content = document.getElementById("content");
const ul = document.createElement("ul");
content.appendChild(ul);

items.forEach((item) => {
  const li = document.createElement("li");
  li.id = `li-${item}`;
  const btn = document.createElement("button");
  btn.id = `btn-${item}`;
  btn.style.margin = "4px";
  ul.appendChild(li).innerHTML = item;
  li.appendChild(btn).textContent = "X";
  btn.addEventListener("click", () => {
    li.style.display = "none";
  });
});

const products = [
  { name: "Laptop", price: 2500 },
  { name: "Mouse", price: 50 },
  { name: "Keyboard", price: 150 },
  { name: "Monitor", price: 900 },
];
const productsNode = document.getElementById("products");
const productsDOMList = products.map((product) => {
  const div = document.createElement("div");
  div.setAttribute("class", "card");
  const title = document.createElement("h3");
  title.textContent = product.name;
  const price = document.createElement("p");
  price.textContent = "Price: $" + product.price;
  div.appendChild(title);
  div.appendChild(price);
  return div;
});

productsDOMList.forEach((el) => {
  productsNode.appendChild(el);
});
