const fs = require('fs');
const path = require('path');


// مسار ملف JSON
const filepath = path.join(__dirname, "data", "categories.json");

// تحميل البيانات
let categories = [];
try {
    const data = fs.readFileSync(filepath, 'utf8');
    categories = data ? JSON.parse(data) : [];
} catch {
    categories = [];
}

// -----------------------------
// توليد ID تلقائي
let nextId = categories.length > 0
    ? Math.max(...categories.map(c => c.id)) + 1
    : 1;

// -----------------------------
// إضافة صنف جديد
function addCategory(name) {
    const existing = categories.find(
        cat => cat.name.toLowerCase() === name.toLowerCase()
    );

    if (existing) {
        console.log(
            `Category already exists: id=${existing.id}, name=${existing.name}`
        );
        return null;
    }

    const newCategory = {
        id: nextId++,
        name
    };

    categories.push(newCategory);

    fs.writeFileSync(
        filepath,
        JSON.stringify(categories, null, 2),
        'utf8'
    );

    console.log(
        `Category added successfully: id=${newCategory.id}, name=${newCategory.name}`
    );

    return newCategory;
}

// -----------------------------
// طباعة الأصناف
function listCategories() {
    if (categories.length === 0) {
        console.log("No categories available.");
     }else { return categories;
    }
}

    console.log("Categories:");
    categories.forEach(cat =>
        console.log(`id=${cat.id}, name=${cat.name}`)
    );


// -----------------------------
// البحث بالـ ID
function findCategoryById(id) {
    return categories.find(cat => cat.id === id);
}

// -----------------------------


// -----------------------------
module.exports = {
    getAllCategories: () => categories,
    addCategory,
    listCategories,
    findCategoryById
};
