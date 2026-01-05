/**
 * Recipe Matching Algorithm
 * Matches user ingredients against recipes and calculates match scores
 */

/**
 * Normalize ingredient name for matching
 * - Convert to lowercase
 * - Remove common suffixes (s, es for plurals)
 * - Trim whitespace
 */
export function normalizeIngredient(ingredient) {
  let normalized = ingredient.toLowerCase().trim();

  // Remove plural 's' or 'es'
  if (normalized.endsWith('es')) {
    normalized = normalized.slice(0, -2);
  } else if (normalized.endsWith('s') && normalized.length > 3) {
    normalized = normalized.slice(0, -1);
  }

  return normalized;
}

/**
 * Check if a recipe ingredient is matched by user ingredients
 * Handles partial matching and alternatives
 */
export function isIngredientMatched(recipeIngredient, userIngredients) {
  const recipeIngName = normalizeIngredient(recipeIngredient.name);

  // Check direct match or partial match
  for (const userIng of userIngredients) {
    const userIngName = normalizeIngredient(userIng);

    // Check if either ingredient name contains the other
    if (recipeIngName.includes(userIngName) || userIngName.includes(recipeIngName)) {
      return true;
    }
  }

  // Check alternatives if they exist
  if (recipeIngredient.alternatives && recipeIngredient.alternatives.length > 0) {
    for (const alt of recipeIngredient.alternatives) {
      const altName = normalizeIngredient(alt);
      for (const userIng of userIngredients) {
        const userIngName = normalizeIngredient(userIng);
        if (altName.includes(userIngName) || userIngName.includes(altName)) {
          return true;
        }
      }
    }
  }

  return false;
}

/**
 * Calculate match score for a recipe based on user ingredients
 * Returns object with match statistics
 */
export function calculateMatchScore(recipe, userIngredients) {
  if (!userIngredients || userIngredients.length === 0) {
    return null;
  }

  let matchedCount = 0;
  const totalRequired = recipe.ingredients.length;
  const matchedIngredients = [];
  const missingIngredients = [];

  // Check each recipe ingredient
  recipe.ingredients.forEach(recipeIngredient => {
    if (isIngredientMatched(recipeIngredient, userIngredients)) {
      matchedCount++;
      matchedIngredients.push(recipeIngredient.name);
    } else {
      missingIngredients.push(recipeIngredient.name);
    }
  });

  const matchPercentage = Math.round((matchedCount / totalRequired) * 100);
  const missingCount = totalRequired - matchedCount;

  // Calculate weighted score
  // Favor high match percentage and penalize missing ingredients
  const score = matchPercentage - (missingCount * 5);

  return {
    matchedCount,
    totalRequired,
    matchPercentage,
    missingCount,
    score,
    matchedIngredients,
    missingIngredients
  };
}

/**
 * Find and sort recipes based on user ingredients
 * Returns recipes with match scores above threshold
 */
export function findMatchingRecipes(allRecipes, userIngredients, minMatchPercentage = 10) {
  if (!userIngredients || userIngredients.length === 0) {
    return [];
  }

  const recipesWithScores = [];

  // Calculate scores for all recipes
  allRecipes.forEach(recipe => {
    const matchScore = calculateMatchScore(recipe, userIngredients);

    if (matchScore && matchScore.matchPercentage >= minMatchPercentage) {
      recipesWithScores.push({
        ...recipe,
        matchScore
      });
    }
  });

  // Sort by score (highest first)
  // Secondary sort: by match percentage
  // Tertiary sort: by total time (faster first)
  recipesWithScores.sort((a, b) => {
    if (b.matchScore.score !== a.matchScore.score) {
      return b.matchScore.score - a.matchScore.score;
    }
    if (b.matchScore.matchPercentage !== a.matchScore.matchPercentage) {
      return b.matchScore.matchPercentage - a.matchScore.matchPercentage;
    }
    return a.totalTime - b.totalTime;
  });

  return recipesWithScores;
}

/**
 * Get all unique ingredients from all recipes
 * Useful for autocomplete suggestions
 */
export function getAllIngredients(allRecipes) {
  const ingredientsSet = new Set();

  allRecipes.forEach(recipe => {
    recipe.ingredients.forEach(ing => {
      ingredientsSet.add(ing.name);

      // Add alternatives as well
      if (ing.alternatives) {
        ing.alternatives.forEach(alt => ingredientsSet.add(alt));
      }
    });
  });

  return Array.from(ingredientsSet).sort();
}
