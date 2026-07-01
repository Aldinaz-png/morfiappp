import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const COLOR_PRINCIPAL = "#34B87F";

// Datos de ejemplo para categorías
const categorias = [
  { id: "1", name: "Todas", icon: "grid-outline" },
  { id: "2", name: "Pastas", icon: "restaurant-outline" },
  { id: "3", name: "Postres", icon: "ice-cream-outline" },
  { id: "4", name: "Carnes", icon: "pizza-outline" },
  { id: "5", name: "Vegano", icon: "leaf-outline" },
  { id: "6", name: "Rápido", icon: "timer-outline" },
];

// Datos de ejemplo para recetas
const recetasExplorar = [
  {
    id: "1",
    title: "Pasta carbonara",
    author: "Chef italiano",
    time: "25 min",
    difficulty: "Media",
    rating: 4.5,
  },
  {
    id: "2",
    title: "Tarta de queso",
    author: "Dulce Hogar",
    time: "60 min",
    difficulty: "Media",
    rating: 4.8,
  },
  {
    id: "3",
    title: "Ensalada César",
    author: "Saludable",
    time: "15 min",
    difficulty: "Fácil",
    rating: 4.2,
  },
  {
    id: "4",
    title: "Paella de mariscos",
    author: "Cocina Española",
    time: "45 min",
    difficulty: "Difícil",
    rating: 4.7,
  },
];

const ExploreScreen = () => {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("1");

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item.id && styles.categoryButtonActive,
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Ionicons
        name={item.icon}
        size={20}
        color={selectedCategory === item.id ? "#fff" : COLOR_PRINCIPAL}
      />
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item.id && styles.categoryTextActive,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderRecipeItem = ({ item }) => (
    <TouchableOpacity style={styles.recipeCard}>
      <View style={styles.recipeHeader}>
        <View style={styles.recipeImagePlaceholder}>
          <Ionicons name="restaurant-outline" size={30} color="#ccc" />
        </View>
        <View style={styles.recipeInfo}>
          <Text style={styles.recipeTitle}>{item.title}</Text>
          <Text style={styles.recipeAuthor}>{item.author}</Text>
        </View>
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={16} color="#ffc107" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>
      <View style={styles.recipeFooter}>
        <View style={styles.recipeMeta}>
          <Ionicons name="time-outline" size={14} color="#666" />
          <Text style={styles.metaText}>{item.time}</Text>
        </View>
        <View style={styles.recipeMeta}>
          <Ionicons name="stats-chart-outline" size={14} color="#666" />
          <Text style={styles.metaText}>{item.difficulty}</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="heart-outline" size={20} color="#ff6b6b" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar recetas..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor="#999"
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText("")}>
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.categoriesContainer}>
        <FlatList
          data={categorias}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      <FlatList
        data={recetasExplorar}
        renderItem={renderRecipeItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.resultsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={60} color="#ccc" />
            <Text style={styles.emptyText}>No se encontraron recetas</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: "#1a1a1a",
  },
  categoriesContainer: {
    marginBottom: 12,
  },
  categoriesList: {
    paddingHorizontal: 16,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  categoryButtonActive: {
    backgroundColor: COLOR_PRINCIPAL,
    borderColor: COLOR_PRINCIPAL,
  },
  categoryText: {
    marginLeft: 4,
    fontSize: 14,
    color: COLOR_PRINCIPAL,
  },
  categoryTextActive: {
    color: "#fff",
  },
  resultsList: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  recipeCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  recipeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  recipeImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  recipeInfo: {
    flex: 1,
    marginLeft: 10,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  recipeAuthor: {
    fontSize: 14,
    color: "#777",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    fontSize: 14,
    color: "#1a1a1a",
    marginLeft: 2,
  },
  recipeFooter: {
    flexDirection: "row",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
    paddingTop: 8,
  },
  recipeMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
  },
  metaText: {
    fontSize: 13,
    color: "#666",
    marginLeft: 4,
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    marginTop: 10,
  },
});

export default ExploreScreen;
