// Toggle active box and update summary lines
function toggleBox(clickedBox) {
  const boxes = Array.from(document.querySelectorAll(".box"));

  // If clicked box is currently active, remove all active states (collapse)
  const isActiveNow = clickedBox.classList.contains("active");
  boxes.forEach(b => b.classList.remove("active"));

  if (!isActiveNow) {
    // activate clicked box and update summary
    clickedBox.classList.add("active");
  }

  updateSummary();
}

function updateSummary() {
  const boxes = Array.from(document.querySelectorAll(".box"));
  const activeBox = boxes.find(b => b.classList.contains("active"));
  const freeDeliveryEl = document.getElementById("freeDelivery");
  const totalAmountEl = document.getElementById("totalAmount");

  if (!activeBox) {
    // nothing selected
    freeDeliveryEl.style.display = "none";
    totalAmountEl.textContent = "$0.00";
    return;
  }

  // parse price from data attribute (numbers)
  const priceVal = Number(activeBox.getAttribute("data-price") || 0);
  totalAmountEl.textContent = `$${priceVal.toFixed(2)}`;

  // Show free delivery if selected box is 2 Units or 3 Units (index 1 or 2)
  const activeIndex = boxes.indexOf(activeBox);
  if (activeIndex === 1 || activeIndex === 2) {
    freeDeliveryEl.style.display = "block";
  } else {
    freeDeliveryEl.style.display = "none";
  }
}

// initialize summary on page load
document.addEventListener("DOMContentLoaded", updateSummary);
