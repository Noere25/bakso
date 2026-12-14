const menuItems = [
    // KATEGORI BAKSO
    {
        id: 1,
        name: "Bakso Jumbo",
        type: "bakso",
        icon: "🍜",
        prices: { utama: 24000, cabang: null }
    },
    {
        id: 2,
        name: "Bakso Granat",
        type: "bakso",
        icon: "🍜",
        prices: { utama: null, cabang: 25000 }
    },
    {
        id: 3,
        name: "Bakso Telur",
        type: "bakso",
        icon: "🍜",
        prices: { utama: 20000, cabang: 20000 }
    },
    {
        id: 4,
        name: "Bakso Urat",
        type: "bakso",
        icon: "🍜",
        prices: { utama: 20000, cabang: 20000 }
    },
    {
        id: 5,
        name: "Bakso Urat Telur",
        type: "bakso",
        icon: "🍜",
        prices: { utama: 25000, cabang: null }
    },
    {
        id: 6,
        name: "Bakso Biasa",
        type: "bakso",
        icon: "🍜",
        prices: { utama: 15000, cabang: 15000 }
    },

    // KATEGORI MIE AYAM
    {
        id: 7,
        name: "Mie Ayam",
        type: "mieayam",
        icon: "🍝",
        prices: { utama: 12000, cabang: 13000 }
    },
    {
        id: 8,
        name: "Mie Ayam Bakso",
        type: "mieayam",
        icon: "🍝",
        prices: { utama: 18000, cabang: 20000 }
    },
    {
        id: 9,
        name: "Mie Ayam Bakso Telur",
        type: "mieayam",
        icon: "🍝",
        prices: { utama: 20000, cabang: 20000 }
    },
    {
        id: 10,
        name: "Mie Ayam Bakso Urat",
        type: "mieayam",
        icon: "🍝",
        prices: { utama: 20000, cabang: 20000 }
    },

    // KATEGORI GADO-GADO
    {
        id: 11,
        name: "Gado-Gado Biasa",
        type: "gado",
        icon: "🍚",
        prices: { utama: 12000, cabang: 12000 }
    },
    {
        id: 12,
        name: "Gado-Gado Telur Bakso",
        type: "gado",
        icon: "🍚",
        prices: { utama: 20000, cabang: 20000 }
    },
    {
        id: 13,
        name: "Gado-Gado Telur Putih",
        type: "gado",
        icon: "🍚",
        prices: { utama: 18000, cabang: 18000 }
    },

    // KATEGORI MINUMAN
    {
        id: 14,
        name: "Es Teh",
        type: "minuman",
        icon: "☕",
        prices: { utama: 5000, cabang: 5000 }
    },
    {
        id: 15,
        name: "Es Jeruk",
        type: "minuman",
        icon: "🍊",
        prices: { utama: 7000, cabang: 7000 }
    },
    {
        id: 16,
        name: "Es Alpokat",
        type: "minuman",
        icon: "☕",
        prices: { utama: 10000, cabang: 10000 }
    },
    {
        id: 17,
        name: "Es Teler",
        type: "minuman",
        icon: "🍧",
        prices: { utama: null, cabang: 12000 }
    }
];

const stores = {
  utama: {
    name: "Bakso Sultan",
    address: "Lubuk Saung",
    whatsapp: "6285609298165"
  },
  cabang: {
    name: "Bakso Sultan 2",
    address: "Karang Suci",
    whatsapp: "6282275860695"
  }
};

const storeKey = document.body.dataset.store;
const store = stores[storeKey];

const menuList = document.getElementById("menu-list");
const cartList = document.getElementById("cart-list");
const totalElement = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-button");
const cartCount = document.getElementById("cart-count");
const cartSection = document.getElementById("cart");
const cartBar = document.getElementById("cart-bar");
const barCount = document.getElementById("bar-count");
const barTotal = document.getElementById("bar-total");
const formMessage = document.getElementById("form-message");

const ICON_PLUS =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const ICON_CHECK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>';

let cart = [];
let cartInView = false;

function rupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(number);
}

function getOptions(item) {
  if (item.type === "bakso") {
    return ["Sayur", "Mie kuning", "Mie putih"];
  }

  if (item.type === "mieayam") {
    return ["Sayur"];
  }

  return [];
}

function showMessage(text) {
  formMessage.textContent = text;
  formMessage.hidden = false;
}

function clearMessage() {
  formMessage.hidden = true;
  formMessage.textContent = "";
}

function renderMenu() {
  menuList.innerHTML = "";

  const categories = { bakso: "Bakso", mieayam: "Mie Ayam", gado: "Gado-Gado", minuman: "Minuman" };
  let currentType = "";

  menuItems.filter(item => item.prices[storeKey] !== null).forEach(item => {
    if (item.type !== currentType) {
      currentType = item.type;
      const heading = document.createElement("h3");
      heading.className = "category-title";
      heading.textContent = categories[item.type];
      menuList.appendChild(heading);
    }

    const options = getOptions(item);

    const optionHTML = options.length
      ? `
        <fieldset class="menu-options">
          <legend>Pilihan tambahan</legend>
          <p class="options-hint">Pilih yang kamu mau. Sisanya dicatat sebagai "tanpa".</p>
          <div class="chips">
            ${options.map(option => `
              <label class="chip">
                <input type="checkbox" class="menu-option" value="${option}">
                <span>${option}</span>
              </label>
            `).join("")}
          </div>
        </fieldset>
      `
      : "";

    const card = document.createElement("article");
    card.className = "menu-card";

    card.innerHTML = `
      <div class="menu-icon" aria-hidden="true">${item.icon}</div>
      <div class="menu-body">
        <div class="menu-head">
          <h3>${item.name}</h3>
          <p class="menu-price">${rupiah(item.prices[storeKey])}</p>
        </div>
        
        ${optionHTML}
        <button type="button" class="add-button">${ICON_PLUS} Tambah</button>
      </div>
    `;

    const addButton = card.querySelector(".add-button");

    addButton.addEventListener("click", () => {
      const selectedOptions = Array.from(
        card.querySelectorAll(".menu-option:checked")
      ).map(input => input.value);

      addToCart(item.id, selectedOptions);

      card.querySelectorAll(".menu-option").forEach(input => {
        input.checked = false;
      });

      addButton.classList.add("added");
      addButton.innerHTML = `${ICON_CHECK} Ditambahkan`;

      setTimeout(() => {
        addButton.classList.remove("added");
        addButton.innerHTML = `${ICON_PLUS} Tambah`;
      }, 1200);
    });

    menuList.appendChild(card);
  });
}

function sameOptions(a, b) {
  return a.length === b.length && a.every(option => b.includes(option));
}

function addToCart(id, options) {
  const existing = cart.find(
    cartItem => cartItem.id === id && sameOptions(cartItem.options, options)
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: id,
      quantity: 1,
      options: options
    });
  }

  clearMessage();
  renderCart();

  cartCount.classList.remove("bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("bump");
}

function changeQuantity(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
}

function formatOptions(item, selectedOptions) {
  const allOptions = getOptions(item);

  if (allOptions.length === 0) {
    return "Tidak ada tambahan";
  }

  return allOptions.map(option => {
    if (selectedOptions.includes(option)) {
      return option.toLowerCase();
    }

    return `tanpa ${option.toLowerCase()}`;
  }).join(", ");
}

function updateBar() {
  const count = cart.reduce((sum, cartItem) => sum + cartItem.quantity, 0);
  barCount.textContent = `${count} item`;
  cartBar.hidden = count === 0 || cartInView;
}

function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML =
      '<p class="empty-cart">Belum ada pesanan. Pilih menu, lalu tekan Tambah.</p>';
  }

  let total = 0;
  let count = 0;

  cart.forEach((cartItem, index) => {
    const item = menuItems.find(menu => menu.id === cartItem.id);
    const price = item.prices[storeKey];
    const subtotal = price * cartItem.quantity;

    total += subtotal;
    count += cartItem.quantity;

    const element = document.createElement("div");
    element.className = "cart-item";

    element.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <small>${formatOptions(item, cartItem.options)}</small>
        <p class="cart-item-price">${rupiah(subtotal)}</p>
      </div>

      <div class="quantity-control">
        <button type="button" class="minus-button" aria-label="Kurangi ${item.name}">−</button>
        <span>${cartItem.quantity}</span>
        <button type="button" class="plus-button" aria-label="Tambah ${item.name}">+</button>
      </div>
    `;

    element.querySelector(".minus-button").addEventListener("click", () => {
      changeQuantity(index, -1);
    });

    element.querySelector(".plus-button").addEventListener("click", () => {
      changeQuantity(index, 1);
    });

    cartList.appendChild(element);
  });

  const countText = `${count} item`;
  totalElement.textContent = rupiah(total);
  cartCount.textContent = countText;
  barTotal.textContent = rupiah(total);
  checkoutButton.disabled = cart.length === 0;

  updateBar();
}

const addressField = document.getElementById("address-field");
const isPickup = () => document.querySelector('input[name="method"]:checked').value === "ambil";

document.querySelectorAll('input[name="method"]').forEach(input => {
  input.addEventListener("change", () => {
    addressField.hidden = isPickup();
    clearMessage();
  });
});
addressField.hidden = isPickup();

checkoutButton.addEventListener("click", function () {
  if (cart.length === 0) {
    showMessage("Keranjang masih kosong. Tambahkan menu dulu.");
    return;
  }

  const buyerName = document.getElementById("buyer-name").value.trim();
  const buyerPhone = document.getElementById("buyer-phone").value.trim();
  const buyerAddress = document.getElementById("buyer-address").value.trim();

  if (!buyerName || !buyerPhone || (!isPickup() && !buyerAddress)) {
    showMessage(isPickup() ? "Lengkapi nama dan nomor HP dulu." : "Lengkapi nama, nomor HP, dan alamat rumah dulu.");
    return;
  }

  clearMessage();

  let total = 0;

  let message =
    `Halo ${store.name} (${store.address}).\n` +
    `Saya ingin memesan:\n\n`;

  cart.forEach((cartItem, index) => {
    const item = menuItems.find(menu => menu.id === cartItem.id);
    const price = item.prices[storeKey];
    const subtotal = price * cartItem.quantity;

    total += subtotal;

    message +=
      `${index + 1}. ${item.name}\n` +
      `   Jumlah: ${cartItem.quantity}\n` +
      `   Tambahan: ${formatOptions(item, cartItem.options)}\n` +
      `   Subtotal: ${rupiah(subtotal)}\n\n`;
  });

  message +=
    `TOTAL PESANAN: ${rupiah(total)}\n\n` +
    `DATA PEMBELI\n` +
    `Nama: ${buyerName}\n` +
    `Nomor HP: ${buyerPhone}\n` +
    `Cara pesanan: ${isPickup() ? "Ambil di tempat" : "Delivery"}\n` +
    (isPickup() ? "\n" : `Alamat Rumah: ${buyerAddress}\n\n`) +
    `Terima kasih.`;

  const url =
    "https://wa.me/" +
    store.whatsapp +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
});

["buyer-name", "buyer-phone", "buyer-address"].forEach(id => {
  document.getElementById(id).addEventListener("input", clearMessage);
});

// Sembunyikan bar keranjang di HP saat keranjang sudah terlihat di layar
if ("IntersectionObserver" in window) {
  new IntersectionObserver(entries => {
    cartInView = entries[0].isIntersecting;
    updateBar();
  }, { threshold: 0.15 }).observe(cartSection);
}

renderMenu();
renderCart();
