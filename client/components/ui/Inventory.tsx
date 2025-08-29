import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView , TouchableOpacity, Modal, Button} from 'react-native';
import { Ionicons } from "@expo/vector-icons";
import { API_BASE_URL } from "../../api.config";

type InventoryItem = {
    id: number;
    name: string;
    description?: string;
    quantity: number;
    title: string;
};

type InventoryProps = {
    items: InventoryItem[];
    uid: string;
};

type RedeemedItem = {
  id: number;
  name: string;
  description?: string;
  quantity: number;
  title: string;
  redeemedAt: string;
}

// takes in an array of InventoryItems and displays them accordingly

const Inventory: React.FC<InventoryProps> = ({ items, uid }) => {
    const [modalVisibile, setModalVisible] = useState(false);
    const [redeemedItem, setRedeemedItem] = useState<RedeemedItem | null>(null);

    const handleRedeem = async (item: InventoryItem) => {
      console.log("redeeming ", item.title);
      console.log("Item info: ", item);

      try {

        const res = await fetch(`${API_BASE_URL}/deal/redeem-item`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: uid, itemId: item.id })
        });

        const data = await res.json();

        if (res.ok) {

          // display redemption modal 
          const redeemedAt = new Date();
          setRedeemedItem({
            ...item,
            redeemedAt: redeemedAt.toLocaleString() 
          });
          setModalVisible(true);

        } else {
          console.error('Error redeeming item:', data.error);
        }

      }
      catch(e) {
        console.error(e);
      }
    }

    return (
      <View style={styles.container}>

        <ScrollView contentContainerStyle={styles.list}>

        {items.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nothing here</Text>
            </View>
          ) : (
            // Inventory list
            items.map((item) => (
              <View key={item.id} style={styles.card}>
                <View style={styles.cardContent}>
                  <View style={styles.textContainer}>
                    <Text>{item.title}</Text>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.desc}>{item.description}</Text>
                    <Text style={styles.qty}>Quantity: {item.quantity}</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.redeemButton}
                    onPress={() => handleRedeem(item)}
                  >
                    <Text style={styles.redeemButtonText}>Redeem</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}


        </ScrollView>

        {/* Redemption popup modal */}
        <Modal
          visible={!!redeemedItem}
          animationType="slide"
          transparent={true}
        >
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0,0,0,0.3)",
            }}
          >

            <View
              style={{
                backgroundColor: "white",
                padding: 20,
                borderRadius: 12,
                width: "85%",
                shadowColor: "#000",
                shadowOpacity: 0.1,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 3 },
                elevation: 5,
                position: "relative",
              }}
            >

              <TouchableOpacity
                onPress={() => setRedeemedItem(null)}
                style={{
                  position: "absolute",
                  top: 5,
                  right: 5,
                  padding: 5,
                  zIndex: 500
                }}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>

              <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
                Redeemed Deal
              </Text>

              <Text style={{ fontSize: 16, marginBottom: 4 }}>
                <Text style={{ fontWeight: "bold" }}>Item:</Text> {redeemedItem?.title}
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 4 }}>
                <Text style={{ fontWeight: "bold" }}>Description:</Text> {redeemedItem?.description}
              </Text>
              <Text style={{ fontSize: 16, color: "#666" }}>
                <Text style={{ fontWeight: "bold" }}>Redeemed At:</Text>{" "}
                {redeemedItem?.redeemedAt}
              </Text>
              
            </View>

          </View>
        </Modal>

      </View>
    );
};
  
export default Inventory;
  
const styles = StyleSheet.create({
    container: { },
    list: { paddingBottom: 100 },
    card: {
      backgroundColor: '#fff',
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 2,
    },
    name: { fontSize: 16, fontWeight: '600' },
    desc: { fontSize: 14, color: '#666', marginTop: 4 },
    qty: { fontSize: 14, color: '#444', marginTop: 6 },
    
    cardContent: {
      flexDirection: 'column',
    },
    
    textContainer: {
      marginBottom: 12,
    },
    
    redeemButton: {
      backgroundColor: '#3c847e',
      paddingVertical: 10,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 8,
    },
    
    redeemButtonText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 14,
    },
    emptyContainer: {
      flex: 1,              
      justifyContent: 'center', 
      alignItems: 'center',     
                  
    },
    emptyText: {
      fontSize: 18,
      color: '#555',
      fontWeight: '500',
    },
});