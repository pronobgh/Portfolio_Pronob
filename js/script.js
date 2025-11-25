const navLinks = document.querySelectorAll(".nav-items-links");
const checkbox = document.getElementById("check");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    checkbox.checked = false;   // menu close
  });
});

//--------------------------------------------------------------------//

const sliderTabs = document.querySelectorAll(".slider-tab");
const sliderindicator = document.querySelector(".slider-indicator");
const sliderControls = document.querySelector(".slider-controls");  // fixed selector

// Update Pagination Indicator
const updateIndicator = (tab, index) => {
  sliderindicator.style.transform = `translateX(${tab.offsetLeft - 20}px)`;
  sliderindicator.style.width = `${tab.getBoundingClientRect().width}px`;

  // calculate the scroll position and scroll smoothly
  const scrollLeft = sliderTabs[index].offsetLeft - sliderControls.offsetWidth / 2 + sliderTabs[index].offsetWidth / 2;
  sliderControls.scrollTo({ left: scrollLeft, behavior: "smooth" });
};

// Initialize Swiper
const swiper = new Swiper(".slider-container", {
  effect: "fade",
  speed: 1300,
  autoplay: { delay: 4000 },
  navigation: {
    prevEl: "#slide-prev",
    nextEl: "#slide-next"
  },
  on: {
    slideChange: () => {
      const currentIndex = swiper.realIndex; // safer index for looped slides
      updateIndicator(sliderTabs[currentIndex], currentIndex);
    },
    reachEnd: () => swiper.autoplay.stop()
  }
});

// Tab Click Event
sliderTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    swiper.slideToLoop(index);  // use slideToLoop for looped swiper
    updateIndicator(tab, index);
  });
});

// Set default indicator position
updateIndicator(sliderTabs[0], 0);

// Update indicator on window resize
window.addEventListener("resize", () => {
  const currentIndex = swiper.realIndex;
  updateIndicator(sliderTabs[currentIndex], currentIndex);
});






