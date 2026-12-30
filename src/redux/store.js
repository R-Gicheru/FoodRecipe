import { configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import favoritesReducer, { setFavorites } from './favoritesSlice';

const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});

// Load the saved favorites once, then save them again whenever they change
const loadFavorites = async () => {
  try {
    const raw = await AsyncStorage.getItem('favorites');
    if (raw) {
      store.dispatch(setFavorites(JSON.parse(raw)));
    }
  } catch (error) {
    console.error('Error loading favorites:', error);
  }

  let saved = store.getState().favorites.favoriterecipes;
  store.subscribe(() => {
    const current = store.getState().favorites.favoriterecipes;
    if (current !== saved) {
      saved = current;
      AsyncStorage.setItem('favorites', JSON.stringify(current)).catch((error) =>
        console.error('Error saving favorites:', error)
      );
    }
  });
};

loadFavorites();

export default store;
