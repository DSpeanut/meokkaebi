# 먹깨비 (Meokkaebi) - Korean Recipe Finder

A React web app that suggests Korean recipes based on the ingredients you have. Features ingredient matching, recipe details, and integrated YouTube video tutorials.

**Meokkaebi (먹깨비)** - A playful Korean word combining "먹다" (to eat) + "깨비" (goblin/spirit), meaning "eating goblin" or someone who loves to eat!

## Features

- 🥘 **Ingredient-Based Recipe Search**: Add ingredients you have and find matching Korean recipes
- 📊 **Smart Matching Algorithm**: Shows match percentage and highlights available vs missing ingredients
- 🎥 **YouTube Integration**: Automatically fetches and displays relevant Korean cooking videos
- 📱 **Responsive Design**: Works on desktop and mobile browsers
- 🎨 **Korean Floral Theme**: Beautiful UI inspired by traditional Korean patterns

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. YouTube API Configuration

To enable automatic video embedding, you need a YouTube Data API key:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable "YouTube Data API v3"
4. Create credentials (API Key)
5. Copy your API key

Create a `.env` file in the project root:
```
VITE_YOUTUBE_API_KEY=your_api_key_here
```

**Important**: The `.env` file is already in `.gitignore` and will NOT be committed to git.

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## How It Works

1. **Add Ingredients**: Enter ingredients you have (e.g., "kimchi", "rice", "egg")
2. **Browse Recipes**: See Korean recipes sorted by ingredient match percentage
3. **View Details**: Click a recipe card to open a modal with:
   - Full ingredient list (matched vs missing)
   - Step-by-step cooking instructions
   - Embedded YouTube video tutorial (searches "{Korean name} 레시피")
   - Recipe tags and metadata

## Tech Stack

- **Frontend**: React 19 + Vite 6
- **Styling**: Pure CSS with Korean floral color scheme
- **APIs**: YouTube Data API v3
- **Data**: Local JSON recipe database

## Project Structure

```
src/
├── components/
│   ├── IngredientInput.jsx    # Input field for adding ingredients
│   ├── IngredientList.jsx     # Display ingredient tags
│   ├── RecipeCard.jsx         # Recipe preview card
│   ├── RecipeList.jsx         # Grid of recipe cards
│   └── RecipeModal.jsx        # Full recipe details modal
├── data/
│   └── recipes.json           # Korean recipe database
├── utils/
│   ├── recipeMatcher.js       # Ingredient matching algorithm
│   └── youtubeApi.js          # YouTube API integration
├── App.jsx                    # Main app component
└── App.css                    # Styling
```

## Color Scheme

Inspired by traditional Korean floral patterns:
- **Teal**: #3FA89B (primary)
- **Coral**: #E76F6F (accent)
- **Soft Pink**: #F5B5C5 (highlight)
- **Navy**: #4A4063 (text)

## API Usage Notes

- YouTube API has a daily quota (10,000 units/day on free tier)
- Each video search uses ~100 quota units
- Videos are fetched when modal opens
- Fallback to YouTube search link if API fails or quota exceeded

## Security

- `.env` file is git-ignored to protect your API key
- Never commit API keys to version control
- For production, consider using a backend proxy to hide the API key

## License

This is a personal project for learning purposes.
