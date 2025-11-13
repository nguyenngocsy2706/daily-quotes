// screens/FavoritesScreen.js
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useState } from "react";
import { Animated, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { getFavorites, removeFavorite } from "../utils/storage";

const FavoriteItem = ({ item, onRemove }) => {
    const itemFade = useState(new Animated.Value(0))[0];

    useEffect(() => {
        Animated.timing(itemFade, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }, []);

    const handleRemove = async () => {
        // Fade out trước khi remove
        Animated.timing(itemFade, { toValue: 0, duration: 300, useNativeDriver: true }).start(async () => {
            await removeFavorite(item);
            onRemove(item); // thông báo parent reload
        });
    };

    return (
        <Animated.View style={[styles.itemContainer, { opacity: itemFade }]}>
            <Text style={styles.itemText}>• {item}</Text>
            <TouchableOpacity onPress={handleRemove} style={styles.deleteButton}>
                <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
        </Animated.View>
    );
};


export default function FavoritesScreen() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadFavorites = async () => {
        setLoading(true);
        const favs = await getFavorites();
        setFavorites(favs);
        setLoading(false);
    };

    useEffect(() => { loadFavorites(); }, []);
    useFocusEffect(useCallback(() => { loadFavorites(); }, []));

    // Callback khi xóa
    const handleRemove = (quote) => {
        setFavorites(prev => prev.filter(q => q !== quote));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>❤️ Danh ngôn yêu thích</Text>
            {loading ? (
                <Text style={styles.emptyText}>Đang tải...</Text>
            ) : favorites.length === 0 ? (
                <Text style={styles.emptyText}>Chưa có danh ngôn nào được yêu thích</Text>
            ) : (
                <FlatList
                    data={favorites}
                    keyExtractor={(item, i) => i.toString()}
                    renderItem={({ item }) => <FavoriteItem item={item} onRemove={handleRemove} />}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    itemContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#e6f0ff",
        padding: 10,
        borderRadius: 15,
        marginBottom: 12,
        justifyContent: "space-between",
    },
    itemText: { fontSize: 18, flex: 1 },
    deleteButton: { paddingHorizontal: 10 },
    deleteText: { fontSize: 20 },
    container: { flex: 1, padding: 20, backgroundColor: "#fefefe" },
    title: { fontSize: 24, fontWeight: "bold", marginBottom: 15, textAlign: "center", color: "#4a90e2" },
    emptyText: { fontSize: 16, textAlign: "center", marginTop: 50, color: "#888" },
});
