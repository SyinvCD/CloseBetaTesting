document.addEventListener('DOMContentLoaded', function () {
    // Cek apakah kita berada di halaman katalog sebelum menjalankan skrip
    if (!document.getElementById('main-page')) {
        return;
    }

    // =======================
    //       DATA PRODUK
    // =======================
    // Data lengkap untuk semua produk yang akan ditampilkan di "Produk Unggulan"
    const allProducts = [
        {
            id: 'jam-tangan',
            name: 'Jam Tangan Klasik',
            category: 'Aksesori',
            price: '1.550.000',
            imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop',
            description: 'Jam tangan klasik dengan desain elegan yang cocok untuk segala acara. Tahan air hingga 50m dan dibuat dengan material berkualitas tinggi.'
        },
        {
            id: 'sepatu-merah',
            name: 'Sepatu Lari Merah',
            category: 'Alas Kaki',
            price: '899.000',
            imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
            description: 'Sepatu lari yang ringan dan nyaman, didesain untuk memberikan performa maksimal. Sol yang empuk dan bahan yang breathable.'
        },
        {
            id: 'headphone',
            name: 'Headphone Wireless',
            category: 'Elektronik',
            price: '1.100.000',
            imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop',
            description: 'Nikmati kualitas suara premium tanpa kabel. Baterai tahan hingga 20 jam dan dilengkapi dengan noise-cancellation.'
        },
        {
            id: 'kacamata-hitam',
            name: 'Kacamata Hitam',
            category: 'Aksesori',
            price: '450.000',
            imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1968&auto=format&fit=crop',
            description: 'Lindungi mata Anda dari sinar UV dengan gaya. Lensa polarisasi untuk mengurangi silau dan bingkai yang ringan.'
        },
        {
            id: 'konsol-game',
            name: 'Konsol Game Next-Gen',
            category: 'Elektronik',
            price: '7.800.000',
            imageUrl: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1974&auto=format&fit=crop',
            description: 'Rasakan pengalaman gaming generasi terbaru dengan grafis memukau dan waktu loading super cepat. Termasuk satu controller.'
        },
    ];

    // PERUBAHAN: Membuat data terpisah untuk slider, tanpa "Kacamata Hitam"
    const sliderProducts = allProducts.filter(p => p.id !== 'kacamata-hitam');

    // =======================
    //       ELEMEN DOM
    // =======================
    const mainPage = document.getElementById('main-page');
    const detailPage = document.getElementById('detail-page');
    const productListContainer = document.getElementById('product-list');
    const backButton = document.getElementById('back-button');
    const downloadButton = document.getElementById('download-button');
    const searchInput = document.getElementById('search-input');
    const carouselContainer = document.querySelector('#carousel .relative');

    // =======================
    //   FUNGSI-FUNGSI UTAMA
    // =======================

    function renderProductList() {
        productListContainer.innerHTML = '';
        // Menggunakan "allProducts" untuk menampilkan semua produk di daftar unggulan
        allProducts.forEach(product => {
            const shortDescription = product.description.length > 80 ? product.description.substring(0, 80) + '...' : product.description;

            const productElement = document.createElement('div');
            productElement.className = 'product-link h-48 rounded-lg overflow-hidden shadow';
            productElement.dataset.productId = product.id;
            productElement.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" class="carousel-image w-full h-full object-cover">
                <div class="carousel-overlay">
                    <h3 class="text-xl font-bold">${product.name}</h3>
                    <p class="text-sm mt-2 px-4">${shortDescription}</p>
                    <button class="details-button mt-4 bg-white/90 text-black text-sm font-bold py-2 px-4 rounded-lg hover:bg-white transition-colors">
                        Lihat Detail
                    </button>
                </div>
            `;
            productListContainer.appendChild(productElement);
        });
    }

    function renderCarousel() {
        carouselContainer.innerHTML = ''; // Hapus konten sebelumnya
        let carouselItemsHTML = '';
        // Menggunakan "sliderProducts" untuk menampilkan item di slider
        sliderProducts.forEach((product, index) => {
            const shortDescription = product.description.length > 80 ? product.description.substring(0, 80) + '...' : product.description;
            
            carouselItemsHTML += `
                <div class="carousel-item ${index !== 0 ? 'hidden' : ''}" data-product-id="${product.id}">
                    <img src="${product.imageUrl}" class="carousel-image" alt="${product.name}">
                    <div class="carousel-overlay">
                        <h3 class="text-xl font-bold">${product.name}</h3>
                        <p class="text-sm mt-2 px-4">${shortDescription}</p>
                        <button class="details-button mt-4 bg-white/90 text-black text-sm font-bold py-2 px-4 rounded-lg hover:bg-white transition-colors">
                            Lihat Detail
                        </button>
                    </div>
                </div>
            `;
        });

        const controlsHTML = `
            <div id="carousel-dots-container" class="absolute bottom-4 left-0 right-0 flex justify-center items-center space-x-2 z-10 transition-all duration-300">
                ${sliderProducts.map((_, index) => `<button data-slide-to="${index}" class="carousel-dot w-3 h-3 bg-white/50 rounded-full"></button>`).join('')}
            </div>
            <button id="prev-button" class="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black/30 text-white rounded-full p-2 focus:outline-none hover:bg-black/50 transition-colors z-10"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg></button>
            <button id="next-button" class="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black/30 text-white rounded-full p-2 focus:outline-none hover:bg-black/50 transition-colors z-10"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button>
        `;

        carouselContainer.innerHTML = carouselItemsHTML + controlsHTML;
    }

    function showProductListPage() {
        mainPage.classList.remove('hidden');
        detailPage.classList.add('hidden');
        startAutoPlay();
    }

    function showDetailPage(productId) {
        // Mencari dari "allProducts" agar halaman detail tetap berfungsi untuk semua item
        const product = allProducts.find(p => p.id === productId);
        if (!product) return;
        
        stopAutoPlay();

        document.getElementById('detail-image').src = product.imageUrl;
        document.getElementById('detail-name').textContent = product.name;
        document.getElementById('detail-category').textContent = product.category;
        document.getElementById('detail-price').textContent = `Rp ${product.price}`;
        document.getElementById('detail-description').textContent = product.description;

        mainPage.classList.add('hidden');
        detailPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    }

    async function downloadImage() {
        const imageUrl = document.getElementById('detail-image').src;
        const imageName = document.getElementById('detail-name').textContent.replace(/\s+/g, '-').toLowerCase() + '.jpg';
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = imageName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Gagal mengunduh gambar:', error);
            alert('Maaf, gambar gagal diunduh.');
        }
    }

    function handleSearch(event) {
        if (event.key === 'Enter') {
            const query = searchInput.value.trim().toLowerCase();
            if (query === "") return;
            const foundProduct = allProducts.find(p => p.name.toLowerCase().includes(query));
            if (foundProduct) {
                showDetailPage(foundProduct.id);
                searchInput.value = '';
            } else {
                searchInput.value = 'Pencarian tidak ditemukan';
            }
        }
    }

    // =======================
    //     LOGIKA CAROUSEL
    // =======================
    let items, dots, prevButton, nextButton, dotsContainer;
    let currentIndex = 0;
    let intervalId = null;
    let touchStartX = 0;
    let touchEndX = 0;
    let totalItems = sliderProducts.length;

    function setupCarouselElements() {
        items = document.querySelectorAll('.carousel-item');
        dots = document.querySelectorAll('.carousel-dot');
        prevButton = document.getElementById('prev-button');
        nextButton = document.getElementById('next-button');
        dotsContainer = document.getElementById('carousel-dots-container');
        totalItems = items.length;
    }

    function showSlide(index) {
        if (totalItems === 0) return;
        const newIndex = (index + totalItems) % totalItems;
        items.forEach(item => item.classList.add('hidden'));
        items[newIndex].classList.remove('hidden');
        dots.forEach(dot => {
            dot.classList.remove('active', 'bg-gray-800');
            dot.classList.add('bg-white/50');
        });
        dots[newIndex].classList.add('active', 'bg-gray-800');
        dots[newIndex].classList.remove('bg-white/50');
        currentIndex = newIndex;
    }

    function nextSlide() { showSlide(currentIndex + 1); }
    function prevSlide() { showSlide(currentIndex - 1); }

    function startAutoPlay() {
        if (totalItems <= 1) return;
        const intervalTime = parseInt(carouselContainer.parentElement.dataset.interval, 10) || 3000;
        if (intervalId) clearInterval(intervalId);
        intervalId = setInterval(nextSlide, intervalTime);
    }

    function stopAutoPlay() { clearInterval(intervalId); }

    function addCarouselListeners() {
        if (totalItems <= 1) {
            if(prevButton) prevButton.style.display = 'none';
            if(nextButton) nextButton.style.display = 'none';
            if(dotsContainer) dotsContainer.style.display = 'none';
            return;
        }

        prevButton.addEventListener('click', (e) => { e.stopPropagation(); prevSlide(); stopAutoPlay(); startAutoPlay(); });
        nextButton.addEventListener('click', (e) => { e.stopPropagation(); nextSlide(); stopAutoPlay(); startAutoPlay(); });
        
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                
                dotsContainer.classList.add('opacity-0', 'scale-90');
                
                const slideIndex = parseInt(dot.dataset.slideTo, 10);
                showSlide(slideIndex);
                stopAutoPlay();
                startAutoPlay();

                setTimeout(() => {
                    dotsContainer.classList.remove('opacity-0', 'scale-90');
                }, 400);
            });
        });

        items.forEach(item => {
            const image = item.querySelector('.carousel-image');
            const overlay = item.querySelector('.carousel-overlay');

            item.addEventListener('mouseenter', () => {
                stopAutoPlay();
                image.classList.add('blurred');
                overlay.classList.add('visible');
            });

            item.addEventListener('mouseleave', () => {
                image.classList.remove('blurred');
                overlay.classList.remove('visible');
                startAutoPlay();
            });

            item.addEventListener('click', (event) => {
                if (event.target.closest('.details-button')) {
                    const productId = item.dataset.productId;
                    showDetailPage(productId);
                }
            });
        });

        carouselContainer.addEventListener('touchstart', e => { 
            if(e.target.closest('.details-button')) return;
            touchStartX = e.changedTouches[0].screenX; 
            stopAutoPlay(); 
        });
        carouselContainer.addEventListener('touchend', e => { 
            if(e.target.closest('.details-button')) return;
            touchEndX = e.changedTouches[0].screenX; 
            handleSwipe();
        });
    }

    function handleSwipe() {
        if (totalItems <= 1) return;
        if (touchEndX < touchStartX - 50) nextSlide();
        if (touchEndX > touchStartX + 50) prevSlide();
    }

    // =======================
    //   EVENT LISTENERS UMUM
    // =======================
    function addGeneralListeners() {
        backButton.addEventListener('click', showProductListPage);
        downloadButton.addEventListener('click', downloadImage);
        searchInput.addEventListener('keyup', handleSearch);
        searchInput.addEventListener('focus', () => {
            if (searchInput.value === 'Pencarian tidak ditemukan') {
                searchInput.value = '';
            }
        });

        productListContainer.addEventListener('mouseover', (event) => {
            const link = event.target.closest('.product-link');
            if (!link) return;
            const image = link.querySelector('.carousel-image');
            const overlay = link.querySelector('.carousel-overlay');
            if (image) image.classList.add('blurred');
            if (overlay) overlay.classList.add('visible');
        });

        productListContainer.addEventListener('mouseout', (event) => {
            const link = event.target.closest('.product-link');
            if (!link) return;
            const image = link.querySelector('.carousel-image');
            const overlay = link.querySelector('.carousel-overlay');
            if (image) image.classList.remove('blurred');
            if (overlay) overlay.classList.remove('visible');
        });
        
        productListContainer.addEventListener('click', function(event) {
            const detailsButton = event.target.closest('.details-button');
            if (detailsButton) {
                const link = detailsButton.closest('.product-link');
                if (link) {
                    event.preventDefault();
                    const productId = link.dataset.productId;
                    showDetailPage(productId);
                }
            }
        });
    }

    // =======================
    //       INISIALISASI
    // =======================
    function init() {
        renderProductList();
        renderCarousel();
        setupCarouselElements();
        addCarouselListeners();
        addGeneralListeners();
        startAutoPlay();
    }

    init();
});
