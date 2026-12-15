const BUSINESS = {
  name: 'AB Onion Traders',
  phone: '673839299',
  whatsappVerified: false
};

const PRODUCTS = [
  {
    name: 'Golta',
    description:
      'Quality Golta onions sourced through our trusted farmer network and supplied according to wholesale market requirements.',
    image:'images/Golta.jpg'
  },
  {
    name: 'Golti',
    description:
      'Carefully sourced Golti onions available for customers seeking specific sizes and grades for their trading requirements.',
    image:'images/golti.jpg'
  },
  {
    name: 'Garva',
    description:
      'Reliable supplies of Garva onions, sourced to meet different wholesale and trading needs.',
    image:'images/garva.jpg'
  },
  {
    name: 'Old Onions',
    description:
      'Stored onions offered according to availability, quality requirements, and wholesale market demand.',
    image:'images/old onions.jpg'
  },
  {
    name:'Pink Onions',
    description:
      'Vibrant pink onions selected for customers seeking distinctive colour, size, and wholesale quality.',
    image:'images/pink onion.jpg'
  }
];

const FEATURES = [
  ['♧', 'Trusted Farmer Network', 'Strong relationships with over 1500 farmers.'],
  ['◷', 'Established Experience', 'Serving the onion trading industry since 2011.'],
  ['◌', 'Quality-Focused Sourcing', 'Supplying onions according to different market requirements.'],
  ['↗', 'Competitive Pricing', 'Offering competitive market-based pricing.'],
  ['⌁', 'Reliable Supply Network', 'Connecting agricultural producers with wholesale buyers.'],
  ['∞', 'Long-Term Partnerships', 'Building lasting relationships with farmers, wholesalers, and business partners.']
];

const productGrid = document.getElementById('product-grid');
const featureGrid = document.getElementById('feature-grid');

productGrid.innerHTML = PRODUCTS.map((product, index) => (
  '<article class="product-card reveal">' +
    '<div class="product-photo" style="background-image: url(\'' + product.image + '\')"></div>' +
    '<div class="product-info">' +
      '<span class="product-no">0' + (index + 1) + ' / PRODUCT</span>' +
      '<h3>' + product.name + '</h3>' +
      '<p>' + product.description + '</p>' +
      '<button class="enquire" data-product="' + product.name + '">' +
        'ENQUIRE NOW <span>↗</span>' +
      '</button>' +
    '</div>' +
  '</article>'
)).join('');

featureGrid.innerHTML = FEATURES.map(([icon, title, description]) => (
  '<article class="feature reveal">' +
    '<span class="feature-icon">' + icon + '</span>' +
    '<h3>' + title + '</h3>' +
    '<p>' + description + '</p>' +
  '</article>'
)).join('');

const header = document.querySelector('.site-header');
const topButton = document.querySelector('.floating-top');
const nav = document.querySelector('.main-nav');
const menu = document.querySelector('.menu-toggle');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', scrollY > 40);
  topButton.classList.toggle('visible', scrollY > 500);
  setActiveNav();
});

menu.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

const languageSelect = document.getElementById('language-select');
const languageContent = {
  en: {
    nav: ['Home', 'About', 'Products', 'Why Choose Us', 'Contact'],
    title: 'Connecting farmers<br>to markets.<br><span>Delivering quality</span><br>onions worldwide.',
    copy: 'Your trusted partner in onion trading and exports since 2011. Connecting farmers with wholesalers through quality products, transparent business practices, and dependable supply solutions.',
    productsButton: 'EXPLORE OUR PRODUCTS',
    contactButton: 'CONTACT US'
  },
  mr: {
    nav: ['मुख्यपृष्ठ', 'आमच्याबद्दल', 'उत्पादने', 'आम्हाला का निवडावे', 'संपर्क'],
    title: 'शेतकऱ्यांना बाजाराशी<br>जोडत आहोत.<br><span>उत्तम कांदे</span><br>जगभर पोहोचवत आहोत.',
    copy: '२०११ पासून कांदा व्यापार आणि निर्यातीतील तुमचा विश्वासू भागीदार. दर्जेदार उत्पादने, पारदर्शक व्यवहार आणि विश्वासार्ह पुरवठ्याद्वारे शेतकरी व घाऊक विक्रेत्यांना जोडत आहोत.',
    productsButton: 'उत्पादने पहा',
    contactButton: 'संपर्क करा'
  },
  kn: {
    nav: ['ಮುಖಪುಟ', 'ನಮ್ಮ ಬಗ್ಗೆ', 'ಉತ್ಪನ್ನಗಳು', 'ನಮ್ಮನ್ನೇ ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು', 'ಸಂಪರ್ಕಿಸಿ'],
    title: 'ರೈತರನ್ನು ಮಾರುಕಟ್ಟೆಗಳಿಗೆ<br>ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.<br><span>ಗುಣಮಟ್ಟವನ್ನು ತಲುಪಿಸುತ್ತೇವೆ</span><br>ಈರುಳ್ಳಿಯನ್ನು ವಿಶ್ವದಾದ್ಯಂತ.',
    copy: '2011ರಿಂದ ಈರುಳ್ಳಿ ವ್ಯಾಪಾರ ಮತ್ತು ರಫ್ತಿನಲ್ಲಿ ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಪಾಲುದಾರ. ಗುಣಮಟ್ಟದ ಉತ್ಪನ್ನಗಳು, ಪಾರದರ್ಶಕ ವ್ಯವಹಾರ ಮತ್ತು ನಂಬಿಕಸ್ಥ ಪೂರೈಕೆ ಪರಿಹಾರಗಳ ಮೂಲಕ ರೈತರನ್ನು ಸಗಟು ವ್ಯಾಪಾರಿಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.',
    productsButton: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
    contactButton: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ'
  }
};

function applyLanguage(language) {
  const content = languageContent[language] || languageContent.en;
  const navLinks = nav.querySelectorAll('a');

  navLinks.forEach((link, index) => {
    link.textContent = content.nav[index];
  });

  document.querySelector('.hero h1').innerHTML = content.title;
  document.querySelector('.hero-copy').textContent = content.copy;
  document.querySelector('.button-copper').childNodes[0].textContent =
    content.productsButton + ' ';
  document.querySelector('.light-link').childNodes[0].textContent =
    content.contactButton + ' ';
  document.documentElement.lang = language === 'mr' || language === 'kn' ? language : 'en';
}

languageSelect.addEventListener('change', (event) => {
  applyLanguage(event.target.value);
});

function setActiveNav() {
  let currentSection = 'home';

  document.querySelectorAll('main section[id]').forEach((section) => {
    if (scrollY >= section.offsetTop - 160) {
      currentSection = section.id;
    }
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === '#' + currentSection
    );
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((element) => {
  revealObserver.observe(element);
});

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const element = entry.target;
      const target = Number(element.dataset.count);
      const step = Math.max(1, Math.round(target / 35));
      let value = 0;

      const tick = () => {
        value = Math.min(target, value + step);
        element.firstChild.textContent = value.toLocaleString();

        if (value < target) {
          requestAnimationFrame(tick);
        }
      };

      tick();
      countObserver.unobserve(element);
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll('[data-count]').forEach((element) => {
  countObserver.observe(element);
});

document.addEventListener('click', (event) => {
  const button = event.target.closest('.enquire');

  if (!button) {
    return;
  }

  document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
});

// AB Onions farm-to-market loading journey. Progress values are normalized to 0–1.
(() => {
  const loader = document.querySelector('.ab-loader');
  if (!loader) return;

  const BLACK_SCREEN_MS = 280;
  const DURATION = 5400;
  const HOLD_AFTER_END = 300;
  // Tweak these normalized timings to speed up or slow down any beat.
  const timing = {
    tractorDrive: [0, 0.20],
    tractorFadeIn: [0, 0.04],
    shopTractorFade: [0.24, 0.34],
    shopTruckFade: [0.42, 0.52],
    sackFlights: [0.46, 0.58],
    mapRise: [0.60, 0.76],
    mapFlatten: [0.60, 0.76],
    deliveries: [0.76, 0.99]
  };
  const captions = [
    { at: 0, title: 'Fresh from the farm', copy: 'Carefully sourced onions begin their journey with trusted farmers.' },
    { at: 0.32, title: 'Trusted quality, every variety', copy: 'Fresh red, white and yellow onions reach wholesale and retail sellers.' },
    { at: 0.60, title: 'Delivered across India', copy: 'From Nashik, dependable supply reaches customers across the country.' }
  ];
  // Edit this list to change destinations or their stagger order.
  const cities = [
    { name: 'Delhi', path: 'ab-route-delhi', delay: 0.00 },
    { name: 'Ahmedabad', path: 'ab-route-ahmedabad', delay: 0.025 },
    { name: 'Kolkata', path: 'ab-route-kolkata', delay: 0.050 },
    { name: 'Hyderabad', path: 'ab-route-hyderabad', delay: 0.075 },
    { name: 'Bengaluru', path: 'ab-route-bengaluru', delay: 0.100 },
    { name: 'Chennai', path: 'ab-route-chennai', delay: 0.125 }
  ];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const camera = loader.querySelector('.ab-camera');
  const ground = loader.querySelector('.ab-ground');
  const tractor = loader.querySelector('.ab-tractor');
  const shopTractor = loader.querySelector('.ab-shop-tractor');
  const shopTruck = loader.querySelector('.ab-shop-truck');
  const sacks = [...loader.querySelectorAll('.ab-sacks i')];
  const mapLayer = loader.querySelector('.ab-map-layer');
  const map = loader.querySelector('.ab-map');
  const truckGroup = loader.querySelector('.ab-trucks');
  const progressBar = loader.querySelector('.ab-progress-fill');
  const progressTrack = loader.querySelector('.ab-progress');
  const captionTitle = loader.querySelector('.ab-caption-title');
  const captionCopy = loader.querySelector('.ab-caption-copy');
  const skipButton = loader.querySelector('.ab-skip');
  const svgNS = 'http://www.w3.org/2000/svg';
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const smooth = (a, b, value) => {
    const t = clamp((value - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  const mix = (a, b, t) => a + (b - a) * t;
  const cityNodes = new Map([...loader.querySelectorAll('.ab-city[data-city]')].map((node) => [node.dataset.city, node]));
  const truckNodes = cities.map((city) => {
    const image = document.createElementNS(svgNS, 'image');
    image.setAttribute('href', 'images/truck.png');
    image.setAttribute('width', '62');
    image.setAttribute('height', '32');
    image.setAttribute('aria-hidden', 'true');
    truckGroup.appendChild(image);
    return { ...city, pathNode: loader.querySelector('#' + city.path), image, length: 0 };
  });
  truckNodes.forEach((truck) => { truck.length = truck.pathNode.getTotalLength(); });
  const sackStates = sacks.map((element, index) => ({ element, delay: index * 0.15 }));
  let frameRequest = 0;
  let blackTimeout = 0;
  let finishTimeout = 0;
  let startTime = 0;
  let lastCaption = -1;
  let closed = false;

  function setCaption(p) {
    let index = 0;
    for (let i = 1; i < captions.length; i += 1) if (p >= captions[i].at) index = i;
    if (index === lastCaption) return;
    lastCaption = index;
    captionTitle.textContent = captions[index].title;
    captionCopy.textContent = captions[index].copy;
  }

  function render(p) {
    const drive = smooth(...timing.tractorDrive, p);
    const sceneShop = smooth(...timing.shopTractorFade, p);
    const sceneTruck = smooth(...timing.shopTruckFade, p);
    const sackProgress = clamp((p - timing.sackFlights[0]) / (timing.sackFlights[1] - timing.sackFlights[0]));
    const mapProgress = smooth(...timing.mapRise, p);
    const flatten = smooth(...timing.mapFlatten, p);

    progressBar.style.width = (p * 100).toFixed(2) + '%';
    progressTrack.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    setCaption(p);
    ground.style.setProperty('--ab-ground-scale', (1 + 0.07 * clamp(p / 0.60)).toFixed(4));
    const tractorX = mix(240, 0, drive);
    const bounce = p < timing.tractorDrive[1] ? Math.sin(p * Math.PI * 26) * (1 - drive) * 2.1 : 0;
    tractor.style.opacity = (smooth(...timing.tractorFadeIn, p) * (1 - smooth(0.42, 0.50, p))).toFixed(3);
    tractor.style.transform = `translate(${tractorX}%, ${bounce}%)`;
    shopTractor.style.opacity = sceneShop.toFixed(3);
    shopTruck.style.opacity = sceneTruck.toFixed(3);
    camera.style.transform = `translateY(${(mapProgress * 100).toFixed(3)}%)`;
    mapLayer.style.background = `linear-gradient(180deg,#2a0038 0%,#b1b2e2 100%)`;
    map.style.transform = `rotateX(${mix(60, 0, flatten).toFixed(2)}deg)`;

    sackStates.forEach(({ element, delay }) => {
      const t = clamp((sackProgress - delay) / 0.34);
      const x = mix(430, 600, t);
      const arc = Math.sin(t * Math.PI) * (48 + delay * 80);
      const y = mix(495, 548, t) - arc;
      element.style.left = (x / 1347 * 100).toFixed(3) + '%';
      element.style.top = (y / 678 * 100).toFixed(3) + '%';
      element.style.opacity = t > 0 && t < 0.98 ? String(Math.min(1, t * 5, (1 - t) * 7)) : '0';
      element.style.transform = `translate(-50%,-50%) rotate(${mix(-12, 18, t).toFixed(1)}deg)`;
    });

    truckNodes.forEach((truck) => {
      const local = clamp((p - timing.deliveries[0] - truck.delay) / 0.10);
      const point = truck.pathNode.getPointAtLength(truck.length * local);
      const next = truck.pathNode.getPointAtLength(truck.length * Math.min(1, local + 0.01));
      const rightward = next.x >= point.x;
      const width = 62;
      truck.image.style.opacity = local > 0.015 && local < 0.99 ? '1' : '0';
      truck.image.setAttribute('x', '0');
      truck.image.setAttribute('y', '-16');
      truck.image.setAttribute('transform', `translate(${(point.x + width / 2).toFixed(2)} ${point.y.toFixed(2)}) scale(${rightward ? -1 : 1} 1) translate(${-width / 2} 0)`);
      const city = cityNodes.get(truck.name);
      if (city) city.style.opacity = local >= 0.99 ? '1' : '0';
    });
    const hub = cityNodes.get('Nashik');
    if (hub) hub.style.opacity = p >= 0.60 ? '1' : '0';
  }

  function closeLoader(immediate = false) {
    if (closed) return;
    closed = true;
    if (frameRequest) cancelAnimationFrame(frameRequest);
    if (blackTimeout) clearTimeout(blackTimeout);
    if (finishTimeout) clearTimeout(finishTimeout);
    document.body.classList.remove('ab-loading');
    document.removeEventListener('keydown', onKeyDown);
    loader.setAttribute('aria-hidden', 'true');
    if (immediate) {
      loader.classList.add('is-done');
      return;
    }
    loader.classList.add('is-hiding');
    const markDone = () => loader.classList.add('is-done');
    loader.addEventListener('transitionend', markDone, { once: true });
    setTimeout(markDone, 650);
  }

  function onKeyDown(event) {
    if (event.key === 'Escape') closeLoader(false);
  }

  function step(now) {
    if (closed) return;
    if (reducedMotion.matches) {
      closeLoader(true);
      return;
    }
    if (!startTime) startTime = now;
    const p = clamp((now - startTime) / DURATION);
    render(p);
    if (p < 1) {
      frameRequest = requestAnimationFrame(step);
    } else {
      frameRequest = 0;
      finishTimeout = setTimeout(() => closeLoader(false), HOLD_AFTER_END);
    }
  }

  if (reducedMotion.matches) {
    closeLoader(true);
    return;
  }

  document.body.classList.add('ab-loading');
  skipButton?.addEventListener('click', () => closeLoader(false));
  document.addEventListener('keydown', onKeyDown);
  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches) closeLoader(true);
  });
  render(0);
  blackTimeout = setTimeout(() => {
    if (closed) return;
    loader.classList.remove('is-black');
    frameRequest = requestAnimationFrame(step);
  }, BLACK_SCREEN_MS);
})();

