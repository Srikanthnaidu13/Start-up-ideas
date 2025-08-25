import * as Clipboard from "expo-clipboard";
import { useEffect, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import { getIdeas, updateIdeaVotes } from "../utils/storage";
import { useThemeContext } from "../utils/ThemeContext";

export default function IdeaListScreen() {
  const [ideas, setIdeas] = useState([]);
  const { theme } = useThemeContext();
  const isDark = theme === "dark";

  const fetchIdeas = async () => {
    const data = await getIdeas();
    setIdeas(data);
  };

  const handleVote = async (id) => {
    await updateIdeaVotes(id);
    fetchIdeas();
    Toast.show({ type: "success", text1: "👍 Voted!", text2: "You upvoted this idea 🚀" });
  };

  const handleShare = async (idea) => {
    const text = `🚀 ${idea.name}\n💡 ${idea.tagline}\n📜 ${idea.description}\n⭐ Rating: ${idea.rating}\n👍 Votes: ${idea.votes}`;
    await Clipboard.setStringAsync(text);
    Toast.show({ type: "info", text1: "📋 Idea Copied!", text2: "You can now share it anywhere" });
  };

  useEffect(() => { fetchIdeas(); }, []);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#fff" }]}>
      <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>All Startup Ideas 💡</Text>

      <FlatList
        data={ideas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: isDark ? "#1e1e1e" : "#f9f9f9" }]}>
            <Text style={[styles.name, { color: isDark ? "#fff" : "#000" }]}>{item.name}</Text>
            <Text style={{ color: isDark ? "#ccc" : "#000" }}>{item.tagline}</Text>
            <Text style={{ color: isDark ? "#ccc" : "#000" }}>Rating: {item.rating}</Text>
            <Text style={{ color: isDark ? "#ccc" : "#000" }}>Votes: {item.votes}</Text>

            <Button title="Upvote 👍" onPress={() => handleVote(item.id)} />
            <TouchableOpacity style={{ marginTop: 8 }}>
              <Button title="Share 📤" onPress={() => handleShare(item)} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  card: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  name: { fontSize: 18, fontWeight: "bold" },
});
