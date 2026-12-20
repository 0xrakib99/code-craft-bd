
/* =========================================
   CODE CRAFT BD — PROJECT INTERACTIONS
========================================= */

(() => {
    const projects = document.querySelectorAll(".project");

    projects.forEach(project => {
        project.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse") return;

            const rect = project.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            project.style.setProperty("--mouse-x", `${x}px`);
            project.style.setProperty("--mouse-y", `${y}px`);
        });

        project.addEventListener("pointerleave", () => {
            project.style.removeProperty("--mouse-x");
            project.style.removeProperty("--mouse-y");
        });
    });
})();
