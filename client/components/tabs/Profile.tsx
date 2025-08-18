import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Pressable } from 'react-native';
import Inventory from '../ui/Inventory';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type ProfileProps = {
    userData: any; 
};

type InventoryItem = {
  id: number;
  name: string;
  description?: string;
  quantity: number;
};

const Profile: React.FC<ProfileProps> = ({ userData }) => {
  const router = useRouter();
  // const [inventory, setInventory] = React.useState<InventoryItem[]>([]);

  // useEffect(() => {
  //   const fetchInventory = async () => {
  //     try {
  //       const res = await fetch(`http://localhost:5002/user/get-inventory?uid=${userData.uid}`);
  //       const data = await res.json();

  //       setInventory(data);
  //       console.log("Fetched inventory: ", data);
  //     }
  //     catch(e) {
  //       console.error("Failed to fetch inventory", e);
  //     }
  //   };

  //   fetchInventory();
  // }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <Pressable style={{top:5, right:25, position:'absolute'}}
        onPress={() => router.push("/Settings")}
        >
          <Ionicons name='settings' size={30} color='black'/>
        </Pressable>

        <Text style={styles.header}>Profile</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{userData?.email || 'N/A'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Points</Text>
          <Text style={styles.value}>{userData?.points ?? 0}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>User Number</Text>
          <Text style={styles.value}>{userData?.userNumber ?? 'N/A'}</Text>
        </View>

        <View style={{marginTop: 12}}>
          <Text style={styles.header}>Inventory</Text>
          <Inventory items={userData.items} uid = {userData.uid} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
  },
  content: {
    padding: 24,
  },
  header: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 32,
    textAlign: 'center',
    color: '#1A1A1A',
  },
  section: {
    marginBottom: 24,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  label: {
    fontSize: 16,
    color: '#888',
    marginBottom: 4,
  },
  value: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
  },
});