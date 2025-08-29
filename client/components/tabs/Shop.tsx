import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator
} from 'react-native';
import { API_BASE_URL } from "../../api.config";
import { useStrictUser } from '@/UserContext';

// deal type
type Deal = {
  id: string;
  title: string;
  description: string;
  price: number;
  expiresAt: any;
  type: 'permanent' | 'limited';
  oneTimeUse: boolean;
  redeemedBy: string[];
};

const Shop = () => {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [loading, setLoading] = useState(true);
    const limitedTimeDeals = deals.filter(deal => deal.type === 'limited');
    const permanentDeals = deals.filter(deal => deal.type === 'permanent');
    const { userData } = useStrictUser();

    useEffect(() => {
        const fetchDeals = async () => {
          console.log('Testing API call to:', `${API_BASE_URL}/deal`);
            try {
                const res = await fetch(`${API_BASE_URL}/deal`);
                const data = await res.json();
                console.log("Fetched deals data: ", data);
                setDeals(data);
                setLoading(false);

                console.log('Response status:', res.status);
                console.log('Response headers:', res.headers);
            }
            catch(e) {
                console.error("Error fetching deals: ", e);
            }
            
        };
        fetchDeals();
    }, []);

    if (loading) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color="#3c847e" />
        </View>
      );
    }

    return (
        <View style={styles.main}>
          
            <Text style={styles.header}>Shop</Text>

            <ScrollView contentContainerStyle={styles.list}>

                <Text style={styles.sectionTitle}>⏰ Limited-Time Deals</Text>
                {
                  limitedTimeDeals.length == 0 && (
                    <View style={styles.emptyContainer}>
                      <Text style={styles.emptyText}>
                        Nothing here
                      </Text>
                    </View>
                  )
                }
                {limitedTimeDeals.map((deal) => (
                  <DealCard key={deal.id} deal={deal} uid={userData.uid}/>
                ))}

                <Text style={styles.sectionTitle}>🏷️ Permanent Deals</Text>
                {
                  permanentDeals.length == 0 && (
                    <View style={styles.emptyContainer}>
                      <Text style={styles.emptyText}>
                        Nothing here
                      </Text>
                    </View>
                  )
                }
                {permanentDeals.map((deal) => (
                  <DealCard key={deal.id} deal={deal} uid={userData.uid}/>
                ))}

            </ScrollView>
        </View>
    );
}


type DealCardProps = {
  deal: Deal;
  uid: string;
}

const DealCard: React.FC<DealCardProps> = ({ deal, uid }) => {

  const handleRedeem = async () => {
    try {
      
      const res = await fetch(`${API_BASE_URL}/deal/claim-deal`, {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid, deal }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`✅ You claimed: ${deal.title}`);
      } else {
        alert(`❌ Error: ${data.error || "Failed to claim deal"}`);
      }
    }
    catch(e) {
      console.error("Redeem error:", e);
      alert("❌ Something went wrong.");
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{deal.title}</Text>
      <Text style={styles.description}>{deal.description}</Text>
      <Text style={styles.price}>Price: {deal.price} pts</Text>
      {deal.oneTimeUse && (
        <Text style={{ color: 'red', fontWeight: '600' }}>
          🔒 One-time use only
        </Text>
      )}


      {deal.expiresAt !== null && 
          <Text>
              Expires on {deal.expiresAt}
          </Text>
      }

      <TouchableOpacity
        style={styles.redeemButton}
        onPress={() => handleRedeem()}
      >
        <Text style={styles.redeemButtonText}>Redeem</Text>
      </TouchableOpacity>
    </View>
  )
};

export default Shop;

const styles = StyleSheet.create({
  main: {
    backgroundColor: '#F8F9FB',
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    color: '#1A1A1A',
    textAlign: 'center',
  },
  list: {
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    marginTop: 20,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },
  price: {
    fontSize: 14,
    color: '#444',
    marginTop: 8,
    fontWeight: '500',
  },
  redeemButton: {
    backgroundColor: '#3c847e',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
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
    marginVertical: '5%'
  },
  emptyText: {
    fontSize: 18,
    color: '#555',
    fontWeight: '500',
  },
});
