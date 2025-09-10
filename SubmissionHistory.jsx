import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { useAttendance } from '../context/AttendanceContext';

export default function SubmissionHistory() {
  const { submissions } = useAttendance();

  const groupedData = submissions.reduce((acc, sub) => {
    const key = `${sub.date}_${sub.site}`;
    if (!acc[key]) {
      acc[key] = {
        date: sub.date,
        site: sub.site,
        supervisorId: sub.supervisorId || 'unknown',
        employees: [],
      };
    }

    if (Array.isArray(sub.employees)) {
      sub.employees.forEach((emp) => {
        const hours = parseFloat(emp.hours);
        acc[key].employees.push({
          name: emp.name,
          status: emp.status,
          hours: emp.hours || '',
          overtime: hours > 8 ? (hours - 8).toFixed(1) : '',
        });
      });
    }

    return acc;
  }, {});

  const historyData = Object.values(groupedData).sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/history_icon.png')} style={styles.icon} />
      <Text style={styles.title}>Submission History</Text>

      {historyData.length === 0 ? (
        <Text style={styles.noData}>No submissions found.</Text>
      ) : (
        <FlatList
          contentContainerStyle={{ paddingBottom: 20 }}
          data={historyData}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                📅 {item.date} | 🏗️ {item.site}
              </Text>
              <Text style={styles.supervisorId}>🧑‍💼 Supervisor: {item.supervisorId}</Text>

              {item.employees.map((emp, idx) => (
                <View key={idx} style={styles.row}>
                  <Text style={styles.empName}>{emp.name}</Text>
                  <Text style={[styles.status, emp.status === 'On Duty' ? styles.duty : styles.leave]}>
                    {emp.status}
                  </Text>
                  <View style={styles.hoursContainer}>
                    {emp.status === 'On Duty' ? (
                      <View>
                        <Text style={styles.hours}>{emp.hours} hrs</Text>
                        {emp.overtime && parseFloat(emp.overtime) > 0 && (
                          <Text style={[styles.overtime]}>
                            OT: {emp.overtime} hrs
                          </Text>
                        )}
                      </View>
                    ) : (
                      <Text style={styles.hours}>--</Text>
                    )}
                  </View>
                </View>
              ))}
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f6fa' },
  icon: { width: 60, height: 60, alignSelf: 'center', marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#2f3640', marginBottom: 20 },
  noData: { fontSize: 16, textAlign: 'center', color: '#888', marginTop: 40 },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardTitle: { fontWeight: 'bold', fontSize: 16, color: '#273c75', marginBottom: 6 },
  supervisorId: { fontSize: 13, color: '#666', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  empName: { fontWeight: '600', flex: 1, fontSize: 14 },
  status: { fontWeight: '600', flex: 1, textAlign: 'center', fontSize: 14 },
  duty: { color: 'green' },
  leave: { color: 'red' },
  hoursContainer: { flex: 1, alignItems: 'flex-end' },
  hours: { color: '#353b48', fontSize: 14 },
  overtime: { color: '#e67e22', fontWeight: 'bold', fontSize: 13 },
});
