const PRODUCT1_NAME = "Super Lambo";
const PRODUCT1_PRICE = 200;
let PRODUCT1_QTY = 1;

const PRODUCT2_NAME = "Hrana za krave";
const PRODUCT2_PRICE = 180;
let PRODUCT2_QTY = 2;

const VAT_RATE = 0.2;
const CURRENCY = "USD";
const USD_PER_EUR = 1.16;
const VALID_COUPONS = ["SAVE10", "SAVE15", "FREESHIP"];

const allProducts = [
  { name: "Super Lambo", price: 200, qty: 12 },
  { name: "Hrana za krave", price: 180, qty: 8 },
  { name: "Hrana za junad", price: 190, qty: 6 },
  { name: "Vitaminski dodaci", price: 950, qty: 15 },
];

// Primeri tipova podataka za zadatak:
console.log("typeof PRODUCT1_NAME:", typeof PRODUCT1_NAME);
console.log("typeof PRODUCT1_PRICE:", typeof PRODUCT1_PRICE);
console.log("typeof VAT_RATE:", typeof VAT_RATE);
console.log("VALID_COUPONS:", VALID_COUPONS);

let iznos = 0; // u $

// Sredjuje unos kupona.
function normalizeCoupon(code) {
  code = code.trim();
  code = code.toUpperCase();
  return code;
}

// Proverava da li kupon postoji u nizu.
function isValidCoupon(code) {
  return VALID_COUPONS.includes(code);
}

// Prikazuje poruku korisniku za uneti kupon.
function validateAndNotify() {
  const promoInput = document.getElementById("promo-input");

  if (!promoInput) {
    return false;
  }

  const normalizedCode = normalizeCoupon(promoInput.value);

  if (!isValidCoupon(normalizedCode)) {
    alert("Uneti kod nije validan.");
    return false;
  }

  if (normalizedCode === "SAVE10") {
    alert("Vaš kupon donosi 10% popusta.");
    return true;
  } else if (normalizedCode === "SAVE15") {
    alert("Vaš kupon donosi 15% popusta.");
    return true;
  } else if (normalizedCode === "FREESHIP") {
    alert("Vaš kupon donosi besplatnu dostavu.");
    return true;
  }

  return false;
}

// Proverava podatke za logovanje.
function login(emailValue, passwordValue) {
  let email = emailValue;
  let password = passwordValue;

  if (typeof email === "undefined" || typeof password === "undefined") {
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    if (!emailInput || !passwordInput) {
      return false;
    }

    email = emailInput.value;
    password = passwordInput.value;
  }

  email = email.trim();
  password = password.trim();

  return email === "admin" && password === "admin";
}

// Poziva login funkciju i prikazuje poruku.
function testLogin() {
  const isLoggedIn = login();

  alert(isLoggedIn ? "Uspesno logovanje." : "Pogresni kredencijali.");
  return isLoggedIn;
}

// Dodaje cenu proizvoda na ukupan iznos.
function dodajNaIznos(cena) {
  iznos = iznos + cena;
  console.log("Trenutni iznos je: $" + iznos);
}

// Prikazuje ukupan iznos preko ikonice korpe.
function openCart() {
  alert("Trenutni ukupan iznos porudzbine je $" + iznos + ".");
}

// Racuna ukupnu vrednost svih proizvoda na lageru.
function calculateTotalStockValue(list) {
  let totalValue = 0;

  for (let i = 0; i < list.length; i++) {
    totalValue = totalValue + list[i].price * list[i].qty;
  }

  console.log("Ukupna vrednost lagera: " + totalValue + " USD");
  return totalValue;
}

const lowStock = [];

for (let i = 0; i < allProducts.length; i++) {
  if (allProducts[i].qty < 10) {
    lowStock.push(allProducts[i]);
  }
}

// Pretrazuje proizvod po nazivu.
function findProductByName(list, searchName) {
  const normalizedSearchName = searchName.toLowerCase().trim();

  for (let i = 0; i < list.length; i++) {
    const normalizedProductName = list[i].name.toLowerCase().trim();

    if (normalizedProductName === normalizedSearchName) {
      return list[i];
    }
  }

  return null;
}

// Demonstracija rada funkcije dodajNaIznos kroz tri primera:
console.log("Demonstracija funkcije dodajNaIznos:");
dodajNaIznos(2.0);
dodajNaIznos(1.8);
dodajNaIznos(1.9);
iznos = 0;

console.log('login("admin", "admin"):', login("admin", "admin"));
console.log('login(" admin ", "admin"):', login(" admin ", "admin"));
console.log('login("Admin", "admin"):', login("Admin", "admin"));
console.log('login("admin", " ADMIN "):', login("admin", " ADMIN "));
console.log('login("", ""):', login("", ""));
calculateTotalStockValue(allProducts);
console.log("lowStock:", lowStock);
console.log('findProductByName(allProducts, "super lambo"):', findProductByName(allProducts, "super lambo"));
console.log('findProductByName(allProducts, "Hrana za junad"):', findProductByName(allProducts, "Hrana za junad"));
console.log('findProductByName(allProducts, "Nepostojeci proizvod"):', findProductByName(allProducts, "Nepostojeci proizvod"));
