document.addEventListener('DOMContentLoaded', () => {
  const addButtons = document.querySelectorAll('.add-btn');
  const cartElement = document.getElementById('cart');
  const totalElement = document.getElementById('total');
  let total = 0;

  // 🔔 إنشاء مكان الإشعارات
  const toastContainer = document.createElement('div');
  toastContainer.className = "fixed top-5 right-5 space-y-2 z-50";
  document.body.appendChild(toastContainer);

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = `
      bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg 
      animate-fade-in-up transition-opacity duration-700
    `;
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("opacity-0");
      setTimeout(() => toast.remove(), 700);
    }, 2500);
  }


  // "Add to Cart"
  addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('[data-name][data-price]');
      const name = card.dataset.name;
      const price = parseFloat(card.dataset.price);



      const item = document.createElement('div');
      item.className = "flex justify-between items-center text-sm text-gray-600";
      item.innerHTML = `
        <span>${name} - <span class="text-red-600">$${price.toFixed(2)}</span></span>
        <button class="remove-item text-xs ml-4 px-2 py-1 rounded bg-gray-100 hover:bg-gray-200">Remove</button>
      `;

      cartElement.insertBefore(item, totalElement);
      total += price;
      totalElement.textContent = "Total: $" + total.toFixed(2);
      showToast(`🛒 ${name} was added to your cart`);



      // زر  delete
      const removeBtn = item.querySelector('.remove-item');
      removeBtn.addEventListener('click', () => {
        cartElement.removeChild(item);
        total -= price;
        if (total < 0) total = 0;
        totalElement.textContent = "Total: $" + total.toFixed(2);
        showToast(`❌ ${name} removed from cart`);
      });
    });
  });

  
});
