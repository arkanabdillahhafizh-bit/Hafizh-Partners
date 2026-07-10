// Hafizh & Partners - Main Interactions

document.addEventListener('DOMContentLoaded', () => {
  // --- HEADER SCROLL ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.padding = '0.5rem 0';
      header.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05)';
    } else {
      header.style.padding = '1rem 0';
      header.style.boxShadow = 'none';
    }
  });

  // --- MOBILE MENU ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // --- BILINGUAL TOGGLE ---
  const langToggleBtn = document.getElementById('langToggle');
  let currentLang = 'id';

  // Basic dictionary for demonstration
  const dictionary = {
    id: {
      nav_expertise: 'Keahlian',
      nav_people: 'Tim Kami',
      nav_viewpoints: 'Sudut Pandang',
      nav_news: 'Berita',
      nav_contact: 'Hubungi Kami',
      hero_title: 'Advokasi Berintegritas, Solusi Hukum Tepercaya.',
      hero_subtitle: 'Firma hukum korporasi papan atas yang didedikasikan untuk keunggulan, memberikan solusi strategis untuk tantangan bisnis paling kompleks Anda.',
      hero_btn: 'Jadwalkan Konsultasi',
      expertise_title: 'Bidang Keahlian',
      people_title: 'Tim Pengacara Kami',
      contact_title: 'Asisten Konsultasi Mandiri',
      intake_step1_title: 'Langkah 1: Identifikasi Kebutuhan Anda',
      intake_btn_next: 'Selanjutnya →',
      intake_btn_submit: 'Kirim Permintaan'
    },
    en: {
      nav_expertise: 'Expertise',
      nav_people: 'People',
      nav_viewpoints: 'Viewpoints',
      nav_news: 'News',
      nav_contact: 'Contact Us',
      hero_title: 'Leading with Integrity, Delivering Excellence.',
      hero_subtitle: 'A top-tier corporate law firm dedicated to excellence, delivering strategic solutions for your most complex business challenges.',
      hero_btn: 'Schedule Consultation',
      expertise_title: 'Practice Areas',
      people_title: 'Our Attorneys',
      contact_title: 'Interactive Case Intake',
      intake_step1_title: 'Step 1: Identify Your Needs',
      intake_btn_next: 'Next →',
      intake_btn_submit: 'Submit Request'
    }
  };

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'id' ? 'en' : 'id';
      langToggleBtn.textContent = currentLang === 'id' ? 'EN' : 'ID';
      
      // Update DOM text based on data-i18n attributes
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dictionary[currentLang][key]) {
          el.textContent = dictionary[currentLang][key];
        }
      });
    });
  }

  // --- PEOPLE FILTER ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const personCards = document.querySelectorAll('.person-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      personCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- MODAL ---
  const modal = document.getElementById('attorneyModal');
  const modalClose = document.querySelector('.modal-close');
  
  if (modal) {
    personCards.forEach(card => {
      card.addEventListener('click', () => {
        // In a real app, you would fetch data dynamically based on the clicked card.
        // For this demo, we'll just populate it with the clicked card's basic info.
        const name = card.querySelector('h3').textContent;
        const role = card.querySelector('p').textContent;
        const imgSrc = card.querySelector('img').src;
        
        document.getElementById('modalName').textContent = name;
        document.getElementById('modalRole').textContent = role;
        document.getElementById('modalImg').src = imgSrc;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent scrolling
      });
    });

    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });

    // Close on outside click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // --- INTERACTIVE CASE INTAKE GUIDE (WIZARD) ---
  let currentStep = 1;
  const totalSteps = 3;
  
  const btnNext = document.getElementById('btnNextStep');
  const btnPrev = document.getElementById('btnPrevStep');
  const btnSubmit = document.getElementById('btnSubmitIntake');
  
  function showStep(step) {
    document.querySelectorAll('.intake-step').forEach(el => el.classList.remove('active'));
    document.getElementById(`step${step}`).classList.add('active');
    
    if (step === 1) {
      btnPrev.style.display = 'none';
      btnNext.style.display = 'inline-block';
      btnSubmit.style.display = 'none';
    } else if (step === totalSteps) {
      btnPrev.style.display = 'inline-block';
      btnNext.style.display = 'none';
      btnSubmit.style.display = 'inline-block';
    } else {
      btnPrev.style.display = 'inline-block';
      btnNext.style.display = 'inline-block';
      btnSubmit.style.display = 'none';
    }
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
      }
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
      }
    });
  }

  if (btnSubmit) {
    btnSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      alert(currentLang === 'id' ? 'Terima kasih. Permintaan Anda telah diterima. Tim spesialis kami akan segera menghubungi Anda.' : 'Thank you. Your request has been received. Our specialist team will contact you shortly.');
      // Reset form
      document.getElementById('intakeForm').reset();
      currentStep = 1;
      showStep(currentStep);
    });
  }

  // Init wizard
  showStep(currentStep);
});
