import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function AdminDashboard() {
  const navigation = useNavigation();

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>🛡️ Admin Dashboard</Text>

        <View style={styles.card}>
          <FontAwesome5 name="user-cog" size={30} color="#9b59b6" />
          <Text style={styles.cardTitle}>Manage Supervisors</Text>
          <Text style={styles.cardText}>Hire or fire employees under each supervisor.</Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#9b59b6' }]}
            onPress={() => navigation.navigate('ManageSupervisors')}
          >
            <Text style={styles.buttonText}>Manage</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <MaterialCommunityIcons name="office-building" size={32} color="#e67e22" />
          <Text style={styles.cardTitle}>Manage Sites</Text>
          <Text style={styles.cardText}>Add, edit, or remove work sites.</Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#e67e22' }]}
            onPress={() => navigation.navigate('ManageSites')}
          >
            <Text style={styles.buttonText}>Open</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <MaterialCommunityIcons name="clipboard-text-clock" size={32} color="#16a085" />
          <Text style={styles.cardTitle}>View Reports</Text>
          <Text style={styles.cardText}>Browse submitted attendance and working hours.</Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: '#16a085' }]}
            onPress={() => navigation.navigate('ViewReports')}
          >
            <Text style={styles.buttonText}>Check</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#f0f3f5',
  },
  container: {
    minHeight: SCREEN_HEIGHT,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#34495e',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    elevation: 6,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginVertical: 10,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 12,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
