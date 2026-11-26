document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar scroll state
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // 3. Interactive Scent Finder Data
  const scentRecommendations = {
    golden: {
      category: 'WARM AMBER • UNISEX',
      price: 'Rp150.000 • 50 ml',
      title: 'AURYS – Golden Hour',
      desc: 'Pilihan tepat untuk Anda yang menyukai kehangatan mewah dan memikat. Sentuhan amber, vanilla, dan sandalwood memancarkan pesona dewasa yang elegan sepanjang hari hingga acara spesial.',
      notes: 'Amber, Vanilla, Sandalwood',
      char: 'Warm, Luxurious, Elegant',
      image: 'assets/golden-hour.jpg',
      perfumeParam: 'AURYS – Golden Hour (Warm Amber) - Rp150.000'
    },
    breeze: {
      category: 'FRESH AQUATIC • UNISEX',
      price: 'Rp150.000 • 50 ml',
      title: 'AURYS – Solar Breeze',
      desc: 'Dirancang untuk ritme harian yang aktif dan dinamis. Perpaduan citrus, marine notes, dan white musk menghadirkan kesegaran bersih yang ringan untuk kuliah, bekerja, hangout, maupun olahraga.',
      notes: 'Citrus, Marine Notes, White Musk',
      char: 'Fresh, Clean, Energetic',
      image: 'assets/solar-breeze.jpg',
      perfumeParam: 'AURYS – Solar Breeze (Fresh Aquatic) - Rp150.000'
    },
    eternal: {
      category: 'WOODY MUSK • UNISEX',
      price: 'Rp150.000 • 50 ml',
      title: 'AURYS – Eternal Aura',
      desc: 'Untuk Anda yang ingin meninggalkan jejak karakter berkelas dan sulit dilupakan. Harmonisasi bergamot, cashmere wood, amber, dan musk memberikan aura percaya diri yang timeless.',
      notes: 'Bergamot, Cashmere Wood, Amber, Musk',
      char: 'Sophisticated, Timeless, Unforgettable',
      image: 'assets/eternal-aura.jpg',
      perfumeParam: 'AURYS – Eternal Aura (Woody Musk) - Rp150.000'
    }
  };

  const moodButtons = document.querySelectorAll('.mood-btn');
  const resCategory = document.getElementById('resCategory');
  const resPrice = document.getElementById('resPrice');
  const resTitle = document.getElementById('resTitle');
  const resDesc = document.getElementById('resDesc');
  const resNotes = document.getElementById('resNotes');
  const resChar = document.getElementById('resChar');
  const resImage = document.getElementById('resImage');
  const resOrderBtn = document.getElementById('resOrderBtn');

  moodButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      moodButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const data = scentRecommendations[btn.dataset.target];
      if (data) {
        resCategory.textContent = data.category;
        resPrice.textContent = data.price;
        resTitle.textContent = data.title;
        resDesc.textContent = data.desc;
        resNotes.textContent = data.notes;
        resChar.textContent = data.char;
        resImage.src = data.image;
        resImage.alt = data.title;
        resOrderBtn.setAttribute('data-perfume', data.perfumeParam);
      }
    });
  });

  // 4. Direct WhatsApp Order Integration
  const phoneNumber = '6281288245551';
  document.querySelectorAll('.order-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedPerfume = btn.getAttribute('data-perfume') || 'AURYS Extrait de Parfum (Rp150.000)';
      const message = encodeURIComponent(
        `Halo AURYS, saya tertarik untuk memesan varian *${selectedPerfume}*. Mohon info ketersediaan dan detail pemesanannya.`
      );
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
    });
  });

  // 5. Interactive Review Form Submission
  const reviewForm = document.getElementById('reviewForm');
  const reviewsGrid = document.getElementById('reviewsGrid');
  const formFeedback = document.getElementById('formFeedback');

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('revName').value.trim();
      const variant = document.getElementById('revVariant').value;
      const rating = document.getElementById('revRating').value;
      const text = document.getElementById('revText').value.trim();

      if (!name || !text) return;

      const initials = name
        .split(' ')
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join('');

      const newCard = document.createElement('article');
      newCard.className = 'review-card reveal visible';
      newCard.innerHTML = `
        <div class="review-top">
          <span class="review-stars">${rating}</span>
          <span class="review-variant">${variant}</span>
        </div>
        <p class="review-quote">"${text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}"</p>
        <div class="review-author">
          <div class="author-avatar">${initials || 'AU'}</div>
          <div>
            <strong>${name.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</strong>
            <small>Ulasan Terbaru • Pembeli AURYS</small>
          </div>
        </div>
      `;

      reviewsGrid.prepend(newCard);
      reviewForm.reset();
      formFeedback.textContent = 'Terima kasih! Ulasan Anda telah ditampilkan di halaman.';
      setTimeout(() => {
        formFeedback.textContent = '';
      }, 4500);
    });
  }

  // 6. Subtle Scroll Reveal Observer
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
