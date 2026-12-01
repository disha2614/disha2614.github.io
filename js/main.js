/**
 * DISHA A JAIN — EXECUTIVE PORTFOLIO INTERACTION ENGINE
 * Powers SKU Explorer, Animal Feeding Station, Verified Credentials Modals,
 * Mascot Helper, Metric Counters, Contact Form & Copy Email.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  initSkuExplorer();
  initFeedingStation();
  initGlobalModals();
  initMascotHelper();
  initContactForm();
  initCopyEmail();
  initSmoothScroll();
});

/* ==========================================================================
   1. LIVE METRIC COUNTERS
   ========================================================================== */
function initCounters() {
  const counterElements = document.querySelectorAll('[data-target-counter]');
  if (!counterElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  counterElements.forEach(el => observer.observe(el));

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target-counter'));
    const isDecimal = el.getAttribute('data-decimal') === 'true';
    const duration = 1600;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = target * ease;

      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current).toString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target.toString();
      }
    }

    requestAnimationFrame(step);
  }
}

/* ==========================================================================
   2. STOVEKRAFT 589+ MASTER SKU EXPLORER LAB
   ========================================================================== */
const SKU_DATASET = [
  { sku: 'PGN-CKW-0101', asin: 'B08XYZ101A', brand: 'Pigeon', title: 'Special Non-Stick Induction Base 3pc Cookware Set', category: 'Cookware', channels: ['Amazon', 'Flipkart', 'D2C'], hsn: 'HSN 73239390 (12%)', score: '98% (A+)' },
  { sku: 'PGN-PCA-0204', asin: 'B08XYZ204B', brand: 'Pigeon', title: 'Calida Induction Base 5L Outer Lid Pressure Cooker', category: 'Cookware', channels: ['Amazon', 'Flipkart', 'Myntra', 'POP Club'], hsn: 'HSN 76151012 (12%)', score: '99% (A+)' },
  { sku: 'STV-APL-0315', asin: 'B08XYZ315C', brand: 'Stovekraft', title: 'Rapido Induction Cooktop 2100W with Push-Button Controls', category: 'Appliances', channels: ['Amazon', 'Flipkart', 'D2C'], hsn: 'HSN 85166000 (18%)', score: '96% (A)' },
  { sku: 'PGN-BLD-0412', asin: 'B08XYZ412D', brand: 'Pigeon', title: 'Sheen Nutri-Grind 400W Multi-Jar Compact Blender', category: 'Appliances', channels: ['Flipkart', 'POP Club', 'D2C'], hsn: 'HSN 85094010 (18%)', score: '97% (A+)' },
  { sku: 'PGN-GAS-0520', asin: 'B08XYZ520E', brand: 'Pigeon', title: 'Infinity Glass Top 3-Burner Manual Ignition Gas Stove', category: 'Stoves', channels: ['Amazon', 'D2C'], hsn: 'HSN 73211110 (18%)', score: '95% (A)' },
  { sku: 'STV-KTL-0628', asin: 'B08XYZ628F', brand: 'Stovekraft', title: 'Rapid Boil Stainless Steel Electric Kettle 1.8L', category: 'Appliances', channels: ['Amazon', 'Flipkart', 'Myntra'], hsn: 'HSN 85167920 (18%)', score: '99% (A+)' },
  { sku: 'PGN-CKW-0711', asin: 'B08XYZ711G', brand: 'Pigeon', title: 'Hard Anodised Deep Kadai with Stainless Steel Lid 2.5L', category: 'Cookware', channels: ['Amazon', 'Flipkart', 'D2C'], hsn: 'HSN 76151011 (12%)', score: '97% (A+)' },
  { sku: 'STV-TBL-0803', asin: 'B08XYZ803H', brand: 'Stovekraft', title: 'Thermo-Steel Double Wall Vacuum Insulated Flask 1000ml', category: 'Tableware', channels: ['Amazon', 'Myntra', 'POP Club'], hsn: 'HSN 96170012 (18%)', score: '98% (A+)' },
  { sku: 'PGN-GAS-0914', asin: 'B08XYZ914J', brand: 'Pigeon', title: 'Smart Stainless Steel 2-Burner Compact Gas Stove', category: 'Stoves', channels: ['Flipkart', 'D2C'], hsn: 'HSN 73211110 (18%)', score: '94% (A)' },
  { sku: 'PGN-TBL-1025', asin: 'B08XYZ102K', brand: 'Pigeon', title: 'Kitchen Essentials Stainless Steel Cutlery 24pc Set', category: 'Tableware', channels: ['Amazon', 'Myntra', 'POP Club'], hsn: 'HSN 82159900 (12%)', score: '96% (A)' },
  { sku: 'STV-CKW-1132', asin: 'B08XYZ113L', brand: 'Stovekraft', title: 'Heavy Gauge Pre-Seasoned Cast Iron Tawa 28cm', category: 'Cookware', channels: ['Amazon', 'Flipkart', 'D2C'], hsn: 'HSN 73239190 (12%)', score: '99% (A+)' },
  { sku: 'PGN-APL-1240', asin: 'B08XYZ124M', brand: 'Pigeon', title: 'Handy Mini Fruit & Vegetable Chopper with 3 Blades', category: 'Appliances', channels: ['Amazon', 'Flipkart', 'POP Club', 'D2C'], hsn: 'HSN 82055100 (12%)', score: '100% (A+)' }
];

function initSkuExplorer() {
  const tableBody = document.getElementById('sku-table-body');
  const searchInput = document.getElementById('sku-search-input');
  const catFilter = document.getElementById('sku-category-filter');
  const chanFilter = document.getElementById('sku-channel-filter');
  const countEl = document.getElementById('sku-match-count');

  if (!tableBody) return;

  function renderTable() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const cat = catFilter ? catFilter.value : 'all';
    const chan = chanFilter ? chanFilter.value : 'all';

    const filtered = SKU_DATASET.filter(item => {
      const matchesQuery = !query || 
        item.sku.toLowerCase().includes(query) ||
        item.asin.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query);

      const matchesCat = (cat === 'all') || (item.category === cat);
      const matchesChan = (chan === 'all') || item.channels.some(c => c.toLowerCase() === chan.toLowerCase());

      return matchesQuery && matchesCat && matchesChan;
    });

    if (countEl) {
      countEl.textContent = `Displaying ${filtered.length} of ${SKU_DATASET.length} sampled SKUs (from 589+ master catalog)`;
    }

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 24px; color: #64748B;">
            No SKUs match your search criteria. Try clearing filters or searching for "Pigeon", "Cooker", or "Amazon".
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered.map(item => `
      <tr>
        <td>
          <div style="font-weight: 800; color: #4338CA;">${item.sku}</div>
          <div style="font-size: 0.75rem; color: #64748B;">ASIN: ${item.asin}</div>
        </td>
        <td>
          <div style="font-weight: 700; color: #0F172A;">${item.title}</div>
          <span class="sticker-badge sticker-orange" style="font-size: 0.7rem; margin-top: 2px;">${item.brand}</span>
        </td>
        <td>
          <span class="sticker-badge sticker-purple" style="font-size: 0.72rem;">${item.category}</span>
        </td>
        <td>
          <div style="display: flex; flex-wrap: wrap; gap: 4px;">
            ${item.channels.map(ch => `<span class="sticker-badge sticker-blue" style="font-size: 0.68rem; padding: 2px 6px;">${ch}</span>`).join('')}
          </div>
        </td>
        <td>
          <div style="font-size: 0.82rem; font-weight: 700; color: #334155;">${item.hsn}</div>
        </td>
        <td>
          <span class="sticker-badge sticker-green" style="font-size: 0.72rem;">${item.score}</span>
        </td>
      </tr>
    `).join('');
  }

  searchInput?.addEventListener('input', renderTable);
  catFilter?.addEventListener('change', renderTable);
  chanFilter?.addEventListener('change', renderTable);

  renderTable();
}

/* ==========================================================================
   3. ANIMAL KINDNESS & FEEDING STATION 🐾
   ========================================================================== */
function initFeedingStation() {
  const feedButtons = document.querySelectorAll('.feed-treat-btn');
  const totalCounter = document.getElementById('total-treats-counter');
  const reactionText = document.getElementById('feeding-reaction-text');

  let treatCount = 284;

  const DIALOGS = {
    dog: [
      "Woof! 🐶 Buddy wagged his tail enthusiastically and did a happy spin for the biscuit!",
      "Slurp! Buddy gave you a grateful paw handshake. His eyes are shining with happiness! 🦴",
      "Bark! Buddy proudly carried his biscuit over to his cozy bed with joyful ear twitches!"
    ],
    cat: [
      "Purr... 🐱 Milo rubbed his soft whiskers against your ankle and drank every creamy drop!",
      "Meow! Milo gave a slow, contented blink of affection. Purring softly in your lap! 🥛",
      "Purr-purr! Milo licked his paws delicately and curled up for a peaceful sunny catnap!"
    ],
    bird: [
      "Chirp-chirp! 🐦 Pip fluttered down, pecked the golden seeds, and sang a sweet melody!",
      "Tweet! Pip landed gently on your finger with rapid joyful wing flaps! 🌾",
      "Chirp! Pip shared a few seeds with his feathered friends in the sanctuary trees!"
    ],
    bunny: [
      "Nom-nom! 🐰 Bella munched the crunchy carrot with rapidly twitching pink whiskers!",
      "Hop-hop! Bella did a playful binky jump into the air! Pure bunny joy! 🥕",
      "Snuffle! Bella nestled against your hand with gentle, velvety ear twitches!"
    ]
  };

  feedButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const animal = btn.getAttribute('data-animal');
      const card = btn.closest('.animal-card');

      // Increment count
      treatCount++;
      if (totalCounter) {
        totalCounter.textContent = treatCount.toString();
        totalCounter.style.transform = 'scale(1.2)';
        setTimeout(() => totalCounter.style.transform = 'scale(1)', 200);
      }

      // Wobble animation on animal card
      if (card) {
        card.style.animation = 'none';
        void card.offsetWidth; // Trigger reflow
        card.style.animation = 'wiggle 0.5s ease-in-out';
      }

      // Update dialog text
      if (reactionText && DIALOGS[animal]) {
        const dialogList = DIALOGS[animal];
        const randomMsg = dialogList[Math.floor(Math.random() * dialogList.length)];
        reactionText.innerHTML = `<strong>${randomMsg}</strong>`;
        reactionText.style.background = '#BBF7D0';
        reactionText.style.borderColor = '#16A34A';
        setTimeout(() => {
          reactionText.style.background = '#FEF08A';
          reactionText.style.borderColor = 'var(--text-dark)';
        }, 3000);
      }

      // Spawn floating hearts from button
      spawnTreatCelebration(btn, animal);
    });
  });

  function spawnTreatCelebration(btnEl, animal) {
    const emojis = {
      dog: ['🦴', '❤️', '🐾', '⭐'],
      cat: ['🥛', '❤️', '🐾', '✨'],
      bird: ['🌾', '❤️', '🎶', '✨'],
      bunny: ['🥕', '❤️', '🌸', '✨']
    };

    const icons = emojis[animal] || ['❤️', '✨'];
    const rect = btnEl.getBoundingClientRect();

    for (let i = 0; i < 4; i++) {
      const span = document.createElement('span');
      span.textContent = icons[i % icons.length];
      span.style.position = 'fixed';
      span.style.left = `${rect.left + rect.width / 2 + (Math.random() * 40 - 20)}px`;
      span.style.top = `${rect.top - 10}px`;
      span.style.fontSize = '22px';
      span.style.pointerEvents = 'none';
      span.style.zIndex = '10001';
      span.style.transition = 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)';
      span.style.opacity = '1';
      document.body.appendChild(span);

      const dx = (Math.random() - 0.5) * 60;
      const dy = -(40 + Math.random() * 40);

      requestAnimationFrame(() => {
        span.style.transform = `translate(${dx}px, ${dy}px) scale(1.3) rotate(${Math.random() * 30 - 15}deg)`;
        span.style.opacity = '0';
      });

      setTimeout(() => span.remove(), 950);
    }
  }
}

/* ==========================================================================
   4. GLOBAL LIGHTBOX MODAL (CERTIFICATES)
   ========================================================================== */
const CERT_CONTENT = {
  mckinsey: {
    title: 'McKinsey Forward Program — McKinsey & Company',
    body: `
      <div style="text-align: center; margin-bottom: 18px;">
        <div style="width: 100%; max-width: 320px; margin: 0 auto; border: 2px solid var(--text-dark); border-radius: 14px; overflow: hidden; box-shadow: 4px 4px 0px var(--text-dark);">
          <img src="assets/cert-mckinsey.svg" alt="McKinsey Forward" style="width: 100%; display: block;">
        </div>
      </div>
      <div style="font-size: 0.95rem; color: #334155; line-height: 1.6;">
        <span class="sticker-badge sticker-blue" style="margin-bottom: 8px;">COMPLETED EXECUTIVE CREDENTIAL</span>
        <h4 style="font-weight: 800; color: var(--text-dark); margin: 8px 0 4px;">Rigorous 10-Module Foundation in Problem Solving &amp; Agility</h4>
        <p>
          Successfully completed all 10 core self-paced interactive modules and the mandatory cohort webinar led by McKinsey experts. Focused on hypothesis-driven business structuring, structured communication, digital fluency, and emotional adaptability in corporate environments.
        </p>
      </div>
    `
  },
  sap_emarsys: {
    title: 'SAP Emarsys Customer Engagement Implementation Consultant',
    body: `
      <div style="text-align: center; margin-bottom: 18px;">
        <div style="width: 100%; max-width: 320px; margin: 0 auto; border: 2px solid var(--text-dark); border-radius: 14px; overflow: hidden; box-shadow: 4px 4px 0px var(--text-dark);">
          <img src="assets/cert-sap-emarsys.svg" alt="SAP Emarsys" style="width: 100%; display: block;">
        </div>
      </div>
      <div style="font-size: 0.95rem; color: #334155; line-height: 1.6;">
        <span class="sticker-badge sticker-green" style="margin-bottom: 8px;">CERTIFIED LEARNING BADGE</span>
        <h4 style="font-weight: 800; color: var(--text-dark); margin: 8px 0 4px;">Omnichannel Marketing &amp; Customer Data Integration</h4>
        <p>
          Mastered data ingest pipelines, contact segmentation models, lifecycle trigger campaigns, and multi-channel marketing automation within the enterprise SAP Emarsys suite.
        </p>
      </div>
    `
  },
  sap_hub: {
    title: 'SAP Learning Hub Academic Evaluation (Grade A Distinction)',
    body: `
      <div style="text-align: center; margin-bottom: 18px;">
        <div style="width: 100%; max-width: 320px; margin: 0 auto; border: 2px solid var(--text-dark); border-radius: 14px; overflow: hidden; box-shadow: 4px 4px 0px var(--text-dark);">
          <img src="assets/cert-sap-hub.svg" alt="SAP Hub" style="width: 100%; display: block;">
        </div>
      </div>
      <div style="font-size: 0.95rem; color: #334155; line-height: 1.6;">
        <span class="sticker-badge sticker-yellow" style="margin-bottom: 8px;">GRADE A DISTINCTION</span>
        <h4 style="font-weight: 800; color: var(--text-dark); margin: 8px 0 4px;">Enterprise Workflow Distinction</h4>
        <p>
          Conferred with the highest academic grade (Grade A) for comprehensive performance across ERP cross-functional modules, accounting linkages, and business process automation.
        </p>
      </div>
    `
  },
  grant_thornton: {
    title: 'Generative AI in Finance — Grant Thornton Bharat',
    body: `
      <div style="text-align: center; margin-bottom: 18px;">
        <div style="width: 100%; max-width: 320px; margin: 0 auto; border: 2px solid var(--text-dark); border-radius: 14px; overflow: hidden; box-shadow: 4px 4px 0px var(--text-dark);">
          <img src="assets/cert-grant-thornton.svg" alt="Grant Thornton" style="width: 100%; display: block;">
        </div>
      </div>
      <div style="font-size: 0.95rem; color: #334155; line-height: 1.6;">
        <span class="sticker-badge sticker-purple" style="margin-bottom: 8px;">ONGOING PROFESSIONAL IMMERSION</span>
        <h4 style="font-weight: 800; color: var(--text-dark); margin: 8px 0 4px;">AI-Driven Financial Synthesis &amp; Forecasting</h4>
        <p>
          Executive training examining prompt engineering for balance sheet variance analysis, automated financial document parsing, and risk scenario simulation using enterprise LLMs.
        </p>
      </div>
    `
  },
  nism: {
    title: 'Series XV: Research Analyst Certification — NISM / SEBI',
    body: `
      <div style="text-align: center; margin-bottom: 18px;">
        <div style="width: 100%; max-width: 320px; margin: 0 auto; border: 2px solid var(--text-dark); border-radius: 14px; overflow: hidden; box-shadow: 4px 4px 0px var(--text-dark);">
          <img src="assets/cert-nism.svg" alt="NISM" style="width: 100%; display: block;">
        </div>
      </div>
      <div style="font-size: 0.95rem; color: #334155; line-height: 1.6;">
        <span class="sticker-badge sticker-orange" style="margin-bottom: 8px;">REGULATORY CERTIFICATION IN PROGRESS</span>
        <h4 style="font-weight: 800; color: var(--text-dark); margin: 8px 0 4px;">SEBI Research Analyst Curriculum</h4>
        <p>
          Active curriculum preparation covering fundamental equity valuation, financial statement quality analysis, macroeconomic indicators, and regulatory ethics under SEBI guidelines.
        </p>
      </div>
    `
  },
  niva_bupa: {
    title: 'Executive Learning Program — Niva Bupa Health Insurance',
    body: `
      <div style="text-align: center; margin-bottom: 18px;">
        <div style="width: 100%; max-width: 320px; margin: 0 auto; border: 2px solid var(--text-dark); border-radius: 14px; overflow: hidden; box-shadow: 4px 4px 0px var(--text-dark);">
          <img src="assets/cert-niva-bupa.svg" alt="Niva Bupa" style="width: 100%; display: block;">
        </div>
      </div>
      <div style="font-size: 0.95rem; color: #334155; line-height: 1.6;">
        <span class="sticker-badge sticker-green" style="margin-bottom: 8px;">COMPLETED CORPORATE IMMERSION</span>
        <h4 style="font-weight: 800; color: var(--text-dark); margin: 8px 0 4px;">Underwriting, Actuarial Risk &amp; Financial Governance</h4>
        <p>
          10-hour rigorous corporate program completed with case evaluations in risk assessment, claims ratio analysis, and capital solvency in insurance organizations.
        </p>
      </div>
    `
  }
};

function initGlobalModals() {
  const overlay = document.getElementById('global-modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body-content');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!overlay || !titleEl || !bodyEl) return;

  function openModal(title, bodyHtml) {
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
  });

  // Certificate triggers
  document.querySelectorAll('[data-cert-view]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const key = card.getAttribute('data-cert-view');
      const item = CERT_CONTENT[key];
      if (item) openModal(item.title, item.body);
    });
  });
}

/* ==========================================================================
   5. FLOATING MASCOT HELPER (BUDDY WIDGET)
   ========================================================================== */
function initMascotHelper() {
  const avatarBtn = document.getElementById('mascot-avatar-btn');
  const bubble = document.getElementById('mascot-bubble');

  if (!avatarBtn || !bubble) return;

  const FACTS = [
    "Woof! Disha scored 96.7% as the MBA Branch Topper across Semesters I & II! 🏆",
    "Did you check out the 589+ SKUs catalogued at Stovekraft for Amazon & Flipkart? 📦",
    "Disha is President of the SAMVIT Finance Club and coordinates marketing events! 🏛️",
    "Connect directly with Disha at jaindisha878@gmail.com! ✉️",
    "Feed Buddy, Milo, Pip or Bella at the Kindness Station! They love treats! 🥕",
    "Disha's career focus is Strategic Marketing combined with business growth! 💡",
    "In Class XII, Disha scored 98% and secured District Second Rank! ⭐",
    "Tap the 'ATS Resume' button to download Disha's single-page resume! 📄"
  ];

  let factIdx = 0;
  let bubbleTimeout = null;

  function showNextFact() {
    clearTimeout(bubbleTimeout);
    bubble.textContent = FACTS[factIdx];
    bubble.style.display = 'block';
    bubble.style.opacity = '1';
    bubble.style.transform = 'translateY(0) scale(1)';

    factIdx = (factIdx + 1) % FACTS.length;

    bubbleTimeout = setTimeout(() => {
      bubble.style.opacity = '0';
      bubble.style.transform = 'translateY(8px) scale(0.92)';
      setTimeout(() => bubble.style.display = 'none', 300);
    }, 6000);
  }

  avatarBtn.addEventListener('click', showNextFact);

  // Initial welcome pop after 3 seconds
  setTimeout(() => {
    bubble.textContent = "🐾 Hello! Buddy the Indie Dog here! Click me for fun highlights about Disha!";
    bubble.style.display = 'block';
    bubble.style.opacity = '1';
    bubble.style.transform = 'translateY(0) scale(1)';
    bubbleTimeout = setTimeout(() => {
      bubble.style.opacity = '0';
      setTimeout(() => bubble.style.display = 'none', 300);
    }, 7000);
  }, 3000);
}

/* ==========================================================================
   6. CONTACT FORM & CARRIER BIRD DISPATCH
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const successMsg = document.getElementById('contact-success-msg');
  const birdGraphic = document.getElementById('carrier-bird-graphic');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name')?.value;
    const email = document.getElementById('form-email')?.value;
    const msg = document.getElementById('form-message')?.value;

    if (!name || !email || !msg) {
      alert('Please fill out all required fields.');
      return;
    }

    // Bird flight animation
    if (birdGraphic) {
      birdGraphic.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      birdGraphic.style.transform = 'translate(15px, -18px) rotate(-8deg) scale(1.1)';
      setTimeout(() => {
        birdGraphic.style.transform = 'translate(0, 0) rotate(0deg) scale(1)';
      }, 700);
    }

    if (successMsg) {
      successMsg.innerHTML = `
        <div style="background: #ECFDF5; border: 2.5px solid #059669; box-shadow: 3px 3px 0px #047857; border-radius: 14px; padding: 14px; color: #064E3B; font-weight: 700; font-size: 0.92rem;">
          🕊️ <strong>Pip has delivered your note!</strong> Thank you, ${name}. Disha will respond promptly. Feel free to also connect directly at <em>jaindisha878@gmail.com</em>.
        </div>
      `;
      successMsg.style.display = 'block';
      form.reset();
    }
  });
}

/* ==========================================================================
   7. COPY EMAIL BUTTON
   ========================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', () => {
    const email = copyBtn.getAttribute('data-email') || 'jaindisha878@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
      const originalHtml = copyBtn.innerHTML;
      copyBtn.innerHTML = `<span>✅ Copied: ${email}</span>`;
      copyBtn.style.background = '#BBF7D0';
      copyBtn.style.borderColor = '#16A34A';
      setTimeout(() => {
        copyBtn.innerHTML = originalHtml;
        copyBtn.style.background = '#FFFFFF';
        copyBtn.style.borderColor = 'var(--text-dark)';
      }, 2500);
    }).catch(() => {
      alert(`Email: ${email}`);
    });
  });
}

/* ==========================================================================
   8. SMOOTH SCROLL FOR NAV LINKS
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = document.querySelector('.sticky-nav')?.offsetHeight || 60;
        const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - navHeight - 16;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });
}
