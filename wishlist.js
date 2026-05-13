
    //  RENDER WISHLIST 
    function renderWishlist() {
      var content = document.getElementById('wishlistContent');
      var heroText = document.getElementById('wishlistHeroText');
      var wishlist = getWishlist();
      var wishlistItems = wishlist.map(function(id) { return products.find(function(p) { return p.id === id; }); }).filter(Boolean);

      if (heroText) {
        heroText.textContent = wishlistItems.length === 0
          ? 'Save your favourite pieces and come back to them anytime.'
          : 'You have ' + wishlistItems.length + ' item' + (wishlistItems.length > 1 ? 's' : '') + ' saved.';
      }

      if (wishlistItems.length === 0) {
        content.innerHTML = '<div class="wishlist-empty"><svg viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke-width="1.5"/></svg><h2>Your wishlist is empty</h2><p>Browse our collections and tap the heart icon to save items you love.</p><a href="index.html" class="btn-primary">Start Shopping</a></div>';
        return;
      }

      var cards = wishlistItems.map(function(item, idx) {
        var badgeHTML = '';
        if (item.badge === 'new') badgeHTML = '<span class="wishlist-badge badge-new">New</span>';
        else if (item.badge === 'limited') badgeHTML = '<span class="wishlist-badge badge-limited">Limited</span>';

        return '<div class="wishlist-card" style="animation-delay:' + (idx * 0.08) + 's">' +
          '<div class="wishlist-card-image">' +
            '<img src="' + item.image + '" alt="' + item.name + '" loading="lazy"/>' +
            badgeHTML +
            '<button class="remove-wishlist-btn" onclick="removeFromWishlist(' + item.id + ')" title="Remove from wishlist"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg></button>' +
            '<div class="wishlist-card-actions"><button class="btn-move-cart" onclick="moveToCart(' + item.id + ', event)">Move to Cart</button></div>' +
          '</div>' +
          '<div class="wishlist-card-body">' +
            '<div class="wishlist-card-collection">' + item.collectionLabel + '</div>' +
            '<div class="wishlist-card-name">' + item.name + '</div>' +
            '<div class="wishlist-card-price">$' + item.price.toLocaleString() + '</div>' +
            '<p class="wishlist-card-desc">' + item.description + '</p>' +
          '</div>' +
        '</div>';
      }).join('');

      content.innerHTML =
        '<div class="wishlist-header"><div class="wishlist-count"><span>' + wishlistItems.length + '</span> item' + (wishlistItems.length > 1 ? 's' : '') + ' saved</div><div class="wishlist-actions"><button class="btn-secondary" onclick="moveAllToCart()">Add All to Cart</button><button class="btn-outline-danger" onclick="clearWishlistAndRender()">Clear Wishlist</button></div></div>' +
        '<div class="wishlist-grid">' + cards + '</div>' +
        '<div class="share-section"><h3>Share Your Wishlist</h3><p>Let friends and family know what you\'re eyeing</p><div class="share-buttons">' +
          '<button class="share-btn" onclick="shareWishlist(\'whatsapp\')" title="WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></button>' +
          '<button class="share-btn" onclick="shareWishlist(\'twitter\')" title="X"><svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></button>' +
          '<button class="share-btn" onclick="shareWishlist(\'email\')" title="Email"><svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></button>' +
          '<button class="share-btn" onclick="shareWishlist(\'copy\')" title="Copy Link"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg></button>' +
        '</div></div>';
    }

    //  WISHLIST ACTIONS 
    function removeFromWishlist(productId) {
      var wishlist = getWishlist().filter(function(id) { return id !== productId; });
      saveWishlist(wishlist);
      updateCartCount(); updateNavCounters();
      renderWishlist();
    }

    function clearWishlistAndRender() {
      saveWishlist([]);
      updateCartCount(); updateNavCounters();
      renderWishlist();
    }

    function moveToCart(productId, event) {
      var product = products.find(function(p) { return p.id === productId; });
      if (!product) return;
      var cart = getCart();
      var existing = cart.find(function(item) { return item.productId === productId; });
      if (existing) { existing.quantity++; } else { cart.push({ productId: productId, quantity: 1, color: 'Default' }); }
      saveCart(cart);
      var wishlist = getWishlist().filter(function(id) { return id !== productId; });
      saveWishlist(wishlist);
      updateCartCount(); updateNavCounters();
      var btn = event.target;
      btn.classList.add('added');
      btn.textContent = '✓ Added to Cart!';
      setTimeout(function() { renderWishlist(); }, 1000);
    }

    function moveAllToCart() {
      var wishlist = getWishlist();
      var cart = getCart();
      wishlist.forEach(function(productId) {
        var product = products.find(function(p) { return p.id === productId; });
        if (product) {
          var existing = cart.find(function(item) { return item.productId === productId; });
          if (existing) { existing.quantity++; } else { cart.push({ productId: productId, quantity: 1, color: 'Default' }); }
        }
      });
      saveCart(cart);
      saveWishlist([]);
      updateCartCount(); updateNavCounters();
      renderWishlist();
    }

    //  SHARE 
    function shareWishlist(platform) {
      var wishlist = getWishlist();
      var items = wishlist.map(function(id) { return products.find(function(p) { return p.id === id; }); }).filter(Boolean);
      var itemNames = items.map(function(p) { return p.name; }).join(', ');
      var text = 'Check out my Sway Luxury wishlist: ' + itemNames;
      var url = window.location.href;
      switch(platform) {
        case 'whatsapp': window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank'); break;
        case 'twitter': window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url), '_blank'); break;
        case 'email': window.location.href = 'mailto:?subject=My Sway Luxury Wishlist&body=' + encodeURIComponent(text + '\n\n' + url); break;
        case 'copy': navigator.clipboard.writeText(url).then(function() { alert('Link copied to clipboard!'); }); break;
      }
    }

    //  INIT 
    document.addEventListener('DOMContentLoaded', function() {
      initNavScroll();
      updateCartCount();
      updateNavCounters();
      renderWishlist();
    });
