import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import Header from "./Header";
import styles from "../styles/styles";

const CodeVerification = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.subContainer}>
        <Text style={styles.pageIndicatorText}>
          Enter your verification code
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.messageText}>
          We have sent a verification code to:
          {"\n"}
          <TouchableOpacity
            onPress={() => {
              // code to be executed when the button is pressed
            }}
          >
            <Text style={{ color: "#7F2CFF", fontWeight: "bold" }}>
              example@gmail.com
            </Text>
          </TouchableOpacity>
          {"\n\n"}
          Please enter the code you received below
        </Text>
      </View>
      <View style={[styles.subContainer, { marginTop: 30 }]}>
        <TextInput style={styles.inputBox} placeholder="Verfication code" />
      </View>
      <View
        style={[
          styles.subContainer,
          { justifyContent: "flex-start", marginTop: 20 },
        ]}
      >
        <TouchableOpacity
          style={styles.buttonTypeTwo}
          onPress={() => navigation.navigate("ClinicHomeTab")}
        >
          <Text style={styles.buttonTypeTwoText}>Verify</Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.subContainer, { justifyContent: "flex-start" }]}>
        <Text style={styles.messageText}>
          Did not receive a code?
          <TouchableOpacity
            onPress={() => {
              // code to be executed when the button is pressed
            }}
          >
            <Text style={{ color: "#7F2CFF", fontWeight: "bold" }}>Resend</Text>
          </TouchableOpacity>
        </Text>
      </View>
    </View>
  );
};

export default CodeVerification;
