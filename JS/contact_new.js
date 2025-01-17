document.addEventListener("DOMContentLoaded", () => {
    // Animate the header on page load
    const header = document.querySelector('.title h2');
    if (header) {
        header.style.opacity = "0";
        header.style.transform = "translateY(-20px)";
        setTimeout(() => {
            header.style.transition = "opacity 1s ease, transform 1s ease";
            header.style.opacity = "1";
            header.style.transform = "translateY(0)";
        }, 100);
    }

    // Add hover animations to all buttons
    const buttons = document.querySelectorAll('input[type="submit"]');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = "scale(1.1)";
            button.style.transition = "transform 0.3s ease";
        });
        button.addEventListener('mouseleave', () => {
            button.style.transform = "scale(1)";
        });
    });
});
