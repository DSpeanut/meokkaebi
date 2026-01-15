/**
 * Recipe Matching Algorithm
 * Matches user ingredients against recipes and calculates match scores
 */

/**
 * Basic ingredients that are assumed to always be available
 * These are automatically included when matching recipes
 */
export const BASIC_INGREDIENTS = [
  'salt',
  'sugar',
  'black pepper',
  'garlic',
  'soy sauce',
  'gochugaru',
  'vegetable oil',
  'gochujang'
];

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

  // Combine user ingredients with basic ingredients
  const allAvailableIngredients = [...userIngredients, ...BASIC_INGREDIENTS];

  let matchedCount = 0;
  let userIngredientMatchCount = 0;
  let basicOnlyMatchCount = 0;
  const totalRequired = recipe.ingredients.length;
  const matchedIngredients = [];
  const missingIngredients = [];
  const basicIngredientsMatched = [];
  const userIngredientsMatched = [];

  // Check each recipe ingredient
  recipe.ingredients.forEach(recipeIngredient => {
    const matchedByUser = isIngredientMatched(recipeIngredient, userIngredients);
    const matchedByBasic = isIngredientMatched(recipeIngredient, BASIC_INGREDIENTS);

    if (matchedByUser || matchedByBasic) {
      matchedCount++;
      matchedIngredients.push(recipeIngredient.name);

      if (matchedByUser) {
        // Matched by user-selected ingredient (higher priority)
        userIngredientMatchCount++;
        userIngredientsMatched.push(recipeIngredient.name);
      } else if (matchedByBasic) {
        // Matched only by basic ingredient (lower priority)
        basicOnlyMatchCount++;
        basicIngredientsMatched.push(recipeIngredient.name);
      }
    } else {
      missingIngredients.push(recipeIngredient.name);
    }
  });

  const matchPercentage = Math.round((matchedCount / totalRequired) * 100);
  const missingCount = totalRequired - matchedCount;

  // Calculate weighted score with improved prioritization
  // User-selected ingredient matches are worth more than basic ingredient matches
  const userMatchWeight = 10; // Points per user ingredient match
  const basicMatchWeight = 2;  // Points per basic ingredient match
  const missingPenalty = 5;    // Penalty per missing ingredient

  const score =
    (userIngredientMatchCount * userMatchWeight) +
    (basicOnlyMatchCount * basicMatchWeight) -
    (missingCount * missingPenalty);

  return {
    matchedCount,
    totalRequired,
    matchPercentage,
    missingCount,
    score,
    matchedIngredients,
    missingIngredients,
    basicIngredientsMatched,
    userIngredientsMatched,
    userIngredientMatchCount,
    basicOnlyMatchCount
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
  // Primary: weighted score (prioritizes user ingredient matches)
  // Secondary: user ingredient match count
  // Tertiary: match percentage
  // Quaternary: total time (faster first)
  recipesWithScores.sort((a, b) => {
    // Primary: weighted score
    if (b.matchScore.score !== a.matchScore.score) {
      return b.matchScore.score - a.matchScore.score;
    }
    // Secondary: user ingredient matches
    if (b.matchScore.userIngredientMatchCount !== a.matchScore.userIngredientMatchCount) {
      return b.matchScore.userIngredientMatchCount - a.matchScore.userIngredientMatchCount;
    }
    // Tertiary: match percentage
    if (b.matchScore.matchPercentage !== a.matchScore.matchPercentage) {
      return b.matchScore.matchPercentage - a.matchScore.matchPercentage;
    }
    // Quaternary: cooking time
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
