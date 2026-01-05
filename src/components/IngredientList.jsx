function IngredientList({ ingredients, onRemoveIngredient }) {
  if (ingredients.length === 0) {
    return (
      <div className="ingredient-list-empty">
        <p>No ingredients added yet. Start by adding some ingredients above!</p>
      </div>
    );
  }

  return (
    <div className="ingredient-list">
      <h3>Your Ingredients:</h3>
      <div className="ingredient-tags">
        {ingredients.map((ingredient, index) => (
          <div key={index} className="ingredient-tag">
            <span>{ingredient}</span>
            <button
              className="remove-button"
              onClick={() => onRemoveIngredient(ingredient)}
              aria-label={`Remove ${ingredient}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default IngredientList;
