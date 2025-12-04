const items = ["Khachapuri", "Satsivi", "Khinkali", "Fries", "Lobiani"];

const content = document.getElementById("content");
const ul = document.createElement("ul");
content.appendChild(ul);

items.forEach((item) => {
  const li = document.createElement("li");
  const button = "<button id=`btn-${item}`>x</button>";
  const newLi = ul.appendChild(li);
  newLi.innerHTML = item + " " + button;
  const btn = document.getElementById(`btn-${item}`);
});
