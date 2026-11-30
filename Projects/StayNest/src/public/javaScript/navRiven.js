const categoryBtn = document.getElementById("categoryBtn");
const btns = document.querySelectorAll("[data-category]");

categoryBtn.addEventListener("click", (e) => {
    const clickedBtn = e.target.closest("[data-category]");
    if (!clickedBtn) return;

    // Unselect All buttons
    btns.forEach((btn) => btn.classList.remove("active"));

    // Select btn
    clickedBtn.classList.add("active");
});
