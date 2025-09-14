document.addEventListener("DOMContentLoaded", function () {
  // === Dropdown ===
  const drop_open = document.getElementById("drop-open");
  const drop_menu = document.getElementById("dropdown-menu");
  if (drop_open) {
    drop_open.addEventListener("click", () => {
      drop_menu.classList.toggle("open");
    });
  }

  // === Mobil Menü Açılma/Qapanma ===
  function openMenu() {
    const menu = document.querySelector(".bars-open");
    menu.classList.toggle("open");
    menu.classList.remove("close");
  }

  const close_bars = document.getElementById("bars-close");
  if (close_bars) {
    close_bars.addEventListener("click", () => {
      const menu = document.querySelector(".bars-open");
      menu.classList.toggle("close");
      menu.classList.remove("open");
    });
  }

  // === Form Açılma / Qapanma ===
  const formLogin2 = document.getElementById("form_login");
  const open_form = document.getElementById("open_form");
  const open_form2 = document.getElementById("open_form2");
  const close_btn = document.getElementById("close_btn");
  const close_btn2 = document.getElementById("close_btn2");
  const form_x = document.getElementById("form_x");

  if (formLogin2) formLogin2.style.display = "none";
  if (open_form) open_form.addEventListener("click", () => formLogin2.style.display = "block");
  if (open_form2) open_form2.addEventListener("click", () => formLogin2.style.display = "block");
  if (close_btn) close_btn.addEventListener("click", () => formLogin2.style.display = "none");
  if (form_x) {
    form_x.addEventListener("click", () => {
      formLogin2.style.display = "none";
      const form_register = document.getElementById("form_register");
      if (form_register) form_register.style.display = "block";
    });
  }
  if (close_btn2) {
    const form_register = document.getElementById("form_register");
    close_btn2.addEventListener("click", () => {
      if (form_register) form_register.style.display = "none";
    });
  }

  function fillLoginFormFromStorage() {
    const userData = localStorage.getItem("user");
    if (userData) {
      const user = JSON.parse(userData);
      document.querySelector('#form_login #login-email').value = user.email || '';
      document.querySelector('#form_login input[name="password"]').value = user.password || '';
    }
  }


  const loginButton = document.querySelector('#form_login .login-btn');

  loginButton.addEventListener('click', (e) => {
    e.preventDefault();

    const email = document.querySelector('#form_login #login-email').value;
    const password = document.querySelector('#form_login input[name="password"]').value;

    const userData = localStorage.getItem("user");

    if (!userData) {
      alert("Zəhmət olmasa qeydiyyatdan keçin!");
      return;
    }

    const user = JSON.parse(userData);

    if (email === user.email && password === user.password) {
      alert("Uğurla daxil oldunuz!");

      document.getElementById("form_login").style.display = "none";


      const welcomeDiv = document.getElementById("userWelcome");
      welcomeDiv.textContent = `Xoş gəldin, ${user.name}!`;
      welcomeDiv.style.display = "block";


      const userDisplay = document.getElementById("userDisplay");
      if (userDisplay) {
        userDisplay.textContent = user.name;
      }

    } else {
      alert("E-poçt və ya şifrə yanlışdır!");
    }
  });

  // === Səbət Göstərimi ===
  const warning_cart = document.getElementById("warning-cart");
  const eventCarts = document.getElementById("event-carts");
  const totalLabel = document.getElementById("total-label");
  const formArea = document.getElementById("form-area");
  const shopMethod = document.getElementById("shop-method");

  let sebet = JSON.parse(localStorage.getItem("sebet")) || [];

  // Quantity və Total Price hesablama
  sebet = sebet.map(item => {
    item.quantity = item.quantity && item.quantity > 0 ? item.quantity : 1;
    item.unitPrice = parseFloat(item.unitPrice || item.price || 0);
    item.totalPrice = item.unitPrice * item.quantity;
    return item;
  });
  localStorage.setItem("sebet", JSON.stringify(sebet));

  let totalPrice = 0;

  // Səbət elementlərini HTML-ə əlavə et
  sebet.forEach((item, index) => {
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
      <div class="cart-item-img" style="position: relative;">
        <img src="${item.image?.[0] || 'default.jpg'}" class="festival-image">
        <img src="${item.image?.[1] || 'default.jpg'}" class="cart-link2">
      </div>
      <div class="cart-item-content-1">
        <h4>${item.fullDateLocation || 'Tarix yoxdur'}</h4>
        <p>${item.artistName || 'Artist yoxdur'}</p>
        <p>${item.maxAge || 'Yaş məhdudiyyəti yoxdur'}</p>
      </div>
      <div class="buttons">
        <button class="plus-btn" data-index="${index}">+</button>
        <div class="quantity-badge" data-index="${index}">-</div> 
      </div>
      <div class="price-div">
        <div class="cart-item-price">
          <a>${item.totalPrice} ₼</a>
          <i class="fa-solid fa-trash trash-icon" data-index="${index}"></i>
        </div>
      </div>
    `;

    eventCarts.appendChild(cartItem);
    totalPrice += item.totalPrice;

    if (index < sebet.length - 1) {
      const hr = document.createElement("hr");
      hr.classList.add("index-hr");
      eventCarts.appendChild(hr);
    }
  });

  totalLabel.textContent = `${totalPrice.toFixed(2)} ₼`;

  // === Say artırma funksiyası ===
  function increaseQuantity(index) {
    sebet[index].quantity += 1;
    sebet[index].totalPrice = sebet[index].unitPrice * sebet[index].quantity;
    localStorage.setItem("sebet", JSON.stringify(sebet));
    location.reload();
  }

  document.querySelectorAll(".plus-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      increaseQuantity(index);
    });
  });

  document.querySelectorAll(".quantity-badge").forEach((badge) => {
    badge.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      sebet[index].quantity -= 1;
      localStorage.setItem("sebet", JSON.stringify(sebet));
      location.reload();
    });
  });


  // === Məhsul Silmə ===
  document.querySelectorAll(".trash-icon").forEach((icon) => {
    icon.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      sebet.splice(index, 1);
      localStorage.setItem("sebet", JSON.stringify(sebet));
      location.reload();
    });
  });

  // === Form və çatdırılma görünüşü ===
  if (sebet.length > 0) {
    if (formArea) formArea.style.display = "block";
    if (warning_cart) warning_cart.style.display = "none";
    if (shopMethod) shopMethod.style.display = "block";
  } else {
    if (warning_cart) warning_cart.style.display = "flex";
    if (shopMethod) shopMethod.style.display = "none";
  }

  // === Çatdırılma üsulları ===
  if (shopMethod) {
    shopMethod.innerHTML = `
      <div class="method-content">
        <h2>Çatdırılma üsulunu seçin</h2>
      </div>
      <div class="method-cart">
        <div class="cart-1 delivery-method" data-method="Elektron">
          <div class="cart1-content">
            <img src="Images/method-1.svg" alt="">
            <p>Elektron bilet və ya vauçer</p>
          </div>
        </div>
        <div class="cart-1 delivery-method" data-method="Məntəqə">
          <div class="cart1-content">
            <img src="Images/method-2.svg" alt="">
            <p>Şəhərin satış məntəqələrində</p>
          </div>
        </div>
      </div>
    `;
  }
});

// === Məhsulu səbətə əlavə etmək funksiyası ===
function addToCart(product) {
  let sebet = JSON.parse(localStorage.getItem("sebet")) || [];

  const alreadyInCart = sebet.some((item) => item.id === product.id);
  if (alreadyInCart) {
    alert("Bu məhsul artıq səbətdə var!");
    return;
  }

  product.quantity = 1;
  product.unitPrice = parseFloat(product.price) || 0;
  product.totalPrice = product.unitPrice * product.quantity;

  sebet.push(product);
  localStorage.setItem("sebet", JSON.stringify(sebet));
  alert("Məhsul səbətə əlavə olundu!");
}
