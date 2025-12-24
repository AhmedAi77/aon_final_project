// استدعاء الحبشكلات
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const categories = require('./categories');
const items = require('./item');
const orders = require('./order');

// مسار ملف JSON (optional, not used in main directly)
const filepath = path.join(__dirname, 'data', 'main.json');

function askQuestion(query) {
    console.log("\n--- MENU ---");
    console.log("1) Add Category");
    console.log("2) List Categories");
    console.log("3) Add Item");
    console.log("4) List Items by Category");
    console.log("5) Create Order");
    console.log("6) Add Item to Order");
    console.log("7) Print Invoice");
    console.log("8) Exit");

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    return new Promise((resolve) => {
        rl.question(query, (ans) => {
            rl.close();
            resolve(ans);
        });
    });
}

async function main() {
    let exit = false;
    while (!exit) {
        const answer = await askQuestion("Choose an option: ");

        switch (answer) {
            case "1":
                // إضافة صنف جديد
                const categoryName = await askQuestion("Enter category name: ");
                categories.addCategory(categoryName);
                break;

            case "2":
                // طباعة الأصناف
                const allCategories = categories.listCategories();
                if (allCategories) {
                    allCategories.forEach(c => console.log(`id=${c.id}, name=${c.name}`));
                }
                break;

            case "3":
                // إضافة ايتم جديد  
                const itemName = await askQuestion("Enter item name: ");
                const itemPrice = parseFloat(await askQuestion("Enter item price: "));
                const categoryId = parseInt(await askQuestion("Enter category ID: "));
                items.addItem(itemName, itemPrice, categoryId); // fixed argument order
                break;

            case "4":
                // طباعة ايتمات حسب الصنف
                const catId = parseInt(await askQuestion("Enter category ID: "));
                const filteredItems = items.listItemsbycategoryId(catId);
                filteredItems.forEach(i => console.log(`id=${i.id}, name=${i.name}, price=${i.price}`));
                break;

            case "5":
                // إنشاء أوردر جديد
                const customerName = await askQuestion("Enter customer name: ");
                const orderObj = orders.createOrder(customerName);
                console.log(`Order created with ID: ${orderObj.id}`);
                break;

            case "6":
                // إضافة عنصر للأوردر
                const orderId = parseInt(await askQuestion("Enter order ID: "));
                const itemId = parseInt(await askQuestion("Enter item ID: "));
                const itemToAdd = items.listItems().find(i => i.id === itemId);
                if (!itemToAdd) {
                    console.log("Item not found.");
                    break;
                }
                const qty = parseInt(await askQuestion("Enter quantity: "));
                const success = orders.addItemToOrder(orderId, itemToAdd.name, itemToAdd.price, qty);
                console.log(success ? 'Item added to order.' : 'Failed to add item.');
                break;

            case "7":
                // طباعة الفاتورة
                const orderIdForInvoice = parseInt(await askQuestion("Enter order ID: "));
                const orderObjForInvoice = orders.getOrderById(orderIdForInvoice);
                if (!orderObjForInvoice) {
                    console.log("Order not found.");
                    break;
                }
                console.log(`\n--- INVOICE ---`);
                console.log(`Order ID: ${orderObjForInvoice.id}`);
                console.log(`Customer: ${orderObjForInvoice.CustomerName}`);
                let total = 0;
                orderObjForInvoice.orderitems.forEach(i => {
                    console.log(`${i.name} x${i.qty} - $${i.lineTotal}`);
                    total += i.lineTotal;
                });
                console.log(`TOTAL: $${total}\n`);
                break;

            case "8":
                exit = true;
                break;

            default:
                console.log("Invalid option. Please try again.");
        }
    }
}

main();

