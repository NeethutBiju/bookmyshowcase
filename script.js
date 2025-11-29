document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");
  const eventSelect = document.getElementById("event");
  const ticketsInput = document.getElementById("tickets");

  const prices = { Music: 999, Stand_up: 499, Theatre: 799 };

  // Save details before redirect
  form.addEventListener("submit", () => {
    const name = document.getElementById("name").value;
    const eventType = eventSelect.value;
    const tickets = parseInt(ticketsInput.value) || 0;
    const cost = prices[eventType] * tickets;

    localStorage.setItem("bookingName", name);
    localStorage.setItem("bookingEvent", eventType);
    localStorage.setItem("bookingTickets", tickets);
    localStorage.setItem("bookingCost", cost);
  });
});