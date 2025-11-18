import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Profile(props) {
  const { user } = props;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile:</Text>
      <Text style={styles.info}>Email: {user.email}</Text>
      <Text style={styles.info}>
        Most recent lesson: {user.available_lesson}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    margin: 10,
    borderRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  info: {
    fontSize: 16,
    marginBottom: 10,
  },
});

