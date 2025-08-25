import AsyncStorage from "@react-native-async-storage/async-storage";

const IDEAS_KEY = "startup_ideas";

// Save a new idea
export const saveIdea = async (idea) => {
  try {
    const existing = await AsyncStorage.getItem(IDEAS_KEY);
    const ideas = existing ? JSON.parse(existing) : [];
    ideas.push(idea);
    await AsyncStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
  } catch (error) {
    console.error("Error saving idea:", error);
  }
};

// Get all ideas
export const getIdeas = async () => {
  try {
    const data = await AsyncStorage.getItem(IDEAS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading ideas:", error);
    return [];
  }
};

// Update votes
export const updateIdeaVotes = async (id) => {
  try {
    const data = await AsyncStorage.getItem(IDEAS_KEY);
    let ideas = data ? JSON.parse(data) : [];
    ideas = ideas.map((idea) =>
      idea.id === id ? { ...idea, votes: idea.votes + 1 } : idea
    );
    await AsyncStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
  } catch (error) {
    console.error("Error updating votes:", error);
  }
};
