import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function Study() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Japanese Kana</Text>
        <Text style={styles.paragraph}>
          Japanese is written with a combination of three different scripts:
          hiragana, katakana, and kanji. Hiragana and katakana are syllabic
          scripts, meaning that each character represents a syllable. Kanji, on
          the other hand, are ideographic characters that represent ideas or
          concepts. Hiragana and katakana are collectively known as kana.
          Hiragana is used for native Japanese words, while katakana is used for
          loanwords and foreign names. For the purposes of this platform, we
          will use hiragana only.
        </Text>
        <Text style={styles.sectionTitle}>Hiragana</Text>
        <Text style={styles.listItem}>
          <Text style={styles.bold}>あ (A)</Text> - Transliteration: a (e.g.,
          あさ = asa)
        </Text>
        <Text style={styles.listItem}>
          <Text style={styles.bold}>え (E)</Text> - Transliteration: e (e.g.,
          えき = eki)
        </Text>
        <Text style={styles.listItem}>
          <Text style={styles.bold}>い (I)</Text> - Transliteration: i (e.g.,
          いち = ichi)
        </Text>
        <Text style={styles.listItem}>
          <Text style={styles.bold}>お (O)</Text> - Transliteration: o (e.g.,
          おんせん = onsen)
        </Text>
        <Text style={styles.listItem}>
          <Text style={styles.bold}>う (U)</Text> - Transliteration: u (e.g.,
          うみ = umi)
        </Text>
        <Text style={styles.note}>
          Note: This is a simplified reference. For a complete kana chart,
          please refer to Japanese learning resources.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 15,
  },
  listItem: {
    fontSize: 16,
    marginBottom: 10,
    lineHeight: 22,
  },
  bold: {
    fontWeight: "bold",
  },
  note: {
    fontSize: 14,
    fontStyle: "italic",
    marginTop: 20,
    color: "#666",
  },
});

