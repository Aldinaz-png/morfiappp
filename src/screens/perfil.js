import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";

const COLOR_PRINCIPAL = "#34B87F";

const ProfileScreen = () => {
  const user = {
    name: "María Cocina",
    handle: "@mariacocina",
    bio: "Amante de la cocina casera y los buenos sabores. Comparto recetas fáciles, ricas y hechas con amor.",
    stats: {
      recipes: 56,
      followers: 1248,
      following: 320,
    },
  };

  const recipes = [
    {
      id: "1",
      title: "Pasta cremosa con champiñones",
      time: "30 min",
      difficulty: "Fácil",
      likes: 128,
    },
    {
      id: "2",
      title: "Tostada de aguacate con huevo",
      time: "15 min",
      difficulty: "Fácil",
      likes: 93,
    },
    {
      id: "3",
      title: "Brownies de chocolate",
      time: "45 min",
      difficulty: "Media",
      likes: 156,
    },
  ];

  const collections = [
    { id: "1", name: "Comida reconfortante", count: 12 },
    { id: "2", name: "Postres favoritos", count: 8 },
    { id: "3", name: "Recetas rápidas", count: 15 },
    { id: "4", name: "Desayuno", count: 7 },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Encabezado del perfil */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=5" }}
            style={styles.avatar}
          />
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.handle}>{user.handle}</Text>
        <Text style={styles.bio}>{user.bio}</Text>

        {/* Estadísticas */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user.stats.recipes}</Text>
            <Text style={styles.statLabel}>Recetas</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user.stats.followers}</Text>
            <Text style={styles.statLabel}>Seguidores</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{user.stats.following}</Text>
            <Text style={styles.statLabel}>Siguiendo</Text>
          </View>
        </View>

        {/* Botones de acción */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={[styles.button, styles.editButton]}>
            <Text style={styles.buttonText}>Editar perfil</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.newRecipeButton]}>
            <Text style={styles.buttonText}>Nueva receta</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Sección Mis recetas */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis recetas</Text>
        {recipes.map((recipe) => (
          <View key={recipe.id} style={styles.recipeCard}>
            <Text style={styles.recipeTitle}>{recipe.title}</Text>
            <View style={styles.recipeMeta}>
              <Text style={styles.recipeMetaText}>{recipe.time}</Text>
              <Text style={styles.recipeMetaText}>• {recipe.difficulty}</Text>
              <Text style={styles.recipeMetaText}>• ❤️ {recipe.likes}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Sección Mis colecciones */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Mis colecciones</Text>
        <View style={styles.collectionsGrid}>
          {collections.map((item) => (
            <View key={item.id} style={styles.collectionCard}>
              <Text style={styles.collectionName}>{item.name}</Text>
              <Text style={styles.collectionCount}>{item.count} recetas</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Mensaje de motivación */}
      <View style={styles.motivationContainer}>
        <Text style={styles.motivationText}>¡Sigue así!</Text>
        <Text style={styles.motivationSubtext}>
          Llevas 12 recetas compartidas esta semana.
        </Text>
        <TouchableOpacity style={styles.statsButton}>
          <Text style={styles.statsButtonText}>Ver estadísticas</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  avatarContainer: {
    marginBottom: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: COLOR_PRINCIPAL,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  handle: {
    fontSize: 16,
    color: "#555",
    marginBottom: 5,
  },
  bio: {
    fontSize: 14,
    color: "#333",
    textAlign: "center",
    marginHorizontal: 20,
    marginBottom: 15,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginVertical: 10,
  },
  statItem: {
    alignItems: "center",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  statLabel: {
    fontSize: 14,
    color: "#555",
  },
  actionButtons: {
    flexDirection: "row",
    marginTop: 10,
    width: "100%",
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 5,
  },
  editButton: {
    backgroundColor: COLOR_PRINCIPAL,
  },
  newRecipeButton: {
    backgroundColor: "#ff6b6b",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#ffffff",
    marginTop: 10,
    borderRadius: 10,
    marginHorizontal: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1a1a1a",
  },
  recipeCard: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1a1a1a",
  },
  recipeMeta: {
    flexDirection: "row",
    marginTop: 4,
  },
  recipeMetaText: {
    fontSize: 14,
    color: "#777",
    marginRight: 8,
  },
  collectionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  collectionCard: {
    width: "48%",
    backgroundColor: "#f8f9fa",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  collectionName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    textAlign: "center",
  },
  collectionCount: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },
  motivationContainer: {
    backgroundColor: "#fff",
    marginTop: 10,
    marginHorizontal: 10,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  motivationText: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLOR_PRINCIPAL,
  },
  motivationSubtext: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
    marginBottom: 15,
  },
  statsButton: {
    backgroundColor: COLOR_PRINCIPAL,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  statsButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default ProfileScreen;
