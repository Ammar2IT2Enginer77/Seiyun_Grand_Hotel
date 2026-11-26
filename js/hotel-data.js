// قاعدة البيانات الافتراضية لمشروع فندق Seiyun Grand Hotel (محاكاة لكلاسات Java: Room, Addon, Hotel)

const DEFAULT_ROOMS = [
    {
        roomNumber: 101,
        type: "غرفة مفردة (Single)",
        category: "single",
        price: 80,
        isBooked: false,
        guestName: "",
        nights: 0,
        addons: [],
        description: "غرفة أنيقة بإطلالة هادئة على مدينة سيئون، مجهزة بسرير مريح وإنترنت فائق السرعة وتكييف مركزي.",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80"
    },
    {
        roomNumber: 102,
        type: "غرفة مزدوجة (Double)",
        category: "double",
        price: 130,
        isBooked: false,
        guestName: "",
        nights: 0,
        addons: [],
        description: "غرفة واسعة بسريرين فاخرين، مناسبة لرجال الأعمال والعائلات الصغيرة مع شاشة ذكية وركن ضيافة.",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80"
    },
    {
        roomNumber: 201,
        type: "جناح ملكي (Royal Suite)",
        category: "suite",
        price: 250,
        isBooked: false,
        guestName: "",
        nights: 0,
        addons: [],
        description: "جناح فندقي متكامل بصالة استقبال خاصة، شرفة بانورامية، وحمام رخامي فاخر بأعلى معايير الخصوصية.",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
    },
    {
        roomNumber: 202,
        type: "جناح تنفيذي (Executive Suite)",
        category: "suite",
        price: 210,
        isBooked: true,
        guestName: "سالم باوزير",
        nights: 2,
        addons: ["pool", "breakfast"],
        description: "تصميم عصري يجمع بين الراحة والفخامة مع مكتب عمل متكامل وإطلالة مميزة على المسبح.",
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80"
    }
];

const DEFAULT_ADDONS = [
    {
        id: "pool",
        name: "المسبح الأولمبي (Olympic Pool)",
        price: 25,
        perNight: true,
        description: "دخول غير محدود للمسبح الأولمبي المكشوف مع جلسات استرخاء وخدمة مشروبات منعشة.",
        image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "jacuzzi",
        name: "الجاكوزي الحراري (Luxury Jacuzzi)",
        price: 35,
        perNight: true,
        description: "جلسات استشفاء مائي دافئة في جناح الجاكوزي الخاص لتجديد النشاط والحيوية.",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "breakfast",
        name: "بوفيه إفطار حضرمي وعالمي",
        price: 15,
        perNight: true,
        description: "تشكيلة غنية من المأكولات الحضرمية الأصيلة والإفطار العالمي الطازج يومياً.",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80"
    },
    {
        id: "spa",
        name: "نادي السبا والمساج (VIP Spa)",
        price: 50,
        perNight: false,
        description: "جلسة مساج استرخائي متكاملة بالزيوت العطرية الطبيعية على أيدي مختصين.",
        image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80"
    }
];

function getRooms() {
    const saved = localStorage.getItem("sgh_rooms");
    if (!saved) {
        localStorage.setItem("sgh_rooms", JSON.stringify(DEFAULT_ROOMS));
        return DEFAULT_ROOMS;
    }
    return JSON.parse(saved);
}

function saveRooms(rooms) {
    localStorage.setItem("sgh_rooms", JSON.stringify(rooms));
}

function getAddons() {
    const saved = localStorage.getItem("sgh_addons");
    if (!saved) {
        localStorage.setItem("sgh_addons", JSON.stringify(DEFAULT_ADDONS));
        return DEFAULT_ADDONS;
    }
    return JSON.parse(saved);
}

function saveAddons(addons) {
    localStorage.setItem("sgh_addons", JSON.stringify(addons));
}

function toggleMobileMenu() {
    const nav = document.getElementById("navLinks");
    if (nav) nav.classList.toggle("open");
}
