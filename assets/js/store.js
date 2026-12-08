const Store = {
    // ---------- Корзина ----------
    getCart() {
        try { return JSON.parse(localStorage.getItem('tomioka_cart') || '[]'); }
        catch { return []; }
    },
    saveCart(cart) {
        localStorage.setItem('tomioka_cart', JSON.stringify(cart));
        this.updateCartBadge();
    },
    addToCart(productId, size) {
        const cart = this.getCart();
        const product = getProductById(productId);
        if (!product || product.count <= 0) return false;

        const existing = cart.find(i => i.id === productId && i.size === size);
        if (existing) {
            if (existing.count + 1 > product.count) return false;
            existing.count++;
        } else {
            cart.push({ id: productId, size, count: 1 });
        }
        this.saveCart(cart);
        return true;
    },
    removeOne(productId, size) {
        const cart = this.getCart();
        const idx = cart.findIndex(i => i.id === productId && i.size === size);
        if (idx === -1) return;
        if (cart[idx].count <= 1) cart.splice(idx, 1);
        else cart[idx].count--;
        this.saveCart(cart);
    },
    removeItem(productId, size) {
        const cart = this.getCart().filter(i => !(i.id === productId && i.size === size));
        this.saveCart(cart);
    },
    clearCart() {
        this.saveCart([]);
    },
    getCartCount() {
        return this.getCart().reduce((s, i) => s + i.count, 0);
    },
    getCartTotal() {
        return this.getCart().reduce((s, i) => {
            const p = getProductById(i.id);
            return s + (p ? p.price * i.count : 0);
        }, 0);
    },
    getItemQuantity(productId, size) {
        const item = this.getCart().find(i => i.id === productId && i.size === size);
        return item ? item.count : 0;
    },

    // ---------- Избранное ----------
    getFavorites() {
        try { return JSON.parse(localStorage.getItem('tomioka_fav') || '[]'); }
        catch { return []; }
    },
    saveFavorites(favs) {
        localStorage.setItem('tomioka_fav', JSON.stringify(favs));
    },
    isFavorite(productId) {
        return this.getFavorites().includes(productId);
    },
    toggleFavorite(productId) {
        const favs = this.getFavorites();
        const idx = favs.indexOf(productId);
        if (idx === -1) favs.push(productId);
        else favs.splice(idx, 1);
        this.saveFavorites(favs);
        return this.isFavorite(productId);
    },

    // ---------- Обновление бейджа ----------
    updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        if (!badge) return;
        const count = this.getCartCount();
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    },
};