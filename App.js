import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { DarkTheme, DefaultTheme, NavigationContainer } from "@react-navigation/native";
import Toast from "react-native-toast-message";

import IdeaListScreen from "./screens/IdeaListScreen";
import LeaderboardScreen from "./screens/LeaderboardScreen";
import SubmissionScreen from "./screens/SubmissionScreen";
import { ThemeProvider, useThemeContext } from "./utils/ThemeContext";

const Tab = createBottomTabNavigator();

function AppTabs() {
  const { theme } = useThemeContext();

  return (
    <NavigationContainer theme={theme === "light" ? DefaultTheme : DarkTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === "Startup Ideas") {
              iconName = "add-circle";
            } else if (route.name === "Ideas") {
              iconName = "list";
            } else if (route.name === "Leaderboard") {
              iconName = "trophy";
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "gray",
        })}
      >
        {/* Changed "Submit" → "Startup Ideas" */}
        <Tab.Screen name="Startup Ideas" component={SubmissionScreen} />
        <Tab.Screen name="Ideas" component={IdeaListScreen} />
        <Tab.Screen name="Leaderboard" component={LeaderboardScreen} />
      </Tab.Navigator>
      <Toast />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppTabs />
    </ThemeProvider>
  );
}
