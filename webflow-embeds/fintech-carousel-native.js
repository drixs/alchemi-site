(() => {
  const mobile = window.matchMedia("(max-width:767px)");

  const initialize = () => {
    document.querySelectorAll("[data-fintech-native-carousel]").forEach((carousel) => {
      if (carousel.dataset.nativeScrollReady) return;
      carousel.dataset.nativeScrollReady = "true";

      const controls = carousel.children[0];
      const viewport = carousel.children[1];
      const status = carousel.children[2];
      const track = viewport.firstElementChild;
      const slides = Array.from(track.children);
      const prev = controls.children[0];
      const next = controls.children[1];
      const dots = Array.from(viewport.querySelectorAll("[data-carousel-dot]"));
      let index = 0;
      let scrollFrame = 0;

      const update = () => {
        slides.forEach((slide, slideIndex) => {
          slide.setAttribute("aria-hidden", String(slideIndex !== index));
        });
        prev.disabled = index === 0;
        next.disabled = index === slides.length - 1;
        prev.classList.toggle("is-disabled", prev.disabled);
        next.classList.toggle("is-disabled", next.disabled);
        dots.forEach((dot, dotIndex) => {
          dot.classList.toggle("ds-fintech-native-dot-active", dotIndex === index);
        });
        status.textContent = `Image ${index + 1} of ${slides.length}`;
      };

      const position = (behavior = "smooth") => {
        if (mobile.matches) {
          const slide = slides[index];
          track.style.transform = "none";
          viewport.scrollTo({
            left: slide.offsetLeft - (viewport.clientWidth - slide.offsetWidth) / 2,
            behavior,
          });
        } else {
          viewport.scrollLeft = 0;
          track.style.transform = `translate3d(${-100 * index}%,0,0)`;
        }
      };

      const goTo = (nextIndex, behavior = "smooth") => {
        index = Math.max(0, Math.min(slides.length - 1, nextIndex));
        update();
        position(behavior);
      };

      prev.onclick = (event) => {
        event.preventDefault();
        goTo(index - 1);
      };
      next.onclick = (event) => {
        event.preventDefault();
        goTo(index + 1);
      };
      viewport.onkeydown = (event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          goTo(index + (event.key === "ArrowRight" ? 1 : -1));
        }
      };
      viewport.onscroll = () => {
        if (!mobile.matches) return;
        cancelAnimationFrame(scrollFrame);
        scrollFrame = requestAnimationFrame(() => {
          const center = viewport.scrollLeft + viewport.clientWidth / 2;
          let nearestIndex = 0;
          let nearestDistance = Infinity;
          slides.forEach((slide, slideIndex) => {
            const distance = Math.abs(
              slide.offsetLeft + slide.offsetWidth / 2 - center,
            );
            if (distance < nearestDistance) {
              nearestIndex = slideIndex;
              nearestDistance = distance;
            }
          });
          if (nearestIndex !== index) {
            index = nearestIndex;
            update();
          }
        });
      };

      mobile.addEventListener("change", () => {
        track.style.transform = "";
        position("auto");
      });
      window.addEventListener("resize", () => position("auto"), { passive: true });
      update();
      position("auto");
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
