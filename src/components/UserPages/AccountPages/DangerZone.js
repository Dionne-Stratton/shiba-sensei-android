import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import axiosWithAuth from "../../Auth/axiosWithAuth";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DangerZone(props) {
  const { lesson1, setAuth, setUser } = props;
  const navigation = useNavigation();

  const resetProgress = {
    user_vocab: [],
    available_lesson: 1,
    user_lessons: lesson1 ? lesson1.map((word) => word._id) : [],
  };

  const onReset = () => {
    Alert.alert(
      "Reset Progress",
      "Are you sure you want to reset all your progress? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            axiosWithAuth
              .put("profile", resetProgress)
              .then((res) => {
                console.log("Reset res:", res.data);
                setUser(res.data);
                Alert.alert("Success", "Progress Reset");
              })
              .catch((err) => {
                console.log(err);
                Alert.alert("Error", "Failed to reset progress");
              });
          },
        },
      ]
    );
  };

  const onDelete = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure you want to delete your account? This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            axiosWithAuth
              .delete("profile")
              .then((res) => {
                console.log("res:", res.data);
                AsyncStorage.removeItem("token");
                setAuth(false);
              })
              .catch((err) => {
                console.log(err);
                Alert.alert("Error", "Failed to delete account");
              });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danger Zone:</Text>
      <Text style={styles.warning}>
        Warning: any actions taken here cannot be undone!
      </Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reset Account Progress</Text>
        <Text style={styles.sectionText}>
          Click the reset progress button to reset your progress on all lessons
          and reviews.
        </Text>
        <TouchableOpacity style={styles.resetButton} onPress={onReset}>
          <Text style={styles.buttonText}>Reset Progress</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delete Account</Text>
        <Text style={styles.sectionText}>
          Click the delete account button to delete your account and all
          associated data.
        </Text>
        <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
          <Text style={styles.buttonText}>Delete Account</Text>
        </TouchableOpacity>
      </View>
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
    marginBottom: 10,
    color: "#FF3B30",
  },
  warning: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF3B30",
    marginBottom: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  sectionText: {
    fontSize: 14,
    marginBottom: 15,
    color: "#666",
  },
  resetButton: {
    backgroundColor: "#FF9500",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#FF3B30",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

