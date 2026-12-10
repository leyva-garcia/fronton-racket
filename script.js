// Automatically update the copyright year

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// Contact form (Web3Forms): submit without reloading the page

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const result = document.getElementById("contact-result");
    const submitButton = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const json = JSON.stringify(Object.fromEntries(new FormData(contactForm)));

        result.textContent = "Enviando…";
        submitButton.disabled = true;

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: json
            });

            const data = await response.json();

            if (response.ok && data.success) {
                result.textContent = "¡Gracias! Te responderemos pronto.";
                contactForm.reset();
            } else {
                result.textContent = "Hubo un error, intentá de nuevo o escribinos por WhatsApp.";
            }
        } catch (error) {
            result.textContent = "Hubo un error, intentá de nuevo o escribinos por WhatsApp.";
        } finally {
            submitButton.disabled = false;
        }
    });
}
