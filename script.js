document.addEventListener("DOMContentLoaded", function () {
  const reservationForm = document.getElementById("reservation-form");
  const bookBtn = document.getElementById("book-btn");

  if (reservationForm && bookBtn) {
    bookBtn.addEventListener("click", function () {
      alert("Thank you for your reservation!");
      reservationForm.reset();
    });
  }
});

const addBtns = document.querySelectorAll('.add');
const cartList = document.getElementById('cart-items');
const totalPrice = document.getElementById('total');
const clearBtn = document.getElementById('clear');
const searchInput = document.getElementById('search');
const voucherInput = document.getElementById('voucher-code');
const applyVoucherBtn = document.getElementById('apply-voucher');
const voucherMsg = document.getElementById('voucher-msg');

let cart = [];
let voucherApplied = false;
const voucherCode = "NIBESH";
const voucherDiscount = 0.13; // 13%

function calculateTotal() {
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
  });
  return total;
}

function showCart() {
  cartList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.qty} - Rs ${item.price * item.qty}`;
    cartList.appendChild(li);
  });

  let total = calculateTotal();

  if(voucherApplied) {
    const discountedTotal = total - total * voucherDiscount;
    totalPrice.textContent = `Rs ${discountedTotal.toFixed(2)} (Voucher "${voucherCode}" applied)`;
  } else {
    totalPrice.textContent = `Rs ${total}`;
  }
}

// Quantity buttons
document.querySelectorAll('.food').forEach(food => {
  const minusBtn = food.querySelector('.minus');
  const plusBtn = food.querySelector('.plus');
  const qtyInput = food.querySelector('.qty-input');

  minusBtn.onclick = () => {
    let val = parseInt(qtyInput.value);
    if (val > 1) qtyInput.value = val - 1;
  };
  plusBtn.onclick = () => {
    let val = parseInt(qtyInput.value);
    qtyInput.value = val + 1;
  };
});

// Add to cart
addBtns.forEach(btn => {
  btn.onclick = () => {
    const food = btn.parentElement;
    const name = food.getAttribute('data-name').trim();
    const price = parseFloat(food.getAttribute('data-price'));
    const qty = parseInt(food.querySelector('.qty-input').value);

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ name, price, qty });
    }

    showCart();
  };
});

// Clear cart
clearBtn.onclick = () => {
  cart = [];
  voucherApplied = false;
  voucherInput.value = '';
  voucherMsg.textContent = '';
  showCart();
};

// Apply voucher
applyVoucherBtn.onclick = () => {
  const code = voucherInput.value.trim().toUpperCase();
  if(code === voucherCode) {
    voucherApplied = true;
    voucherMsg.style.color = 'green';
    voucherMsg.textContent = 'Voucher applied successfully!';
  } else {
    voucherApplied = false;
    voucherMsg.style.color = 'red';
    voucherMsg.textContent = 'Invalid voucher code!';
  }
  showCart();
};

// Place order
document.getElementById('order').onclick = () => {
  if(cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    let total = calculateTotal();
    if(voucherApplied) total = total - total * voucherDiscount;
    alert(`Thank you for your order!\nTotal: Rs ${total.toFixed(2)}${voucherApplied ? ' (Voucher applied)' : ''}`);
    cart = [];
    voucherApplied = false;
    voucherInput.value = '';
    voucherMsg.textContent = '';
    showCart();
  }
};



// Search functionality
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  document.querySelectorAll('.food').forEach(food => {
    const name = food.getAttribute('data-name').toLowerCase();
    if (name.includes(query)) {
      food.style.display = 'flex';
    } else {
      food.style.display = 'none';
    }
  });
});

showCart();