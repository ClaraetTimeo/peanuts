
const menuButton = document.getElementById("menuButton");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuButton.textContent = isOpen ? "Fermer" : "Menu";
});
