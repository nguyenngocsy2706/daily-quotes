// utils/storage.js
import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITES_KEY = "favorite_quotes";

// Lấy danh sách favorite quotes
export const getFavorites = async () => {
    try {
        const value = await AsyncStorage.getItem(FAVORITES_KEY);
        return value ? JSON.parse(value) : [];
    } catch (e) {
        console.error("Error getting favorites:", e);
        return [];
    }
};

// Thêm quote vào favorites
export const addFavorite = async (quote) => {
    try {
        const favorites = await getFavorites();
        if (!favorites.includes(quote)) {
            const updated = [...favorites, quote];
            await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
        }
    } catch (e) {
        console.error("Error adding favorite:", e);
    }
};

// Xóa quote khỏi favorites
export const removeFavorite = async (quote) => {
    try {
        const favorites = await getFavorites();
        const updated = favorites.filter((q) => q !== quote);
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    } catch (e) {
        console.error("Error removing favorite:", e);
    }
};
