let currentSlide = 0;
const totalSlides = 3;
let autoSlideInterval;

// 初始化轮播
function initCarousel() {
  showSlide(currentSlide);
  startAutoSlide();
}

// 显示指定幻灯片
function showSlide(index) {
  const slides = document.querySelectorAll(".carousel-slide");
  const indicators = document.querySelectorAll(".indicator");

  // 隐藏所有幻灯片
  slides.forEach((slide) => {
    slide.classList.remove("active");
  });

  // 移除所有指示器的活动状态
  indicators.forEach((indicator) => {
    indicator.classList.remove("active");
  });

  // 显示当前幻灯片
  if (slides[index]) {
    slides[index].classList.add("active");
  }

  // 激活当前指示器
  if (indicators[index]) {
    indicators[index].classList.add("active");
  }
}

// 下一张幻灯片
function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
  resetAutoSlide();
}

// 上一张幻灯片
function previousSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(currentSlide);
  resetAutoSlide();
}

// 跳转到指定幻灯片
function goToSlide(index) {
  currentSlide = index;
  showSlide(currentSlide);
  resetAutoSlide();
}

// 开始自动轮播
function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    nextSlide();
  }, 5000); // 每5秒切换一次
}

// 停止自动轮播
function stopAutoSlide() {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
  }
}

// 重置自动轮播
function resetAutoSlide() {
  stopAutoSlide();
  startAutoSlide();
}

// 页面加载完成后初始化轮播
document.addEventListener("DOMContentLoaded", () => {
  initCarousel();

  // 鼠标悬停时暂停自动轮播
  const heroSection = document.querySelector(".hero");
  if (heroSection) {
    heroSection.addEventListener("mouseenter", stopAutoSlide);
    heroSection.addEventListener("mouseleave", startAutoSlide);
  }
});

// 键盘导航支持
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    previousSlide();
  } else if (event.key === "ArrowRight") {
    nextSlide();
  }
});
