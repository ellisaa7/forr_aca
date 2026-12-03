const opening = document.getElementById("opening");
const letter = document.getElementById("letter");
const openButton = document.getElementById("openButton");
const backButton = document.getElementById("backButton");

openButton.addEventListener("click", function() {
    opening.classList.add("hidden");
    letter.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

backButton.addEventListener("click", function() {
    letter.classList.add("hidden");
    opening.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});