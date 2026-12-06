(function () {
  if (!window.gsap || !window.ScrollTrigger) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    document.documentElement.classList.remove("has-motion");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  document.documentElement.classList.add("motion-ran");

  var reveals = gsap.utils.toArray(".hero-reveal");
  if (reveals.length) {
    var hero = gsap.timeline({ defaults: { ease: "power3.out" } });
    hero.fromTo(reveals, {
      y: 28,
      opacity: 0
    }, {
      y: 0,
      opacity: 1,
      duration: 1.05,
      stagger: 0.1,
      immediateRender: true
    });
    hero.eventCallback("onComplete", function () {
      document.documentElement.classList.remove("has-motion");
      gsap.set(reveals, { clearProps: "transform,opacity" });
    });
  } else {
    document.documentElement.classList.remove("has-motion");
  }

  gsap.utils.toArray(".reveal").forEach(function (el) {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true
      },
      onComplete: function () {
        gsap.set(el, { clearProps: "transform,opacity" });
      }
    });
  });

  gsap.utils.toArray(".reveal-img").forEach(function (el) {
    gsap.from(el, {
      scale: 1.06,
      opacity: 0,
      duration: 1.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true
      },
      onComplete: function () {
        gsap.set(el, { clearProps: "transform,opacity" });
      }
    });
  });

  var mm = gsap.matchMedia();
  mm.add("(min-width: 720px)", function () {
    var photo = document.querySelector(".hero-media img");
    if (!photo) return;
    gsap.fromTo(photo, { yPercent: -4, scale: 1.08 }, {
      yPercent: 6,
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.6
      }
    });
  });
})();
