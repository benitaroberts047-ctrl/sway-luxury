
    //  TOAST SYSTEM 
    var toastTimer;

    function showToast(icon, title, msg, type) {
      var t = document.getElementById('toast');
      document.getElementById('toastIcon').textContent = icon;
      document.getElementById('toastTitle').textContent = title;
      document.getElementById('toastMsg').textContent = msg;
      t.className = 'toast' + (type ? ' ' + type : '');
      // Force reflow then show
      void t.offsetWidth;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function() {
        hideToast();
      }, 5000);
    }

    function hideToast() {
      document.getElementById('toast').classList.remove('show');
      clearTimeout(toastTimer);
    }

    //  NEWSLETTER 
    function handleNewsletterSubmit(e) {
      e.preventDefault();
      var emailInput = document.getElementById('nlEmail');
      var btn = document.getElementById('nlBtn');
      var email = emailInput.value.trim();

      if (!email) {
        showToast('⚠️', 'Email Required', 'Please enter your email address to subscribe.', 'error');
        return;
      }

      // Simple email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('⚠️', 'Invalid Email', 'Please enter a valid email address.', 'error');
        return;
      }

      // Show loading state
      var originalText = btn.textContent;
      btn.textContent = 'Subscribing...';
      btn.disabled = true;

      // Simulate API call
      setTimeout(function() {
        btn.textContent = '✓ Subscribed!';
        btn.style.background = '#2ecc71';
        btn.style.borderColor = '#2ecc71';

        showToast('✉️', 'Welcome to the Circle!', 'We\'ve added ' + email + ' to our mailing list. Check your inbox for a welcome gift.', 'success');

        // Save to localStorage
        var subscribers = JSON.parse(localStorage.getItem('swaySubscribers') || '[]');
        if (subscribers.indexOf(email) === -1) {
          subscribers.push(email);
          localStorage.setItem('swaySubscribers', JSON.stringify(subscribers));
        }

        // Reset form after delay
        setTimeout(function() {
          emailInput.value = '';
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.borderColor = '';
          btn.disabled = false;
        }, 3000);
      }, 1200);
    }

    //  NAV SCROLL 
    const nav = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    });

    //  MARQUEE 
    const items = [
      'New Season',
      'SS 2026',
      'Sway Luxury',
      'Free Shipping',
      "Women's Wear",
      "Men's Wear",
      'Evening Wear',
      'Artisan Craft'
    ];
    const track = document.getElementById('marqueeTrack');
    const html = items
      .map(i => `<span class="marquee-item">${i}</span><span class="marquee-item marquee-dot">·</span>`)
      .join('');
    track.innerHTML = html + html;

    //  HERO CAROUSEL 
    (function () {
      const slides = document.querySelectorAll('.hero-slide');
      const dotsContainer = document.getElementById('heroDots');
      let current = 0;
      let timer;

      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Slide ' + (i + 1));
        dot.addEventListener('click', () => goTo(i));
        dotsContainer.appendChild(dot);
      });

      function goTo(n) {
        slides[current].classList.remove('active');
        dotsContainer.children[current].classList.remove('active');
        current = (n + slides.length) % slides.length;
        slides[current].classList.add('active');
        dotsContainer.children[current].classList.add('active');
        clearInterval(timer);
        timer = setInterval(() => goTo(current + 1), 4800);
      }

      timer = setInterval(() => goTo(current + 1), 4800);
    })();

    //  NAV COUNTERS 
    function updateNavCounters() {
      // Cart
      const cart = JSON.parse(localStorage.getItem('swayCart') || '[]');
      const cartTotal = cart.reduce((s, i) => s + i.quantity, 0);
      const cartBadge = document.getElementById('cartBadge');
      if (cartBadge) {
        cartBadge.textContent = cartTotal;
        cartBadge.classList.toggle('show', cartTotal > 0);
      }
      // Wishlist
      const wishlist = JSON.parse(localStorage.getItem('swayWishlist') || '[]');
      const wishlistBadge = document.getElementById('wishlistBadge');
      if (wishlistBadge) {
        wishlistBadge.textContent = wishlist.length;
        wishlistBadge.classList.toggle('show', wishlist.length > 0);
      }
    }

    updateNavCounters();

    //  REVEAL 
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(el => observer.observe(el));

    //  MODAL SYSTEM 
    function openModal(id) {
      // Reset to sign-in view when opening client modal
      if (id === 'clientModal') {
        document.getElementById('signUpView').classList.remove('active');
        document.getElementById('signInView').classList.add('active');
      }
      document.getElementById(id).classList.add('open');
      document.body.classList.add('modal-active');
    }

    function closeModal(id) {
      document.getElementById(id).classList.remove('open');
      document.body.classList.remove('modal-active');
    }
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) {
          overlay.classList.remove('open');
          document.body.classList.remove('modal-active');
        }
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
        document.body.classList.remove('modal-active');
      }
    });

    //  SIGN-IN / SIGN-UP TOGGLE 
    function switchToSignUp(e) {
      e.preventDefault();
      document.getElementById('signInView').classList.remove('active');
      document.getElementById('signUpView').classList.add('active');
    }

    function switchToSignIn(e) {
      e.preventDefault();
      document.getElementById('signUpView').classList.remove('active');
      document.getElementById('signInView').classList.add('active');
    }

    //  GOOGLE SIGN-IN 
    function handleGoogleSignIn() {
      // Check if Google Identity Services is loaded
      if (window.google && google.accounts && google.accounts.id) {
        google.accounts.id.initialize({
          client_id: 'YOUR_CLIENT_ID.apps.googleusercontent.com', // Replace with real client ID
          callback: handleGoogleResponse
        });
        google.accounts.id.prompt();
      } else {
        // Demo fallback when no real Google Client ID is configured
        simulateGoogleAuth();
      }
    }

    function handleGoogleResponse(response) {
      // Decode JWT token from Google
      const payload = JSON.parse(atob(response.credential.split('.')[1]));
      const name = payload.name || 'User';
      const email = payload.email || '';
      closeModal('clientModal');
      alert('Welcome, ' + name + '! Signed in with ' + email);
    }

    function simulateGoogleAuth() {
      var popup = window.open('', 'google_auth', 'width=450,height=550,left=' + (screen.width/2-225) + ',top=' + (screen.height/2-275));
      if (popup) {
        var popupHTML = [
          '<html><head><title>Sign in - Google<\/title>',
          '<style>',
          'body{font-family:Segoe UI,Arial,sans-serif;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;margin:0;color:#202124}',
          '.g-logo{font-size:2.4rem;margin-bottom:20px;font-weight:bold;color:#4285F4}',
          'h2{font-size:1.3rem;font-weight:400;margin-bottom:8px}',
          'p{font-size:0.95rem;color:#5f6368;margin-bottom:32px}',
          '.btn{padding:12px 36px;background:#1a73e8;color:#fff;border:none;border-radius:4px;font-size:1rem;cursor:pointer}',
          '.btn:hover{background:#1557b0}',
          '<\/style><\/head><body>',
          '<div class="g-logo">G</div>',
          '<h2>Sign in with Google<\/h2>',
          '<p>Choose an account to continue to Sway Luxury<\/p>',
          '<button class="btn" onclick="window.opener.postMessage(\'google-auth-success\',\'*\');window.close();">Continue as Guest<\/button>',
          '<\/body><\/html>'
        ].join('');
        popup.document.write(popupHTML);
        popup.document.close();
      }
    }

    // Listen for Google popup message
    window.addEventListener('message', function(e) {
      if (e.data === 'google-auth-success') {
        closeModal('clientModal');
        document.getElementById('signUpView').classList.remove('active');
        document.getElementById('signInView').classList.add('active');
        alert('Welcome! Signed in with Google.');
        
      }
    });

    //  CLIENT LOGIN 
    function handleClientLogin(e) {
      e.preventDefault();
      const btn = document.getElementById('clientSubmitBtn');
      const original = btn.textContent;
      btn.textContent = 'SIGNING IN...';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.textContent = '✓ WELCOME BACK';
        btn.style.background = '#2ecc71';
        btn.style.opacity = '1';
        setTimeout(() => {
          closeModal('clientModal');
          btn.textContent = original;
          btn.style.background = '';
          alert('Welcome back to Sway Luxury!');
        }, 1000);
      }, 1400);
    }

    //  CLIENT SIGN UP 
    function handleClientSignUp(e) {
      e.preventDefault();
      const pw = document.getElementById('signupPassword').value;
      const confirm = document.getElementById('signupConfirm').value;
      const terms = document.getElementById('signupTerms').checked;
      const first = document.getElementById('signupFirst').value.trim();
      const email = document.getElementById('signupEmail').value.trim();

      if (!first) {
        alert('Please enter your first name.');
        return;
      }
      if (!email) {
        alert('Please enter your email address.');
        return;
      }
      if (pw.length < 8) {
        alert('Password must be at least 8 characters.');
        return;
      }
      if (pw !== confirm) {
        alert('Passwords do not match. Please try again.');
        return;
      }
      if (!terms) {
        alert('Please agree to the Terms of Service.');
        return;
      }

      const btn = document.getElementById('signupSubmitBtn');
      const original = btn.textContent;
      btn.textContent = 'CREATING ACCOUNT...';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.textContent = '✓ ACCOUNT CREATED';
        btn.style.background = '#2ecc71';
        btn.style.opacity = '1';
        setTimeout(() => {
          btn.textContent = original;
          btn.style.background = '';
          // Switch back to sign-in view
          document.getElementById('signUpView').classList.remove('active');
          document.getElementById('signInView').classList.add('active');
          alert('Account created successfully! You can now sign in.');
        }, 1200);
      }, 1600);
    }

    //  ADMIN LOGIN 
    function handleAdminLogin(e) {
      e.preventDefault();
      const btn = document.getElementById('adminSubmitBtn');
      const original = btn.textContent;
      btn.textContent = 'AUTHENTICATING...';
      btn.style.opacity = '0.7';
      setTimeout(() => {
        btn.textContent = '✓ ACCESS GRANTED';
        btn.style.background = '#2ecc71';
        btn.style.opacity = '1';
        setTimeout(() => {
          closeModal('adminModal');
          btn.textContent = original;
          btn.style.background = '';
          alert('Admin access granted. Welcome.');
        }, 1000);
      }, 1600);
    }
