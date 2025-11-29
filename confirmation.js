document.addEventListener("DOMContentLoaded", () => {
  const name = localStorage.getItem("bookingName");
  const event = localStorage.getItem("bookingEvent");
  const tickets = localStorage.getItem("bookingTickets");
  const cost = localStorage.getItem("bookingCost");

  const shows = { Music: "Music Concert", Stand_up: "Stand-up Comedy", Theatre: "Drama / Theatre" };

  document.getElementById("confName").textContent = name || "N/A";
  document.getElementById("confEvent").textContent = shows[event] || "N/A";
  document.getElementById("confTickets").textContent = tickets || "0";
  document.getElementById("confCost").textContent = cost || "0";

  localStorage.clear();
});