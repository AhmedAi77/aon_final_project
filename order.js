const fs = require('fs');
const path = require('path');

// مسار ملف JSON
const filepath = path.join(__dirname, 'data', 'orders.json');

// قراءة ملف الأوردر
let orders = [];
try {
  const data = fs.readFileSync(filepath, 'utf8');
  orders = data ? JSON.parse(data) : [];
} catch {
  orders = [];
}

// ----------------------------- دالة إنشاء أوردر جديد
function createOrder(CustomerName) {
  const newOrder = {
    id: orders.length > 0
      ? Math.max(...orders.map(o => o.id)) + 1
      : 1,
    CustomerName,
    orderitems: []
  };

  orders.push(newOrder);
  fs.writeFileSync(filepath, JSON.stringify(orders, null, 2));
  return newOrder;
}

// ----------------------------- دالة إضافة عنصر للأوردر
function addItemToOrder(orderId, name, price, qty) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return false;

  if (typeof name !== 'string' || typeof price !== 'number' || typeof qty !== 'number' || price <= 0 || qty <= 0) {
    return false;
  }

  const nextItemId = order.orderitems.length === 0
    ? 1
    : Math.max(...order.orderitems.map(i => i.itemId || 0)) + 1;

  order.orderitems.push({
    itemId: nextItemId,
    name,
    price,
    qty,
    lineTotal: price * qty
  });

  fs.writeFileSync(filepath, JSON.stringify(orders, null, 2));
  return true;
}

// ----------------------------- دالة الحصول على أوردر بواسطة المعرف
function getOrderById(orderId) {
  return orders.find(o => o.id === orderId);
}

// ----------------------------- دالة الحصول على أوردر بحسب المجموع
function getOrderByTotal(orderTotal) {
  return orders.find(o =>
    o.orderitems && o.orderitems.reduce((sum, item) => sum + item.lineTotal, 0) === orderTotal
  );
}

// ----------------------------- دالة لحساب المجموع الكلي للأوردر
function printinvoice(order) {
  if (!order || !order.orderitems) return 0;
  try {
    return order.orderitems.reduce((sum, item) => sum + item.lineTotal, 0);
  } catch (e) {
    return 0;
  }
}

// ----------------------------- تصدير الدوال
module.exports = {
  createOrder,
  addItemToOrder,
  getOrderById,
  getOrderByTotal,
  printinvoice
};

