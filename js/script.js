document.addEventListener('DOMContentLoaded', () => {
    // قاعدة بيانات وهمية للعملات
    const coins = [
{
    id: 1,
    name: 'عملة ليبية 100 مليم',
    category: 'libya',
    description: 'عملة ليبية قديمة من فئة 100 مليم، جزء من تاريخ العملة الليبية حيث كان الدينار = 1000 مليم. تتميز بزخرفة سنابل القمح والكتابة بالعربية والإنجليزية.',
    price: '0 دينار ليبي',
    mainImage: 'images/1.png',
    images: [
        'images/1.png'
    ]
} ,
        {
            id: 2,
            name: ' ',
            category: 'roman',
            description: '',
            price: ' دينار ليبي',
            mainImage: 'images/2.png',
            images: [
                'images/2.png',
                'images/2.png',
            ]
        },
        {
            id: 3,
            name: 'عملة',
            category: 'egyptian',
            description: 'عملة برونزية قديمة من العصر البطلمي في مصر. تمثل فترة حكم البطالمة بعد الإسكندر الأكبر.',
            price: '300 دينار ليبي',
            mainImage: 'https://via.placeholder.com/600x400.png?text=Ptolemaic+Coin',
            images: [
                'https://via.placeholder.com/600x400.png?text=Ptolemaic+Coin'
            ]
        },
        {
            id: 4,
            name: '',
            category: 'islamic',
            description: 'درهم فضي من العصر العباسي، يعود إلى القرن التاسع الميلادي. يحمل نقوشًا دينية وتاريخًا دقيقًا.',
            price: ' دينار ليبي',
            mainImage: 'https://via.placeholder.com/600x400.png?text=Abbasid+Dirham',
            images: [
                'https://via.placeholder.com/600x400.png?text=Abbasid+Dirham'
            ]
        }
    ];

    const coinsGrid = document.getElementById('coinsGrid');
    const searchInput = document.getElementById('searchInput');
    const filterSelect = document.getElementById('filterSelect');
    const coinDetailSection = document.getElementById('coin-detail');
    const coinsListSection = document.getElementById('coins-list');

    // وظيفة لعرض العملات في الشبكة
    function renderCoins(filteredCoins) {
        if (!coinsGrid) return; // تأكد من أن العنصر موجود قبل التعامل معه
        coinsGrid.innerHTML = ''; // تفريغ الشبكة
        if (filteredCoins.length === 0) {
            coinsGrid.innerHTML = '<p>لا توجد عملات مطابقة للبحث.</p>';
            return;
        }
        filteredCoins.forEach(coin => {
            const coinItem = document.createElement('div');
            coinItem.classList.add('coin-item');
            coinItem.innerHTML = `
                <img src="${coin.mainImage}" alt="${coin.name}">
                <h3>${coin.name}</h3>
                <p>${coin.price}</p>
                <a href="#" class="btn view-details-btn" data-id="${coin.id}">عرض التفاصيل</a>
            `;
            coinsGrid.appendChild(coinItem);
        });
        // إضافة مستمعي الأحداث لأزرار "عرض التفاصيل"
        document.querySelectorAll('.view-details-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const coinId = parseInt(e.target.dataset.id);
                showCoinDetail(coinId);
            });
        });
    }

    // وظيفة لعرض صفحة التفاصيل
    function showCoinDetail(id) {
        const coin = coins.find(c => c.id === id);
        if (!coin || !coinDetailSection || !coinsListSection) return;

        const detailContent = document.getElementById('coinDetailContent');
        detailContent.innerHTML = `
            <div class="coin-detail-header">
                <button onclick="hideCoinDetail()">العودة إلى العملات</button>
            </div>
            <div class="coin-detail-info">
                <div class="main-image">
                    <img id="mainCoinImage" src="${coin.mainImage}" alt="${coin.name}">
                </div>
                <div class="detail-gallery">
                    ${coin.images.map(imgSrc => `<img src="${imgSrc}" alt="صورة إضافية" onclick="changeMainImage('${imgSrc}')">`).join('')}
                </div>
                <div class="details-text">
                    <h2>${coin.name}</h2>
                    <p class="price">${coin.price}</p>
                    <p>${coin.description}</p>
                    <a href="https://wa.me/218944323756?text=مرحباً، أود الاستفسار عن عملة: ${encodeURIComponent(coin.name)}" target="_blank" class="whatsapp-btn">
                        <i class="fab fa-whatsapp"></i> تواصل على واتساب
                    </a>
                </div>
            </div>
        `;

        // إخفاء قسم العملات وعرض قسم التفاصيل
        coinsListSection.style.display = 'none';
        coinDetailSection.style.display = 'block';
    }

    // وظيفة لإخفاء صفحة التفاصيل والعودة لصفحة العملات
    window.hideCoinDetail = () => {
        if (coinDetailSection && coinsListSection) {
            coinDetailSection.style.display = 'none';
            coinsListSection.style.display = 'block';
        }
    };

    // وظيفة لتغيير الصورة الرئيسية في صفحة التفاصيل
    window.changeMainImage = (src) => {
        const mainCoinImage = document.getElementById('mainCoinImage');
        if (mainCoinImage) {
            mainCoinImage.src = src;
        }
    };

    // البحث والفلترة
    function filterAndSearchCoins() {
        if (!searchInput || !filterSelect) return;
        const searchTerm = searchInput.value.toLowerCase();
        const category = filterSelect.value;
        const filtered = coins.filter(coin => {
            const matchesSearch = coin.name.toLowerCase().includes(searchTerm) || coin.description.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || coin.category === category;
            return matchesSearch && matchesCategory;
        });
        renderCoins(filtered);
    }

    // تفعيل وظائف البحث والفلترة إذا كنا في صفحة العملات
    if (searchInput && filterSelect) {
        searchInput.addEventListener('input', filterAndSearchCoins);
        filterSelect.addEventListener('change', filterAndSearchCoins);
        renderCoins(coins); // عرض كل العملات عند تحميل الصفحة
    }
});