import React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createDrawerNavigator, DrawerContentScrollView } from "@react-navigation/drawer";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, View, TouchableOpacity } from "react-native";
import { useAuth } from "@/context/AuthContext";
import Login from "@/app/(auth)/login";
import SuperadminDashboard from "@/app/(dashboards)/superadmin";
import ClinicDashboard from "@/app/(dashboards)/clinic";
import DoctorDashboard from "@/app/(dashboards)/doctor";
import PatientDashboard from "@/app/(dashboards)/patient";
import { sidebarItems } from "@/constants/sidebarItems";
import SidebarItem from "@/components/SidebarItem";
import { RootStackParamList } from "@/types/navigation";

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

function CustomDrawerContent(props: any) {
  const { user, logout } = useAuth();
  const role = user?.role_id;

  const filtered = sidebarItems.filter((s) => s.role === role);

  return (
    <DrawerContentScrollView {...props}>
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Dantify</Text>
      </View>

      {filtered.map((item, idx) => (
        <SidebarItem
          key={idx}
          text={item.text}
          onPress={() => {
            if (item.path.startsWith("/superadmin")) props.navigation.navigate("Superadmin");
            else if (item.path.startsWith("/clinic")) props.navigation.navigate("Clinic");
            else if (item.path.startsWith("/doctor")) props.navigation.navigate("Doctor");
            else if (item.path.startsWith("/patient")) props.navigation.navigate("Patient");
          }}
        />
      ))}

      <View style={{ marginTop: 20, paddingHorizontal: 16 }}>
        <TouchableOpacity
          onPress={async () => {
            await logout();
            props.navigation.navigate("Login");
          }}
        >
          <Text>Logout</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
}

function DrawerNavigator() {
  const { user } = useAuth();
  const role = user?.role_id;

  // Decide which dashboard to show based on role_id
  let initialRoute: "Superadmin" | "Clinic" | "Doctor" | "Patient" = "Patient";
  if (role === 1) initialRoute = "Superadmin";
  else if (role === 2) initialRoute = "Clinic";
  else if (role === 3) initialRoute = "Doctor";
  else if (role === 4) initialRoute = "Patient";

  return (
    <Drawer.Navigator
      initialRouteName={initialRoute} // 👈 set the right one
      screenOptions={{ headerShown: true }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="Superadmin" component={SuperadminDashboard} />
      <Drawer.Screen name="Clinic" component={ClinicDashboard} />
      <Drawer.Screen name="Doctor" component={DoctorDashboard} />
      <Drawer.Screen name="Patient" component={PatientDashboard} />
    </Drawer.Navigator>
  );
}

export default function RootNavigation() {
  const { user, loading } = useAuth();

  if (loading) {
    return null; // splash screen here
  }

  return (
    <NavigationContainer theme={DefaultTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={Login} />
        ) : (
          <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
