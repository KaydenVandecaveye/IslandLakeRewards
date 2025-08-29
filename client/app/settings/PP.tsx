import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from "expo-router";

export default function PrivacyPolicy() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header with back button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Privacy Policy</Text>
      </View>

      <Text style={styles.paragraph}>
        Last updated: [08/28/2025]{'\n'}
        This Privacy Policy explains how we collect, use, and protect your information when you use the App.
      </Text>

      <Text style={styles.heading}>1. Information We Collect</Text>
      <Text style={styles.paragraph}>
        • Account Information: When you sign up, we collect your email address and/or other login credentials through Firebase Authentication.{'\n'}
        • Usage Data: We may collect non-personal information about how you use the App (e.g., points earned, deals redeemed).{'\n'}
        • No Sensitive Data: We do not intentionally collect sensitive personal information such as government IDs, financial details, or health data.
      </Text>

      <Text style={styles.heading}>2. How We Use Your Information</Text>
      <Text style={styles.paragraph}>
        We use your information to:{'\n'}
        • Provide and maintain the App{'\n'}
        • Track points and rewards{'\n'}
        • Improve user experience and app performance{'\n'}
        • Communicate with you regarding app updates, deals, or promotions
      </Text>

      <Text style={styles.heading}>3. Data Sharing and Disclosure</Text>
      <Text style={styles.paragraph}>
        • We do not sell, rent, or trade your personal information to third parties.{'\n'}
        • We may share limited data with service providers (such as Firebase/Google) to operate the App.{'\n'}
        • Information may be disclosed if required by law.
      </Text>

      <Text style={styles.heading}>4. Data Security</Text>
      <Text style={styles.paragraph}>
        We use reasonable technical measures (such as Firebase’s security protocols) to protect your data. However, no system is 100% secure, and we cannot guarantee absolute security.
      </Text>

      <Text style={styles.heading}>5. Your Choices</Text>
      <Text style={styles.paragraph}>
        • You may delete your account at any time by contacting us.{'\n'}
        • You may choose not to provide certain information, but this may limit use of some features.
      </Text>

      <Text style={styles.heading}>6. Children’s Privacy</Text>
      <Text style={styles.paragraph}>
        The App is not directed toward children under 13. We do not knowingly collect personal data from children.
      </Text>

      <Text style={styles.heading}>7. Changes to this Policy</Text>
      <Text style={styles.paragraph}>
        We may update this Privacy Policy at any time. Continued use of the App after changes means you accept the revised policy.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: 'white',
  },
  header: {
    marginBottom: 20,
  },
  backButton: {
    marginBottom: 12,
    marginTop: '5%'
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
