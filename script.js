/* =========================
   3K GROUP
   SHARED JAVASCRIPT
========================= */


// Get the current page name
const currentPage = window.location.pathname
    .split("/")
    .pop()
    .toLowerCase() || "index.html";

// Get all navigation links
const navLinks = document.querySelectorAll(
    ".navbar a[data-page]"
);

// Check each link
navLinks.forEach(link => {

    const linkPage = link.getAttribute("href")
        .split("/")
        .pop()
        .toLowerCase();

    // Highlight the current page
    if (linkPage === currentPage) {

        link.classList.add("active");

        // Tell the browser this is the current page
        link.setAttribute("aria-current", "page");

    } else {

        link.classList.remove("active");
        link.removeAttribute("aria-current");
    }

});


document.addEventListener("DOMContentLoaded", function () {


    /* =========================
       MOBILE MENU
    ========================= */

    const menuButton =
        document.getElementById("menuButton");

    const navbar =
        document.getElementById("navbar");


    if (menuButton && navbar) {

        menuButton.addEventListener(
            "click",
            function () {

                navbar.classList.toggle("active");

                const isOpen =
                    navbar.classList.contains("active");

                menuButton.setAttribute(
                    "aria-expanded",
                    isOpen
                );

            }
        );


        document
            .querySelectorAll(".navbar a")
            .forEach(function (link) {

                link.addEventListener(
                    "click",
                    function () {

                        navbar.classList.remove(
                            "active"
                        );

                        menuButton.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }
                );

            });

    }


    /* =========================
       CURRENT YEAR
    ========================= */

    const year =
        document.getElementById("year");


    if (year) {

        year.textContent =
            new Date().getFullYear();

    }


    /* =========================
       GALLERY FILTER
    ========================= */

    const galleryFilter =
        document.getElementById(
            "galleryFilter"
        );


    const galleryPanels =
        document.querySelectorAll(
            ".gallery-panel"
        );


    function showGalleryPanel(value) {

        galleryPanels.forEach(
            function (panel) {

                if (
                    panel.dataset.galleryPanel
                    === value
                ) {

                    panel.classList.add(
                        "active"
                    );

                } else {

                    panel.classList.remove(
                        "active"
                    );

                }

            }
        );

    }


    if (
        galleryFilter &&
        galleryPanels.length
    ) {


        galleryFilter.addEventListener(
            "change",
            function () {

                showGalleryPanel(
                    galleryFilter.value
                );

            }
        );


        const hash =
            window.location.hash
                .replace("#", "")
                .toLowerCase();


        const divisions = [
            "security",
            "training",
            "properties",
            "construction"
        ];


        if (
            divisions.includes(hash)
        ) {

            galleryFilter.value =
                hash;

        }


        showGalleryPanel(
            galleryFilter.value
        );

    }


    /* =========================
       IMAGE SLIDESHOWS
    ========================= */

    const sliders =
        document.querySelectorAll(
            "[data-slides]"
        );


    sliders.forEach(
        function (slider) {


            const slides =
                Array.from(
                    slider.querySelectorAll(
                        ".slide"
                    )
                );


            const previousButton =
                slider.querySelector(
                    ".prev-slide"
                );


            const nextButton =
                slider.querySelector(
                    ".next-slide"
                );


            const dotsContainer =
                slider.querySelector(
                    ".slider-dots"
                );


            let currentSlide = 0;

            let timer;


            if (!slides.length) {
                return;
            }


            /* Show selected slide */

            function showSlide(index) {


                currentSlide =
                    (index + slides.length)
                    % slides.length;


                slides.forEach(
                    function (slide, i) {

                        slide.classList.toggle(
                            "active",
                            i === currentSlide
                        );

                    }
                );


                const dots =
                    slider.querySelectorAll(
                        ".slider-dot"
                    );


                dots.forEach(
                    function (dot, i) {

                        dot.classList.toggle(
                            "active",
                            i === currentSlide
                        );

                    }
                );

            }


            /* Create dots */

            if (dotsContainer) {

                slides.forEach(
                    function (_, index) {

                        const dot =
                            document.createElement(
                                "button"
                            );


                        dot.type = "button";

                        dot.className =
                            "slider-dot";


                        dot.setAttribute(
                            "aria-label",
                            "Show image " +
                            (index + 1)
                        );


                        dot.addEventListener(
                            "click",
                            function () {

                                showSlide(index);

                                restartTimer();

                            }
                        );


                        dotsContainer.appendChild(
                            dot
                        );

                    }
                );

            }


            /* Next */

            function nextSlide() {

                showSlide(
                    currentSlide + 1
                );

            }


            /* Previous */

            function previousSlide() {

                showSlide(
                    currentSlide - 1
                );

            }


            /* Automatic slideshow */

            function restartTimer() {

                clearInterval(timer);


                timer =
                    setInterval(
                        nextSlide,
                        5000
                    );

            }


            if (nextButton) {

                nextButton.addEventListener(
                    "click",
                    function () {

                        nextSlide();

                        restartTimer();

                    }
                );

            }


            if (previousButton) {

                previousButton.addEventListener(
                    "click",
                    function () {

                        previousSlide();

                        restartTimer();

                    }
                );

            }


            /* Pause slideshow */

            slider.addEventListener(
                "mouseenter",
                function () {

                    clearInterval(timer);

                }
            );


            slider.addEventListener(
                "mouseleave",
                function () {

                    restartTimer();

                }
            );


            /* Start */

            showSlide(0);

            restartTimer();

        }
    );


    /* =========================
       CONTACT FORM
    ========================= */

    const contactForm =
        document.getElementById(
            "contactForm"
        );


    const formMessage =
        document.getElementById(
            "formMessage"
        );


    if (
        contactForm &&
        formMessage
    ) {


        contactForm.addEventListener(
            "submit",
            function (event) {


                const name =
                    document
                        .getElementById("name")
                        .value
                        .trim();


                const email =
                    document
                        .getElementById("email")
                        .value
                        .trim();


                const phone =
                    document
                        .getElementById("phone")
                        .value
                        .trim();


                const service =
                    document
                        .getElementById("service")
                        .value;


                const message =
                    document
                        .getElementById("message")
                        .value
                        .trim();


                if (
                    !name ||
                    !email ||
                    !phone ||
                    !service ||
                    !message
                ) {

                    event.preventDefault();

                    formMessage.textContent =
                        "Please complete all the required fields.";

                    return;

                }


                formMessage.textContent =
                    "Your enquiry is ready. Your email application will open next.";

            }
        );

    }


    /* =========================
       RATINGS
    ========================= */

    const ratingForm =
        document.getElementById(
            "ratingForm"
        );


    const commentsList =
        document.getElementById(
            "commentsList"
        );


    const noComments =
        document.getElementById(
            "noComments"
        );


    const averageRating =
        document.getElementById(
            "averageRating"
        );


    const ratingCount =
        document.getElementById(
            "ratingCount"
        );


    const ratingMessage =
        document.getElementById(
            "ratingMessage"
        );


    const storageKey =
        "3KGroupRatings";


    function getRatings() {

        try {

            return JSON.parse(
                localStorage.getItem(
                    storageKey
                )
            ) || [];

        } catch (error) {

            return [];

        }

    }


    function saveRatings(ratings) {

        localStorage.setItem(
            storageKey,
            JSON.stringify(ratings)
        );

    }


    function displayRatings() {


        if (!commentsList) {
            return;
        }


        const ratings =
            getRatings();


        commentsList.innerHTML =
            "";


        if (noComments) {

            noComments.style.display =
                ratings.length
                ? "none"
                : "block";

        }


        let total = 0;


        ratings.forEach(
            function (review) {


                total +=
                    Number(review.rating);


                const card =
                    document.createElement(
                        "article"
                    );


                card.className =
                    "comment-card";


                const header =
                    document.createElement(
                        "div"
                    );


                header.className =
                    "comment-head";


                const name =
                    document.createElement(
                        "strong"
                    );


                name.textContent =
                    review.name;


                const stars =
                    document.createElement(
                        "span"
                    );


                stars.className =
                    "comment-stars";


                stars.textContent =
                    "★".repeat(
                        Number(review.rating)
                    ) +
                    "☆".repeat(
                        5 -
                        Number(review.rating)
                    );


                header.appendChild(
                    name
                );


                header.appendChild(
                    stars
                );


                const comment =
                    document.createElement(
                        "p"
                    );


                comment.textContent =
                    review.comment;


                card.appendChild(
                    header
                );


                card.appendChild(
                    comment
                );


                commentsList.appendChild(
                    card
                );

            }
        );


        if (averageRating) {

            averageRating.textContent =
                ratings.length
                ? (
                    total /
                    ratings.length
                ).toFixed(1)
                : "0.0";

        }


        if (ratingCount) {

            ratingCount.textContent =
                ratings.length +
                (
                    ratings.length === 1
                    ? " rating"
                    : " ratings"
                );

        }

    }


    if (ratingForm) {


        ratingForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    document
                        .getElementById(
                            "reviewName"
                        )
                        .value
                        .trim();


                const rating =
                    document
                        .getElementById(
                            "reviewRating"
                        )
                        .value;


                const comment =
                    document
                        .getElementById(
                            "reviewComment"
                        )
                        .value
                        .trim();


                if (
                    !name ||
                    !rating ||
                    !comment
                ) {

                    ratingMessage.textContent =
                        "Please complete all the fields.";

                    return;

                }


                const ratings =
                    getRatings();


                ratings.unshift({

                    name: name,

                    rating:
                        Number(rating),

                    comment: comment,

                    date:
                        new Date()
                            .toISOString()

                });


                saveRatings(
                    ratings
                );


                ratingForm.reset();


                ratingMessage.textContent =
                    "Thank you. Your rating and comment have been saved.";


                displayRatings();

            }
        );


        displayRatings();

    }
    /* ================================
   BACK TO TOP
================================ */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

});