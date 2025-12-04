const items = ["Khachapuri", "Satsivi", "Khinkali", "Fries", "Lobiani"];

const content = document.getElementById("content");
const ul = document.createElement("ul");
content.appendChild(ul);

items.forEach((item) => {
  const li = document.createElement("li");
  const newLi = ul.appendChild(li);
  newLi.innerHTML = item;
});
