// App2.js (Main App Entry)
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AdminDashboard from './screens/AdminDashboard';
import AdminLogin from './screens/AdminLogin';
import AttendanceSubmission from './screens/AttendanceSubmission';
import RoleSelectionScreen from './screens/RoleSelectionScreen';
import SiteDateSelection from './screens/SiteDateSelection';
import SubmissionHistory from './screens/SubmissionHistory';
import SupervisorDashboard from './screens/SupervisorDashboard';
import SupervisorLogin from './screens/SupervisorLogin';

// ✅ New Screens for Admin
import ManageSites from './screens/ManageSites';
import ManageSupervisors from './screens/ManageSupervisors';
import ViewReports from './screens/ViewReports';

// ✅ Context Providers
import { AttendanceProvider } from './context/AttendanceContext';
import { SiteEmployeeProvider } from './context/SiteEmployeeContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SiteEmployeeProvider>
      <AttendanceProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="RoleSelection" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
            <Stack.Screen name="AdminLogin" component={AdminLogin} />
            <Stack.Screen name="SupervisorLogin" component={SupervisorLogin} />
            <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
            <Stack.Screen name="SupervisorDashboard" component={SupervisorDashboard} />
            <Stack.Screen name="SiteDateSelection" component={SiteDateSelection} />
            <Stack.Screen name="AttendanceSubmission" component={AttendanceSubmission} />
            <Stack.Screen name="SubmissionHistory" component={SubmissionHistory} />
            <Stack.Screen name="ManageSupervisors" component={ManageSupervisors} />
            <Stack.Screen name="ManageSites" component={ManageSites} />
            <Stack.Screen name="ViewReports" component={ViewReports} />
          </Stack.Navigator>
        </NavigationContainer>
      </AttendanceProvider>
    </SiteEmployeeProvider>
  );
}
