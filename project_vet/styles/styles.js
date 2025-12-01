import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
  },

  FlatlistContainer: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#7F2CFF",
    margin: 15,
  },

  subContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  FlatlistSubContainer: {
    flex: 3,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    minWidth: "100%",
    borderWidth: 1,
    borderColor: "gray",
    marginBottom: 10,
  },

  pageIndicatorText: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#7F2CFF",
    margin: 25,
  },

  inputBox: {
    flex: 1,
    height: 55,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "gray",
    padding: 15,
    margin: 5,
    marginHorizontal: 20,
  },

  inputBoxTwo: {
    borderRadius: 5,
    borderWidth: 3,
    borderColor: "#7F2CFF",
    width: 250,
    height: 70,
    margin: 10,
    justifyContent: "flex-start",
    alignItems: "center",
    fontSize: 17,
    fontWeight: "bold",
    padding: 10,
  },

  buttonTypeOne: {
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#7F2CFF",
    width: 150,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonTypeOneText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#7F2CFF",
  },

  buttonTypeTwo: {
    borderRadius: 50,
    backgroundColor: "#7F2CFF",
    width: 150,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonTypeTwoText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },

  buttonTypeThree: {
    borderRadius: 5,
    borderWidth: 3,
    borderColor: "#7F2CFF",
    width: 250,
    height: 70,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    padding: 10,
    margin: 10,
  },

  buttonTypeThreeText: {
    color: "black",
    fontSize: 20,
    fontWeight: "bold",
    paddingHorizontal: 10,
  },

  buttonTypeFive: {
    borderRadius: 50,
    backgroundColor: "#52FF97",
    width: 150,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
  },

  messageText: {
    fontSize: 16,
    fontWeight: "bold",
    fontStyle: "normal",
    color: "#A2A2A2",
    textAlign: "center",
  },

  datePicker: {
    width: 200,
    marginBottom: 20,
  },

  FlatlistImage: {
    width: "85%",
    height: "85%",
    borderWidth: 3,
    borderRadius: 100,
  },

  FlatlistIdentifierText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "gray",
  },

  FlatlistInfoText: {
    fontSize: 18,
    fontWeight: "bold",
    margin: 5,
  },
  map: {
    flex: 1,
    width: "100%",
  },
});

export default styles;
