function changeMainImage(src) {
  document.getElementById("mainImage").src = src;
}

// Add click functionality to detail sections
document.querySelectorAll(".detail-header").forEach((header) => {
  header.addEventListener("click", function () {
    const icon = this.querySelector(".plus-icon");
    if (icon.textContent === "+") {
      icon.textContent = "−";
    } else {
      icon.textContent = "+";
    }
  });
});

// Add size selector functionality
document
  .querySelector(".size-dropdown")
  .addEventListener("change", function () {
    if (this.value !== "Select your size") {
      this.style.color = "#333";
    }
  });
