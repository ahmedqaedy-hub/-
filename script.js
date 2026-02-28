// تحميل السيارات من data.json أو localStorage
let cars = [];

async function loadCars() {
    try {
        // التحقق من وجود بيانات في localStorage
        const savedCars = localStorage.getItem('cars');
        if (savedCars) {
            cars = JSON.parse(savedCars);
            return cars;
        }

        // تحميل من data.json
        const response = await fetch('data.json');
        const data = await response.json();
        cars = data.cars;
        saveCarsToStorage();
        return cars;
    } catch (error) {
        console.error('خطأ في تحميل البيانات:', error);
        cars = [];
        return [];
    }
}

// حفظ البيانات في localStorage
function saveCarsToStorage() {
    localStorage.setItem('cars', JSON.stringify(cars));
}

// إضافة سيارة جديدة
function addCar(carData) {
    const newCar = {
        id: cars.length > 0 ? Math.max(...cars.map(c => c.id)) + 1 : 1,
        name: carData.name,
        price: parseInt(carData.price),
        year: parseInt(carData.year),
        color: carData.color,
        mileage: parseInt(carData.mileage),
        description: carData.description,
        image: carData.image || 'https://images.unsplash.com/photo-1553882900-d5160e3c3147?w=400&h=300&fit=crop'
    };

    cars.push(newCar);
    saveCarsToStorage();

    // عرض السيارات فقط إذا كان العنصر موجود
    if (document.getElementById('car-list')) {
        displayCars();
    }

    return newCar;
}

// حذف سيارة
function deleteCar(carId) {
    if (confirm('هل أنت متأكد من حذف هذه السيارة؟')) {
        cars = cars.filter(c => c.id !== carId);
        saveCarsToStorage();
        displayCars();
        showNotification('تم حذف السيارة بنجاح', 'success');
    }
}

// عرض إشعار
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#4caf50' : '#2196f3'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// عرض السيارات في قائمة
function displayCars() {
    const carList = document.getElementById('car-list');
    if (!carList) return;

    carList.innerHTML = '';
    if (cars.length === 0) {
        carList.innerHTML = '<p>لا توجد سيارات متاحة حالياً</p>';
        return;
    }

    cars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <h3>${car.name}</h3>
            <p><strong>السعر:</strong> ${car.price.toLocaleString()} ريال</p>
            <p><strong>السنة:</strong> ${car.year}</p>
            <p><strong>اللون:</strong> ${car.color}</p>
            <p><strong>المسافة المقطوعة:</strong> ${car.mileage} كم</p>
            <p>${car.description}</p>
            <div style="display: flex; gap: 10px;">
                <button onclick="buyNow(${car.id})" style="flex: 1;">شراء الآن</button>
                <button onclick="deleteCar(${car.id})" style="flex: 1; background: #ef4444; border: none; color: white; padding: 16px; border-radius: 8px; cursor: pointer; font-weight: 700; transition: all 0.3s ease;" onmouseover="this.style.background='#dc2626'" onmouseout="this.style.background='#ef4444'">حذف</button>
            </div>
        `;
        carList.appendChild(carCard);
    });
}

// وظيفة الشراء
function buyNow(carId) {
    const car = cars.find(c => c.id === carId);
    if (car) {
        alert(`تم تحديد السيارة: ${car.name}\nسيتم التواصل معك قريباً`);
        // يمكن إضافة نموذج للدفع هنا
    }
}

// وظيفة البحث
function searchCars() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const filtered = cars.filter(car => 
        car.name.includes(searchTerm) || 
        car.color.includes(searchTerm) ||
        car.description.includes(searchTerm)
    );
    
    const carList = document.getElementById('car-list');
    carList.innerHTML = '';
    
    if (filtered.length === 0) {
        carList.innerHTML = '<p>لم يتم العثور على سيارات</p>';
        return;
    }
    
    filtered.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <h3>${car.name}</h3>
            <p><strong>السعر:</strong> ${car.price.toLocaleString()} ريال</p>
            <p><strong>السنة:</strong> ${car.year}</p>
            <p><strong>اللون:</strong> ${car.color}</p>
            <p><strong>المسافة المقطوعة:</strong> ${car.mileage} كم</p>
            <p>${car.description}</p>
            <button onclick="buyNow(${car.id})">شراء الآن</button>
        `;
        carList.appendChild(carCard);
    });
}

// تصفية حسب السعر
function filterByPrice(maxPrice) {
    const filtered = cars.filter(car => car.price <= maxPrice);
    const carList = document.getElementById('car-list');
    carList.innerHTML = '';
    
    filtered.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <h3>${car.name}</h3>
            <p><strong>السعر:</strong> ${car.price.toLocaleString()} ريال</p>
            <p><strong>السنة:</strong> ${car.year}</p>
            <p><strong>اللون:</strong> ${car.color}</p>
            <p><strong>المسافة المقطوعة:</strong> ${car.mileage} كم</p>
            <p>${car.description}</p>
            <button onclick="buyNow(${car.id})">شراء الآن</button>
        `;
        carList.appendChild(carCard);
    });
}

// معالج نموذج البيع
function handleSellForm(event) {
    event.preventDefault();

    const carName = document.getElementById('car-name').value;
    const carPrice = document.getElementById('car-price').value;
    const carYear = document.getElementById('car-year').value;
    const carColor = document.getElementById('car-color')?.value || 'غير محدد';
    const carMileage = document.getElementById('car-mileage')?.value || '0';
    const carImage = document.getElementById('car-image')?.value || 'https://images.unsplash.com/photo-1553882900-d5160e3c3147?w=400&h=300&fit=crop';
    const carDescription = document.getElementById('car-description')?.value || 'سيارة جديدة';

    if (!carName || !carPrice || !carYear) {
        alert('الرجاء ملء جميع الحقول المطلوبة');
        return;
    }

    const newCar = addCar({
        name: carName,
        price: carPrice,
        year: carYear,
        color: carColor,
        mileage: carMileage,
        description: carDescription,
        image: carImage
    });

    showNotification(`تم إضافة السيارة: ${carName}`, 'success');
    event.target.reset();
}

// معالج نموذج التواصل
function handleContactForm(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    alert(`شكراً ${name}! تم استقبال رسالتك وسنرد عليك قريباً`);
    event.target.reset();
}

// تحميل البيانات عند الدخول للصفحة
document.addEventListener('DOMContentLoaded', () => {
    loadCars().then(() => {
        displayCars();
    });
});
