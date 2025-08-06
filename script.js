const themeBtn = document.querySelector(".theme-btn");
const body = document.querySelector("body");

function changeTheme() {
    body.classList.toggle("dark-theme");
};

themeBtn.addEventListener("click", () => {
    changeTheme();
});

addEventListener("keydown", (events) => {
    if (events.key === "F2") changeTheme();
});