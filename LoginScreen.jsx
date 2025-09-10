import { LinearGradient } from 'expo-linear-gradient';
import { useRef } from 'react';
import {
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text, TextInput,
  TouchableWithoutFeedback,
  View
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const adminPass = useRef('');
  const supervisorPass = useRef('');

  const adminScale = useRef(new Animated.Value(1)).current;
  const supervisorScale = useRef(new Animated.Value(1)).current;

  const handlePressIn = (scaleRef) => {
    Animated.spring(scaleRef, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (scaleRef, role) => {
    Animated.spring(scaleRef, {
      toValue: 1,
      useNativeDriver: true,
    }).start(() => {
      if (role === 'admin') {
        if (adminPass.current === 'admin123') {
          navigation.navigate('AdminDashboard');
        } else {
          alert('Invalid Admin Password');
        }
      } else {
        if (supervisorPass.current === 'super123') {
          navigation.navigate('SupervisorDashboard');
        } else {
          alert('Invalid Supervisor Password');
        }
      }
    });
  };

  return (
    <LinearGradient colors={['#dfe9f3', '#ffffff']} style={styles.gradient}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>e-Attendance</Text>

        {/* Admin Login Card */}
        <View style={styles.card}>
          <Image source={require('../assets/icons/admin_icon.png')} style={styles.icon} />
          <Text style={styles.role}>Admin Login</Text>
          <TextInput
            placeholder="Enter Admin Password"
            secureTextEntry
            style={styles.input}
            onChangeText={(text) => (adminPass.current = text)}
          />
          <TouchableWithoutFeedback
            onPressIn={() => handlePressIn(adminScale)}
            onPressOut={() => handlePressOut(adminScale, 'admin')}
          >
            <Animated.View style={[styles.button, { transform: [{ scale: adminScale }] }]}>
              <Text style={styles.btnText}>Login as Admin</Text>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>

        {/* Supervisor Login Card */}
        <View style={styles.card}>
          <Image source={require('../assets/icons/supervisor_icon.png')} style={styles.icon} />
          <Text style={styles.role}>Supervisor Login</Text>
          <TextInput
            placeholder="Enter Supervisor Password"
            secureTextEntry
            style={styles.input}
            onChangeText={(text) => (supervisorPass.current = text)}
          />
          <TouchableWithoutFeedback
            onPressIn={() => handlePressIn(supervisorScale)}
            onPressOut={() => handlePressOut(supervisorScale, 'supervisor')}
          >
            <Animated.View style={[styles.button, { backgroundColor: '#28a745', transform: [{ scale: supervisorScale }] }]}>
              <Text style={styles.btnText}>Login as Supervisor</Text>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 50,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 18,
    padding: 20,
    marginVertical: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
  },
  icon: {
    width: 60,
    height: 60,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  role: {
    fontSize: 20,
    fontWeight: '600',
    color: '#444',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    width: '100%',
    marginBottom: 14,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
