import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert
} from 'react-native';
import { useRouter } from "expo-router";
import { auth, db } from '../../config/firebase';

export default function ProfileInfo() {
    const router = useRouter();
    const user = auth.currentUser;
    const [userData, setUserData] = useState<any>(null);

    return (
        <ScrollView style={styles.container}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Text style={styles.backButtonText}>← Back</Text>
            </TouchableOpacity>
            
            {/* Avatar */}
            <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                <Text style={styles.avatarText}>SJ</Text>
                </View>
                <Text style={styles.name}>Sarah Johnson</Text>
                <Text style={styles.email}>sarah.johnson@email.com</Text>
            </View>

            {/* Form Fields */}
            <View style={styles.form}>
                <View style={styles.field}>
                    <Text style={styles.label}>First Name</Text>
                    <TextInput style={styles.input} value="Sarah" />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Last Name</Text>
                    <TextInput style={styles.input} value="Johnson" />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput style={styles.input} value="sarah.johnson@email.com" />
                </View>

                <View style={styles.field}>
                    <Text style={styles.label}>Phone</Text>
                    <TextInput style={styles.input} value="+1 555 123 4567" />
                </View>

                <TouchableOpacity style={styles.saveButton}>
                <   Text style={styles.saveText}>Save Changes</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: "10%",
    marginTop: "20%",
  },
  avatar: {
    width: 80,
    height: 80,
    backgroundColor: '#007AFF',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#666',
  },
  form: {
    gap: 20,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  saveText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  backButtonText: {
    fontSize: 16,
    color: "#3c847e",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 5,
    zIndex: 1,
  },
});
