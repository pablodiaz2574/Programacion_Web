const WHATSAPP_NUMBER = '51976642905';

const categoryLabels = {
  ceviches: 'Ceviches',
  chicharrones: 'Chicharrones',
  arroz: 'Con arroz',
  duos: 'Duos y trios marinos',
  sopas: 'Sopas',
  bebidas: 'Bebidas'
};

const categoryIcons = {
  ceviches: 'bi-water',
  chicharrones: 'bi-fire',
  arroz: 'bi-egg-fried',
  duos: 'bi-grid-3x3-gap',
  sopas: 'bi-cup-hot',
  bebidas: 'bi-cup-straw'
};

const dishImages = {
  'leche-tigre': 'img/platos/menu-real/leche-tigre.jpeg',
  'ceviche-maruchitas': 'img/platos/menu-real/ceviche-maruchitas.jpeg',
  'ceviche-clasico': 'img/platos/menu-real/ceviche-clasico.jpeg',
  'ceviche-frito': 'img/platos/menu-real/ceviche-frito.jpeg',
  'ceviche-barrio': 'img/platos/menu-real/ceviche-barrio.jpeg',
  'ceviche-conchas-negras': 'img/platos/menu-real/ceviche-conchas-negras.jpeg',
  'ceviche-mixto': 'img/platos/menu-real/ceviche-mixto.jpeg',
  'ceviche-power': 'img/platos/menu-real/ceviche-power.jpeg',
  'ceviche-caballa': 'img/platos/menu-real/ceviche-caballa.jpeg',
  'para-peques': 'img/platos/menu-real/para-peques.jpeg',
  'chicharron-pota': 'img/platos/menu-real/chicharron-pota.jpeg',
  'chicharron-chancho': 'img/platos/menu-real/chicharron-chancho.jpeg',
  'chicharron-pescado': 'img/platos/menu-real/chicharron-pescado.jpeg',
  'arroz-mariscos': 'img/platos/menu-real/arroz-mariscos.jpeg',
  'picante-langostinos': 'img/platos/menu-real/picante-langostinos.jpeg',
  'lomo-saltado': 'img/platos/menu-real/lomo-saltado.jpeg',
  'duo-clasico': 'img/platos/menu-real/duo-clasico.jpeg',
  'combo-clasico': 'img/platos/menu-real/combo-clasico.jpeg',
  'combo-oriental': 'img/platos/menu-real/combo-oriental.jpeg',
  parihuela: 'img/platos/menu-real/parihuela.jpeg',
  'chicha-morada': 'img/platos/menu-real/chicha-morada.png',
  'limonada-clasica': 'img/platos/menu-real/limonada-clasica.png',
  'limonada-frozen': 'img/platos/menu-real/limonada-frozen.jpg',
  maracuya: 'img/platos/menu-real/maracuya.jpg',
  'gaseosa-personal': 'img/platos/menu-real/gaseosa-personal.jpg'
};

const dishes = [
  {
    id: 'leche-tigre',
    name: 'Leche de tigre',
    category: 'ceviches',
    price: 10,
    description: 'Concentrado de ceviche acompanado de pota, trozos de tollo, choclo, camote, chicharron de pota y langostino.'
  },
  {
    id: 'ceviche-maruchitas',
    name: 'Ceviche de maruchitas',
    category: 'ceviches',
    price: 10,
    description: 'Ceviche economico y sabroso preparado con maruchitas frescas, limon, aji, cebolla y culantro.'
  },
  {
    id: 'ceviche-clasico',
    name: 'Ceviche clasico',
    category: 'ceviches',
    price: 20,
    description: 'Clasico ceviche de tollo acompanado de camote, yuca, choclo y chifle.'
  },
  {
    id: 'ceviche-frito',
    name: 'Ceviche con frito',
    category: 'ceviches',
    price: 18,
    description: 'Ceviche de tollo acompanado de frito cajamarquino y chicharron de chancho.'
  },
  {
    id: 'ceviche-barrio',
    name: 'Ceviche de barrio',
    category: 'ceviches',
    price: 18,
    description: 'Ceviche de tollo acompanado de chicharron de pota y crema especial de la casa.'
  },
  {
    id: 'ceviche-conchas-negras',
    name: 'Ceviche de conchas negras',
    category: 'ceviches',
    price: 25,
    description: 'Tradicional ceviche de conchas negras preparado con limon, cebolla, aji y culantro. Intenso, fresco y norteno.'
  },
  {
    id: 'ceviche-mixto',
    name: 'Ceviche mixto',
    category: 'ceviches',
    price: 30,
    description: 'Ceviche de tollo con cangrejo, mixtura de mariscos, yuca, camote, papa, mote y choclo.'
  },
  {
    id: 'ceviche-power',
    name: 'Ceviche Power',
    category: 'ceviches',
    price: 35,
    description: 'Ceviche de tollo con mixtura de mariscos y conchas negras. Contundente para amantes del ceviche.'
  },
  {
    id: 'ceviche-caballa',
    name: 'Ceviche de caballa',
    category: 'ceviches',
    price: 10,
    description: 'Ceviche de caballa fresco, marinado en limon, aji y cebolla. Clasico, economico y lleno de sabor.'
  },
  {
    id: 'para-peques',
    name: 'Para peques',
    category: 'chicharrones',
    price: 20,
    description: 'Pequenos trozos de tollo empanizado acompanados de papas fritas y arroz blanco. Ideal para ninos.'
  },
  {
    id: 'chicharron-pota',
    name: 'Chicharron de pota',
    category: 'chicharrones',
    price: 20,
    description: 'Laminas de pota crujientes acompanadas de camote, yuca frita y chiles.'
  },
  {
    id: 'chicharron-chancho',
    name: 'Chicharron de chancho',
    category: 'chicharrones',
    price: 20,
    description: 'Chicharron de chancho acompanado de frito cajamarquino, mote, camote frito o choclo.'
  },
  {
    id: 'chicharron-pescado',
    name: 'Chicharron de pescado',
    category: 'chicharrones',
    price: 30,
    description: 'Trozos de pescado dorados y crujientes, acompanados de yuca, camote, salsa criolla y cremas de casa.'
  },
  {
    id: 'arroz-mariscos',
    name: 'Arroz con mariscos',
    category: 'arroz',
    price: 30,
    description: 'Arroz con salteado de mariscos en salsa de escabeche, preparado al estilo de la casa.'
  },
  {
    id: 'picante-langostinos',
    name: 'Picante de langostinos',
    category: 'arroz',
    price: 40,
    description: 'Langostinos salteados en salsa cremosa y ligeramente picante, con arroz blanco y guarnicion.'
  },
  {
    id: 'lomo-saltado',
    name: 'Lomo saltado',
    category: 'arroz',
    price: 22,
    description: 'Jugosos trozos de carne salteados al fuego con cebolla, tomate y escabeche, con papas fritas y arroz.'
  },
  {
    id: 'duo-clasico',
    name: 'Duo clasico',
    category: 'duos',
    price: 25,
    description: 'Ceviche de tollo acompanado de arroz con mariscos.'
  },
  {
    id: 'combo-clasico',
    name: 'Combo clasico',
    category: 'duos',
    price: 32,
    description: 'Ceviche de tollo, arroz con mariscos y chicharron de pescado.'
  },
  {
    id: 'combo-oriental',
    name: 'Combo oriental',
    category: 'duos',
    price: 32,
    description: 'Chaufa de mariscos, ceviche de tollo y chicharron de pescado.'
  },
  {
    id: 'parihuela',
    name: 'Parihuela',
    category: 'sopas',
    price: 30,
    description: 'Sustanciosa sopa de mariscos con pescado a eleccion: tollo, trambollo, cabrilla o mero.'
  },
  {
    id: 'chicha-morada',
    name: 'Chicha morada',
    category: 'bebidas',
    price: 6,
    description: 'Bebida tradicional peruana preparada a base de maiz morado, frutas y especias.'
  },
  {
    id: 'limonada-clasica',
    name: 'Limonada clasica',
    category: 'bebidas',
    price: 6,
    description: 'Refrescante limonada natural preparada al momento.'
  },
  {
    id: 'limonada-frozen',
    name: 'Limonada frozen',
    category: 'bebidas',
    price: 8,
    description: 'Limonada helada tipo frozen, ideal para acompanar ceviches y mariscos.'
  },
  {
    id: 'maracuya',
    name: 'Maracuya',
    category: 'bebidas',
    price: 7,
    description: 'Bebida natural de maracuya con sabor tropical.'
  },
  {
    id: 'gaseosa-personal',
    name: 'Gaseosa personal',
    category: 'bebidas',
    price: 4,
    description: 'Bebida gaseosa personal.'
  }
];

const cart = new Map();

const menuGrid = document.getElementById('menuGrid');
const menuSearch = document.getElementById('menuSearch');
const noResults = document.getElementById('noResults');
const cartFloatingButton = document.getElementById('cartFloatingButton');
const cartBadge = document.getElementById('cartBadge');
const cartItems = document.getElementById('cartItems');
const emptyCartMessage = document.getElementById('emptyCartMessage');
const cartTotal = document.getElementById('cartTotal');
const clearCartButton = document.getElementById('clearCartButton');
const sendOrderButton = document.getElementById('sendOrderButton');

function formatPrice(value) {
  return `S/ ${Number(value).toFixed(0)}`;
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function renderMenu(items) {
  menuGrid.innerHTML = items
    .map((dish) => `
      <div class="col-md-6 col-xl-4 menu-item" data-category="${dish.category}">
        <article class="menu-card flip-card h-100" data-dish-card="${dish.id}">
          <div class="flip-card-inner">
            <div class="flip-face flip-front">
              <button class="dish-image-button flip-toggle" type="button" data-id="${dish.id}" aria-expanded="false" aria-label="Ver informacion de ${dish.name}">
                <img src="${dishImages[dish.id]}" alt="${dish.name} de Cevicheria Perla Negra" class="dish-photo" loading="lazy">
                <span class="flip-hint">
                  <i class="bi bi-arrow-repeat" aria-hidden="true"></i>
                  Click para ver info
                </span>
              </button>
              <div class="front-caption">
                <p class="menu-category">${categoryLabels[dish.category]}</p>
                <h3>${dish.name}</h3>
                <span class="price">${formatPrice(dish.price)}</span>
              </div>
            </div>

            <div class="flip-face flip-back">
              <div class="menu-card-body">
                <p class="menu-category">${categoryLabels[dish.category]}</p>
                <h3>${dish.name}</h3>
                <p class="menu-description">${dish.description}</p>
                <div class="menu-footer">
                  <span class="price">${formatPrice(dish.price)}</span>
                  <button class="btn btn-coral btn-sm add-to-cart" type="button" data-id="${dish.id}">
                    <i class="bi bi-plus-circle" aria-hidden="true"></i>
                    Agregar al pedido
                  </button>
                </div>
                <button class="flip-back-button flip-toggle" type="button" data-id="${dish.id}" aria-expanded="true">
                  <i class="bi bi-image" aria-hidden="true"></i>
                  Ver foto
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    `)
    .join('');
}

// Filtra los platos por categoria usando el boton activo.
function filterDishesByCategory(items) {
  const activeButton = document.querySelector('.filter-btn.active');
  const category = activeButton ? activeButton.dataset.category : 'todos';

  if (category === 'todos') {
    return items;
  }

  return items.filter((dish) => dish.category === category);
}

// Busca platos por nombre o descripcion para actualizar la carta en tiempo real.
function searchDishes(items) {
  const searchValue = normalizeText(menuSearch.value.trim());

  if (!searchValue) {
    return items;
  }

  return items.filter((dish) => {
    const searchableText = normalizeText(`${dish.name} ${dish.description}`);
    return searchableText.includes(searchValue);
  });
}

function updateMenuView() {
  const filteredByCategory = filterDishesByCategory(dishes);
  const filteredBySearch = searchDishes(filteredByCategory);
  renderMenu(filteredBySearch);
  noResults.hidden = filteredBySearch.length > 0;
}

// Agrega un plato al pedido; si ya existe, aumenta la cantidad.
function addDishToCart(dishId) {
  const dish = dishes.find((item) => item.id === dishId);

  if (!dish) {
    return;
  }

  const currentItem = cart.get(dishId);

  if (currentItem) {
    currentItem.quantity += 1;
  } else {
    cart.set(dishId, { ...dish, quantity: 1 });
  }

  renderCart();
  showToast(`${dish.name} agregado al pedido.`, 'success');
}

function changeQuantity(dishId, amount) {
  const item = cart.get(dishId);

  if (!item) {
    return;
  }

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart.delete(dishId);
  }

  renderCart();
}

function removeDishFromCart(dishId) {
  cart.delete(dishId);
  renderCart();
}

function getCartItems() {
  return Array.from(cart.values());
}

function getCartTotal() {
  return getCartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  const items = getCartItems();
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = getCartTotal();

  cartBadge.textContent = quantity;
  cartFloatingButton.hidden = quantity === 0;
  emptyCartMessage.hidden = quantity > 0;
  cartTotal.textContent = formatPrice(total);

  cartItems.innerHTML = items
    .map((item) => `
      <article class="cart-item">
        <div class="cart-main">
          <strong>${item.name}</strong>
          <span>${item.quantity} x ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}</span>
        </div>
        <div class="cart-controls">
          <div class="quantity-controls" aria-label="Cantidad de ${item.name}">
            <button class="icon-button cart-decrease" type="button" data-id="${item.id}" aria-label="Restar ${item.name}">-</button>
            <strong>${item.quantity}</strong>
            <button class="icon-button cart-increase" type="button" data-id="${item.id}" aria-label="Sumar ${item.name}">+</button>
          </div>
          <button class="icon-button cart-remove" type="button" data-id="${item.id}" aria-label="Eliminar ${item.name}">
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
      </article>
    `)
    .join('');
}

// Genera el texto final que se codifica en el enlace de WhatsApp.
function generateWhatsAppMessage(customerName, customerAddress, paymentMethod) {
  const orderLines = getCartItems()
    .map((item) => `* ${item.quantity} ${item.name} - ${formatPrice(item.price * item.quantity)}`)
    .join('\n');

  return `Hola, quiero hacer un pedido en Cevicheria Perla Negra:

Pedido:

${orderLines}

Total aproximado: ${formatPrice(getCartTotal())}

Datos del cliente:
Nombre: ${customerName}
Direccion o referencia: ${customerAddress}
Metodo de pago: ${paymentMethod}`;
}

function setFieldState(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.toggle('is-invalid-field', Boolean(message));
  input.classList.toggle('is-valid-field', !message && input.value.trim().length > 0);
}

function validateName(value) {
  return /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,}$/.test(value.trim());
}

function validatePhone(value) {
  return /^[0-9]{9,}$/.test(value.trim());
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

// Valida el formulario de contacto antes de enviarlo al servidor.
function validateContactForm() {
  const fields = {
    name: document.getElementById('contactName'),
    phone: document.getElementById('contactPhone'),
    email: document.getElementById('contactEmail'),
    reason: document.getElementById('contactReason'),
    message: document.getElementById('contactMessage')
  };

  const errors = {
    name: document.getElementById('contactNameError'),
    phone: document.getElementById('contactPhoneError'),
    email: document.getElementById('contactEmailError'),
    reason: document.getElementById('contactReasonError'),
    message: document.getElementById('contactMessageError')
  };

  let isValid = true;

  if (!validateName(fields.name.value)) {
    setFieldState(fields.name, errors.name, 'Ingresa un nombre valido usando solo letras.');
    isValid = false;
  } else {
    setFieldState(fields.name, errors.name, '');
  }

  if (!validatePhone(fields.phone.value)) {
    setFieldState(fields.phone, errors.phone, 'Ingresa solo numeros y minimo 9 digitos.');
    isValid = false;
  } else {
    setFieldState(fields.phone, errors.phone, '');
  }

  if (!validateEmail(fields.email.value)) {
    setFieldState(fields.email, errors.email, 'Ingresa un correo con formato valido.');
    isValid = false;
  } else {
    setFieldState(fields.email, errors.email, '');
  }

  if (!fields.reason.value) {
    setFieldState(fields.reason, errors.reason, 'Selecciona un motivo.');
    isValid = false;
  } else {
    setFieldState(fields.reason, errors.reason, '');
  }

  if (fields.message.value.trim().length < 10) {
    setFieldState(fields.message, errors.message, 'El mensaje debe tener al menos 10 caracteres.');
    isValid = false;
  } else {
    setFieldState(fields.message, errors.message, '');
  }

  return isValid;
}

function validateOrderForm() {
  const name = document.getElementById('customerName');
  const address = document.getElementById('customerAddress');
  const payment = document.getElementById('paymentMethod');
  const nameError = document.getElementById('customerNameError');
  const addressError = document.getElementById('customerAddressError');
  const paymentError = document.getElementById('paymentMethodError');
  let isValid = true;

  if (!validateName(name.value)) {
    setFieldState(name, nameError, 'Ingresa tu nombre usando solo letras.');
    isValid = false;
  } else {
    setFieldState(name, nameError, '');
  }

  if (address.value.trim().length < 5) {
    setFieldState(address, addressError, 'Ingresa una direccion o referencia valida.');
    isValid = false;
  } else {
    setFieldState(address, addressError, '');
  }

  if (!payment.value) {
    setFieldState(payment, paymentError, 'Selecciona un metodo de pago.');
    isValid = false;
  } else {
    setFieldState(payment, paymentError, '');
  }

  if (getCartItems().length === 0) {
    showToast('Agrega al menos un plato antes de enviar el pedido.', 'error');
    isValid = false;
  }

  return isValid;
}

async function sendOrder() {
  if (!validateOrderForm()) {
    return;
  }

  const customerName = document.getElementById('customerName').value.trim();
  const customerAddress = document.getElementById('customerAddress').value.trim();
  const paymentMethod = document.getElementById('paymentMethod').value;
  const items = getCartItems().map((item) => ({
    id: item.id,
    nombre: item.name,
    precio: item.price,
    cantidad: item.quantity,
    subtotal: item.price * item.quantity
  }));

  const payload = {
    cliente: customerName,
    direccion: customerAddress,
    metodoPago: paymentMethod,
    items,
    total: getCartTotal()
  };

  sendOrderButton.disabled = true;
  sendOrderButton.innerHTML = '<i class="bi bi-hourglass-split" aria-hidden="true"></i> Guardando pedido';

  try {
    const response = await fetch('/api/pedido', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error('No se pudo guardar el pedido.');
    }

    const message = generateWhatsAppMessage(customerName, customerAddress, paymentMethod);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener');
    showToast('Pedido guardado y mensaje de WhatsApp listo.', 'success');
  } catch (error) {
    showToast('No se pudo guardar el pedido. Revisa que el servidor este activo.', 'error');
  } finally {
    sendOrderButton.disabled = false;
    sendOrderButton.innerHTML = '<i class="bi bi-whatsapp" aria-hidden="true"></i> Enviar pedido por WhatsApp';
  }
}

function showToast(message, type = 'success') {
  const toastArea = document.getElementById('toastArea');
  const toast = document.createElement('div');
  toast.className = `app-toast ${type}`;
  toast.textContent = message;
  toastArea.innerHTML = '';
  toastArea.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 3200);
}

function openClaimBook() {
  const reasonField = document.getElementById('contactReason');
  const messageField = document.getElementById('contactMessage');

  reasonField.value = 'Reclamo o sugerencia';
  document.getElementById('contacto').scrollIntoView({ behavior: 'smooth', block: 'start' });

  window.setTimeout(() => {
    messageField.focus();
    showToast('Libro de reclamaciones activado. Completa tu mensaje para guardarlo.', 'success');
  }, 500);
}

function setupScrollAnimations() {
  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach((element) => observer.observe(element));
}

function setupNavbar() {
  const navbar = document.getElementById('mainNavbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const collapseElement = document.getElementById('navbarContent');

  function updateNavbarState() {
    navbar.classList.toggle('scrolled', window.scrollY > 24);

    let currentSection = 'inicio';
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const bootstrapCollapse = bootstrap.Collapse.getInstance(collapseElement);
      if (bootstrapCollapse) {
        bootstrapCollapse.hide();
      }
    });
  });

  updateNavbarState();
  window.addEventListener('scroll', updateNavbarState);
}

function setupEvents() {
  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');
      updateMenuView();
    });
  });

  menuSearch.addEventListener('input', updateMenuView);

  menuGrid.addEventListener('click', (event) => {
    const flipButton = event.target.closest('.flip-toggle');
    const button = event.target.closest('.add-to-cart');

    // Voltea la tarjeta al hacer click en la foto para mostrar la informacion del plato.
    if (flipButton) {
      const card = flipButton.closest('.flip-card');
      const isFlipped = card.classList.toggle('is-flipped');
      card.querySelectorAll('.flip-toggle').forEach((control) => {
        control.setAttribute('aria-expanded', String(isFlipped));
      });
      return;
    }

    if (button) {
      addDishToCart(button.dataset.id);
    }
  });

  menuGrid.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return;
    }

    const card = event.target.closest('.flip-card.is-flipped');
    if (card) {
      card.classList.remove('is-flipped');
      card.querySelector('.flip-toggle')?.focus();
    }
  });

  cartItems.addEventListener('click', (event) => {
    const increaseButton = event.target.closest('.cart-increase');
    const decreaseButton = event.target.closest('.cart-decrease');
    const removeButton = event.target.closest('.cart-remove');

    if (increaseButton) {
      changeQuantity(increaseButton.dataset.id, 1);
    }

    if (decreaseButton) {
      changeQuantity(decreaseButton.dataset.id, -1);
    }

    if (removeButton) {
      removeDishFromCart(removeButton.dataset.id);
    }
  });

  clearCartButton.addEventListener('click', () => {
    cart.clear();
    renderCart();
  });

  sendOrderButton.addEventListener('click', sendOrder);

  document.getElementById('claimBookButton').addEventListener('click', openClaimBook);

  document.querySelectorAll('[data-open-claim]').forEach((button) => {
    button.addEventListener('click', openClaimBook);
  });

  document.getElementById('contactForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!validateContactForm()) {
      return;
    }

    const form = event.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');
    const successMessage = document.getElementById('contactSuccess');
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="bi bi-hourglass-split" aria-hidden="true"></i> Enviando';

    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('No se pudo enviar el formulario.');
      }

      form.reset();
      form.querySelectorAll('.is-valid-field').forEach((field) => field.classList.remove('is-valid-field'));
      successMessage.hidden = false;
      showToast('Mensaje enviado correctamente.', 'success');

      window.setTimeout(() => {
        successMessage.hidden = true;
      }, 4500);
    } catch (error) {
      showToast('No se pudo enviar el mensaje. Revisa que el servidor este activo.', 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = '<i class="bi bi-send" aria-hidden="true"></i> Enviar mensaje';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderMenu(dishes);
  renderCart();
  setupEvents();
  setupNavbar();
  setupScrollAnimations();
});
