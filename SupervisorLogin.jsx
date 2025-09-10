import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function SupervisorLogin() {
  const navigation = useNavigation();
  const [supervisorId, setSupervisorId] = useState('');
  const [password, setPassword] = useState('');

  const validSupervisors = {
    supervisor1: 'pass1',
    supervisor2: 'pass2',
    supervisor3: 'pass3',
    supervisor4: 'pass4',
  };

  const handleLogin = () => {
    const enteredId = supervisorId.trim().toLowerCase();
    const enteredPass = password.trim();

    if (validSupervisors[enteredId] && validSupervisors[enteredId] === enteredPass) {
      navigation.navigate('SupervisorDashboard', { supervisorId: enteredId });
    } else {
      alert('❌ Invalid ID or Password');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.companyName}>Mostone Technical Services</Text>
        <Text style={styles.title}>Supervisor Login</Text>

        <Image
          source={require('../assets/images/supervisor_icon.png')}
          style={styles.icon}
        />

        <TextInput
          style={styles.input}
          placeholder="Supervisor ID"
          placeholderTextColor="#666"
          value={supervisorId}
          onChangeText={setSupervisorId}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#666"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F4F9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '90%',
    padding: 25,
    backgroundColor: '#fff',
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
  },
  companyName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    color: '#333',
    fontWeight: '600',
    marginBottom: 20,
  },
  icon: {
    width: 80,
    height: 80,
    marginBottom: 25,
  },
  input: {
    width: '100%',
    height: 48,
    backgroundColor: '#F5F7FA',
    borderRadius: 10,
    paddingHorizontal: 15,
    color: '#333',
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  button: {
    backgroundColor: '#2E86DE',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
