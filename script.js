console.log("JavaScript is working!");
const deliveryCharge = 40;
const headphonePrice = 1500;
let quantity = 3;
const totalPrice = headphonePrice * quantity + deliveryCharge;
console.log("The Total Price is", totalPrice);  

function getFinalprice(price,qty){
    let subtotal=price*qty
    let deliveryCharge=40
    let TotalPrice
    
    if(subtotal>2000){
        TotalPrice=subtotal-(subtotal*.10)
    }
    else{
        TotalPrice=subtotal+deliveryCharge
    }

    return TotalPrice
}
console.log(getFinalprice(1500,3))
console.log(getFinalprice(500,2))
const cart = [
  { name: "Laptop", price: 150000, qty: 1 },
  { name: "Mouse", price: 400, qty: 2 },
];
cart.push({ name: "Keyboard", price: 2500, qty: 1 });

let finalPrice = 0;
for (const item of cart) {
  console.log(item.name, "X", item.qty, "=", item.price * item.qty);
  finalPrice = finalPrice + item.price * item.qty;
}
console.log("The Total Price for all products is", finalPrice);
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty = existing.qty + 1;
  } else {
    cart.push({ name: name, price: price, qty: 1 });
  }
  updateCart(); 
}

function updateCart() {
  let total = 0;
  let count=0;  
  for (const item of cart) {
    count=count+item.qty
    total = total + item.price * item.qty;
  }
  document.getElementById("summary").textContent =
    `Items: ${count} | Total: ₹${total}`;
  let html = "";
  cart.forEach((item, i) => {
    html += `<p>${item.name} - ₹${item.price} x ${item.qty}
      <button onclick="changeQty(${i}, 1)">+</button>
      <button onclick="changeQty(${i}, -1)">−</button>
      <button onclick="removeItem(${i})">Remove</button></p>`;
  });
  document.getElementById("cartList").innerHTML = html;
}

updateCart();
function changeQty(i, change) {
  cart[i].qty += change;
  if (cart[i].qty === 0) cart.splice(i, 1);
  updateCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  updateCart();
}   