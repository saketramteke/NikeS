function showAlert() {
  alert("Welcome to Nike Luxe Collection — Explore exclusive designs now!");
}

// Example interactive hover button animation
const buttons = document.querySelectorAll('button');
buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.05)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1)';
  });
});
