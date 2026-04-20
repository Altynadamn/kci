// Translation object with Kazakh, Russian, and English
const translations = {
    kk: {
        // Navigation
        nav_home: 'Басты бет',
        nav_about: 'Компания туралы',
        nav_equipment: 'Жабдықтар',
        nav_products: 'Өнімдер',
        nav_plans: 'Жоспарлар',
        nav_contact: 'Байланыс',

        // Hero
        hero_title: 'Микроторба және оптикалық кабель өндіретін зауыт',
        hero_subtitle: 'Сенімді коммуникациялар үшін озық технологиялар',
        btn_explore: 'Толығырақ біліңіз',

        // About
        about_title: 'KCI компаниясы туралы',
        about_desc: 'Кабель өндіру зауытында сапалы микроторба және оптикалық кабельдерін шығару бойынша толық цикл өндіріс орнатылған. Зауыттың жабдығы телекоммуникация саласындағы инновациялық шешімдерді іске асыруға мүмкіндік береді.',
        stat_fullcycle: 'Өндірістің толық циклі',
        stat_products: 'Негізгі өнімдер',
        stat_quality: 'Сапа контролі',

        // Equipment
        equipment_title: 'Кабель зауытының жабдығы',
        equipment_desc: 'Кабель өндіру зауытында өндіріс параметрлерінің бағдарламалық басқарылымы бар автоматты жабдықталған сызықтарымен толық цикл өндіріс орнатылған.',
        equip1_title: 'Siemens автоматизациясы',
        equip1_desc: 'Жабдықтардың компонент негізі озық ұлттық автоматика тіміршілерінен тұрады',
        equip2_title: 'Bosch компоненттері',
        equip2_desc: 'Сенімді өндіріс үшін жоғары өнімді жабдық',
        equip3_title: 'ADVANTECH технологиясы',
        equip3_desc: 'Процестерді оңтайландыру үшін заманауи технологиялық шешімдер',
        equip4_title: 'Panasonic жүйелері',
        equip4_desc: 'Өндіріс басқарудың біріктірілген жүйелері',
        equip5_title: 'Kaidemac экструзиясы',
        equip5_desc: 'Микроторба өндіріс деңгейінің диаметріне ±0.1 мм аралығында жылдам автоматталған экструзиялық сызықтарында. Толық цикл өндіріс.',
        equip6_title: 'Соңғы құрастыру',
        equip6_desc: 'Машиналардың соңғы құрастырылуы КНР-де орындалды',

        // Products
        products_title: 'Біздің өнімдер',
        product1_title: 'KCI микроторбалары',
        product1_desc: 'Талшықты қорғау және төлеу үшін жоғары өнімді микроторбалар. Сенімді экрандау және құрылым кезінде икемділік қамтамасыз етіңіз. Kaidemac өндіруінің жылдам автоматталған экструзиялық сызықтарында өндіріледі, диаметріне ±0.1 мм ауытқуымен.',
        product2_title: 'Микроторба пакеттері',
        product2_desc: 'Көптөлік волокон жүйелері үшін ықшам микроторба пакеттері. Максималды ығыстыру тығындығы және сенімділік үшін оңтайландырылған. 4 және 6 микроторбаларға арналған ұсақ пакеттердің өндіріліп, арнайы құрал қолданылатындығы.',
        product3_title: 'KCI оптикалық кабелі',
        product3_desc: 'Ұзақ қашықтықтар үшін толық функциялық оптикалық кабельдер. Механикалық зақымдалудан және ағымдық ынамсыздықтан қорғаудың сұйы. ADSS түрлері және тік құрылымы дәлелі жүйелер.',
        feature_durable: 'Жоғары беріктігі',
        feature_precise: 'Дәл өлшемдер (±0.1 мм)',
        feature_certified: 'Сертификатталған өнімдер',
        feature_compact: 'Ықшам дизайн',
        feature_multicore: 'Көптөлік волокон жүйелері',
        feature_reliable: 'Ынамды сенімділік',
        feature_longdist: 'Ұзақ қашықтықтар үшін',
        feature_protected: 'Қорғалған кабельдер',
        feature_robust: 'Ықпалға төзімді',

        // Specifications
        specs_title: 'Өндіріс технициялық сипаттамалары',
        spec_speed: 'Торба өндіріс жылдамдығы:',
        spec_package: 'Пакет диаметрі:',
        spec_production: 'Пакеттер өндіріліп:',
        spec_sync: 'Синхронизация:',

        // Plans
        plans_title: 'Дамыту жоспарлары',
        plan1_title: 'Белгілеудің автоматизациясы',
        plan1_desc: 'Белгілеудің құйытпы мәтіндерімен балау орындарын арттыру қажет. Екі ішімдіктің сатып алуы жоспарланған: белінің түсінік үшін бір түрі, қара мұнай мәтіндері үшін екінші түрі. Белгілеу төленіш де, кабельдің де орындалуы мүмкін.',
        plan2_title: 'Номенклатураның кеңейтілуі',
        plan2_desc: 'Өндіріліп отырған кабельдердің номенклатурасын кеңейту және өз-өзіне тіреуі кабельдері ADSS түрінің шығарылуы үшін. Жіптер құйылуы үшін жабдықтарының және күшейтілген құрылымдарының өндіруінің жабдығын сатып алу жоспарланған.',
        plan3_title: 'Өндіріліктіліктің арттырылуы',
        plan3_desc: 'Микроторба бойынша өндіру деңгейін арттыру және сәйкесінше төлеуді пакеттер өндіруінің мүмкіндіктерін арттыру үшін. Микроторба өндіру сызығының қосымша жүрусін сатып алуға міндеттеме жасалуы жоспарланған. Жаңа түрі 14 мм диаметрлі төлеулерді 80 м/мин жылдамдығымен шығаруға мүмкіндік береді, бұл төлеуді 7-ге дейін микроторба өндіру пакеттерінің синхронизациясын қамтамасыз етеді.',
        plan4_title: 'Ұсақ пакеттер өндіруі',
        plan4_desc: '4 және 6 микроторбаларға арналған ұсақ пакеттер өндіру үшін пакетке ауыстыру сызығы үшін құралы сатып алуы қажет.',
        plan5_title: 'Өнім ассортиментінің кеңейтілуі',
        plan5_desc: 'Өндіріліп отырған өнім ассортиментінің кеңейтілуі үшін төлеу тамшы суару сызықтарын өндіру үшін автоматталған сызықтарын сатып алуы қажет, 260 м/мин дейін өндіру деңгейімен. Сондай-ақ 16-32 мм диаметрлі гофрирленген қабарға төлеу сызықтарын өндіру үшін автоматталған сызықтар.',
        plan6_title: 'Сертификациялық сынау',
        plan6_desc: 'Өндіріліп отырған өнімнің есептік техникалық сипаттамаларының сәйкеслігін тексеру үшін сынау орнатулары мен зертхана жабдығын сатып алу қажет. Микроторба және микрокабельдері ішіндік түрінің сынауын өткізу үшін төлеудің нақты жағдайларында өндіру сипаттамаларын тексеру үшін заманауи тест жолағын құру және жабдықтау қажет, сондай-ақ материалдарды және орындалушылар ісін сертификациялау.',

        // Contact
        contact_title: 'Байланыс',
        contact_email: 'Электрондық пошта',
        contact_phone: 'Телефон',
        contact_website: 'Веб-сайт',
        contact_message: 'Назарыңызға рахмет!',
        contact_message2: 'Біз ынамдастыруға құмарлап, сіздің сұрақтарыңызға жауап беруге дайын.',

        // Footer
        footer_rights: 'Барлық құқықтары сақталды.'
    },
    ru: {
        // Navigation
        nav_home: 'Главная',
        nav_about: 'О компании',
        nav_equipment: 'Оборудование',
        nav_products: 'Продукция',
        nav_plans: 'Планы',
        nav_contact: 'Контакты',

        // Hero
        hero_title: 'Завод по производству микротрубок и оптических кабелей',
        hero_subtitle: 'Передовые технологии для надежных коммуникаций',
        btn_explore: 'Узнать больше',

        // About
        about_title: 'О компании KCI',
        about_desc: 'На заводе кабельной продукции развернуто производство полного цикла по выпуску качественной микротрубки и оптических кабелей. Оборудование кабельного завода позволяет реализовать инновационные решения в области телекоммуникаций.',
        stat_fullcycle: 'Полный цикл производства',
        stat_products: 'Основных продуктов',
        stat_quality: 'Контроль качества',

        // Equipment
        equipment_title: 'Оборудование кабельного завода',
        equipment_desc: 'На заводе кабельной продукции развернуто производство полного цикла с использованием автоматизированных линий с программным управлением параметров производства.',
        equip1_title: 'Siemens Automation',
        equip1_desc: 'Компонентная база оборудования состоит из ведущих мировых поставщиков автоматики',
        equip2_title: 'Bosch Components',
        equip2_desc: 'Высокопроизводительное оборудование для надежного производства',
        equip3_title: 'ADVANTECH Technology',
        equip3_desc: 'Современные технологические решения для оптимизации процессов',
        equip4_title: 'Panasonic Systems',
        equip4_desc: 'Интегрированные системы управления производством',
        equip5_title: 'Kaidemac Extrusion',
        equip5_desc: 'Производство микротрубок на скоростных автоматизированных экструзионных линиях. Выпуск трубки с допуском по диаметру ±0.1 мм',
        equip6_title: 'Final Assembly',
        equip6_desc: 'Финальная сборка машин произведено в КНР',

        // Products
        products_title: 'Наша продукция',
        product1_title: 'Микротрубки KCI',
        product1_desc: 'Высокопроизводительные микротрубки для защиты и прокладки волокна. Обеспечивают надежное экранирование и гибкость при монтаже. Выпускаются на скоростных автоматизированных экструзионных линиях производства Kaidemac с допуском по диаметру ±0.1 мм.',
        product2_title: 'Пакеты микротрубок',
        product2_desc: 'Компактные пакеты микротрубок для многоволоконных систем. Оптимизированы для максимальной плотности укладки и надежности. Производство плоских пакетов на 4 и 6 микротрубок с использованием специального инструмента.',
        product3_title: 'Оптический кабель KCI',
        product3_desc: 'Полнофункциональные оптические кабели для дальних расстояний. Оборудованы защитой от механических повреждений и погодных условий. Типы ADSS и одностоечные конструкции для архиватных нитей.',
        feature_durable: 'Высокая прочность',
        feature_precise: 'Точные размеры (±0.1 мм)',
        feature_certified: 'Сертифицированная продукция',
        feature_compact: 'Компактный дизайн',
        feature_multicore: 'Многоволоконные системы',
        feature_reliable: 'Повышенная надежность',
        feature_longdist: 'Для дальних расстояний',
        feature_protected: 'Защищенные кабели',
        feature_robust: 'Стойкость к воздействиям',

        // Specifications
        specs_title: 'Технические характеристики производства',
        spec_speed: 'Скорость производства трубки:',
        spec_package: 'Диаметр пакета:',
        spec_production: 'Производство пакетов:',
        spec_sync: 'Синхронизация:',

        // Plans
        plans_title: 'Планы по развитию',
        plan1_title: 'Автоматизация маркировки',
        plan1_desc: 'Необходимо дооснастить линии струйными принтерами для нанесения маркировки. Планируется закупка двух комплектов: один для маркировки белой краской, второй для нанесения маркировки черными чернилами. Маркировка может наноситься как на трубке, так и на кабеле.',
        plan2_title: 'Расширение номенклатуры',
        plan2_desc: 'Для расширения номенклатуры производимых кабелей и выпуска самонесущих кабелей типа ADSS. Планируется закупка оборудования для армировки нитей и производства усиленных конструкций.',
        plan3_title: 'Повышение производительности',
        plan3_desc: 'Для увеличения производительности по микротрубке и соответственно возможностям производства пакетов с большим числом трубок. Планируется заключить контракт на поставку дополнительной линии производства микротрубок. Новая линия позволит выпускать трубки диаметром 14 мм со скоростью 80 м/мин, что обеспечит синхронизацию производительности пакетов с числом трубок до 7.',
        plan4_title: 'Производство плоских пакетов',
        plan4_desc: 'Для производства плоских пакетов на 4 и 6 микротрубок предлагается закупить инструмент для линии наложения обойки пакета.',
        plan5_title: 'Расширение ассортимента продукции',
        plan5_desc: 'Расширения ассортимента выпускаемой продукции предлагается закупить автоматизированные линии для производства трубок капельного орошения производства производительностью до 260 м/мин. Также автоматизированные линии для производства гофрированных одностенных труб диаметром 16-32 мм.',
        plan6_title: 'Сертификационные испытания',
        plan6_desc: 'Для проверки соответствия выпускаемой продукции расчётным техническим характеристикам необходимо закупить испытательные установки и лабораторное оборудование. Для проведения сертификационных испытаний на задувку микротрубок и микрокабелей необходимо построить и оснащение современного тестового трека для проверки характеристик задувки кабелей в реальных условиях прокладки, а также сертификация материалов и исполнителей работ.',

        // Contact
        contact_title: 'Контакты',
        contact_email: 'Email',
        contact_phone: 'Телефон',
        contact_website: 'Веб-сайт',
        contact_message: 'Спасибо за внимание!',
        contact_message2: 'Мы рады сотрудничеству и готовы ответить на ваши вопросы.',

        // Footer
        footer_rights: 'Все права защищены.'
    },
    en: {
        // Navigation
        nav_home: 'Home',
        nav_about: 'About',
        nav_equipment: 'Equipment',
        nav_products: 'Products',
        nav_plans: 'Plans',
        nav_contact: 'Contact',

        // Hero
        hero_title: 'Micro-tube and Optical Cable Manufacturing Plant',
        hero_subtitle: 'Advanced technologies for reliable communications',
        btn_explore: 'Learn more',

        // About
        about_title: 'About KCI',
        about_desc: 'At our cable production facility, we have established full-cycle production of high-quality micro-tubes and optical cables. Our plant equipment enables us to implement innovative solutions in the telecommunications field.',
        stat_fullcycle: 'Full cycle production',
        stat_products: 'Main products',
        stat_quality: 'Quality control',

        // Equipment
        equipment_title: 'Cable Plant Equipment',
        equipment_desc: 'The cable production facility operates full-cycle production with automated production lines featuring programmatic control of production parameters.',
        equip1_title: 'Siemens Automation',
        equip1_desc: 'Equipment component base consists of leading global automation suppliers',
        equip2_title: 'Bosch Components',
        equip2_desc: 'High-performance equipment for reliable production',
        equip3_title: 'ADVANTECH Technology',
        equip3_desc: 'Modern technological solutions for process optimization',
        equip4_title: 'Panasonic Systems',
        equip4_desc: 'Integrated production management systems',
        equip5_title: 'Kaidemac Extrusion',
        equip5_desc: 'Micro-tube production on high-speed automated extrusion lines. Tube production with diameter tolerance of ±0.1 mm',
        equip6_title: 'Final Assembly',
        equip6_desc: 'Final machine assembly produced in China',

        // Products
        products_title: 'Our Products',
        product1_title: 'KCI Micro-tubes',
        product1_desc: 'High-performance micro-tubes for fiber protection and installation. Provide reliable shielding and flexibility during mounting. Manufactured on high-speed automated extrusion lines of Kaidemac production with diameter tolerance of ±0.1 mm.',
        product2_title: 'Micro-tube packages',
        product2_desc: 'Compact micro-tube packages for multi-fiber systems. Optimized for maximum packing density and reliability. Production of flat packages for 4 and 6 micro-tubes using specialized tooling.',
        product3_title: 'KCI Optical Cable',
        product3_desc: 'Full-featured optical cables for long distances. Equipped with protection against mechanical damage and weather conditions. ADSS types and single-pole constructions for archival threads.',
        feature_durable: 'High durability',
        feature_precise: 'Precise dimensions (±0.1 mm)',
        feature_certified: 'Certified products',
        feature_compact: 'Compact design',
        feature_multicore: 'Multi-fiber systems',
        feature_reliable: 'Enhanced reliability',
        feature_longdist: 'For long distances',
        feature_protected: 'Protected cables',
        feature_robust: 'Weather resistance',

        // Specifications
        specs_title: 'Production Technical Specifications',
        spec_speed: 'Tube production speed:',
        spec_package: 'Package diameter:',
        spec_production: 'Package production:',
        spec_sync: 'Synchronization:',

        // Plans
        plans_title: 'Development Plans',
        plan1_title: 'Marking Automation',
        plan1_desc: 'Production lines need to be equipped with inkjet printers for marking application. Two sets are planned: one for white ink marking, second for black ink marking application. Marking can be applied to both tubes and cables.',
        plan2_title: 'Product Range Expansion',
        plan2_desc: 'To expand the range of produced cables and produce self-supporting ADSS type cables. Equipment is planned to be purchased for thread reinforcement and reinforced structure production.',
        plan3_title: 'Productivity Improvement',
        plan3_desc: 'To increase micro-tube productivity and accordingly the capabilities for producing packages with more tubes. It is planned to conclude a contract for the supply of an additional micro-tube production line. The new line will enable production of 14 mm diameter tubes at 80 m/min, ensuring synchronization of package production with up to 7 tubes.',
        plan4_title: 'Flat Package Production',
        plan4_desc: 'For production of flat packages for 4 and 6 micro-tubes, it is proposed to purchase tooling for the package wrapping line.',
        plan5_title: 'Product Assortment Expansion',
        plan5_desc: 'To expand the assortment of produced products, it is proposed to purchase automated lines for drip irrigation tube production with throughput up to 260 m/min. Also automated lines for production of corrugated single-wall tubes with diameter 16-32 mm.',
        plan6_title: 'Certification Testing',
        plan6_desc: 'To verify compliance of produced products with calculated technical specifications, testing equipment and laboratory devices need to be purchased. To conduct certification testing on micro-tube and micro-cable blowing, it is necessary to build and equip a modern test track for checking cable blowing characteristics under real laying conditions, as well as certification of materials and work executors.',

        // Contact
        contact_title: 'Contact Us',
        contact_email: 'Email',
        contact_phone: 'Phone',
        contact_website: 'Website',
        contact_message: 'Thank you for your attention!',
        contact_message2: 'We are happy to cooperate and ready to answer your questions.',

        // Footer
        footer_rights: 'All rights reserved.'
    }
};

// Current language
let currentLanguage = localStorage.getItem('language') || 'ru';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupLanguageSwitcher();
    updateLanguage(currentLanguage);
    setupScrollReveal();
    setupSmoothScroll();
});

// Mobile menu toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu on link click
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

// Language switcher setup
function setupLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            updateLanguage(lang);
            updateLanguageButtons(lang);
        });
    });
    // Set initial active button
    updateLanguageButtons(currentLanguage);
}

// Update language buttons active state
function updateLanguageButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
}

// Language switching
function updateLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);

    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// Smooth scroll for navigation
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 60; // navbar height
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Reveal on scroll animation
function setupScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and items
    document.querySelectorAll(
        '.product-card, .plan-item, .stat-card, .contact-item, .equipment-item'
    ).forEach(element => {
        observer.observe(element);
    });
}

// Add animation classes on page load
document.querySelectorAll('.product-card, .plan-item, .stat-card, .equipment-item').forEach((el, index) => {
    el.style.animationDelay = `${index * 0.1}s`;
});

// Keyboard shortcuts for language switching
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Shift + K for Kazakh
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'K') {
        updateLanguage('kk');
        updateLanguageButtons('kk');
    }
    // Ctrl/Cmd + Shift + R for Russian
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'R') {
        updateLanguage('ru');
        updateLanguageButtons('ru');
    }
    // Ctrl/Cmd + Shift + E for English
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'E') {
        updateLanguage('en');
        updateLanguageButtons('en');
    }
});

// Performance optimization: debounce scroll events
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Scroll animations here if needed
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });
