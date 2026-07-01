import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

// Importar las pantallas
import HomeScreen from "./src/screens/inicio";
import ExploreScreen from "./src/screens/explorar";
import SavedScreen from "./src/screens/guardadas";
import ProfileScreen from "./src/screens/perfil";
import SettingsScreen from "./src/screens/ajustes";

const Tab = createBottomTabNavigator();

const COLOR_PRINCIPAL = "#34B87F";

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === "Home") {
              iconName = focused ? "home" : "home-outline";
            } else if (route.name === "Explore") {
              iconName = focused ? "search" : "search-outline";
            } else if (route.name === "Saved") {
              iconName = focused ? "bookmark" : "bookmark-outline";
            } else if (route.name === "Profile") {
              iconName = focused ? "person" : "person-outline";
            } else if (route.name === "Settings") {
              iconName = focused ? "settings" : "settings-outline";
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: COLOR_PRINCIPAL,
          tabBarInactiveTintColor: "gray",
          headerStyle: {
            backgroundColor: COLOR_PRINCIPAL,
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Inicio" }}
        />
        <Tab.Screen
          name="Explore"
          component={ExploreScreen}
          options={{ title: "Explorar" }}
        />
        <Tab.Screen
          name="Saved"
          component={SavedScreen}
          options={{ title: "Guardadas" }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ title: "Perfil" }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: "Ajustes" }}
        />
      </Tab.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
