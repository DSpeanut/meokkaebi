function RecipeFilter({ filters, onFilterChange }) {
  const toggleFilter = (filterType, value) => {
    onFilterChange(filterType, value);
  };

  return (
    <div className="recipe-filter">
      <h3>Filter Recipes</h3>
      <div className="filter-groups">
        <div className="filter-group">
          <label>Spice Level:</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filters.spicy === null ? 'active' : ''}`}
              onClick={() => toggleFilter('spicy', null)}
            >
              All
            </button>
            <button
              className={`filter-btn ${filters.spicy === false ? 'active' : ''}`}
              onClick={() => toggleFilter('spicy', false)}
            >
              Non-Spicy
            </button>
            <button
              className={`filter-btn ${filters.spicy === true ? 'active' : ''}`}
              onClick={() => toggleFilter('spicy', true)}
            >
              Spicy
            </button>
          </div>
        </div>

        <div className="filter-group">
          <label>Type:</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filters.soup === null ? 'active' : ''}`}
              onClick={() => toggleFilter('soup', null)}
            >
              All
            </button>
            <button
              className={`filter-btn ${filters.soup === false ? 'active' : ''}`}
              onClick={() => toggleFilter('soup', false)}
            >
              Non-Soup
            </button>
            <button
              className={`filter-btn ${filters.soup === true ? 'active' : ''}`}
              onClick={() => toggleFilter('soup', true)}
            >
              Soup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeFilter;
