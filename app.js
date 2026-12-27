/**
 * ============================================================================
 *  SINGLE EDITABLE CLIENT CONFIGURATION
 *  Edit values in SITE_CONFIG below to rebrand this template for any gym client.
 * ============================================================================
 */
const SITE_CONFIG = {
  brand: {
    name: 'IronCraft Fitness',
    wordmark: 'IRONCRAFT',
    year: '2026',
  },

  whatsapp: {
    // Digits only with country code (no +, spaces, or dashes)
    number: '919845012345',
    defaultMessage: 'Hi IronCraft Fitness! I would like to know about your membership fees and free trial.',
    tooltip: 'Ask about fees',
  },

  contact: {
    phoneDisplay: '+91 98450 12345',
    phoneHref: 'tel:+919845012345',
    email: 'hello@ironcraftfitness.in',
    address: '748, 12th Main, 100 Feet Road, Indiranagar, Bengaluru 560038',
    landmark: 'Near Indiranagar Metro Station (Exit B)',
    hours: 'Mon–Sat: 6:00 AM – 10:00 PM · Sun: 7:00 AM – 2:00 PM',
    instagramHandle: '@ironcraftfitness.blr',
    instagramUrl: 'https://instagram.com/ironcraftfitness.blr',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=100%20Feet%20Road%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560038&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru+560038',
  },

  hero: {
    locationLabel: 'Indiranagar, Bengaluru',
    headline: 'Build Real Strength in Indiranagar.',
    subheadline:
      'Modern strength equipment, certified personal trainers, and a no-ego community—open 6 AM to 10 PM daily.',
    primaryCta: 'Claim a Free 1-Day Pass',
    secondaryCta: 'View Membership Plans ↓',
    image: 'assets/hero-gym.jpg',
  },

  trustStrip: [
    { icon: 'star', text: '4.8★ Google Rating (240+ Reviews)' },
    { icon: 'car', text: 'Free Parking' },
    { icon: 'shield', text: 'AC Floor & Lockers' },
  ],

  stats: [
    {
      icon: 'maximize',
      stepLabel: 'Floor Space',
      title: '10,000+ sq. ft.',
      description: 'Spacious floor with zero wait times for racks.',
    },
    {
      icon: 'users',
      stepLabel: 'Certified Coaches',
      title: '6 Certified Coaches',
      description: 'Real guidance, not just someone standing by the desk.',
    },
    {
      icon: 'clock',
      stepLabel: '365-Day Access',
      title: 'Open 365 Days',
      description: 'Early morning and late evening slots that fit your schedule.',
    },
    {
      icon: 'sparkles',
      stepLabel: 'Cleanliness',
      title: 'Clean & Maintained',
      description: 'Sanitized equipment, showers, and secure lockers.',
    },
  ],

  pricing: {
    headline: 'Simple Pricing. No Hidden Fees.',
    subheadline: 'Pick a plan that fits your routine—pause or upgrade anytime.',
    footnote: 'Day passes and 1-on-1 Personal Training packages available at the front desk.',
    plans: [
      {
        name: 'Monthly',
        price: '₹2,500',
        period: '/month',
        effectiveNote: 'Flexible month-to-month',
        badge: null,
        featured: false,
        features: [
          'Full gym & cardio access',
          'Locker access',
          'Starter orientation',
        ],
        ctaLabel: 'Enquire on WhatsApp',
        whatsappMessage:
          'Hi IronCraft Fitness! I am interested in the Monthly plan (₹2,500/month). Please share joining details.',
      },
      {
        name: 'Half-Yearly',
        price: '₹12,000',
        period: '/6 months',
        effectiveNote: '₹2,000/month effective · Save ₹3,000',
        badge: 'Most Popular',
        featured: true,
        features: [
          'Everything in Monthly',
          'Unlimited group classes',
          '2 free PT sessions',
        ],
        ctaLabel: 'Enquire on WhatsApp',
        whatsappMessage:
          'Hi IronCraft Fitness! I am interested in the Half-Yearly plan (₹12,000/6 months). Please share next steps.',
      },
      {
        name: 'Annual',
        price: '₹20,000',
        period: '/year',
        effectiveNote: '₹1,667/month effective · Save ₹10,000',
        badge: 'Best Value',
        featured: false,
        features: [
          'Everything in Half-Yearly',
          'Free membership freeze (30 days)',
          'Diet consultation',
        ],
        ctaLabel: 'Enquire on WhatsApp',
        whatsappMessage:
          'Hi IronCraft Fitness! I am interested in the Annual plan (₹20,000/year). Can I schedule a gym tour?',
      },
    ],
  },

  trainersHeadline: 'Coached by People Who Actually Care.',
  trainers: [
    {
      name: 'Rohan Kulkarni',
      title: 'Head Strength Coach',
      tag: 'CSCS Certified · Powerlifting & Form',
      photo: 'assets/coach-rohan.jpg',
    },
    {
      name: 'Meera Nair',
      title: 'Senior Fitness Coach',
      tag: 'ACE Certified · Fat Loss & Mobility',
      photo: 'assets/coach-meera.jpg',
    },
    {
      name: 'Vikram Deshmukh',
      title: 'Conditioning Coach',
      tag: 'NASM-CPT · Functional & Hypertrophy',
      photo: 'assets/coach-vikram.jpg',
    },
    {
      name: 'Ananya Rao',
      title: "Women's Strength Specialist",
      tag: 'ISSA Certified · Pre/Post-Natal & Tone',
      photo: 'assets/coach-ananya.jpg',
    },
  ],

  resultsHeadline: 'Real Members. Real Progress.',
  reviews: [
    {
      quote:
        'Cleanest squat racks in Indiranagar and I never have to wait even at 7 PM. Coach Rohan fixed my deadlift form in week one and my back pain vanished.',
      author: 'Karthik',
      source: 'Google Review',
      rating: 5,
    },
    {
      quote:
        'Zero intimidating vibe here—everyone is focused and respectful. Ananya helped me build a realistic 4-day routine after my pregnancy and I feel stronger than ever.',
      author: 'Shruti',
      source: 'Google Review',
      rating: 5,
    },
    {
      quote:
        'Joined for the transparent pricing and stayed for the community. Lost 8 kg in four months without crash dieting because Meera actually checks in every week.',
      author: 'Siddharth',
      source: 'Google Review',
      rating: 5,
    },
  ],

  transformations: [
    {
      beforeImage: 'assets/transform-1-before.jpg',
      afterImage: 'assets/transform-1-after.jpg',
      altBefore: 'Member on Day 1 before starting strength training',
      altAfter: 'Member at Month 4 after 4x/week strength training',
      beforeLabel: 'Day 1',
      afterLabel: 'Month 4',
      stat: '-9 kg in 4 months with 4x/week strength training',
    },
    {
      beforeImage: 'assets/transform-2-before.jpg',
      afterImage: 'assets/transform-2-after.jpg',
      altBefore: 'Member on Day 1 before guided fat loss coaching',
      altAfter: 'Member at Month 4 after 16 weeks of guided lifting',
      beforeLabel: 'Day 1',
      afterLabel: 'Month 4',
      stat: '-7.5 kg & +30 kg squat PR in 16 weeks',
    },
    {
      beforeImage: 'assets/transform-3-before.jpg',
      afterImage: 'assets/transform-3-after.jpg',
      altBefore: 'Member on Day 1 before hypertrophy and conditioning',
      altAfter: 'Member at Month 5 with sustainable nutrition coaching',
      beforeLabel: 'Day 1',
      afterLabel: 'Month 5',
      stat: '-11 kg fat loss with sustainable nutrition coaching',
    },
  ],

  faqHeadline: 'Common Questions',
  faqs: [
    {
      question: 'Do you have parking for bikes and cars?',
      answer:
        'Yes. We have dedicated basement parking for two-wheelers and complimentary street-level car parking right outside the building, plus easy access 3 minutes from Indiranagar Metro Station.',
    },
    {
      question: 'Are there any registration or hidden fees?',
      answer:
        'None at all. The prices listed above are the exact fees you pay—no surprise signup charges, keycard fees, or forced annual renewals. Standard GST is clearly shown on your invoice.',
    },
    {
      question: 'Can I freeze my membership if I travel?',
      answer:
        'Absolutely. Annual members receive 30 days of complimentary freeze time, and Half-Yearly members can pause for up to 15 days for work travel or recovery—just let the front desk know on WhatsApp.',
    },
    {
      question: 'What should I bring on my first day?',
      answer:
        'Just wear comfortable workout clothes and clean indoor training shoes, and carry a water bottle. We provide filtered cold water, fresh hand towels, day lockers, and shower amenities.',
    },
    {
      question: 'Do you offer women-only hours or female trainers?',
      answer:
        'While our floor is co-ed all day with a respectful, no-ego atmosphere, we have dedicated female coaches—Meera and Ananya—available across morning and evening shifts for 1-on-1 training and guidance.',
    },
  ],

  footer: {
    copyright: '© 2026 IronCraft Fitness',
  },
};

/* ============================================================================
 *  INLINE LUCIDE-STYLE ICON SET (Zero external CDN failure risk)
 * ============================================================================ */
const ICONS = {
  star: `<svg class="trust-strip__star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2.3-4.6A2 2 0 0 0 13.9 4H10a2 2 0 0 0-1.8 1.1L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>`,
  maximize: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  arrowsLR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 7 4 12 9 17"/><polyline points="15 7 20 12 15 17"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.96L.05 24l6.3-1.65a11.87 11.87 0 0 0 5.71 1.46h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.43Zm-8.46 18.32h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.06-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z"/></svg>`,
};

/* Helpers */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildWhatsAppUrl(message) {
  const num = SITE_CONFIG.whatsapp.number.replace(/\D/g, '');
  const text = encodeURIComponent(message || SITE_CONFIG.whatsapp.defaultMessage);
  return `https://wa.me/${num}?text=${text}`;
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

/* ============================================================================
 *  1. HYDRATE PAGE FROM SITE_CONFIG
 * ============================================================================ */
function hydrateSiteConfig() {
  document.title = `${SITE_CONFIG.brand.name} — Strength & Conditioning Gym in ${SITE_CONFIG.hero.locationLabel}`;

  document.querySelectorAll('[data-bind]').forEach((el) => {
    const val = getNestedValue(SITE_CONFIG, el.getAttribute('data-bind'));
    if (typeof val === 'string') el.textContent = val;
  });

  document.querySelectorAll('[data-bind-src]').forEach((el) => {
    const val = getNestedValue(SITE_CONFIG, el.getAttribute('data-bind-src'));
    if (typeof val === 'string') el.setAttribute('src', val);
  });

  // Contact links & map
  const mapIframe = document.getElementById('gym-map-iframe');
  if (mapIframe) {
    mapIframe.src = SITE_CONFIG.contact.mapEmbedUrl;
    mapIframe.title = `${SITE_CONFIG.brand.name} location map`;
  }
  const directionsLink = document.getElementById('directions-link');
  if (directionsLink) directionsLink.href = SITE_CONFIG.contact.directionsUrl;

  const footerPhone = document.getElementById('footer-phone');
  if (footerPhone) {
    footerPhone.href = SITE_CONFIG.contact.phoneHref;
    footerPhone.textContent = SITE_CONFIG.contact.phoneDisplay;
  }
  const footerEmail = document.getElementById('footer-email');
  if (footerEmail) {
    footerEmail.href = `mailto:${SITE_CONFIG.contact.email}`;
    footerEmail.textContent = SITE_CONFIG.contact.email;
  }
  const footerInstagram = document.getElementById('footer-instagram');
  if (footerInstagram) footerInstagram.href = SITE_CONFIG.contact.instagramUrl;

  const waFloat = document.getElementById('wa-float');
  if (waFloat) {
    waFloat.href = buildWhatsAppUrl(SITE_CONFIG.whatsapp.defaultMessage);
    waFloat.setAttribute('aria-label', `Chat with ${SITE_CONFIG.brand.name} on WhatsApp`);
  }

  // Trust strip
  const trustStrip = document.getElementById('trust-strip');
  if (trustStrip) {
    trustStrip.innerHTML = SITE_CONFIG.trustStrip
      .map((item, idx) => {
        const dot = idx > 0 ? '<li class="trust-strip__dot" aria-hidden="true">·</li>' : '';
        return `${dot}<li class="trust-strip__item">${ICONS[item.icon] || ''}<span>${escapeHtml(item.text)}</span></li>`;
      })
      .join('');
  }

  // Facilities Pinned Story + Cards
  const statsGrid = document.getElementById('stats-grid');
  const stepsWrap = document.getElementById('facilities-steps');
  if (statsGrid) {
    statsGrid.innerHTML = SITE_CONFIG.stats
      .map((stat, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
          <article class="stat-card ${idx === 0 ? 'is-active is-lit' : ''}" data-fac-index="${idx}" tabindex="0" role="button" aria-label="Highlight ${num}: ${escapeHtml(stat.title)}">
            <div class="stat-card__top">
              <div class="stat-card__icon">${ICONS[stat.icon] || ICONS.sparkles}</div>
              <span class="stat-card__num">${num}</span>
            </div>
            <h3 class="stat-card__title">${escapeHtml(stat.title)}</h3>
            <p class="stat-card__desc">${escapeHtml(stat.description)}</p>
          </article>
        `;
      })
      .join('');
  }

  if (stepsWrap) {
    stepsWrap.innerHTML = SITE_CONFIG.stats
      .map((stat, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
          <button
            type="button"
            class="facilities-step-btn ${idx === 0 ? 'is-active' : ''}"
            data-fac-step="${idx}"
            role="tab"
            aria-selected="${idx === 0 ? 'true' : 'false'}"
          >
            ${num}
          </button>
        `;
      })
      .join('');
  }

  // Pricing cards (with cursor-reactive spotlight border)
  const pricingGrid = document.getElementById('pricing-grid');
  if (pricingGrid) {
    pricingGrid.innerHTML = SITE_CONFIG.pricing.plans
      .map((plan, idx) => {
        const cardClass = plan.featured
          ? 'plan-card plan-card--featured spotlight-card'
          : 'plan-card spotlight-card';
        const badgeHtml = plan.badge
          ? `<span class="plan-card__badge ${plan.featured ? '' : 'plan-card__badge--subtle'}">${escapeHtml(plan.badge)}</span>`
          : '';
        const btnClass = plan.featured ? 'btn btn--primary' : 'btn btn--whatsapp-outline';
        const featuresHtml = plan.features
          .map((feat) => `<li>${ICONS.check}<span>${escapeHtml(feat)}</span></li>`)
          .join('');

        return `
          <article class="${cardClass} reveal ${idx > 0 ? `reveal-delay-${idx}` : ''}">
            ${badgeHtml}
            <h3 class="plan-card__name">${escapeHtml(plan.name)}</h3>
            <div class="plan-card__price-row">
              <span class="plan-card__price">${escapeHtml(plan.price)}</span>
              <span class="plan-card__period">${escapeHtml(plan.period)}</span>
            </div>
            <p class="plan-card__effective ${plan.featured ? '' : 'plan-card__effective--muted'}">${escapeHtml(plan.effectiveNote)}</p>
            <div class="plan-card__divider" aria-hidden="true"></div>
            <ul class="plan-card__features">${featuresHtml}</ul>
            <a
              class="${btnClass}"
              href="${buildWhatsAppUrl(plan.whatsappMessage)}"
              target="_blank"
              rel="noopener noreferrer"
              style="width: 100%;"
            >
              ${ICONS.whatsapp}
              <span>${escapeHtml(plan.ctaLabel)}</span>
            </a>
          </article>
        `;
      })
      .join('');
  }

  // Trainers grid (with cursor-reactive spotlight border)
  const trainersGrid = document.getElementById('trainers-grid');
  const coachSelect = document.getElementById('input-coach');
  if (trainersGrid) {
    trainersGrid.innerHTML = SITE_CONFIG.trainers
      .map(
        (trainer, idx) => `
          <article class="trainer-card spotlight-card reveal ${idx > 0 ? `reveal-delay-${Math.min(idx, 3)}` : ''}" role="listitem">
            <div class="trainer-card__photo">
              <img
                src="${escapeHtml(trainer.photo)}"
                alt="${escapeHtml(trainer.name)}, ${escapeHtml(trainer.title)}"
                width="600"
                height="800"
              />
            </div>
            <div class="trainer-card__body">
              <h3 class="trainer-card__name">${escapeHtml(trainer.name)}</h3>
              <p class="trainer-card__role">${escapeHtml(trainer.title)}</p>
              <span class="trainer-card__tag">${escapeHtml(trainer.tag)}</span>
              <button
                type="button"
                class="btn btn--secondary btn--sm trainer-card__cta"
                data-open-modal="coach"
                data-modal-title="Intro Session with ${escapeHtml(trainer.name)}"
                data-coach="${escapeHtml(trainer.name)}"
              >
                Book a Free Intro Session
              </button>
            </div>
          </article>
        `
      )
      .join('');
  }

  if (coachSelect) {
    coachSelect.innerHTML =
      '<option value="No preference">No preference</option>' +
      SITE_CONFIG.trainers
        .map((t) => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)} — ${escapeHtml(t.title)}</option>`)
        .join('');
  }

  // Reviews grid
  const reviewsGrid = document.getElementById('reviews-grid');
  if (reviewsGrid) {
    reviewsGrid.innerHTML = SITE_CONFIG.reviews
      .map((rev, idx) => {
        const stars = Array.from({ length: rev.rating }, () =>
          '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
        ).join('');

        return `
          <article class="review-card reveal ${idx > 0 ? `reveal-delay-${idx}` : ''}">
            <div class="review-card__stars" aria-label="${rev.rating} out of 5 stars">${stars}</div>
            <blockquote class="review-card__quote">“${escapeHtml(rev.quote)}”</blockquote>
            <div class="review-card__footer">
              <span class="review-card__author">${escapeHtml(rev.author)}</span>
              <span class="review-card__source">
                <span class="google-dot" aria-hidden="true"></span>
                ${escapeHtml(rev.source)}
              </span>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Interactive Draggable Before / After Sliders
  const transformsGrid = document.getElementById('transforms-grid');
  if (transformsGrid) {
    transformsGrid.innerHTML = SITE_CONFIG.transformations
      .map(
        (item, idx) => `
          <figure class="transform-card reveal ${idx > 0 ? `reveal-delay-${idx}` : ''}">
            <div class="ba-slider" style="--split: 50%;" data-slider-index="${idx}">
              <img
                class="ba-slider__img"
                src="${escapeHtml(item.beforeImage)}"
                alt="${escapeHtml(item.altBefore)}"
                width="670"
                height="756"
              />
              <div class="ba-slider__after-wrap">
                <img
                  class="ba-slider__img"
                  src="${escapeHtml(item.afterImage)}"
                  alt="${escapeHtml(item.altAfter)}"
                  width="670"
                  height="756"
                />
              </div>
              <div class="transform-card__labels" aria-hidden="true">
                <span class="transform-tag">${escapeHtml(item.beforeLabel)}</span>
                <span class="transform-tag transform-tag--after">${escapeHtml(item.afterLabel)}</span>
              </div>
              <input
                type="range"
                class="ba-slider__range"
                min="0"
                max="100"
                value="50"
                aria-label="Compare ${escapeHtml(item.beforeLabel)} and ${escapeHtml(item.afterLabel)} transformation progress"
              />
              <div class="ba-slider__divider" aria-hidden="true">
                <span class="ba-slider__handle">${ICONS.arrowsLR}</span>
              </div>
            </div>
            <figcaption class="transform-card__caption">
              <p class="transform-card__stat">${escapeHtml(item.stat)}</p>
            </figcaption>
          </figure>
        `
      )
      .join('');
  }

  // FAQ accordion
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.innerHTML = SITE_CONFIG.faqs
      .map(
        (item, idx) => `
          <div class="faq-item reveal" data-faq-index="${idx}">
            <button
              type="button"
              class="faq-trigger"
              id="faq-trigger-${idx}"
              aria-expanded="false"
              aria-controls="faq-panel-${idx}"
            >
              <span>${escapeHtml(item.question)}</span>
              <span class="faq-icon" aria-hidden="true">${ICONS.plus}</span>
            </button>
            <div
              class="faq-panel"
              id="faq-panel-${idx}"
              role="region"
              aria-labelledby="faq-trigger-${idx}"
            >
              <div class="faq-panel__inner">
                <p class="faq-answer">${escapeHtml(item.answer)}</p>
              </div>
            </div>
          </div>
        `
      )
      .join('');
  }
}

/* ============================================================================
 *  2. SCROLL-DRIVEN ENGINE (Hero depth, Pinned Facilities, Watermark Parallax)
 *  Automatically disabled on narrow mobile screens & prefers-reduced-motion.
 * ============================================================================ */
function initScrollChoreography() {
  const root = document.documentElement;
  const hero = document.getElementById('top');
  const facTrack = document.getElementById('facilities-track');
  const facSection = document.getElementById('facilities');
  const facActiveIndex = document.getElementById('fac-active-index');
  const facActiveMetric = document.getElementById('fac-active-metric');
  const facActiveDesc = document.getElementById('fac-active-desc');
  const cards = Array.from(document.querySelectorAll('.stat-card'));
  const stepBtns = Array.from(document.querySelectorAll('.facilities-step-btn'));
  const trainersSection = document.getElementById('trainers');
  const resultsSection = document.getElementById('programs');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isPinnedMode = () => window.innerWidth > 1024 && !reduced.matches;
  const isParallaxMode = () => window.innerWidth > 860 && !reduced.matches;

  let currentActiveIdx = 0;
  let ticking = false;

  function setFacilityBeat(index) {
    const safeIdx = Math.max(0, Math.min(SITE_CONFIG.stats.length - 1, index));
    if (safeIdx === currentActiveIdx && facActiveMetric?.textContent === SITE_CONFIG.stats[safeIdx].title) {
      return;
    }
    currentActiveIdx = safeIdx;
    const stat = SITE_CONFIG.stats[safeIdx];
    const num = String(safeIdx + 1).padStart(2, '0');

    if (facActiveIndex) facActiveIndex.textContent = `${num} / 0${SITE_CONFIG.stats.length} · ${stat.stepLabel}`;
    if (facActiveMetric) facActiveMetric.textContent = stat.title;
    if (facActiveDesc) facActiveDesc.textContent = stat.description;

    cards.forEach((card, i) => {
      card.classList.toggle('is-active', i === safeIdx);
      card.classList.toggle('is-lit', i <= safeIdx);
    });

    stepBtns.forEach((btn, i) => {
      const isAct = i === safeIdx;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
  }

  // Click any step tab or card to inspect/jump cleanly
  function jumpToBeat(idx) {
    setFacilityBeat(idx);
    if (isPinnedMode() && facTrack) {
      const rect = facTrack.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = Math.max(1, facTrack.offsetHeight - window.innerHeight);
      const frac = idx / Math.max(1, SITE_CONFIG.stats.length - 1);
      window.scrollTo({ top: trackTop + scrollable * frac, behavior: 'smooth' });
    }
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => jumpToBeat(Number(btn.getAttribute('data-fac-step'))));
  });

  cards.forEach((card) => {
    card.addEventListener('click', () => jumpToBeat(Number(card.getAttribute('data-fac-index'))));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        jumpToBeat(Number(card.getAttribute('data-fac-index')));
      }
    });
  });

  function updateScroll() {
    ticking = false;

    if (!isParallaxMode()) {
      root.style.setProperty('--hero-progress', '0');
      root.style.setProperty('--wm-strength-x', '0px');
      root.style.setProperty('--wm-discipline-x', '0px');
      root.style.setProperty('--wm-results-x', '0px');
      return;
    }

    // 1. Hero → Stats Transition progress (0..1)
    if (hero) {
      const r = hero.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.9)));
      root.style.setProperty('--hero-progress', p.toFixed(4));
    }

    // 2. Pinned Facilities Story beats (desktop only)
    if (isPinnedMode() && facTrack && facSection) {
      const r = facTrack.getBoundingClientRect();
      const scrollable = Math.max(1, r.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / scrollable));
      facSection.style.setProperty('--fac-progress', Math.max(0.18, p).toFixed(4));
      const beat = Math.min(SITE_CONFIG.stats.length - 1, Math.floor(p * SITE_CONFIG.stats.length * 0.999));
      setFacilityBeat(beat);

      // Drift STRENGTH watermark horizontally across pinned section
      const strengthShift = -40 - p * 220;
      root.style.setProperty('--wm-strength-x', `${strengthShift.toFixed(1)}px`);
    } else {
      root.style.setProperty('--wm-strength-x', '0px');
    }

    // 3. Kinetic Watermarks (DISCIPLINE & RESULTS)
    const vh = window.innerHeight;
    if (trainersSection) {
      const r = trainersSection.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const shift = 60 - p * 260;
      root.style.setProperty('--wm-discipline-x', `${shift.toFixed(1)}px`);
    }

    if (resultsSection) {
      const r = resultsSection.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const shift = -180 + p * 260;
      root.style.setProperty('--wm-results-x', `${shift.toFixed(1)}px`);
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  updateScroll();
}

/* ============================================================================
 *  3. CURSOR-REACTIVE SPOTLIGHT BORDERS (Fine-pointer desktop only)
 * ============================================================================ */
function initSpotlightCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    });
  });
}

/* ============================================================================
 *  4. INTERACTIVE DRAGGABLE BEFORE / AFTER COMPARISON SLIDERS
 * ============================================================================ */
function initBeforeAfterSliders() {
  const sliders = document.querySelectorAll('.ba-slider');
  sliders.forEach((slider) => {
    const range = slider.querySelector('.ba-slider__range');
    if (!range) return;

    const applySplit = (val) => {
      const clamped = Math.max(0, Math.min(100, Number(val)));
      slider.style.setProperty('--split', `${clamped}%`);
    };

    range.addEventListener('input', () => applySplit(range.value));
    range.addEventListener('pointerdown', () => slider.classList.add('is-dragging'));
    window.addEventListener('pointerup', () => slider.classList.remove('is-dragging'));
    range.addEventListener('blur', () => slider.classList.remove('is-dragging'));

    // Initialize at 50%
    applySplit(range.value);
  });
}

/* ============================================================================
 *  5. STICKY NAVBAR, ACTIVE LINK & MOBILE MENU
 * ============================================================================ */
function initNavigation() {
  const header = document.getElementById('site-header');
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

  function handleScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  function setMenuOpen(isOpen) {
    if (!mobileMenu || !toggleBtn) return;
    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      const currentlyOpen = mobileMenu.classList.contains('is-open');
      setMenuOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setMenuOpen(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  const sectionIds = ['facilities', 'plans', 'programs', 'trainers', 'contact'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
}

/* ============================================================================
 *  6. FAQ ACCORDION (Single item open at a time)
 * ============================================================================ */
function initFaqAccordion() {
  const faqList = document.getElementById('faq-list');
  if (!faqList) return;

  faqList.addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;

    const currentItem = trigger.closest('.faq-item');
    const isOpening = !currentItem.classList.contains('is-open');

    faqList.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
      openItem.classList.remove('is-open');
      const btn = openItem.querySelector('.faq-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });

    if (isOpening) {
      currentItem.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
}

/* ============================================================================
 *  7. BOOKING MODAL & CONFIRMATION TOAST
 * ============================================================================ */
function initBookingModal() {
  const modalBackdrop = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const form = document.getElementById('booking-form');
  const inputName = document.getElementById('input-name');
  const inputPhone = document.getElementById('input-phone');
  const inputTime = document.getElementById('input-time');
  const groupCoach = document.getElementById('group-coach');
  const inputCoach = document.getElementById('input-coach');

  const toast = document.getElementById('toast');
  const toastTitle = document.getElementById('toast-title');
  const toastDesc = document.getElementById('toast-desc');

  let lastTriggerEl = null;
  let toastTimeout = null;

  function showToast(title, description) {
    if (!toast) return;
    toastTitle.textContent = title;
    toastDesc.textContent = description;
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 5200);
  }

  function clearErrors() {
    form.querySelectorAll('.form-group.has-error').forEach((g) => g.classList.remove('has-error'));
  }

  function openModal({ title, coach }) {
    lastTriggerEl = document.activeElement;
    clearErrors();

    modalTitle.textContent = title || 'Book Your Free Trial';

    if (coach) {
      groupCoach.hidden = false;
      inputCoach.value = coach;
      modalSubtitle.textContent = `Schedule a complimentary 30-minute intro and movement screen with ${coach}.`;
    } else {
      groupCoach.hidden = true;
      inputCoach.value = 'No preference';
      modalSubtitle.textContent =
        'Drop your details and our front desk will confirm your slot on WhatsApp within 15 minutes.';
    }

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    setTimeout(() => {
      inputName.focus();
    }, 60);
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (!trigger) return;
    e.preventDefault();
    openModal({
      title: trigger.getAttribute('data-modal-title'),
      coach: trigger.getAttribute('data-coach'),
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
      closeModal();
    }
  });

  [inputName, inputPhone, inputTime].forEach((field) => {
    field.addEventListener('input', () => field.closest('.form-group').classList.remove('has-error'));
    field.addEventListener('change', () => field.closest('.form-group').classList.remove('has-error'));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const nameVal = inputName.value.trim();
    const phoneDigits = inputPhone.value.replace(/\D/g, '');
    const timeVal = inputTime.value;
    const coachVal = !groupCoach.hidden && inputCoach.value !== 'No preference' ? inputCoach.value : null;

    let valid = true;

    if (nameVal.length < 2) {
      document.getElementById('group-name').classList.add('has-error');
      valid = false;
    }

    if (phoneDigits.length < 10) {
      document.getElementById('group-phone').classList.add('has-error');
      valid = false;
    }

    if (!timeVal) {
      document.getElementById('group-time').classList.add('has-error');
      valid = false;
    }

    if (!valid) return;

    const firstName = nameVal.split(/\s+/)[0];
    const message = coachVal
      ? `Intro session with ${coachVal} requested for ${timeVal}. We'll text you on WhatsApp shortly.`
      : `Your free pass for ${timeVal} is reserved. Our team will confirm on WhatsApp shortly.`;

    form.reset();
    closeModal();
    showToast(`You're booked, ${firstName}!`, message);
  });
}

/* ============================================================================
 *  8. SCROLL REVEAL ANIMATIONS
 * ============================================================================ */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* Bootstrap */
document.addEventListener('DOMContentLoaded', () => {
  hydrateSiteConfig();
  initScrollChoreography();
  initSpotlightCards();
  initBeforeAfterSliders();
  initNavigation();
  initFaqAccordion();
  initBookingModal();
  initScrollReveal();
});
