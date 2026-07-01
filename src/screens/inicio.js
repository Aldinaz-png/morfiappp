import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const COLOR_PRINCIPAL = "#34B87F";

// Datos dummy para las recetas
const recetas = Array.from({ length: 10 }, (_, i) => ({
  id: i.toString(),
  title: "Lorem ipsum dolor sit amet",
  author: "Lorem Ipsum",
  time: "30 min",
  difficulty: "Fácil",
  fire: true,
}));

const HomeScreen = () => {
  const renderRecipeCard = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardImage}>
        <Ionicons name="restaurant-outline" size={40} color="#ccc" />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.cardAuthor}>{item.author}</Text>
        <View style={styles.cardFooter}>
          <View style={styles.cardMeta}>
            <Ionicons name="time-outline" size={16} color="#666" />
            <Text style={styles.metaText}>{item.time}</Text>
            <Ionicons
              name="stats-chart-outline"
              size={16}
              color="#666"
              style={{ marginLeft: 10 }}
            />
            <Text style={styles.metaText}>{item.difficulty}</Text>
          </View>
          {item.fire && <Text style={styles.fireIcon}>🔥</Text>}
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inicio</Text>
        <Text style={styles.headerSubtitle}>Descubre nuevas recetas</Text>
      </View>
      <FlatList
        data={recetas}
        renderItem={renderRecipeCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: "#f8f9fa",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardImage: {
    height: 150,
    backgroundColor: "#e9ecef",
    justifyContent: "center",
    alignItems: "center",
  },
  cardContent: {
    padding: 14,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  cardAuthor: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaText: {
    fontSize: 13,
    color: "#666",
    marginLeft: 4,
  },
  fireIcon: {
    fontSize: 18,
  },
});

export default HomeScreen;
