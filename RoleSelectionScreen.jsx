import { useNavigation } from '@react-navigation/native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function RoleSelectionScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.companyName}>Mostone Technical Services</Text>
        <Text style={styles.title}>Select Your Role</Text>

        <Pressable
          style={({ pressed }) => [styles.roleButton, pressed && { opacity: 0.8 }]}
          onPress={() => navigation.navigate('AdminLogin')}
        >
          <Image
            source={require('../assets/images/admin_icon.png')}
            style={styles.icon}
          />
          <Text style={styles.roleText}>Admin</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.roleButton, pressed && { opacity: 0.8 }]}
          onPress={() => navigation.navigate('SupervisorLogin')}
        >
          <Image
            source={require('../assets/images/supervisor_icon.png')}
            style={styles.icon}
          />
          <Text style={styles.roleText}>Supervisor</Text>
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
    fontWeight: '600',
    color: '#333',
    marginBottom: 25,
  },
  roleButton: {
    width: '100%',
    backgroundColor: '#ECF0F1',
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#D0D3D4',
  },
  icon: {
    width: 40,
    height: 40,
    marginRight: 15,
  },
  roleText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#2C3E50',
  },
});
