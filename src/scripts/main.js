import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../styles/main.css";

const contactForm = document.querySelector(".needs-validation");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            event.preventDefault();
        }

        contactForm.classList.add("was-validated");
    });
}
