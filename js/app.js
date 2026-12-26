/* ================= DATA ================= */
const POSTERS = {"kallupuri": "assets/images/posters/kallupuri.jpg", "avalakki-oggarane": "assets/images/posters/avalakki-oggarane.jpg", "puliyogare-gojju": "assets/images/posters/puliyogare-gojju.jpg", "sambar-powder": "assets/images/posters/sambar-powder.jpg", "chilli-powder": "assets/images/posters/chilli-powder.jpg", "idli-podi": "assets/images/posters/idli-podi.jpg", "lemon-rice-gojju": "assets/images/posters/lemon-rice-gojju.jpg"};
const VIDEOS = {"kallupuri": "assets/videos/kallupuri.mp4", "avalakki-oggarane": "assets/videos/avalakki-oggarane.mp4", "puliyogare-gojju": "assets/videos/puliyogare-gojju.mp4", "sambar-powder": "assets/videos/sambar-powder.mp4", "chilli-powder": "assets/videos/chilli-powder.mp4", "idli-podi": "assets/videos/idli-podi.mp4", "lemon-rice-gojju": "assets/videos/lemon-rice-gojju.mp4"};
const PRODUCTS = [{"slug": "kallupuri", "name": "Kallupuri", "category": "Homemade • Traditional Snack", "description": "Crispy, light and irresistible puffed rice snack, made fresh at home.", "storage": "Store in an airtight jar in a cool, dry place, away from moisture.", "price": 650, "story": [{"h": "Crispy, Light & Irresistible", "t": "A snack that is ready to enjoy, the homemade way."}, {"h": "Spiced & Golden", "t": "Spiced puffed rice tossed with golden roasted peanuts, fried garlic flakes and crisp curry leaves."}, {"h": "Homemade Purity Promise", "t": "No artificial colors. No baking soda. No additives. Only the flavors you grew up with."}, {"h": "Ready for Your Kitchen", "t": "Packed fresh to lock in crunchy homemade goodness."}]}, {"slug": "avalakki-oggarane", "name": "Avalakki Oggarane", "category": "Homemade • Traditional Recipe", "description": "Light, comforting tempered poha with a traditional South Indian flavour.", "storage": "Store in an airtight jar in a cool, dry place.", "price": 650, "story": [{"h": "Light & Comforting", "t": "Soft flattened rice, ready to brighten your day."}, {"h": "Tempered the Traditional Way", "t": "Flattened rice tempered with mustard, curry leaves and peanuts, with a gentle golden hue."}, {"h": "Homemade Purity Promise", "t": "No artificial colors. No baking soda. No additives. Only the flavors you grew up with."}, {"h": "Ready for Your Kitchen", "t": "Simple, wholesome and full of home-style taste."}]}, {"slug": "puliyogare-gojju", "name": "Puliyogare Gojju", "category": "Homemade • Traditional Recipe", "description": "Bold, tangy tamarind gojju with classic spices, just like Amma makes.", "storage": "Store in a clean, dry jar. Use a dry spoon every time.", "price": 650, "story": [{"h": "Bold & Tangy", "t": "The classic puliyogare flavour, bottled with care."}, {"h": "Slow-Cooked Tamarind", "t": "Tamarind, roasted spices and peanuts simmered into a rich, deep gojju."}, {"h": "Homemade Purity Promise", "t": "No artificial colors. No baking soda. No additives. Only the flavors you grew up with."}, {"h": "Ready for Your Kitchen", "t": "Stir into hot rice for a meal that tastes like home."}]}, {"slug": "sambar-powder", "name": "Sambar Powder", "category": "Homemade • Traditional Spice Blend", "description": "A fragrant homestyle sambar powder, ground fresh in small batches.", "storage": "Store in an airtight jar, away from sunlight and moisture.", "price": 650, "story": [{"h": "Aroma of Home", "t": "One spoon and your kitchen smells like Sunday."}, {"h": "Roasted & Ground Fresh", "t": "Roasted lentils, coriander and dried red chilli, ground in small batches for full aroma."}, {"h": "Homemade Purity Promise", "t": "No artificial colors. No baking soda. No additives. Only the flavors you grew up with."}, {"h": "Ready for Your Kitchen", "t": "Add to your sambar and taste the difference."}]}, {"slug": "chilli-powder", "name": "Chilli Powder", "category": "Homemade • Traditional Spice", "description": "Vibrant colour and honest heat, from sun-dried red chillies.", "storage": "Store in an airtight jar, away from sunlight and moisture.", "price": 650, "story": [{"h": "Vibrant & Honest", "t": "Deep red colour with a clean, true heat."}, {"h": "Sun-Dried & Ground", "t": "Dried red chillies ground into a fine powder for everyday cooking."}, {"h": "Homemade Purity Promise", "t": "No artificial colors. No baking soda. No additives. Only the flavors you grew up with."}, {"h": "Ready for Your Kitchen", "t": "A pinch of home in every curry."}]}, {"slug": "idli-podi", "name": "Idli Podi", "category": "Homemade • Traditional Recipe", "description": "The classic companion for soft idlis and dosas, with a warm, nutty taste.", "storage": "Store in an airtight jar in a cool, dry place.", "price": 650, "story": [{"h": "Classic Companion", "t": "Soft idlis deserve a podi this good."}, {"h": "Roasted & Ground", "t": "Roasted lentils, dried red chilli and sesame ground into a flavourful podi."}, {"h": "Homemade Purity Promise", "t": "No artificial colors. No baking soda. No additives. Only the flavors you grew up with."}, {"h": "Ready for Your Kitchen", "t": "Mix with a little oil or ghee and enjoy."}]}, {"slug": "lemon-rice-gojju", "name": "Lemon Rice Gojju", "category": "Homemade • Traditional Recipe", "description": "Zesty, tangy lemon gojju, perfect with rice or as a side.", "storage": "Store in a clean, dry jar. Use a dry spoon every time.", "price": 650, "story": [{"h": "Zesty & Fresh", "t": "Bright lemon flavour in every spoonful."}, {"h": "Tempered Traditionally", "t": "Fresh lemon with mustard, curry leaves and red chilli, tempered the traditional way."}, {"h": "Homemade Purity Promise", "t": "No artificial colors. No baking soda. No additives. Only the flavors you grew up with."}, {"h": "Ready for Your Kitchen", "t": "Mix into warm rice and enjoy the tang."}]}];
const FAQS = [{"c": "products", "q": "Are your products completely homemade?", "a": "Yes. All our products are 100% homemade, prepared in small batches using traditional recipes and natural ingredients, without any artificial preservatives."}, {"c": "products", "q": "Do you use any preservatives or artificial colors?", "a": "No. We do not use artificial colors, baking soda or additives. Only the flavors you grew up with."}, {"c": "orders", "q": "How can I place an order?", "a": "Tap \"Order on WhatsApp\" on any product page, or send us an enquiry from the Enquiries page. We will confirm your order and details on WhatsApp."}, {"c": "shipping", "q": "What are the delivery options and charges?", "a": "Delivery options and charges are confirmed when you place your order. Please message us on WhatsApp for the current details for your location."}, {"c": "returns", "q": "Can I return or exchange a product?", "a": "Please contact us within a reasonable time of delivery with a photo of the product, and our team will guide you through the next steps."}, {"c": "orders", "q": "Do you offer bulk or custom orders (gifting)?", "a": "Yes. Send us an enquiry with your requirement and quantity from the Enquiries page, and our team will get back to you."}];
const WA = '919741625803';
const STARTS = [0, 0.25, 0.55, 0.8];
const BY = Object.fromEntries(PRODUCTS.map(p => [p.slug, p]));
PRODUCTS.forEach(p => delete p.storage);
const fmt = v => v == null ? 'Price on enquiry' : '₹' + v.toLocaleString('en-IN');
const startingPrice = p => 'From ' + fmt(p.price);
const stepFor = p => STARTS.reduce((a, s, i) => p >= s ? i : a, 0);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);

let current = null, homeCtx = null, productCtx = null, currentSlug = null, duration = 0, lastStep = -1, qty = 1;
const WISH = new Set(), CART = [];
const toastEl = document.getElementById('toast');
let toastTimer = null;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200); }

/* ================= NAV ================= */
const nav = document.getElementById('nav');
function setNav(name) {
  document.querySelectorAll('#links a').forEach(a => a.classList.toggle('is-on', a.dataset.nav === name));
  nav.classList.toggle('light', current && current.startsWith('p-'));
}
addEventListener('scroll', () => { if (!(current && current.startsWith('p-'))) { /* nav stays solid */ } }, { passive: true });

/* ================= TEXT SPLIT (SplitText-style) ================= */
function splitInto(el, mode) {
  const parts = [];
  const txt = el.textContent;
  el.setAttribute('aria-label', txt);
  el.textContent = '';
  txt.split(/(\s+)/).forEach(tok => {
    if (!tok) return;
    if (/^\s+$/.test(tok)) { el.appendChild(document.createTextNode(' ')); return; }
    const w = document.createElement('span');
    w.style.display = 'inline-block'; w.style.whiteSpace = 'nowrap';
    if (mode === 'words') { w.textContent = tok; parts.push(w); }
    else [...tok].forEach(c => { const s = document.createElement('span'); s.style.display = 'inline-block'; s.textContent = c; w.appendChild(s); parts.push(s); });
    el.appendChild(w);
  });
  return parts;
}

/* ================= HOME EFFECTS ================= */
let heroParts = null;
function typeEyebrow() {
  const el = document.getElementById('eyebrow');
  const full = el.dataset.type;
  if (reduce) { el.textContent = full; return; }
  el.textContent = ''; let i = 0;
  const t = setInterval(() => { el.textContent = full.slice(0, ++i); if (i >= full.length) clearInterval(t); }, 45);
}
function heroFx() {
  if (!heroParts) heroParts = {
    title: [...splitInto(document.getElementById('hl1'), 'chars'), ...splitInto(document.getElementById('hl2'), 'chars')],
    tag: splitInto(document.getElementById('hltag'), 'chars')
  };
  const hero = document.getElementById('home');
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo(heroParts.title, { yPercent: 110, opacity: 0, rotationX: -70, transformOrigin: '50% 100%' }, { yPercent: 0, opacity: 1, rotationX: 0, duration: 1.1, stagger: 0.03 })
    .fromTo(heroParts.tag, { opacity: 0, rotationX: -90, transformOrigin: '50% 0%' }, { opacity: 1, rotationX: 0, duration: 0.8, stagger: 0.015 }, '-=0.5')
    .fromTo('.hl-cta', { y: 22, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.8 }, '-=0.4');
  gsap.to(hero, { y: -4, rotationX: -8, scale: 1.02, transformOrigin: '50% 100%', ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
}
function aboutFx() {
  const about = document.getElementById('about');
  gsap.fromTo(about, { clipPath: 'inset(14% 6% 14% 6% round 36px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: about, start: 'top 100%', end: 'top 15%', scrub: true } });
  const script = splitInto(document.querySelector('.about .script'), 'chars');
  const title = splitInto(document.querySelector('.about-h'), 'chars');
  const paras = [...document.querySelectorAll('.about-copy .lead, .about-copy .body')];
  const words = []; paras.forEach(p => words.push(...splitInto(p, 'words')));
  gsap.set(script, { opacity: 0, rotationX: -90, transformOrigin: '50% 0%' });
  gsap.set(title, { opacity: 0, yPercent: 70 });
  gsap.set(words, { opacity: 0.15 });
  ScrollTrigger.create({ trigger: about, start: 'top 60%', once: true, onEnter: () => {
    gsap.to(script, { opacity: 1, rotationX: 0, duration: 0.9, stagger: 0.06, ease: 'back.out(1.6)' });
    gsap.to(title, { opacity: 1, yPercent: 0, duration: 1, stagger: 0.02, ease: 'power4.out', delay: 0.2 });
    typeEyebrow();
  } });
  gsap.to(words, { opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: paras[0], start: 'top 85%', end: 'bottom 45%', scrub: true } });
}
function sectionFx() {
  gsap.fromTo('#products', { rotationX: 10, scale: 0.96, transformOrigin: '50% 0%' }, { rotationX: 0, scale: 1, ease: 'none',
    scrollTrigger: { trigger: '#products', start: 'top 95%', end: 'top 35%', scrub: true } });
  gsap.fromTo('#footer-home', { rotationX: -10, scale: 0.96, transformOrigin: '50% 100%' }, { rotationX: 0, scale: 1, ease: 'none',
    scrollTrigger: { trigger: '#footer-home', start: 'top 100%', end: 'top 55%', scrub: true } });
}
function initHome() {
  homeCtx = gsap.context(() => {
    heroFx(); aboutFx(); sectionFx();
    gsap.utils.toArray('#view-home .rv').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  }, document.getElementById('view-home'));
}

/* ================= PRODUCT CAROUSEL ================= */
function initCarousel(trackId, dotsId, prevId, nextId) {
  const track = document.getElementById(trackId), dotsEl = document.getElementById(dotsId);
  if (!track || !dotsEl) return;
  const N = PRODUCTS.length;
  let active = 0, spread = innerWidth < 640 ? 150 : 240, moved = false, sx = 0, dragging = false;
  const cards = PRODUCTS.map((p, i) => {
    const a = document.createElement('a');
    a.className = 'pcard'; a.href = '#p-' + p.slug;
    a.innerHTML = `<div class="pc-img"><img src="${POSTERS[p.slug]}" alt="${p.name}" draggable="false"></div><div class="pc-body"><h3>${p.name}</h3><p>${startingPrice(p)}</p><span class="pc-cta">View product &rarr;</span></div>`;
    a.addEventListener('click', e => {
      if (moved) { e.preventDefault(); return; }
      if (i !== active) { e.preventDefault(); setActive(i); return; }
      if (!reduce) { e.preventDefault(); e.stopPropagation(); zoomToProduct(p.slug, a); }
    });
    track.appendChild(a);
    return a;
  });
  PRODUCTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Show ' + p.name);
    b.onclick = () => setActive(i);
    dotsEl.appendChild(b);
  });
  function layout() {
    cards.forEach((el, i) => {
      let d = i - active;
      if (d > N / 2) d -= N;
      if (d < -N / 2) d += N;
      const a = Math.abs(d);
      el.style.transform = `translate(-50%,-50%) translateX(${d * spread}px) rotateY(${-d * 22}deg) scale(${d === 0 ? 1 : 0.82 - 0.05 * (a - 1)})`;
      el.style.opacity = a > 2 ? 0 : 1 - 0.25 * a;
      el.style.zIndex = 10 - a;
      el.style.pointerEvents = a > 2 ? 'none' : 'auto';
      el.classList.toggle('is-active', d === 0);
    });
    [...dotsEl.children].forEach((b, i) => b.classList.toggle('on', i === active));
  }
  function setActive(i) { active = (i + N) % N; layout(); }
  document.getElementById(prevId).onclick = () => setActive(active - 1);
  document.getElementById(nextId).onclick = () => setActive(active + 1);
  track.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; dragging = true; });
  addEventListener('pointermove', e => { if (dragging && Math.abs(e.clientX - sx) > 8) moved = true; });
  addEventListener('pointerup', e => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - sx;
    if (dx < -50) setActive(active + 1);
    else if (dx > 50) setActive(active - 1);
  });
  addEventListener('resize', () => { spread = innerWidth < 640 ? 150 : 240; layout(); });
  layout();
}
initCarousel('carousel', 'dots', 'prev', 'next');
initCarousel('carousel-p', 'dots-p', 'prev-p', 'next-p');
function zoomToProduct(slug, sourceCard) {
  const sourceImage = sourceCard.querySelector('img');
  const clone = sourceImage.cloneNode();
  const rect = sourceImage.getBoundingClientRect();
  clone.style.cssText = `position:fixed;left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;object-fit:cover;border-radius:20px;z-index:120;pointer-events:none`;
  document.body.appendChild(clone);
  gsap.set(clone, { transformOrigin: '50% 50%' });
  const endX = innerWidth < 640 ? innerWidth * 0.5 : innerWidth * 0.29;
  const endY = innerWidth < 640 ? innerHeight * 0.30 : innerHeight * 0.50;
  const endWidth = innerWidth < 640 ? Math.min(innerWidth * 0.78, 360) : Math.min(innerWidth * 0.52, 650);
  const endHeight = innerWidth < 640 ? innerHeight * 0.60 : innerHeight;
  gsap.timeline({ onComplete: () => clone.remove() })
    .to(clone, { left: endX - endWidth / 2, top: endY - endHeight / 2, width: endWidth, height: endHeight, borderRadius: 0, duration: 0.55, ease: 'power3.inOut' })
    .to(sourceCard.closest('.view'), { opacity: 0, duration: 0.25, ease: 'power2.in' }, '-=0.25')
    .call(() => {
      location.hash = 'p-' + slug;
      gsap.set(sourceCard.closest('.view'), { opacity: 1 });
    })
    .to(clone, { opacity: 0, duration: 0.18 }, '-=0.05');
}

/* ================= PRODUCT PAGE ================= */
const vid = document.getElementById('vid');
const pvStage = document.getElementById('pv-stage');
vid.addEventListener('loadedmetadata', () => { duration = vid.duration || 0; });
vid.addEventListener('loadeddata', () => { pvStage.classList.remove('loading'); if (!reduce && vid.currentTime < 0.01) vid.currentTime = 0.01; });
function showStep(i) {
  if (i === lastStep) return;
  lastStep = i;
  const st = BY[currentSlug].story[i];
  document.getElementById('cs').textContent = 'STEP 0' + (i + 1);
  document.getElementById('ch').textContent = st.h;
  document.getElementById('ct').textContent = st.t;
  gsap.fromTo('#caption', { opacity: 0, y: 18, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out' });
  document.querySelectorAll('.rail span').forEach((el, k) => el.classList.toggle('on', k === i));
}
function renderOrder() {
  const p = BY[currentSlug], total = p.price * qty;
  document.getElementById('amt').textContent = fmt(total);
  document.getElementById('sub').textContent = `${fmt(p.price)} each`;
  document.getElementById('qv').textContent = qty;
  document.getElementById('mbp').textContent = fmt(total);
  const msg = `Hi Asha Homemade Foods, I would like to order:\nProduct: ${p.name}\nPack: 1 kg\nQuantity: ${qty}\nTotal: ${fmt(total)}`;
  const link = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  document.getElementById('wa').href = link;
  document.getElementById('mbw').href = link;
}
function setHeart() { document.getElementById('heart').setAttribute('aria-pressed', String(WISH.has(currentSlug))); }
function fillProduct(p) {
  document.getElementById('pv-cat').textContent = p.category;
  document.getElementById('pv-name').textContent = p.name;
  document.getElementById('pv-desc').textContent = p.description;
  vid.poster = POSTERS[p.slug];
  vid.src = VIDEOS[p.slug];
  vid.load();
  pvStage.classList.add('loading');
  setTimeout(() => pvStage.classList.remove('loading'), 3500);
  qty = 1; renderOrder(); setHeart();
  lastStep = -1; showStep(0);
}
document.getElementById('minus').onclick = () => { qty = Math.max(1, qty - 1); renderOrder(); };
document.getElementById('plus').onclick = () => { qty = Math.min(99, qty + 1); renderOrder(); };
document.getElementById('cart').onclick = () => {
  const it = CART.find(x => x.slug === currentSlug);
  if (it) it.qty += qty; else CART.push({ slug: currentSlug, qty });
  refreshBadges(); toast(`${qty} × ${BY[currentSlug].name} added to cart`);
};
document.getElementById('heart').onclick = () => {
  if (WISH.has(currentSlug)) WISH.delete(currentSlug); else WISH.add(currentSlug);
  setHeart(); refreshBadges();
  toast(WISH.has(currentSlug) ? 'Saved to wishlist' : 'Removed from wishlist');
};

/* ================= WISHLIST / CART / DRAWER ================= */
const wishN = document.getElementById('wish-n'), cartN = document.getElementById('cart-n');
const drawer = document.getElementById('drawer'), dbg = document.getElementById('dbg');
function refreshBadges() {
  const c = CART.reduce((a, i) => a + i.qty, 0);
  cartN.textContent = c; cartN.style.display = c ? 'inline-grid' : 'none';
  wishN.textContent = WISH.size; wishN.style.display = WISH.size ? 'inline-grid' : 'none';
}
function cartWA() {
  const total = CART.reduce((a, i) => a + BY[i.slug].price * i.qty, 0);
  const lines = CART.map(i => `${BY[i.slug].name} (1 kg) × ${i.qty} = ${fmt(BY[i.slug].price * i.qty)}`).join('\n');
  return `https://wa.me/${WA}?text=${encodeURIComponent(`Hi Asha Homemade Foods, I would like to order:\n${lines}\nTotal: ${fmt(total)}`)}`;
}
function itemRow(p, extra, actions) { return `<div class="dr-item"><img src="${POSTERS[p.slug]}" alt=""><div class="n"><b>${p.name}</b>${extra}<br>${actions}</div></div>`; }
function renderDrawer() {
  const kind = drawer.dataset.kind, body = document.getElementById('dr-body'), foot = document.getElementById('dr-foot'), title = document.getElementById('dr-title');
  if (kind === 'wish') {
    title.textContent = `Wishlist (${WISH.size})`;
    body.innerHTML = WISH.size ? [...WISH].map(s => itemRow(BY[s], `<small>1 kg · ${fmt(BY[s].price)}</small>`,
      `<a href="#p-${s}" onclick="closeDrawer()">View</a><button data-act="wish-rm" data-s="${s}">Remove</button>`)).join('') : '<div class="dr-empty">Your wishlist is empty</div>';
    foot.innerHTML = '';
  } else {
    const count = CART.reduce((a, i) => a + i.qty, 0), total = CART.reduce((a, i) => a + BY[i.slug].price * i.qty, 0);
    title.textContent = `Cart (${count})`;
    body.innerHTML = CART.length ? CART.map(i => itemRow(BY[i.slug], `<small>Qty ${i.qty} · ${fmt(BY[i.slug].price * i.qty)}</small>`,
      `<button data-act="cart-rm" data-s="${i.slug}">Remove</button>`)).join('') : '<div class="dr-empty">Your cart is empty</div>';
    foot.innerHTML = CART.length ? `<div class="tot"><span>Total</span><span>${fmt(total)}</span></div><a href="${cartWA()}" target="_blank" rel="noopener">Order on WhatsApp</a>` : '';
  }
}
function openDrawer(kind) { drawer.dataset.kind = kind; renderDrawer(); drawer.classList.add('open'); dbg.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }
function closeDrawer() { drawer.classList.remove('open'); dbg.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
document.getElementById('dr-body').addEventListener('click', e => {
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const s = b.dataset.s;
  if (b.dataset.act === 'wish-rm') WISH.delete(s);
  if (b.dataset.act === 'cart-rm') CART.splice(CART.findIndex(i => i.slug === s), 1);
  refreshBadges(); renderDrawer(); if (currentSlug) setHeart();
});
document.getElementById('btn-wish').onclick = () => openDrawer('wish');
document.getElementById('btn-cart').onclick = () => openDrawer('cart');
document.getElementById('dr-close').onclick = closeDrawer;
dbg.onclick = closeDrawer;
addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
refreshBadges();

/* ================= SEARCH ================= */
const srEl = document.getElementById('sr'), srIn = document.getElementById('srq');
srIn.addEventListener('input', () => {
  const q = srIn.value.trim().toLowerCase();
  if (!q) { srEl.classList.remove('open'); srEl.innerHTML = ''; return; }
  const hits = PRODUCTS.filter(p => (p.name + ' ' + p.category).toLowerCase().includes(q));
  srEl.innerHTML = hits.length
    ? hits.map(p => `<a href="#p-${p.slug}"><img src="${POSTERS[p.slug]}" alt=""><span><b>${p.name}</b><small>${fmt(p.price)} · 1 kg</small></span></a>`).join('')
    : '<p class="sr-empty">No products found</p>';
  srEl.classList.add('open');
});
srIn.addEventListener('keydown', e => { if (e.key === 'Enter') { const f = srEl.querySelector('a'); if (f) f.click(); } });
srEl.addEventListener('click', () => { srEl.classList.remove('open'); srIn.value = ''; });
document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) srEl.classList.remove('open'); });

/* ================= FAQ + ENQUIRY + CONTACT FORMS ================= */
const TOPICS = [['all', 'All Questions'], ['products', 'Products'], ['orders', 'Orders & Payments'], ['shipping', 'Shipping & Delivery'], ['returns', 'Returns & Refunds'], ['account', 'Account & Support']];
const FAQ_STATE = {};
const $p = (pfx, id) => document.getElementById(pfx + id);
function renderTopics(pfx) {
  const box = $p(pfx, 'topics'); if (!box) return;
  const cat = FAQ_STATE[pfx].cat;
  box.innerHTML = TOPICS.map(([k, label]) => `<button class="topic ${k === cat ? 'on' : ''}" data-cat="${k}">${label}<span>›</span></button>`).join('');
}
function renderFaq(pfx) {
  const list = $p(pfx, 'faq-list'); if (!list) return;
  const q = $p(pfx, 'faq-q').value.trim().toLowerCase(), cat = FAQ_STATE[pfx].cat;
  const hits = FAQS.filter(f => (cat === 'all' || f.c === cat) && (f.q + ' ' + f.a).toLowerCase().includes(q));
  list.innerHTML = hits.length
    ? hits.map((f, i) => `<div class="fq ${i === 0 ? 'open' : ''}"><button class="fq-h" aria-expanded="${i === 0}"><span class="qi">Q</span><span>${f.q}</span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></i></button><div class="fq-a"><p>${f.a}</p></div></div>`).join('')
    : '<p class="fq-empty">No questions found. Try another search or topic.</p>';
}
function sendForm(form, okEl, prefix, countEl) {
  if (!form.reportValidity()) return;
  const d = Object.fromEntries(new FormData(form));
  const body = Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`${prefix}\n${body}`)}`, '_blank', 'noopener');
  okEl.textContent = 'Thank you! Your enquiry is ready to send on WhatsApp. We will get back to you shortly.';
  form.reset(); if (countEl) countEl.textContent = '0';
}
function initForms(pfx) {
  if (!$p(pfx, 'topics')) return;
  FAQ_STATE[pfx] = { cat: 'all' };
  $p(pfx, 'topics').addEventListener('click', e => {
    const b = e.target.closest('button[data-cat]'); if (!b) return;
    FAQ_STATE[pfx].cat = b.dataset.cat; renderTopics(pfx); renderFaq(pfx);
  });
  $p(pfx, 'faq-q').addEventListener('input', () => renderFaq(pfx));
  $p(pfx, 'faq-list').addEventListener('click', e => {
    const h = e.target.closest('.fq-h'); if (!h) return;
    const card = h.parentElement, open = !card.classList.contains('open');
    card.classList.toggle('open', open); h.setAttribute('aria-expanded', String(open));
  });
  const sel = $p(pfx, 'enq-product');
  sel.innerHTML += PRODUCTS.map(p => `<option>${p.name}</option>`).join('') + '<option>Other</option>';
  const msg = $p(pfx, 'enq-msg'), cnt = $p(pfx, 'enq-count');
  msg.addEventListener('input', () => { cnt.textContent = msg.value.length; });
  $p(pfx, 'enq-form').addEventListener('submit', e => { e.preventDefault(); sendForm(e.target, $p(pfx, 'enq-ok'), 'Enquiry from website', cnt); });
  $p(pfx, 'ct-form').addEventListener('submit', e => { e.preventDefault(); sendForm(e.target, $p(pfx, 'ct-ok'), 'Contact message from website', null); });
  renderTopics(pfx); renderFaq(pfx);
}

/* ================= VIEWS, ROUTING, TRANSITIONS ================= */
const VIEWS = {
  home: 'view-home',
  'p': 'view-product',
  faq: 'page-faq',
  enquiries: 'page-enquiries',
  'contact-us': 'page-contact',
  'about-page': 'page-about',
  'products-page': 'page-products'
};
const PAGE_HASHES = new Set(['#faq', '#enquiries', '#contact-us', '#about-page', '#products-page']);
function showView(id) { document.querySelectorAll('.view').forEach(v => v.classList.toggle('hidden', v.id !== id)); }
function leaveAll() {
  if (homeCtx) { homeCtx.revert(); homeCtx = null; }
  if (productCtx) { productCtx.revert(); productCtx = null; }
  vid.pause();
}
function showHome(sec) {
  if (current !== 'home') { leaveAll(); current = 'home'; showView('view-home'); setNav('home'); initHome(); window.scrollTo(0, 0); requestAnimationFrame(() => ScrollTrigger.refresh()); }
  if (sec) { const el = document.getElementById(sec); if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' }); }
}
function showProduct(slug) {
  if (current === 'p-' + slug) return;
  leaveAll();
  current = 'p-' + slug; currentSlug = slug;
  showView('view-product'); setNav(null);
  fillProduct(BY[slug]);
  window.scrollTo(0, 0);
  productCtx = gsap.context(() => {
    ScrollTrigger.create({ trigger: '#pv-track', start: 'top top', end: 'bottom bottom', scrub: 1,
      onUpdate: self => {
        const p = self.progress;
        document.getElementById('fill').style.height = (p * 100) + '%';
        showStep(stepFor(p));
        if (duration) vid.currentTime = p * duration;
      } });
  }, document.getElementById('view-product'));
  requestAnimationFrame(() => ScrollTrigger.refresh());
  setTimeout(() => ScrollTrigger.refresh(), 800);
}
function showPage(name) {
  if (current === name) return;
  leaveAll(); current = name;
  const id = VIEWS[name];
  showView(id); setNav(name);
  window.scrollTo(0, 0);
  if (name === 'about-page') pageAboutFx(id);
  gsap.fromTo(`#${id} .rv`, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power3.out', clearProps: 'transform' });
  requestAnimationFrame(() => ScrollTrigger.refresh());
}
function pageAboutFx(id) {
  const page = document.getElementById(id);
  if (!page || reduce) return;
  gsap.fromTo('.about-page-copy', { clipPath: 'inset(12% 8% 12% 8%)', opacity: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1, ease: 'power3.out' });
}
function route() {
  const h = location.hash.slice(1);
  if (h.startsWith('p-') && BY[h.slice(2)]) return showProduct(h.slice(2));
  if (h === 'faq' || h === 'enquiries' || h === 'contact-us' || h === 'about-page' || h === 'products-page') return showPage(h);
  if (h === 'contact') return showHome('contact');
  return showHome(h && document.getElementById(h) ? h : null);
}

/* page transition on every internal link */
const wipeEl = document.getElementById('wipe');
let wiping = false;
function fadeTo(hash) {
  if (wiping || reduce) { location.hash = hash.slice(1); return; }
  wiping = true;
  const logo = wipeEl.querySelector('img');
  gsap.set(wipeEl, { opacity: 0 });
  gsap.set(logo, { opacity: 0, scale: 0.82 });
  gsap.timeline({ onComplete: () => { wiping = false; } })
    .to(wipeEl, { opacity: 1, duration: 0.28, ease: 'power2.out' })
    .to(logo, { opacity: 1, scale: 1, duration: 0.22, ease: 'back.out(1.5)' }, '-=0.08')
    .call(() => { location.hash = hash.slice(1); })
    .to(logo, { opacity: 0, scale: 1.08, duration: 0.18, ease: 'power2.in' })
    .to(wipeEl, { opacity: 0, duration: 0.28, ease: 'power2.inOut' }, '-=0.03');
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const h = a.getAttribute('href');
  if (h.length < 2 || wiping || reduce || h === location.hash) return;
  const targetEl = document.querySelector(h);
  if (current === 'home' && targetEl && ['home', 'about', 'products', 'contact'].includes(h.slice(1))) {
    e.preventDefault();
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (h === '#contact') history.replaceState(null, '', '#contact');
    return;
  }
  if (h.startsWith('#p-')) return;
  e.preventDefault();
  fadeTo(h);
});
addEventListener('hashchange', route);

/* ================= INIT ================= */
initForms('');
initForms('h-');
route();
