import React from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Settings() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>

        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
            <Text style={styles.headerText}>Settings</Text>
        </View>

        {/* Mock Content */}
        <View style={styles.content}>
            <Pressable style={styles.optionBox} onPress={() => console.log("Profile tapped")}>
                <Text style={styles.optionText}>Profile Information</Text>
                <Ionicons name="person-outline" size={20} color="#555" />
            </Pressable>

            <Pressable style={styles.optionBox} onPress={() => console.log("Log Out tapped")}>
                <Text style={styles.optionText}>Log Out</Text>
                <Ionicons name="log-out-outline" size={20} color="#555" />
            </Pressable>
        </View>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "600",
  },
  content: {
    padding: 20,
    gap: 15, // adds spacing between items (RN >= 0.71)
  },
  optionBox: {
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2, // for Android shadow

    flexDirection: "row",        // <-- row for text + icon
    justifyContent: "space-between", // <-- text left, icon right
    alignItems: "center",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
  },
  
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 1,
  },
  backButtonText: {
    fontSize: 16,
    color: "#3c847e",
  },
});
