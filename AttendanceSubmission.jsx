// screens/AttendanceSubmission.jsx
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAttendance } from '../context/AttendanceContext';
import { useSiteEmployees } from '../context/SiteEmployeeContext';

export default function AttendanceSubmission() {
  const navigation = useNavigation();
  const route = useRoute();
  const { supervisorId } = route.params;

  const { addSubmission } = useAttendance();
  const { siteEmployees } = useSiteEmployees();

  const [selectedSite, setSelectedSite] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [employeeStatus, setEmployeeStatus] = useState({});
  const [workingHours, setWorkingHours] = useState({});

  const employees = siteEmployees[selectedSite] || [];

  const handleStatusChange = (name, status) => {
    setEmployeeStatus(prev => ({ ...prev, [name]: status }));
  };

  const handleHourChange = (name, hours) => {
    setWorkingHours(prev => ({ ...prev, [name]: hours }));
  };

  const handleSubmit = () => {
    if (!selectedSite) {
      return Alert.alert('❗ Please select a Site');
    }

    const submissionData = employees.map(emp => ({
      name: emp,
      status: employeeStatus[emp] || 'On Duty',
      hours: workingHours[emp] || '0',
    }));

    addSubmission({
      date: selectedDate.toISOString().split('T')[0],
      site: selectedSite,
      employees: submissionData,
      supervisorId,
    });

    Alert.alert('✅ Attendance submitted!');
    navigation.goBack();
  };

  const handleDateChange = (event, date) => {
    if (date) setSelectedDate(date);
    setShowDatePicker(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>📝 Attendance Submission</Text>

        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={selectedSite}
            onValueChange={(value) => setSelectedSite(value)}
            style={styles.picker}
          >
            <Picker.Item label="Select Site" value="" />
            {Object.keys(siteEmployees).map(site => (
              <Picker.Item key={site} label={site} value={site} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Select Date</Text>
        <Pressable onPress={() => setShowDatePicker(true)} style={styles.dateButton}>
          <Text style={styles.dateText}>{selectedDate.toDateString()}</Text>
        </Pressable>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            onChange={handleDateChange}
            maximumDate={new Date()}
          />
        )}

        {employees.length > 0 && (
          <>
            <Text style={styles.subTitle}>👷 Employees at {selectedSite}</Text>

            {employees.map(name => (
              <View key={name} style={styles.employeeCard}>
                <Text style={styles.employeeName}>{name}</Text>

                <View style={styles.statusRow}>
                  <TouchableOpacity
                    style={[styles.statusBtn, employeeStatus[name] === 'On Duty' && styles.activeStatus]}
                    onPress={() => handleStatusChange(name, 'On Duty')}
                  >
                    <Text>On Duty</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.statusBtn, employeeStatus[name] === 'On Leave' && styles.activeStatus]}
                    onPress={() => handleStatusChange(name, 'On Leave')}
                  >
                    <Text>On Leave</Text>
                  </TouchableOpacity>
                </View>

                <TextInput
                  placeholder="Working Hours"
                  keyboardType="numeric"
                  style={styles.input}
                  value={workingHours[name] || ''}
                  onChangeText={text => handleHourChange(name, text)}
                />
              </View>
            ))}
          </>
        )}

        {employees.length > 0 && (
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit Attendance</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingVertical: 30,
    backgroundColor: '#f0f4f7',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '95%',
    maxWidth: 400,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e3a8a',
    textAlign: 'center',
    marginBottom: 20,
  },
  pickerWrapper: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
  },
  picker: {
    height: 50,
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  dateButton: {
    backgroundColor: '#ecf0f1',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  dateText: {
    fontSize: 16,
    color: '#2c3e50',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  employeeCard: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  employeeName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  statusRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  statusBtn: {
    flex: 1,
    padding: 8,
    backgroundColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 6,
  },
  activeStatus: {
    backgroundColor: '#a3d9a5',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginTop: 6,
  },
  submitBtn: {
    backgroundColor: '#3498db',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
