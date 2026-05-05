function filterEvents() {
    const nameInput = document.getElementById('eventSearch').value.toLowerCase();
    const catInput = document.getElementById('categoryFilter').value;
    const locInput = document.getElementById('locationFilter').value;
    const dateInput = document.getElementById('dateFilter').value;

    const eventItems = document.querySelectorAll('.event-item');

    eventItems.forEach(item => {
        const title = item.querySelector('h5').innerText.toLowerCase();
        const category = item.getAttribute('data-category');
        const location = item.getAttribute('data-location'); // سنضيف هذا الكلاس للـ HTML
        const date = item.getAttribute('data-date'); // سنضيف هذا الكلاس للـ HTML

        const matchesName = title.includes(nameInput);
        const matchesCat = catInput === 'all' || category === catInput;
        const matchesLoc = locInput === 'all' || location === locInput;
        const matchesDate = !dateInput || date === dateInput;

        if (matchesName && matchesCat && matchesLoc && matchesDate) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

// إضافة المستمعات (Listeners)
document.addEventListener('DOMContentLoaded', () => {
    ['eventSearch', 'categoryFilter', 'locationFilter', 'dateFilter'].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.addEventListener('input', filterEvents);
    });
});
document.addEventListener('DOMContentLoaded', function () {
    console.log("ملف الجافاسكربت جاهز!"); // تأكدي من ظهور هذه الرسالة في Console المتصفح

    // --- كود التحقق من نموذج الاتصال ---
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault(); 
            
            if (!contactForm.checkValidity()) {
                event.stopPropagation();
                contactForm.classList.add('was-validated');
            } else {
                contactForm.classList.add('d-none');
                successMsg.classList.remove('d-none');
            }
        }, false);
    }

    // --- كود الفلترة لصفحة الفعاليات ---
    function filterEvents() {
        const nameInput = document.getElementById('eventSearch')?.value.toLowerCase() || "";
        const catInput = document.getElementById('categoryFilter')?.value || "all";
        const locInput = document.getElementById('locationFilter')?.value || "all";
        const dateInput = document.getElementById('dateFilter')?.value || "";

        const eventItems = document.querySelectorAll('.event-item');

        eventItems.forEach(item => {
            const title = item.querySelector('h5')?.innerText.toLowerCase() || "";
            const category = item.getAttribute('data-category') || "";
            const location = item.getAttribute('data-location') || "";
            const date = item.getAttribute('data-date') || "";

            const matchesName = title.includes(nameInput);
            const matchesCat = (catInput === 'all' || category === catInput);
            const matchesLoc = (locInput === 'all' || location === locInput);
            const matchesDate = (!dateInput || date === dateInput);

            if (matchesName && matchesCat && matchesLoc && matchesDate) {
                item.style.setProperty('display', 'block', 'important');
            } else {
                item.style.setProperty('display', 'none', 'important');
            }
        });
    }

    // ربط الأحداث للفلاتر
    ['eventSearch', 'categoryFilter', 'locationFilter', 'dateFilter'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', filterEvents);
            element.addEventListener('change', filterEvents);
        }
    });
});