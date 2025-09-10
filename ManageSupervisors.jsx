import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSiteEmployees } from '../context/SiteEmployeeContext';

export default function ManageSupervisors() {
  const { siteEmployees, addEmployeeToSite, removeEmployeeFromSite } = useSiteEmployees();
  const [newEmployeeNames, setNewEmployeeNames] = useState({});

  const handleAdd = (site) => {
    const name = newEmployeeNames[site]?.trim();
    if (name) {
      addEmployeeToSite(site, name);
      setNewEmployeeNames(prev => ({ ...prev, [site]: '' }));
    }
  };

  const handleRemove = (site, index) => {
    removeEmployeeFromSite(site, index);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>👥 Manage Employees by Site</Text>

      {Object.keys(siteEmployees).map(site => (
        <View key={site} style={styles.card}>
          <Text style={styles.siteTitle}>{site}</Text>

          {siteEmployees[site].map((emp, idx) => (
            <View key={idx} style={styles.employeeRow}>
              <Text style={styles.employeeName}>{emp}</Text>
              <TouchableOpacity style={styles.removeButton} onPress={() => handleRemove(site, idx)}>
                <Text style={styles.removeText}>✖</Text>
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.addRow}>
            <TextInput
              placeholder="Enter employee name"
              style={styles.input}
              value={newEmployeeNames[site] || ''}
              onChangeText={text => setNewEmployeeNames(prev => ({ ...prev, [site]: text }))}
            />
            <TouchableOpacity style={styles.addButton} onPress={() => handleAdd(site)}>
              <Text style={styles.addText}>➕ Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    backgroundColor: '#f2f4f8',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2c3e50',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  siteTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#34495e',
    textAlign: 'center',
  },
  employeeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  employeeName: {
    fontSize: 16,
    color: '#2c3e50',
  },
  removeButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
  },
  removeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  addRow: {
    flexDirection: 'row',
    marginTop: 16,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#f0f3f5',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#d0d3d4',
  },
  addButton: {
    backgroundColor: '#2ecc71',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
