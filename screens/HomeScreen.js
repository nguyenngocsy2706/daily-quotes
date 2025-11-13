import { useRef, useState } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { addFavorite } from "../utils/storage";

const quotes = [
    "Hãy sống như thể bạn sẽ chết vào ngày mai. Học như thể bạn sẽ sống mãi mãi.",
    "Không có gì là không thể với một trái tim kiên định.",
    "Thành công không phải là chìa khóa của hạnh phúc. Hạnh phúc mới là chìa khóa của thành công.",
    "Cuộc sống giống như đi xe đạp, muốn giữ thăng bằng bạn phải tiếp tục di chuyển.",
];

export default function HomeScreen() {
    const [quote, setQuote] = useState(quotes[Math.floor(Math.random() * quotes.length)]);
    const fadeAnim = useRef(new Animated.Value(1)).current;

    const nextQuote = () => {
        Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => {
            const random = quotes[Math.floor(Math.random() * quotes.length)];
            setQuote(random);
            Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }).start();
        });
    };

    const favoriteQuote = async () => {
        await addFavorite(quote);
        alert("Đã thêm vào yêu thích ❤️");
    };

    return (
        <View style={styles.container}>
            <Animated.Text style={[styles.quote, { opacity: fadeAnim }]}>{quote}</Animated.Text>
            <View style={styles.buttons}>
                <TouchableOpacity onPress={nextQuote} style={styles.button}>
                    <Text style={styles.buttonText}>Quote mới 🔄</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={favoriteQuote} style={styles.heartButton}>
                    <Text style={styles.heart}>❤️</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#fefefe" },
    quote: { fontSize: 22, fontStyle: "italic", textAlign: "center", marginBottom: 30, color: "#333" },
    buttons: { flexDirection: "row", alignItems: "center", gap: 15 },
    button: { backgroundColor: "#4a90e2", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 25 },
    buttonText: { color: "#fff", fontSize: 16 },
    heartButton: { padding: 10 },
    heart: { fontSize: 28 },
});
