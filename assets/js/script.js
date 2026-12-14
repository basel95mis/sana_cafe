// انتظر تحميل مستند الصفحة قبل ربط عناصر الواجهة.
document.addEventListener('DOMContentLoaded', () => {
  // فتح وإغلاق قائمة الهاتف مع تحديث حالة الوصول aria-expanded.
  const menuToggle = document.querySelector('#menuToggle');
  const mainNav = document.querySelector('#mainNav');

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
  });

  // إغلاق القائمة بعد اختيار رابط، لتبقى تجربة الهاتف مرتبة.
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'فتح قائمة التنقل');
    });
  });

  // تصفية بطاقات القائمة حسب نوعها دون إعادة تحميل الصفحة.
  const filterButtons = document.querySelectorAll('.filter-tab');
  const menuCards = document.querySelectorAll('.menu-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((tab) => {
        const isActive = tab === button;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-pressed', String(isActive));
      });

      menuCards.forEach((card) => {
        const shouldShow = selectedCategory === 'all' || card.dataset.category === selectedCategory;
        card.hidden = !shouldShow;
      });
    });
  });

  // جعل الأسئلة الشائعة مفردة الفتح كي تبقى القراءة سهلة.
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) otherItem.open = false;
      });
    });
  });

  // تحديث سنة حقوق الموقع تلقائيًا كل عام.
  document.querySelector('#currentYear').textContent = new Date().getFullYear();
});
