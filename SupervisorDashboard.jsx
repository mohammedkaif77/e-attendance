import { useNavigation } from '@react-navigation/native';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function SupervisorDashboard({ route }) {
  const navigation = useNavigation();
  const { supervisorId } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>👷‍♂️ Supervisor Dashboard</Text>

      <Image
        source={require('../assets/images/supervisor_icon.png')}
        style={styles.profileIcon}
      />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📌 Welcome {supervisorId}!</Text>
        <Text style={styles.cardText}>Choose an action to continue:</Text>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('AttendanceSubmission', { supervisorId })}
        >
          <Image
            source={require('../assets/images/attendance_icon.png')}
            style={styles.icon}
          />
          <Text style={styles.actionText}>Submit Attendance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('SubmissionHistory', { supervisorId })}
        >
          <Image
            source={require('../assets/images/history_icon.png')}
            style={styles.icon}
          />
          <Text style={styles.actionText}>Submission History</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#eef3f9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1d3557',
    marginTop: 40,
    marginBottom: 10,
  },
  profileIcon: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 60,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#1d3557',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    maxWidth: 400,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 20,
    textAlign: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#457b9d',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 16,
    width: '100%',
    maxWidth: 300,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  actionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
