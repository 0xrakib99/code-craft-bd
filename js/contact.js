
/* =========================================
   CODE CRAFT BD — CONTACT FORM
========================================= */

(() => {
    const contactForm = document.getElementById("contactForm");
    const formNote = document.getElementById("formNote");

    if (!contactForm) return;

    const recipient = "hello@codecraftbd@gmail.com";

    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);

        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const service = formData.get("service");
        const message = formData.get("message").trim();

        const subject = `Project Inquiry - ${service}`;

        const body = `
Hello Code Craft BD,

Name: ${name}
Email: ${email}
Service: ${service}

Message:
${message}

Thank you.
        `.trim();

        const mailtoURL =
            `mailto:${recipient}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        if (formNote) {
            formNote.textContent =
                "Opening your email application...";
        }

        window.location.href = mailtoURL;
    });
})();
