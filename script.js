// ===== Basics =====
const canteenName = "Foody";   // global scope
const GST_RATE = 0.05;
let cart = [];
let customerName = "Guest";

const $ = (id) => document.getElementById(id);
const show = (id, text) => {
  $(id).textContent = text;
  console.log(text);
};
const on = (id, handler) => $(id).addEventListener("click", handler);

on("scopeBtn", () => {
  var item = "Masala Dosa";      // function scope
  let price = 30;
  const quantity = 2;
  let blockText = "";
  if (price > 0) {
    const offer = "Hot and fresh"; // block scope
    blockText = offer;
  }
  function lexical() {
    return `${quantity} x ${item} = ₹${price * quantity}`; // lexical scope
  }
  show("scopeOutput",
    `Global: ${canteenName}\nFunction scope: ${item}, ₹${price}\nBlock scope: ${blockText}\nLexical scope: ${lexical()}`);
});

// ===== Module 2: Functions =====
function calculateTotal(price, quantity) {          // declaration
  return price * quantity;
}
const calculateGST = function (amount) {            // expression
  return amount * GST_RATE;
};
const calculateDiscount = (amount) =>               // arrow
  amount >= 200 ? amount * 0.10 : 0;

(function () {                                       // IIFE
  console.log(canteenName + " application initialized");
})();

on("declBtn", () => show("functionOutput", "2 Biryani = ₹" + calculateTotal(150, 2)));
on("exprBtn", () => show("functionOutput", "GST on ₹500 = ₹" + calculateGST(500)));
on("arrowBtn", () => show("functionOutput", "Discount on ₹500 = ₹" + calculateDiscount(500)));
on("anonBtn", function () {
  show("functionOutput", "This message came from an anonymous function.");
});
on("iifeBtn", () => {
  (function () {
    show("functionOutput", "IIFE ran immediately.");
  })();
});

// ===== Cart =====
function addToCart(name, price) {
  const found = cart.find((i) => i.name === name);
  if (found) found.qty++;
  else cart.push({ name, price, qty: 1 });
  renderCart();
  $("cart").dispatchEvent(new Event("itemAdded"));
}

function getBill() {
  const total = cart.reduce((sum, i) => sum + calculateTotal(i.price, i.qty), 0);
  const gst = calculateGST(total);
  const discount = calculateDiscount(total);
  return { total, gst, discount, final: total + gst - discount };
}

function renderCart() {
  $("cartBody").innerHTML = cart.length
    ? cart.map((i, index) => `
      <tr>
        <td>${i.name}</td>
        <td><input type="number" min="1" value="${i.qty}" data-index="${index}" aria-label="Quantity"></td>
        <td>₹${i.price}</td>
        <td>₹${calculateTotal(i.price, i.qty)}</td>
        <td><button type="button" data-remove="${index}">Remove</button></td>
      </tr>`).join("")
    : '<tr><td colspan="5">Your cart is empty. Add something tasty.</td></tr>';

  const bill = getBill();
  $("total").textContent = bill.total.toFixed(2);
  $("gst").textContent = bill.gst.toFixed(2);
  $("discountAmount").textContent = bill.discount.toFixed(2);
  $("finalBill").textContent = bill.final.toFixed(2);
  $("cartCount").textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

$("cartBody").addEventListener("change", (e) => {
  const i = e.target.dataset.index;
  if (i === undefined) return;
  cart[i].qty = Math.max(1, parseInt(e.target.value, 10) || 1);
  renderCart();
});
$("cartBody").addEventListener("click", (e) => {
  const i = e.target.dataset.remove;
  if (i === undefined) return;
  cart.splice(i, 1);
  renderCart();
});

// ===== Food cards: click and mouse events =====
document.querySelectorAll(".card").forEach((card) => {
  const { name, price } = card.dataset;
  card.querySelector(".add-btn").addEventListener("click", () => addToCart(name, Number(price)));
  card.addEventListener("dblclick", (e) => {
    if (!e.target.closest("button")) alert(`${name}: ₹${price}`);
  });
  card.addEventListener("mouseover", () => card.classList.add("highlight"));
  card.addEventListener("mouseout", () => card.classList.remove("highlight"));
});

// ===== Search and category =====
function filterFood() {
  const word = $("search").value.trim().toLowerCase();
  const category = $("category").value;
  document.querySelectorAll(".card").forEach((card) => {
    const matches = card.dataset.name.toLowerCase().includes(word) &&
      (category === "all" || card.dataset.category === category);
    card.classList.toggle("hidden", !matches);
  });
}
$("search").addEventListener("input", filterFood);
$("search").addEventListener("keyup", filterFood);
$("category").addEventListener("change", filterFood);

// ===== Module 3: Events =====
const area = $("mouseArea");
area.addEventListener("click", () => show("eventOutput", "click"));
area.addEventListener("dblclick", () => show("eventOutput", "dblclick"));
area.addEventListener("mouseover", () => area.classList.add("highlight"));
area.addEventListener("mouseout", () => area.classList.remove("highlight"));
area.addEventListener("mousedown", () => area.classList.add("pressed"));
area.addEventListener("mouseup", () => area.classList.remove("pressed"));
area.addEventListener("mousemove", (e) => {
  area.textContent = `Pointer at X: ${e.offsetX}, Y: ${e.offsetY}`;
});

document.addEventListener("keydown", (e) => {
  if (e.target.id === "keyInput") show("eventOutput", "Key pressed: " + e.key);
});

const studentName = $("studentName");
studentName.addEventListener("focus", () => studentName.classList.add("highlight"));
studentName.addEventListener("blur", () => {
  studentName.classList.remove("highlight");
  if (!studentName.value.trim()) show("eventOutput", "Please enter your name.");
});
$("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  show("eventOutput", "Form submitted by " + studentName.value);
});

on("mouseBtn", () => show("eventOutput", "Move, click or double-click in the dashed box."));
on("keyboardBtn", () => {
  $("keyInput").focus();
  show("eventOutput", "Now press any key.");
});
on("formBtn", () => {
  studentName.focus();
  show("eventOutput", "Type your name and submit the form.");
});

// ===== Module 4: Handling and triggers =====
function showMessage() {                 // inline handler
  show("triggerOutput", "Inline handler worked.");
}
$("propertyBtn").onclick = () => show("triggerOutput", "DOM property handler worked.");
function listenerMessage() {
  show("triggerOutput", "addEventListener handler worked.");
}
$("listenerBtn").addEventListener("click", listenerMessage);
on("removeBtn", () => {
  $("listenerBtn").removeEventListener("click", listenerMessage);
  show("triggerOutput", "Listener removed. Try the addEventListener button now.");
});
on("triggerBtn", () => $("propertyBtn").click());
on("autoAddBtn", () => {
  document.querySelector(".add-btn").click();
  show("triggerOutput", "Veg Fried Rice added using click().");
});
$("cart").addEventListener("itemAdded", () => console.log("Cart updated"));
document.addEventListener("orderPlaced", (e) => {
  show("triggerOutput", `Order ${e.detail.orderId}: ${e.detail.status}`);
});
on("customBtn", () => {
  document.dispatchEvent(new CustomEvent("orderPlaced", { detail: { orderId: 101, status: "Demo event" } }));
});

// ===== Module 5: Popup boxes and ordering =====
function askName() {
  const name = prompt("Enter your name:");
  if (!name || !name.trim()) return false;
  customerName = name.trim();
  $("customerName").textContent = customerName;
  return true;
}
on("alertBtn", () => alert("Welcome to " + canteenName + "!"));
on("confirmBtn", () => {
  const ok = confirm("Do you want to place the order?");
  show("popupOutput", ok ? "Order confirmed" : "Order cancelled");
});
on("nameBtn", () => {
  if (askName()) show("popupOutput", "Hello, " + customerName);
});

on("placeOrderBtn", () => {
  if (!cart.length) return alert("Your cart is empty.");
  if (!askName()) return alert("Name is needed to place the order.");
  const amount = getBill().final.toFixed(2);
  if (!confirm(`${customerName}, place the order for ₹${amount}?`)) return;
  alert(`Order placed successfully! Please pay ₹${amount}.`);
  document.dispatchEvent(new CustomEvent("orderPlaced", { detail: { orderId: Date.now(), status: "Success" } }));
  cart = [];
  renderCart();
});

// ===== Window and document events =====
document.addEventListener("DOMContentLoaded", () => console.log("Page is ready"));
window.addEventListener("load", () => console.log("Page and images loaded"));
window.addEventListener("resize", () => console.log("Width: " + window.innerWidth));
window.addEventListener("scroll", () => {
  $("topBtn").classList.toggle("hidden", window.scrollY < 300);
});
on("topBtn", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Library 1: Typewriter.js =====
if (window.Typewriter) {
  $("typew").textContent = "";
  new Typewriter($("typew"), { loop: true, delay: 70, deleteSpeed: 35, cursor: "|" })
    .typeString("Hungry between classes?").pauseFor(1500).deleteAll()
    .typeString("Order your favourite food!").pauseFor(1500).deleteAll()
    .typeString("Fresh food, happy campus!").pauseFor(1500).deleteAll()
    .start();
}

// ===== Library 2: Particles.js =====
if (window.particlesJS) {
  particlesJS("particles-js", {
    particles: {
      number: { value: 60 },
      color: { value: "#ffc52e" },
      opacity: { value: 0.6 },
      size: { value: 3, random: true },
      line_linked: { color: "#ffffff", opacity: 0.25, distance: 140 },
      move: { speed: 2 }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "grab" },
        onclick: { enable: true, mode: "push" }
      },
      modes: { grab: { distance: 160 }, push: { particles_nb: 4 } }
    },
    retina_detect: true
  });
}

// ===== Library 3: Vanilla Tilt.js =====
if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll(".card"), {
    max: 12, speed: 400, scale: 1.04, glare: true, "max-glare": 0.3
  });
}

// ===== Library 4: Anime.js =====
if (window.anime) {
  // hero entrance
  anime({ targets: ".hero .tag, .hero .lead, .hero .cta", translateY: [30, 0],
          opacity: [0, 1], delay: anime.stagger(200), easing: "easeOutQuad" });

  // food cards appear when the menu scrolls into view
  anime.set(".card", { opacity: 0 });
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    anime({ targets: ".card", opacity: [0, 1], translateY: [40, 0],
            delay: anime.stagger(90), easing: "easeOutQuad" });
    observer.disconnect();
  });
  observer.observe(document.querySelector(".cards"));

  // cart bounces when an item is added
  $("cart").addEventListener("itemAdded", () => {
    anime({ targets: ".cart-link, .final", scale: [1, 1.15, 1],
            duration: 450, easing: "easeInOutQuad" });
  });
}

// ===== Library 5: AOS (animate on scroll) =====
if (window.AOS) {
  ["variables", "functions", "events", "triggers", "popups"].forEach((id) =>
    $(id).setAttribute("data-aos", "fade-up"));
  AOS.init({ duration: 700, once: true });
}

// ===== Library 6: Splitting.js (letter animation) =====
if (window.Splitting) {
  Splitting({ target: "main section h2", by: "chars" });
}

// ===== Library 7: CountUp.js (animated counters) =====
let ordersPlaced = 0;
function countTo(id, value) {
  if (window.countUp) new countUp.CountUp(id, value, { duration: 2 }).start();
  else $(id).textContent = value;
}
const prices = [...document.querySelectorAll(".card")].map((c) => Number(c.dataset.price));
countTo("statItems", prices.length);
countTo("statPrice", Math.min(...prices));
document.addEventListener("orderPlaced", (e) => {
  if (e.detail.status === "Success") countTo("statOrders", ++ordersPlaced);
});

// ===== Library 8: GSAP =====
if (window.gsap) {
  gsap.from("header .logo, header nav a", { y: -30, opacity: 0, stagger: 0.08, duration: 0.5 });
  $("cart").addEventListener("itemAdded", () => {
    gsap.fromTo("#placeOrderBtn", { scale: 0.9 },
      { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)", clearProps: "transform" });
  });
}

// ===== Library 9: Hover.css (hover effects) =====
document.querySelectorAll("nav a").forEach((a) => a.classList.add("hvr-underline-from-center"));
document.querySelectorAll(".actions button, .cta").forEach((b) => b.classList.add("hvr-grow"));