import axios from 'axios';

// تعريف الواجهات (Interfaces) لضمان دقة البيانات في TypeScript
interface PrayerTimings {
    Fajr: string;
    Sunrise: string;
    Dhuhr: string;
    Asr: string;
    Maghrib: string;
    Isha: string;
}

// دالة لجلب البيانات من الـ API
async function getPrayerTimes(city: string) {
    try {
        const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity`, {
            params: {
                city: city,
                country: 'SA', // المملكة العربية السعودية
                method: 4      // تقييم أم القرى
            }
        });

        const timings: PrayerTimings = response.data.data.timings;
        const date = response.data.data.date.readable;

        updateUI(city, date, timings);
    } catch (error) {
        console.error("خطأ في جلب البيانات:", error);
        alert("تعذر جلب مواقيت الصلاة، يرجى المحاولة لاحقاً.");
    }
}

// دالة لتحديث واجهة المستخدم (DOM)
function updateUI(city: string, date: string, timings: PrayerTimings) {
    // تحديث اسم المدينة والتاريخ
    const cityElement = document.getElementById('city-name');
    const dateElement = document.querySelector('.date');
    
    if (cityElement) cityElement.textContent = translateCity(city);
    if (dateElement) dateElement.textContent = date;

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
        
        if (label && labels[label as keyof typeof labels] && timeElement) {
            timeElement.textContent = labels[label as keyof typeof labels];
        }
    });
}

// دالة بسيطة لترجمة أسماء المدن للعرض
function translateCity(city: string): string {
    const names: Record<string, string> = {
        'Riyadh': 'الرياض',
        'Makkah': 'مكة المكرمة',
        'Dammam': 'الدمام'
    };
    return names[city] || city;
}

// الاستماع لتغيير المدينة في القائمة المنسدلة
const selector = document.querySelector('.city-selector') as HTMLSelectElement;
selector?.addEventListener('change', (e) => {
    const target = e.target as HTMLSelectElement;
    getPrayerTimes(target.value);
});

// تشغيل جلب البيانات لأول مرة عند تحميل الصفحة
getPrayerTimes('Riyadh');