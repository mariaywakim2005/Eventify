console.log("booking.js is running");
const event = JSON.parse(localStorage.getItem("selectedEvent"));

const list = document.querySelector(".list");
const ticketEl = document.getElementById("ticketPrice");
const feesEl = document.getElementById("fees");
const totalEl = document.getElementById("total");

console.log("EVENT FROM STORAGE:", event);


if (!event) {
  console.error("No event found in localStorage");
  if (list) list.innerHTML = "<p>No event selected.</p>";
}

let quantity = 1;
const feePerTicket = 5;

function renderBooking() {

  if (!event || !list) return;

  const basePrice = event.price;

  const ticketTotal = basePrice * quantity;
  const feesTotal = feePerTicket;
  const total = ticketTotal + feesTotal;

  list.innerHTML = `
    <div class="item">
      <img src="${event.image}" width="80">

      <div class="info">
        <div class="name">${event.title}</div>

        <div class="price">
          $${basePrice} × ${quantity} = $${ticketTotal}
        </div>

        <div class="qty">
          <button class="minus">−</button>
          <span>${quantity}</span>
          <button class="plus">+</button>
        </div>
      </div>
    </div>
  `;

  if (ticketEl) ticketEl.innerText = `$${ticketTotal}`;
  if (feesEl) feesEl.innerText = `$${feesTotal}`;
  if (totalEl) totalEl.innerText = `$${total}`;
}

document.addEventListener("click", (e) => {

  if (e.target.classList.contains("plus")) {
    quantity++;
    renderBooking();
  }

  if (e.target.classList.contains("minus")) {
    if (quantity > 1) {
      quantity--;
      renderBooking();
    }
  }
});

renderBooking();