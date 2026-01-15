import { BASIC_INGREDIENTS } from '../utils/recipeMatcher';

function IngredientList({ ingredients, onRemoveIngredient }) {
  if (ingredients.length === 0) {
    return (
      <div className="ingredient-list-empty">
        <p>No ingredients added yet. Start by adding some ingredients above!</p>
        <div className="basic-ingredients-info">
          <p className="basic-ingredients-label">✓ Basic ingredients always available:</p>
          <div className="basic-ingredients-tags">
            {BASIC_INGREDIENTS.map((ing, index) => (
              <span key={index} className="basic-ingredient-tag">{ing}</span>
            ))}
          </div>
        </div>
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
      <div className="basic-ingredients-info">
        <p className="basic-ingredients-label">✓ Basic ingredients always available:</p>
        <div className="basic-ingredients-tags">
          {BASIC_INGREDIENTS.map((ing, index) => (
            <span key={index} className="basic-ingredient-tag">{ing}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default IngredientList;
