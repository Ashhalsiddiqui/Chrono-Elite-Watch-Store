// ---------- JSON DATA STRUCTURES ----------
        const siteData = {
            products: [
                { id: 1, name: "Celestial Chronograph", price: 14900, rating: 4.9, category: "Luxury", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&auto=format" },
                { id: 2, name: "Executive GMT Master", price: 8750, rating: 4.7, category: "Executive", image: "images/Rolex GMT-Master II Watches.jpg" },
                { id: 3, name: "Sports Diver Pro", price: 6200, rating: 4.8, category: "Sports", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format" },
                { id: 4, name: "Classic Moonphase", price: 11200, rating: 4.9, category: "Classic", image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&auto=format" },
                { id: 5, name: "Limited Edition Aeterna", price: 28900, rating: 5.0, category: "Limited Edition", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&auto=format" },
                { id: 6, name: "Smart Luxury Vertex", price: 5400, rating: 4.5, category: "Smart Luxury", image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format" },
                { id: 7, name: "Royal Blue Chrono", price: 16300, rating: 4.8, category: "Luxury", image: "images/download.jpg" },
                { id: 8, name: "Executive Power Reserve", price: 9900, rating: 4.6, category: "Executive", image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600&auto=format" },
                { id: 9, name: "Sports Carbon", price: 7100, rating: 4.7, category: "Sports", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&auto=format" },
                { id: 10, name: "Classic Petit Trianon", price: 13900, rating: 4.8, category: "Classic", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format" },
                { id: 11, name: "Limited Rose Gold", price: 32500, rating: 5.0, category: "Limited Edition", image: "images/Rolex Day-Date 40 228235.jpg" },
                { id: 12, name: "Smart Luxury X1", price: 4799, rating: 4.4, category: "Smart Luxury", image: "images/Vibez by Lifelong Premium Luxury Smartwatch for Women- Valentines Day Series -1_85_ HD Display.jpg" }
            ],
            collections: [
                { name: "Luxury", desc: "Haute horlogerie masterpieces", img: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&auto=format" },
                { name: "Executive", desc: "Power and prestige", img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&auto=format" },
                { name: "Sports", desc: "Rugged elegance", img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&auto=format" },
                { name: "Limited Edition", desc: "Rare collectibles", img: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&auto=format" },
                { name: "Classic", desc: "Timeless tradition", img: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&auto=format" },
                { name: "Smart Luxury", desc: "Innovative luxury", img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format" }
            ],
            features: [
                { icon: "fa-gem", title: "Authentic Luxury", desc: "100% certified Swiss timepieces." },
                { icon: "fa-globe", title: "Worldwide Shipping", desc: "Secure delivery to your door." },
                { icon: "fa-shield-alt", title: "Secure Payments", desc: "Encrypted checkout process." },
                { icon: "fa-concierge-bell", title: "Premium Support", desc: "24/7 dedicated concierge." }
            ],
            testimonials: [
                { name: "James W.", text: "Exceptional craftsmanship and fast delivery. A truly premium experience.", rating: 5, img: "https://randomuser.me/api/portraits/men/32.jpg" },
                { name: "Elena K.", text: "The attention to detail is breathtaking. My new heirloom.", rating: 5, img: "https://randomuser.me/api/portraits/women/68.jpg" },
                { name: "Michael R.", text: "Pure elegance on my wrist. The concierge service was outstanding.", rating: 5, img: "https://randomuser.me/api/portraits/men/45.jpg" }
            ]
        };

        let cart = JSON.parse(localStorage.getItem('chronoCart')) || [];
        let wishlist = JSON.parse(localStorage.getItem('chronoWishlist')) || [];

        // ---------- CORE LOGIC ----------
        function saveCart() { localStorage.setItem('chronoCart', JSON.stringify(cart)); updateCartCountUI(); }
        function saveWishlist() { localStorage.setItem('chronoWishlist', JSON.stringify(wishlist)); }
        function updateCartCountUI() { document.getElementById('cartCount').innerText = cart.reduce((a, b) => a + b.quantity, 0); }
        function addToCart(pid) { let existing = cart.find(i => i.id === pid); if (existing) existing.quantity++; else cart.push({ id: pid, quantity: 1 }); saveCart(); renderCurrentPage(); }
        function removeFromCart(pid) { cart = cart.filter(i => i.id !== pid); saveCart(); renderCurrentPage(); }
        function updateQuantity(pid, delta) { let item = cart.find(i => i.id === pid); if (item) { item.quantity += delta; if (item.quantity <= 0) removeFromCart(pid); else saveCart(); renderCurrentPage(); } }
        function toggleWishlist(pid) { if (wishlist.includes(pid)) wishlist = wishlist.filter(id => id !== pid); else wishlist.push(pid); saveWishlist(); renderCurrentPage(); }
        function moveToCartFromWishlist(pid) { addToCart(pid); wishlist = wishlist.filter(id => id !== pid); saveWishlist(); renderCurrentPage(); }
        function getProduct(id) { return siteData.products.find(p => p.id === id); }

        // ---------- RENDER HELPERS ----------
        function renderStars(rating) {
            let stars = ''; for (let i = 0; i < 5; i++) i < Math.floor(rating) ? stars += '<i class="fas fa-star"></i>' : stars += '<i class="far fa-star"></i>';
            return `<span class="stars">${stars}</span>`;
        }

        function renderProductCard(p) {
            let inWish = wishlist.includes(p.id);
            return `
        <div class="product-card reveal">
            <button class="wishlist-btn ${inWish ? 'active' : ''}" onclick="toggleWishlist(${p.id})">
                <i class="${inWish ? 'fas' : 'far'} fa-heart"></i>
            </button>
            <div class="img-wrapper">
                <img src="${p.image}" alt="${p.name}">
                <div class="overlay">
                    <button class="btn-dark" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i> Add to Cart</button>
                </div>
            </div>
            <div class="card-info">
                <span class="category">${p.category}</span>
                <h3>${p.name}</h3>
                <div class="price-row">
                    <span class="price">$${p.price.toLocaleString()}</span>
                    ${renderStars(p.rating)}
                </div>
            </div>
        </div>`;
        }

        function renderCollectionCard(c) {
            return `
        <div class="collection-card reveal" onclick="navigateTo('shop'); setTimeout(()=>{document.getElementById('categoryFilter').value='${c.name}'; renderShop();},50)">
            <img src="${c.img}" alt="${c.name}">
            <div class="coll-overlay">
                <h3>${c.name}</h3>
                <p>${c.desc}</p>
                <span style="color:var(--gold); font-size:0.8rem; letter-spacing:2px; text-transform:uppercase; font-weight:600">Explore →</span>
            </div>
        </div>`;
        }

        // ---------- PAGE RENDERERS ----------
        function renderHome() {
            document.getElementById('featuredCollections').innerHTML = siteData.collections.slice(0, 3).map(c => renderCollectionCard(c)).join('');
            document.getElementById('featuredProducts').innerHTML = siteData.products.slice(0, 8).map(p => renderProductCard(p)).join('');
            document.getElementById('whyChoose').innerHTML = siteData.features.map(f => `
            <div class="feature-box reveal">
                <i class="fas ${f.icon}"></i>
                <h3>${f.title}</h3>
                <p style="color:var(--text-muted); font-size:0.9rem">${f.desc}</p>
            </div>`).join('');
            document.getElementById('testimonials').innerHTML = siteData.testimonials.map(t => `
            <div class="glass-effect reveal" style="border-radius:0">
                <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.5rem">
                    <img src="${t.img}" style="border-radius:50%; width:50px; height:50px; object-fit:cover">
                    <div><h4 style="font-family:var(--font-heading); font-size:1.2rem; color:white">${t.name}</h4>${renderStars(t.rating)}</div>
                </div>
                <p style="color:var(--text-muted); font-style:italic; line-height:1.8">"${t.text}"</p>
            </div>`).join('');
            initScrollReveal();
        }

        function renderShop() {
            let filterCat = document.getElementById('categoryFilter')?.value || 'all';
            let search = document.getElementById('searchInput')?.value.toLowerCase() || '';
            let sort = document.getElementById('priceSort')?.value;
            let filtered = siteData.products.filter(p => (filterCat === 'all' || p.category === filterCat) && p.name.toLowerCase().includes(search));
            if (sort === 'lowHigh') filtered.sort((a, b) => a.price - b.price);
            if (sort === 'highLow') filtered.sort((a, b) => b.price - a.price);
            document.getElementById('shopGrid').innerHTML = filtered.map(p => renderProductCard(p)).join('');
            initScrollReveal();
        }

        function renderCollections() {
            document.getElementById('collectionsGrid').innerHTML = siteData.collections.map(c => renderCollectionCard(c)).join('');
            initScrollReveal();
        }

        function renderWishlist() {
            let container = document.getElementById('wishlistContainer');
            if (wishlist.length === 0) { container.innerHTML = '<div style="padding:4rem; text-align:center; color:var(--text-muted)">Your wishlist is empty. Add some luxury pieces.</div>'; return; }
            container.innerHTML = wishlist.map(id => { let p = getProduct(id); if (!p) return ''; return `<div class="wishlist-item"><img src="${p.image}" width="100" style="object-fit:cover; border:1px solid rgba(255,255,255,0.05)"><div><strong>${p.name}</strong><div style="color:var(--gold); font-weight:600; margin-top:5px">$${p.price.toLocaleString()}</div></div><div style="margin-left:auto"><button class="btn-dark" onclick="moveToCartFromWishlist(${p.id})">Move to Cart</button> <button style="background:none; border:none; cursor:pointer; color:var(--text-muted); font-size:1.2rem; margin-left:10px" onclick="toggleWishlist(${p.id})"><i class="fas fa-times"></i></button></div></div>`; }).join('');
        }

        function renderCart() {
            let cartContainer = document.getElementById('cartContainer');
            if (cart.length === 0) { cartContainer.innerHTML = '<div style="padding:4rem; text-align:center; color:var(--text-muted)">Your cart is empty.</div>'; return; }
            let itemsHtml = '', total = 0;
            cart.forEach(citem => { let p = getProduct(citem.id); if (p) { total += p.price * citem.quantity; itemsHtml += `<div class="cart-item"><img src="${p.image}" width="100" style="object-fit:cover; border:1px solid rgba(255,255,255,0.05)"><div style="flex:1"><h4 style="font-family:var(--font-heading)">${p.name}</h4><div style="color:var(--gold); font-weight:600">$${p.price.toLocaleString()}</div></div><div style="display:flex; align-items:center; gap:1rem"><button class="btn-dark" style="padding:5px 10px" onclick="updateQuantity(${p.id},-1)">-</button> ${citem.quantity} <button class="btn-dark" style="padding:5px 10px" onclick="updateQuantity(${p.id},1)">+</button></div><div><button style="background:none; border:none; cursor:pointer; color:var(--text-muted); font-size:1.2rem" onclick="removeFromCart(${p.id})"><i class="fas fa-trash"></i></button></div></div>`; } });
            cartContainer.innerHTML = itemsHtml + `<div style="margin-top:3rem; border-top:1px solid rgba(255,255,255,0.05); padding-top:2rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap"><h2 style="margin:0">Total: $${total.toLocaleString()}</h2><button class="btn-primary" onclick="navigateTo('checkout')">Proceed to Checkout</button></div>`;
        }

        function renderAbout() {
            document.getElementById('aboutContent').innerHTML = `<div style="display:flex; gap:4rem; flex-wrap:wrap"><div style="flex:1; min-width:300px"><h3 style="margin-bottom:1rem">Our Story</h3><p style="color:var(--text-muted); line-height:2">Since 1965, Chrono Elite embodies Swiss precision and Italian design, curating the finest mechanical masterpieces for connoisseurs across the globe.</p></div><div style="flex:1; min-width:300px"><h3 style="margin-bottom:1rem">Mission & Vision</h3><p style="color:var(--text-muted); line-height:2">To celebrate timeless artistry and innovation in every tick. We redefine luxury through heritage and future-forward ateliers.</p></div></div>`;
            document.getElementById('teamMembers').innerHTML = [{ name: "Adrian Keller", role: "Master Watchmaker" }, { name: "Sophia Laurent", role: "Creative Director" }, { name: "Ethan Zhou", role: "CEO" }, { name: "Isabella Rossi", role: "Brand Ambassador" }].map(t => `<div class="reveal" style="text-align:center"><img src="https://randomuser.me/api/portraits/${t.name === 'Sophia Laurent' ? 'women' : 'men'}/${Math.floor(Math.random() * 70)}.jpg" style="border-radius:50%; width:120px; height:120px; object-fit:cover; margin-bottom:1rem; border:3px solid var(--gold)"><h3 style="font-size:1.3rem">${t.name}</h3><p style="color:var(--gold); text-transform:uppercase; font-size:0.8rem; letter-spacing:2px">${t.role}</p></div>`).join('');
            let statsHtml = `<div class="reveal"><h2 id="countYears" style="color:var(--gold); font-size:3rem; margin-bottom:0">0</h2><p style="color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; font-size:0.8rem">Years of Excellence</p></div><div class="reveal"><h2 id="countWatches" style="color:var(--gold); font-size:3rem; margin-bottom:0">0</h2><p style="color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; font-size:0.8rem">Masterpieces Sold</p></div><div class="reveal"><h2 id="countBoutiques" style="color:var(--gold); font-size:3rem; margin-bottom:0">0</h2><p style="color:var(--text-muted); text-transform:uppercase; letter-spacing:2px; font-size:0.8rem">Global Boutiques</p></div>`;
            document.getElementById('statsGrid').innerHTML = statsHtml;
            startCounters();
            initScrollReveal();
        }

        function startCounters() {
            let updateCounter = (id, target) => { let el = document.getElementById(id); let current = 0; let step = Math.ceil(target / 60); let interval = setInterval(() => { current += step; if (current >= target) { el.innerText = target.toLocaleString() + (id === 'countWatches' ? '+' : ''); clearInterval(interval); } else el.innerText = current.toLocaleString(); }, 30); };
            updateCounter('countYears', 60); updateCounter('countWatches', 12500); updateCounter('countBoutiques', 18);
        }

        function renderCurrentPage() {
            let active = document.querySelector('.active-page')?.id;
            if (active === 'homePage') renderHome();
            if (active === 'shopPage') renderShop();
            if (active === 'collectionsPage') renderCollections();
            if (active === 'wishlistPage') renderWishlist();
            if (active === 'cartPage') renderCart();
            if (active === 'aboutPage') renderAbout();
        }

        function navigateTo(pageId) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
            document.getElementById(pageId + 'Page').classList.add('active-page');
            document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
            if (pageId === 'home') document.querySelector('[data-page="home"]')?.classList.add('active');
            else document.querySelector(`[data-page="${pageId}"]`)?.classList.add('active');
            renderCurrentPage();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            document.getElementById('navLinks').classList.remove('show');
        }

        // ---------- SCROLL REVEAL OBSERVER ----------
        function initScrollReveal() {
            const reveals = document.querySelectorAll('.reveal');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            }, { threshold: 0.1 });

            reveals.forEach(el => observer.observe(el));
        }

        // ---------- EVENT LISTENERS ----------
        document.querySelectorAll('.nav-links a').forEach(a => { a.addEventListener('click', (e) => { e.preventDefault(); navigateTo(a.dataset.page); }); });
        document.getElementById('cartIcon').addEventListener('click', () => navigateTo('cart'));
        document.getElementById('wishlistIcon').addEventListener('click', () => navigateTo('wishlist'));
        document.getElementById('shopNowBtn')?.addEventListener('click', () => navigateTo('shop'));
        document.getElementById('exploreCollectionsBtn')?.addEventListener('click', () => navigateTo('collections'));
        document.getElementById('searchIcon')?.addEventListener('click', () => { if (document.querySelector('.active-page')?.id !== 'shopPage') navigateTo('shop'); else document.getElementById('searchInput')?.focus(); });

        document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            if (document.getElementById('fullName').value.trim() === '') { alert('Full name required'); return; }
            document.getElementById('checkoutMessage').innerHTML = '<div style="background:var(--dark-surface); border:1px solid var(--gold); color:white; padding:2rem; margin-top:1rem; text-align:center; font-family:var(--font-heading); font-size:1.2rem">✨ Order placed successfully! Thank you for choosing Chrono Elite ✨</div>';
            cart = []; saveCart(); setTimeout(() => navigateTo('home'), 2500);
        });

        document.getElementById('contactForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message sent successfully! Our concierge will be in touch shortly.');
            e.target.reset();
        });

        window.addEventListener('load', () => {
            setTimeout(() => { document.getElementById('loader')?.classList.add('fade-out'); }, 600);
            renderHome(); updateCartCountUI();
        });

        window.onscroll = function () { let btn = document.getElementById('backToTop'); if (document.documentElement.scrollTop > 300) btn.classList.add('show'); else btn.classList.remove('show'); };
        document.getElementById('backToTop').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
        document.getElementById('hamburger').onclick = () => document.getElementById('navLinks').classList.toggle('show');

        document.addEventListener('change', (e) => { if (e.target.id === 'categoryFilter' || e.target.id === 'priceSort') if (document.querySelector('.active-page')?.id === 'shopPage') renderShop(); });
        document.addEventListener('input', (e) => { if (e.target.id === 'searchInput' && document.querySelector('.active-page')?.id === 'shopPage') renderShop(); });

        // Global Exports
        window.toggleWishlist = toggleWishlist; window.addToCart = addToCart; window.removeFromCart = removeFromCart; window.updateQuantity = updateQuantity; window.moveToCartFromWishlist = moveToCartFromWishlist; window.navigateTo = navigateTo; window.renderShop = renderShop;