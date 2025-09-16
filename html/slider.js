// اختيار العناصر
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentIndex = 0;
const totalSlides = slides.length;

// إذا ما فيه صور، لا يعمل السلايدر
if (totalSlides === 0) {
  console.warn('لا توجد شرائح للسلايدر');
} else {
  // إعداد السلايدر عند التحميل
  setupSlider();
  updateSlider();
}

// تعريف دالة لإعداد العرض حسب عدد الصور
function setupSlider() {
  // عرض كامل للشرائح (عدد × 100٪)
  slider.style.width = `${totalSlides * 100}%`;
  // تحديد عرض كل شريحة
  slides.forEach(slide => {
    slide.style.width = `${100 / totalSlides}%`;
  });
}

// دالة لتحديث الموقع الظاهر للسلايدر
function updateSlider() {
  const slideWidthPercent = 100 / totalSlides;
  const translateValue = -(currentIndex * slideWidthPercent);
  slider.style.transform = `translateX(${translateValue}%)`;
}

// التنقل إلى الشريحة التالية
function showNextSlide() {
  currentIndex++;
  if (currentIndex >= totalSlides) {
    currentIndex = 0;
  }
  updateSlider();
}

// التنقل إلى الشريحة السابقة
function showPrevSlide() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = totalSlides - 1;
  }
  updateSlider();
}

// ربط الأزرار
nextBtn.addEventListener('click', showNextSlide);
prevBtn.addEventListener('click', showPrevSlide);

// التشغيل التلقائي
setInterval(showNextSlide, 5000);
