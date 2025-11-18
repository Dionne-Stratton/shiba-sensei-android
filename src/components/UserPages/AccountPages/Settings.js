import React, { useState, useEffect } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Settings(props) {
  const [withKana, setWithKana] = useState(true);
  const [withPronunciation, setWithPronunciation] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    const kana = await AsyncStorage.getItem("withKana");
    const pronunciation = await AsyncStorage.getItem("withPronunciation");
    setWithKana(kana !== "false");
    setWithPronunciation(pronunciation !== "false");
  }

  async function handleKanaChange(value) {
    setWithKana(value);
    await AsyncStorage.setItem("withKana", value.toString());
  }

  async function handlePronunciationChange(value) {
    setWithPronunciation(value);
    await AsyncStorage.setItem("withPronunciation", value.toString());
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings:</Text>
      <Text style={styles.sectionTitle}>Japanese Reviews:</Text>
      <View style={styles.settingRow}>
        <Text style={styles.label}>With Kana:</Text>
        <Switch value={withKana} onValueChange={handleKanaChange} />
      </View>
      <View style={styles.settingRow}>
        <Text style={styles.label}>With Pronunciation:</Text>
        <Switch
          value={withPronunciation}
          onValueChange={handlePronunciationChange}
        />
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
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
  },
});

