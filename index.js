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
