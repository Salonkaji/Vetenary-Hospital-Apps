import { Text, View, FlatList, Image, StyleSheet } from "react-native";
import styles from "../styles/styles";
import Header from "./Header";
import { useRoute } from "@react-navigation/native";

const ViewDuties = () => {
  const route = useRoute();
  const data = route.params?.data || [];
  console.log("DATA: ", data);
  const renderItem = ({ item }) => {
    return (
      <View style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            borderWidth: 3,
            borderColor: "#7F2CFF",
            minWidth: "100%",
            padding: 10,
            margin: 10,
            marginBottom: 0,
          }}
        >
          <Text style={[styles.pageIndicatorText, { margin: 5 }]}>
            Clinic on duty on:
          </Text>
          <Text style={styles.FlatlistInfoText}>{item.date}</Text>
        </View>
        <View
          style={{
            flex: 1,
            borderWidth: 3,
            borderColor: "#7F2CFF",
            minWidth: "100%",
            padding: 10,
            margin: 10,
            marginTop: 0,
            flexDirection: "row",
          }}
        >
          <View style={{ flex: 2 }}>
            <Image
              source={{ uri: item.logo }}
              style={{ borderRadius: 100, width: 100, height: 100 }}
            />
          </View>
          <View style={{ flex: 4 }}>
            <Text style={styles.FlatlistIdentifierText}>Name:</Text>
            <Text style={styles.FlatlistInfoText}>{item.name}</Text>
            <Text style={styles.FlatlistIdentifierText}>Email:</Text>
            <Text style={styles.FlatlistInfoText}>{item.email}</Text>
            <Text style={styles.FlatlistIdentifierText}>Telephone:</Text>
            <Text style={styles.FlatlistInfoText}>{item.telephone}</Text>
            <Text style={styles.FlatlistIdentifierText}>Mobile:</Text>
            <Text style={styles.FlatlistInfoText}>{item.mobile}</Text>
          </View>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <Header />
      <View style={{ flex: 1 }}>
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        />
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#7F2CFF",
    margin: 10,
    width: "100%",
  },
});

export default ViewDuties;
