import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Header from "./Header";
import styles from "../styles/styles";
import { useEffect, useState } from "react";
import { db, auth } from "../firebase.config";
import { collection, setDoc, doc } from "firebase/firestore";

const isNameValid = (name) => {
  if (name.length > 0) return true;
  else throw new Error("Name cannot be empty");
};

const isEmailValid = (email) => {
  const emailRegex = /^[^\s@]+@gmail\.com$/i;
  if (emailRegex.test(email)) return true;
  else throw new Error("Invalid email");
};

const isAddressValid = (address) => {
  if (address.length > 0) return true;
  else throw new Error("Address cannot be empty");
};

const isPasswordValid = (password, confirmPassword) => {
  if (password === confirmPassword) {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+{};:,<.>])[\w!@#$%^&*()\-_=+{};:,<.>]{6,}$/;
    if (passwordRegex.test(password)) return true;
    else
      throw new Error(
        "Invalid password. The password must:\nbe atleast 6 characters long\ncontain upppercase\ncontain lowercase\ncontain number [0 - 9]\ncontain special character[@,$,#,....]"
      );
  } else {
    throw new Error("Passwords do not match");
  }
};

const isTelephoneValid = (telephone) => {
  const teleRegex = /^(\+351)?[1-9]\d{8}$/;
  if (teleRegex.test(telephone)) return true;
  else throw new Error("Invalid telephone number");
};

const isMobileValid = (mobile) => {
  const mobileRegex = /^(\+351)?9\d{8}$/;
  if (mobileRegex.test(mobile)) return true;
  else throw new Error("Invalid mobile number");
};

const isValidLatitude = (latitude) => {
  const latitudeRegex = /^-?([0-8]?[0-9]\.{1}\d{1,6}|90\.{1}0{1,6})$/;
  if (latitudeRegex.test(latitude)) return true;
  else throw new Error("Invalid latitude");
};

const isValidLongitude = (longitude) => {
  const longitudeRegex =
    /^-?((1[0-7][0-9]|[0-9]{1,2})\.{1}\d{1,6}|180\.{1}0{1,6})$/;
  if (longitudeRegex.test(longitude)) return true;
  else throw new Error("Invalid latitude");
};

const Register = ({ navigation }) => {
  const [clinicName, setClinicName] = useState("");
  const [clinicEmail, setClinicEmail] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [clinicTelephone, setClinicTelephone] = useState(0);
  const [clinicMobile, setClinicMobile] = useState(0);
  const [clinicPassword, setClinicPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [longitude, setLongitude] = useState(0);
  const [latitude, setLatitude] = useState(0);

  const registerClinic = async () => {
    try {
      isNameValid(clinicName.trim());
      isEmailValid(clinicEmail);
      isAddressValid(clinicAddress);
      isPasswordValid(clinicPassword, confirmPassword);
      isTelephoneValid(clinicTelephone);
      isMobileValid(clinicMobile);
      isValidLatitude(longitude);
      isValidLongitude(latitude);

      navigation.navigate("VerifyScreen");

      const collectionRef = collection(db, "registration-requests");
      const docRef = doc(collectionRef, clinicEmail);
      await setDoc(docRef, {
        name: clinicName,
        email: clinicEmail,
        address: clinicAddress,
        telephone: clinicTelephone,
        mobile: clinicMobile,
        longitude: longitude,
        latitude: latitude,
        password: clinicPassword,
        status: "pending",
      });
    } catch (e) {
      alert(e);
    }
  };

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView style={{ flex: 1, width: 400 }}>
        <View style={[styles.subContainer, { justifyContent: "center" }]}>
          <Text style={styles.pageIndicatorText}>Register</Text>
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            placeholder="Name"
            onChangeText={(name) => setClinicName(name)}
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            placeholder="E-mail"
            onChangeText={(email) => setClinicEmail(email)}
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            placeholder="Address"
            onChangeText={(address) => setClinicAddress(address)}
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            placeholder="Telephone"
            onChangeText={(telephone) => setClinicTelephone(telephone)}
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            placeholder="Mobile"
            onChangeText={(mobile) => setClinicMobile(mobile)}
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            placeholder="Password"
            secureTextEntry={true}
            onChangeText={(password) => setClinicPassword(password)}
          />
        </View>
        <View style={styles.subContainer}>
          <TextInput
            style={styles.inputBox}
            placeholder="Confirm Password"
            secureTextEntry={true}
            onChangeText={(password) => setConfirmPassword(password)}
          />
        </View>
        <View style={[styles.subContainer, { flexDirection: "row" }]}>
          <TextInput
            style={styles.inputBox}
            placeholder="X"
            onChangeText={(longitude) => setLongitude(longitude)}
          />
          <TextInput
            style={styles.inputBox}
            placeholder="Y"
            onChangeText={(latitude) => setLatitude(latitude)}
          />
        </View>
        <View style={[styles.subContainer, { justifyContent: "center" }]}>
          <TouchableOpacity
            style={styles.buttonTypeTwo}
            onPress={registerClinic} /*navigation.navigate("VerifyScreen")*/
          >
            <Text style={styles.buttonTypeTwoText}>Register</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Register;
