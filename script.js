function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting my portfolio! I am excited to learn and build new projects.";
}

// Change heading when clicked
const heading = document.querySelector("#home h2");

heading.addEventListener("click", function() {
    heading.style.color = "#2563eb";
});

// Display a welcome message in the console
console.log("Welcome to my Student Portfolio!");
