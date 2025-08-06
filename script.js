const themeBtn = document.querySelector(".theme-btn");
const body = document.querySelector("body");

function changeTheme() {
    body.classList.toggle("dark-theme");
};

themeBtn.addEventListener("click", () => {
    changeTheme();
});