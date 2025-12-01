import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";
import * as React from "react";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import * as firebase from "./firebase.config.js";

import WelcomeScreen from "./components/WelcomeScreen";
import ClinicHome from "./components/ClinicHome";
import UpdateSD from "./components/UpdateSD";
import ModifyAssignment from "./components/ModifyAssignment";
import ExchangeRequest from "./components/ExchangeRequest";
import ConsultDuty from "./components/ConsultDuty";
import ClinicSettings from "./components/ClinicSettings";
import Register from "./components/Register";
import HomeScreen from "./components/HomeScreen";
import CodeVerification from "./components/CodeVerification";
import SignIn from "./components/SignIn";
import RegistrationRequest from "./components/RegistrationRequest";
import ViewExchangeOrders from "./components/ViewExchangeOrders";
import IncomingRequest from "./components/IncomingRequests";
import ViewDuties from "./components/ViewDuties";
import DownloadSD from "./components/DownloadSD";
import VerifyScreen from "./components/VerifyScreen";
import OutgoingRequest from "./components/OutgoingRequest.js";
import GpsScreen from "./components/GpsScreen";
import { VetContextProvider } from "./vetContext.js";
import { auth } from "./firebase.config.js";
import { useEffect } from "react";
import { useState } from "react";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabStack = createStackNavigator();

const ClinicTabStack = () => {
  return (
    <TabStack.Navigator screenOptions={{ headerShown: false }}>
      <TabStack.Screen name="ClinicSettings" component={ClinicSettings} />
      <TabStack.Screen name="ExchangeRequest" component={ExchangeRequest} />
      <TabStack.Screen name="IncomingRequest" component={IncomingRequest} />
      <TabStack.Screen name="OutgoingRequest" component={OutgoingRequest} />
      <TabStack.Screen name="DownloadSD" component={DownloadSD} />
      <TabStack.Screen name="UpdateSD" component={UpdateSD} />
      <TabStack.Screen name="ModifyAssignment" component={ModifyAssignment} />
      <TabStack.Screen name="ConsultDuty" component={ConsultDuty} />
      <TabStack.Screen name="ViewDuties" component={ViewDuties} />
      <TabStack.Screen
        name="RegistrationRequest"
        component={RegistrationRequest}
      />
      <TabStack.Screen
        name="ViewExchangeOrders"
        component={ViewExchangeOrders}
      />
    </TabStack.Navigator>
  );
};
const TabNavigation = () => {
  return (
    <VetContextProvider>
      <Tab.Navigator
        initialRouteName="ClinicHome"
        screenOptions={{ headerShown: false, tabBarLabel: () => null }}
      >
        <Tab.Screen
          name="ClinicHome"
          component={ClinicHome}
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={"home"}
                size={28}
                color={focused ? "#7F2CFF" : "black"}
              />
            ),
          }}
        />
        <Tab.Screen
          name="ClinicTabStack"
          component={ClinicTabStack}
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={"settings"}
                size={28}
                color={focused ? "#7F2CFF" : "black"}
              />
            ),
          }}
        />

        <Tab.Screen
          name="ClinicProfile"
          component={ClinicSettings}
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons
                name={"person"}
                size={28}
                color={focused ? "#7F2CFF" : "black"}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </VetContextProvider>
  );
};

const AuthNavigation = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      try {
        if (user) {
          if (user.emailVerified) {
            setIsAuthenticated(true);
            setIsVerified(true);
          } else {
            setIsAuthenticated(true);
            setIsVerified(false);
          }
        } else {
          setIsAuthenticated(false);
          setIsVerified(false);
        }
      } catch (e) {}
    });
    return () => unsubscribe();
  }, []);
  return (
    <Stack.Navigator
      initialRouteName={
        !isVerified && isAuthenticated ? "VerifyScreen" : "WelcomeScreen"
      }
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
      <Stack.Screen name="SignIn" component={SignIn} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="VerifyScreen" component={VerifyScreen} />
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="GpsScreen" component={GpsScreen} />
      <Stack.Screen name="ClinicHome" component={ClinicHome} />
    </Stack.Navigator>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      try {
        if (user) {
          if (user.emailVerified) {
            setIsAuthenticated(true);
          } else {
            setIsAuthenticated(false);
          }
        } else {
          setIsAuthenticated(false);
        }
      } catch (e) {}
    });
    return () => unsubscribe();
  }, []);

  return (
    <NavigationContainer>
      {isAuthenticated ? <TabNavigation /> : <AuthNavigation />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    justifyContent: "center",
  },
});
