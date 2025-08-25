import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { getIdeas } from "../utils/storage";
import { useThemeContext } from "../utils/ThemeContext";

export default function LeaderboardScreen() {
  const [topIdeas, setTopIdeas] = useState([]);
  const { theme } = useThemeContext();
  const isDark = theme === "dark";

  const fetchLeaderboard = async () => {
    const data = await getIdeas();
    if (!data || data.length === 0) {
      Toast.show({ type: "info", text1: "ℹ️ No Ideas Yet", text2: "Submit some ideas to see leaderboard!" });
      setTopIdeas([]);
      return;
    }
    const sorted = [...data].sort((a, b) => b.votes - a.votes).slice(0, 5);
    setTopIdeas(sorted);
  };

  useEffect(() => { fetchLeaderboard(); }, []);

  const getBadge = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return "⭐";
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#fff" }]}>
      <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>🏆 Leaderboard</Text>
      {topIdeas.length === 0 ? (
        <Text style={[styles.empty, { color: isDark ? "#aaa" : "gray" }]}>No ideas submitted yet!</Text>
      ) : (
        <FlatList
          data={topIdeas}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={[styles.card, { backgroundColor: isDark ? "#1e1e1e" : "#f1f1f1" }]}>
              <Text style={[styles.rank, { color: isDark ? "#fff" : "#000" }]}>
                {getBadge(index)} {item.name}
              </Text>
              <Text style={{ color: isDark ? "#ccc" : "#000" }}>{item.tagline}</Text>
              <Text style={{ color: isDark ? "#ccc" : "#000" }}>Votes: {item.votes}</Text>
              <Text style={{ color: isDark ? "#ccc" : "#000" }}>Rating: {item.rating}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  empty: { fontSize: 16, textAlign: "center" },
  card: { padding: 15, marginBottom: 10, borderRadius: 10 },
  rank: { fontSize: 18, fontWeight: "bold" },
});
