import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function PetProfile() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pet Profile</Text>

      <Text style={styles.info}>Pet ID: {id}</Text>
      <Text style={styles.info}>Name: Bruno</Text>
      <Text style={styles.info}>Breed: Labrador</Text>
      <Text style={styles.info}>Owner: 9876543210</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Call Owner</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#22c55e",
    marginBottom: 20,
  },
  info: {
    fontSize: 18,
    color: "white",
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#22c55e",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
