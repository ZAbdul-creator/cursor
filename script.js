<script>
function Card(title, price, features) {
  const card = document.createElement("div");
  card.className = "pricing";

  card.innerHTML = `
    <h2 class="title">${title}</h2>
    <p class="price">${price}</p>
    <ul class="features">
      ${features.map(item => `<li>${item}</li>`).join("")}
    </ul>
    <button class="btn">Start Trial</button>
  `;

  return card;
}

// Usage
const container = document.getElementById("cards-container");

container.appendChild(
  Card("Basic Plan", "$9.99 / month", [
    "1 GB Storage",
    "Basic Support",
    "All Core Features"
  ])
);

container.appendChild(
  Card("Pro Plan", "$19.99 / month", [
    "10 GB Storage",
    "Priority Support",
    "Advanced Features"
  ])
);
</script>
