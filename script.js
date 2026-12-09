
document.addEventListener("DOMContentLoaded", function () {

    // 1. CURRENT YEAR
    const year = new Date().getFullYear();

    const yearElement = document.getElementById("year");
    const sidebarYear = document.getElementById("sidebar-year");

    if (yearElement) yearElement.textContent = year;
    if (sidebarYear) sidebarYear.textContent = year;


    // 2. LOADING SCREEN
    function hideLoader() {
        const loader = document.getElementById("loader");

        if (loader) {
            loader.classList.add("hidden");
        }
    }

    window.addEventListener("load", function () {
        setTimeout(hideLoader, 800);
    });

    // Safety fallback
    setTimeout(hideLoader, 2500);


    // 3. SIDEBAR
    const menuToggle = document.getElementById("menu-toggle");
    const sidebar = document.getElementById("sidebar");
    const sidebarClose = document.getElementById("sidebar-close");
    const sidebarOverlay = document.getElementById("sidebar-overlay");

    function openSidebar() {
        if (sidebar) sidebar.classList.add("active");
        if (sidebarOverlay) sidebarOverlay.classList.add("active");
    }

    function closeSidebar() {
        if (sidebar) sidebar.classList.remove("active");
        if (sidebarOverlay) sidebarOverlay.classList.remove("active");
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", openSidebar);
    }

    if (sidebarClose) {
        sidebarClose.addEventListener("click", closeSidebar);
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener("click", closeSidebar);
    }

    document.querySelectorAll(".sidebar-nav a").forEach(function (link) {
        link.addEventListener("click", closeSidebar);
    });


    // 4. DARK / LIGHT MODE
    const themeToggle = document.getElementById("theme-toggle");

    const savedTheme = localStorage.getItem("sunlight-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
    }

    function updateThemeButton() {
        if (themeToggle) {
            themeToggle.textContent =
                document.body.classList.contains("light-mode")
                ? "🌙"
                : "☀️";
        }
    }

    updateThemeButton();

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {

            document.body.classList.toggle("light-mode");

            const currentTheme =
                document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

            localStorage.setItem("sunlight-theme", currentTheme);

            updateThemeButton();
        });
    }


    // 5. PROJECT POPUP
    const projectCards = document.querySelectorAll(".project-card");

    const projectModal = document.getElementById("project-modal");
    const modalClose = document.getElementById("project-modal-close");

    const modalTitle = document.getElementById("modal-project-title");
    const modalDescription =
        document.getElementById("modal-project-description");
    const modalStatus = document.getElementById("modal-project-status");

    projectCards.forEach(function (card) {

        card.addEventListener("click", function () {

            if (modalTitle) {
                modalTitle.textContent = card.dataset.title || "Project";
            }

            if (modalDescription) {
                modalDescription.textContent =
                    card.dataset.description || "Project details coming soon.";
            }

            if (modalStatus) {
                modalStatus.textContent =
                    card.dataset.status || "In Development";
            }

            if (projectModal) {
                projectModal.classList.add("active");
            }
        });

    });

    function closeProjectModal() {
        if (projectModal) {
            projectModal.classList.remove("active");
        }
    }

    if (modalClose) {
        modalClose.addEventListener("click", closeProjectModal);
    }

    if (projectModal) {
        projectModal.addEventListener("click", function (event) {
            if (event.target === projectModal) {
                closeProjectModal();
            }
        });
    }


    // 6. CONTACT FORM
    const contactForm = document.getElementById("contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("contact-name").value.trim();

            const email =
                document.getElementById("contact-email").value.trim();

            const subject =
                document.getElementById("contact-subject").value.trim();

            const message =
                document.getElementById("contact-message").value.trim();

            const formNote = document.getElementById("form-note");

            if (!name || !email || !subject || !message) {
                if (formNote) {
                    formNote.textContent = "Please fill in all fields.";
                }
                return;
            }

            const emailBody =
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message;

            const mailtoLink =
                "mailto:adityasahu2a@gmail.com" +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(emailBody);

            if (formNote) {
                formNote.textContent =
                    "Opening your email application...";
            }

            window.location.href = mailtoLink;

        });
    }


    // 7. BACK TO TOP
    const backToTop = document.getElementById("back-to-top");

    window.addEventListener("scroll", function () {

        if (backToTop) {
            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        }

    });

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // 8. SMOOTH NAVIGATION
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                closeSidebar();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // 9. ESCAPE KEY
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeSidebar();
            closeProjectModal();
        }

    });


    // 10. SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("active");
        });

    }


    console.log("SUNLIGHT Technology Website Loaded Successfully!");

});
