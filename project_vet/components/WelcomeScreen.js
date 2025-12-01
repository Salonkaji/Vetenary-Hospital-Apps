import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import Header from "./Header";
import styles from "../styles/styles";

const WelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" hidden={true} />
      <View>
        <Header />

        <View style={[styles.container, { flex: 3 }]}>
          <Image
            style={localStyles.picture}
            source={require("../assets/vet_logo.png")}
          />
        </View>
        <View
          style={[
            styles.container,
            { justifyContent: "center", backgroundColor: "white" },
          ]}
        >
          <TouchableOpacity 
            style={styles.buttonTypeOne}
            onPress={() => navigation.navigate("HomeScreen")} >
            <Text style={styles.buttonTypeOneText}>Get Started</Text>
          </TouchableOpacity>
        </View>
        <View
          style={[
            styles.container,
            { justifyContent: "flex-start", backgroundColor: "white" },
          ]}
        >
          <TouchableOpacity
            style={styles.buttonTypeTwo}
            onPress={() => navigation.navigate("SignIn")}
          >
            <Text style={styles.buttonTypeTwoText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  picture: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignContent: "center",
  },
});

export default WelcomeScreen;
