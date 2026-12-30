import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriterecipes: [], // Updated to handle favorite articles
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    // Remove the recipe if it is already a favorite, otherwise add it
    toggleFavorite: (state, action) => {
      const index = state.favoriterecipes.findIndex(
        (recipe) => recipe.idFood === action.payload.idFood
      );
      if (index >= 0) {
        state.favoriterecipes.splice(index, 1);
      } else {
        state.favoriterecipes.push(action.payload);
      }
    },
    // Replace the whole list (used when loading saved favorites)
    setFavorites: (state, action) => {
      state.favoriterecipes = action.payload;
    },
    // After editing a recipe, refresh its copy here if it is a favorite
    updateFavorite: (state, action) => {
      const index = state.favoriterecipes.findIndex(
        (recipe) => recipe.idFood === action.payload.idFood
      );
      if (index >= 0) {
        state.favoriterecipes[index] = action.payload;
      }
    },
    // After deleting a recipe, remove it by its idFood
    removeFavorite: (state, action) => {
      state.favoriterecipes = state.favoriterecipes.filter(
        (recipe) => recipe.idFood !== action.payload
      );
    },
  },
});

export const { toggleFavorite, setFavorites, updateFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
