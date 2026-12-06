// MAQAM catalog — design mockup v1

const header = document.getElementById('header');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Sticky header shadow
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

// Mobile menu
menuBtn.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    header.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Product filters + mobile "show more"
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');
const productsMore = document.getElementById('productsMore');
const showMoreBtn = document.getElementById('showMoreBtn');
const showMoreLabel = document.getElementById('showMoreLabel');
const mobileQuery = window.matchMedia('(max-width: 640px)');
const MOBILE_VISIBLE = 3;
let expanded = false;

function updateProducts() {
  const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
  let shown = 0;
  let matches = 0;

  productCards.forEach(card => {
    const isMatch = activeFilter === 'all' || card.dataset.cat === activeFilter;
    card.classList.toggle('hide', !isMatch);
    if (!isMatch) {
      card.classList.remove('collapsed');
      return;
    }
    matches++;
    shown++;
    card.classList.toggle('collapsed', mobileQuery.matches && !expanded && shown > MOBILE_VISIBLE);
  });

  const hiddenCount = Math.max(0, matches - MOBILE_VISIBLE);
  productsMore.style.display = mobileQuery.matches && hiddenCount > 0 ? 'flex' : 'none';
  showMoreBtn.classList.toggle('open', expanded);
  showMoreBtn.setAttribute('aria-expanded', expanded);
  showMoreLabel.textContent = expanded ? 'اعرض أقل' : `اعرض باقي المنتجات (${hiddenCount})`;
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updateProducts();
  });
});

showMoreBtn.addEventListener('click', () => {
  expanded = !expanded;
  updateProducts();
  if (!expanded) {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  }
});

mobileQuery.addEventListener('change', () => {
  if (!mobileQuery.matches) expanded = false;
  updateProducts();
});

updateProducts();

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => {
  if (el.dataset.delay) el.style.transitionDelay = `${el.dataset.delay}ms`;
  io.observe(el);
});

// Contact form (mockup)
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');
let toastTimer;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.reset();
  toast.textContent = 'تم استلام رسالتك! هنرجع نتواصل معاك في أقرب وقت.';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
});
