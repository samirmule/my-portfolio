
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // 1. Scroll animations (AOS)
  // ==========================================
  if (window.AOS) {
    AOS.init({
      duration: 650,
      once: true,
      offset: 60,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  }


  // ==========================================
  // 2. Mobile navigation
  // ==========================================
  const menuButton = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");

  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      });
    });

    document.addEventListener("click", event => {
      if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
        menu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      }
    });
  }


  // ==========================================
  // 3. Current year
  // ==========================================
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // ==========================================
  // 4. Back-to-top button
  // ==========================================
  const backToTop = document.getElementById("back-to-top");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  // ==========================================
  // 5. Active navigation section
  // ==========================================
  const navAnchors = [
    ...document.querySelectorAll('.nav-links a[href^="#"]')
  ];

  const sections = navAnchors
    .map(anchor => document.querySelector(anchor.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(anchor => {
            anchor.classList.toggle(
              "active",
              anchor.getAttribute("href") === `#${entry.target.id}`
            );
          });
        }
      });
    }, {
      rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => observer.observe(section));
  }


  // ==========================================
  // 6. Contact form
  // Formspree + Local Spring Boot + MySQL
  // ==========================================
  const contactForm = document.getElementById("contactform");
  const formAlert = document.getElementById("formAlert");
  const submitButton = document.getElementById("submit-btn");

  if (contactForm && formAlert) {

    contactForm.addEventListener("submit", async event => {

      event.preventDefault();

      formAlert.textContent = "";
      formAlert.className = "form-alert";

      if (!contactForm.reportValidity()) return;

      const originalButtonText = submitButton
        ? submitButton.innerHTML
        : "";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      const formData = new FormData(contactForm);

      const contact = {
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message")
      };

      // Detect local development environment
      const isLocal = [
        "localhost",
        "127.0.0.1"
      ].includes(window.location.hostname);

      try {

        // Always submit to Formspree
        const formspreeRequest = fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: {
            "Accept": "application/json"
          }
        });

        // Submit to Spring Boot only locally
        const requests = [formspreeRequest];

        if (isLocal) {
          requests.push(
            fetch("http://localhost:8080/api/sendMessage", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify(contact)
            })
          );
        }

        // Execute both requests independently
        const results = await Promise.allSettled(requests);

        const formspreeSuccess =
          results[0].status === "fulfilled" &&
          results[0].value.ok;

        const mysqlSuccess = isLocal &&
          results[1].status === "fulfilled" &&
          results[1].value.ok;

        // Formspree is required in both environments
        if (!formspreeSuccess) {
          throw new Error(
            "Formspree delivery failed. Please try again."
          );
        }

        // Local environment result
        if (isLocal && !mysqlSuccess) {

          formAlert.textContent =
            "Message sent through Formspree, but local MySQL saving failed.";

          formAlert.classList.add("error");

        } else {

          formAlert.textContent = isLocal
            ? "Message sent successfully!"
            : "Thanks! Your message has been sent successfully.";

          formAlert.classList.add("success");
        }

        contactForm.reset();

      } catch (error) {

        console.error("Contact form error:", error);

        formAlert.textContent =
          `${error.message} You can also email me directly at samirmule02@gmail.com.`;

        formAlert.classList.add("error");

      } finally {

        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalButtonText;
        }
      }
    });
  }

});
