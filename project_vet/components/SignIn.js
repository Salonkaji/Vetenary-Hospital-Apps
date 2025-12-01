import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from "react-native";
import Header from "./Header";
import styles from "../styles/styles";
import { auth } from "../firebase.config";
import { useState } from "react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";

const Signin = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
      if (auth.currentUser) {
        if (!auth.currentUser.emailVerified) {
          navigation.navigate("VerifyScreen");
        }
        navigation.navigate("ClinicHome");
      }
    } catch (e) {
      if (e == "FirebaseError: Firebase: Error (auth/wrong-password).")
        alert("Incorrect password!");
      else if (e == "[FirebaseError: Firebase: Error (auth/invalid-email).")
        alert("Invalid email!");
      else alert("Invalid email and password!");
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <View>
        <Text style={styles.pageIndicatorText}>Sign In</Text>
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={styles.inputBox}
          placeholder="E-mail"
          value={email}
          onChangeText={(email) => setEmail(email)}
        />
      </View>
      <View style={styles.subContainer}>
        <TextInput
          style={styles.inputBox}
          placeholder="Password"
          secureTextEntry={true}
          value={password}
          onChangeText={(password) => setPassword(password)}
        />
      </View>
      <View
        style={[
          styles.subContainer,
          {
            flexDirection: "row",
            marginTop: 35,
            marginBottom: 35,
          },
        ]}
      >
        <Text style={{ marginRight: 60 }}>Remember</Text>
        <TouchableOpacity>
          <Text style={{ marginLeft: 60 }}>forgot password?</Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.subContainer, { justifyContent: "flex-end" }]}>
        <TouchableOpacity
          style={styles.buttonTypeOne}
          onPress={() => onLogin(email, password)}
        >
          <Text style={styles.buttonTypeOneText}>Sign in</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.subContainer}>
        <Text style={{ marginVertical: 20 }}>or</Text>
      </View>
      <View style={[styles.subContainer, { justifyContent: "flex-start" }]}>
        <TouchableOpacity
          style={styles.buttonTypeTwo}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.buttonTypeTwoText}>Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Signin;
