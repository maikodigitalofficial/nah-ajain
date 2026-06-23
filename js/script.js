document.addEventListener("DOMContentLoaded", () => {
    const whatsappNumber = "254713324276";
    const categories = ["All", "Topwear", "Bottomwear", "Outwear", "Fragrance", "Accessories"];

    const products = [
        {
            title: "Urban Sherpa Jacket",
            category: "Outwear",
            price: "Kes 29,025",
            priceValue: 29025,
            image: "https://i.pinimg.com/736x/95/3c/a1/953ca1ed018dd92a610336e5dcb07264.jpg",
            alt: "lady wearing urban sherpa jacket",
        },
        {
            title: "White Lace Top",
            category: "Topwear",
            price: "Kes 16,125",
            priceValue: 16125,
            image: "https://i.pinimg.com/736x/4b/e3/2b/4be32b0bba15005a741cfce2e7fa6ee9.jpg",
            alt: "lady wearing white lace top",
        },
        {
            title: "Black/Red Hoodie",
            category: "Outwear",
            price: "Kes 16,125",
            priceValue: 16125,
            image: "assets/card-3.png",
            alt: "lady wearing black and red hoodie",
        },
        {
            title: "Black Sheer Sleeve Top",
            category: "Topwear",
            price: "Kes 16,125",
            priceValue: 16125,
            image: "assets/card-4.png",
            alt: "lady wearing black sheer sleeve top",
        },
        {
            title: "Denim Shirt Dress",
            category: "Bottomwear",
            price: "Kes 29,025",
            priceValue: 29025,
            image: "https://i.pinimg.com/1200x/df/d4/3d/dfd43d802426e5fe72ca9b0a5ec7d208.jpg",
            alt: "lady wearing denim shirt dress",
        },
        {
            title: "Beige Top With Brown Coat",
            category: "Outwear",
            price: "Kes 16,125",
            priceValue: 16125,
            image: "https://i.pinimg.com/736x/fd/24/83/fd248316fd90469ab04f24a2f41684da.jpg",
            alt: "lady wearing beige top with brown coat",
        },
        {
            title: "Soft Amber Fragrance",
            category: "Fragrance",
            price: "Kes 9,850",
            priceValue: 9850,
            image: "https://i.pinimg.com/1200x/61/67/9f/61679fe7b1d7bd72ff82df577f474646.jpg",
            alt: "girl in black clothes holding fragrance",
        },
        {
            title: "Minimal Gold Accessories",
            category: "Accessories",
            price: "Kes 6,450",
            priceValue: 6450,
            image: "https://i.pinimg.com/1200x/a3/13/5e/a3135e3ba99a1e40f52703b3cea7a3cc.jpg",
            alt: "gold fashion accessories",
        },
    ];

    const collections = {
        Topwear: [
            products[1],
            products[3],
            {
                title: "Satin Evening Blouse",
                category: "Topwear",
                price: "Kes 18,700",
                image: "https://i.pinimg.com/736x/69/57/1c/69571c275b7774a72b3aab8ccb4ad1a1.jpg",
                alt: "lady wearing elevated topwear",
            },
        ],
        Bottomwear: [
            products[4],
            {
                title: "Tailored Wide Leg Pants",
                category: "Bottomwear",
                price: "Kes 21,300",
                image: "https://i.pinimg.com/736x/77/4b/ac/774bac5cbd16767ebfd684b9e0096099.jpg",
                alt: "lady wearing bottomwear",
            },
            {
                title: "Soft Denim Midi Skirt",
                category: "Bottomwear",
                price: "Kes 14,900",
                image: "https://i.pinimg.com/1200x/df/d4/3d/dfd43d802426e5fe72ca9b0a5ec7d208.jpg",
                alt: "denim styling outfit",
            },
        ],
        Outwear: [
            products[0],
            products[2],
            products[5],
            {
                title: "Longline Neutral Coat",
                category: "Outwear",
                price: "Kes 32,400",
                image: "https://i.pinimg.com/1200x/c6/76/ff/c676ffdccd113fdd8c91bbbc003a2853.jpg",
                alt: "lady wearing outwear",
            },
        ],
        Fragrance: [
            products[6],
            {
                title: "Rosewood Mist",
                category: "Fragrance",
                price: "Kes 11,200",
                image: "https://i.pinimg.com/1200x/61/67/9f/61679fe7b1d7bd72ff82df577f474646.jpg",
                alt: "fashion fragrance bottle",
            },
            {
                title: "Vanilla Noir Set",
                category: "Fragrance",
                price: "Kes 13,500",
                image: "https://i.pinimg.com/736x/65/e8/31/65e8316bb5e766df3687be21ba13c462.jpg",
                alt: "fragrance styling set",
            },
        ],
    };

    const qs = (selector, scope = document) => scope.querySelector(selector);
    const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
    const siteLoader = qs("#site-preloader");
    let pageLoaderTimer;
    let bookingTimer;

    const hidePageLoader = (delay = 0) => {
        window.clearTimeout(pageLoaderTimer);
        pageLoaderTimer = window.setTimeout(() => {
            siteLoader?.classList.add("is-hidden");
            siteLoader?.setAttribute("aria-hidden", "true");
            document.body.classList.remove("site-loading");
        }, delay);
    };

    window.addEventListener("load", () => hidePageLoader(360));
    window.setTimeout(() => hidePageLoader(0), 2600);

    const buildWhatsappUrl = (category) => {
        const text = `Hello Neha Jain, I am interested in ${category}. Please share the available options, prices, and how I can order.`;
        return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    };

    const createBookingConfirmation = () => {
        const panel = document.createElement("div");
        panel.className = "booking-confirmation";
        panel.setAttribute("aria-hidden", "true");
        panel.innerHTML = `
    <div class="booking-confirmation-card" role="status" aria-live="polite">
    <div class="booking-confirmation-icon">
        <i class="fa-brands fa-whatsapp"></i>
    </div>
    <h3>Confirming your booking</h3>
    <p>You are booking now. WhatsApp will open in 3 seconds.</p>
    <span class="booking-progress" aria-hidden="true"></span>
    </div>
`;
        document.body.appendChild(panel);
        return panel;
    };

    const bookingConfirmation = createBookingConfirmation();
    const closeBookingConfirmation = () => {
        bookingConfirmation.classList.remove("open");
        bookingConfirmation.setAttribute("aria-hidden", "true");
        document.body.classList.remove("booking-confirmation-open");
    };

    const openWhatsappAfterConfirmation = (url, label = "your booking") => {
        window.clearTimeout(bookingTimer);
        const text = qs(".booking-confirmation-card p", bookingConfirmation);
        if (text) text.textContent = `You are booking ${label}. WhatsApp will open in 3 seconds.`;
        bookingConfirmation.setAttribute("aria-hidden", "false");
        document.body.classList.add("booking-confirmation-open");
        bookingConfirmation.classList.remove("open");
        void bookingConfirmation.offsetWidth;
        window.requestAnimationFrame(() => bookingConfirmation.classList.add("open"));

        bookingTimer = window.setTimeout(() => {
            closeBookingConfirmation();
            window.location.href = url;
        }, 3000);
    };

    const productGrid = qs(".filter-grid-cont");
    const filterButtons = qsa(".filter-btn[data-filter]");
    let activeFilter = "All";
    let activeSort = "featured";

    const productCard = (product) => `
<div class="card reveal-item" data-category="${product.category}" data-price="${product.priceValue || 0}">
    <div class="image">
    <img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async">
    </div>
    <div class="cont">
    <h4 class="label">${product.title}</h4>
    <p class="price"><span>Kes</span> ${product.price.replace("Kes", "").trim()}</p>
    <a class="quick-shop booking-link" href="${buildWhatsappUrl(product.category)}" data-booking-label="${product.category} order">
        Order ${product.category}
    </a>
    </div>
</div>
`;

    const sortProducts = (items) => {
        const sorted = [...items];
        if (activeSort === "low-high") sorted.sort((a, b) => a.priceValue - b.priceValue);
        if (activeSort === "high-low") sorted.sort((a, b) => b.priceValue - a.priceValue);
        return sorted;
    };

    const setActiveFilterButton = () => {
        filterButtons.forEach((button) => {
            button.classList.toggle("active", button.dataset.filter === activeFilter);
        });
    };

    const renderProducts = () => {
        if (!productGrid) return;
        const visibleProducts = activeFilter === "All"
            ? products
            : products.filter((product) => product.category === activeFilter);

        productGrid.innerHTML = sortProducts(visibleProducts).map(productCard).join("") || `
    <div class="empty-state">
    <h4>No items found</h4>
    <p>Try another category or clear the filters.</p>
    </div>
`;

        setActiveFilterButton();
        revealNewItems();
    };

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter;
            renderProducts();
        });
    });

    const createFilterPanel = () => {
        const panel = document.createElement("div");
        panel.className = "filter-panel";
        panel.setAttribute("aria-hidden", "true");
        panel.innerHTML = `
    <div class="filter-panel-card" role="dialog" aria-modal="true" aria-label="Product filters">
    <button class="modal-close" type="button" aria-label="Close filters">
        <i class="fa-solid fa-xmark"></i>
    </button>
    <h3>Filters</h3>
    <p>Choose a category and sorting style.</p>
    <div class="filter-panel-group">
        ${categories.map((category) => `
        <button type="button" class="panel-filter-btn" data-panel-filter="${category}">${category}</button>
        `).join("")}
    </div>
    <label class="filter-select-label" for="sort-products">Sort by</label>
    <select id="sort-products">
        <option value="featured">Featured</option>
        <option value="low-high">Price: low to high</option>
        <option value="high-low">Price: high to low</option>
    </select>
    <button class="apply-filters" type="button">Apply Filters</button>
    </div>
`;
        document.body.appendChild(panel);
        return panel;
    };

    const filterPanel = createFilterPanel();
    const openFilterPanel = () => {
        qsa("[data-panel-filter]", filterPanel).forEach((item) => {
            item.classList.toggle("active", item.dataset.panelFilter === activeFilter);
        });
        const sortSelect = qs("#sort-products", filterPanel);
        if (sortSelect) sortSelect.value = activeSort;
        filterPanel.classList.add("open");
        filterPanel.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    };
    const closeFilterPanel = () => {
        filterPanel.classList.remove("open");
        filterPanel.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
    };

    qs("[data-filter-panel]")?.addEventListener("click", openFilterPanel);
    qs(".modal-close", filterPanel)?.addEventListener("click", closeFilterPanel);
    filterPanel.addEventListener("click", (event) => {
        if (event.target === filterPanel) closeFilterPanel();
    });
    qsa("[data-panel-filter]", filterPanel).forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.panelFilter;
            qsa("[data-panel-filter]", filterPanel).forEach((item) => item.classList.remove("active"));
            button.classList.add("active");
        });
    });
    qs("#sort-products", filterPanel)?.addEventListener("change", (event) => {
        activeSort = event.target.value;
    });
    qs(".apply-filters", filterPanel)?.addEventListener("click", () => {
        renderProducts();
        closeFilterPanel();
    });

    const createCollectionModal = () => {
        const modal = document.createElement("div");
        modal.className = "collection-modal";
        modal.setAttribute("aria-hidden", "true");
        modal.innerHTML = `
    <div class="collection-shell" role="dialog" aria-modal="true" aria-label="Collection products">
    <div class="collection-head">
        <div>
        <p class="eyebrow">Collection</p>
        <h2 class="collection-title"></h2>
        </div>
        <button class="modal-close" type="button" aria-label="Close collection">
        <i class="fa-solid fa-xmark"></i>
        </button>
    </div>
    <div class="collection-grid"></div>
    </div>
`;
        document.body.appendChild(modal);
        return modal;
    };

    const collectionModal = createCollectionModal();
    const openCollection = (category) => {
        const items = collections[category] || products.filter((product) => product.category === category);
        qs(".collection-title", collectionModal).textContent = `${category} For The Modern Woman`;
        qs(".collection-grid", collectionModal).innerHTML = items.map((item) => `
    <article class="collection-card">
    <img src="${item.image}" alt="${item.alt}" loading="lazy" decoding="async">
    <div>
        <h3>${item.title}</h3>
        <p>${item.price}</p>
        <a href="${buildWhatsappUrl(category)}" class="booking-link" data-booking-label="${category} order">Ask on WhatsApp</a>
    </div>
    </article>
`).join("");
        collectionModal.classList.add("open");
        collectionModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
    };
    const closeCollection = () => {
        collectionModal.classList.remove("open");
        collectionModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
    };

    const searchItems = [
        ...products.map((product) => ({
            title: product.title,
            category: product.category,
            type: "Product",
            image: product.image,
            text: `${product.title} ${product.category} ${product.price}`,
            action: "product",
        })),
        ...categories.filter((category) => category !== "All").map((category) => ({
            title: category,
            category,
            type: "Collection",
            image: (collections[category] || products).find((item) => item.category === category)?.image || "assets/logo.png",
            text: `${category} collection shop fashion`,
            action: "collection",
        })),
        {
            title: "Book A Styling Session",
            category: "Booking",
            type: "Service",
            image: "assets/logo.png",
            text: "booking styling session work with us appointment",
            action: "whatsapp",
        },
        {
            title: "Customer Review",
            category: "Review",
            type: "Section",
            image: "assets/what-people-say.png",
            text: "review opinion olivia bennett customer order",
            action: "section",
            target: ".opinion",
        },
    ];

    const recentSearchKey = "neha-jain-recent-searches";

    const getRecentSearches = () => {
        try {
            return JSON.parse(localStorage.getItem(recentSearchKey)) || [];
        } catch (error) {
            return [];
        }
    };

    const saveRecentSearch = (term) => {
        const value = term.trim();
        if (!value) return;
        const next = [value, ...getRecentSearches().filter((item) => item.toLowerCase() !== value.toLowerCase())].slice(0, 5);
        try {
            localStorage.setItem(recentSearchKey, JSON.stringify(next));
        } catch (error) { }
    };

    const createSearchPanel = () => {
        const panel = document.createElement("div");
        panel.className = "search-panel";
        panel.setAttribute("aria-hidden", "true");
        panel.innerHTML = `
    <div class="search-card" role="dialog" aria-modal="true" aria-label="Search">
    <div class="search-field">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="search" placeholder="search for anything" autocomplete="off">
        <button class="search-close" type="button" aria-label="Close search">
        <i class="fa-solid fa-xmark"></i>
        </button>
    </div>
    <div class="search-body">
        <div class="search-block">
        <div class="search-block-head">
            <h3>Recent searches</h3>
            <button type="button" class="clear-searches">Clear</button>
        </div>
        <div class="recent-searches"></div>
        </div>
        <div class="search-block">
        <h3 class="search-results-title">Popular searches</h3>
        <div class="search-results"></div>
        </div>
    </div>
    </div>
`;
        document.body.appendChild(panel);
        return panel;
    };

    const searchPanel = createSearchPanel();
    const searchPanelInput = qs(".search-field input", searchPanel);
    const headerSearchInput = qs("#site-search-input");
    const mobileSearchButton = qs(".mobile-search-toggle");

    const closeSearch = () => {
        searchPanel.classList.remove("open");
        searchPanel.setAttribute("aria-hidden", "true");
        document.body.classList.remove("search-open");
        mobileSearchButton?.setAttribute("aria-expanded", "false");
    };

    const renderRecentSearches = () => {
        const recentWrap = qs(".recent-searches", searchPanel);
        const clearButton = qs(".clear-searches", searchPanel);
        const recent = getRecentSearches();
        clearButton.hidden = recent.length === 0;

        if (!recent.length) {
            recentWrap.innerHTML = `<p class="search-empty">No recent searches</p>`;
            return;
        }

        recentWrap.innerHTML = recent.map((term) => `
    <button type="button" class="recent-chip" data-recent-search="${term}">${term}</button>
`).join("");
    };

    const renderSearchResults = (query = "") => {
        const resultsWrap = qs(".search-results", searchPanel);
        const resultsTitle = qs(".search-results-title", searchPanel);
        const normalizedQuery = query.trim().toLowerCase();
        const matches = normalizedQuery
            ? searchItems.filter((item) => item.text.toLowerCase().includes(normalizedQuery) || item.title.toLowerCase().includes(normalizedQuery))
            : searchItems.slice(0, 6);

        resultsTitle.textContent = normalizedQuery ? "Search results" : "Popular searches";

        if (!matches.length) {
            resultsWrap.innerHTML = `<p class="search-empty">Search not found</p>`;
            return;
        }

        resultsWrap.innerHTML = matches.map((item) => `
    <button type="button" class="search-result" data-search-title="${item.title}" data-search-action="${item.action}" data-search-category="${item.category}" data-search-target="${item.target || ""}">
        <img src="${item.image}" alt="">
        <span>
        <strong>${item.title}</strong>
        <small>${item.type} / ${item.category}</small>
        </span>
        <i class="fa-solid fa-arrow-right"></i>
    </button>
`).join("");
    };

    const openSearch = (query = "") => {
        searchPanel.classList.add("open");
        searchPanel.setAttribute("aria-hidden", "false");
        document.body.classList.add("search-open");
        mobileSearchButton?.setAttribute("aria-expanded", "true");

        if (searchPanelInput) searchPanelInput.value = query;
        if (headerSearchInput) headerSearchInput.value = query;
        renderRecentSearches();
        renderSearchResults(query);
        window.setTimeout(() => searchPanelInput?.focus(), 40);
    };

    const performSearchAction = (button) => {
        const title = button.dataset.searchTitle || "";
        const category = button.dataset.searchCategory || "All";
        const action = button.dataset.searchAction;
        saveRecentSearch(title);
        renderRecentSearches();

        if (action === "collection") {
            closeSearch();
            openCollection(category);
            return;
        }

        if (action === "whatsapp") {
            closeSearch();
            openWhatsappAfterConfirmation(buildWhatsappUrl("booking a styling session"), "a styling session");
            return;
        }

        if (action === "section") {
            closeSearch();
            qs(button.dataset.searchTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
        }

        activeFilter = category;
        renderProducts();
        closeSearch();
        qs("#categories")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    headerSearchInput?.addEventListener("focus", () => openSearch(headerSearchInput.value));
    headerSearchInput?.addEventListener("input", () => {
        openSearch(headerSearchInput.value);
    });
    mobileSearchButton?.addEventListener("click", () => openSearch(""));
    qs(".search-close", searchPanel)?.addEventListener("click", closeSearch);
    searchPanel.addEventListener("click", (event) => {
        if (event.target === searchPanel) closeSearch();
    });
    searchPanelInput?.addEventListener("input", () => {
        if (headerSearchInput) headerSearchInput.value = searchPanelInput.value;
        renderSearchResults(searchPanelInput.value);
    });
    searchPanelInput?.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        saveRecentSearch(searchPanelInput.value);
        renderRecentSearches();
        renderSearchResults(searchPanelInput.value);
    });
    searchPanel.addEventListener("click", (event) => {
        const recentButton = event.target.closest("[data-recent-search]");
        if (recentButton) {
            const term = recentButton.dataset.recentSearch || "";
            if (searchPanelInput) searchPanelInput.value = term;
            if (headerSearchInput) headerSearchInput.value = term;
            renderSearchResults(term);
            return;
        }

        const resultButton = event.target.closest(".search-result");
        if (resultButton) performSearchAction(resultButton);
    });
    qs(".clear-searches", searchPanel)?.addEventListener("click", () => {
        try {
            localStorage.removeItem(recentSearchKey);
        } catch (error) { }
        renderRecentSearches();
    });

    qsa(".view-all-btn").forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            const category = button.dataset.feature || "Topwear";
            openCollection(category);
        });
    });
    qs(".modal-close", collectionModal)?.addEventListener("click", closeCollection);
    collectionModal.addEventListener("click", (event) => {
        if (event.target === collectionModal) closeCollection();
    });

    qsa(".shop-whatsapp").forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            const category = button.dataset.category || button.textContent.trim();
            openWhatsappAfterConfirmation(buildWhatsappUrl(category), `${category} order`);
        });
    });

    qsa(".footer .nav-links .link a").forEach((link) => {
        const category = categories.find((item) => link.textContent.toLowerCase().includes(item.toLowerCase()));
        if (!category || category === "All") return;
        link.addEventListener("click", (event) => {
            event.preventDefault();
            openWhatsappAfterConfirmation(buildWhatsappUrl(category), `${category} order`);
        });
    });

    document.addEventListener("click", (event) => {
        const whatsappLink = event.target.closest('.booking-link, a[href*="wa.me"]');
        if (!whatsappLink || event.defaultPrevented) return;
        if (!whatsappLink.href) return;
        event.preventDefault();
        const label = whatsappLink.dataset.bookingLabel || whatsappLink.dataset.category || whatsappLink.textContent.trim() || "your booking";
        openWhatsappAfterConfirmation(whatsappLink.href, label);
    });

    const menuButton = qs(".menu-toggle");
    const nav = qs(".navlinks");
    const menuIcon = qs("i", menuButton);
    const setMenuIcon = (isOpen) => {
        if (!menuIcon) return;
        menuIcon.classList.toggle("fa-bars", !isOpen);
        menuIcon.classList.toggle("fa-xmark", isOpen);
    };
    const closeMenu = () => {
        nav?.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
        setMenuIcon(false);
        document.body.classList.remove("menu-open");
    };
    menuButton?.addEventListener("click", () => {
        const isOpen = nav?.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
        setMenuIcon(Boolean(isOpen));
        document.body.classList.toggle("menu-open", Boolean(isOpen));
    });
    qsa(".navlinks a").forEach((link) => link.addEventListener("click", closeMenu));

    qsa("img:not([loading])").forEach((image) => {
        image.loading = "lazy";
        image.decoding = "async";
    });

    let revealObserver;
    const revealNewItems = () => {
        if (!revealObserver) return;
        qsa(".reveal-item:not(.reveal-ready)").forEach((item) => {
            item.classList.add("reveal-ready");
            revealObserver.observe(item);
        });
    };

    if ("IntersectionObserver" in window) {
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

        qsa(".hero-left, .hero-right, .inspiration-left, .inspiration-right .image, .featured .text, .featured .card, .filtered-services .top, .filtered-services .card, .opinion .text, .opinion .image, .footer .content > *")
            .forEach((item) => item.classList.add("reveal-item"));
        revealNewItems();
    }

    document.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            openSearch(headerSearchInput?.value || "");
            return;
        }

        if (event.key !== "Escape") return;
        closeMenu();
        closeFilterPanel();
        closeCollection();
        closeSearch();
    });

    renderProducts();
});
