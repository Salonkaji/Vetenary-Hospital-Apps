import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";

const Header = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const goBack = () => {
    navigation.goBack();
  };

  const isWelcomeScreen = route.name === "WelcomeScreen";

  return (
    <View style={{ flex: 1, minWidth: "100%", maxHeight: 60 }}>
      <View style={{ flex: 3, backgroundColor: "#7F2CFF" }}>
        {!isWelcomeScreen && (
          <TouchableOpacity
            onPress={goBack}
            style={{
              minWidth: "100%",
              minHeight: "100%",
              paddingHorizontal: 5,
              justifyContent: "center",
            }}
          >
            <Ionicons name="arrow-back-circle" size={35} color="white" />
          </TouchableOpacity>
        )}
      </View>
      <View style={{ flex: 1, backgroundColor: "#AD7CF9" }}></View>
    </View>
  );
};

export default Header;
