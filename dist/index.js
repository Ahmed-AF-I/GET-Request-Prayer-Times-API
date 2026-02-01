import axios from 'axios';
// دالة لجلب البيانات من الـ API
async function getPrayerTimes(city) {
    try {
        const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity`, {
            params: {
                city: city,
                country: 'SA', // المملكة العربية السعودية
                method: 4 // تقييم أم القرى
            }
        });
        const timings = response.data.data.timings;
        const date = response.data.data.date.readable;
        updateUI(city, date, timings);
    }
    catch (error) {
        console.error("خطأ في جلب البيانات:", error);
        alert("تعذر جلب مواقيت الصلاة، يرجى المحاولة لاحقاً.");
    }
}
// دالة لتحديث واجهة المستخدم (DOM)
function updateUI(city, date, timings) {
    // تحديث اسم المدينة والتاريخ
    const cityElement = document.getElementById('city-name');
    const dateElement = document.querySelector('.date');
    if (cityElement)
        cityElement.textContent = translateCity(city);
    if (dateElement)
        dateElement.textContent = date;
    // تحديث الأوقات في البطاقات
    const labels = {
        'الفجر': timings.Fajr,
        'الشروق': timings.Sunrise,
        'الظهر': timings.Dhuhr,
        'العصر': timings.Asr,
        'المغرب': timings.Maghrib,
        'العشاء': timings.Isha
    };
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        const label = card.querySelector('.label')?.textContent;
        const timeElement = card.querySelector('.time');
        if (label && labels[label] && timeElement) {
            timeElement.textContent = labels[label];
        }
    });
}
// دالة بسيطة لترجمة أسماء المدن للعرض
function translateCity(city) {
    const names = {
        'Riyadh': 'الرياض',
        'Makkah': 'مكة المكرمة',
        'Dammam': 'الدمام'
    };
    return names[city] || city;
}
// الاستماع لتغيير المدينة في القائمة المنسدلة
const selector = document.querySelector('.city-selector');
selector?.addEventListener('change', (e) => {
    const target = e.target;
    getPrayerTimes(target.value);
});
// تشغيل جلب البيانات لأول مرة عند تحميل الصفحة
getPrayerTimes('Riyadh');
//# sourceMappingURL=index.js.map