document.addEventListener("DOMContentLoaded", () => {
  const buyButtons = document.querySelectorAll(".buyBtn");
  const buyHero = document.querySelector(".buyHero");
  const cartCount = document.getElementById("cartCount");
  const cartList = document.getElementById("cartList");

  let items = []; // массив товаров

  // Создаём всплывающее уведомление
  const notification = document.createElement("div");
  notification.classList.add("notification");
  document.body.appendChild(notification);

  function showNotification(msg){
    notification.textContent = msg;
    notification.classList.add("show");
    setTimeout(() => notification.classList.remove("show"), 1500);
  }

  // Обновление корзины
  function updateCart(){
    const total = items.reduce((sum, item) => sum + item.price, 0);
    cartCount.textContent = `$${total} (${items.length} item${items.length > 1 ? 's' : ''})`;

    cartList.innerHTML = '';
    items.forEach((item, index) => {
      const div = document.createElement('div');
      div.classList.add('cart-item');
      div.innerHTML = `<span>${item.name} - $${item.price}</span>
                       <button class="removeBtn" data-index="${index}">❌</button>`;
      cartList.appendChild(div);
    });

    // Кнопки удаления
    document.querySelectorAll('.removeBtn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        items.splice(idx, 1);
        updateCart();
        showNotification("Товар удалён!");
      });
    });
  }

  // Добавление товара
  function addToCart(name, price, img){
    items.push({name, price, img});
    updateCart();
    showNotification("Товар добавлен!");
    if(img) animateImage(img);
  }

  // Анимация "телефон летит в корзину"
  function animateImage(img){
    const clone = img.cloneNode(true);
    clone.classList.add("fly-to-cart");
    document.body.appendChild(clone);

    const imgRect = img.getBoundingClientRect();
    const cartRect = cartCount.getBoundingClientRect();

    clone.style.left = imgRect.left + "px";
    clone.style.top = imgRect.top + "px";

    setTimeout(() => {
      clone.style.left = cartRect.left + "px";
      clone.style.top = cartRect.top + "px";
      clone.style.width = "20px";
      clone.style.height = "20px";
      clone.style.opacity = "0.5";
    }, 10);

    setTimeout(() => clone.remove(), 800);
  }

  // Добавление через кнопки на карточках
  buyButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.parentElement.querySelector("h3").textContent;
      const price = parseFloat(btn.dataset.price);
      const img = btn.parentElement.querySelector("img");
      addToCart(name, price, img);
    });
  });

  // Добавление через Hero кнопку
  if(buyHero){
    buyHero.addEventListener("click", () => {
      const name = document.querySelector(".heroText h1").textContent;
      const img = document.querySelector(".heroPhone");
      addToCart(name, 1200, img);
    });
  }
});