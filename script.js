/* ==========================================================
   NEXORA — script.js
   Shared by all five pages. No libraries needed.
   ========================================================== */

/* ---------- SETTINGS YOU CAN EDIT ----------
   FORM_ENDPOINT: paste your form service URL here to make the
   contact form really send messages. Leave it as "" until then.
   Example (Formspree): "https://formspree.io/f/abcdwxyz"
   See the "Site owner setup note" on contact.html and README.md. */
const CONFIG = {
  FORM_ENDPOINT: ""
};

(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Footer year ----- */
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ----- Header gets a border once you scroll ----- */
  const header = $(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 10); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ----- Mobile navigation ----- */
  const toggle = $(".nav-toggle");
  function setMenu(open) {
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  }
  if (toggle) {
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    $$("#menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); }
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 900) setMenu(false); });
  }

  /* ----- Scroll reveal (elements with data-reveal fade in) ----- */
  const revealEls = $$("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already visible, leave it
      el.classList.add("reveal-pre");
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  }

  /* ----- Hero timecode (decorative) ----- */
  const tc = $("[data-timecode]");
  if (tc && !reduceMotion) {
    const start = performance.now();
    const pad = (n) => String(n).padStart(2, "0");
    setInterval(() => {
      const t = ((performance.now() - start) / 1000 + 12) % 3600;
      const s = Math.floor(t), f = Math.floor((t % 1) * 24);
      tc.textContent = "00:" + pad(Math.floor(s / 60)) + ":" + pad(s % 60) + ":" + pad(f);
    }, 80);
  }

  /* ----- Work page: category filter ----- */
  const chips = $$(".chip[data-filter]");
  if (chips.length) {
    const cards = $$(".card[data-cat]");
    const count = $("#work-count");
    function applyFilter(cat) {
      let shown = 0;
      cards.forEach((c) => {
        const match = cat === "all" || c.dataset.cat === cat;
        c.hidden = !match;
        if (match) shown++;
      });
      chips.forEach((ch) => ch.setAttribute("aria-pressed", String(ch.dataset.filter === cat)));
      if (count) count.textContent = shown + (shown === 1 ? " concept shown" : " concepts shown");
    }
    chips.forEach((ch) => ch.addEventListener("click", () => applyFilter(ch.dataset.filter)));
    const fromHash = location.hash.replace("#", "");
    applyFilter(chips.some((c) => c.dataset.filter === fromHash) ? fromHash : "all");
  }

  /* ----- Contact page: preselect service from ?service=... ----- */
  const serviceSelect = $("#service");
  if (serviceSelect) {
    const wanted = new URLSearchParams(location.search).get("service");
    if (wanted && Array.from(serviceSelect.options).some((o) => o.value === wanted)) serviceSelect.value = wanted;
  }

  /* ----- Contact form ----- */
  const form = $("#enquiry-form");
  if (form) {
    const status = $("#form-status");
    const submitBtn = $("button[type=submit]", form);
    const show = (type, message) => {
      status.className = "form-status " + type;
      status.textContent = message;
      status.hidden = false;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (form.elements["_gotcha"] && form.elements["_gotcha"].value) return; // spam trap

      // Honest behaviour: never pretend to send when nothing is connected.
      if (!CONFIG.FORM_ENDPOINT) {
        show("info", "This form is not connected to an inbox yet, so your message has NOT been sent. Please try again later.");
        return;
      }

      submitBtn.disabled = true;
      try {
        const res = await fetch(CONFIG.FORM_ENDPOINT, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });
        if (res.ok) {
          show("ok", "Thank you. Your enquiry has been sent and we will reply by email.");
          form.reset();
        } else {
          show("err", "Sorry, something went wrong and your message was not sent. Please try again.");
        }
      } catch (err) {
        show("err", "Network problem: your message was not sent. Check your connection and try again.");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
