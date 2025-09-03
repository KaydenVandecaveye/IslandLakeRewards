import React, { useState } from "react";
import { 
    View, 
    Text, 
    StyleSheet, 
    SafeAreaView, 
    TouchableOpacity, 
    Pressable, 
    Modal, 
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { auth } from "@/config/firebase";
import { deleteUser } from "firebase/auth";
import { signOut } from "firebase/auth";
import { API_BASE_URL } from "@/api.config";

export default function Settings() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const handleLogOut = async () => {
    console.log("Attempting to log out user...")
    try {
        await signOut(auth);
        console.log("User logged out succesfully!");
        router.replace("/");
    }
    catch(e) {
        console.error("Error logging out: ", e);
    }
  }

  const handleDeleteAccount = async () => {
    console.log("Attempting to delete account...");

    const user = auth.currentUser;
    if (!user) return;

    setDeleteModalVisible(false);

    try {
      // delete data from firestore
      const res = await fetch(`${API_BASE_URL}/user/deleteUserData/${user.uid}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete user data");
      };

      await deleteUser(user);
      router.push("/");
      alert("Account deleted successfully");
    }
    catch (error: any) {
      if (error.code === "auth/requires-recent-login") {
        alert("Please log in again before deleting your account.");
        // redirect to login
        handleLogOut();
      } else {
        console.error("Error deleting account:", error);
      }
    }
  }

  return (
    <SafeAreaView style={styles.container}>

        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
            <Text style={styles.headerText}>Settings</Text>
        </View>

        {/* Settings Content */}
        <View style={styles.content}>
            <Pressable style={styles.optionBox} onPress={() => setModalVisible(true)}>
                <Text style={styles.optionText}>Log Out</Text>
                <Ionicons name="log-out-outline" size={20} color="#555" />
            </Pressable>

            <Pressable style={styles.optionBox} onPress={() => router.push("/settings/TOS")}>
                <Text style={styles.optionText}>Terms of Use</Text>
                <Ionicons name="document-text-outline" size={20} color="#555" />
            </Pressable>

            <Pressable style={styles.optionBox} onPress={() => router.push("/settings/PP")}>
                <Text style={styles.optionText}>Privacy Policy</Text>
                <Ionicons name="eye-off-outline" size={20} color="#555" />
            </Pressable>

            <Pressable style={styles.optionBox} onPress={() => setDeleteModalVisible(true)}>
                <Text style={styles.optionText}>Delete Account</Text>
                <Ionicons name="trash-outline" size={20} color="#555" />
            </Pressable>
        </View>

        {/* Logout Confirmation Modal */}
        <Modal
            transparent={true}
            visible={modalVisible}
            animationType="fade"
            onRequestClose={() => setModalVisible(false)}
        >
            <View style={styles.modalBackground}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalText}>Are you sure you want to log out?</Text>
                    <View style={styles.modalButtons}>
                      <TouchableOpacity
                          style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                          onPress={() => setModalVisible(false)}
                      >
                          <Text>Cancel</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                          style={[styles.modalButton, { backgroundColor: "#f55" }]}
                          onPress={handleLogOut}
                      >
                          <Text style={{ color: "#fff" }}>Log Out</Text>
                      </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>

        {/* Delete Account Confirmation Modal */}
        <Modal
            transparent={true}
            visible={deleteModalVisible}
            animationType="fade"
            onRequestClose={() => setDeleteModalVisible(false)}
        >
            <View style={styles.modalBackground}>
                <View style={styles.modalContainer}>
                    <Text style={styles.modalText}>Are you sure you want to delete your account?</Text>
                    <View style={styles.modalButtons}>
                      <TouchableOpacity
                          style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                          onPress={() => setDeleteModalVisible(false)}
                      >
                          <Text>Cancel</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                          style={[styles.modalButton, { backgroundColor: "#f55" }]}
                          onPress={handleDeleteAccount}
                      >
                          <Text style={{ color: "#fff" }}>Delete Account</Text>
                      </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>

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
    flexDirection: "row",       
    justifyContent: "space-between",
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
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 10,
    width: "80%",
  },
  modalText: { fontSize: 16, marginBottom: 20, textAlign: "center" },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 5,
  },
});
