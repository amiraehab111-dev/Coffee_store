   // التحكم في الشريط العلوي المتحرك
            const navbar = document.querySelector('.navbar');
            const menuToggle = document.getElementById('menuToggle');
            const navLinks = document.getElementById('navLinks');

            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });

            // فتح/إغلاق القائمة في الأجهزة المحمولة
            menuToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                menuToggle.innerHTML = navLinks.classList.contains('active')
                    ? '<i class="fas fa-times"></i>'
                    : '<i class="fas fa-bars"></i>';
            });

            // إغلاق القائمة عند النقر على رابط
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });

            // التحكم في شريط آراء العملاء المنزلق
            const testimonialTrack = document.getElementById('testimonialTrack');
            const sliderDots = document.querySelectorAll('.slider-dot');
            let currentSlide = 0;

            function updateSlider() {
                testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

                // تحديث النقاط النشطة
                sliderDots.forEach((dot, index) => {
                    if (index === currentSlide) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            }

            // إضافة حدث النقر للنقاط
            sliderDots.forEach(dot => {
                dot.addEventListener('click', () => {
                    currentSlide = parseInt(dot.getAttribute('data-index'));
                    updateSlider();
                });
            });

            // التمرير التلقائي للشريط
            setInterval(() => {
                currentSlide = (currentSlide + 1) % sliderDots.length;
                updateSlider();
            }, 5000);

            // تأثيرات الحركة عند التمرير
            const animateElements = document.querySelectorAll('.animate-on-scroll');

            function checkScroll() {
                animateElements.forEach(element => {
                    const elementPosition = element.getBoundingClientRect().top;
                    const screenPosition = window.innerHeight / 1.2;

                    if (elementPosition < screenPosition) {
                        element.classList.add('animated');
                    }
                });
            }

            window.addEventListener('scroll', checkScroll);
            window.addEventListener('load', checkScroll);

            // تحريك سلس للروابط
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();

                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;

                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // زر الطلب الآن
            document.querySelector('.order-btn').addEventListener('click', () => {
                alert('شكرًا لاهتمامك! سيتم توجيهك إلى صفحة الطلب قريبًا.');
            });
      

