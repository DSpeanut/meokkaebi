import { useState } from 'react';

function IngredientInput({ onAddIngredient, existingIngredients }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addIngredient();
  };

  const addIngredient = () => {
    const trimmed = inputValue.trim();

    if (trimmed === '') {
      return;
    }

    // Check for duplicates (case insensitive)
    const isDuplicate = existingIngredients.some(
      ing => ing.toLowerCase() === trimmed.toLowerCase()
    );

    if (isDuplicate) {
      alert('This ingredient is already added!');
      setInputValue('');
      return;
    }

    onAddIngredient(trimmed);
    setInputValue('');
  };

  return (
    <div className="ingredient-input-container">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="ingredient-input"
          placeholder="Type ingredient name (e.g., rice, kimchi, egg)..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-button">
          Add
        </button>
      </form>
    </div>
  );
}

export default IngredientInput;
