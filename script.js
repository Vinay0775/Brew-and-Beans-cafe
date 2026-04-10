const menuItems = {
            coffee: [
                {
                    name: { en: "Velvet Latte", hi: "Velvet Latte" },
                    desc: { en: "A creamy house latte finished with bronze caramel silk and micro-foam art.", hi: "House latte jise bronze caramel silk aur micro-foam art ke saath finish kiya gaya hai." },
                    price: "&#8377;249",
                    label: { en: "House Favorite", hi: "House Favorite" },
                    img: "coffee.jpg",
                    tags: { en: ["Smooth", "Best Seller", "Evening"], hi: ["Smooth", "Best Seller", "Evening"] }
                },
                {
                    name: { en: "Single Origin Pour Over", hi: "Single Origin Pour Over" },
                    desc: { en: "Bright floral notes with a clean finish for guests who want a more refined brew.", hi: "Floral notes aur clean finish ke saath ek refined brew jo coffee lovers ko pasand aayega." },
                    price: "&#8377;289",
                    label: { en: "Roaster's Pick", hi: "Roaster's Pick" },
                    img: "coffee.jpg",
                    tags: { en: ["Single Origin", "Artisanal", "Slow Brew"], hi: ["Single Origin", "Artisanal", "Slow Brew"] }
                },
                {
                    name: { en: "Mocha Noir", hi: "Mocha Noir" },
                    desc: { en: "Dark cocoa, double espresso, and velvety milk layered for richer evenings.", hi: "Dark cocoa, double espresso aur velvety milk ka layered blend jo evenings ko richer banata hai." },
                    price: "&#8377;269",
                    label: { en: "After Dark", hi: "After Dark" },
                    img: "coffee.jpg",
                    tags: { en: ["Rich", "Chocolate", "Date Night"], hi: ["Rich", "Chocolate", "Date Night"] }
                },
                {
                    name: { en: "Cold Brew Reserve", hi: "Cold Brew Reserve" },
                    desc: { en: "18-hour steeped brew with low acidity and an ultra-smooth body.", hi: "18-hour steeped brew jo low acidity aur ultra-smooth body ke saath aata hai." },
                    price: "&#8377;239",
                    label: { en: "Workday Fuel", hi: "Workday Fuel" },
                    img: "coffee.jpg",
                    tags: { en: ["Refreshing", "Low Acid", "Workday"], hi: ["Refreshing", "Low Acid", "Workday"] }
                },
                {
                    name: { en: "Pistachio Cappuccino", hi: "Pistachio Cappuccino" },
                    desc: { en: "Classic cappuccino elevated with roasted pistachio cream and a soft nutty finish.", hi: "Classic cappuccino jise roasted pistachio cream aur soft nutty finish ke saath elevate kiya gaya hai." },
                    price: "&#8377;259",
                    label: { en: "New Drop", hi: "New Drop" },
                    img: "coffee.jpg",
                    tags: { en: ["Nutty", "Foamy", "Signature"], hi: ["Nutty", "Foamy", "Signature"] }
                },
                {
                    name: { en: "Affogato Luxe", hi: "Affogato Luxe" },
                    desc: { en: "Vanilla bean gelato drowned in a shot of espresso with shaved dark chocolate.", hi: "Vanilla bean gelato par espresso shot aur shaved dark chocolate ke saath ek luxe finish." },
                    price: "&#8377;299",
                    label: { en: "Dessert Coffee", hi: "Dessert Coffee" },
                    img: "coffee.jpg",
                    tags: { en: ["Gelato", "Dessert", "Indulgent"], hi: ["Gelato", "Dessert", "Indulgent"] }
                }
            ],
            food: [
                {
                    name: { en: "Truffle Mushroom Toast", hi: "Truffle Mushroom Toast" },
                    desc: { en: "Sourdough, whipped ricotta, sauteed mushrooms, and truffle oil.", hi: "Sourdough, whipped ricotta, sauteed mushrooms aur truffle oil ke saath." },
                    price: "&#8377;349",
                    label: { en: "Brunch Star", hi: "Brunch Star" },
                    img: "gallery1.jpg",
                    tags: { en: ["Brunch", "Savory", "Chef Pairing"], hi: ["Brunch", "Savory", "Chef Pairing"] }
                },
                {
                    name: { en: "Smoked Chicken Panini", hi: "Smoked Chicken Panini" },
                    desc: { en: "Pressed artisan bread with smoked chicken, sharp cheddar, and basil aioli.", hi: "Pressed artisan bread jisme smoked chicken, sharp cheddar aur basil aioli hai." },
                    price: "&#8377;389",
                    label: { en: "Most Ordered", hi: "Most Ordered" },
                    img: "pastries.jpg",
                    tags: { en: ["Hearty", "Work Lunch", "Savory"], hi: ["Hearty", "Work Lunch", "Savory"] }
                },
                {
                    name: { en: "Burrata Garden Bowl", hi: "Burrata Garden Bowl" },
                    desc: { en: "Roasted vegetables, pesto grains, greens, and creamy burrata for a clean rich plate.", hi: "Roasted vegetables, pesto grains, greens aur creamy burrata ke saath clean rich plate." },
                    price: "&#8377;419",
                    label: { en: "Fresh", hi: "Fresh" },
                    img: "gallery1.jpg",
                    tags: { en: ["Healthy", "Premium", "Lunch"], hi: ["Healthy", "Premium", "Lunch"] }
                },
                {
                    name: { en: "Herbed Alfredo Pasta", hi: "Herbed Alfredo Pasta" },
                    desc: { en: "Silky parmesan cream sauce tossed with herbs and roasted mushrooms.", hi: "Silky parmesan cream sauce, herbs aur roasted mushrooms ke saath tossed pasta." },
                    price: "&#8377;429",
                    label: { en: "Comfort Plate", hi: "Comfort Plate" },
                    img: "pastries.jpg",
                    tags: { en: ["Creamy", "Dinner", "Comfort"], hi: ["Creamy", "Dinner", "Comfort"] }
                },
                {
                    name: { en: "Berry French Toast", hi: "Berry French Toast" },
                    desc: { en: "Brioche, mascarpone cream, berry compote, and warm maple drizzle.", hi: "Brioche, mascarpone cream, berry compote aur warm maple drizzle ke saath." },
                    price: "&#8377;319",
                    label: { en: "Sweet Brunch", hi: "Sweet Brunch" },
                    img: "gallery1.jpg",
                    tags: { en: ["Sweet", "Brunch", "Photogenic"], hi: ["Sweet", "Brunch", "Photogenic"] }
                },
                {
                    name: { en: "Roasted Tomato Croissant Sandwich", hi: "Roasted Tomato Croissant Sandwich" },
                    desc: { en: "Buttery croissant layered with mozzarella, basil, and roasted tomato relish.", hi: "Buttery croissant jisme mozzarella, basil aur roasted tomato relish layered hai." },
                    price: "&#8377;289",
                    label: { en: "Light Bite", hi: "Light Bite" },
                    img: "pastries.jpg",
                    tags: { en: ["Light", "Cafe Bite", "Vegetarian"], hi: ["Light", "Cafe Bite", "Vegetarian"] }
                }
            ],
            desserts: [
                {
                    name: { en: "Molten Lava Theatre", hi: "Molten Lava Theatre" },
                    desc: { en: "Warm chocolate center, vanilla gelato, cocoa dust, and glossy sauce work together beautifully.", hi: "Warm chocolate center, vanilla gelato, cocoa dust aur glossy sauce ek beautiful dessert experience banate hain." },
                    price: "&#8377;329",
                    label: { en: "Showstopper", hi: "Showstopper" },
                    img: "pastries.jpg",
                    tags: { en: ["Chocolate", "Hot", "Date Night"], hi: ["Chocolate", "Hot", "Date Night"] }
                },
                {
                    name: { en: "Signature Tiramisu", hi: "Signature Tiramisu" },
                    desc: { en: "Layered mascarpone, espresso-soaked sponge, and dark cocoa for a balanced classic.", hi: "Layered mascarpone, espresso-soaked sponge aur dark cocoa ke saath ek balanced classic." },
                    price: "&#8377;299",
                    label: { en: "Classic", hi: "Classic" },
                    img: "pastries.jpg",
                    tags: { en: ["Coffee", "Italian", "Creamy"], hi: ["Coffee", "Italian", "Creamy"] }
                },
                {
                    name: { en: "Vanilla Bean Cheesecake", hi: "Vanilla Bean Cheesecake" },
                    desc: { en: "Dense, silky, and finished with a bright berry glaze.", hi: "Dense, silky aur bright berry glaze ke saath finished." },
                    price: "&#8377;289",
                    label: { en: "Guest Favorite", hi: "Guest Favorite" },
                    img: "pastries.jpg",
                    tags: { en: ["Creamy", "Berry", "Elegant"], hi: ["Creamy", "Berry", "Elegant"] }
                },
                {
                    name: { en: "Creme Brulee", hi: "Creme Brulee" },
                    desc: { en: "Silky custard under a delicately cracked caramel top.", hi: "Silky custard jiske upar delicately cracked caramel top hai." },
                    price: "&#8377;279",
                    label: { en: "Fine Finish", hi: "Fine Finish" },
                    img: "pastries.jpg",
                    tags: { en: ["French", "Silky", "Premium"], hi: ["French", "Silky", "Premium"] }
                }
            ],
            beverages: [
                {
                    name: { en: "Matcha Cloud Latte", hi: "Matcha Cloud Latte" },
                    desc: { en: "Ceremonial matcha, chilled milk, and a soft sweet cream crown.", hi: "Ceremonial matcha, chilled milk aur soft sweet cream crown ke saath." },
                    price: "&#8377;269",
                    label: { en: "Trending", hi: "Trending" },
                    img: "coffee.jpg",
                    tags: { en: ["Matcha", "Cold", "Premium"], hi: ["Matcha", "Cold", "Premium"] }
                },
                {
                    name: { en: "Citrus Tonic Brew", hi: "Citrus Tonic Brew" },
                    desc: { en: "Cold brew finished with tonic, orange oils, and a sparkling bite.", hi: "Cold brew ko tonic, orange oils aur sparkling bite ke saath finish kiya gaya hai." },
                    price: "&#8377;229",
                    label: { en: "Refreshing", hi: "Refreshing" },
                    img: "coffee.jpg",
                    tags: { en: ["Sparkling", "Cold Brew", "Afternoon"], hi: ["Sparkling", "Cold Brew", "Afternoon"] }
                },
                {
                    name: { en: "Berry Yogurt Smoothie", hi: "Berry Yogurt Smoothie" },
                    desc: { en: "Mixed berries, Greek yogurt, and honey for a creamy fruit-forward refresher.", hi: "Mixed berries, Greek yogurt aur honey ke saath creamy fruit-forward refresher." },
                    price: "&#8377;239",
                    label: { en: "Fruit Blend", hi: "Fruit Blend" },
                    img: "gallery2.jpg",
                    tags: { en: ["Fruit", "Cool", "Creamy"], hi: ["Fruit", "Cool", "Creamy"] }
                },
                {
                    name: { en: "Rose Lemon Cooler", hi: "Rose Lemon Cooler" },
                    desc: { en: "Delicate rose notes balanced with tart citrus and mint.", hi: "Delicate rose notes ko tart citrus aur mint ke saath balance kiya gaya hai." },
                    price: "&#8377;189",
                    label: { en: "Summer Pick", hi: "Summer Pick" },
                    img: "gallery2.jpg",
                    tags: { en: ["Citrus", "Floral", "Fresh"], hi: ["Citrus", "Floral", "Fresh"] }
                }
            ]
        };

        const testimonials = [
            {
                name: { en: "Priya Sharma", hi: "Priya Sharma" },
                role: { en: "Creative Consultant", hi: "Creative Consultant" },
                quote: { en: "The website finally matches the cafe. It feels elegant, elevated, and intentional, just like the experience in person.", hi: "Ab website bilkul cafe jaisi lagti hai. Elegant, elevated aur intentional, bilkul real experience ki tarah." },
                initials: "PS",
                rating: 5
            },
            {
                name: { en: "Rahul Mehra", hi: "Rahul Mehra" },
                role: { en: "Food Creator", hi: "Food Creator" },
                quote: { en: "I love how the menu is easier to browse now. The richer cards and search make the brand feel more premium instantly.", hi: "Mujhe pasand aaya ki menu ab browse karna bahut easy hai. Richer cards aur search se brand instantly zyada premium feel hota hai." },
                initials: "RM",
                rating: 5
            },
            {
                name: { en: "Ananya Gupta", hi: "Ananya Gupta" },
                role: { en: "Freelance Designer", hi: "Freelance Designer" },
                quote: { en: "The live reservation summary and open status are such smart touches. The whole experience feels more alive and trustworthy.", hi: "Live reservation summary aur open status bahut smart touches hain. Puri experience zyada alive aur trustworthy lagti hai." },
                initials: "AG",
                rating: 5
            }
        ];

        let currentLang = "en";
        let currentMenuTab = "coffee";
        let currentSearchTerm = "";
        let currentTestimonial = 0;
        let testimonialTimer = null;
let currentTheme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function applyTheme() {
    document.body.classList.toggle("dark-mode", currentTheme === "dark");
    const themeLabel = document.querySelector(".theme-label");
    const themeIcon = document.querySelector(".theme-icon");

    if (themeLabel) {
        themeLabel.textContent = currentTheme === "dark" ? "Light" : "Dark";
    }
    if (themeIcon) {
        themeIcon.textContent = currentTheme === "dark" ? "☀️" : "🌙";
    }

    localStorage.setItem("theme", currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme();
}

function toggleLang() {
    currentLang = currentLang === "en" ? "hi" : "en";

    document.querySelectorAll("[data-en]").forEach((element) => {
        const text = element.getAttribute(`data-${currentLang}`);
        if (!text) return;

        if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
            element.placeholder = text;
        } else {
            element.textContent = text;
        }
    });

    document.querySelectorAll("[data-placeholder-en]").forEach((element) => {
        element.placeholder = element.getAttribute(`data-placeholder-${currentLang}`);
    });

    document.querySelector(".lang-label").textContent = currentLang === "en" ? "Hindi" : "English";

    renderMenu();
    renderTestimonials();
    updateReservationSummary();
    updateOpenStatus();
}

        function scrollToSection(id) {
            const target = document.getElementById(id);
            if (!target) return;
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        function toggleMobile() {
            const menu = document.getElementById("mobileMenu");
            const overlay = document.getElementById("mobileOverlay");
            const hamburger = document.getElementById("hamburger");
            const isOpen = menu.classList.toggle("open");
            overlay.classList.toggle("open", isOpen);
            hamburger.classList.toggle("active", isOpen);
            document.body.style.overflow = isOpen ? "hidden" : "";
        }

        function handleMenuSearch(event) {
            currentSearchTerm = event.target.value.trim().toLowerCase();
            renderMenu();
        }

        function switchMenuTab(tab, button) {
            currentMenuTab = tab;
            document.querySelectorAll(".menu-tab").forEach((item) => item.classList.remove("active"));
            button.classList.add("active");
            renderMenu();
        }

        function renderMenu() {
            const grid = document.getElementById("menuGrid");
            const empty = document.getElementById("menuEmpty");
            const hint = document.getElementById("menuHint");
            const items = menuItems[currentMenuTab] || [];

            const filtered = items.filter((item) => {
                if (!currentSearchTerm) return true;
                const searchableText = [item.name.en, item.name.hi, item.desc.en, item.desc.hi, ...item.tags.en, ...item.tags.hi].join(" ").toLowerCase();
                return searchableText.includes(currentSearchTerm);
            });

            grid.innerHTML = filtered.map((item) => `
                <article class="menu-card">
                    <div class="menu-image">
                        <img src="images/${item.img}" alt="${item.name[currentLang]}">
                        <div class="menu-badges">
                            <span class="menu-label">${item.label[currentLang]}</span>
                            <span class="menu-price">${item.price}</span>
                        </div>
                    </div>
                    <div class="menu-body">
                        <h3>${item.name[currentLang]}</h3>
                        <p>${item.desc[currentLang]}</p>
                        <div class="menu-tags">
                            ${item.tags[currentLang].map((tag) => `<span class="menu-tag">${tag}</span>`).join("")}
                        </div>
                    </div>
                </article>
            `).join("");

            const menuLabels = {
                coffee: { en: "Coffee rituals with layered flavors and signature presentation", hi: "Layered flavors aur signature presentation ke saath coffee rituals" },
                food: { en: "Brunch plates that balance comfort, design, and premium ingredients", hi: "Comfort, design aur premium ingredients ke saath brunch plates" },
                desserts: { en: "Desserts designed like a closing act, not an afterthought", hi: "Desserts jo ending act jaisa feel karein, afterthought nahi" },
                beverages: { en: "Refreshers built for contrast, energy, and all-day appeal", hi: "Refreshers jo contrast, energy aur all-day appeal ke liye banaye gaye hain" }
            };

            hint.textContent = menuLabels[currentMenuTab][currentLang];
            empty.classList.toggle("show", filtered.length === 0);
        }

        function renderTestimonials() {
            const track = document.getElementById("testimonialTrack");
            const dots = document.getElementById("testimonialDots");

            track.innerHTML = testimonials.map((item) => `
                <article class="testimonial-card">
                    <div class="testimonial-stars">${Array.from({ length: item.rating }).map(() => "&#9733;").join("")}</div>
                    <p class="testimonial-quote">${item.quote[currentLang]}</p>
                    <div class="testimonial-author">
                        <div class="testimonial-avatar">${item.initials}</div>
                        <div>
                            <div class="testimonial-name">${item.name[currentLang]}</div>
                            <div class="testimonial-role">${item.role[currentLang]}</div>
                        </div>
                    </div>
                </article>
            `).join("");

            dots.innerHTML = testimonials.map((_, index) => `
                <button class="dot ${index === currentTestimonial ? "active" : ""}" type="button" aria-label="Go to slide ${index + 1}" onclick="goToTestimonial(${index})"></button>
            `).join("");

            updateTestimonial();
            startTestimonialTimer();
        }

        function updateTestimonial() {
            const track = document.getElementById("testimonialTrack");
            track.style.transform = `translateX(-${currentTestimonial * 100}%)`;
            document.querySelectorAll(".dot").forEach((dot, index) => {
                dot.classList.toggle("active", index === currentTestimonial);
            });
        }

        function goToTestimonial(index) {
            currentTestimonial = index;
            updateTestimonial();
            startTestimonialTimer();
        }

        function changeTestimonial(direction) {
            currentTestimonial = (currentTestimonial + direction + testimonials.length) % testimonials.length;
            updateTestimonial();
            startTestimonialTimer();
        }

        function startTestimonialTimer() {
            clearInterval(testimonialTimer);
            testimonialTimer = setInterval(() => {
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
                updateTestimonial();
            }, 5000);
        }

        function openLightbox(src) {
            const lightbox = document.getElementById("lightbox");
            const image = document.getElementById("lightboxImage");
            image.src = src;
            lightbox.classList.add("open");
            document.body.style.overflow = "hidden";
        }

        function closeLightbox() {
            document.getElementById("lightbox").classList.remove("open");
            document.body.style.overflow = "";
        }

        function formatReservationDate(value) {
            if (!value) return currentLang === "en" ? "Select date and time" : "Date aur time select karein";
            const date = new Date(`${value}T00:00:00`);
            return date.toLocaleDateString(currentLang === "en" ? "en-IN" : "hi-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });
        }

        function formatReservationTime(value) {
            if (!value) return "";
            const [hours, minutes] = value.split(":");
            const tempDate = new Date();
            tempDate.setHours(Number(hours), Number(minutes), 0, 0);
            return tempDate.toLocaleTimeString(currentLang === "en" ? "en-IN" : "hi-IN", {
                hour: "numeric",
                minute: "2-digit"
            });
        }

        function updateReservationSummary() {
            const name = document.getElementById("guestName").value.trim() || "Aarav Sharma";
            const date = document.getElementById("guestDate").value;
            const time = document.getElementById("guestTime").value;
            const guests = document.getElementById("guestCount").value || "2";
            const request = document.getElementById("guestRequest").value.trim().toLowerCase();

            let experienceType = currentLang === "en" ? "Signature Table" : "Signature Table";
            if (request.includes("birthday")) experienceType = currentLang === "en" ? "Celebration Setup" : "Celebration Setup";
            if (request.includes("window")) experienceType = currentLang === "en" ? "Window Side Seating" : "Window Side Seating";
            if (Number(guests) >= 6) experienceType = currentLang === "en" ? "Group Reservation" : "Group Reservation";

            document.getElementById("summaryName").textContent = name;
            document.getElementById("summaryGuests").textContent = currentLang === "en" ? `${guests} guests` : `${guests} guests`;

            const dateLabel = formatReservationDate(date);
            const timeLabel = formatReservationTime(time);
            document.getElementById("summarySchedule").textContent = timeLabel ? `${dateLabel} - ${timeLabel}` : dateLabel;
            document.getElementById("summaryExperience").textContent = experienceType;
        }

        function submitForm(event) {
            event.preventDefault();
            const submitBtn = document.getElementById("submitBtn");
            const submitBtnLabel = document.getElementById("submitBtnLabel");
            const feedback = document.getElementById("formFeedback");

            submitBtn.disabled = true;
            submitBtnLabel.textContent = currentLang === "en" ? "Reserving your table..." : "Aapki table reserve ho rahi hai...";

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtnLabel.textContent = currentLang === "en" ? "Reserve Premium Table" : "Premium table reserve karein";
                feedback.classList.add("show");
                event.target.reset();
                updateReservationSummary();
                setTimeout(() => feedback.classList.remove("show"), 4200);
            }, 1400);
        }

        function animateCounter(element) {
            const target = Number(element.dataset.target);
            const decimals = Number(element.dataset.decimals || 0);
            const suffix = element.dataset.suffix || "";
            const duration = 1400;
            const start = performance.now();

            function frame(now) {
                const progress = Math.min((now - start) / duration, 1);
                const value = target * (1 - Math.pow(1 - progress, 3));
                element.textContent = `${value.toFixed(decimals)}${suffix}`;
                if (progress < 1) requestAnimationFrame(frame);
            }

            requestAnimationFrame(frame);
        }

        function updateOpenStatus() {
            const nowInIndia = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
            const hours = nowInIndia.getHours();
            const minutes = nowInIndia.getMinutes();
            const totalMinutes = hours * 60 + minutes;
            const day = nowInIndia.getDay();
            const isSunday = day === 0;
            const openMinutes = isSunday ? 9 * 60 : 8 * 60;
            const closeMinutes = isSunday ? 22 * 60 : 23 * 60;
            const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

            const pill = document.getElementById("openStatusPill");
            const label = document.getElementById("openStatusLabel");
            const liveTime = document.getElementById("liveTimeLabel");

            pill.classList.toggle("closed", !isOpen);
            label.textContent = isOpen
                ? (currentLang === "en" ? "Open Right Now" : "Abhi Open Hai")
                : (currentLang === "en" ? "Currently Closed" : "Filhaal Closed");

            liveTime.textContent = isSunday
                ? (currentLang === "en" ? "Sunday - 9:00 AM - 10:00 PM" : "Sunday - 9:00 AM - 10:00 PM")
                : (currentLang === "en" ? "Mon - Sat - 8:00 AM - 11:00 PM" : "Mon - Sat - 8:00 AM - 11:00 PM");
        }

        function setupObservers() {
            const revealItems = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.16 });

            revealItems.forEach((item) => revealObserver.observe(item));

            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !entry.target.dataset.animated) {
                        entry.target.dataset.animated = "true";
                        animateCounter(entry.target);
                    }
                });
            }, { threshold: 0.45 });

            document.querySelectorAll(".count-up").forEach((counter) => counterObserver.observe(counter));
        }

        function setupScrollBehaviors() {
            const navbar = document.getElementById("navbar");
            const sectionIds = ["home", "about", "experiences", "menu", "gallery", "contact"];
            const navLinks = document.querySelectorAll(".nav-link");

            function onScroll() {
                navbar.classList.toggle("scrolled", window.scrollY > 20);

                let activeSection = "home";
                sectionIds.forEach((id) => {
                    const section = document.getElementById(id);
                    if (!section) return;
                    const offset = section.offsetTop - 180;
                    if (window.scrollY >= offset) activeSection = id;
                });

                navLinks.forEach((link) => {
                    link.classList.toggle("active", link.dataset.section === activeSection);
                });
            }

            window.addEventListener("scroll", onScroll);
            onScroll();
        }

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeLightbox();
        });

        applyTheme();
        renderMenu();
        renderTestimonials();
        updateReservationSummary();
        updateOpenStatus();
        setupObservers();
        setupScrollBehaviors();
        setInterval(updateOpenStatus, 60000);
