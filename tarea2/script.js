const toggleBtn = document.getElementById('menu-toggle');
const menuList = document.getElementById('menu-list');

toggleBtn.addEventListener('click', () => {
  const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
  
  // cambiar estado
  toggleBtn.setAttribute('aria-expanded', !isExpanded);
  menuList.hidden = isExpanded; 
  
});
