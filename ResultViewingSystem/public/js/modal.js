const fLoginBtn = document.querySelector("#flogin-btn")
const modalContainer  = document.querySelector(".facultyLoginModal")
const modalWrapper = document.querySelector(".modalWrapper");

fLoginBtn.addEventListener("click", () => {
    modalContainer.classList.toggle("showModal")
})

// Close modal when clicking outside the modalWrapper
modalContainer.addEventListener("click", (e) => {
  if (!modalWrapper.contains(e.target)) {
    modalContainer.classList.remove("showModal");
  }
});

// Close modal on pressing "Escape"
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modalContainer.classList.remove("showModal");
  }
});