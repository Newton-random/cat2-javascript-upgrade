console.log("JS is connected");
const items = [
  { name: "Individual Training" },
  { name: "Team Training" },
  { name: "Fitness Coaching" }
];

const container = document.getElementById("itemsContainer");

function renderItems() {
  container.innerHTML = ""; // clears before rendering

  items.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <h3>${item.name}</h3>
    `;

    container.appendChild(div);
  });
}

renderItems();


const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", () => {
  const value = input.value;

  // validation
  if (value.trim() === "") {
    alert("Please enter a service");
    return;
  }

  items.push({ name: value });

  renderItems();

  input.value = "";
});
container.addEventListener("click", (e) => {
  if (e.target.classList.contains("removeBtn")) {
    const index = e.target.getAttribute("data-index");
    items.splice(index, 1);
    renderItems();
  }
});