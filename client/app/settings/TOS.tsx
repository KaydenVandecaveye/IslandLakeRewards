import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from "expo-router";

export default function TermsOfService() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Terms of Use</Text>
      </View>

      <Text style={styles.paragraph}>
        Welcome to Island Lake Rewards. By using our app, you agree to comply with the following terms:
      </Text>

      <Text style={styles.heading}>1. Rewards and Points</Text>
      <Text style={styles.paragraph}>
        Points earned in the App are not legal tender and have no cash value.
        Rewards are promotional in nature, subject to availability, and may be changed or discontinued at any time.
        Island Lake Golf is not legally obligated to provide any item or service in exchange for points.
      </Text>

      <Text style={styles.heading}>2. Taxes</Text>
      <Text style={styles.paragraph}>
        Users are solely responsible for reporting and paying any applicable taxes resulting from the use or redemption of rewards.
        The App’s developers are not responsible for any tax liabilities.
      </Text>

      <Text style={styles.heading}>3. Limitation of Liability</Text>
      <Text style={styles.paragraph}>
        The App is provided “as-is” without warranties of any kind.
        To the maximum extent permitted by law, the developers disclaim liability for any damages, losses, or claims arising from use of the App or rewards.
      </Text>

      <Text style={styles.heading}>4. Modification and Termination</Text>
      <Text style={styles.paragraph}>
        We may modify or terminate the App, rewards program, or these Terms at any time without prior notice.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // full screen height
    padding: 20,
    paddingTop: 40,
    backgroundColor: 'white',
  },
  header: {
    marginBottom: 20,
    marginTop: '5%'
  },
  backButton: {
    marginBottom: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: "#3c847e",
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    marginBottom: 8,
  },
});
