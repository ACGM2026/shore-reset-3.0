/* =====================================================
   SHORE RESET — main.js
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. Scroll progress bar ────────────────────────── */
  const progressBar = document.getElementById('progress-bar');
  const nav = document.getElementById('nav');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const pct = (scrolled / maxScroll) * 100;
    if (progressBar) progressBar.style.width = pct + '%';
    nav.classList.toggle('scrolled', scrolled > 60);
  }, { passive: true });


  /* ── 2. Mobile menu ────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });


  /* ── 3. Smooth scroll with nav offset ─────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = (nav?.offsetHeight || 72) + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ── 4. Scroll reveal (Intersection Observer) ──────── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  /* ── 5. Pricing tabs ───────────────────────────────── */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(btn.dataset.tab);
      panel?.classList.add('active');
    });
  });


  /* ── 6. FAQ accordion ──────────────────────────────── */
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });


  /* ── 7. Animated counters ──────────────────────────── */
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const startTime = performance.now();

      const tick = now => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));


  /* ── 8. Active nav highlight on scroll ─────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));


  /* ── 9. Dark / Light mode toggle ───────────────────── */
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('shore-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('shore-theme', next);
  });


  /* ── 10. Language switcher (full page) ─────────────── */
  const translations = {
    en: {
      nav_protocol: 'Protocol',
      nav_pricing: 'Sessions & Pricing',
      nav_science: 'Science',
      nav_membership: 'Membership',
      nav_book: 'Book Your Reset',
      hero_badge: "San Diego's First 360° Nervous System Reset",
      hero_h1: 'Reset Your <span class="accent">Nervous System.</span><br>Reclaim Your Edge.',
      hero_sub: 'A private biohacking-inspired recovery experience designed to shift your body from chronic stress mode into deep cellular repair — in 60 minutes.',
      hero_cta1: 'Book Your Reset →',
      hero_cta2: 'Explore the Experience',
      hero_offer: '$20 OFF your first 360° Shore Reset Experience',
      hsc_label: 'Session Preview',
      hsc_badge: '360° Protocol',
      hsc_step1_name: 'Heat Recovery',
      hsc_step1_dur: '20 min · Muscle release',
      hsc_step2_name: 'Grounding Session',
      hsc_step2_dur: '20 min · Vagus nerve reset',
      hsc_step3_name: 'Mental Reset',
      hsc_step3_dur: '30 min · Alpha & theta states',
      hsc_total_label: 'Full Protocol',
      hsc_new_badge: 'New Clients',
      hsc_new_text: 'First session — only $100',
      hsc_reserve: 'Reserve Your Session →',
      stat1: 'Recovery Systems',
      stat2: 'Full Reset Protocol',
      stat3: 'Private Experience',
      stat4: 'Studio in San Diego',
      what_overline: 'The Protocol',
      what_h2: 'Three Systems.<br>One Complete Reset.',
      what_p: 'Shore Reset combines three targeted recovery environments into a single guided protocol — engineered to work together, not in isolation.',
      heat_h3: 'Heat Recovery',
      heat_p: "Targeted heat therapy designed to relax deep muscle tissue, improve blood circulation, and prime the body's natural recovery response.",
      heat_dur: '20 minutes · $55',
      ground_h3: 'Grounding Session',
      ground_p: 'A calming cellular stimulation session designed to activate sensory pathways, support vagus nerve response and restore energetic balance.',
      ground_dur: '20 minutes · $50',
      mind_h3: 'Mental Reset',
      mind_p: 'A guided neurological recovery experience designed to quiet the mind, reduce cortisol and transition the brain toward alpha and theta states.',
      mind_dur: '30 minutes · $50',
      diff_overline: 'Why Shore Reset',
      diff_h2: 'The First Structured 360° Recovery Experience in San Diego.',
      diff_p: 'Most wellness centers offer individual services. Shore Reset delivers a <em>guided recovery sequence</em> engineered to work on three human systems simultaneously — body, cells, and nervous system.',
      pricing_overline: 'Sessions & Pricing',
      pricing_h2: 'Choose Your Reset',
      pricing_p: 'Individual sessions, curated combinations, or the complete 360° experience. Every session includes robes, towels, tea, and your private wellness space.',
      sig_save: 'Save $35 vs individual sessions',
      sig_h3: '360° Shore Reset',
      sig_p: 'The complete Shore Reset protocol — three private recovery environments in a guided sequence designed to shift your nervous system from chronic stress into deep cellular repair.',
      sig_new_client: 'Save $20 — your first session is $100',
      tab_individual: 'Individual',
      tab_combos: 'Combinations',
      tab_addons: 'Add-Ons',
      heat_pc_name: 'Heat Recovery Session',
      heat_pc_desc: 'Heat and comfort designed to relax muscles, release tension and improve circulation throughout the body.',
      ground_pc_name: 'Grounding Session',
      ground_pc_desc: 'A calming session designed to support deep relaxation, cellular rebalancing and vagus nerve activation.',
      mind_pc_name: 'Mental Reset Session',
      mind_pc_desc: 'A guided experience designed to calm the mind, reduce mental fatigue and restore focus and mental clarity.',
      combo_save1: 'Save $15 vs individual',
      combo1_name: 'Heat + Grounding',
      combo1_desc: 'Relax muscle tissue with targeted heat, then ground the body with deep cellular stimulation. Ideal for physical recovery.',
      combo_save2: 'Save $10 vs individual',
      combo2_name: 'Grounding + Mental Reset',
      combo2_desc: "Activate the body's sensory system, then guide the mind into deep rest. Ideal for stress and mental fatigue recovery.",
      combo_save3: 'Save $10 vs individual',
      combo3_name: 'Heat + Mental Reset',
      combo3_desc: 'Open the body with heat therapy, then transition into guided neurological recovery for a complete mind-body reset.',
      addon1_name: 'Guided Stretch Session',
      addon2_name: 'Session Time Extension',
      addon3_name: 'Aromatherapy Cooling Towel',
      sci_overline: 'The Science',
      sci_h2: 'How the Nervous System Reset Works',
      gallery_overline: 'Inside the Studio',
      gallery_h2: 'A Space Built for Recovery',
      gallery_p: 'Every detail of the Shore Reset environment is designed to support the protocol — private, calm, and completely focused on your restoration.',
      mem_overline: 'Memberships',
      mem_h2: 'Consistent Recovery.<br>Compounding Results.',
      mem_p: 'The body adapts to recovery the same way it adapts to training. The more consistent the protocol, the deeper the result. Choose your level.',
      offer_subtitle: 'Off Your First Reset',
      offer_sub: 'New clients receive $20 off the 360° Shore Reset Experience — the most complete introduction to the protocol.',
      offer_cta: 'Claim Your Offer →',
      testimonials_overline: 'Results',
      testimonials_h2: 'What Clients Are Saying',
      testimonials_p: "Real experiences from clients who've made Shore Reset part of their recovery protocol.",
      faq_overline: 'FAQ',
      faq_h2: 'Common Questions',
      htb_overline: 'Getting Started',
      htb_h2: 'How to Book Your Reset',
      htb_p: 'Three simple steps. Walk-ins welcome, or reserve your time in advance — we make it easy.',
      htb_step1_h4: 'Choose Your Session',
      htb_step1_p: 'Pick an individual service, a combo, or the complete 360° Shore Reset Experience — the most effective way to start.',
      htb_step2_h4: 'Book or Walk In',
      htb_step2_p: 'Reserve by phone, email, or simply walk in. Members get priority scheduling — all are welcome.',
      htb_step3_h4: 'Arrive & Experience',
      htb_step3_p: 'Show up as you are. Robe, towels, tea, and your private space are ready. Let the protocol do the rest.',
      cta_overline: 'San Diego, California',
      cta_h2: 'Your Nervous System<br>Deserves a Reset.',
      cta_p: 'Step away from stress. Step into recovery. Book your Shore Reset session today — new clients save $20.',
      cta_btn1: 'Book Your Reset →',
      cta_btn2: 'View Memberships',
      cta_subtext: 'Walk-ins welcome · Private experience · San Diego, CA',
      mob_book: 'Book Your Reset →',
      modal_title: 'Book Your Reset',
      modal_sub: 'Select your preferred date, time, and guide',
      modal_date_label: 'Select Date',
      modal_time_label: 'Select Time',
      modal_pro_label: 'Select Your Guide',
      modal_confirm: 'Confirm Booking →',
    },
    es: {
      nav_protocol: 'Protocolo',
      nav_pricing: 'Sesiones y Precios',
      nav_science: 'Ciencia',
      nav_membership: 'Membresía',
      nav_book: 'Reserva tu Reset',
      hero_badge: 'El Primer Reset 360° del Sistema Nervioso en San Diego',
      hero_h1: 'Resetea Tu <span class="accent">Sistema Nervioso.</span><br>Recupera Tu Ventaja.',
      hero_sub: 'Una experiencia privada de recuperación biohacking diseñada para llevar tu cuerpo del modo de estrés crónico a la reparación celular profunda — en 60 minutos.',
      hero_cta1: 'Reserva tu Reset →',
      hero_cta2: 'Explorar la Experiencia',
      hero_offer: '$20 DE DESCUENTO en tu primera experiencia 360° Shore Reset',
      hsc_label: 'Vista de Sesión',
      hsc_badge: 'Protocolo 360°',
      hsc_step1_name: 'Recuperación de Calor',
      hsc_step1_dur: '20 min · Relajación muscular',
      hsc_step2_name: 'Sesión de Conexión',
      hsc_step2_dur: '20 min · Reset del nervio vago',
      hsc_step3_name: 'Reset Mental',
      hsc_step3_dur: '30 min · Estados alfa y theta',
      hsc_total_label: 'Protocolo Completo',
      hsc_new_badge: 'Nuevos Clientes',
      hsc_new_text: 'Primera sesión — solo $100',
      hsc_reserve: 'Reserva Tu Sesión →',
      stat1: 'Sistemas de Recuperación',
      stat2: 'Protocolo de Reset Completo',
      stat3: 'Experiencia Privada',
      stat4: 'Estudio en San Diego',
      what_overline: 'El Protocolo',
      what_h2: 'Tres Sistemas.<br>Un Reset Completo.',
      what_p: 'Shore Reset combina tres entornos de recuperación específicos en un único protocolo guiado — diseñado para trabajar en conjunto, no de forma aislada.',
      heat_h3: 'Recuperación de Calor',
      heat_p: 'Terapia de calor específica diseñada para relajar el tejido muscular profundo, mejorar la circulación y activar la respuesta de recuperación natural del cuerpo.',
      heat_dur: '20 minutos · $55',
      ground_h3: 'Sesión de Conexión',
      ground_p: 'Una sesión calmante de estimulación celular diseñada para activar las vías sensoriales, apoyar la respuesta del nervio vago y restaurar el equilibrio energético.',
      ground_dur: '20 minutos · $50',
      mind_h3: 'Reset Mental',
      mind_p: 'Una experiencia de recuperación neurológica guiada diseñada para calmar la mente, reducir el cortisol y llevar el cerebro hacia estados alfa y theta.',
      mind_dur: '30 minutos · $50',
      diff_overline: 'Por Qué Shore Reset',
      diff_h2: 'La Primera Experiencia Estructurada de Recuperación 360° en San Diego.',
      diff_p: 'La mayoría de los centros de bienestar ofrecen servicios individuales. Shore Reset ofrece una <em>secuencia de recuperación guiada</em> diseñada para actuar en tres sistemas humanos simultáneamente — cuerpo, células y sistema nervioso.',
      pricing_overline: 'Sesiones y Precios',
      pricing_h2: 'Elige Tu Reset',
      pricing_p: 'Sesiones individuales, combinaciones seleccionadas o la experiencia 360° completa. Cada sesión incluye bata, toallas, té y tu espacio privado de bienestar.',
      sig_save: 'Ahorra $35 vs sesiones individuales',
      sig_h3: 'Shore Reset 360°',
      sig_p: 'El protocolo completo de Shore Reset — tres entornos privados de recuperación en una secuencia guiada diseñada para cambiar tu sistema nervioso del estrés crónico a la reparación celular profunda.',
      sig_new_client: 'Ahorra $20 — tu primera sesión es $100',
      tab_individual: 'Individual',
      tab_combos: 'Combinaciones',
      tab_addons: 'Adicionales',
      heat_pc_name: 'Sesión de Recuperación de Calor',
      heat_pc_desc: 'Calor y confort diseñados para relajar músculos, liberar tensión y mejorar la circulación en todo el cuerpo.',
      ground_pc_name: 'Sesión de Conexión',
      ground_pc_desc: 'Una sesión calmante diseñada para apoyar la relajación profunda, el reequilibrio celular y la activación del nervio vago.',
      mind_pc_name: 'Sesión de Reset Mental',
      mind_pc_desc: 'Una experiencia guiada diseñada para calmar la mente, reducir la fatiga mental y restaurar el enfoque y la claridad mental.',
      combo_save1: 'Ahorra $15 vs individual',
      combo1_name: 'Calor + Conexión',
      combo1_desc: 'Relaja el tejido muscular con calor específico, luego conecta el cuerpo con estimulación celular profunda. Ideal para recuperación física.',
      combo_save2: 'Ahorra $10 vs individual',
      combo2_name: 'Conexión + Reset Mental',
      combo2_desc: 'Activa el sistema sensorial del cuerpo, luego guía la mente hacia el descanso profundo. Ideal para estrés y fatiga mental.',
      combo_save3: 'Ahorra $10 vs individual',
      combo3_name: 'Calor + Reset Mental',
      combo3_desc: 'Abre el cuerpo con terapia de calor, luego transiciona a la recuperación neurológica guiada para un reset completo mente-cuerpo.',
      addon1_name: 'Sesión de Estiramiento Guiado',
      addon2_name: 'Extensión de Tiempo de Sesión',
      addon3_name: 'Toalla Refrescante de Aromaterapia',
      sci_overline: 'La Ciencia',
      sci_h2: 'Cómo Funciona el Reset del Sistema Nervioso',
      gallery_overline: 'Dentro del Estudio',
      gallery_h2: 'Un Espacio Creado para la Recuperación',
      gallery_p: 'Cada detalle del entorno de Shore Reset está diseñado para apoyar el protocolo — privado, tranquilo y completamente enfocado en tu restauración.',
      mem_overline: 'Membresías',
      mem_h2: 'Recuperación Consistente.<br>Resultados Compuestos.',
      mem_p: 'El cuerpo se adapta a la recuperación de la misma manera que se adapta al entrenamiento. Cuanto más consistente el protocolo, más profundo el resultado. Elige tu nivel.',
      offer_subtitle: 'En Tu Primer Reset',
      offer_sub: 'Los nuevos clientes reciben $20 de descuento en la Experiencia 360° Shore Reset — la introducción más completa al protocolo.',
      offer_cta: 'Reclamar Tu Oferta →',
      testimonials_overline: 'Resultados',
      testimonials_h2: 'Lo Que Dicen los Clientes',
      testimonials_p: 'Experiencias reales de clientes que han hecho de Shore Reset parte de su protocolo de recuperación.',
      faq_overline: 'Preguntas Frecuentes',
      faq_h2: 'Preguntas Comunes',
      htb_overline: 'Primeros Pasos',
      htb_h2: 'Cómo Reservar Tu Reset',
      htb_p: 'Tres pasos simples. Walk-ins bienvenidos, o reserva tu tiempo por adelantado — lo hacemos fácil.',
      htb_step1_h4: 'Elige Tu Sesión',
      htb_step1_p: 'Elige un servicio individual, una combinación o la Experiencia 360° Shore Reset completa — la forma más efectiva de comenzar.',
      htb_step2_h4: 'Reserva o Visítanos',
      htb_step2_p: 'Reserva por teléfono, correo electrónico o simplemente visítanos. Los miembros tienen prioridad — todos son bienvenidos.',
      htb_step3_h4: 'Llega y Experimenta',
      htb_step3_p: 'Llega como estás. La bata, las toallas, el té y tu espacio privado estarán listos. Deja que el protocolo haga el resto.',
      cta_overline: 'San Diego, California',
      cta_h2: 'Tu Sistema Nervioso<br>Merece un Reset.',
      cta_p: 'Aleja el estrés. Entra a la recuperación. Reserva tu sesión Shore Reset hoy — nuevos clientes ahorran $20.',
      cta_btn1: 'Reserva Tu Reset →',
      cta_btn2: 'Ver Membresías',
      cta_subtext: 'Walk-ins bienvenidos · Experiencia privada · San Diego, CA',
      mob_book: 'Reserva Tu Reset →',
      modal_title: 'Reserva Tu Reset',
      modal_sub: 'Selecciona tu fecha, hora y guía preferidos',
      modal_date_label: 'Seleccionar Fecha',
      modal_time_label: 'Seleccionar Hora',
      modal_pro_label: 'Selecciona Tu Guía',
      modal_confirm: 'Confirmar Reserva →',
    },
    zh: {
      nav_protocol: '恢复方案',
      nav_pricing: '课程与价格',
      nav_science: '科学原理',
      nav_membership: '会员计划',
      nav_book: '预约您的重置',
      hero_badge: '圣地亚哥首家360°神经系统重置体验',
      hero_h1: '重置您的<span class="accent">神经系统。</span><br>重拾您的优势。',
      hero_sub: '一项私密的生物黑客恢复体验，专为帮助您从慢性压力状态转变为深度细胞修复而设计——仅需60分钟。',
      hero_cta1: '预约重置 →',
      hero_cta2: '探索体验',
      hero_offer: '首次体验360° Shore Reset立减$20',
      hsc_label: '课程预览',
      hsc_badge: '360°方案',
      hsc_step1_name: '热疗恢复',
      hsc_step1_dur: '20分钟 · 肌肉放松',
      hsc_step2_name: '接地疗愈',
      hsc_step2_dur: '20分钟 · 迷走神经重置',
      hsc_step3_name: '心理重置',
      hsc_step3_dur: '30分钟 · α和θ波状态',
      hsc_total_label: '完整方案',
      hsc_new_badge: '新客户',
      hsc_new_text: '首次体验——仅$100',
      hsc_reserve: '预约您的课程 →',
      stat1: '恢复系统',
      stat2: '完整重置方案',
      stat3: '私密体验',
      stat4: '圣地亚哥工作室',
      what_overline: '恢复方案',
      what_h2: '三大系统。<br>全面重置。',
      what_p: 'Shore Reset将三个有针对性的恢复环境整合为一个单一的引导性方案——设计为协同工作，而非相互独立。',
      heat_h3: '热疗恢复',
      heat_p: '针对性热疗，旨在放松深层肌肉组织、改善血液循环，并激活身体的自然恢复反应。',
      heat_dur: '20分钟 · $55',
      ground_h3: '接地疗愈',
      ground_p: '舒缓的细胞刺激课程，旨在激活感觉通路、支持迷走神经反应并恢复能量平衡。',
      ground_dur: '20分钟 · $50',
      mind_h3: '心理重置',
      mind_p: '引导性神经恢复体验，旨在平静心理、降低皮质醇水平，并将大脑引导至α和θ状态。',
      mind_dur: '30分钟 · $50',
      diff_overline: '为何选择Shore Reset',
      diff_h2: '圣地亚哥首家结构化360°恢复体验。',
      diff_p: '大多数健康中心提供单独服务。Shore Reset提供<em>引导性恢复序列</em>，同时作用于三个人体系统——身体、细胞和神经系统。',
      pricing_overline: '课程与价格',
      pricing_h2: '选择您的重置方案',
      pricing_p: '单项课程、精选组合或完整360°体验。每次课程包含浴袍、毛巾、茶水和您的私人健康空间。',
      sig_save: '比单独购买节省$35',
      sig_h3: '360° Shore Reset',
      sig_p: '完整的Shore Reset方案——三个私密恢复环境的引导序列，旨在将您的神经系统从慢性压力转变为深度细胞修复。',
      sig_new_client: '节省$20——您的首次课程仅$100',
      tab_individual: '单项课程',
      tab_combos: '组合套餐',
      tab_addons: '附加项目',
      heat_pc_name: '热疗恢复课程',
      heat_pc_desc: '舒适的热疗，旨在放松肌肉、释放紧张并改善全身血液循环。',
      ground_pc_name: '接地疗愈课程',
      ground_pc_desc: '舒缓的课程，旨在支持深度放松、细胞平衡和迷走神经激活。',
      mind_pc_name: '心理重置课程',
      mind_pc_desc: '引导体验，旨在平静心灵、减少精神疲劳并恢复专注力和精神清晰度。',
      combo_save1: '比单独购买节省$15',
      combo1_name: '热疗 + 接地',
      combo1_desc: '通过针对性热疗放松肌肉组织，然后通过深度细胞刺激接地身体。适合身体恢复。',
      combo_save2: '比单独购买节省$10',
      combo2_name: '接地 + 心理重置',
      combo2_desc: '激活身体的感觉系统，然后引导心理进入深度休息。适合压力和精神疲劳恢复。',
      combo_save3: '比单独购买节省$10',
      combo3_name: '热疗 + 心理重置',
      combo3_desc: '通过热疗打开身体，然后过渡到引导性神经恢复，实现完整的身心重置。',
      addon1_name: '引导伸展课程',
      addon2_name: '课程时间延长',
      addon3_name: '香薰冷却毛巾',
      sci_overline: '科学原理',
      sci_h2: '神经系统重置的工作原理',
      gallery_overline: '工作室内部',
      gallery_h2: '为恢复而建的空间',
      gallery_p: 'Shore Reset环境的每一个细节都旨在支持方案——私密、平静，完全专注于您的恢复。',
      mem_overline: '会员计划',
      mem_h2: '持续恢复。<br>复利效果。',
      mem_p: '身体适应恢复的方式与适应训练相同。方案越持续，效果越深入。选择您的级别。',
      offer_subtitle: '首次重置优惠',
      offer_sub: '新客户可享受360° Shore Reset体验立减$20——最完整的方案入门介绍。',
      offer_cta: '领取您的优惠 →',
      testimonials_overline: '成果',
      testimonials_h2: '客户的评价',
      testimonials_p: '将Shore Reset纳入恢复方案的客户的真实体验。',
      faq_overline: '常见问题',
      faq_h2: '常见问题解答',
      htb_overline: '开始使用',
      htb_h2: '如何预约您的重置',
      htb_p: '三个简单步骤。欢迎直接到访，或提前预约您的时间——我们让预约变得简单。',
      htb_step1_h4: '选择您的课程',
      htb_step1_p: '选择单项服务、组合套餐或完整的360° Shore Reset体验——最有效的开始方式。',
      htb_step2_h4: '预约或直接到访',
      htb_step2_p: '通过电话、电子邮件预约，或直接到访。会员享有优先预约——所有人都欢迎。',
      htb_step3_h4: '到达并体验',
      htb_step3_p: '随时到达。浴袍、毛巾、茶水和您的私人空间已准备就绪。让方案完成其余工作。',
      cta_overline: '加利福尼亚州圣地亚哥',
      cta_h2: '您的神经系统<br>值得重置。',
      cta_p: '远离压力。进入恢复。立即预约您的Shore Reset课程——新客户节省$20。',
      cta_btn1: '预约您的重置 →',
      cta_btn2: '查看会员计划',
      cta_subtext: '欢迎直接到访 · 私密体验 · 加利福尼亚州圣地亚哥',
      mob_book: '预约您的重置 →',
      modal_title: '预约您的重置',
      modal_sub: '选择您的首选日期、时间和引导师',
      modal_date_label: '选择日期',
      modal_time_label: '选择时间',
      modal_pro_label: '选择您的引导师',
      modal_confirm: '确认预约 →',
    }
  };

  function applyTranslation(t) {
    // Nav links
    const navLinkEls = document.querySelectorAll('.nav-links a[href^="#"]');
    const navKeys = ['nav_protocol','nav_pricing','nav_science','nav_membership'];
    navLinkEls.forEach((a, i) => { if (navKeys[i] && t[navKeys[i]]) a.textContent = t[navKeys[i]]; });
    document.querySelectorAll('[data-i18n="nav_book"]').forEach(el => { el.textContent = t.nav_book; });

    // Hero badge
    const badge = document.querySelector('.hero-badge');
    if (badge) {
      const dot = badge.querySelector('.hero-badge-dot');
      badge.innerHTML = '';
      if (dot) badge.appendChild(dot);
      badge.appendChild(document.createTextNode(' ' + t.hero_badge));
    }
    const h1 = document.querySelector('#hero h1');
    if (h1) h1.innerHTML = t.hero_h1;
    const sub = document.querySelector('.hero-sub');
    if (sub) sub.textContent = t.hero_sub;
    const ctas = document.querySelectorAll('.hero-ctas a');
    if (ctas[0]) ctas[0].textContent = t.hero_cta1;
    if (ctas[1]) ctas[1].textContent = t.hero_cta2;
    const offerEl = document.querySelector('.hero-offer');
    if (offerEl) {
      const chip = offerEl.querySelector('.offer-chip');
      offerEl.innerHTML = '';
      if (chip) offerEl.appendChild(chip);
      offerEl.appendChild(document.createTextNode(' ' + t.hero_offer));
    }

    // Hero session card
    const hscLabelEl = document.querySelector('.hsc-label');
    if (hscLabelEl) hscLabelEl.textContent = t.hsc_label;
    const hscBadgeEl = document.querySelector('.hsc-badge');
    if (hscBadgeEl) hscBadgeEl.textContent = t.hsc_badge;
    const hscSteps = document.querySelectorAll('.hsc-step');
    const stepData = [
      [t.hsc_step1_name, t.hsc_step1_dur],
      [t.hsc_step2_name, t.hsc_step2_dur],
      [t.hsc_step3_name, t.hsc_step3_dur],
    ];
    hscSteps.forEach((step, i) => {
      if (stepData[i]) {
        step.querySelector('.hsc-step-name').textContent = stepData[i][0];
        step.querySelector('.hsc-step-dur').textContent = stepData[i][1];
      }
    });
    const hscTotalLabel = document.querySelector('.hsc-total-label');
    if (hscTotalLabel) hscTotalLabel.textContent = t.hsc_total_label;
    const hscNewBadgeEl = document.querySelector('.hsc-new-badge');
    if (hscNewBadgeEl) hscNewBadgeEl.textContent = t.hsc_new_badge;
    const hscNewPrice = document.querySelector('.hsc-new-price');
    if (hscNewPrice) {
      const b = hscNewPrice.querySelector('.hsc-new-badge');
      hscNewPrice.innerHTML = '';
      if (b) hscNewPrice.appendChild(b);
      hscNewPrice.appendChild(document.createTextNode(' ' + t.hsc_new_text));
    }
    const hscReserveBtn = document.querySelector('.hsc-footer .btn');
    if (hscReserveBtn) hscReserveBtn.textContent = t.hsc_reserve;

    // Stats
    const statLabels = document.querySelectorAll('.stat-label');
    ['stat1','stat2','stat3','stat4'].forEach((k, i) => { if (statLabels[i] && t[k]) statLabels[i].textContent = t[k]; });

    // Protocol section
    const qs = (sel) => document.querySelector(sel);
    const set = (sel, val, html = false) => { const el = qs(sel); if (el && val) { if (html) el.innerHTML = val; else el.textContent = val; } };

    set('#what .overline', t.what_overline);
    set('#what h2', t.what_h2, true);
    set('#what .section-header p', t.what_p);

    const protocolCards = document.querySelectorAll('.card-protocol');
    const cardData = [
      [t.heat_h3, t.heat_p, t.heat_dur],
      [t.ground_h3, t.ground_p, t.ground_dur],
      [t.mind_h3, t.mind_p, t.mind_dur],
    ];
    protocolCards.forEach((card, i) => {
      if (!cardData[i]) return;
      card.querySelector('h3').textContent = cardData[i][0];
      card.querySelector('p').textContent = cardData[i][1];
      card.querySelector('.card-duration').textContent = cardData[i][2];
    });

    // Why Different
    set('#different .overline', t.diff_overline);
    set('#different h2', t.diff_h2);
    const diffP = qs('#different .large-text');
    if (diffP) diffP.innerHTML = t.diff_p;

    // Pricing
    set('#pricing .overline', t.pricing_overline);
    set('#pricing h2', t.pricing_h2);
    set('#pricing .section-header p', t.pricing_p);
    const sigSave = qs('.signature-card .savings-badge');
    if (sigSave) sigSave.textContent = t.sig_save;
    set('.signature-card h3', t.sig_h3);
    const sigInfoP = qs('.sig-info > p:first-of-type');
    if (sigInfoP) sigInfoP.textContent = t.sig_p;
    const fvNote = qs('.first-visit-note');
    if (fvNote) {
      const fvBadge = fvNote.querySelector('.fv-badge');
      fvNote.innerHTML = '';
      if (fvBadge) fvNote.appendChild(fvBadge);
      fvNote.appendChild(document.createTextNode(' ' + t.sig_new_client));
    }

    // Tabs
    const tabBtnEls = document.querySelectorAll('.tab-btn');
    [t.tab_individual, t.tab_combos, t.tab_addons].forEach((v, i) => { if (tabBtnEls[i] && v) tabBtnEls[i].textContent = v; });

    // Individual price cards
    const indCards = document.querySelectorAll('#tab-individual .price-card');
    const indData = [
      [t.heat_pc_name, t.heat_pc_desc],
      [t.ground_pc_name, t.ground_pc_desc],
      [t.mind_pc_name, t.mind_pc_desc],
    ];
    indCards.forEach((card, i) => {
      if (!indData[i]) return;
      const nm = card.querySelector('.pc-name'); if (nm) nm.textContent = indData[i][0];
      const ds = card.querySelector('.pc-desc'); if (ds) ds.textContent = indData[i][1];
    });

    // Combo cards
    const comboCards = document.querySelectorAll('#tab-combos .price-card');
    const comboData = [
      [t.combo_save1, t.combo1_name, t.combo1_desc],
      [t.combo_save2, t.combo2_name, t.combo2_desc],
      [t.combo_save3, t.combo3_name, t.combo3_desc],
    ];
    comboCards.forEach((card, i) => {
      if (!comboData[i]) return;
      const sb = card.querySelector('.savings-badge'); if (sb) sb.textContent = comboData[i][0];
      const nm = card.querySelector('.pc-name'); if (nm) nm.textContent = comboData[i][1];
      const ds = card.querySelector('.pc-desc'); if (ds) ds.textContent = comboData[i][2];
    });

    // Addons
    const addonNames = document.querySelectorAll('.addon-item .addon-name');
    [t.addon1_name, t.addon2_name, t.addon3_name].forEach((v, i) => { if (addonNames[i] && v) addonNames[i].textContent = v; });

    // Science
    set('#science .overline', t.sci_overline);
    set('#science h2', t.sci_h2);

    // Gallery
    set('#studio .overline', t.gallery_overline);
    set('#studio h2', t.gallery_h2);
    set('#studio .section-header p', t.gallery_p);

    // Memberships
    set('#membership .overline', t.mem_overline);
    set('#membership h2', t.mem_h2, true);
    set('#membership .section-header p', t.mem_p);

    // Offer
    set('.offer-subtitle', t.offer_subtitle);
    set('.offer-sub', t.offer_sub);
    const offerCta = qs('#offer .btn');
    if (offerCta) offerCta.textContent = t.offer_cta;

    // Testimonials
    set('#testimonials .overline', t.testimonials_overline);
    set('#testimonials h2', t.testimonials_h2);
    set('#testimonials .section-header p', t.testimonials_p);

    // FAQ
    set('#faq .overline', t.faq_overline);
    set('#faq h2', t.faq_h2);

    // How to Book
    set('#how-to-book .overline', t.htb_overline);
    set('#how-to-book h2', t.htb_h2);
    set('#how-to-book .section-header p', t.htb_p);
    const bsteps = document.querySelectorAll('.booking-step');
    const bstepData = [
      [t.htb_step1_h4, t.htb_step1_p],
      [t.htb_step2_h4, t.htb_step2_p],
      [t.htb_step3_h4, t.htb_step3_p],
    ];
    bsteps.forEach((step, i) => {
      if (!bstepData[i]) return;
      const h4 = step.querySelector('h4'); if (h4) h4.textContent = bstepData[i][0];
      const p = step.querySelector('p'); if (p) p.textContent = bstepData[i][1];
    });

    // CTA
    set('#book .overline', t.cta_overline);
    set('#book h2', t.cta_h2, true);
    const ctaFinalP = qs('.cta-final-inner > p');
    if (ctaFinalP) ctaFinalP.textContent = t.cta_p;
    const ctaBtns = document.querySelectorAll('.cta-buttons a');
    if (ctaBtns[0]) ctaBtns[0].textContent = t.cta_btn1;
    if (ctaBtns[1]) ctaBtns[1].textContent = t.cta_btn2;
    set('.cta-subtext', t.cta_subtext);
    const mobBook = qs('.mobile-book-bar .btn');
    if (mobBook) mobBook.textContent = t.mob_book;

    // Modal labels
    set('.modal-title', t.modal_title);
    set('.modal-sub', t.modal_sub);
    const dateLabel = qs('.modal-label[data-for="date"]');
    if (dateLabel) dateLabel.textContent = t.modal_date_label;
    const timeLabel = qs('.modal-label[data-for="time"]');
    if (timeLabel) timeLabel.textContent = t.modal_time_label;
    const proLabel = qs('.modal-label[data-for="pro"]');
    if (proLabel) proLabel.textContent = t.modal_pro_label;
    const submitBtn = qs('.modal-submit');
    if (submitBtn) submitBtn.textContent = t.modal_confirm;
  }

  const langBtns = document.querySelectorAll('.lang-btn');
  let currentLang = 'en';
  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      langBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLang = btn.dataset.lang;
      const t = translations[currentLang];
      if (t) applyTranslation(t);
    });
  });


  /* ── 11. Booking Modal ─────────────────────────────── */
  const professionals = [
    { name: 'Sofia R.', title: 'Recovery Specialist' },
    { name: 'Marcus D.', title: 'Wellness Guide' },
    { name: 'Kai N.', title: 'Neuroscience Coach' },
  ];

  const bookingModal  = document.getElementById('bookingModal');
  const modalClose    = document.getElementById('modalClose');
  const calendarEl    = document.getElementById('calendar');
  const timeSlotsEl   = document.getElementById('timeSlots');
  const proCardsEl    = document.getElementById('proCards');
  const modalSubmit   = document.getElementById('modalSubmit');
  const modalSummary  = document.getElementById('modalSummary');

  let selectedDate = null;
  let selectedTime = null;
  let selectedPro  = null;
  let currentMonth = new Date();
  currentMonth.setDate(1);

  function openBookingModal() {
    bookingModal.classList.add('active');
    document.body.classList.add('modal-open');
    renderCalendar();
    renderTimeSlots();
    renderProCards();
    updateSummary();
  }

  function closeBookingModal() {
    bookingModal.classList.remove('active');
    document.body.classList.remove('modal-open');
  }

  // Intercept clicks on any #book link or booking CTA
  document.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href === '#book') {
      e.preventDefault();
      openBookingModal();
    }
  });

  modalClose?.addEventListener('click', closeBookingModal);
  bookingModal?.addEventListener('click', e => { if (e.target === bookingModal) closeBookingModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBookingModal(); });

  // Calendar
  function renderCalendar() {
    if (!calendarEl) return;
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const firstDOW = new Date(year, month, 1).getDay();
    const daysInMo = new Date(year, month + 1, 0).getDate();
    const monthNames = ['January','February','March','April','May','June',
                        'July','August','September','October','November','December'];
    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

    const emptyCells = Array(firstDOW).fill('<div class="cal-day cal-empty"></div>').join('');
    const dayCells = Array.from({length: daysInMo}, (_, i) => {
      const d = new Date(year, month, i + 1);
      const isPast = d < today;
      const isToday = d.toDateString() === today.toDateString();
      const isSelected = selectedDate && d.toDateString() === selectedDate.toDateString();
      const cls = ['cal-day', isPast ? 'cal-past' : '', isToday ? 'cal-today' : '', isSelected ? 'cal-selected' : ''].filter(Boolean).join(' ');
      return `<div class="${cls}" data-date="${d.toISOString()}">${i + 1}</div>`;
    }).join('');

    calendarEl.innerHTML = `
      <div class="cal-nav">
        <button class="cal-nav-btn" id="calPrev">&#8249;</button>
        <span class="cal-month">${monthNames[month]} ${year}</span>
        <button class="cal-nav-btn" id="calNext">&#8250;</button>
      </div>
      <div class="cal-grid">
        ${dayNames.map(d => `<div class="cal-day-name">${d}</div>`).join('')}
        ${emptyCells}${dayCells}
      </div>`;

    calendarEl.querySelector('#calPrev')?.addEventListener('click', () => {
      currentMonth.setMonth(currentMonth.getMonth() - 1);
      renderCalendar();
    });
    calendarEl.querySelector('#calNext')?.addEventListener('click', () => {
      currentMonth.setMonth(currentMonth.getMonth() + 1);
      renderCalendar();
    });
    calendarEl.querySelectorAll('.cal-day:not(.cal-past):not(.cal-empty)').forEach(day => {
      day.addEventListener('click', () => {
        selectedDate = new Date(day.dataset.date);
        renderCalendar();
        updateSummary();
      });
    });
  }

  // Time slots: 6 AM – 10 PM
  function renderTimeSlots() {
    if (!timeSlotsEl) return;
    const slots = [];
    for (let h = 6; h <= 22; h++) {
      const ampm = h < 12 ? 'AM' : 'PM';
      const displayH = h > 12 ? h - 12 : h === 12 ? 12 : h;
      slots.push(`${displayH}:00 ${ampm}`);
    }
    timeSlotsEl.innerHTML = slots.map(slot =>
      `<button class="time-slot${selectedTime === slot ? ' selected' : ''}" data-time="${slot}">${slot}</button>`
    ).join('');

    timeSlotsEl.querySelectorAll('.time-slot').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedTime = btn.dataset.time;
        renderTimeSlots();
        updateSummary();
      });
    });
  }

  // Professionals
  function renderProCards() {
    if (!proCardsEl) return;
    proCardsEl.innerHTML = professionals.map(pro => {
      const initials = pro.name.split(' ').map(n => n[0]).join('');
      const isSelected = selectedPro === pro.name;
      return `
        <div class="pro-card${isSelected ? ' selected' : ''}" data-pro="${pro.name}">
          <div class="pro-avatar">${initials}</div>
          <div class="pro-info">
            <div class="pro-name">${pro.name}</div>
            <div class="pro-title">${pro.title}</div>
          </div>
        </div>`;
    }).join('');

    proCardsEl.querySelectorAll('.pro-card').forEach(card => {
      card.addEventListener('click', () => {
        selectedPro = card.dataset.pro;
        renderProCards();
        updateSummary();
      });
    });
  }

  // Summary bar
  function updateSummary() {
    if (!modalSummary) return;
    const parts = [];
    if (selectedDate) parts.push(selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    if (selectedTime) parts.push(selectedTime);
    if (selectedPro) parts.push('with ' + selectedPro);
    modalSummary.textContent = parts.length ? parts.join(' · ') : '';
    if (modalSubmit) modalSubmit.disabled = !(selectedDate && selectedTime && selectedPro);
  }

  // Confirm booking
  modalSubmit?.addEventListener('click', () => {
    if (!selectedDate || !selectedTime || !selectedPro) return;
    const dateStr = selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const content = bookingModal.querySelector('.modal-content');
    content.innerHTML = `
      <div class="modal-confirm-screen">
        <div class="confirm-icon">&#10003;</div>
        <h3>Booking Requested!</h3>
        <p>We'll confirm your session via email or phone within 24 hours.</p>
        <div class="confirm-details">
          <div>${dateStr}</div>
          <div>${selectedTime}</div>
          <div>with ${selectedPro}</div>
        </div>
        <p style="font-size:0.85rem; color:var(--silver-400); margin-top:4px;">
          For immediate assistance: <a href="tel:+14425680176" style="color:var(--cyan)">+1 (442) 568-0176</a>
        </p>
        <button class="btn btn-primary" id="confirmDone" style="margin-top:8px;">Done</button>
      </div>`;
    content.querySelector('#confirmDone')?.addEventListener('click', closeBookingModal);
  });

});
