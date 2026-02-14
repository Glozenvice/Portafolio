document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       CONTADORES ANIMADOS
    ========================== */
  
    const counters = document.querySelectorAll(".stat-number");
  
    counters.forEach(counter => {
      const target = +counter.getAttribute("data-target");
      const increment = target / 100;
  
      const updateCounter = () => {
        const current = +counter.innerText;
  
        if (current < target) {
          counter.innerText = Math.ceil(current + increment);
          setTimeout(updateCounter, 20);
        } else {
          counter.innerText = target;
        }
      };
  
      updateCounter();
    });
  
  
    /* ==========================
       THEME TOGGLE
    ========================== */
  
    const toggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
  
    // Cargar tema guardado
    if (localStorage.getItem("theme") === "light") {
      document.body.classList.add("light-theme");
      if (themeIcon) themeIcon.textContent = "☀";
    } else {
      if (themeIcon) themeIcon.textContent = "🌙";
    }
  
    // Evento click
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
  
        if (document.body.classList.contains("light-theme")) {
          localStorage.setItem("theme", "light");
          if (themeIcon) themeIcon.textContent = "☀";
        } else {
          localStorage.setItem("theme", "dark");
          if (themeIcon) themeIcon.textContent = "🌙";
        }
      });
    }
  
  });
  