import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from "expo-router";
import { auth } from '../config/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { User } from 'firebase/auth';

// Login Screen
export default function HomeScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    console.log('Setting up auth listener...');
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('Auth state changed on app start:', user ? `User: ${user.email}` : 'No user found');
      setUser(user);
      setIsLoading(false);
      
      if (user) {
        console.log('User found, navigating to Main');
        router.replace('/Main');
      } else {
        console.log('No user, staying on login screen');
      }
    });
    
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user && !isLoading) {
      console.log('User detected, navigating to Main:', user.email);
      router.replace('/Main');
    } else {
      console.log('No user or still loading:', { user: !!user, isLoading });
    }
  }, [user, isLoading]);


  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      Alert.alert("Logged In", `Welcome back ${userCredential.user.email}`);
      router.push("/Main");
    }
    catch(error) {
      console.error(error);
      Alert.alert("Login failed, please try again.");
    }
  };

  if (isLoading) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color="#3c847e" />
        </View>
      );
  }

  return (
    <View style={styles.container}>
      <Image 
      source={require("../assets/images/islandlakelogo.png")}
      style={{width:"70%", height: "30%", borderRadius: 15, marginBottom: '5%'}}
      />

      <Text style={styles.title}>Island Lake Rewards</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <View style={{ marginTop: 8, alignItems: 'center' }}>
        <TouchableOpacity onPress={() => router.push('/SignUp')}>
          <Text style={styles.link}>Don’t have an account? Sign up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/ForgotPassword')}>
          <Text style={styles.link}>Forgot password?</Text>
        </TouchableOpacity>
      </View>


    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: "40%", padding: 20, backgroundColor: 'white' },
  title: { fontSize: 24, marginBottom: 24, fontWeight: 'bold' },
  input: {
    width: '100%',
    padding: 12,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 16,
    color: '#000',
  },
  button: {
    backgroundColor: '#3c847e',
    padding: 14,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  link: {
    color: '#3c847e',
    fontSize: 16,
    marginBottom: '5%'
  },

});
