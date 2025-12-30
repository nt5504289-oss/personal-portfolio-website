const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight / 1.2;

        if (sectionTop < screenHeight) {
            section.classList.add("show");
        }
    });
});
