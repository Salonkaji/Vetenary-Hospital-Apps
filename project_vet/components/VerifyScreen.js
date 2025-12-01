import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import Header from "./Header";
import styles from "../styles/styles";
import { useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase.config";

const VerifyScreen = ({ navigation }) => {
  const getToLogin = async () => {
    await signOut(auth);
    navigation.navigate("SignIn");
  };
  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.subContainer}>
        <Text style={styles.pageIndicatorText}>Verify your email</Text>
      </View>

      <Text style={styles.messageText}>
        Registration request has been sent to the admin{"\n"}, you will receive
        a confirmation email as soon as you request is confirmed.
      </Text>
    </View>
  );
};

export default VerifyScreen;
