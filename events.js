document.addEventListener("DOMContentLoaded", () => {

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".register-btn");
    if (!btn) return;

    const box = btn.closest(".box");
    if (!box) return;

    const selectedEvent = {
      id: box.dataset.id,
      title: box.querySelector("h3").textContent,
      price: parseFloat(box.querySelector("span").textContent.replace("$", "")),
      image: box.querySelector("img").src
    };

    console.log("Saving event:", selectedEvent);

    localStorage.setItem("selectedEvent", JSON.stringify(selectedEvent));

    // small delay ensures storage writes before navigation
    setTimeout(() => {
      window.location.href = "booking.html";
    }, 50);
  });

});