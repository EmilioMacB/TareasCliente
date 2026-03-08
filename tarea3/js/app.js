document.addEventListener('DOMContentLoaded', () => {
    // Actualizar el año dinámicamente en el footer
    const yearSpan = document.getElementById('current-year') || document.getElementById('current-year-contact');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Validación básica del formulario accesible
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            let isValid = true;
            const email = document.getElementById('email');
            const errorEmail = document.getElementById('error-email');

            // Ejemplo simple de validación
            if (!email.value.includes('@') || !email.value.includes('.')) {
                e.preventDefault();
                isValid = false;
                errorEmail.textContent = 'Por favor, ingresa un correo electrónico válido.';
                email.setAttribute('aria-invalid', 'true');
                email.focus();
            } else {
                errorEmail.textContent = '';
                email.removeAttribute('aria-invalid');
            }
        });
    }
});