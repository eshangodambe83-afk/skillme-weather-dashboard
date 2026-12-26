// Starter script for Week 1.
// Real weather API data and search functionality will be wired up in upcoming weeks.
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');

if (searchForm && searchInput) {
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
  });
}
