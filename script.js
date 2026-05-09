document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Dictionary
    const i18n = {
        uz: {
            nav_home: "Bosh sahifa", nav_services: "Xizmatlar", nav_portfolio: "Portfolio", nav_skills: "Xususiyatlar", nav_contact: "Bog'lanish",
            hero_tag: "Cinematic Videography", hero_title_1: "Salom, men", btn_portfolio: "Portfolio", btn_contact: "Bog'lanish",
            stat_age: "Yosh", stat_exp: "Tajriba (oy)", stat_tech: "Montaj Tech", stat_cine: "Cinematic",
            ser_tag: "Nimalar qila olaman?", ser_title: "Professional Xizmatlar",
            ser_1_t: "Reels tayyorlash", ser_1_d: "Instagram va TikTok uchun trend darajasidagi, yuqori sifatli reels videolar.",
            ser_2_t: "Video montaj", ser_2_d: "Kreativ o'tishlar, silliq montaj va dinamik sound design.",
            ser_3_t: "Cinematic video", ser_3_d: "Sizning mahsulotingiz yoki xizmatingiz uchun professional qisqa metrajli videolar.",
            port_tag: "Konsept Loyihalar", port_title: "Ijodiy Galereya",
            port_1_t: "Urban Vibe", port_1_d: "REELS / TUNGI SHAHAR",
            port_2_t: "Travel Intro", port_2_d: "MONTAGE / SAYOHAT",
            port_3_t: "Product AD", port_3_d: "REKLAMA / CINEMATIC",
            port_next_t: "Sizning loyihangiz", port_next_d: "BIZ BIRGALIKDA YARATAMIZ",
            skill_tag: "Texnologiyalar", skill_title: "Nega men bilan ishlash kerak?", 
            skill_desc: "Men Contact School zamonaviy kasblar maktabining mobilografiya yo'nalishi bitiruvchisiman. Faqat telefon orqali professional kamera darajasidagi videolarni yarata olaman.",
            proc_tag: "Ish jarayoni", proc_title: "Sifat qanday yaratiladi?",
            proc_1_t: "G'oya va Ssenariy", proc_1_d: "Har bir video uchun maxsus g'oya va trendga mos ssenariy ishlab chiqaman.",
            proc_2_t: "Professional Tasvir", proc_2_d: "Smartfon yordamida eng yuqori sifatli (4K) tasvirlarni cinematic uslubda olaman.",
            proc_3_t: "Kreativ Montaj", proc_3_d: "Ranglar bilan ishlash, sound design va dinamik montaj bilan videoni yakunlayman.",
            cont_tag: "Hamkorlik", cont_title: "Bog'lanish uchun", cont_phone: "TELEFON", cont_sub: "G'oya bormi?",
            cont_desc: "Keling, birgalikda yangi tarix yaratamiz. Hozircha barcha ishlar mualliflik loyihalari, lekin siz birinchi hamkor bo'lishingiz mumkin. Tezroq bog'laning!",
            cont_btn: "HAMKORLIKNI BOSHLASH", footer: "© 2026 Shodiyor Rizayev | Mobile Videographer. Barcha huquqlar himoyalangan.",
            typing: "15 yoshli mobilograf va videomaker",
            cont_first: "Siz mening birinchi mijozim bo'lishingiz mumkin!"
        },
        ru: {
            nav_home: "Главная", nav_services: "Услуги", nav_portfolio: "Портфолио", nav_skills: "Особенности", nav_contact: "Контакты",
            hero_tag: "Кинематографичная Видеосъемка", hero_title_1: "Привет, я", btn_portfolio: "Портфолио", btn_contact: "Связаться",
            stat_age: "Лет", stat_exp: "Опыт (мес)", stat_tech: "Монтаж Tech", stat_cine: "Cinematic",
            ser_tag: "Что я могу?", ser_title: "Профессиональные Услуги",
            ser_1_t: "Создание Reels", ser_1_d: "Трендовые, высококачественные Reels для Instagram и TikTok.",
            ser_2_t: "Видео монтаж", ser_2_d: "Креативные переходы, плавный монтаж и саунд-дизайн.",
            ser_3_t: "Кино-видео", ser_3_d: "Профессиональные короткометражные видео для вашего продукта или услуги.",
            port_tag: "Концепт Проекты", port_title: "Творческая Галерея",
            port_1_t: "Urban Vibe", port_1_d: "REELS / НОЧНОЙ ГОРОД",
            port_2_t: "Travel Intro", port_2_d: "МОНТАЖ / ПУТЕШЕСТВИЕ",
            port_3_t: "Product AD", port_3_d: "РЕКЛАМА / CINEMATIC",
            port_next_t: "Ваш проект", port_next_d: "МЫ СОЗДАДИМ ЕГО ВМЕСТЕ",
            skill_tag: "Технологии", skill_title: "Почему именно я?", 
            skill_desc: "Я являюсь выпускником направления мобилографии Contact School. Создаю видео профессионального уровня, используя только телефон.",
            proc_tag: "Процесс работы", proc_title: "Как создается качество?",
            proc_1_t: "Идея и Сценарий", proc_1_d: "Разрабатываю уникальную идею и сценарий, подходящий под современные тренды.",
            proc_2_t: "Проф. Съемка", proc_2_d: "Снимаю на смартфон в высочайшем качестве (4K).",
            proc_3_t: "Креативный Монтаж", proc_3_d: "Завершаю видео цветокоррекцией и динамичным монтажом.",
            cont_tag: "Сотрудничество", cont_title: "Контакты", cont_phone: "ТЕЛЕФОН", cont_sub: "Есть идея?",
            cont_desc: "Давайте создадим историю вместе. Пока что все работы авторские, но вы можете стать первым партнером. Свяжитесь быстрее!",
            cont_btn: "НАЧАТЬ СОТРУДНИЧЕСТВО", footer: "© 2026 Шодиёр Ризаев | Мобильный Видеограф. Все права защищены.",
            typing: "15-летний мобилограф и видеомейкер",
            cont_first: "Вы можете стать моим первым клиентом!"
        }
    };

    let currentLang = localStorage.getItem('lang') || 'uz';
    const typingElement = document.getElementById('typing-text');
    let typingIndex = 0;

    function typeEffect() {
        const text = i18n[currentLang].typing;
        if (typingIndex <= text.length) {
            typingElement.textContent = text.slice(0, typingIndex);
            typingIndex++;
            setTimeout(typeEffect, 60);
        }
    }

    window.setLang = (lang) => {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18n[lang][key]) el.textContent = i18n[lang][key];
        });
        document.getElementById('footer-copy').textContent = i18n[lang].footer;
        
        // Update Buttons
        document.getElementById('btn-uz').classList.toggle('active', lang === 'uz');
        document.getElementById('btn-ru').classList.toggle('active', lang === 'ru');

        // Restart typing
        typingIndex = 0;
        typeEffect();
    };

    // Initial Load
    setLang(currentLang);

    // 2. Custom Cursor
    const cursor = document.getElementById('cursor');
    const cursorBlur = document.getElementById('cursor-blur');
    let mouseX = 0, mouseY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animate() {
        let currentX = parseFloat(cursorBlur.style.left) || 0;
        let currentY = parseFloat(cursorBlur.style.top) || 0;
        cursorBlur.style.left = currentX + (mouseX - currentX) * 0.1 + 'px';
        cursorBlur.style.top = currentY + (mouseY - currentY) * 0.1 + 'px';
        requestAnimationFrame(animate);
    }
    animate();

    // 3. Reveal on Scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.classList.contains('skill-fill')) {
                    entry.target.style.width = entry.target.getAttribute('data-width') + '%';
                }
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .skill-fill').forEach(el => observer.observe(el));

    // 4. Preloader - FORCE HIDE
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 500);
        }, 1000);
    });

    // Fallback if load event doesn't fire
    setTimeout(() => {
        if (preloader.style.display !== 'none') {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 500);
        }
    }, 3000);
});
