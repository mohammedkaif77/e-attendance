// screens/SiteDateSelection.jsx
import { useNavigation } from '@react-navigation/native';
import moment from 'moment';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

export default function SiteDateSelection() {
  const navigation = useNavigation();

  const [siteOpen, setSiteOpen] = useState(false);
  const [siteValue, setSiteValue] = useState(null);
  const [siteItems, setSiteItems] = useState([
    { label: 'Site A', value: 'siteA' },
    { label: 'Site B', value: 'siteB' },
    { label: 'Site C', value: 'siteC' },
  ]);

  const [date, setDate] = useState(null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  // Mock submitted dates (format: YYYY-MM-DD)
  const submittedDates = ['2025-06-10', '2025-06-12'];

  const handleConfirm = (selectedDate) => {
    const formattedDate = moment(selectedDate).format('YYYY-MM-DD');
    if (submittedDates.includes(formattedDate)) {
      Alert.alert('Already Submitted', 'Attendance for this date is already submitted.');
    } else {
      setDate(formattedDate);
    }
    setDatePickerVisibility(false);
  };

  const handleContinue = () => {
    if (!siteValue || !date) {
      Alert.alert('Missing Info', 'Please select both site and date.');
      return;
    }

    navigation.navigate('EmployeeSelection', {
      site: siteValue,
      date: date,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Select Site and Date</Text>

      <DropDownPicker
        open={siteOpen}
        value={siteValue}
        items={siteItems}
        setOpen={setSiteOpen}
        setValue={setSiteValue}
        setItems={setSiteItems}
        placeholder="Select Site"
        containerStyle={{ marginBottom: 20, width: '100%' }}
        zIndex={1000}
      />

      <TouchableOpacity style={styles.dateButton} onPress={() => setDatePickerVisibility(true)}>
        <Text style={styles.dateButtonText}>{date ? `Date: ${date}` : 'Select Date'}</Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={() => setDatePickerVisibility(false)}
        maximumDate={new Date()}
      />

      <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
        <Text style={styles.continueText}>Continue ➜</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  dateButton: {
    backgroundColor: '#f1f1f1',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  dateButtonText: { color: '#333', fontSize: 16 },
  continueButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  continueText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
