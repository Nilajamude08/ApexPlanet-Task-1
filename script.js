// GET ELEMENTS

const helloBtn = document.getElementById("helloBtn");

const helloModal = document.getElementById("helloModal");

const closeModal = document.getElementById("closeModal");

const modalOkay = document.getElementById("modalOkay");


// OPEN POPUP

helloBtn.addEventListener("click", function () {
    alert("Thank you for visiting my portfolio!");
    helloModal.classList.add("show");
});


// CLOSE POPUP

closeModal.addEventListener("click", function () {
    helloModal.classList.remove("show");
});

modalOkay.addEventListener("click", function () {
    helloModal.classList.remove("show");
});


// CLOSE WHEN CLICKING OUTSIDE

helloModal.addEventListener("click", function (event) {

    if (event.target === helloModal) {
        helloModal.classList.remove("show");
    }

});


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        helloModal.classList.remove("show");
    }

});


// SMOOTH NAVIGATION

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});