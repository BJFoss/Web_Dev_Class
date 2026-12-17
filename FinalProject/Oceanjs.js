
const newsletterForm = document.getElementById("NewsletterForm");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const firstName = document.getElementById("FirstName").value.trim();
    const lastName = document.getElementById("LastName").value.trim();
    const email = document.getElementById("Email").value.trim();
    const message = document.getElementById("NewsletterMessage");

    if (firstName === "" || lastName === "" || email === "") {
        message.textContent = "Please complete all fields.";
        return;
    }

    if (!document.getElementById("Consent").checked) {
        message.textContent = "Please agree to receive updates.";
        return;
    }

    message.textContent = "Thank you, " + firstName +
        "! You have successfully signed up for our newsletter.";

    newsletterForm.reset();
});

newsletterForm.addEventListener("reset", function() {
    document.getElementById("NewsletterMessage").textContent = "";
});
