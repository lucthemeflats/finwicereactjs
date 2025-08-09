import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";
import { useLocation } from "react-router-dom";
import WOW from "@/utils/wow";
gsap.registerPlugin(ScrollTrigger, SplitText);
import * as bootstrap from "bootstrap"; // ✅ Import at the top

export default function GlobalEffectsProvider() {
  const { pathname } = useLocation();
  const wowRef = useRef(null); // Save WOW module (imported once)

  useEffect(() => {
    const wow = new WOW({
      mobile: false,
      live: false,
    });
    wow.init();
  }, [pathname]);

  // WOW.js: import once, but init on every route change
  useEffect(() => {
    const initWow = async () => {
      if (!wowRef.current) {
        wowRef.current = new WOW({
          mobile: false,
        });
        wowRef.current.init();
      } else {
        wowRef.current.sync();
      }
    };

    initWow();
  }, [pathname]);
  useEffect(() => {
    // Close any open modal
    document.querySelectorAll(".modal.show").forEach((modal) => {
      const instance = bootstrap.Modal.getInstance(modal);
      if (instance) instance.hide();
    });

    // Close any open offcanvas
    document.querySelectorAll(".offcanvas.show").forEach((offcanvas) => {
      const instance = bootstrap.Offcanvas.getInstance(offcanvas);
      if (instance) instance.hide();
    });
  }, [pathname]);
  useEffect(() => {
    function debounce(fn, delay) {
      let timeoutId;
      return (...args) => {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn(...args), delay);
      };
    }

    const elements = document.querySelectorAll(
      ".tf-animate-1, .tf-animate-2, .tf-animate-3, .tf-animate-4"
    );

    const checkVisible = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;

      elements.forEach((el) => {
        if (el.classList.contains("active-animate")) return;

        const rect = el.getBoundingClientRect();
        const elementTop = rect.top + scrollPosition;
        const elementBottom = elementTop + el.offsetHeight;

        if (
          scrollPosition + windowHeight * 0.9 > elementTop &&
          scrollPosition < elementBottom
        ) {
          const delay = parseFloat(el.getAttribute("data-delay")) || 0;
          setTimeout(() => {
            el.classList.add("active-animate");
          }, delay * 1000);
        }
      });
    };

    const debouncedScroll = debounce(checkVisible, 50); // tweak as needed

    checkVisible(); // initial
    window.addEventListener("scroll", debouncedScroll);

    return () => {
      window.removeEventListener("scroll", debouncedScroll);
    };
  }, [pathname]);
  useEffect(() => {
    if (window.innerWidth <= 550) {
      const animatedTextElements = document.querySelectorAll(
        ".text-anime-wave, .text-anime-wave-1, .text-anime-wave-2"
      );

      animatedTextElements.forEach((el) => {
        if (el.animation) {
          el.animation.progress(1).kill();
        }
        gsap.set(el, { clearProps: "all" });
      });

      return;
    }

    // ✅ Animate Wave Text
    const waveElements = document.querySelectorAll(
      ".text-anime-wave, .text-anime-wave-1, .text-anime-wave-2, .text-anime-wave-3"
    );

    waveElements.forEach((el) => {
      if (el.animation) {
        el.animation.progress(1).kill();
      }

      let origin = "left center";
      let rotateStart = -90;
      const delay = parseFloat(el.getAttribute("data-delay")) || 0;

      if (el.classList.contains("text-anime-wave-1")) {
        origin = "center center";
      } else if (el.classList.contains("text-anime-wave-2")) {
        origin = "right center";
        rotateStart = 90;
      }

      gsap.set(el, {
        opacity: 0,
        rotateY: rotateStart,
        transformOrigin: origin,
      });

      el.animation = gsap.to(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none none",
        },
        opacity: 1,
        rotateY: 0,
        duration: 1,
        delay: delay,
        ease: "back.out(1.7)",
      });
    });

    // ✅ Animate Color Change Text
    const colorElements = document.querySelectorAll(".text-color-change");

    colorElements.forEach((el) => {
      if (el.wordSplit) el.wordSplit.revert();
      if (el.charSplit) el.charSplit.revert();

      el.wordSplit = new SplitText(el, {
        type: "words",
        wordsClass: "word-wrapper",
      });

      el.charSplit = new SplitText(el.wordSplit.words, {
        type: "chars",
        charsClass: "char-wrapper",
      });

      gsap.set(el.charSplit.chars, {
        color: "#A2A3AB",
        opacity: 1,
      });

      el.animation = gsap.to(el.charSplit.chars, {
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          end: "bottom 35%",
          toggleActions: "play none none reverse",
          scrub: true,
        },
        color: "#24283E",
        stagger: {
          each: 0.05,
          from: "start",
        },
        duration: 0.5,
        ease: "power2.out",
      });
    });

    return () => {
      // Cleanup ScrollTriggers on unmount or rerender
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [pathname]);
  useEffect(() => {
    const isLargeScreen = window.matchMedia("(min-width: 992px)").matches;

    if (!isLargeScreen) return;

    const scrollTriggers = [];

    // Animate scroll-tranform
    if (document.querySelector(".scroll-tranform")) {
      const st1 = gsap.to(".scroll-tranform", {
        y: -100,
        scrollTrigger: {
          trigger: ".scroll-tranform-section",
          start: "top center",
          end: "bottom top",
          scrub: 3,
        },
      });
      scrollTriggers.push(st1.scrollTrigger);
    }

    // Animate scroll-tranform-up
    if (document.querySelector(".scroll-tranform-up")) {
      const st2 = gsap.to(".scroll-tranform-up", {
        y: 100,
        scrollTrigger: {
          trigger: ".scroll-tranform-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 3,
        },
      });
      scrollTriggers.push(st2.scrollTrigger);
    }

    return () => {
      // Kill all scroll triggers created here
      scrollTriggers.forEach((st) => st?.kill());
    };
  }, [pathname]);
  useEffect(() => {
    const isTabletUp = window.matchMedia("(min-width: 768px)").matches;

    if (!isTabletUp) return;

    const triggers = [];

    const images = gsap.utils.toArray(".img-paralax");
    images.forEach((img) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: img,
          scrub: 3,
          pin: false,
        },
      });

      tl.fromTo(
        img,
        { yPercent: 0, ease: "none" },
        { yPercent: -10, ease: "none" }
      );

      triggers.push(tl.scrollTrigger);
    });

    return () => {
      // Clean up all ScrollTriggers
      triggers.forEach((st) => st?.kill());
    };
  }, [pathname]);

  return <></>;
}
