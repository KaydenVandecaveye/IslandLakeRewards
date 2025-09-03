import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import Profile from "../components/tabs/Profile";
import Shop from "../components/tabs/Shop";
import { auth, db } from '../config/firebase';
import { doc, onSnapshot } from "firebase/firestore";
import { Ionicons } from '@expo/vector-icons';
import { UserData, useUser } from '@/UserContext';

export default function Main() {
  const [currentTab, setCurrentTab] = useState<'profile' | 'shop'>('profile');
  const {userData, setUserData} = useUser();
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;

  // fetch user data and listen for future changes to users doc
  useEffect(() => {
    if (!user) {
      Alert.alert("No user is signed in.");
      return;
    }

    

    const userDocRef = doc(db, "users", user.uid);

    const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
      console.log("Auth user:", user?.uid);
      console.log("Firestore docSnap.exists:", docSnap.exists());

    if (docSnap.exists()) {
        console.log("User Data: ", docSnap.data());
        
        // set userData context (only place where useUser should be used instead of useStrictUser)
        setUserData(docSnap.data() as UserData);
      } else {
        console.log("Error", "User data does not exist");
      }
      setLoading(false);
    }, (error) => {
      console.error("onSnapshot error:", error);
      console.log("Error", "Failed to load user data");
      setLoading(false);
    });

    return () => unsubscribe();

  }, [user]);

  if (loading) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color="#3c847e" />
        </View>
      );
    }

  return (
  
    <View style={styles.container}>

      {currentTab === 'profile' ? <Profile /> : <Shop />}
      <View style={styles.tabBar}>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setCurrentTab('profile')}
        >
          <Ionicons
            name="person-outline"
            size={28}
            color={currentTab === "profile" ? "#3c847e" : "#999"}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setCurrentTab('shop')}
        >
          <Ionicons
            name="cart-outline"
            size={28}
            color={currentTab === "shop" ? "#3c847e" : "#999"}
          />
        </TouchableOpacity>
      </View>

    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: 50,
    backgroundColor: '#F8F9FB'
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 20,
    backgroundColor: 'white', 
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 4,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginHorizontal: 10,
    borderRadius: 20,
    backgroundColor: 'white',
  },
  activeTab: {
    backgroundColor: '#3c847e',
  },
  tabText: {
    color: 'black',
    fontWeight: 'bold',
  },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});
