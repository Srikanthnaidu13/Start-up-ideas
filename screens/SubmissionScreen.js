import { useState } from "react";
import { Button, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import Toast from "react-native-toast-message";
import { saveIdea } from "../utils/storage";
import { useThemeContext } from "../utils/ThemeContext";

export default function SubmissionScreen({ navigation }) {
  const [name, setName] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");

  const { theme, toggleTheme } = useThemeContext();
  const isDark = theme === "dark";

  // Fake AI rating
  const generateRating = () => Math.floor(Math.random() * 101);

  const handleSubmit = async () => {
    if (!name || !tagline || !description) {
      Toast.show({ type: "error", text1: "⚠️ Error", text2: "Please fill all fields" });
      return;
    }

    const newIdea = {
      id: Date.now().toString(),
      name,
      tagline,
      description,
      rating: generateRating(),
      votes: 0,
    };

    await saveIdea(newIdea);
    Toast.show({ type: "success", text1: "✅ Idea Submitted!", text2: "Your idea was added 🎉" });

    setName(""); setTagline(""); setDescription("");
    navigation.navigate("Ideas");
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#f5f5f5" }]}>
      <View style={styles.toggleRow}>
        <Text style={{ color: isDark ? "#fff" : "#000", marginRight: 10 }}>
          {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>Submit Your Startup Idea 🚀</Text>

      <TextInput
        style={[styles.input, { backgroundColor: isDark ? "#1e1e1e" : "#fff", color: isDark ? "#fff" : "#000" }]}
        placeholder="Startup Name"
        placeholderTextColor={isDark ? "#aaa" : "#666"}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={[styles.input, { backgroundColor: isDark ? "#1e1e1e" : "#fff", color: isDark ? "#fff" : "#000" }]}
        placeholder="Tagline"
        placeholderTextColor={isDark ? "#aaa" : "#666"}
        value={tagline}
        onChangeText={setTagline}
      />
      <TextInput
        style={[styles.input, { height: 100, backgroundColor: isDark ? "#1e1e1e" : "#fff", color: isDark ? "#fff" : "#000" }]}
        placeholder="Description"
        placeholderTextColor={isDark ? "#aaa" : "#666"}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Button title="Submit Idea" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  toggleRow: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
});
