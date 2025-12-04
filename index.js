const items = ["Khachapuri", "Satsivi", "Khinkali", "Fries", "Lobiani"];

const content = document.getElementById("content");
const ul = document.createElement("ul");
content.appendChild(ul);

items.forEach((item) => {
  const li = document.createElement("li");
  li.id = `li-${item}`;
  const btn = document.createElement("button");
  btn.id = `btn-${item}`;
  ul.appendChild(li).innerHTML = item;

  ul.appendChild(btn).textContent = "X";
});
