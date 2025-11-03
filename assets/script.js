function toggleTheme(){
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function filterCards(containerSelector, inputSelector, tagSelector){
  const input = document.querySelector(inputSelector);
  const container = document.querySelector(containerSelector);
  if(!input || !container) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    container.querySelectorAll('[data-card]').forEach(card => {
      const txt = card.innerText.toLowerCase();
      card.style.display = txt.includes(q) ? '' : 'none';
    });
  });
  if(tagSelector){
    container.addEventListener('click', (e) => {
      const t = e.target.closest(tagSelector);
      if(!t) return;
      const tag = t.dataset.tag;
      input.value = tag;
      input.dispatchEvent(new Event('input'));
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  filterCards('#recipesGrid', '#searchRecipes', '.js-tag');
  filterCards('#categoriesGrid', '#searchCategories');
});

function printRecipe(){ window.print(); }
