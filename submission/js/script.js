console.log("JS is connected");

let items = JSON.parse(localStorage.getItem("items")) || [
  { name: "Individual Training" },
  { name: "Team Training" },
  { name: "Fitness Coaching" }
];

const container = document.getElementById("itemsContainer");


function renderItems() {
  container.innerHTML = "";

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <h3>${item.name}</h3>
      <button class="removeBtn" data-index="${index}">Remove</button>
    `;

    container.appendChild(div);
  });
}

function saveItems() {
  localStorage.setItem("items", JSON.stringify(items));
}

renderItems();

const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", () => {
  const value = input.value;

  if (value.trim() === "") {
    alert("Please enter a service");
    return;
  }

  items.push({ name: value });

  saveItems();      
  renderItems();    

  input.value = "";
});


container.addEventListener("click", (e) => {
  if (e.target.classList.contains("removeBtn")) {
    const index = e.target.getAttribute("data-index");

    items.splice(index, 1);

    saveItems();      
    renderItems();    
  }
  const bannerContainer = document.getElementById("bannerContainer");
const bannerText = document.getElementById("bannerText");

bannerContainer.addEventListener("click", () => {
  bannerText.classList.toggle("hidden");
});
});