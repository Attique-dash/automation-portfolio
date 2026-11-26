document.addEventListener('DOMContentLoaded', () => {
  
  // =========================================================================
  // 1. THEME SWITCHER: LIGHT MODE (DEFAULT) & DARK MODE
  // =========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIconSun = document.getElementById('theme-icon-sun');
  const themeIconMoon = document.getElementById('theme-icon-moon');
  const themeToggleText = document.getElementById('theme-toggle-text');

  const currentTheme = localStorage.getItem('theme') || 'light';

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      if (themeIconSun) themeIconSun.classList.remove('hidden');
      if (themeIconMoon) themeIconMoon.classList.add('hidden');
      if (themeToggleText) themeToggleText.textContent = 'LIGHT';
    } else {
      document.documentElement.classList.remove('dark');
      if (themeIconSun) themeIconSun.classList.add('hidden');
      if (themeIconMoon) themeIconMoon.classList.remove('hidden');
      if (themeToggleText) themeToggleText.textContent = 'DARK';
    }
    localStorage.setItem('theme', theme);
  }

  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    });
  }

  const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle-btn');
  if (mobileThemeToggleBtn) {
    mobileThemeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    });
  }


  // =========================================================================
  // 2. INTERACTIVE CONTACT FORM: RELIABLE REAL-TIME SUBMISSION
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const submitBtnText = document.getElementById('contact-btn-text');
  const formSuccessBox = document.getElementById('contact-success-box');
  const formErrorBox = document.getElementById('contact-error-box');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = contactForm.querySelector('input[name="name"]');
      const emailInput = contactForm.querySelector('input[name="email"]');
      const pipelineSelect = contactForm.querySelector('select[name="pipeline"]');
      const messageInput = contactForm.querySelector('textarea[name="message"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const pipeline = pipelineSelect ? pipelineSelect.value : 'General';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      // UI: Loading State
      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnText) submitBtnText.innerHTML = `
        <span class="inline-flex items-center gap-2">
          <svg class="animate-spin w-4 h-4 text-slate-950" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Transmitting Specification...
        </span>
      `;
      if (formSuccessBox) formSuccessBox.classList.add('hidden');
      if (formErrorBox) formErrorBox.classList.add('hidden');

      try {
        // Send via AJAX to FormSubmit endpoint (direct email delivery to attiqueshafeeq246@gmail.com)
        const response = await fetch('https://formsubmit.co/ajax/attiqueshafeeq246@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            pipeline_requirement: pipeline,
            message: message,
            _subject: `New Automation Inquiry from ${name} (${pipeline})`,
            _template: 'table',
            _captcha: 'false'
          })
        });

        const data = await response.json();

        if (response.ok || data.success === 'true' || data.success === true) {
          // Success State
          if (formSuccessBox) {
            formSuccessBox.classList.remove('hidden');
            formSuccessBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          contactForm.reset();
          showToast('Message sent successfully to Muhammad!');
        } else {
          throw new Error(data.message || 'Transmission error');
        }
      } catch (error) {
        console.warn('Form transmission fallback:', error);
        // Fallback: If network blocks direct AJAX, provide graceful 1-click mailto fallback
        if (formErrorBox) {
          formErrorBox.classList.remove('hidden');
          const mailtoFallbackBtn = document.getElementById('mailto-fallback-link');
          if (mailtoFallbackBtn) {
            const subject = encodeURIComponent(`Automation Inquiry: ${name} (${pipeline})`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPipeline: ${pipeline}\n\nMessage:\n${message}`);
            mailtoFallbackBtn.href = `mailto:attiqueshafeeq246@gmail.com?subject=${subject}&body=${body}`;
          }
        }
        showToast('Online submission pending. Click fallback to send via email client.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.innerHTML = `<span>Submit Workflow Spec</span><span>→</span>`;
      }
    });
  }


  // =========================================================================
  // 3. IMAGE LIGHTBOX MODAL (Click to Zoom Architecture Diagrams)
  // =========================================================================
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  window.openLightbox = function(imgSrc, captionText) {
    if (lightboxModal && lightboxImg) {
      lightboxImg.src = imgSrc;
      if (lightboxCaption) lightboxCaption.textContent = captionText || 'Workflow Architecture Diagram';
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.id === 'lightbox-backdrop') {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });


  // =========================================================================
  // 4. LIVE SIMULATED AUTOMATION EXECUTION STREAMER
  // =========================================================================
  const logContainer = document.getElementById('terminal-logs');
  
  const sampleLogs = [
    { type: 'INCOMING', text: 'WEBHOOK_EVENT: POST /api/v1/real-estate-lead [Payload: 1.4KB]', color: 'text-cyan-400', time: '0ms' },
    { type: 'VALIDATE', text: 'SCHEMA_CHECK: Required fields (name, phone, budget) validated OK', color: 'text-emerald-400', time: '+18ms' },
    { type: 'GROQ_AI', text: 'GROQ_LLM: Prompt evaluated -> Lead Score: 94/100 (HIGH_INTENT_BUYER)', color: 'text-purple-400', time: '+142ms' },
    { type: 'ROUTER', text: 'ROUTER_BRANCH: [High Intent] path executed -> Priority queue', color: 'text-amber-400', time: '+198ms' },
    { type: 'AIRTABLE', text: 'AIRTABLE_API: Record #rec938A2 created & synced with 12 fields', color: 'text-blue-400', time: '+274ms' },
    { type: 'NOTIFY', text: 'SLACK_BOT: Instant alert dispatched to #urgent-acquisitions', color: 'text-emerald-400', time: '+310ms' },
    { type: 'SMS_AI', text: 'PERSONALIZED_SMS: AI tailored response sent to prospect', color: 'text-pink-400', time: '+385ms' }
  ];

  let logIndex = 0;

  function appendNextLog() {
    if (!logContainer) return;
    
    const log = sampleLogs[logIndex % sampleLogs.length];
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    const logLine = document.createElement('div');
    logLine.className = 'font-mono text-xs flex items-start gap-2 py-1 border-b border-slate-900/60 animate-fadeIn';
    logLine.innerHTML = `
      <span class="text-slate-500 select-none">[${timestamp}]</span>
      <span class="px-1.5 py-0.2 rounded text-[10px] font-bold bg-slate-800 border border-slate-700 ${log.color}">${log.type}</span>
      <span class="text-slate-300 flex-1 break-all">${log.text}</span>
      <span class="text-slate-500 text-[10px] select-none shrink-0">${log.time}</span>
    `;

    logContainer.appendChild(logLine);
    
    if (logContainer.children.length > 15) {
      logContainer.removeChild(logContainer.children[0]);
    }

    logContainer.scrollTop = logContainer.scrollHeight;
    logIndex++;

    const nextDelay = Math.floor(Math.random() * 2500) + 1800;
    setTimeout(appendNextLog, nextDelay);
  }

  setTimeout(appendNextLog, 1200);


  // =========================================================================
  // 5. INTERACTIVE WORKFLOW NODE VISUALIZER IN HERO
  // =========================================================================
  const workflowNodes = document.querySelectorAll('.workflow-node');
  const nodeInspector = document.getElementById('node-inspector-text');

  const nodeDetails = {
    'webhook': 'Webhook Trigger: Real-time HTTP listener receiving prospect payload (Instant intake, 0s delay)',
    'groq': 'Groq LLM Engine: Llama-3-70b inference parsing buyer intent, property range & qualification in ~140ms',
    'router': 'Conditional Router: Logic split separating high-budget immediate leads from passive inquiries',
    'crm': 'Database & CRM Sync: Airtable & Google Sheets 2-way sync with duplicate-checking validation',
    'slack': 'Priority Notifications: Multi-channel Slack & Gmail dispatch with one-click prospect action buttons'
  };

  workflowNodes.forEach(node => {
    node.addEventListener('click', () => {
      workflowNodes.forEach(n => {
        n.classList.remove('ring-2', 'ring-cyan-500', 'bg-cyan-50/50', 'dark:bg-slate-800');
      });
      node.classList.add('ring-2', 'ring-cyan-500', 'bg-cyan-50/50', 'dark:bg-slate-800');
      
      const nodeKey = node.dataset.node;
      if (nodeInspector && nodeDetails[nodeKey]) {
        nodeInspector.textContent = nodeDetails[nodeKey];
        nodeInspector.classList.add('text-cyan-600', 'dark:text-cyan-300');
        setTimeout(() => {
          nodeInspector.classList.remove('text-cyan-600', 'dark:text-cyan-300');
        }, 300);
      }
    });
  });


  // =========================================================================
  // 6. FAQ ACCORDION TOGGLE
  // =========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    
    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const icon = otherItem.querySelector('.faq-icon');
          if (icon) icon.textContent = '+';
        }
      });

      if (isActive) {
        item.classList.remove('active');
        const icon = item.querySelector('.faq-icon');
        if (icon) icon.textContent = '+';
      } else {
        item.classList.add('active');
        const icon = item.querySelector('.faq-icon');
        if (icon) icon.textContent = '×';
      }
    });
  });


  // =========================================================================
  // 7. PROJECT FILTER TABS
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-cyan-500', 'text-slate-950', 'font-bold');
        b.classList.add('bg-slate-100', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-400');
      });
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-400');
      btn.classList.add('bg-cyan-500', 'text-slate-950', 'font-bold');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const category = card.dataset.category || '';
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });


  // =========================================================================
  // 8. CLIPBOARD COPY WITH TOAST
  // =========================================================================
  window.copyToClipboard = function(text, label = 'Copied to clipboard!') {
    navigator.clipboard.writeText(text).then(() => {
      showToast(label);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  };

  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (toast && toastMsg) {
      toastMsg.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3000);
    }
  }


  // =========================================================================
  // 9. MOBILE MENU TOGGLE
  // =========================================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }


  // =========================================================================
  // 10. SMOOTH SCROLLING
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

});
