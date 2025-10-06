document.addEventListener('DOMContentLoaded', function(){
  const offers = Array.from(document.querySelectorAll('.offer'));
  const totalPriceEl = document.getElementById('totalPrice');
  const buyBtn = document.getElementById('buyBtn');
  let selected = null;

  offers.forEach(o => {
    o.addEventListener('click', () => {
      // toggle selection
      if (selected === o) {
        o.classList.remove('active');
        selected = null;
      } else {
        offers.forEach(x => x.classList.remove('active'));
        o.classList.add('active');
        selected = o;
      }
      updateTotal();
    });
  });

  function updateTotal(){
    if (!selected) {
      totalPriceEl.textContent = '$0';
      buyBtn.disabled = true;
      buyBtn.classList.remove('primary');
      return;
    }
    const price = parseFloat(selected.getAttribute('data-price')) || 0;
    // format to 2 decimals with $
    totalPriceEl.textContent = '$' + price.toFixed(2);
    buyBtn.disabled = false;
    buyBtn.classList.add('primary');
  }

  // buy button click (demo)
  buyBtn.addEventListener('click', function(){
    if (buyBtn.disabled) return;
    const coins = selected.getAttribute('data-coins');
    const price = selected.getAttribute('data-price');
    alert('تم اختيار ' + coins + ' عملة. الإجمالي: $' + parseFloat(price).toFixed(2) + '\n تم الشحن بنجاح ');
  });

  // login button demo
  const loginBtn = document.getElementById('loginBtn');
  loginBtn.addEventListener('click', function(){
    alert('   .');
  });
});