const fs = require('fs');
const path = require('path');

// مسار ملف JSON
const filepath = path.join(__dirname, "data", "items.json");

//حفض البيانات في متغير
let items = [];
try {
    const data =fs.readFileSync(filepath, 'utf8');
    items = data ? JSON.parse(data) : [];
} catch {
    items = [];
}
// -----------------------------داله تطبع ال المتوفر من الايتمات 
function listItems() {
    if (items.length === 0) {
        console.log("No items available.");
    } else {
        return items;
    }   
}
listItems();

// ----------------------------- داله تضيف ايتم جديد
function addItem(name, categoryId, price) {
    const newItem = {
        id: items.length > 0
            ? Math.max(...items.map(i => i.id)) + 1
            : 1,
        name,
        categoryId,
        price
    }; 
// اضافه الايتم للمصفوفه
    items.push(newItem);

    console.log(
        `Item added successfully: id=${newItem.id}, name=${newItem.name}, categoryId=${newItem.categoryId}, price=${newItem.price}`
    );

    return newItem;
}



// ----------------------------- داله تبحث عن ايتم بال id
function listItemsbycategoryId(categoryId) {
    const filteredItems = items.filter(
        item => item.categoryId === categoryId
    );
    return filteredItems;
}
listItemsbycategoryId();

// ----------------------------- كتابة البيانات في ملف JSON
fs.writeFileSync(
    filepath,
    JSON.stringify(items, null, 2),
    'utf8'
);
// -----------------------------اكسپورت الدوال
module.exports = {
    listItems,
    addItem,
    listItemsbycategoryId
};

