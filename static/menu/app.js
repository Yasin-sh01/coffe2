
        // تبدیل اعداد انگلیسی به فارسی و فرمت سه‌رقمی قیمت
        function toPersianDigits(num) {
            const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
            return num.toString().replace(/\d/g, x => persianDigits[x]);
        }

        function formatPrice(price) {
            return toPersianDigits(price.toLocaleString('en-US'));
        }

        // دسته‌بندی‌های دقیق درخواستی کافه کوچه باغ
        const CATEGORIES = [
            { id: 'all', name: 'همه منو', icon: 'layout-grid' },
            { id: 'coffee', name: 'قهوه', icon: 'coffee' },
            { id: 'hot-bar', name: 'بار گرم', icon: 'flame' },
            { id: 'cold-bar', name: 'بار سرد', icon: 'snowflake' },
            { id: 'chilled', name: 'نوشیدنی یخچالی', icon: 'cup-soda' },
            { id: 'dessert', name: 'دسر', icon: 'cake-slice' }
        ];

        // لیست کامل محصولات کافه کوچه باغ با تصاویر باکیفیت و قیمت واقعی به تومان
        let MENU_ITEMS = [
            // --- قهوه (Coffee) ---
            {
                id: 'c1',
                category: 'coffee',
                name: 'اسپرسو سینگل / دبل',
                price: 68000,
                badge: 'پرفروش',
                desc: 'عصاره‌گیری دقیق از دانه‌های ۱۰۰٪ عربیکا با کرمای طلایی و عطر شکلات تلخ و فندق.',
                image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'نوع شات', choices: ['دبل شات (استاندارد)', 'سینگل شات'] },
                    { label: 'لاین قهوه', choices: ['۱۰۰٪ عربیکا', '۷۰/۳۰ (پرکافئین)'] }
                ]
            },
            {
                id: 'c2',
                category: 'coffee',
                name: 'آمریکانو',
                price: 78000,
                desc: 'دبل شات اسپرسو ترکیب‌شده با آب تصفیه‌شده داغ؛ طعمی شفاف، متعادل و دلنشین.',
                image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'شیر اضافه', choices: ['بدون شیر', 'با کمی شیر گرم'] }
                ]
            },
            {
                id: 'c3',
                category: 'coffee',
                name: 'کافه لاته',
                price: 95000,
                badge: 'محبوب',
                desc: 'ترکیب مخملی اسپرسو دبل و شیر بخار داده شده با فوم لطیف و لاته آرت اختصاصی.',
                image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'نوع شیر', choices: ['شیر تازه پرچرب', 'شیر کم‌چرب', 'شیر جو دوسر (+۲۰ ت)'] },
                    { label: 'سیروپ طعم‌دهنده', choices: ['بدون سیروپ', 'کارامل', 'وانیل', 'فندق'] }
                ]
            },
            {
                id: 'c4',
                category: 'coffee',
                name: 'کاپوچینو کلاسیک',
                price: 92000,
                desc: 'توازن بی‌نظیر اسپرسو، شیر داغ و فوم غلیظ و ابریشمی با پودر کاکائو.',
                image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'پودر روی فوم', choices: ['پودر کاکائو', 'دارچین', 'بدون پودر'] }
                ]
            },
            {
                id: 'c5',
                category: 'coffee',
                name: 'کافه موکا',
                price: 108000,
                desc: 'شکلات تلخ دست‌ساز، اسپرسو دبل، شیر بخار داده شده و خامه سبک.',
                image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'خامه', choices: ['با خامه', 'بدون خامه'] }
                ]
            },
            {
                id: 'c6',
                category: 'coffee',
                name: 'کارامل ماکیاتو',
                price: 112000,
                desc: 'شیر مخملی، سیروپ وانیل، اسپرسو و سس کارامل دست‌ساز کوچه باغ.',
                image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'میزان شیرینی', choices: ['استاندارد', 'کم‌شیرین'] }
                ]
            },
            {
                id: 'c7',
                category: 'coffee',
                name: 'قهوه دمی (V60)',
                price: 118000,
                badge: 'تک‌خاستگاه',
                desc: 'دم‌آوری دستی با دانه‌های تخصصی اتیوپی یا کلمبیا؛ نت‌های میوه‌ای و گلی شفاف.',
                image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'خاستگاه دانه', choices: ['اتیوپی (میوه‌ای)', 'کلمبیا (شکلاتی)'] }
                ]
            },

            // --- بار گرم (Hot Bar) ---
            {
                id: 'h1',
                category: 'hot-bar',
                name: 'هات چاکلت کلاسیک',
                price: 105000,
                badge: 'ویژه',
                desc: 'شکلات بلژیکی ذوب‌شده در شیر تازه با بافت غلیظ، گرم و آرامش‌بخش.',
                image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'تاپینگ', choices: ['مارشمالو', 'ساده'] }
                ]
            },
            {
                id: 'h2',
                category: 'hot-bar',
                name: 'ماسالا لاته',
                price: 98000,
                desc: 'ترکیب ادویه‌های معطر هندی (هل، دارچین، زنجبیل و میخک) با چای سیاه و شیر گرم.',
                image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'شیرینی', choices: ['عسل طبیعی', 'شکر قهوه‌ای', 'بدون شیرین‌کننده'] }
                ]
            },
            {
                id: 'h3',
                category: 'hot-bar',
                name: 'چای مراکشی',
                price: 85000,
                desc: 'چای سبز باروتی دم‌شده با برگ‌های نعنا تازه و عطر دلپذیر بهارنارنج.',
                image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'سرو همراه با', choices: ['نبات زعفرانی', 'خرما و گردو'] }
                ]
            },
            {
                id: 'h4',
                category: 'hot-bar',
                name: 'دمنوش آرامش کوچه باغ',
                price: 95000,
                badge: 'پیشنهاد سرآشپز',
                desc: 'ترکیب دست‌چین گل‌گاوزبان، به‌لیمو، بابونه، اسطوخودوس و لیموعمانی.',
                image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'شیرین‌کننده', choices: ['عسل کوهستان', 'نبات'] }
                ]
            },
            {
                id: 'h5',
                category: 'hot-bar',
                name: 'شیر نسکافه کلاسیک',
                price: 88000,
                desc: 'شیر داغ فوم‌گیری شده همراه با قهوه فوری گلد و عطر ملایم وانیل.',
                image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'شکر', choices: ['متوسط', 'کم‌شیرین', 'بدون شکر'] }
                ]
            },

            // --- بار سرد (Cold Bar) ---
            {
                id: 'cb1',
                category: 'cold-bar',
                name: 'آیس لاته',
                price: 98000,
                badge: 'پرفروش',
                desc: 'شیر خنک، تکه‌های یخ کریستالی و دبل شات اسپرسو تازه؛ خنک و انرژی‌بخش.',
                image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'سیروپ', choices: ['ساده (بدون سیروپ)', 'کارامل', 'وانیل'] }
                ]
            },
            {
                id: 'cb2',
                category: 'cold-bar',
                name: 'آیس آمریکانو',
                price: 82000,
                desc: 'دبل اسپرسو روی آب سرد و یخ فراوان؛ انتخابی سبک، خالص و بدون کالری.',
                image: 'https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'میزان یخ', choices: ['استاندارد', 'کم‌یخ'] }
                ]
            },
            {
                id: 'cb3',
                category: 'cold-bar',
                name: 'موهیتو کلاسیک کوچه باغ',
                price: 105000,
                badge: 'خنک و تازه',
                desc: 'برگ‌های نعنا تازه باغچه، لیموترش تازه، شربت نیشکر و سودای خنک.',
                image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'طعم', choices: ['کلاسیک نعنا لیمو', 'توت‌فرنگی'] }
                ]
            },
            {
                id: 'cb4',
                category: 'cold-bar',
                name: 'لیموناد نعنا',
                price: 92000,
                desc: 'عصاره طبیعی لیموترش تازه ترکیب‌شده با پوره نعنا و یخ خرد شده.',
                image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80',
                options: []
            },
            {
                id: 'cb5',
                category: 'cold-bar',
                name: 'شیک نوتلا و فندق',
                price: 135000,
                badge: 'پرطرفدار',
                desc: 'بستنی وانیلی درجه یک، شکلات نوتلا اصیل و فندق بو داده آسیاب‌شده.',
                image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
                options: []
            },
            {
                id: 'cb6',
                category: 'cold-bar',
                name: 'اسموتی توت‌فرنگی و پسته',
                price: 125000,
                desc: 'توت‌فرنگی تازه، یخ پودر شده و مغز پسته سبز؛ طعمی به یاد ماندنی.',
                image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=500&q=80',
                options: []
            },

            // --- نوشیدنی یخچالی (Chilled / Bottled Drinks) ---
            {
                id: 'ch1',
                category: 'chilled',
                name: 'آب معدنی کوهستانی',
                price: 18000,
                desc: 'بطری ۵۰۰ میلی‌لیتری آب معدنی خنک و گوارا.',
                image: 'https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=500&q=80',
                options: []
            },
            {
                id: 'ch2',
                category: 'chilled',
                name: 'سودا لیمو شیشه‌ای',
                price: 42000,
                desc: 'نوشیدنی گازدار خنک با طعم طبیعی لیموترش.',
                image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'سرو', choices: ['با لیوان یخ و لیمو', 'فقط بطری خنک'] }
                ]
            },
            {
                id: 'ch3',
                category: 'chilled',
                name: 'دلستر کلاسیک / لیمویی',
                price: 48000,
                desc: 'ماءالشعیر خنک و گازدار در بطری شیشه‌ای.',
                image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'طعم', choices: ['کلاسیک مالت', 'لیمویی', 'هلو'] }
                ]
            },
            {
                id: 'ch4',
                category: 'chilled',
                name: 'آبمیوه طبیعی پرتقال',
                price: 75000,
                badge: '۱۰۰٪ طبیعی',
                desc: 'آب پرتقال تازه آبگیری‌شده روزانه بدون شکر افزوده و مواد نگهدارنده.',
                image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=500&q=80',
                options: []
            },
            {
                id: 'ch5',
                category: 'chilled',
                name: 'آیس تی هلو',
                price: 58000,
                desc: 'چای سرد دم‌آوری شده با عصاره طبیعی هلو؛ سبک و بسیار خنک.',
                image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&w=500&q=80',
                options: []
            },

            // --- دسر (Desserts) ---
            {
                id: 'd1',
                category: 'dessert',
                name: 'چیزکیک سن سباستین',
                price: 138000,
                badge: 'پرفروش‌ترین دسر',
                desc: 'چیزکیک پخته‌شده با بافت فوق‌العاده لطیف و کرمی همراه با سس شکلات بلژیکی گرم.',
                image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'سس همراه', choices: ['شکلات بلژیکی', 'توت‌فرنگی', 'ساده'] }
                ]
            },
            {
                id: 'd2',
                category: 'dessert',
                name: 'تیرامیسو کلاسیک ایتالیایی',
                price: 128000,
                desc: 'لایه‌های بیسکویت لیدی‌فینگر آغشته به اسپرسو، پنیر ماسکارپونه و پودر کاکائو.',
                image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=80',
                options: []
            },
            {
                id: 'd3',
                category: 'dessert',
                name: 'کیک شکلاتی خیس',
                price: 115000,
                desc: 'کیک شکلاتی غنی و مرطوب با روکش گاناش شکلات تلخ و پودر پسته.',
                image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80',
                options: [
                    { label: 'نحوه سرو', choices: ['گرم شده', 'دمای محیط'] }
                ]
            },
            {
                id: 'd4',
                category: 'dessert',
                name: 'براونی گرم با بستنی وانیل',
                price: 132000,
                badge: 'ترکیب داغ و سرد',
                desc: 'براونی شکلاتی گردویی تازه پخت به همراه یک اسکوپ بستنی وانیل سنتی.',
                image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80',
                options: []
            },
            {
                id: 'd5',
                category: 'dessert',
                name: 'باقلوا استانبولی پسته',
                price: 110000,
                desc: 'سه‌تکه باقلوای ترد و کره حیوانی با مغز پسته سبز اعلا؛ عالی در کنار چای یا اسپرسو.',
                image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=500&q=80',
                options: []
            }
        ];

        // وضعیت برنامه (State)
        let state = {
            selectedCategory: 'all',
            searchQuery: '',
            tableNumber: 4,
            cart: [], // ساختار: { cartKey, id, name, price, qty, selectedOptions }
            activeModalItem: null,
            modalQty: 1,
            modalSelectedOptions: {}
        };

        // تصویر جایگزین در صورت خطای بارگذاری عکس
        const FALLBACK_IMG = 'https://placehold.co/500x400/221b17/d4a373?text=کافه+کوچه+باغ';

        function escapeHTML(value) {
            return String(value ?? '').replace(/[&<>"']/g, char => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            })[char]);
        }

        async function loadProducts() {
            try {
                const response = await fetch('/api/products/');
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const products = await response.json();
                if (!Array.isArray(products)) throw new Error('Invalid product response');

                MENU_ITEMS = products.map(product => ({
                    ...product,
                    id: String(product.id),
                    desc: product.desc || '',
                    image: product.image || FALLBACK_IMG,
                    options: Array.isArray(product.options)
                        ? product.options.filter(option =>
                            option && typeof option.label === 'string' &&
                            Array.isArray(option.choices) && option.choices.length > 0 &&
                            option.choices.every(choice => typeof choice === 'string')
                        )
                        : []
                }));
                renderMenu();
            } catch (error) {
                console.error('Could not load products from the server:', error);
                showToast('بارگذاری محصولات از سرور انجام نشد');
            }
        }

        // مقداردهی اولیه هنگام بارگذاری صفحه
        window.addEventListener('DOMContentLoaded', () => {
            // بررسی پارامتر شماره میز در URL (مثال: ?table=7 برای QR کد اختصاصی هر میز)
            const urlParams = new URLSearchParams(window.location.search);
            const tableParam = parseInt(urlParams.get('table'));
            if (tableParam && tableParam >= 1 && tableParam <= 30) {
                state.tableNumber = tableParam;
            }

            initTableSelectors();
            renderCategoryPills();
            renderMenu();
            updateCartUI();
            lucide.createIcons();
            loadProducts();
        });

        // راه‌اندازی انتخابگرهای شماره میز
        function initTableSelectors() {
            const headerBadge = document.getElementById('header-table-badge');
            headerBadge.textContent = `میز شماره ${toPersianDigits(state.tableNumber)}`;

            const cartSelect = document.getElementById('cart-table-select');
            const tableGrid = document.getElementById('table-grid');
            
            cartSelect.innerHTML = '';
            tableGrid.innerHTML = '';

            for (let i = 1; i <= 16; i++) {
                // گزینه در سلکت باکس سبد خرید
                const opt = document.createElement('option');
                opt.value = i;
                opt.textContent = `میز شماره ${toPersianDigits(i)}`;
                if (i === state.tableNumber) opt.selected = true;
                cartSelect.appendChild(opt);

                // دکمه در گرید مودال میز
                const btn = document.createElement('button');
                const isSelected = i === state.tableNumber;
                btn.className = `py-3 rounded-xl font-bold text-sm border transition-all ${
                    isSelected 
                    ? 'bg-caramel-500 text-espresso-950 border-caramel-400 shadow-md' 
                    : 'bg-espresso-800 text-stone-300 border-white/10 hover:border-caramel-500/40'
                }`;
                btn.textContent = toPersianDigits(i);
                btn.onclick = () => {
                    updateTableNumber(i);
                    closeTableModal();
                };
                tableGrid.appendChild(btn);
            }
        }

        function updateTableNumber(num) {
            state.tableNumber = parseInt(num);
            initTableSelectors();
            showToast(`شماره میز به ${toPersianDigits(state.tableNumber)} تغییر کرد`);
        }

        // رندر کردن دکمه‌های دسته‌بندی بالای صفحه
        function renderCategoryPills() {
            const container = document.getElementById('category-pills');
            container.innerHTML = CATEGORIES.map(cat => {
                const isActive = state.selectedCategory === cat.id;
                return `
                    <button 
                        onclick="selectCategory('${cat.id}')"
                        class="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                            isActive 
                            ? 'bg-gradient-to-l from-caramel-500 to-caramel-600 text-espresso-950 shadow-md shadow-caramel-500/20' 
                            : 'bg-espresso-800/90 text-stone-300 border border-white/5 hover:border-caramel-500/30'
                        }"
                    >
                        <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i>
                        <span>${cat.name}</span>
                    </button>
                `;
            }).join('');
            lucide.createIcons();
        }

        function selectCategory(catId) {
            state.selectedCategory = catId;
            renderCategoryPills();
            renderMenu();
        }

        // جستجوی زنده در منو
        function handleSearch(val) {
            state.searchQuery = val.trim();
            const clearBtn = document.getElementById('clear-search-btn');
            if (state.searchQuery.length > 0) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }
            renderMenu();
        }

        function clearSearch() {
            const input = document.getElementById('search-input');
            input.value = '';
            handleSearch('');
        }

        function resetFilters() {
            state.selectedCategory = 'all';
            clearSearch();
            renderCategoryPills();
            renderMenu();
        }

        // محاسبه تعداد کل یک آیتم در سبد (صرف‌نظر از آپشن‌ها برای نمایش روی کارت)
        function getItemTotalQtyInCart(itemId) {
            return state.cart
                .filter(c => c.id === itemId)
                .reduce((sum, c) => sum + c.qty, 0);
        }

        // رندر کردن لیست محصولات منو
        function renderMenu() {
            const listEl = document.getElementById('menu-list');
            const emptyEl = document.getElementById('empty-state');
            const titleEl = document.getElementById('current-category-title');
            const countBadge = document.getElementById('items-count-badge');

            // عنوان دسته‌بندی
            const currentCatObj = CATEGORIES.find(c => c.id === state.selectedCategory);
            titleEl.textContent = state.searchQuery 
                ? `نتایج جستجو برای «${state.searchQuery}»` 
                : (state.selectedCategory === 'all' ? 'همه آیتم‌های منو' : currentCatObj.name);

            // فیلتر کردن محصولات
            const filtered = MENU_ITEMS.filter(item => {
                const matchCat = state.selectedCategory === 'all' || item.category === state.selectedCategory;
                const q = state.searchQuery.toLowerCase();
                const matchSearch = !q || item.name.includes(q) || item.desc.includes(q);
                return matchCat && matchSearch;
            });

            countBadge.textContent = `${toPersianDigits(filtered.length)} مورد`;

            if (filtered.length === 0) {
                listEl.innerHTML = '';
                emptyEl.classList.remove('hidden');
                emptyEl.classList.add('flex');
                return;
            }

            emptyEl.classList.add('hidden');
            emptyEl.classList.remove('flex');

            listEl.innerHTML = filtered.map(item => {
                const qtyInCart = getItemTotalQtyInCart(item.id);
                const catName = CATEGORIES.find(c => c.id === item.category)?.name || '';

                return `
                    <article onclick="openItemModal('${item.id}')" class="glass-card rounded-2xl p-3 flex gap-3.5 items-center active:scale-[0.99] transition-transform cursor-pointer">
                        <!-- تصویر محصول -->
                        <div class="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-espresso-800 shrink-0 border border-white/10">
                            <img 
                                src="${escapeHTML(item.image || FALLBACK_IMG)}" 
                                alt="${escapeHTML(item.name)}" 
                                onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
                                loading="lazy"
                                class="w-full h-full object-cover"
                            >
                            ${item.badge ? `
                                <span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-espresso-950/85 text-caramel-400 text-[9px] font-bold backdrop-blur-sm border border-caramel-500/20">
                                    ${escapeHTML(item.badge)}
                                </span>
                            ` : ''}
                        </div>

                        <!-- اطلاعات محصول -->
                        <div class="flex-1 min-w-0 flex flex-col justify-between h-24 sm:h-28">
                            <div>
                                <div class="flex items-center justify-between gap-1">
                                    <h3 class="text-sm sm:text-base font-bold text-amber-50 truncate">${escapeHTML(item.name)}</h3>
                                </div>
                                <p class="text-[11px] text-stone-400 line-clamp-2 mt-1 leading-relaxed">
                                    ${escapeHTML(item.desc)}
                                </p>
                            </div>

                            <!-- قیمت و دکمه افزودن / تغییر تعداد -->
                            <div class="flex items-center justify-between pt-1.5 mt-auto">
                                <div>
                                    <span class="text-sm sm:text-base font-extrabold text-caramel-400">${formatPrice(item.price)}</span>
                                    <span class="text-[10px] text-stone-400 mr-0.5">تومان</span>
                                </div>

                                <div onclick="event.stopPropagation()">
                                    ${qtyInCart === 0 ? `
                                        <button 
                                            onclick="quickAddToCart('${item.id}')"
                                            class="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-caramel-500/15 hover:bg-caramel-500/25 text-caramel-400 border border-caramel-500/35 text-xs font-bold active:scale-90 transition-all"
                                        >
                                            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                                            <span>افزودن</span>
                                        </button>
                                    ` : `
                                        <div class="flex items-center gap-2 bg-espresso-950 border border-caramel-500/40 rounded-xl px-1.5 py-1">
                                            <button onclick="quickIncrement('${item.id}')" class="w-6 h-6 rounded-lg bg-caramel-500 text-espresso-950 flex items-center justify-center active:scale-90">
                                                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                                            </button>
                                            <span class="text-xs font-extrabold text-amber-50 min-w-[16px] text-center">${toPersianDigits(qtyInCart)}</span>
                                            <button onclick="quickDecrement('${item.id}')" class="w-6 h-6 rounded-lg bg-white/10 text-stone-300 flex items-center justify-center active:scale-90">
                                                <i data-lucide="minus" class="w-3.5 h-3.5"></i>
                                            </button>
                                        </div>
                                    `}
                                </div>
                            </div>
                        </div>
                    </article>
                `;
            }).join('');

            lucide.createIcons();
        }

        // افزودن سریع از روی کارت منو (با آپشن‌های پیش‌فرض)
        function quickAddToCart(itemId) {
            const item = MENU_ITEMS.find(i => i.id === itemId);
            if (!item) return;

            const defaultOpts = {};
            if (item.options) {
                item.options.forEach(opt => {
                    defaultOpts[opt.label] = opt.choices[0];
                });
            }

            addToCart(item, 1, defaultOpts);
            showToast(`«${item.name}» اضافه شد`);
        }

        function quickIncrement(itemId) {
            const existingIndex = state.cart.findIndex(c => c.id === itemId);
            if (existingIndex > -1) {
                state.cart[existingIndex].qty += 1;
                updateCartUI();
                renderMenu();
            }
        }

        function quickDecrement(itemId) {
            // پیدا کردن آخرین مورد از این محصول در سبد
            for (let i = state.cart.length - 1; i >= 0; i--) {
                if (state.cart[i].id === itemId) {
                    state.cart[i].qty -= 1;
                    if (state.cart[i].qty <= 0) {
                        state.cart.splice(i, 1);
                    }
                    break;
                }
            }
            updateCartUI();
            renderMenu();
        }

        // افزودن آیتم به سبد خرید با در نظر گرفتن شخصی‌سازی‌ها
        function addToCart(item, qty, selectedOptions) {
            const optionsStr = Object.entries(selectedOptions)
                .map(([k, v]) => `${v}`)
                .join('، ');
            const cartKey = `${item.id}__${optionsStr}`;

            const existing = state.cart.find(c => c.cartKey === cartKey);
            if (existing) {
                existing.qty += qty;
            } else {
                state.cart.push({
                    cartKey,
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    qty: qty,
                    optionsText: optionsStr
                });
            }

            updateCartUI();
            renderMenu();
        }

        // به‌روزرسانی نوار شناور سبد خرید
        function updateCartUI() {
            const bar = document.getElementById('floating-cart-bar');
            const badgeCount = document.getElementById('cart-badge-count');
            const barTotal = document.getElementById('cart-bar-total');

            const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
            const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

            badgeCount.textContent = toPersianDigits(totalQty);
            barTotal.textContent = formatPrice(totalPrice);

            if (totalQty > 0) {
                bar.classList.remove('translate-y-28', 'opacity-0', 'pointer-events-none');
            } else {
                bar.classList.add('translate-y-28', 'opacity-0', 'pointer-events-none');
            }
        }

        // =====================================================================
        // منطق مودال جزئیات محصول (Bottom Sheet)
        // =====================================================================
        function openItemModal(itemId) {
            const item = MENU_ITEMS.find(i => i.id === itemId);
            if (!item) return;

            state.activeModalItem = item;
            state.modalQty = 1;
            state.modalSelectedOptions = {};

            const catName = CATEGORIES.find(c => c.id === item.category)?.name || '';
            const imgEl = document.getElementById('modal-item-img');
            imgEl.src = item.image;
            imgEl.onerror = () => { imgEl.src = FALLBACK_IMG; };

            document.getElementById('modal-item-category').textContent = catName;
            document.getElementById('modal-item-title').textContent = item.name;
            document.getElementById('modal-item-desc').textContent = item.desc;
            document.getElementById('modal-item-price').textContent = formatPrice(item.price);
            document.getElementById('modal-qty-value').textContent = toPersianDigits(1);

            const optsContainer = document.getElementById('modal-options-container');
            if (item.options && item.options.length > 0) {
                optsContainer.classList.remove('hidden');
                optsContainer.innerHTML = item.options.map((opt, optIdx) => {
                    state.modalSelectedOptions[opt.label] = opt.choices[0];
                    return `
                        <div>
                            <label class="text-xs font-bold text-stone-300 block mb-2">${escapeHTML(opt.label)}:</label>
                            <div class="flex flex-wrap gap-2">
                                ${opt.choices.map((choice, cIdx) => `
                                    <button 
                                        type="button"
                                        data-option-index="${optIdx}"
                                        data-choice-index="${cIdx}"
                                        data-group="opt-${optIdx}"
                                        class="opt-btn-${optIdx} px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                                            cIdx === 0 
                                            ? 'bg-caramel-500/20 text-caramel-400 border-caramel-500' 
                                            : 'bg-espresso-800 text-stone-400 border-white/10'
                                        }"
                                    >
                                        ${escapeHTML(choice)}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    `;
                }).join('');
                optsContainer.querySelectorAll('[data-option-index]').forEach(button => {
                    button.addEventListener('click', () => {
                        const option = item.options[Number(button.dataset.optionIndex)];
                        const choice = option.choices[Number(button.dataset.choiceIndex)];
                        selectModalOption(option.label, choice, button);
                    });
                });
            } else {
                optsContainer.classList.add('hidden');
                optsContainer.innerHTML = '';
            }

            const modal = document.getElementById('item-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            lucide.createIcons();
        }

        function selectModalOption(label, choice, btnEl) {
            state.modalSelectedOptions[label] = choice;
            const group = btnEl.getAttribute('data-group');
            document.querySelectorAll(`[data-group="${group}"]`).forEach(el => {
                el.className = `px-3 py-2 rounded-xl text-xs font-semibold border transition-all bg-espresso-800 text-stone-400 border-white/10`;
            });
            btnEl.className = `px-3 py-2 rounded-xl text-xs font-semibold border transition-all bg-caramel-500/20 text-caramel-400 border-caramel-500`;
        }

        function changeModalQty(delta) {
            state.modalQty = Math.max(1, state.modalQty + delta);
            document.getElementById('modal-qty-value').textContent = toPersianDigits(state.modalQty);
        }

        function confirmAddFromModal() {
            if (!state.activeModalItem) return;
            addToCart(state.activeModalItem, state.modalQty, state.modalSelectedOptions);
            showToast(`«${state.activeModalItem.name}» به سبد اضافه شد`);
            closeItemModal();
        }

        function closeItemModal(e) {
            if (e && e.target !== e.currentTarget) return;
            const modal = document.getElementById('item-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // =====================================================================
        // منطق مودال سبد خرید و نمایش نهایی به باریستا
        // =====================================================================
        function openCartModal() {
            if (state.cart.length === 0) return;
            backToEditCart();
            renderCartItems();
            const modal = document.getElementById('cart-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            lucide.createIcons();
        }

        function closeCartModal(e) {
            if (e && e.target !== e.currentTarget) return;
            const modal = document.getElementById('cart-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        function renderCartItems() {
            const listEl = document.getElementById('cart-items-list');
            const totalItemsEl = document.getElementById('summary-total-items');
            const totalPriceEl = document.getElementById('summary-total-price');

            if (state.cart.length === 0) {
                closeCartModal();
                return;
            }

            listEl.innerHTML = state.cart.map((item, idx) => `
                <div class="bg-espresso-800/80 rounded-2xl p-3 border border-white/5 flex items-center justify-between gap-3">
                    <div class="min-w-0 flex-1">
                        <h4 class="text-sm font-bold text-amber-50 truncate">${escapeHTML(item.name)}</h4>
                        ${item.optionsText ? `<p class="text-[11px] text-stone-400 mt-0.5 truncate">${escapeHTML(item.optionsText)}</p>` : ''}
                        <div class="text-xs font-extrabold text-caramel-400 mt-1">
                            ${formatPrice(item.price * item.qty)} <span class="text-[10px] font-normal text-stone-400">تومان</span>
                        </div>
                    </div>

                    <div class="flex items-center gap-2 bg-espresso-950 border border-caramel-500/25 rounded-xl px-1.5 py-1 shrink-0">
                        <button onclick="updateCartItemQty(${idx}, 1)" class="w-7 h-7 rounded-lg bg-caramel-500/20 text-caramel-400 flex items-center justify-center">
                            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                        </button>
                        <span class="text-xs font-extrabold text-amber-50 min-w-[18px] text-center">${toPersianDigits(item.qty)}</span>
                        <button onclick="updateCartItemQty(${idx}, -1)" class="w-7 h-7 rounded-lg bg-white/5 text-stone-300 flex items-center justify-center">
                            <i data-lucide="minus" class="w-3.5 h-3.5"></i>
                        </button>
                    </div>
                </div>
            `).join('');

            const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
            const totalPrice = state.cart.reduce((s, i) => s + (i.price * i.qty), 0);

            totalItemsEl.textContent = `${toPersianDigits(totalQty)} مورد`;
            totalPriceEl.textContent = formatPrice(totalPrice);
            lucide.createIcons();
        }

        function updateCartItemQty(index, delta) {
            if (!state.cart[index]) return;
            state.cart[index].qty += delta;
            if (state.cart[index].qty <= 0) {
                state.cart.splice(index, 1);
            }
            updateCartUI();
            renderMenu();
            renderCartItems();
        }

        function clearCart() {
            state.cart = [];
            updateCartUI();
            renderMenu();
            closeCartModal();
            showToast('سبد انتخاب پاک شد');
        }

        // نمایش صفحه نهایی سفارش برای ارائه به باریستا
        function finalizeOrderView() {
            const contentView = document.getElementById('cart-content-view');
            const confirmedView = document.getElementById('order-confirmed-view');
            const footerAction = document.getElementById('cart-footer-action');

            document.getElementById('confirmed-table-label').textContent = `میز شماره ${toPersianDigits(state.tableNumber)}`;
            
            const summaryContainer = document.getElementById('confirmed-items-summary');
            summaryContainer.innerHTML = state.cart.map(item => `
                <div class="py-2 flex items-center justify-between gap-2">
                    <div>
                        <span class="font-bold text-amber-50">${escapeHTML(item.name)}</span>
                        ${item.optionsText ? `<span class="block text-[11px] text-stone-400">${escapeHTML(item.optionsText)}</span>` : ''}
                    </div>
                    <span class="px-2.5 py-1 rounded-lg bg-caramel-500/20 text-caramel-400 font-extrabold text-xs shrink-0">
                        ${toPersianDigits(item.qty)} عدد
                    </span>
                </div>
            `).join('');

            const noteVal = document.getElementById('barista-note').value.trim();
            const noteBox = document.getElementById('confirmed-note-box');
            if (noteVal) {
                noteBox.classList.remove('hidden');
                document.getElementById('confirmed-note-text').textContent = noteVal;
            } else {
                noteBox.classList.add('hidden');
            }

            const totalPrice = state.cart.reduce((s, i) => s + (i.price * i.qty), 0);
            document.getElementById('confirmed-total-price').textContent = `${formatPrice(totalPrice)} تومان`;

            contentView.classList.add('hidden');
            footerAction.classList.add('hidden');
            confirmedView.classList.remove('hidden');
            lucide.createIcons();
        }

        function backToEditCart() {
            document.getElementById('cart-content-view').classList.remove('hidden');
            document.getElementById('cart-footer-action').classList.remove('hidden');
            document.getElementById('order-confirmed-view').classList.add('hidden');
        }

        // =====================================================================
        // مودال انتخاب شماره میز و نوتیفیکیشن
        // =====================================================================
        function openTableSelector() {
            const modal = document.getElementById('table-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeTableModal(e) {
            if (e && e.target !== e.currentTarget) return;
            const modal = document.getElementById('table-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        let toastTimeout;
        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toast-message').textContent = msg;
            toast.classList.remove('opacity-0', '-translate-y-4');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.add('opacity-0', '-translate-y-4');
            }, 2200);
        }
    